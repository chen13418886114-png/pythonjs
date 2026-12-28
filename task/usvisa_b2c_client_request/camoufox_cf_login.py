"""Camoufox + 代理的 Cloudflare 探测与协议登录实验入口。

每次尝试创建新的浏览器环境和代理出口；只有业务站页面真正放行时才保存
CF 会话，并在同一代理下调用 :class:`AtlasLoginClient` 执行协议登录。
"""

from __future__ import annotations

import json
import os
import time
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import urlopen

from camoufox.sync_api import Camoufox
from curl_cffi import requests

from client import AtlasLoginClient
from protocol_login import load_env_file, required

ROOT = Path(__file__).parent
TARGET = "https://www.usvisascheduling.com/zh-CN/"
SIGN_IN = TARGET + "SignIn"
CF_FILE = ROOT / "cf_session_camoufox.json"
LOGIN_FILE = ROOT / "protocol_session_camoufox.json"
DEFAULT_EXE = Path(
    "C:/Users/27137/AppData/Local/camoufox/camoufox/Cache/browsers/"
    "official/158.0.1-beta.41/camoufox.exe"
)


def get_proxy() -> str:
    """从配置的代理 API 获取并校验一条 HTTP 代理地址。"""
    with urlopen(required("SHANCHEN_PROXY_API"), timeout=40) as response:
        value = response.read().decode("utf-8").strip()
    host, separator, port = value.partition(":")
    if not separator or not host or not port.isdigit():
        raise RuntimeError(f"Unexpected proxy response: {value[:120]!r}")
    return f"http://{host}:{port}"


def proxies(proxy: str) -> dict[str, str]:
    """转换成 curl_cffi 接受的 http/https 代理映射。"""
    return {"http": proxy, "https": proxy}


def get_exit_ip(proxy: str) -> str:
    """通过多个公网服务确认代理实际出口 IP。"""
    errors = []
    for url in ("https://api64.ipify.org", "https://ipinfo.io/ip", "https://ifconfig.me/ip"):
        try:
            response = requests.get(url, proxies=proxies(proxy), timeout=40,
                                    verify=False, impersonate="firefox155")
            value = response.text.strip()
            if response.ok and 3 <= len(value) <= 45:
                return value
        except Exception as exc:
            errors.append(f"{type(exc).__name__}: {exc}")
    raise RuntimeError("Exit IP lookup failed: " + " | ".join(errors[-2:]))


def state(page) -> tuple[str, str, list[str]]:
    """读取页面标题、正文以及当前浏览器 Cookie 名称。"""
    try:
        title = page.title()
        text = page.locator("body").inner_text(timeout=6_000)
        names = sorted({item["name"] for item in page.context.cookies()})
    except Exception:
        return "", "", []
    return title, text, names


def is_blocked(title: str, text: str) -> bool:
    """判断页面是否进入 Cloudflare 明确封禁状态。"""
    return "Attention Required" in title or "Sorry, you have been blocked" in text


def is_challenge(title: str, text: str) -> bool:
    """根据中英文标记识别仍在进行的验证页面。"""
    markers = ("Just a moment", "请稍候", "Performing security verification", "正在进行安全验证")
    return any(marker in title or marker in text for marker in markers)


def challenge_attempt(attempt: int, wait_seconds: int) -> dict:
    """使用全新代理和浏览器执行一次有界的挑战探测。"""
    proxy = get_proxy()
    exit_ip = get_exit_ip(proxy)
    executable = Path(os.getenv("CAMOUFOX_EXECUTABLE_PATH", str(DEFAULT_EXE)))
    result = {"attempt": attempt, "proxy": proxy, "exit_ip": exit_ip,
              "status": "challenge_timeout"}
    with Camoufox(headless=False, executable_path=str(executable),
                  proxy={"server": proxy}, geoip=exit_ip, humanize=True,
                  canvas_noise=False, i_know_what_im_doing=True) as browser:
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        response = page.goto(TARGET, wait_until="domcontentloaded", timeout=120_000)
        result["http_status"] = response.status if response else None
        started = time.monotonic()
        while time.monotonic() - started < wait_seconds:
            title, text, names = state(page)
            if not title and not text:
                time.sleep(0.5)
                continue
            result.update(url=page.url, title=title, cookie_names=names,
                          has_cf_clearance="cf_clearance" in names)
            if is_blocked(title, text):
                result["status"] = "blocked"
                return result
            if not is_challenge(title, text) and urlparse(page.url).hostname == "www.usvisascheduling.com":
                payload = {"created_at": int(time.time()), "url": page.url,
                           "user_agent": page.evaluate("navigator.userAgent"),
                           "webdriver": page.evaluate("navigator.webdriver"),
                           "proxy": proxy, "exit_ip": exit_ip,
                           "cookies": page.context.cookies()}
                CF_FILE.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
                result.update(status="passed", session_file=str(CF_FILE))
                return result
            time.sleep(1)
    return result


def protocol_login() -> dict:
    """复用已放行的代理、UA 和 Cookie 执行后续 HTTP 登录。"""
    browser_state = json.loads(CF_FILE.read_text(encoding="utf-8"))
    client = AtlasLoginClient(timeout=90, impersonate="firefox155")
    client.session.proxies = proxies(browser_state["proxy"])
    client.import_browser_session(
        CF_FILE, {"cf_clearance", "__cf_bm", "_cfuvid", "__cfwaitingroom"}
    )
    client.session.headers["User-Agent"] = browser_state["user_agent"]
    outcome = client.login_from_entry(
        SIGN_IN, required("USVISA_USERNAME"), required("USVISA_PASSWORD"),
        json.loads(required("USVISA_ANSWERS_JSON")),
    )
    cookies = [{"name": c.name, "value": c.value, "domain": c.domain,
                "path": c.path, "secure": c.secure, "expires": c.expires}
               for c in client.session.cookies.jar]
    LOGIN_FILE.write_text(json.dumps({"created_at": int(time.time()),
        "url": outcome.callback_url, "transport": "curl_cffi:firefox155",
        "user_agent": client.session.headers.get("User-Agent"), "cookies": cookies},
        ensure_ascii=False, indent=2), encoding="utf-8")
    return {"status": outcome.status, "url": outcome.callback_url,
            "message": outcome.message, "session_file": str(LOGIN_FILE)}


def main() -> int:
    """按配置重试挑战；成功后仅执行一次协议登录。"""
    load_env_file()
    attempts = int(os.getenv("CF_MAX_ATTEMPTS", "5"))
    wait_seconds = int(os.getenv("CF_WAIT_SECONDS", "140"))
    history = []
    for attempt in range(1, attempts + 1):
        try:
            result = challenge_attempt(attempt, wait_seconds)
        except Exception as exc:
            result = {"attempt": attempt, "status": "error",
                      "error": f"{type(exc).__name__}: {exc}"}
        history.append({key: value for key, value in result.items() if key != "proxy"})
        print(json.dumps(history[-1], ensure_ascii=False), flush=True)
        if result.get("status") == "passed":
            login = protocol_login()
            print(json.dumps({"challenge": history, "login": login}, ensure_ascii=False, indent=2))
            return 0 if login["status"] == "authenticated" else 2
    print(json.dumps({"challenge": history, "login": None}, ensure_ascii=False, indent=2))
    return 3


if __name__ == "__main__":
    raise SystemExit(main())
