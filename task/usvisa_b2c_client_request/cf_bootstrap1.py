"""通过可见 Chrome 获取 Cloudflare 放行后的浏览器会话。

该脚本只负责挑战前后的会话桥接，不提交账号密码。验证完成后会把 UA 和
相关 Cookie 保存到 ``cf_session.json``，供 ``protocol_login.py`` 使用。
"""

from __future__ import annotations

import json
import time
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

from cdp_client import ChromePage, ensure_chrome, save_browser_session


SITE_SIGN_IN = "https://www.usvisascheduling.com/zh-CN/SignIn"
SESSION_FILE = Path(__file__).with_name("cf_session.json")


def safe_url(value: str) -> str:
    """删除查询参数和片段，避免状态参数出现在日志中。"""
    parts = urlsplit(value)
    return urlunsplit((parts.scheme, parts.netloc, parts.path, "", ""))


def has_cookie(page: ChromePage, name: str) -> bool:
    """检查指定业务域 Cookie 是否存在。"""
    return any(
        cookie.get("name") == name and "usvisascheduling.com" in cookie.get("domain", "")
        for cookie in page.cookies()
    )


def challenge_state(page: ChromePage) -> dict[str, object]:
    """综合 DOM、主机名和加载状态判断挑战是否仍在进行。"""
    snapshot = page.snapshot()
    has_active_challenge = page.evaluate(
        "typeof window._cf_chl_opt !== 'undefined' || "
        "!!document.querySelector('#challenge-form, iframe[src*=\"challenges.cloudflare.com\"]')"
    )
    hostname = page.evaluate("location.hostname")
    ready = page.evaluate("document.readyState === 'complete'")
    allowed_host = (
        hostname == "www.usvisascheduling.com"
        or str(hostname).endswith(".b2clogin.com")
    )
    return {
        "snapshot": snapshot,
        "active": bool(has_active_challenge),
        "ready": bool(ready and allowed_host and not has_active_challenge),
    }


def main() -> int:
    """打开登录入口，等待验证完成并导出浏览器会话。"""
    ensure_chrome()
    page = ChromePage.connect()
    try:
        page.navigate(SITE_SIGN_IN)
        print("Chrome is open. Complete the Cloudflare check manually if it appears.")
        deadline = time.monotonic() + 600
        next_status = 0.0
        while time.monotonic() < deadline:
            state = challenge_state(page)
            snapshot = state["snapshot"]
            if snapshot["webdriver"]:
                raise RuntimeError("Chrome is exposing navigator.webdriver=true")
            if state["ready"]:
                payload = save_browser_session(page, SESSION_FILE)
                names = sorted({item["name"] for item in payload["cookies"]})
                has_clearance = "cf_clearance" in names
                print(json.dumps({
                    "status": "clearance_cookie" if has_clearance else "site_access",
                    "cf_clearance_present": has_clearance,
                    "session_file": str(SESSION_FILE),
                    "current_url": payload["url"],
                    "cookie_names": names,
                }, ensure_ascii=False, indent=2))
                return 0
            now = time.monotonic()
            if now >= next_status:
                print(f"Waiting for Cloudflare: {safe_url(snapshot['url'])}", flush=True)
                next_status = now + 5
            time.sleep(1)
        raise TimeoutError("Cloudflare verification timed out after 600 seconds")
    finally:
        page.close()


if __name__ == "__main__":
    raise SystemExit(main())
