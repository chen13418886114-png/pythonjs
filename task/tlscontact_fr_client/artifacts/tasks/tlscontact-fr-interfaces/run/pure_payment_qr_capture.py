#!/usr/bin/env python3
"""Replay the TLS payment Server Action over HTTP and export its Fliggy QR."""

import json
import os
import re
import time
import urllib.request
from itertools import count
from pathlib import Path
from urllib.parse import urljoin, urlparse

import qrcode
import websocket
from bs4 import BeautifulSoup
from curl_cffi import requests
from curl_cffi.const import CurlOpt

APP = "https://visas-fr.tlscontact.com"
PAY = "https://payment.visas-fr.tlscontact.com"
PAYMENT_ACTION = "7c95878904e6b25b6c9a36e2b6a8d8c0a5b5bebdee"
USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36"


class CDP:
    def __init__(self, ws_url: str):
        self.ws = websocket.create_connection(ws_url, suppress_origin=True, timeout=45)
        self.ids = count(1)

    def close(self):
        self.ws.close()

    def call(self, method: str, params=None):
        message_id = next(self.ids)
        self.ws.send(json.dumps({"id": message_id, "method": method, "params": params or {}}))
        while True:
            event = json.loads(self.ws.recv())
            if event.get("id") == message_id:
                if "error" in event:
                    raise RuntimeError(event["error"])
                return event.get("result", {})

    def wait_event(self, method: str, timeout=45):
        self.ws.settimeout(timeout)
        while True:
            event = json.loads(self.ws.recv())
            if event.get("method") == method:
                return event["params"]


def browser_page() -> dict:
    with urllib.request.urlopen("http://127.0.0.1:9222/json", timeout=5) as response:
        targets = json.load(response)
    return next(x for x in targets if x["type"] == "page" and "visas-fr.tlscontact.com" in x["url"])


def make_session() -> requests.Session:
    return requests.Session(
        impersonate="chrome",
        headers={"user-agent": USER_AGENT, "accept-language": "zh-CN,zh;q=0.9,en;q=0.8"},
        curl_options={CurlOpt.RESOLVE: [
            "visas-fr.tlscontact.com:443:104.18.14.53",
            "i2-auth.visas-fr.tlscontact.com:443:104.18.15.53",
            "payment.visas-fr.tlscontact.com:443:51.77.19.225",
        ]},
    )


def direct_login(session: requests.Session, cdp: CDP) -> str:
    seen = set()
    for cookie in reversed(cdp.call("Storage.getCookies").get("cookies", [])):
        if cookie["name"] in {"cf_clearance", "__cf_bm"} and cookie["name"] not in seen:
            session.cookies.set(cookie["name"], cookie["value"], domain=".visas-fr.tlscontact.com", path="/")
            seen.add(cookie["name"])
    login_page = session.get(f"{APP}/en-us/login", timeout=30)
    login_page.raise_for_status()
    form = BeautifulSoup(login_page.text, "html.parser").select_one("form[action]")
    if form is None:
        raise RuntimeError("login form not found")
    result = session.post(urljoin(login_page.url, form["action"]), data={
        "username": os.environ["TLS_EMAIL"],
        "password": os.environ["TLS_PASSWORD"],
        "g-recaptcha-response": "",
    }, timeout=30)
    if "travel-groups" not in str(result.url):
        raise RuntimeError(f"login failed: {result.status_code} {result.url}")
    match = re.search(r'formGroupId\\?"?:\\?"(\d+)', result.text)
    if not match:
        raise RuntimeError("group id not found")
    return match.group(1)


def copy_http_cookies_to_browser(session: requests.Session, cdp: CDP):
    cookies = [{
        "name": c.name, "value": c.value, "domain": c.domain,
        "path": c.path or "/", "secure": True,
    } for c in session.cookies.jar]
    cdp.call("Network.enable")
    cdp.call("Network.setCookies", {"cookies": cookies})


def capture_payment_action(cdp: CDP, order_url: str) -> tuple[str, dict]:
    cdp.call("Page.enable")
    cdp.call("Page.navigate", {"url": order_url})
    deadline = time.time() + 45
    while time.time() < deadline:
        result = cdp.call("Runtime.evaluate", {
            "expression": "document.readyState + '|' + !!document.querySelector('input[name=\"basketType\"]')",
            "returnByValue": True,
        })
        if result["result"].get("value", "").endswith("|true"):
            break
        time.sleep(0.5)
    else:
        raise RuntimeError("payment form did not load")

    cdp.call("Fetch.enable", {"patterns": [{"urlPattern": "*order-summary*", "requestStage": "Request"}]})
    clicked = cdp.call("Runtime.evaluate", {
        "expression": """(() => {
          const input = document.querySelector('input[name="basketType"]');
          const button = input && input.form && input.form.querySelector('button[type="submit"]');
          if (!button) return false;
          button.click();
          return true;
        })()""",
        "returnByValue": True,
    })["result"]["value"]
    if not clicked:
        raise RuntimeError("Pay TLS Fee button not found")

    while True:
        paused = cdp.wait_event("Fetch.requestPaused")
        request = paused["request"]
        action = next((v for k, v in request["headers"].items() if k.lower() == "next-action"), "")
        if action == PAYMENT_ACTION:
            cdp.call("Fetch.failRequest", {"requestId": paused["requestId"], "errorReason": "Aborted"})
            cdp.call("Fetch.disable")
            return request["postData"], request["headers"]
        cdp.call("Fetch.continueRequest", {"requestId": paused["requestId"]})


def replay_payment(session: requests.Session, order_url: str, body: str, captured_headers: dict) -> str:
    allowed = {"accept", "content-type", "next-action", "next-router-state-tree", "origin", "referer"}
    headers = {k: v for k, v in captured_headers.items() if k.lower() in allowed}
    response = session.post(order_url, data=body.encode(), headers=headers, allow_redirects=False, timeout=30)
    redirect = response.headers.get("x-action-redirect") or response.headers.get("location")
    if response.status_code != 303 or not redirect:
        raise RuntimeError(f"payment initialization failed: {response.status_code} {response.text[:300]}")
    return urljoin(APP, redirect.split(";", 1)[0])


def create_qr(session: requests.Session, checkout_url: str, vac: str, output: Path):
    checkout = session.get(checkout_url, timeout=30)
    checkout.raise_for_status()
    checkout_id = urlparse(checkout_url).path.rstrip("/").split("/")[-1]
    pa_match = re.search(r'pa_id["\\:]*(\d+)', checkout.text)
    pa_id = int(pa_match.group(1)) if pa_match else 79
    response = session.post(f"{PAY}/fliggy/redirto", json={
        "t_id": checkout_id,
        "lang": "zh-cn",
        "t_transaction_id": f"visa-fr-{vac}-{int(checkout_id):010d}",
        "pa_id": pa_id,
    }, headers={"origin": PAY, "referer": checkout_url}, timeout=30)
    response.raise_for_status()
    data = response.json()
    fields = data.get("form_fields") or {}
    qr_url = data.get("qrCodeUrl") or data.get("url") or fields.get("qrCodeUrl")
    if not qr_url:
        raise RuntimeError(f"QR URL missing: {data}")
    output.parent.mkdir(parents=True, exist_ok=True)
    qrcode.make(qr_url).save(output)
    output.with_suffix(".txt").write_text(qr_url + "\n", encoding="utf-8")


def main():
    output = Path(os.getenv("TLS_QR_OUTPUT", "payment-qr.png")).resolve()
    cdp = CDP(browser_page()["webSocketDebuggerUrl"])
    session = make_session()
    try:
        group_id = direct_login(session, cdp)
        copy_http_cookies_to_browser(session, cdp)
        order_url = f"{APP}/zh-cn/{group_id}/workflow/order-summary"
        body, headers = capture_payment_action(cdp, order_url)
        checkout_url = replay_payment(session, order_url, body, headers)
        create_qr(session, checkout_url, "cnSZX2fr", output)
        print(json.dumps({
            "group_id": group_id,
            "checkout_url": checkout_url,
            "qr_file": str(output),
            "qr_text_file": str(output.with_suffix('.txt')),
        }, ensure_ascii=False, indent=2))
    finally:
        session.close()
        cdp.close()


if __name__ == "__main__":
    main()
