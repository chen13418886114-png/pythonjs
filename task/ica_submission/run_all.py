"""Capture a fresh browser token, generate JWE, and submit one ICA payload."""

import argparse
import base64
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path

from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import rsa

from get_latest_token import use_latest_token
from submit_ica import API, encrypt


ROOT = Path(__file__).resolve().parent
SINGAPORE_TZ = timezone(timedelta(hours=8))
REQUIRED_PARTICULARS = (
    "name",
    "tdno",
    "tdExpDt",
    "sex",
    "dob",
    "emailAddr",
    "natcd",
    "contactNoCtry",
    "contactNo",
    "countryBirth",
    "residenceCtry",
)
REQUIRED_TRIP = ("edaOn", "eddOn", "transportTyp")
BUSINESS_ERROR_MESSAGES = {
    "ERR0000016": "This traveller has reached the SGAC declaration limit for the arrival date.",
    "ERR0000033": "One or more travellers could not be submitted.",
}


def load_payload(path: Path) -> dict:
    payload = json.loads(path.read_text(encoding="utf-8-sig"))
    particulars = payload["submission"]["particulars"]
    trip = payload["submission"]["trip"]
    missing = [
        *(f"particulars.{key}" for key in REQUIRED_PARTICULARS if not particulars.get(key)),
        *(f"trip.{key}" for key in REQUIRED_TRIP if not trip.get(key)),
    ]
    if missing:
        raise ValueError("Missing required fields: " + ", ".join(missing))
    return payload


def apply_runtime_values(payload: dict, ip_address: str | None) -> None:
    stamp = datetime.now(SINGAPORE_TZ).strftime("%Y%m%d%H%M%S")
    payload["requestOn"] = stamp
    payload["submitDt"] = stamp
    if ip_address:
        payload["ipAddr"] = ip_address


def find_key_value(value) -> str | None:
    if isinstance(value, str):
        if "BEGIN PUBLIC KEY" in value or len(value.strip()) > 300:
            return value.strip()
        return None
    if isinstance(value, dict):
        for key in ("publicKey", "key", "data", "result"):
            if key in value:
                found = find_key_value(value[key])
                if found:
                    return found
        for item in value.values():
            found = find_key_value(item)
            if found:
                return found
    return None


def parse_public_key(response_text: str) -> rsa.RSAPublicKey:
    value = response_text.strip()
    if value.startswith("<"):
        raise RuntimeError("Public-key request returned an HTML/WAF page")
    try:
        decoded = json.loads(value)
    except json.JSONDecodeError:
        decoded = value
    value = find_key_value(decoded)
    if not value:
        raise RuntimeError("RSA public key was not found in the server response")
    if "BEGIN PUBLIC KEY" in value:
        key = serialization.load_pem_public_key(value.encode("ascii"))
    else:
        key = serialization.load_der_public_key(
            base64.b64decode("".join(value.split()), validate=True)
        )
    if not isinstance(key, rsa.RSAPublicKey):
        raise TypeError("The server did not return an RSA public key")
    return key


def browser_fetch(driver, url: str, options: dict | None = None) -> dict:
    result = driver.execute_async_script(
        """
        const [url, options, done] = arguments;
        fetch(url, options || {})
          .then(async response => done({
            status: response.status,
            contentType: response.headers.get('content-type') || '',
            text: await response.text()
          }))
          .catch(error => done({status: 0, contentType: '', text: String(error)}));
        """,
        url,
        options or {},
    )
    status = result.get("status", 0) if isinstance(result, dict) else 0
    if status < 200 or status >= 300:
        raise RuntimeError(f"Browser API request failed: {result}")
    return result


def describe_business_failure(result: dict) -> str:
    business = result.get("data") or {}
    details = []
    for declaration in business.get("declarations") or []:
        error = declaration.get("result") or {}
        code = error.get("errorCode")
        if not code:
            continue
        args = error.get("errorArgs") or []
        message = BUSINESS_ERROR_MESSAGES.get(code, "Submission rejected by ICA.")
        details.append(f"{code}: {message} args={args}")
    for error in business.get("errorMessages") or []:
        code = error.get("errorCode")
        if code:
            message = BUSINESS_ERROR_MESSAGES.get(code, "Submission rejected by ICA.")
            details.append(f"{code}: {message}")
    api_error = result.get("error") or {}
    if api_error.get("code"):
        details.append(f"{api_error['code']}: {api_error.get('message', '')}")
    return " | ".join(details) or "The server did not accept the submission"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--payload",
        type=Path,
        default=ROOT / "payload.local.json",
    )
    parser.add_argument("--timeout", type=int, default=900)
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()

    payload = load_payload(args.payload)
    recipient = payload["submission"]["particulars"]["emailAddr"]
    print("Confirmation email recipient:", recipient)
    if args.self_test:
        print("Payload validation passed:", args.payload)
        return 0

    def submit_in_browser(driver, token, _cookie_header, token_metadata):
        apply_runtime_values(payload, token_metadata.get("ipAddress"))
        key_response = browser_fetch(
            driver,
            API + "/retrievePublicKey",
            {"method": "GET", "credentials": "include"},
        )
        public_key = parse_public_key(key_response["text"])
        body = {"jwe": encrypt(payload, public_key)}
        (ROOT / "request.json").write_text(
            json.dumps(body, indent=2), encoding="utf-8"
        )
        return browser_fetch(
            driver,
            API + "/travellersubmission/submission/foreigner/individual",
            {
                "method": "POST",
                "credentials": "include",
                "headers": {
                    "Accept": "application/json, text/plain, */*",
                    "Content-Type": "application/json",
                    "x-altcha-token": token,
                },
                "body": json.dumps(body, separators=(",", ":")),
            },
        )

    response = use_latest_token(submit_in_browser, args.timeout)
    (ROOT / "response.txt").write_text(response["text"], encoding="utf-8")
    result = json.loads(response["text"])
    business = result.get("data") or result
    result_code = (business.get("edeWSResult") or {}).get("resultCode")
    print("HTTP:", response["status"])
    print("success:", result.get("success"))
    print("resultCode:", result_code)
    print("Response saved to", ROOT / "response.txt")

    if result.get("success") is not True or result_code != 0:
        print()
        print("ICA rejected this submission:")
        print(describe_business_failure(result))
        print("Full response:", ROOT / "response.txt")
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
