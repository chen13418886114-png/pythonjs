#!/usr/bin/env python3
"""France TLScontact protocol flow migrated from the legacy frResult worker.

Chrome is used only to bootstrap short-lived Cloudflare and booking risk state.
Login, group lookup, slot query, booking, payment initialization, QR generation,
server updates, and notifications are performed through HTTP requests.
"""

import asyncio
import base64
import json
import os
import re
import secrets
import subprocess
import time
import urllib.error
import urllib.request
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any
from urllib.parse import urljoin, urlparse

import qrcode
import requests as server_requests
import websocket
from bs4 import BeautifulSoup
from curl_cffi import CurlMime, requests
from curl_cffi.const import CurlOpt

APP = "https://visas-fr.tlscontact.com"
PAY = "https://payment.visas-fr.tlscontact.com"
RECAPTCHA = "https://recaptcha.net/recaptcha"
SITE_KEY = "6LcTpXcfAAAAAM3VojNhyV-F1z92ADJIvcSZ39Y9"
BOOK_ACTION = "607872fb03e83d979a739d43bd0ef473a0ff8eab16"
ADD_SERVICE_ACTION = "40b91a1ede03053f14f29ead5c5022d96d0b9b6fc5"
PAYMENT_ACTION = "7c95878904e6b25b6c9a36e2b6a8d8c0a5b5bebdee"
USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36"

# Scheduler settings. Run directly with: python pure_http_tlscontact.py
TASK_API_URL = os.getenv("FR_TASK_API_URL", "http://47.113.118.10/auto/auto/get1")
TASK_API_DATA = {
    "bookStatue": os.getenv("FR_TASK_BOOK_STATUS", "6"),
    "country": os.getenv("FR_TASK_COUNTRY", "\u6cd5\u56fd"),
}
DEFAULT_PASSWORD = os.getenv("FR_DEFAULT_PASSWORD", "Visa1288@")
POLL_INTERVAL_SECONDS = int(os.getenv("FR_POLL_SECONDS", "30"))
LOGIN_TTL_SECONDS = int(os.getenv("FR_LOGIN_TTL_SECONDS", str(20 * 60)))
CF_TTL_SECONDS = int(os.getenv("FR_CF_TTL_SECONDS", str(8 * 60)))
REQUEST_TIMEOUT_SECONDS = int(os.getenv("FR_REQUEST_TIMEOUT_SECONDS", "30"))
OUTPUT_DIR = Path(__file__).resolve().parent / "results"
SERVER_BASE_URL = os.getenv("FR_SERVER_BASE_URL", "http://47.113.118.10")
WECOM_WEBHOOKS = {
    "default": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799",
    "lin001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799",
    "gaoyue001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=2c40c96f-72e3-4e28-ac80-4feb21bd5585",
    "zechao001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=cd5a3554-973f-43cb-b2b8-f66fc9046705",
    "jiapei001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=72d7ba00-f803-437b-bc41-e46f9a9abf01",
}

TLSCONTACT_URL = f"{APP}/en-us/country/cn/vac/cnSZX2fr"
SCRIPT_DIR = Path(__file__).resolve().parent
CHROME_PROFILE = SCRIPT_DIR / "chrome-profile"


def find_chrome() -> Path:
    candidates = [
        Path(os.environ.get("PROGRAMFILES", "")) / "Google/Chrome/Application/chrome.exe",
        Path(os.environ.get("PROGRAMFILES(X86)", "")) / "Google/Chrome/Application/chrome.exe",
        Path(os.environ.get("LOCALAPPDATA", "")) / "Google/Chrome/Application/chrome.exe",
    ]
    for candidate in candidates:
        if candidate.is_file():
            return candidate
    raise RuntimeError("Google Chrome was not found")


def ensure_chrome(debug_port: int = 9222) -> None:
    endpoint = f"http://127.0.0.1:{debug_port}/json"
    try:
        with urllib.request.urlopen(endpoint, timeout=1):
            return
    except (urllib.error.URLError, TimeoutError):
        pass

    chrome = find_chrome()
    CHROME_PROFILE.mkdir(parents=True, exist_ok=True)
    creation_flags = 0
    if os.name == "nt":
        creation_flags = subprocess.CREATE_NEW_PROCESS_GROUP | subprocess.DETACHED_PROCESS
    subprocess.Popen(
        [
            str(chrome),
            f"--remote-debugging-port={debug_port}",
            "--remote-allow-origins=*",
            f"--user-data-dir={CHROME_PROFILE}",
            TLSCONTACT_URL,
        ],
        creationflags=creation_flags,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    for _ in range(30):
        try:
            with urllib.request.urlopen(endpoint, timeout=1):
                return
        except (urllib.error.URLError, TimeoutError):
            time.sleep(1)
    raise RuntimeError(f"Chrome debugging port {debug_port} did not start")


@dataclass(frozen=True)
class Slot:
    date: str
    time: str
    label: str


@dataclass
class CloudflareState:
    clearance: str
    cf_bm: str
    user_agent: str
    browser_cookies: list[dict]
    created_at: float


@dataclass
class AccountRuntime:
    client: "TLSContactHTTP"
    group_id: str
    email: str
    password: str
    login_created_at: float
    completed_record_ids: set[str] = field(default_factory=set)


_CF_STATE: CloudflareState | None = None
_ACCOUNT_RUNTIMES: dict[str, AccountRuntime] = {}
_COMPLETED_RECORD_IDS: set[str] = set()


def chrome_bootstrap(debug_port: int = 9222) -> tuple[str, str, str, str, list[dict]]:
    """Read Cloudflare cookies and UA from an already cleared Chrome page."""
    with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=5) as response:
        targets = json.load(response)
    target = next(
        item for item in targets
        if item.get("type") == "page" and "visas-fr.tlscontact.com" in item.get("url", "")
    )
    ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=10, suppress_origin=True)
    try:
        ws.send(json.dumps({"id": 1, "method": "Storage.getCookies"}))
        cookie_result = json.loads(ws.recv())
        ws.send(json.dumps({
            "id": 2,
            "method": "Runtime.evaluate",
            "params": {"expression": "navigator.userAgent", "returnByValue": True},
        }))
        ua_result = json.loads(ws.recv())
        ws.send(json.dumps({
            "id": 3,
            "method": "Runtime.evaluate",
            "params": {
                "expression": "document.getElementById('__tls-risk-bridge')?.dataset.token || ''",
                "returnByValue": True,
            },
        }))
        risk_result = json.loads(ws.recv())
    finally:
        ws.close()
    browser_cookies = [
        item for item in cookie_result["result"]["cookies"]
        if "visas-fr.tlscontact.com" in item.get("domain", "")
    ]
    cookies = {
        item["name"]: item["value"]
        for item in browser_cookies
    }
    clearance = cookies.get("cf_clearance", "")
    if not clearance:
        raise RuntimeError("cf_clearance not found in the cleared Chrome session")
    user_agent = ua_result["result"]["result"]["value"]
    risk_token = risk_result["result"]["result"].get("value", "")
    return clearance, cookies.get("__cf_bm", ""), user_agent, risk_token, browser_cookies


def refresh_chrome_page(debug_port: int = 9222) -> None:
    with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=5) as response:
        targets = json.load(response)
    target = next(
        item for item in targets
        if item.get("type") == "page" and "visas-fr.tlscontact.com" in item.get("url", "")
    )
    ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=10, suppress_origin=True)
    try:
        ws.send(json.dumps({"id": 1, "method": "Page.reload", "params": {"ignoreCache": True}}))
        while True:
            message = json.loads(ws.recv())
            if message.get("id") == 1:
                break
    finally:
        ws.close()
    time.sleep(3)


def chrome_authenticated_booking_tokens(cookies, appointment_url: str, debug_port: int = 9222) -> tuple[str, str]:
    with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=5) as response:
        targets = json.load(response)
    target = next(item for item in targets if item.get("type") == "page" and "visas-fr.tlscontact.com" in item.get("url", ""))
    ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=20, suppress_origin=True)

    def command(command_id: int, method: str, params: dict) -> dict:
        ws.send(json.dumps({"id": command_id, "method": method, "params": params}))
        while True:
            message = json.loads(ws.recv())
            if message.get("id") == command_id:
                return message

    try:
        auth_cookies = []
        for cookie in cookies.jar:
            if cookie.name in {"tls_auth", "tls_id"}:
                auth_cookies.append({
                    "name": cookie.name, "value": cookie.value,
                    "domain": cookie.domain or ".visas-fr.tlscontact.com",
                    "path": cookie.path or "/", "secure": True, "httpOnly": True,
                })
        if auth_cookies:
            command(11, "Network.setCookies", {"cookies": auth_cookies})
        expression = f"""(async()=>{{
          const old=location.href; history.replaceState({{}},'',{json.dumps(appointment_url)});
          try {{
            let r; self.webpackChunk_N_E.push([[Math.floor(Math.random()*1e9)],{{}},e=>{{r=e}}]);
            await r.e(3771); const m=r(57088),s=m.default||m;
            const c=s.configure({{pk:'pk_w4UFqw1UKEGtqfdvtisRNqFTYpyCpqxm'}});
            await new Promise(x=>setTimeout(x,900));
            const risk=await c.createRequestToken();
            const captcha=await new Promise((resolve,reject)=>grecaptcha.ready(async()=>{{
              try {{ resolve(await grecaptcha.execute({json.dumps(SITE_KEY)},{{action:'book'}})); }} catch(e) {{ reject(e); }}
            }}));
            return {{risk,captcha}};
          }} finally {{ history.replaceState({{}},'',old); }}
        }})()"""
        result = command(12, "Runtime.evaluate", {
            "expression": expression, "awaitPromise": True, "returnByValue": True,
        })
    finally:
        ws.close()
    tokens = result.get("result", {}).get("result", {}).get("value", {})
    if not tokens.get("risk") or not tokens.get("captcha"):
        raise RuntimeError(f"authenticated browser booking tokens failed: {result.get('result', {}).get('exceptionDetails', {})}")
    return tokens["risk"], tokens["captcha"]


def chrome_authenticated_captcha(cookies, page_url: str, action: str, debug_port: int = 9222) -> str:
    with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=5) as response:
        targets = json.load(response)
    target = next(item for item in targets if item.get("type") == "page" and "visas-fr.tlscontact.com" in item.get("url", ""))
    ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=20, suppress_origin=True)

    def command(command_id: int, method: str, params: dict) -> dict:
        ws.send(json.dumps({"id": command_id, "method": method, "params": params}))
        while True:
            message = json.loads(ws.recv())
            if message.get("id") == command_id:
                return message

    try:
        auth_cookies = [{
            "name": cookie.name, "value": cookie.value,
            "domain": cookie.domain or ".visas-fr.tlscontact.com", "path": cookie.path or "/",
            "secure": True, "httpOnly": True,
        } for cookie in cookies.jar if cookie.name in {"tls_auth", "tls_id"}]
        if auth_cookies:
            command(21, "Network.setCookies", {"cookies": auth_cookies})
        expression = f"""(async()=>{{const old=location.href;history.replaceState({{}},'',{json.dumps(page_url)});try{{
          return await new Promise((resolve,reject)=>grecaptcha.ready(async()=>{{try{{resolve(await grecaptcha.execute({json.dumps(SITE_KEY)},{{action:{json.dumps(action)}}}));}}catch(e){{reject(e);}}}}));
        }}finally{{history.replaceState({{}},'',old);}}}})()"""
        result = command(22, "Runtime.evaluate", {"expression": expression, "awaitPromise": True, "returnByValue": True})
    finally:
        ws.close()
    token = result.get("result", {}).get("result", {}).get("value", "")
    if not token:
        raise RuntimeError("authenticated browser captcha generation failed")
    return token


def recaptcha_token(action: str, site_key: str = SITE_KEY) -> str:
    session = requests.Session(
        impersonate="chrome145",
        headers={"user-agent": USER_AGENT},
        curl_options={CurlOpt.RESOLVE: ["recaptcha.net:443:114.250.63.34"]},
    )
    api = session.get(f"{RECAPTCHA}/api.js", params={"render": site_key}, timeout=30)
    api.raise_for_status()
    version = re.search(r"releases/([^/]+)/", api.text)
    if not version:
        raise RuntimeError("reCAPTCHA release version not found")
    origin = "https://visas-fr.tlscontact.com:443"
    co = base64.b64encode(origin.encode()).decode().replace("=", ".")
    common = {"k": site_key, "co": co, "hl": "zh-CN", "v": version.group(1), "size": "invisible"}
    anchor = session.get(f"{RECAPTCHA}/api2/anchor", params={
        **common, "ar": "1", "cb": secrets.token_urlsafe(12),
    }, timeout=30)
    anchor.raise_for_status()
    challenge = re.search(r'id="recaptcha-token" value="([^"]+)', anchor.text)
    if not challenge:
        raise RuntimeError("reCAPTCHA anchor token not found")
    reload_response = session.post(
        f"{RECAPTCHA}/api2/reload",
        params={"k": site_key},
        data={**common, "reason": "q", "c": challenge.group(1), "action": action},
        timeout=30,
    )
    reload_response.raise_for_status()
    result = re.search(r'\["rresp","([^"]+)', reload_response.text)
    if not result:
        raise RuntimeError("reCAPTCHA response token not found")
    return result.group(1)


class TLSContactHTTP:
    def __init__(self, clearance: str, cf_bm: str = "", lang: str = "en-us", proxy: str = "",
                 user_agent: str = USER_AGENT, impersonate: str = "chrome142"):
        self.lang = lang
        self.http = requests.Session(
            impersonate=impersonate,
            proxy=proxy or None,
            headers={"user-agent": user_agent, "accept-language": "zh-CN,zh;q=0.9,en;q=0.8"},
            curl_options={CurlOpt.RESOLVE: [
                "visas-fr.tlscontact.com:443:104.18.14.53",
                "i2-auth.visas-fr.tlscontact.com:443:104.18.15.53",
                "payment.visas-fr.tlscontact.com:443:51.77.19.225",
            ]},
        )
        self.http.cookies.set("cf_clearance", clearance, domain=".visas-fr.tlscontact.com", path="/")
        if cf_bm:
            self.http.cookies.set("__cf_bm", cf_bm, domain=".visas-fr.tlscontact.com", path="/")

    def import_browser_cookies(self, cookies: list[dict]) -> None:
        for cookie in cookies:
            self.http.cookies.set(
                cookie["name"], cookie["value"],
                domain=cookie.get("domain") or ".visas-fr.tlscontact.com",
                path=cookie.get("path") or "/",
            )

    def login(self, email: str, password: str) -> list[str]:
        page = self.http.get(f"{APP}/{self.lang}/login", timeout=30)
        page.raise_for_status()
        form = BeautifulSoup(page.text, "html.parser").select_one("form[action]")
        if form is None:
            raise RuntimeError("login form not found")
        response = self.http.post(urljoin(page.url, form["action"]), data={
            "username": email,
            "password": password,
            "g-recaptcha-response": "",
        }, timeout=30)
        if "travel-groups" not in str(response.url):
            raise RuntimeError(f"login failed: {response.status_code} {response.url}")
        return list(dict.fromkeys(
            re.findall(r'formGroupId\\?"?:\\?"(\d+)', response.text)
        ))

    @staticmethod
    def appointment_url(group_id: str, vac: str = "cnSZX2fr") -> str:
        return f"{APP}/workflow/appointment-booking/{vac}/{group_id}"

    def slots(self, group_id: str, vac: str = "cnSZX2fr") -> list[Slot]:
        response = self.http.get(self.appointment_url(group_id, vac), timeout=30)
        response.raise_for_status()
        pattern = re.compile(r"btn-available-slot(?:-([a-z-]+))?-(\d{4}-\d{2}-\d{2})_(\d{2}:\d{2})")
        return sorted({Slot(date, time, label or "standard") for label, date, time in pattern.findall(response.text)}, key=lambda x: (x.date, x.time, x.label))

    @staticmethod
    def _action_headers(action_id: str, referer: str) -> dict[str, str]:
        return {"accept": "text/x-component", "next-action": action_id, "origin": APP, "referer": referer}

    def add_prime_service(self, group_id: str, vac: str = "cnSZX2fr"):
        url = self.appointment_url(group_id, vac)
        response = self.http.post(url, headers=self._action_headers(ADD_SERVICE_ACTION, url),
                                  data=json.dumps([{"groupId": group_id, "lang": self.lang, "labels": ["pta"]}]), timeout=30)
        response.raise_for_status()

    @staticmethod
    def _state_form(fields: dict[str, str], previous_state=None) -> CurlMime:
        style = os.getenv("TLS_ACTION_STYLE", "capturedstate")
        prefix = "1_" if style.startswith("plain") else "_1_"
        state = ({"status": "IDLE"} if previous_state is None else previous_state)
        control = [state, "$K1"] if previous_state is not False and style.endswith("state") else ["$K1"]
        form = CurlMime()
        for name, value in fields.items():
            form.addpart(f"{prefix}{name}", data=value.encode())
        form.addpart("0", data=json.dumps(control, separators=(",", ":")).encode())
        return form

    @staticmethod
    def _bound_state_form(fields: dict[str, str], bound: list[str], previous_state=None) -> CurlMime:
        state = previous_state if previous_state is not None else {"status": "IDLE"}
        form_index = len(bound) + 1
        form = CurlMime()
        for name, value in fields.items():
            form.addpart(f"_{form_index}_{name}", data=value.encode())
        control = [*bound, state, f"$K{form_index}"]
        form.addpart("0", data=json.dumps(control, separators=(",", ":")).encode())
        return form

    def book(self, group_id: str, slot: Slot, vac: str = "cnSZX2fr") -> str:
        url = self.appointment_url(group_id, vac)
        risk_token = os.getenv("TLS_RISK_TOKEN", "")
        captcha_token = os.getenv("TLS_BOOK_CAPTCHA", "")
        if not risk_token or not captcha_token:
            browser_risk, browser_captcha = chrome_authenticated_booking_tokens(
                self.http.cookies, url, int(os.getenv("TLS_CDP_PORT", "9222"))
            )
            risk_token = risk_token or browser_risk
            captcha_token = captcha_token or browser_captcha
        fields = {
            "formGroupId": group_id, "lang": self.lang, "process": "APPOINTMENT",
            "location": vac, "date": slot.date, "time": slot.time,
            "appointmentLabel": "pta" if slot.label == "prime" else slot.label,
            "captchaToken": captcha_token,
        }
        if risk_token:
            fields["riskRequestToken"] = risk_token
        response = self.http.post(url, headers=self._action_headers(BOOK_ACTION, url),
                                  multipart=self._state_form(fields), allow_redirects=False, timeout=30)
        redirect = response.headers.get("x-action-redirect") or response.headers.get("location")
        if response.status_code != 303 or not redirect:
            raise RuntimeError(f"booking failed: {response.status_code} {response.text[:400]}")
        return urljoin(APP, redirect.split(";", 1)[0])

    def initialize_payment(self, order_url: str) -> str:
        captcha = os.getenv("TLS_PAYMENT_CAPTCHA", "") or chrome_authenticated_captcha(
            self.http.cookies, order_url, "BASKETS", int(os.getenv("TLS_CDP_PORT", "9222"))
        )
        fields = {"basketType": "TLS_SERVICES", "captchaToken": captcha}
        group_id = order_url.rstrip("/").split("/")[-3]
        redirect_url = urlparse(order_url).path
        response = self.http.post(order_url, headers=self._action_headers(PAYMENT_ACTION, order_url),
                                  multipart=self._bound_state_form(fields, [group_id, self.lang, redirect_url]),
                                  allow_redirects=False, timeout=30)
        redirect = response.headers.get("x-action-redirect") or response.headers.get("location")
        if response.status_code != 303 or not redirect:
            raise RuntimeError(f"payment initialization failed: {response.status_code} {response.text[:400]}")
        return urljoin(APP, redirect.split(";", 1)[0])

    def fliggy_qr(self, checkout_url: str, vac: str = "cnSZX2fr") -> str:
        checkout = self.http.get(checkout_url, timeout=30)
        checkout.raise_for_status()
        checkout_id = urlparse(checkout_url).path.rstrip("/").split("/")[-1]
        response = self.http.post(f"{PAY}/fliggy/redirto", json={
            "t_id": checkout_id, "lang": self.lang,
            "t_transaction_id": f"visa-fr-{vac}-{int(checkout_id):010d}", "pa_id": 79,
        }, timeout=30)
        response.raise_for_status()
        data = response.json()
        return data.get("qrCodeUrl") or data.get("url") or (data.get("form_fields") or {}).get("qrCodeUrl")


def save_qr(url: str, output: Path):
    output.parent.mkdir(parents=True, exist_ok=True)
    qrcode.make(url).save(output)
    output.with_suffix(".txt").write_text(url + "\n", encoding="utf-8")


def print_slots(slots: list[Slot]) -> None:
    print("\nAvailable appointment slots:")
    for index, slot in enumerate(slots, 1):
        print(f"  {index:2d}. {slot.date} {slot.time} [{slot.label}]")


def log_step(task_id: str, step: str, message: str) -> None:
    print(f"[{datetime.now().strftime('%H:%M:%S')}] [{task_id}] [{step}] {message}")


def first_value(record: dict[str, Any], *names: str, default: str = "") -> str:
    for name in names:
        value = record.get(name)
        if value is not None and str(value).strip():
            return str(value).strip()
    return default


def booking_date_time_arrays(record: dict[str, Any]) -> tuple[list[str], list[str]]:
    start_text = first_value(record, "bookDatetimeStart")
    end_text = first_value(record, "bookDatetimeEnd")
    if not start_text or not end_text:
        return [], []
    try:
        start = datetime.strptime(start_text, "%Y-%m-%d %H:%M:%S")
        end = datetime.strptime(end_text, "%Y-%m-%d %H:%M:%S")
    except ValueError as exc:
        raise ValueError(
            "bookDatetimeStart and bookDatetimeEnd must use YYYY-MM-DD HH:MM:SS"
        ) from exc
    if end < start:
        raise ValueError("bookDatetimeEnd must not be earlier than bookDatetimeStart")

    dates: list[str] = []
    current_date = start.date()
    while current_date <= end.date():
        dates.append(current_date.isoformat())
        current_date += timedelta(days=1)

    slot_start = start.replace(second=0, microsecond=0)
    remainder = slot_start.minute % 15
    if start.second or remainder:
        slot_start += timedelta(minutes=(15 - remainder) % 15 or 15)
        slot_start = slot_start.replace(second=0, microsecond=0)
    base = datetime(2000, 1, 1)
    current_slot = datetime.combine(base.date(), slot_start.time())
    slot_end = datetime.combine(base.date(), end.time())
    times: list[str] = []
    while current_slot <= slot_end:
        times.append(current_slot.strftime("%H:%M"))
        current_slot += timedelta(minutes=15)
    return dates, times


class ServerBridge:
    def __init__(self) -> None:
        self.session = server_requests.Session()

    def update_record(self, record_id: Any, **fields: Any) -> None:
        data = {"id": record_id}
        data.update({key: value for key, value in fields.items() if value is not None})
        response = self.session.post(
            f"{SERVER_BASE_URL}/auto/auto/edit",
            data=data,
            headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        result = response.json()
        if int(result.get("code", 200)) not in {0, 200}:
            raise RuntimeError(f"server record update failed: {result}")

    def upload_file(self, path: str | Path) -> str:
        file_path = Path(path)
        with file_path.open("rb") as stream:
            response = self.session.post(
                f"{SERVER_BASE_URL}/common/upload",
                files={"file": (file_path.name, stream)},
                timeout=REQUEST_TIMEOUT_SECONDS,
            )
        response.raise_for_status()
        result = response.json()
        url = str(result.get("url") or "").strip()
        if not url:
            raise RuntimeError(f"file upload did not return a URL: {result}")
        return url

    @staticmethod
    def _webhook(user_name: str) -> str:
        return WECOM_WEBHOOKS.get(user_name, WECOM_WEBHOOKS["default"])

    def send_wecom_text(self, user_name: str, message: str) -> None:
        response = self.session.post(
            self._webhook(user_name),
            json={"msgtype": "text", "text": {"content": message}},
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        result = response.json()
        if int(result.get("errcode") or 0) != 0:
            raise RuntimeError(f"WeCom text send failed: {result}")

    def send_wecom_image(self, user_name: str, image_path: str | Path) -> None:
        import hashlib

        image = Path(image_path).read_bytes()
        response = self.session.post(
            self._webhook(user_name),
            json={
                "msgtype": "image",
                "image": {
                    "base64": base64.b64encode(image).decode("ascii"),
                    "md5": hashlib.md5(image).hexdigest(),
                },
            },
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        result = response.json()
        if int(result.get("errcode") or 0) != 0:
            raise RuntimeError(f"WeCom image send failed: {result}")


SERVER = ServerBridge()


def send_wecom_notice(task: dict[str, Any], message: str) -> None:
    create_by = str(task.get("create_by") or "").strip()
    if not create_by:
        log_step(str(task["task_id"]), "WECOM", "createBy is empty; notice skipped")
        return
    try:
        SERVER.send_wecom_text(create_by, message)
    except Exception as exc:
        log_step(str(task["task_id"]), "WECOM", f"notice failed: {exc}")


def extract_records(payload: Any) -> list[dict[str, Any]]:
    if isinstance(payload, list):
        return [item for item in payload if isinstance(item, dict)]
    if not isinstance(payload, dict):
        return []
    for name in ("data", "rows", "records", "list", "result"):
        value = payload.get(name)
        if isinstance(value, list):
            return [item for item in value if isinstance(item, dict)]
        if isinstance(value, dict):
            nested = extract_records(value)
            if nested:
                return nested
    return []


async def fetch_booking_tasks() -> list[dict[str, Any]]:
    headers = {"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"}
    response = await asyncio.to_thread(
        requests.post,
        TASK_API_URL,
        data=TASK_API_DATA,
        headers=headers,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    response.raise_for_status()
    records = extract_records(response.json())
    tasks: list[dict[str, Any]] = []
    for index, record in enumerate(records, 1):
        record_id = first_value(record, "id", "recordId", "taskId", default=str(index))
        email = first_value(record, "applicationSurname1")
        email_match = re.search(r"[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}", email, re.I)
        email = email_match.group(0) if email_match else email
        password = first_value(record, "applicationName1", default=DEFAULT_PASSWORD)
        appointment_dates, appointment_times = booking_date_time_arrays(record)
        tasks.append({
            "task_id": f"fr_{record_id}",
            "record_id": record_id,
            "record": record,
            "email": email,
            "password": password,
            "appointment_dates": appointment_dates,
            "appointment_times": appointment_times,
            "create_by": first_value(record, "createBy"),
        })
    return tasks


def refresh_cloudflare_state(force: bool = False) -> CloudflareState:
    global _CF_STATE
    now = time.monotonic()
    if _CF_STATE is not None and not force and now - _CF_STATE.created_at < CF_TTL_SECONDS:
        return _CF_STATE

    debug_port = int(os.getenv("TLS_CDP_PORT", "9222"))
    ensure_chrome(debug_port)
    print("Refreshing Cloudflare session...")
    if _CF_STATE is not None:
        refresh_chrome_page(debug_port)
    last_error: BaseException | None = None
    for _ in range(90):
        try:
            clearance, cf_bm, user_agent, _, browser_cookies = chrome_bootstrap(debug_port)
            _CF_STATE = CloudflareState(
                clearance=clearance,
                cf_bm=cf_bm,
                user_agent=user_agent,
                browser_cookies=browser_cookies,
                created_at=time.monotonic(),
            )
            for runtime in _ACCOUNT_RUNTIMES.values():
                runtime.client.import_browser_cookies(browser_cookies)
            return _CF_STATE
        except (RuntimeError, StopIteration, KeyError, urllib.error.URLError) as exc:
            last_error = exc
            time.sleep(1)
    raise RuntimeError(
        "Cloudflare session was not ready; complete the check in Chrome."
    ) from last_error


def get_account_runtime(task: dict[str, Any]) -> AccountRuntime:
    email = str(task["email"])
    password = str(task["password"])
    if not email:
        raise ValueError("server record is missing account email")
    key = email.casefold()
    now = time.monotonic()
    cf = refresh_cloudflare_state()
    runtime = _ACCOUNT_RUNTIMES.get(key)
    if (
        runtime is not None
        and runtime.password == password
        and now - runtime.login_created_at < LOGIN_TTL_SECONDS
    ):
        runtime.client.import_browser_cookies(cf.browser_cookies)
        log_step(str(task["task_id"]), "LOGIN", "Reusing login session")
        return runtime

    client = TLSContactHTTP(
        cf.clearance,
        cf.cf_bm,
        proxy=os.getenv("TLS_PROXY", ""),
        user_agent=cf.user_agent,
        impersonate=os.getenv("TLS_IMPERSONATE", "chrome142"),
    )
    client.import_browser_cookies(cf.browser_cookies)
    log_step(str(task["task_id"]), "LOGIN", f"Logging in as {email}")
    group_ids = client.login(email, password)
    if not group_ids:
        send_wecom_notice(
            task,
            f"[WARNING] TLS France account may have expired\n"
            f"Account: {email}\n"
            "Group ID count: 0\n"
            "No slot query or booking was attempted.",
        )
        raise RuntimeError(f"account may have expired; group ID count is 0: {email}")
    if len(group_ids) > 1:
        send_wecom_notice(
            task,
            f"TLS France account has multiple group IDs\nAccount: {email}\n"
            f"Groups: {', '.join(group_ids)}\nUsing: {group_ids[0]}",
        )
    group_id = group_ids[0]
    runtime = AccountRuntime(
        client=client,
        group_id=group_id,
        email=email,
        password=password,
        login_created_at=time.monotonic(),
    )
    _ACCOUNT_RUNTIMES[key] = runtime
    return runtime


def invalidate_protocol_session(task: dict[str, Any], reason: str) -> None:
    """Discard coupled CF/login state after a TLS access-control rejection."""
    global _CF_STATE
    email = str(task.get("email") or "").casefold()
    if email:
        _ACCOUNT_RUNTIMES.pop(email, None)
    _CF_STATE = None
    log_step(str(task["task_id"]), "SESSION", f"Protocol session invalidated: {reason}")


def run_booking_task(task: dict[str, Any]) -> Path | None:
    task_id = str(task["task_id"])
    requested_dates = [str(value) for value in task.get("appointment_dates") or []]
    requested_times = [str(value) for value in task.get("appointment_times") or []]
    if not requested_dates or not requested_times:
        raise ValueError("server record is missing bookDatetimeStart or bookDatetimeEnd")

    runtime = get_account_runtime(task)
    record_id = str(task["record_id"])
    if record_id in _COMPLETED_RECORD_IDS:
        log_step(task_id, "SKIP", "Record already completed in this process")
        return None

    slots = runtime.client.slots(runtime.group_id)
    slot = next(
        (
            item for item in slots
            if item.date in requested_dates and item.time in requested_times
        ),
        None,
    )
    if slot is None:
        available = ", ".join(f"{item.date} {item.time}" for item in slots) or "(none)"
        raise RuntimeError(
            f"no slot matched requested dates/times; available: {available}"
        )

    log_step(task_id, "BOOK", f"Selected {slot.date} {slot.time} [{slot.label}]")
    if slot.label == "prime":
        runtime.client.add_prime_service(runtime.group_id)
    order_url = runtime.client.book(runtime.group_id, slot)
    runtime.completed_record_ids.add(record_id)
    _COMPLETED_RECORD_IDS.add(record_id)
    try:
        SERVER.update_record(
            record_id,
            bookStatue=3,
            bookEmail=runtime.email,
            officeTime=slot.date,
            chooseDetailTimes=slot.time,
            visaTextStatus="TLS France appointment booked; creating payment QR",
        )
        log_step(task_id, "SERVER", "Booking status updated to bookStatue=3")
    except Exception as exc:
        log_step(task_id, "SERVER", f"Booking status update failed: {exc}")
    send_wecom_notice(
        task,
        f"TLS France appointment booked\nAccount: {runtime.email}\n"
        f"Group ID: {runtime.group_id}\nDate: {slot.date}\nTime: {slot.time}",
    )

    checkout_url = runtime.client.initialize_payment(order_url)
    qr_url = runtime.client.fliggy_qr(checkout_url)
    output_dir = OUTPUT_DIR / task_id
    output = output_dir / f"payment-qr-{runtime.group_id}.png"
    save_qr(qr_url, output)
    result = {
        "task_id": task_id,
        "record_id": record_id,
        "email": runtime.email,
        "group_id": runtime.group_id,
        "date": slot.date,
        "time": slot.time,
        "order_url": order_url,
        "checkout_url": checkout_url,
        "qr_url": qr_url,
        "qr_output": str(output),
    }
    output.with_suffix(".json").write_text(
        json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    try:
        qr_server_url = SERVER.upload_file(output)
        SERVER.update_record(
            record_id,
            bookStatue=3,
            download=qr_server_url,
            payUrl=qr_url,
            visaTextStatus="TLS France payment QR created",
        )
        log_step(task_id, "SERVER", f"QR result updated: {qr_server_url}")
    except Exception as exc:
        qr_server_url = ""
        log_step(task_id, "SERVER", f"QR upload/update failed: {exc}")

    create_by = str(task.get("create_by") or "").strip()
    if create_by:
        try:
            SERVER.send_wecom_image(create_by, output)
            SERVER.send_wecom_text(
                create_by,
                f"TLS France payment QR created\nAccount: {runtime.email}\n"
                f"Group ID: {runtime.group_id}\nDate: {slot.date}\nTime: {slot.time}\n"
                f"QR: {qr_server_url or '(upload failed; image attached)'}",
            )
        except Exception as exc:
            log_step(task_id, "WECOM", f"QR notice failed: {exc}")
    log_step(task_id, "DONE", f"QR saved: {output}")
    return output


async def run_cycle() -> list[dict[str, Any]]:
    tasks = await fetch_booking_tasks()
    log_step("SERVER", "LOAD", f"Loaded {len(tasks)} France records")
    results: list[dict[str, Any]] = []
    for task in tasks:
        task_id = str(task["task_id"])
        try:
            output = await asyncio.to_thread(run_booking_task, task)
            status = "completed" if output else "skipped"
            results.append({"task_id": task_id, "status": status, "output": str(output or "")})
        except Exception as exc:
            if "403" in str(exc):
                invalidate_protocol_session(task, "TLS returned HTTP 403")
            log_step(task_id, "ERROR", f"{type(exc).__name__}: {exc}")
            results.append({"task_id": task_id, "status": "failed", "error": str(exc)})
    return results


async def main() -> None:
    while True:
        cycle_started = time.monotonic()
        try:
            await run_cycle()
        except Exception as exc:
            log_step("SERVER", "ERROR", f"{type(exc).__name__}: {exc}")
        elapsed = time.monotonic() - cycle_started
        wait_seconds = max(0.0, POLL_INTERVAL_SECONDS - elapsed)
        log_step("SERVER", "WAIT", f"Next cycle in {wait_seconds:.0f}s")
        await asyncio.sleep(wait_seconds)


if __name__ == "__main__":
    asyncio.run(main())
