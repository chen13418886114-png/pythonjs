"""旧版 CDP 页面自动填写登录流程。

这是浏览器表单路径，主要用于诊断或与协议登录结果对照。默认生产路径是
``main.py`` -> ``protocol_login.py``，后者不填写浏览器表单。
"""

from __future__ import annotations

import html
import json
import os
import time
from pathlib import Path

from client import resolve_security_answer
from cdp_client import ChromePage, ensure_chrome, save_browser_session


SIGN_IN_URL = "https://www.usvisascheduling.com/zh-CN/SignIn"
SESSION_FILE = Path(__file__).with_name("authenticated_session.json")
ENV_FILE = Path(__file__).with_name(".env")


def load_env_file(path: Path = ENV_FILE) -> None:
    """读取项目 .env 中的登录配置。"""
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, value = line.split("=", 1)
        os.environ.setdefault(name.strip(), value.strip())


def required(name: str) -> str:
    """读取必填配置并拒绝空值。"""
    value = os.getenv(name, "").strip()
    if not value:
        raise ValueError(f"Missing environment variable: {name}")
    return value


def wait_for(page: ChromePage, expression: str, timeout: float = 60) -> object:
    """轮询页面表达式，直到得到真值或超时。"""
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        value = page.evaluate(expression)
        if value:
            return value
        time.sleep(0.5)
    raise TimeoutError(f"Timed out waiting for: {expression}")


def fill(page: ChromePage, selector: str, value: str) -> None:
    """调用原生 value setter 填值，并触发前端框架监听的事件。"""
    script = f"""
    (() => {{
      const element = document.querySelector({json.dumps(selector)});
      if (!element) return false;
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(element, {json.dumps(value)});
      element.dispatchEvent(new Event('input', {{bubbles: true}}));
      element.dispatchEvent(new Event('change', {{bubbles: true}}));
      return true;
    }})()
    """
    if not page.evaluate(script):
        raise RuntimeError(f"Input not found: {selector}")


def click(page: ChromePage, selector: str) -> None:
    """点击普通页面控件；找不到元素时立即报错。"""
    if not page.evaluate(
        f"(() => {{ const e=document.querySelector({json.dumps(selector)}); "
        "if (!e) return false; e.click(); return true; })()"
    ):
        raise RuntimeError(f"Button not found: {selector}")


def security_fields(page: ChromePage) -> list[dict[str, str]]:
    """从 B2C 页面变量中恢复安全问题及其动态输入框 ID。"""
    fields = page.evaluate("(() => (window.SA_FIELDS && SA_FIELDS.AttributeFields) || [])()")
    result: list[dict[str, str]] = []
    question: str | None = None
    for field in fields:
        for key in ("PRE", "DN", "U_HELP", "TEXT", "VALUE"):
            value = field.get(key)
            if isinstance(value, str) and value.strip().endswith("?"):
                question = html.unescape(value.strip())
                break
        field_id = field.get("ID", "")
        if field_id.startswith("kba") and field_id.endswith("_response"):
            result.append({"id": field_id, "question": question or ""})
            question = None
    return result


def main() -> int:
    """通过 CDP 填写登录表单并保存完整浏览器登录会话。"""
    load_env_file()
    username = required("USVISA_USERNAME")
    password = required("USVISA_PASSWORD")
    answers = json.loads(required("USVISA_ANSWERS_JSON"))

    ensure_chrome()
    page = ChromePage.connect()
    try:
        page.navigate(SIGN_IN_URL)
        wait_for(
            page,
            "location.hostname.endsWith('b2clogin.com') || location.pathname === '/zh-CN/'",
            30,
        )
        if page.evaluate("location.pathname === '/zh-CN/'"):
            payload = save_browser_session(page, SESSION_FILE)
            print(json.dumps({"status": "authenticated", "url": payload["url"]}, indent=2))
            return 0

        wait_for(page, "document.querySelector('#signInName') && document.querySelector('#password')")
        fill(page, "#signInName", username)
        fill(page, "#password", password)
        click(page, "#continue")

        wait_for(page, "document.querySelector('[id^=kba][id$=_response]')", 30)
        for item in security_fields(page):
            question = item["question"]
            answer = resolve_security_answer(question, answers)
            if answer is None:
                raise ValueError(f"Missing answer for security question: {question!r}")
            fill(page, f"#{item['id']}", str(answer))
        click(page, "#continue")

        print("B2C submitted. Complete Cloudflare manually in Chrome if it appears.")
        wait_for(page, "location.hostname === 'www.usvisascheduling.com'", 30)
        wait_for(
            page,
            "location.pathname === '/zh-CN/' && document.body && document.body.innerText.includes('Qiang Li')",
            300,
        )
        payload = save_browser_session(page, SESSION_FILE)
        print(json.dumps({
            "status": "authenticated",
            "url": payload["url"],
            "user": "Qiang Li",
            "session_file": str(SESSION_FILE),
        }, ensure_ascii=False, indent=2))
        return 0
    finally:
        page.close()


if __name__ == "__main__":
    raise SystemExit(main())
