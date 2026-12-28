"""最小 Chrome DevTools Protocol 客户端。

本项目用它连接本机普通 Chrome，完成导航、执行 JavaScript、读取 Cookie
和导出会话，不依赖 Selenium 或 Playwright。
"""

from __future__ import annotations

import json
import subprocess
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Any
from urllib.parse import urlsplit, urlunsplit
from urllib.request import urlopen

from websocket import create_connection


DEFAULT_CDP_URL = "http://127.0.0.1:9222"


class CDPError(OSError):
    """CDP 连接、命令执行或浏览器启动失败。"""

    pass


class CDPConnection:
    """负责一条 CDP WebSocket 连接及命令 ID 匹配。"""

    def __init__(self, websocket_url: str) -> None:
        """Open one WebSocket connection to a browser or page target."""
        # 排期页会在 Runtime.evaluate 中等待站内 fetch 返回；部分代理链路
        # 超过 15 秒才返回，过短会把已登录页面误判为浏览器失联。
        self.ws = create_connection(websocket_url, timeout=150, suppress_origin=True)
        self.next_id = 1

    def close(self) -> None:
        """Close the underlying CDP WebSocket."""
        self.ws.close()

    def call(self, method: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
        """发送 CDP 命令并等待对应 ID 的响应。"""
        command_id = self.next_id
        self.next_id += 1
        self.ws.send(json.dumps({"id": command_id, "method": method, "params": params or {}}))
        while True:
            message = json.loads(self.ws.recv())
            if message.get("id") != command_id:
                continue
            if "error" in message:
                raise CDPError(f"{method}: {message['error']}")
            return message.get("result", {})


def _json_get(url: str) -> Any:
    """读取 Chrome 调试端口暴露的 JSON 元数据。"""
    with urlopen(url, timeout=10) as response:
        return json.load(response)


def cdp_http_url(cdp_url: str) -> str:
    """Return the HTTP discovery endpoint for an HTTP or browser WebSocket CDP URL."""
    parsed = urlsplit(cdp_url)
    if parsed.scheme in {"ws", "wss"}:
        scheme = "https" if parsed.scheme == "wss" else "http"
        return urlunsplit((scheme, parsed.netloc, "", "", "")).rstrip("/")
    return cdp_url.rstrip("/")


def ensure_chrome(
    cdp_url: str = DEFAULT_CDP_URL,
    profile_dir: Path | None = None,
) -> None:
    """复用已有调试 Chrome；不存在时用独立配置目录启动一个。"""
    discovery_url = cdp_http_url(cdp_url)
    try:
        _json_get(f"{discovery_url}/json/version")
        return
    except OSError:
        pass

    chrome = Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe")
    if not chrome.exists():
        raise CDPError(f"Chrome executable not found: {chrome}")
    profile = profile_dir or Path(__file__).with_name("chrome-profile")
    profile.mkdir(parents=True, exist_ok=True)
    subprocess.Popen(
        [
            str(chrome),
            "--remote-debugging-port=9222",
            f"--user-data-dir={profile}",
            "--no-first-run",
            "--no-default-browser-check",
            "about:blank",
        ],
        close_fds=True,
    )
    deadline = time.monotonic() + 40
    while time.monotonic() < deadline:
        try:
            _json_get(f"{discovery_url}/json/version")
            return
        except OSError:
            time.sleep(0.5)
    raise CDPError("Chrome remote debugging port did not start")


@dataclass
class ChromePage:
    """同时持有浏览器级和页面级 CDP 连接的轻量封装。"""

    browser: CDPConnection
    page: CDPConnection

    @classmethod
    def connect(
        cls,
        cdp_url: str = DEFAULT_CDP_URL,
        preferred_target_id: str | None = None,
    ) -> "ChromePage":
        """优先连接登录时记录的页面目标，再回退到签证站点页面。"""
        discovery_url = cdp_http_url(cdp_url)
        version = _json_get(f"{discovery_url}/json/version")
        targets = _json_get(f"{discovery_url}/json/list")
        pages = [item for item in targets if item.get("type") == "page"]
        target = next((
            item for item in pages
            if preferred_target_id and str(item.get("id") or "") == preferred_target_id
        ), None)
        if target is None:
            target = next((
                item for item in pages
                if "usvisascheduling.com" in str(item.get("url") or "").casefold()
            ), None)
        if target is None:
            target = next((
                item for item in pages
                if "b2clogin.com" in str(item.get("url") or "").casefold()
            ), pages[0] if pages else None)
        if target is None:
            raise CDPError("No Chrome page target is available")
        browser = CDPConnection(version["webSocketDebuggerUrl"])
        page = CDPConnection(target["webSocketDebuggerUrl"])
        page.call("Runtime.enable")
        page.call("Page.enable")
        return cls(browser=browser, page=page)

    def close(self) -> None:
        """Close both page-level and browser-level CDP connections."""
        self.page.close()
        self.browser.close()

    def evaluate(self, expression: str) -> Any:
        """在当前页面执行 JavaScript 并返回可序列化结果。"""
        result = self.page.call(
            "Runtime.evaluate",
            {"expression": expression, "returnByValue": True, "awaitPromise": True},
        )
        if result.get("exceptionDetails"):
            raise CDPError(str(result["exceptionDetails"]))
        return result.get("result", {}).get("value")

    def navigate(self, url: str) -> None:
        """Navigate the attached page to a new URL."""
        self.page.call("Page.navigate", {"url": url})

    def capture_javascript_alerts(self) -> None:
        """Record site alerts without letting them block later CDP commands."""
        self.page.call(
            "Page.addScriptToEvaluateOnNewDocument",
            {
                "source": """
                (() => {
                  const messages = [];
                  Object.defineProperty(window, '__codexAlerts', {
                    value: messages,
                    configurable: false,
                    enumerable: false,
                    writable: false
                  });
                  window.alert = message => messages.push(String(message));
                })();
                """
            },
        )

    def cookies(self) -> list[dict[str, Any]]:
        """Return cookies visible to the browser storage domain."""
        return self.browser.call("Storage.getCookies").get("cookies", [])

    def set_cookies(self, cookies: list[dict[str, Any]]) -> None:
        """Import cookie records into the attached browser context."""
        normalized: list[dict[str, Any]] = []
        for source in cookies:
            name = str(source.get("name") or "")
            value = str(source.get("value") or "")
            domain = str(source.get("domain") or "")
            if not name or not domain:
                continue
            item: dict[str, Any] = {
                "name": name,
                "value": value,
                "domain": domain,
                "path": str(source.get("path") or "/"),
                "secure": bool(source.get("secure", True)),
            }
            expires = source.get("expires")
            if isinstance(expires, (int, float)) and expires > 0:
                item["expires"] = float(expires)
            if isinstance(source.get("httpOnly"), bool):
                item["httpOnly"] = source["httpOnly"]
            same_site = source.get("sameSite")
            if same_site in {"Strict", "Lax", "None"}:
                item["sameSite"] = same_site
            normalized.append(item)
        if normalized:
            self.browser.call("Storage.setCookies", {"cookies": normalized})

    def snapshot(self) -> dict[str, Any]:
        """读取 URL、标题、UA、webdriver 和有限长度的可见文本。"""
        return self.evaluate(
            "(() => ({url: location.href, title: document.title, "
            "userAgent: navigator.userAgent, webdriver: navigator.webdriver, "
            "text: document.body ? document.body.innerText.slice(0, 5000) : ''}))()"
        )


def save_browser_session(page: ChromePage, destination: Path) -> dict[str, Any]:
    """保存业务域和 B2C 域 Cookie，同时移除 URL 中的动态查询参数。"""
    snapshot = page.snapshot()
    url = urlsplit(snapshot["url"])
    safe_url = urlunsplit((url.scheme, url.netloc, url.path, "", ""))
    cookies = [
        cookie
        for cookie in page.cookies()
        if "usvisascheduling.com" in cookie.get("domain", "")
        or "b2clogin.com" in cookie.get("domain", "")
    ]
    payload = {
        "created_at": int(time.time()),
        "url": safe_url,
        "user_agent": snapshot["userAgent"],
        "webdriver": snapshot["webdriver"],
        "cookies": cookies,
    }
    destination.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return payload
