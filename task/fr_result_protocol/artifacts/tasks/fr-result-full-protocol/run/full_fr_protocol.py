#!/usr/bin/env python3
"""Full France-Visas + TLScontact protocol worker migrated from frDeal.py.

Chrome is used only to bootstrap short-lived Cloudflare and booking risk state.
Login, group lookup, slot query, booking, payment initialization, QR generation,
server updates, and notifications are performed through HTTP requests.
"""

import argparse
import asyncio
import base64
import json
import os
import re
import secrets
import socket
import subprocess
import time
import urllib.error
import urllib.request
import imaplib
import email as email_parser
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any
from urllib.parse import quote, urljoin, urlparse

import qrcode
import requests as server_requests
import websocket
import zmail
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
CREATE_GROUP_ACTION = "704961fd637427386aab9395cc36f1ff3ba087b63f"
REFRESH_APPLICANT_ACTION = "4055ed15d7683681ae7b4cabd34f9783f7401f302d"
SUBMIT_APPLICANT_ACTION = "405988088475ef26782e97b18e790161f808d1efae"
FRANCE_VISAS_HOME = "https://application-form.france-visas.gouv.fr/fv-fo-dde/accueil.xhtml"
USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36"

# Scheduler settings. Run directly with: python pure_http_tlscontact.py
TASK_API_URL = os.getenv("FR_TASK_API_URL", "http://47.113.118.10/auto/auto/get")
TASK_API_DATA = {
    "bookStatue": os.getenv("FR_TASK_BOOK_STATUS", "2"),
    "country": os.getenv("FR_TASK_COUNTRY", "\u6cd5\u56fd"),
}
DEFAULT_PASSWORD = os.getenv("FR_DEFAULT_PASSWORD", "Visa1288@")
POLL_INTERVAL_SECONDS = int(os.getenv("FR_POLL_SECONDS", "30"))
LOGIN_TTL_SECONDS = int(os.getenv("FR_LOGIN_TTL_SECONDS", str(20 * 60)))
CF_TTL_SECONDS = int(os.getenv("FR_CF_TTL_SECONDS", str(8 * 60)))
REQUEST_TIMEOUT_SECONDS = int(os.getenv("FR_REQUEST_TIMEOUT_SECONDS", "30"))
FRA_ONLY = os.getenv("FR_FRA_ONLY", "0").strip().casefold() not in {"0", "false", "no"}
OUTPUT_DIR = Path(__file__).resolve().parent / "results"
SERVER_BASE_URL = os.getenv("FR_SERVER_BASE_URL", "http://47.113.118.10")
WECOM_WEBHOOKS = {
    "default": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799",
    "lin001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799",
    "gaoyue001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=2c40c96f-72e3-4e28-ac80-4feb21bd5585",
    "zechao001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=cd5a3554-973f-43cb-b2b8-f66fc9046705",
    "jiapei001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=72d7ba00-f803-437b-bc41-e46f9a9abf01",
}

FRANCE_VISAS_PASSWORDS = {
    "chen13418886115@163.com": "Woainiccl001@", "chen13418886116@163.com": "Woainiccl001@",
    "chen13418886130@163.com": "Woainiccl001@", "chen13418886135@163.com": "Woainiccl001@",
    "chen13418886136@163.com": "Woainiccl001@", "chen13418886137@163.com": "Woainiccl001@",
    "chen13418886138@163.com": "Woainiccl001@", "chen13418886139@163.com": "Woainiccl001@",
    "chen13418886140@163.com": "Woainiccl001@", "chen13418886141@163.com": "Woainiccl001@",
    "chen13418886142@163.com": "Pass888888888", "chen13418886144@163.com": "Woainiccl001@",
    "chen13418886145@163.com": "Woainiccl001@", "chen13418886146@163.com": "Woainiccl001@",
    "chen13418886147@163.com": "Woainiccl001@", "chen13418886148@163.com": "Woainiccl001@",
    "chen13418886114@163.com": "Woainiccl001@", "chen13418886134@163.com": "Aa123456789!",
    "chen13418886774@163.com": "Woainiccl001@", "759528933@qq.com": "Zjy15973212818",
    "13432991018@163.com": "Visa12345678@", "huangvisa20240703@163.com": "Visa12345678@",
    "2794672257@qq.com": "Visa12345678@", "chen13418886664@163.com": "Woainiccl001@",
    "chen13418886117@163.com": "Woainiccl001@",
}
FRANCE_VISAS_EMAIL_PASSWORDS = {
    "chen13418886115@163.com": "UZdy2ezA695u2s9R", "chen13418886116@163.com": "SLhwWNeTfiAKJzHb",
    "chen13418886130@163.com": "LMXGTYQCRRWJKJXT", "chen13418886135@163.com": "Woainiccl001@",
    "chen13418886136@163.com": "Woainiccl001@", "chen13418886137@163.com": "Woainiccl001@",
    "chen13418886138@163.com": "WTjEWHBPiJjVtpfv", "chen13418886139@163.com": "Woainiccl001@",
    "chen13418886140@163.com": "Woainiccl001@", "chen13418886141@163.com": "KHdC8wbZA5ezsCar",
    "chen13418886142@163.com": "Pass888888888", "chen13418886144@163.com": "Woainiccl001@",
    "chen13418886145@163.com": "Woainiccl001@", "chen13418886146@163.com": "Woainiccl001@",
    "chen13418886147@163.com": "Woainiccl001@", "chen13418886148@163.com": "Woainiccl001@",
    "chen13418886114@163.com": "Woainiccl001@", "chen13418886134@163.com": "QRMvzqwdxv3r7jNL",
    "chen13418886774@163.com": "DTZXCTTFQAEEHWGM", "759528933@qq.com": "Zjy15973212818",
    "13432991018@163.com": "Visa12345678@", "huangvisa20240703@163.com": "Visa12345678@",
    "2794672257@qq.com": "Visa12345678@", "chen13418886664@163.com": "GYTCQTBQPADRCFLF",
    "chen13418886117@163.com": "Woainiccl001@",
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
_PENDING_TASKS: dict[str, dict[str, Any]] = {}
_POLL_COUNTER = 0

CENTER_CODES = {
    "北京": "cnBJS2fr", "广州": "cnCAN2fr", "长沙": "cnCSX2fr",
    "成都": "cnCNG2fr", "重庆": "cnCKG2fr", "福州": "cnFOC2fr",
    "杭州": "cnHGH2fr", "济南": "cnTNA2fr", "昆明": "cnKMG2fr",
    "南京": "cnNKG2fr", "上海": "cnSHA2fr", "沈阳": "cnSHE2fr",
    "深圳": "cnSZX2fr", "武汉": "cnWUH2fr", "西安": "cnXIY2fr",
    "伦敦": "gbLON2fr", "爱丁堡": "gbEDI2fr", "曼彻斯特": "gbMNC2fr",
}
FRANCE_VISAS_CENTER_NAMES = {
    "北京": "Beijing", "广州": "Canton", "长沙": "Changsha",
    "成都": "Chengdu", "重庆": "Chongqing", "福州": "Fuzhou",
    "杭州": "Hangzhou", "济南": "Jinan", "昆明": "Kunming",
    "南京": "Nankin", "上海": "Shanghai", "沈阳": "Shenyang",
    "深圳": "Shenzhen", "武汉": "Wuhan", "西安": "Xian",
}
VISA_TEMPLATES = {
    "旅游": ("short_stay", "tourism"),
    "商务": ("short_stay", "business"),
    "探亲": ("short_stay", "family_private_visit"),
}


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

    def group_ids(self) -> list[str]:
        response = self.http.get(f"{APP}/{self.lang}/travel-groups", timeout=30)
        response.raise_for_status()
        patterns = (
            r'formGroupId\\?"?:\\?"(\d+)',
            r'/(\d+)/workflow/applicants-information',
            r'"id"\s*:\s*"?(\d{6,})"?',
        )
        values: list[str] = []
        for pattern in patterns:
            values.extend(re.findall(pattern, response.text))
        return list(dict.fromkeys(values))

    @staticmethod
    def _server_action_json(text: str) -> dict[str, Any]:
        for line in reversed(text.splitlines()):
            if ":" not in line:
                continue
            _, payload = line.split(":", 1)
            try:
                value = json.loads(payload)
            except json.JSONDecodeError:
                continue
            if isinstance(value, dict):
                return value
        return {}

    def create_group(self, vac: str, name: str = "My travel group") -> str:
        url = f"{APP}/{self.lang}/travel-groups/create/cn?groupName={quote(name)}"
        self.http.get(url, timeout=30).raise_for_status()
        captcha = chrome_authenticated_captcha(
            self.http.cookies, url, "create_group", int(os.getenv("TLS_CDP_PORT", "9222"))
        )
        response = self.http.post(
            url,
            headers={**self._action_headers(CREATE_GROUP_ACTION, url), "content-type": "text/plain;charset=UTF-8"},
            data=json.dumps([vac, name, captcha], separators=(",", ":")),
            timeout=30,
        )
        response.raise_for_status()
        result = self._server_action_json(response.text)
        if result.get("status") not in {None, "OK"}:
            raise RuntimeError(f"create group failed: {result}")
        groups = self.group_ids()
        if not groups:
            raise RuntimeError("create group succeeded but no group ID was returned")
        return groups[0]

    def applicant_forms(self, group_id: str) -> list[str]:
        url = f"{APP}/{self.lang}/{group_id}/workflow/applicants-information"
        response = self.http.get(url, timeout=30)
        response.raise_for_status()
        return list(dict.fromkeys(re.findall(rf'/{group_id}/workflow/applicants-information/bio/(\d+)', response.text)))

    def ensure_applicant_forms(self, group_id: str, count: int, vac: str) -> list[str]:
        list_url = f"{APP}/{self.lang}/{group_id}/workflow/applicants-information"
        for _ in range(max(1, count + 1)):
            response = self.http.get(list_url, timeout=30)
            response.raise_for_status()
            forms = list(dict.fromkeys(
                re.findall(rf'/{group_id}/workflow/applicants-information/bio/(\d+)', response.text)
            ))
            if len(forms) >= count:
                return forms
            soup = BeautifulSoup(response.text, "html.parser")
            create_link = next((
                node.get("href") for node in soup.select("a[href]")
                if "applicant" in node.get_text(" ", strip=True).casefold()
                and any(part in str(node.get("href")) for part in ("/bio/create", "/bio/new", "/bio/add"))
            ), None)
            if create_link:
                self.http.get(urljoin(list_url, str(create_link)), timeout=30).raise_for_status()
                continue
            action_id = os.getenv("TLS_ADD_APPLICANT_ACTION", "").strip()
            if action_id:
                action = self.http.post(
                    list_url,
                    headers={**self._action_headers(action_id, list_url), "content-type": "text/plain;charset=UTF-8"},
                    data=json.dumps([group_id, self.lang, vac], separators=(",", ":")),
                    timeout=30,
                )
                action.raise_for_status()
                continue
            raise RuntimeError(
                "TLS applicant list did not expose an add-applicant link; "
                "set TLS_ADD_APPLICANT_ACTION to the action ID captured for this deployment"
            )
        raise RuntimeError(f"TLS did not create {count} applicant forms")

    def refresh_applicant_form(self, group_id: str, form_id: str, vac: str, fields: dict[str, str]) -> dict[str, Any]:
        url = f"{APP}/{self.lang}/{group_id}/workflow/applicants-information/bio/{form_id}"
        form = CurlMime()
        for name, value in fields.items():
            form.addpart(f"_1_{name}", data=str(value).encode())
        form.addpart("0", data=json.dumps([{
            "formGroupId": group_id, "responses": "$K1", "language": self.lang, "issuerId": vac,
        }], separators=(",", ":")).encode())
        response = self.http.post(
            url, headers=self._action_headers(REFRESH_APPLICANT_ACTION, url), multipart=form, timeout=30
        )
        response.raise_for_status()
        return self._server_action_json(response.text)

    def submit_applicant(
        self, group_id: str, form_id: str, vac: str, fields: dict[str, str], draft: bool = False
    ) -> dict[str, Any]:
        url = f"{APP}/{self.lang}/{group_id}/workflow/applicants-information/bio/{form_id}"
        captcha = chrome_authenticated_captcha(
            self.http.cookies, url, "applicant", int(os.getenv("TLS_CDP_PORT", "9222"))
        )
        form = CurlMime()
        for name, value in fields.items():
            form.addpart(f"_1_{name}", data=str(value).encode())
        control = [{
            "language": self.lang,
            "draft": draft,
            "responses": "$K1",
            "formId": form_id,
            "formGroupId": group_id,
            "captchaToken": captcha,
        }]
        form.addpart("0", data=json.dumps(control, separators=(",", ":")).encode())
        response = self.http.post(
            url,
            headers=self._action_headers(SUBMIT_APPLICANT_ACTION, url),
            multipart=form,
            allow_redirects=False,
            timeout=30,
        )
        if response.status_code not in {200, 303}:
            raise RuntimeError(f"applicant submission failed: {response.status_code} {response.text[:500]}")
        result = self._server_action_json(response.text)
        if result.get("body"):
            raise RuntimeError(f"applicant validation failed: {result['body']}")
        return result

    @staticmethod
    def appointment_url(group_id: str, vac: str = "cnSZX2fr") -> str:
        return f"{APP}/workflow/appointment-booking/{vac}/{group_id}"

    def slots(self, group_id: str, vac: str = "cnSZX2fr") -> list[Slot]:
        response = self.http.get(self.appointment_url(group_id, vac), timeout=30)
        response.raise_for_status()
        pattern = re.compile(r"btn-available-slot(?:-([a-z-]+))?-(\d{4}-\d{2}-\d{2})_(\d{2}:\d{2})")
        return sorted({Slot(date, time, label or "standard") for label, date, time in pattern.findall(response.text)}, key=lambda x: (x.date, x.time, x.label))

    def begin_change_appointment(self, group_id: str, vac: str) -> None:
        current_url = f"{APP}/{self.lang}/{group_id}/workflow/current-step"
        response = self.http.get(current_url, timeout=30)
        response.raise_for_status()
        soup = BeautifulSoup(response.text, "html.parser")
        change_link = next((
            str(node.get("href")) for node in soup.select("a[href]")
            if "change" in node.get_text(" ", strip=True).casefold()
            and "appointment" in node.get_text(" ", strip=True).casefold()
        ), None)
        if change_link:
            self.http.get(urljoin(current_url, change_link), timeout=30).raise_for_status()
            return
        action_id = os.getenv("TLS_CHANGE_APPOINTMENT_ACTION", "").strip()
        if action_id:
            action = self.http.post(
                current_url,
                headers={**self._action_headers(action_id, current_url), "content-type": "text/plain;charset=UTF-8"},
                data=json.dumps([group_id, self.lang, vac], separators=(",", ":")),
                timeout=30,
            )
            action.raise_for_status()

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


def france_visas_date(value: str) -> str:
    text = str(value or "").strip()
    if not text:
        return ""
    for date_format in (
        "%Y-%m-%d %H:%M:%S",
        "%Y-%m-%d",
        "%Y/%m/%d",
        "%d/%m/%Y",
    ):
        try:
            return datetime.strptime(text, date_format).strftime("%d/%m/%Y")
        except ValueError:
            continue
    return text


def record_center(record: dict[str, Any]) -> tuple[str, str]:
    name = first_value(record, "center").split("_", 1)[0]
    code = first_value(record, "centerCode", default=CENTER_CODES.get(name, "cnSZX2fr"))
    return name or "深圳", code


def record_applicants(record: dict[str, Any]) -> list[dict[str, str]]:
    applicants: list[dict[str, str]] = []
    for index in range(1, 6):
        passport = first_value(record, f"password{index}")
        if not passport:
            continue
        applicants.append({
            "index": str(index),
            "passport": passport,
            "fra": first_value(record, f"fra{index}"),
            "surname": first_value(record, f"applicationSurname{index}"),
            "given_names": first_value(record, f"applicationName{index}"),
            "birthday": first_value(record, f"birthday{index}"),
            "passport_start": first_value(record, f"passwordStarttime{index}"),
            "passport_end": first_value(record, f"passwordEndtime{index}"),
            "phone": first_value(record, f"phone{index}", default="13800000000"),
            "sex": first_value(record, f"sex{index}", default="男"),
        })
    return applicants


def tls_applicant_fields(record: dict[str, Any], applicant: dict[str, str]) -> dict[str, str]:
    visa_type = first_value(record, "type", default="旅游")
    visa_template = VISA_TEMPLATES.get(visa_type, VISA_TEMPLATES["旅游"])
    now = datetime.now()
    arrival = (now + timedelta(days=140)).date().isoformat()
    departure = (now + timedelta(days=150)).date().isoformat()
    return {
        "f_visa_type": visa_template[0],
        "f_trav_purpose": visa_template[1],
        "f_cai": applicant["fra"],
        "f_pers_surnames": applicant["surname"],
        "f_pers_givennames": applicant["given_names"],
        "f_pers_sex": "m" if applicant["sex"] in {"男", "Male", "M"} else "f",
        "f_pers_birth_date": applicant["birthday"],
        "f_pers_nationality": "cn",
        "fi_pers_province": first_value(record, "province", default="guangdong"),
        "f_identity_type": "ordinary_passport",
        "f_pass_num": applicant["passport"],
        "f_pers_mobile_phone": "+86" + re.sub(r"\D", "", applicant["phone"])[-11:],
        "fi_trav_origin_departure_date": arrival,
        "f_trav_departure_date": arrival,
        "f_trav_arrival_date": departure,
        "f_trav_go_to_domtom": "f",
        "fi_fingerprints_collected": "f",
        "fi_first_schengen_trip": "f",
    }


def booking_date_time_arrays(record: dict[str, Any]) -> tuple[list[str], list[str]]:
    start_text = first_value(
        record, "bookDatetimeStart", "bookingDatetimeStart", "appointmentDatetimeStart"
    )
    end_text = first_value(
        record, "bookDatetimeEnd", "bookingDatetimeEnd", "appointmentDatetimeEnd"
    )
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
    remainder = slot_start.minute % 5
    if start.second or remainder:
        slot_start += timedelta(minutes=(5 - remainder) % 5 or 5)
        slot_start = slot_start.replace(second=0, microsecond=0)
    base = datetime(2000, 1, 1)
    current_slot = datetime.combine(base.date(), slot_start.time())
    slot_end = datetime.combine(base.date(), end.time())
    times: list[str] = []
    while current_slot <= slot_end:
        times.append(current_slot.strftime("%H:%M"))
        current_slot += timedelta(minutes=5)
    return dates, times


class FranceVisasHTTP:
    """Stateful JSF/PrimeFaces client for the France-Visas application site."""

    def __init__(self, proxy: str = "") -> None:
        self.http = requests.Session(
            impersonate=os.getenv("FRANCE_VISAS_IMPERSONATE", "chrome142"),
            proxy=proxy or None,
            headers={"user-agent": USER_AGENT, "accept-language": "en-US,en;q=0.9"},
        )
        self.page_url = FRANCE_VISAS_HOME
        self.html = ""

    def _install_system_dns_overrides(self) -> None:
        entries: list[str] = []
        for host in (
            "application-form.france-visas.gouv.fr",
            "connect.france-visas.gouv.fr",
        ):
            addresses = {
                item[4][0]
                for item in socket.getaddrinfo(host, 443, family=socket.AF_INET)
            }
            if addresses:
                entries.append(f"{host}:443:{sorted(addresses)[0]}")
        if entries:
            self.http.curl_options[CurlOpt.RESOLVE] = entries

    def _request(self, method: str, url: str, **kwargs: Any) -> Any:
        transient_markers = (
            "could not resolve host",
            "failed to connect",
            "connection reset",
            "connection timed out",
        )
        for attempt in range(3):
            try:
                request_method = getattr(self.http, method.lower())
                return request_method(url, **kwargs)
            except Exception as exc:
                is_transient = any(marker in str(exc).casefold() for marker in transient_markers)
                if not is_transient or attempt == 2:
                    raise
                if "resolve host" in str(exc).casefold():
                    self._install_system_dns_overrides()
                time.sleep(2 * (attempt + 1))
        raise RuntimeError("France-Visas request retry exhausted")

    def get(self, url: str = FRANCE_VISAS_HOME) -> BeautifulSoup:
        response = self._request("GET", url, timeout=REQUEST_TIMEOUT_SECONDS)
        response.raise_for_status()
        self.page_url, self.html = str(response.url), response.text
        return BeautifulSoup(self.html, "html.parser")

    def primefaces_submit(
        self,
        control_text: str,
        form_id: str,
        updates: dict[str, Any] | None = None,
    ) -> BeautifulSoup:
        soup = BeautifulSoup(self.html, "html.parser")
        form = soup.select_one(f'form[id="{form_id}"]')
        if form is None:
            raise RuntimeError(f"France-Visas JSF form not found: {form_id}")
        control_name, _ = self._submit_control(form, control_text)
        control = form.select_one(f'[name="{control_name}"], [id="{control_name}"]')
        if control is None:
            raise RuntimeError(f"France-Visas control not found: {control_text}")
        onclick = str(control.get("onclick") or "")

        def ajax_value(key: str, default: str) -> str:
            match = re.search(rf'\b{key}:\s*"([^"]+)"', onclick)
            return match.group(1) if match else default

        source = ajax_value("s", control_name)
        execute = ajax_value("p", form_id)
        render = ajax_value("u", form_id)
        data = self._form_values(form)
        data.update({str(key): str(value) for key, value in (updates or {}).items() if value is not None})
        data.update({
            "jakarta.faces.partial.ajax": "true",
            "jakarta.faces.source": source,
            "jakarta.faces.partial.execute": execute.replace(",", " "),
            "jakarta.faces.partial.render": render.replace(",", " "),
            source: source,
        })
        target = urljoin(self.page_url, str(form.get("action") or self.page_url))
        response = self._request(
            "POST",
            target,
            data=data,
            headers={
                "accept": "application/xml, text/xml, */*; q=0.01",
                "faces-request": "partial/ajax",
                "x-requested-with": "XMLHttpRequest",
                "origin": "https://application-form.france-visas.gouv.fr",
                "referer": self.page_url,
            },
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        partial = BeautifulSoup(response.text, "xml")
        redirect = partial.select_one("redirect[url]")
        if redirect is not None:
            return self.get(urljoin(self.page_url, str(redirect["url"])))
        for update in partial.select("update[id]"):
            update_id = str(update.get("id") or "")
            replacement_html = update.get_text()
            if update_id == "jakarta.faces.ViewState":
                view_state = soup.select_one('input[name="jakarta.faces.ViewState"]')
                if view_state is not None:
                    view_state["value"] = replacement_html
                continue
            current = soup.find(id=update_id)
            if current is None:
                continue
            replacement = BeautifulSoup(replacement_html, "html.parser")
            nodes = [node for node in replacement.contents if str(node).strip()]
            if nodes:
                current.replace_with(*nodes)
        self.page_url, self.html = str(response.url), str(soup)
        return soup

    @staticmethod
    def _keycloak_context_value(html: str, name: str) -> str:
        match = re.search(
            rf'"{re.escape(name)}"\s*:\s*"((?:\\.|[^"\\])*)"',
            html,
        )
        if not match:
            return ""
        return str(json.loads(f'"{match.group(1)}"'))

    def _keycloak_post(self, fields: dict[str, str]) -> BeautifulSoup:
        login_action = self._keycloak_context_value(self.html, "loginAction")
        if not login_action:
            raise RuntimeError(
                f"France-Visas Keycloak loginAction was not found: {self.page_url}"
            )
        response = self._request(
            "POST",
            login_action,
            data=fields,
            headers={
                "origin": "https://connect.france-visas.gouv.fr",
                "referer": self.page_url,
            },
            allow_redirects=True,
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        self.page_url, self.html = str(response.url), response.text
        return BeautifulSoup(self.html, "html.parser")

    def _keycloak_login(self, username: str, password: str) -> BeautifulSoup:
        return self._keycloak_post({
            "username": username,
            "password": password,
            "credentialId": "",
        })

    @staticmethod
    def _form_values(soup: BeautifulSoup) -> dict[str, str]:
        values: dict[str, str] = {}
        for node in soup.select("input[name]"):
            field_type = str(node.get("type") or "text").lower()
            if field_type in {"submit", "button", "image", "file"}:
                continue
            if field_type in {"checkbox", "radio"} and not node.has_attr("checked"):
                continue
            values[str(node["name"])] = str(node.get("value") or "")
        for node in soup.select("select[name]"):
            selected = node.select_one("option[selected]") or node.select_one("option")
            values[str(node["name"])] = str(selected.get("value") or "") if selected else ""
        return values

    @staticmethod
    def _submit_control(soup: BeautifulSoup, text: str) -> tuple[str, str]:
        wanted = text.casefold()
        for node in soup.select("button[name], input[type=submit][name], a[id]"):
            label = " ".join(node.get_text(" ", strip=True).split()) or str(node.get("value") or node.get("title") or "")
            if wanted in label.casefold():
                name = str(node.get("name") or node.get("id") or "")
                return name, str(node.get("value") or name)
        raise RuntimeError(f"France-Visas control not found: {text}")

    def submit(
        self,
        updates: dict[str, Any],
        control_text: str | None = None,
        form_id: str | None = None,
    ) -> BeautifulSoup:
        soup = BeautifulSoup(self.html, "html.parser") if self.html else self.get()
        form = soup.select_one(f'form[id="{form_id}"]') if form_id else None
        if form is None and updates:
            for candidate in soup.select("form"):
                if any(candidate.select_one(f'[name="{key}"]') for key in updates):
                    form = candidate
                    break
        if form is None and control_text:
            wanted = control_text.casefold()
            for candidate in soup.select("form"):
                labels = " ".join(candidate.get_text(" ", strip=True).split()).casefold()
                if wanted in labels:
                    form = candidate
                    break
        if form is None:
            form = soup.select_one("form")
        if form is None:
            raise RuntimeError("France-Visas JSF form not found")
        data = self._form_values(form)
        data.update({str(key): str(value) for key, value in updates.items() if value is not None})
        if control_text:
            name, value = self._submit_control(form, control_text)
            data[name] = value
        target = urljoin(self.page_url, str(form.get("action") or self.page_url))
        response = self._request("POST", target, data=data, timeout=REQUEST_TIMEOUT_SECONDS)
        response.raise_for_status()
        self.page_url, self.html = str(response.url), response.text
        return BeautifulSoup(self.html, "html.parser")

    def login(self, username: str, password: str, email_password: str = "") -> None:
        soup = self.get()
        username_name = (soup.select_one('input[name="username"]') or {}).get("name", "username")
        password_name = (soup.select_one('input[name="password"]') or {}).get("name", "password")
        credentials = {username_name: username, password_name: password}
        if self._keycloak_context_value(self.html, "loginAction"):
            soup = self._keycloak_login(username, password)
        elif soup.select_one("form#kc-form-login"):
            soup = self.submit(credentials)
        else:
            last_error: Exception | None = None
            for label in ("Sign in", "Log in", "Login", "Se connecter", "登录"):
                try:
                    soup = self.submit(credentials, label)
                    break
                except RuntimeError as exc:
                    last_error = exc
            else:
                raise RuntimeError(
                    f"France-Visas login submit control was not found: {self.page_url}"
                ) from last_error
        page_id = self._keycloak_context_value(self.html, "pageId")
        if page_id == "email-code-form" or soup.select_one('input[name="emailCode"]'):
            if not email_password:
                raise RuntimeError("France-Visas requested email OTP but email password is empty")
            if page_id == "email-code-form":
                for attempt in range(6):
                    time.sleep(5 if attempt == 0 else 3)
                    otp = self.read_email_otp(username, email_password)
                    soup = self._keycloak_post({"emailCode": otp})
                    page_id = self._keycloak_context_value(self.html, "pageId")
                    if page_id != "email-code-form":
                        break
            elif soup.select_one("form#kc-form-login"):
                otp = self.read_email_otp(username, email_password)
                self.submit({"emailCode": otp})
            else:
                otp = self.read_email_otp(username, email_password)
                self.submit({"emailCode": otp}, "Submit")
        if "connect.france-visas.gouv.fr" in self.page_url:
            raise RuntimeError(
                f"France-Visas Keycloak login did not reach the application: {self.page_url}"
            )

    @staticmethod
    def read_email_otp(username: str, email_password: str) -> str:
        domain = username.rsplit("@", 1)[-1].lower()
        if domain in {"163.com", "126.com"}:
            message = zmail.server(username, email_password).get_latest()
            if not message:
                raise RuntimeError("France-Visas OTP mailbox is empty")
            body = "\n".join(message.get("content_text") or message.get("content_html") or [])
            match = re.search(r"\b(\d{6})\b", body)
            if match:
                return match.group(1)
            raise RuntimeError("France-Visas OTP was not found in the latest email")
        host = os.getenv("FRANCE_VISAS_IMAP_HOST", "imap.163.com" if domain == "163.com" else f"imap.{domain}")
        with imaplib.IMAP4_SSL(host) as mailbox:
            mailbox.login(username, email_password)
            mailbox.select("INBOX")
            _, ids = mailbox.search(None, "ALL")
            for message_id in reversed(ids[0].split()[-30:]):
                _, raw = mailbox.fetch(message_id, "(RFC822)")
                message = email_parser.message_from_bytes(raw[0][1])
                body = ""
                for part in message.walk():
                    if part.get_content_type() in {"text/plain", "text/html"}:
                        body += (part.get_payload(decode=True) or b"").decode(part.get_content_charset() or "utf-8", "ignore")
                match = re.search(r"\b(\d{6})\b", body)
                if match:
                    return match.group(1)
        raise RuntimeError("France-Visas OTP was not found in the mailbox")

    @staticmethod
    def _select_field(soup: BeautifulSoup, select_id: str, label: str) -> tuple[str, str]:
        select = soup.select_one(
            f'select[id="{select_id}"], select[id="{select_id}_input"]'
        )
        if select is None:
            raise RuntimeError(f"France-Visas select not found: {select_id}")
        wanted = label.casefold()
        for option in select.select("option"):
            if wanted in option.get_text(" ", strip=True).casefold():
                return str(select.get("name") or select.get("id")), str(option.get("value") or "")
        raise RuntimeError(f"France-Visas option not found: {select_id} -> {label}")

    def select_and_refresh(self, soup: BeautifulSoup, select_id: str, label: str) -> BeautifulSoup:
        name, value = self._select_field(soup, select_id, label)
        select = soup.select_one(f'select[name="{name}"]')
        onchange = str(select.get("onchange") or "") if select else ""
        source_match = re.search(r'\bs:\s*"([^"]+)"', onchange)
        execute_match = re.search(r'\bp:\s*"([^"]+)"', onchange)
        render_match = re.search(r'\bu:\s*"([^"]+)"', onchange)
        if not source_match or not execute_match or not render_match:
            return self.submit({name: value}, form_id=name.split(":", 1)[0])

        form_id = name.split(":", 1)[0]
        form = soup.select_one(f'form[id="{form_id}"]')
        if form is None:
            raise RuntimeError(f"France-Visas JSF form not found: {form_id}")
        if select is not None:
            for option in select.select("option"):
                if str(option.get("value") or "") == value:
                    option["selected"] = "selected"
                else:
                    option.attrs.pop("selected", None)
        source = source_match.group(1)
        data = self._form_values(form)
        data[name] = value
        data.update({
            "jakarta.faces.partial.ajax": "true",
            "jakarta.faces.source": source,
            "jakarta.faces.partial.execute": execute_match.group(1).replace(",", " "),
            "jakarta.faces.partial.render": render_match.group(1).replace(",", " "),
            "jakarta.faces.behavior.event": "change",
            "jakarta.faces.partial.event": "change",
        })
        target = urljoin(self.page_url, str(form.get("action") or self.page_url))
        response = self._request(
            "POST",
            target,
            data=data,
            headers={
                "accept": "application/xml, text/xml, */*; q=0.01",
                "faces-request": "partial/ajax",
                "x-requested-with": "XMLHttpRequest",
                "origin": "https://application-form.france-visas.gouv.fr",
                "referer": self.page_url,
            },
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        partial = BeautifulSoup(response.text, "xml")
        for update in partial.select("update[id]"):
            update_id = str(update.get("id") or "")
            replacement_html = update.get_text()
            if update_id == "jakarta.faces.ViewState":
                view_state = soup.select_one('input[name="jakarta.faces.ViewState"]')
                if view_state is not None:
                    view_state["value"] = replacement_html
                continue
            current = soup.find(id=update_id)
            if current is None:
                continue
            replacement = BeautifulSoup(replacement_html, "html.parser")
            nodes = [node for node in replacement.contents if str(node).strip()]
            if nodes:
                current.replace_with(*nodes)
        self.page_url, self.html = str(response.url), str(soup)
        return soup

    def create_application(self, applicant: dict[str, str], center_name: str, visa_type: str) -> str:
        soup = BeautifulSoup(self.html, "html.parser")
        if (
            soup.select_one('select[id="formStep1:visas-selected-nationality_input"]') is None
            and soup.select_one('form[id="formAccueilUsager"]') is None
        ):
            soup = self.get(FRANCE_VISAS_HOME)
        existing_refs = set(re.findall(r"FRA1[A-Z]{2}\d{11}", soup.get_text(" ", strip=True)))
        if soup.select_one('select[id="formStep1:visas-selected-nationality_input"]') is None:
            incomplete = next(
                (
                    group.select_one('a[title="Edit application"]')
                    for group in soup.select("fieldset")
                    if not re.search(r"FRA1[A-Z]{2}\d{11}", group.get_text(" ", strip=True))
                    and group.select_one('a[title="Edit application"]') is not None
                ),
                None,
            )
            create_button = next(
                (
                    node
                    for node in soup.select("button, input[type=submit]")
                    if "create a new application" in (
                        node.get_text(" ", strip=True) or str(node.get("value") or "")
                    ).casefold()
                ),
                None,
            )
            if incomplete is not None:
                soup = self.submit({}, "Edit application", form_id="formAccueilUsager")
            elif create_button is not None and not create_button.has_attr("disabled"):
                soup = self.submit(
                    {},
                    "Create a new application",
                    form_id="formAccueilUsager",
                )
            else:
                raise RuntimeError("France-Visas has no editable draft and cannot create a new group")
        if (
            soup.select_one('select[id="formStep1:visas-selected-nationality_input"]') is None
            and re.search(r"/step[2-6]\.xhtml(?:$|[?#])", self.page_url)
        ):
            soup = self.get(urljoin(self.page_url, "step1.xhtml"))
        if soup.select_one('select[id="formStep1:visas-selected-nationality_input"]') is None:
            raise RuntimeError(f"France-Visas did not open Step 1 from {self.page_url}")
        france_visas_center = FRANCE_VISAS_CENTER_NAMES.get(center_name, center_name)
        for select_id, label in (
            ("formStep1:visas-selected-nationality", "Chinese"),
            ("formStep1:Visas-selected-deposit-country", "China"),
            ("formStep1:Visas-selected-stayDuration", "Short-stay"),
            ("formStep1:Visas-selected-destination", "France"),
            ("formStep1:Visas-selected-deposit-town", france_visas_center),
            ("formStep1:Visas-selected-authority", "China"),
            ("formStep1:Visas-dde-travel-document", "Ordinary passport"),
        ):
            soup = self.select_and_refresh(soup, select_id, label)
        purpose = {"旅游": "Tourism", "商务": "Business", "探亲": "Family"}.get(visa_type, "Tourism")
        soup = self.select_and_refresh(soup, "formStep1:Visas-selected-purposeCategory", purpose)
        purpose_detail = {
            "旅游": "Tourism / Private visit",
            "商务": "Business trip",
            "探亲": "Family visit",
        }.get(visa_type, "Tourism / Private visit")
        try:
            soup = self.select_and_refresh(soup, "formStep1:Visas-selected-purpose", purpose_detail)
        except RuntimeError:
            pass
        step1 = {
            "formStep1:Visas-dde-travel-document-number": applicant["passport"],
            "formStep1:Visas-dde-release_date_real_input": france_visas_date(applicant.get("passport_start", "")),
            "formStep1:Visas-dde-expiration_date_input": france_visas_date(applicant.get("passport_end", "")),
        }
        soup = self.submit(step1, "Verify")
        if "next" not in soup.get_text(" ", strip=True).casefold():
            errors = [
                " ".join(node.get_text(" ", strip=True).split())
                for node in soup.select(".ui-message-error, .ui-messages-error, [role=alert]")
                if node.get_text(" ", strip=True)
            ]
            detail = "; ".join(dict.fromkeys(errors)) or "Verify did not expose the Next control"
            raise RuntimeError(f"France-Visas Step 1 validation failed: {detail}")
        soup = self.primefaces_submit("Next", "formStep1")
        if soup.select_one('[name="formStep1:btnValiderModal"], [id="formStep1:btnValiderModal"]') is None:
            raise RuntimeError("France-Visas passport confirmation control was not found")
        self.primefaces_submit("Yes", "formStep1")
        soup = self.get(FRANCE_VISAS_HOME)
        refs = re.findall(r"FRA1[A-Z]{2}\d{11}", soup.get_text(" ", strip=True))
        if not refs:
            raise RuntimeError("France-Visas application completed but FRA reference was not found")
        return next((ref for ref in refs if ref not in existing_refs), refs[0])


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

    def get_tls_account(self, email: str = "") -> tuple[str, str]:
        response = self.session.post(
            f"{SERVER_BASE_URL}/account/account/getOne",
            data={"county": TASK_API_DATA["country"], "account": email},
            headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        result = response.json()
        rows = result.get("rows") or []
        if int(result.get("code", 200)) == 500 or not rows:
            raise RuntimeError(f"TLS account record was not found: {email or '(unassigned)'}")
        account = str(rows[0].get("account") or "").strip()
        password = str(rows[0].get("password") or "").strip()
        if not account or not password:
            raise RuntimeError("TLS account service returned an incomplete account")
        return account, password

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
    global _POLL_COUNTER
    _POLL_COUNTER += 1
    headers = {"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"}
    records: list[dict[str, Any]] = []
    fallback = {0: "8", 2: "5", 1: "7"}[_POLL_COUNTER % 3]
    statuses = [TASK_API_DATA["bookStatue"], fallback]
    for status in dict.fromkeys(statuses):
        response = await asyncio.to_thread(
            server_requests.post,
            TASK_API_URL,
            data={**TASK_API_DATA, "bookStatue": status},
            headers=headers,
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        payload = response.json()
        found = extract_records(payload)
        if not found and isinstance(payload, dict) and payload.get("id"):
            found = [payload]
        records.extend(found)
        if found:
            break
        if status == statuses[0] and int(payload.get("code", 200)) != 500:
            break
    tasks: list[dict[str, Any]] = []
    for index, record in enumerate(records, 1):
        record_id = first_value(record, "id", "recordId", "taskId", default=str(index))
        email = first_value(record, "bookEmail")
        password = ""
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
            "book_status": int(first_value(record, "bookStatue", default="2")),
            "operation_status": int(first_value(record, "bookStatueOpear", default="0")),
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
    email = str(task.get("email") or "").strip()
    password = str(task.get("password") or "").strip()
    if not email or not password:
        email, password = SERVER.get_tls_account(email)
        task["email"] = email
        task["password"] = password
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
        _, vac = record_center(task["record"])
        if int(task.get("operation_status") or 0) == 4 or record_applicants(task["record"]):
            log_step(str(task["task_id"]), "GROUP", f"Creating travel group for {vac}")
            group_ids = [client.create_group(vac)]
        else:
            send_wecom_notice(
                task,
                f"[WARNING] TLS France account may have expired\n"
                f"Account: {email}\nGroup ID count: 0",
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


def ensure_france_visas_references(task: dict[str, Any]) -> list[dict[str, str]]:
    record = task["record"]
    applicants = record_applicants(record)
    missing = [item for item in applicants if not item["fra"]]
    if not missing:
        return applicants
    account = first_value(record, "fillForm")
    account_key = account.casefold()
    password = first_value(
        record,
        "fillFormPassword",
        "franceVisasPassword",
        default=FRANCE_VISAS_PASSWORDS.get(account_key, ""),
    )
    email_password = first_value(
        record,
        "emailPassword",
        "mailPassword",
        default=FRANCE_VISAS_EMAIL_PASSWORDS.get(account_key, ""),
    )
    if not account or not password:
        raise RuntimeError("FRA reference is missing and France-Visas account credentials are incomplete")
    center_name, _ = record_center(record)
    client = FranceVisasHTTP(proxy=os.getenv("FRANCE_VISAS_PROXY", ""))
    client.login(account, password, email_password)
    for applicant in missing:
        fra = client.create_application(applicant, center_name, first_value(record, "type", default="旅游"))
        applicant["fra"] = fra
        record[f"fra{applicant['index']}"] = fra
        SERVER.update_record(task["record_id"], **{f"fra{applicant['index']}": fra})
        log_step(str(task["task_id"]), "FRANCE-VISAS", f"Generated {fra}")
    return applicants


def ensure_tls_applicants(
    task: dict[str, Any],
    runtime: AccountRuntime,
    applicants: list[dict[str, str]] | None = None,
) -> None:
    record = task["record"]
    if applicants is None:
        applicants = ensure_france_visas_references(task)
    if not applicants:
        return
    _, vac = record_center(record)
    forms = runtime.client.ensure_applicant_forms(runtime.group_id, len(applicants), vac)
    for applicant, form_id in zip(applicants, forms):
        fields = tls_applicant_fields(record, applicant)
        runtime.client.refresh_applicant_form(runtime.group_id, form_id, vac, fields)
        runtime.client.submit_applicant(
            runtime.group_id,
            form_id,
            vac,
            fields,
            draft=int(task.get("book_status") or 0) == 7,
        )
    SERVER.update_record(
        task["record_id"],
        bookStatueOpear=4,
        bookEmail=runtime.email,
        visaTextStatus="France-Visas references and TLS applicants completed by protocol",
    )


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
    book_status = int(task.get("book_status") or 2)
    requested_dates = [str(value) for value in task.get("appointment_dates") or []]
    requested_times = [str(value) for value in task.get("appointment_times") or []]
    _, vac = record_center(task["record"])
    record_id = str(task["record_id"])
    if record_id in _COMPLETED_RECORD_IDS:
        log_step(task_id, "SKIP", "Record already completed in this process")
        return None

    needs_applicant_sync = int(task.get("operation_status") or 0) != 4 or book_status == 7
    applicants: list[dict[str, str]] | None = None
    if needs_applicant_sync:
        log_step(task_id, "FRANCE-VISAS", "Creating missing FRA references by protocol")
        applicants = ensure_france_visas_references(task)

    if FRA_ONLY:
        generated = ", ".join(item["fra"] for item in applicants or [] if item.get("fra"))
        log_step(task_id, "DONE", f"FRA references saved to server: {generated or '(none)'}")
        return None

    runtime = get_account_runtime(task)

    if needs_applicant_sync:
        log_step(task_id, "TLS-APPLICANTS", "Synchronizing applicants by protocol")
        ensure_tls_applicants(task, runtime, applicants)

    if book_status == 7:
        SERVER.update_record(
            record_id,
            bookStatue=7,
            bookStatueOpear=4,
            bookEmail=runtime.email,
            visaTextStatus="France-Visas and TLS applicant forms completed by protocol",
        )
        send_wecom_notice(
            task,
            f"TLS France applicant forms completed\nAccount: {runtime.email}\nGroup ID: {runtime.group_id}",
        )
        log_step(task_id, "DONE", "Fill-only task completed")
        return None

    if book_status == 5:
        order_url = f"{APP}/{runtime.client.lang}/{runtime.group_id}/workflow/order-summary"
        return finish_payment(task, runtime, order_url, "", "", vac)

    if book_status in {2, 8} and (not requested_dates or not requested_times):
        record = task["record"]
        start_raw = first_value(
            record, "bookDatetimeStart", "bookingDatetimeStart", "appointmentDatetimeStart"
        )
        end_raw = first_value(
            record, "bookDatetimeEnd", "bookingDatetimeEnd", "appointmentDatetimeEnd"
        )
        raise ValueError(
            "server record has no usable appointment range: "
            f"bookDatetimeStart={start_raw!r}, bookDatetimeEnd={end_raw!r}"
        )

    if book_status == 8:
        runtime.client.begin_change_appointment(runtime.group_id, vac)
    slots = runtime.client.slots(runtime.group_id, vac)
    if book_status == 8:
        matching = [item for item in slots if item.date in requested_dates and item.time in requested_times]
        normal = [f"{item.date} {item.time}" for item in slots if item.label != "prime"]
        prime = [f"{item.date} {item.time}" for item in slots if item.label == "prime"]
        message = (
            f"TLS France slot scan\nAccount: {runtime.email}\nGroup ID: {runtime.group_id}\n"
            f"Matching: {', '.join(f'{item.date} {item.time} [{item.label}]' for item in matching) or '(none)'}\n"
            f"Normal: {', '.join(normal) or '(none)'}\nPrime: {', '.join(prime) or '(none)'}"
        )
        send_wecom_notice(task, message)
        SERVER.update_record(record_id, visaTextStatus=message, bookEmail=runtime.email)
        log_step(task_id, "SCAN", f"Found {len(slots)} slots; {len(matching)} matched")
        if not matching:
            return None
        slots = matching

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
        runtime.client.add_prime_service(runtime.group_id, vac)
    order_url = runtime.client.book(runtime.group_id, slot, vac)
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

    return finish_payment(task, runtime, order_url, slot.date, slot.time, vac)


def finish_payment(
    task: dict[str, Any],
    runtime: AccountRuntime,
    order_url: str,
    date: str,
    slot_time: str,
    vac: str = "cnSZX2fr",
) -> Path:
    task_id = str(task["task_id"])
    record_id = str(task["record_id"])
    checkout_url = runtime.client.initialize_payment(order_url)
    qr_url = runtime.client.fliggy_qr(checkout_url, vac)
    output_dir = OUTPUT_DIR / task_id
    output = output_dir / f"payment-qr-{runtime.group_id}.png"
    save_qr(qr_url, output)
    result = {
        "task_id": task_id,
        "record_id": record_id,
        "email": runtime.email,
        "group_id": runtime.group_id,
        "date": date,
        "time": slot_time,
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
                f"Group ID: {runtime.group_id}\nDate: {date or '(existing order)'}\n"
                f"Time: {slot_time or '(existing order)'}\n"
                f"QR: {qr_server_url or '(upload failed; image attached)'}",
            )
        except Exception as exc:
            log_step(task_id, "WECOM", f"QR notice failed: {exc}")
    log_step(task_id, "DONE", f"QR saved: {output}")
    return output


async def run_cycle() -> list[dict[str, Any]]:
    fetched_tasks = await fetch_booking_tasks()
    for task in fetched_tasks:
        _PENDING_TASKS[str(task["task_id"])] = task
    tasks = list(_PENDING_TASKS.values())
    log_step(
        "SERVER",
        "LOAD",
        f"Loaded {len(fetched_tasks)} France records; pending {len(tasks)}",
    )
    results: list[dict[str, Any]] = []
    for task in tasks:
        task_id = str(task["task_id"])
        try:
            output = await asyncio.to_thread(run_booking_task, task)
            status = "completed" if output else "skipped"
            results.append({"task_id": task_id, "status": status, "output": str(output or "")})
            _PENDING_TASKS.pop(task_id, None)
        except Exception as exc:
            if "403" in str(exc):
                invalidate_protocol_session(task, "TLS returned HTTP 403")
            log_step(task_id, "ERROR", f"{type(exc).__name__}: {exc}")
            try:
                SERVER.update_record(
                    task["record_id"],
                    visaTextStatus=f"{type(exc).__name__}: {exc}"[:1000],
                )
            except Exception as update_exc:
                log_step(task_id, "SERVER", f"Error status update failed: {update_exc}")
            results.append({"task_id": task_id, "status": "failed", "error": str(exc)})
    return results


async def main(run_once: bool = False) -> None:
    while True:
        cycle_started = time.monotonic()
        try:
            await run_cycle()
        except Exception as exc:
            log_step("SERVER", "ERROR", f"{type(exc).__name__}: {exc}")
        if run_once:
            return
        elapsed = time.monotonic() - cycle_started
        wait_seconds = max(0.0, POLL_INTERVAL_SECONDS - elapsed)
        log_step("SERVER", "WAIT", f"Next cycle in {wait_seconds:.0f}s")
        await asyncio.sleep(wait_seconds)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="France-Visas and TLScontact protocol worker")
    parser.add_argument("--once", action="store_true", help="Run one server polling cycle and exit")
    args = parser.parse_args()
    asyncio.run(main(run_once=args.once))
