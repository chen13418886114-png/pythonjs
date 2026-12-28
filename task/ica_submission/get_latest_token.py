"""Open ICA in Chrome and save each newly generated ALTCHA token and cookies."""

import argparse
import base64
import json
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Callable, TypeVar
from urllib.parse import parse_qs

from selenium import webdriver
from selenium.common.exceptions import WebDriverException
from selenium.webdriver.chrome.options import Options


ROOT = Path(__file__).resolve().parent
URL = "https://eservices.ica.gov.sg/arrivalcard/sgac/fvipa/submit"
VERIFY_URL = "https://eservices.ica.gov.sg/arrivalcard/common/api/v1/common/captcha/verify"
SINGAPORE_TZ = timezone(timedelta(hours=8))
T = TypeVar("T")


def decode_token(token: str) -> dict:
    payload = json.loads(base64.b64decode(token).decode("utf-8"))
    verification = parse_qs(payload.get("verificationData", ""))

    def format_timestamp(name: str) -> str | None:
        values = verification.get(name)
        if not values:
            return None
        return datetime.fromtimestamp(int(values[0]), SINGAPORE_TZ).isoformat()

    return {
        "challengeId": payload.get("id"),
        "verified": payload.get("verified"),
        "ipAddress": (verification.get("ipAddress") or [None])[0],
        "issuedSingapore": format_timestamp("time"),
        "expiresSingapore": format_timestamp("expire"),
        "capturedSingapore": datetime.now(SINGAPORE_TZ).isoformat(),
    }


def token_kind(value: str) -> str:
    try:
        decoded = json.loads(base64.b64decode(value).decode("utf-8"))
    except (ValueError, UnicodeDecodeError, json.JSONDecodeError):
        return "unknown"
    if decoded.get("verified") is True and decoded.get("id"):
        return "verified"
    if isinstance(decoded.get("challenge"), dict) and isinstance(decoded.get("solution"), dict):
        return "solution"
    return "unknown"


def save_session(driver: webdriver.Chrome, token: str) -> tuple[str, dict]:
    (ROOT / "altcha_token.txt").write_text(token, encoding="ascii")
    cookie_header = "; ".join(
        f"{cookie['name']}={cookie['value']}" for cookie in driver.get_cookies()
    )
    (ROOT / "cookies.txt").write_text(cookie_header, encoding="utf-8")
    metadata = decode_token(token)
    (ROOT / "altcha_token_metadata.json").write_text(
        json.dumps(metadata, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(
        "Saved token",
        metadata.get("challengeId"),
        "expires",
        metadata.get("expiresSingapore"),
        flush=True,
    )
    return cookie_header, metadata


def read_solution(driver: webdriver.Chrome) -> str:
    return driver.execute_script(
        """
        const input = document.querySelector('input[name="altcha"]');
        return input && input.value ? input.value : '';
        """
    )


def verify_solution(driver: webdriver.Chrome, solution: str) -> str:
    result = driver.execute_async_script(
        """
        const [url, payload, done] = arguments;
        fetch(url, {
          method: 'POST',
          credentials: 'include',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            payload,
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
          })
        })
          .then(async response => done({status: response.status, data: await response.json()}))
          .catch(error => done({status: 0, data: {error: String(error)}}));
        """,
        VERIFY_URL,
        solution,
    )
    data = result.get("data", {}) if isinstance(result, dict) else {}
    if result.get("status") == 200 and data.get("verified") is True:
        return data.get("payload", "")
    return ""


def use_latest_token(callback: Callable[[webdriver.Chrome, str, str, dict], T], timeout: int = 900) -> T:
    options = Options()
    options.add_argument(f"--user-data-dir={ROOT / 'chrome_profile'}")
    options.add_argument("--start-maximized")

    driver = webdriver.Chrome(options=options)
    deadline = time.monotonic() + timeout
    last_solution = ""
    try:
        driver.get(URL)
        print("Complete the form verification in Chrome. Waiting for a token.")
        while time.monotonic() < deadline:
            try:
                solution = read_solution(driver)
            except WebDriverException:
                solution = ""
            token = ""
            if solution and solution != last_solution:
                last_solution = solution
                kind = token_kind(solution)
                token = solution if kind == "verified" else verify_solution(driver, solution) if kind == "solution" else ""
            if token:
                cookie_header, metadata = save_session(driver, token)
                return callback(driver, token, cookie_header, metadata)
            time.sleep(0.25)
        raise TimeoutError(f"No ALTCHA token detected within {timeout} seconds")
    finally:
        driver.quit()


def capture_latest_token(timeout: int = 900) -> tuple[str, str, dict]:
    return use_latest_token(
        lambda _driver, token, cookie_header, metadata: (
            token,
            cookie_header,
            metadata,
        ),
        timeout,
    )


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--timeout", type=int, default=900)
    parser.add_argument("--keep-watching", action="store_true")
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()

    options = Options()
    options.add_argument(f"--user-data-dir={ROOT / 'chrome_profile'}")
    options.add_argument("--start-maximized")
    driver = webdriver.Chrome(options=options)
    last_token = ""
    deadline = time.monotonic() + args.timeout
    try:
        driver.get(URL)
        if args.self_test:
            print("Browser check passed:", driver.title)
            return
        print("Complete the form verification in Chrome. Waiting for a token.")
        while time.monotonic() < deadline:
            try:
                solution = read_solution(driver)
            except WebDriverException:
                solution = ""
            token = ""
            if solution and solution != last_token:
                kind = token_kind(solution)
                token = solution if kind == "verified" else verify_solution(driver, solution) if kind == "solution" else ""
                last_token = solution
            if token:
                save_session(driver, token)
                if not args.keep_watching:
                    return
            time.sleep(0.25)
        raise TimeoutError(f"No ALTCHA token detected within {args.timeout} seconds")
    finally:
        driver.quit()


if __name__ == "__main__":
    main()
