#!/usr/bin/env python3
import os
import argparse
import json
import re
from dataclasses import asdict, dataclass
from pathlib import Path
from urllib.parse import urljoin, urlparse
import httpx
import qrcode
from bs4 import BeautifulSoup
APP = 'https://visas-fr.tlscontact.com'
PAY = 'https://payment.visas-fr.tlscontact.com'

@dataclass(frozen=True)
class Slot:
    date: str
    time: str
    label: str = 'standard'

def require_env(name: str) -> str:
    value = os.getenv(name)
    if not value: raise RuntimeError(name)
    return value

def parse_slots(html: str) -> list[Slot]:
    found = {}
    pattern = re.compile(r"btn-available-slot(?:-(?P<label>[a-z-]+))?-(?P<date>\d{4}-\d{2}-\d{2})_(?P<time>\d{2}:\d{2})")
    for node in BeautifulSoup(html, "html.parser").select("[data-testid]"):
        match = pattern.fullmatch(node.get("data-testid", ""))
        if match:
            label = match.group("label") or "standard"
            slot = Slot(match.group("date"), match.group("time"), label)
            found[(slot.date, slot.time, slot.label)] = slot
    return sorted(found.values(), key=lambda x: (x.date, x.time, x.label))

class TLSContactClient:
    def __init__(self, lang: str = "en-us") -> None:
        self.lang = lang
        self.http = httpx.Client(follow_redirects=True, timeout=30, headers={
            "user-agent": os.getenv("TLS_USER_AGENT", "Mozilla/5.0 Chrome/131.0.0.0 Safari/537.36"),
            "accept-language": "en-US,en;q=0.9",
        })

    def close(self) -> None:
        self.http.close()

    def import_cookie_header(self, header: str) -> None:
        for part in header.split(";"):
            if "=" in part:
                name, value = part.strip().split("=", 1)
                self.http.cookies.set(name, value, domain=".visas-fr.tlscontact.com", path="/")

    def login(self, email: str, password: str, captcha_token: str = "") -> str:
        page = self.http.get(f"{APP}/{self.lang}/login")
        page.raise_for_status()
        form = BeautifulSoup(page.text, "html.parser").select_one("form[action]")
        if form is None:
            raise RuntimeError("Login form not found")
        response = self.http.post(urljoin(str(page.url), form["action"]), data={
            "username": email, "password": password, "g-recaptcha-response": captcha_token,
        })
        response.raise_for_status()
        if "travel-groups" not in str(response.url):
            raise RuntimeError(f"Login did not reach travel-groups: {response.url}")
        match = re.search(r'formGroupId\\?"?:\\?"(\d+)', response.text)
        if not match:
            raise RuntimeError("Travel group id not found")
        return match.group(1)

    def appointment_url(self, vac: str, group_id: str) -> str:
        return f"{APP}/workflow/appointment-booking/{vac}/{group_id}"

    def get_slots(self, vac: str, group_id: str) -> list[Slot]:
        response = self.http.get(self.appointment_url(vac, group_id))
        response.raise_for_status()
        return parse_slots(response.text)

    def action_headers(self, action_id: str, referer: str) -> dict[str, str]:
        return {"accept": "text/x-component", "next-action": action_id, "origin": APP, "referer": referer}

    def add_prime_service(self, vac: str, group_id: str, action_id: str) -> None:
        url = self.appointment_url(vac, group_id)
        response = self.http.post(url, headers=self.action_headers(action_id, url), content=json.dumps([
            {"groupId": group_id, "lang": self.lang, "labels": ["pta"]}
        ]))
        response.raise_for_status()

    def book(self, vac: str, group_id: str, slot: Slot, action_id: str,
             risk_token: str, captcha_token: str) -> str:
        url = self.appointment_url(vac, group_id)
        fields = {
            "_1_formGroupId": group_id, "_1_lang": self.lang, "_1_process": "APPOINTMENT",
            "_1_location": vac, "_1_date": slot.date, "_1_time": slot.time,
            "_1_appointmentLabel": "pta" if slot.label == "prime" else slot.label,
            "_1_riskRequestToken": risk_token, "_1_captchaToken": captcha_token,
            "0": json.dumps(["$K1"]),
        }
        response = self.http.post(url, headers=self.action_headers(action_id, url),
                                  files={k: (None, v) for k, v in fields.items()}, follow_redirects=False)
        response.raise_for_status()
        redirect = response.headers.get("x-action-redirect") or response.headers.get("location")
        if not redirect:
            raise RuntimeError(f"Booking response has no redirect: {response.text[:500]}")
        return redirect.split(";", 1)[0]

    def init_payment(self, order_url: str, action_id: str, captcha_token: str) -> str:
        order_url = urljoin(APP, order_url)
        fields = {"_1_basketType": "TLS_SERVICES", "_1_captchaToken": captcha_token,
                  "0": json.dumps(["$K1"])}
        response = self.http.post(order_url, headers=self.action_headers(action_id, order_url),
                                  files={k: (None, v) for k, v in fields.items()}, follow_redirects=False)
        response.raise_for_status()
        redirect = response.headers.get("x-action-redirect") or response.headers.get("location")
        if not redirect:
            raise RuntimeError(f"Payment response has no redirect: {response.text[:500]}")
        return redirect.split(";", 1)[0]

    def create_fliggy_payment(self, checkout_url: str, vac: str, pa_id: int = 79) -> str:
        checkout_id = urlparse(checkout_url).path.rstrip("/").split("/")[-1]
        transaction_id = f"visa-fr-{vac}-{int(checkout_id):010d}"
        response = self.http.post(f"{PAY}/fliggy/redirto", json={
            "t_id": checkout_id, "lang": self.lang,
            "t_transaction_id": transaction_id, "pa_id": pa_id,
        })
        response.raise_for_status()
        data = response.json()
        fields = data.get("form_fields") or {}
        url = data.get("qrCodeUrl") or data.get("url") or fields.get("qrCodeUrl")
        if not url:
            raise RuntimeError(f"Fliggy response has no QR URL: {data}")
        return url

def save_qr(url: str, output: Path) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    qrcode.make(url).save(output)
    output.with_suffix(".txt").write_text(url + "\n", encoding="utf-8")

def authenticate(client: TLSContactClient) -> None:
    cookie = os.getenv("TLS_COOKIE")
    if cookie:
        client.import_cookie_header(cookie)
    else:
        client.login(require_env("TLS_EMAIL"), require_env("TLS_PASSWORD"), os.getenv("TLS_LOGIN_CAPTCHA", ""))

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--vac", default="cnSZX2fr")
    parser.add_argument("--group-id", required=True)
    parser.add_argument("--date")
    parser.add_argument("--time")
    parser.add_argument("--label", default="prime")
    parser.add_argument("--commit", action="store_true")
    parser.add_argument("--init-payment", action="store_true")
    parser.add_argument("--qr-output", type=Path, default=Path("payment-qr.png"))
    args = parser.parse_args()
    client = TLSContactClient()
    try:
        authenticate(client)
        slots = client.get_slots(args.vac, args.group_id)
        print(json.dumps([asdict(x) for x in slots], indent=2))
        if not args.commit:
            return
        if not args.date or not args.time:
            raise RuntimeError("--commit requires --date and --time")
        slot = next((x for x in slots if (x.date, x.time, x.label) == (args.date, args.time, args.label)), None)
        if slot is None:
            raise RuntimeError("Requested slot is not currently available")
        if slot.label == "prime":
            client.add_prime_service(args.vac, args.group_id, require_env("TLS_ACTION_ADD_SERVICE"))
        order_url = client.book(args.vac, args.group_id, slot, require_env("TLS_ACTION_BOOK"),
                                require_env("TLS_RISK_TOKEN"), require_env("TLS_BOOK_CAPTCHA"))
        print(f"order_url={urljoin(APP, order_url)}")
        if args.init_payment:
            checkout = client.init_payment(order_url, require_env("TLS_ACTION_PAYMENT"),
                                           require_env("TLS_PAYMENT_CAPTCHA"))
            qr_url = client.create_fliggy_payment(checkout, args.vac)
            save_qr(qr_url, args.qr_output)
            print(f"checkout_url={checkout}\nqr_url={qr_url}\nqr_file={args.qr_output.resolve()}")
    finally:
        client.close()

if __name__ == "__main__":
    main()
