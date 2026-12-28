"""通过 Patchright 自动点击并通过 Cloudflare 质询，导出协议会话。

只负责挑战放行与状态桥接，不提交任何账号密码表单。
验证通过后将 UA 与 Cookie 导出到 cf_session.json，供 protocol_login.py 走协议登录。
"""

from __future__ import annotations

import json
import random
import time
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

from patchright.sync_api import sync_playwright

SITE_SIGN_IN = "https://www.usvisascheduling.com/zh-CN/SignIn"
SESSION_FILE = Path(__file__).with_name("cf_session.json")
PROFILE_DIR = Path(__file__).with_name("chrome_profile")


def safe_url(value: str) -> str:
    """过滤 URL 参数，避免状态 Token 刷屏。"""
    parts = urlsplit(value)
    return urlunsplit((parts.scheme, parts.netloc, parts.path, "", ""))


def try_auto_click_turnstile(page) -> bool:
    """遍历过滤 iframe，精准点击 Turnstile 复选框。"""
    try:
        # 抓取页面所有可能的验证码 iframe
        frames = page.locator(
            'iframe[src*="cloudflare"], iframe[title*="Cloudflare"], iframe[title*="Widget"]'
        ).all()
        if not frames:
            frames = page.locator("iframe").all()

        target_box = None
        for f in frames:
            try:
                box = f.bounding_box()
                # 过滤 0x0 打点遥测 iframe，定位真正的可视交互卡片
                if box and box["width"] > 100 and box["height"] > 40:
                    target_box = box
                    break
            except Exception:
                continue

        if not target_box:
            return False

        # 留出 1~1.5 秒让复选框与画布完成绘制
        time.sleep(random.uniform(1.0, 1.5))

        # 计算复选框相对于 iframe 的相对物理坐标（左侧约 26~32px，垂直居中）
        click_x = target_box["x"] + random.uniform(26, 32)
        click_y = target_box["y"] + (target_box["height"] / 2) + random.uniform(-2, 2)

        print(f"[*] 检测到验证框，平滑移动并模拟点击: ({click_x:.1f}, {click_y:.1f})")
        page.mouse.move(click_x, click_y, steps=random.randint(15, 25))
        time.sleep(random.uniform(0.15, 0.3))
        page.mouse.click(click_x, click_y)
        print("[*] 点击指令已触发，等待放行跳转...")
        return True
    except Exception as exc:
        print(f"[*] 点击尝试跳过: {exc}")
        return False


def is_challenge_active(page) -> bool:
    """综合检测页面是否仍存在 Cloudflare 质询特征。"""
    try:
        return bool(
            page.evaluate(
                """() => {
                    return typeof window._cf_chl_opt !== 'undefined' || 
                           !!document.querySelector('#challenge-form, iframe[src*="challenges.cloudflare.com"]');
                }"""
            )
        )
    except Exception:
        return False


def save_session_payload(page, context) -> dict[str, object]:
    """提取当前 UA、URL 及完整 Cookies，导出为 cf_session.json。"""
    cookies = context.cookies()
    user_agent = page.evaluate("() => navigator.userAgent")
    payload = {
        "url": page.url,
        "user_agent": user_agent,
        "cookies": cookies,
    }
    with open(SESSION_FILE, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    return payload


def main() -> int:
    '''启动可见 Chrome，等待验证放行并导出后续协议登录所需会话。'''

    print("[*] 正在启动 Patchright Chrome 环境...")
    with sync_playwright() as p:
        context = p.chromium.launch_persistent_context(
            user_data_dir=str(PROFILE_DIR),
            channel="chrome",
            headless=False,
            no_viewport=True,
        )

        page = context.pages[0] if context.pages else context.new_page()

        try:
            print(f"[*] 访问目标入口: {SITE_SIGN_IN}")
            page.goto(SITE_SIGN_IN, wait_until="domcontentloaded")

            deadline = time.monotonic() + 600
            next_status = 0.0
            last_click_time = 0.0

            while time.monotonic() < deadline:
                current_url = page.url
                hostname = urlsplit(current_url).hostname or ""
                allowed_host = (
                    hostname == "www.usvisascheduling.com"
                    or hostname.endswith(".b2clogin.com")
                )

                active_challenge = is_challenge_active(page)

                # 遇到验证码且距离上次点击间隔 8 秒以上，触发自动点击
                now = time.monotonic()
                if active_challenge and (now - last_click_time > 8):
                    if try_auto_click_turnstile(page):
                        last_click_time = now

                # 判定挑战是否已通过并完成跳转：
                # 域名属于业务域/B2C域 + 页面已加载就绪 + 不再有 Cloudflare 质询特征
                if allowed_host and not active_challenge:
                    ready_state = page.evaluate("() => document.readyState")
                    if ready_state in ("interactive", "complete"):
                        print("[+] Cloudflare 挑战通过！正在抓取会话凭证...")
                        time.sleep(1.5)  # 留出 1.5 秒确保最新 Set-Cookie 写满

                        payload = save_session_payload(page, context)
                        names = sorted({c["name"] for c in payload["cookies"]})
                        has_clearance = "cf_clearance" in names

                        print(
                            json.dumps(
                                {
                                    "status": "clearance_cookie" if has_clearance else "site_access",
                                    "cf_clearance_present": has_clearance,
                                    "session_file": str(SESSION_FILE),
                                    "current_url": payload["url"],
                                    "cookie_names": names,
                                },
                                ensure_ascii=False,
                                indent=2,
                            )
                        )
                        print("[+] 会话已成功保存，退出浏览器。后续由 protocol_login.py 接管。")
                        return 0

                if now >= next_status:
                    print(f"[*] 等待 Cloudflare 放行: {safe_url(current_url)}", flush=True)
                    next_status = now + 4

                time.sleep(1)

            raise TimeoutError("Cloudflare 验证在 600 秒内超时未完成。")

        finally:
            context.close()


if __name__ == "__main__":
    raise SystemExit(main())
