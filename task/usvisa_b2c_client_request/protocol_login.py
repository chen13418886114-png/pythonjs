"""项目默认登录入口：导入 Cloudflare 会话后执行纯 HTTP B2C 登录。"""

from __future__ import annotations

import json
import os
import time
from pathlib import Path

from client import AtlasLoginClient


ROOT = Path(__file__).parent
ENV_FILE = ROOT / ".env"
CF_SESSION_FILE = ROOT / "cf_session.json"
SESSION_FILE = ROOT / "protocol_session.json"
SIGN_IN_URL = "https://www.usvisascheduling.com/zh-CN/SignIn"


def load_env_file(path: Path = ENV_FILE) -> None:
    """加载简单的 KEY=VALUE 配置，但不覆盖进程中已设置的环境变量。"""
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, value = line.split("=", 1)
        os.environ.setdefault(name.strip(), value.strip())


def required(name: str) -> str:
    """读取必填环境变量；缺失时立即给出明确错误。"""
    value = os.getenv(name, "").strip()
    if not value:
        raise ValueError(f"Missing environment variable: {name}")
    return value


def export_session(client: AtlasLoginClient, final_url: str | None) -> None:
    """把登录后的 Cookie 与传输身份写入后续 API 使用的会话文件。"""
    cookies = []
    for cookie in client.session.cookies.jar:
        cookies.append({
            "name": cookie.name,
            "value": cookie.value,
            "domain": cookie.domain,
            "path": cookie.path,
            "secure": cookie.secure,
            "expires": cookie.expires,
        })
    payload = {
        "created_at": int(time.time()),
        "url": final_url,
        "user_agent": client.session.headers.get("User-Agent"),
        "transport": "curl_cffi:chrome142",
        "cookies": cookies,
    }
    SESSION_FILE.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")


def main() -> int:
    """导入 CF Cookie，完成协议登录，并生成 ``protocol_session.json``。"""
    load_env_file()
    if not CF_SESSION_FILE.exists():
        raise FileNotFoundError("cf_session.json is missing; run cf_bootstrap.py first")

    client = AtlasLoginClient()
    client.import_browser_session(
        CF_SESSION_FILE,
        cookie_names={
            "cf_clearance",
            "__cf_bm",
            "_cfuvid",
            "__cfwaitingroom",
            "cf_chl_rc_ni",
        },
    )
    outcome = client.login_from_entry(
        SIGN_IN_URL,
        required("USVISA_USERNAME"),
        required("USVISA_PASSWORD"),
        json.loads(required("USVISA_ANSWERS_JSON")),
    )
    export_session(client, outcome.callback_url)
    print(json.dumps({
        "status": outcome.status,
        "url": outcome.callback_url,
        "session_file": str(SESSION_FILE),
        "transport": "http_protocol",
    }, ensure_ascii=False, indent=2))
    return 0 if outcome.status == "authenticated" else 2


if __name__ == "__main__":
    raise SystemExit(main())
