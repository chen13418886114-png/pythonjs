"""Visible Cloudflare session bridge used before the pure HTTP login flow."""

from __future__ import annotations

import json
import html
import base64
import random
import time
from pathlib import Path
from urllib.parse import urlencode, urljoin, urlsplit, urlunsplit

from patchright.sync_api import sync_playwright

from client import (
    PageState,
    ProtocolError,
    parse_form_post,
    parse_page_html,
    question_text,
    resolve_security_answer,
)


SITE_SIGN_IN = "https://www.usvisascheduling.com/zh-CN/SignIn"
CHALLENGE_MARKERS = (
    "just a moment",
    "performing security verification",
    "security verification",
    "checking your browser",
    "\u6b63\u5728\u8fdb\u884c\u5b89\u5168\u9a8c\u8bc1",
    "\u8bf7\u9a8c\u8bc1\u60a8\u662f\u771f\u4eba",
)
WAITING_ROOM_MARKERS = (
    "waiting room",
    "you are now in line",
    "estimated wait time",
    "your estimated wait time",
    "you are in a queue",
    "\u60a8\u6b63\u5728\u6392\u961f",
    "\u9884\u8ba1\u7b49\u5f85\u65f6\u95f4",
    "\u7b49\u5019\u5ba4",
)
NETWORK_ERROR_MARKERS = (
    "err_timed_out",
    "err_proxy_connection_failed",
    "err_tunnel_connection_failed",
    "err_connection_reset",
    "err_connection_closed",
    "err_connection_refused",
    "err_name_not_resolved",
    "err_address_unreachable",
    "err_internet_disconnected",
    "this site can't be reached",
    "took too long to respond",
    "no internet",
    "proxy server is refusing connections",
    "\u65e0\u6cd5\u8bbf\u95ee\u6b64\u7f51\u7ad9",
    "\u54cd\u5e94\u65f6\u95f4\u8fc7\u957f",
    "\u672a\u8fde\u63a5\u5230\u4e92\u8054\u7f51",
    "\u4ee3\u7406\u670d\u52a1\u5668\u51fa\u73b0\u95ee\u9898",
    "\u68c0\u67e5\u4ee3\u7406\u670d\u52a1\u5668\u5730\u5740",
)
NETWORK_ERROR_RELOAD_ATTEMPTS = 2
TEMPORARY_BLOCK_MARKERS = (
    "sorry, you have been blocked",
    "you are unable to access usvisascheduling.com",
)
BLOCK_MARKERS = (
    *TEMPORARY_BLOCK_MARKERS,
    "attention required",
    "访问被拒绝",
)
PORTAL_SERVER_ERROR_MARKERS = (
    "we're sorry, but something went wrong",
    "please try again, and if this persists, contact the website administrator",
    "error id #",
    "很抱歉，出现错误",
    "联系网站管理员",
)


class CloudflareBlocked(RuntimeError):
    """The current proxy/environment has reached a terminal Cloudflare block page."""

    pass


class TemporaryCloudflareBlocked(CloudflareBlocked):
    """The explicit block page that should be retried once without rotation."""

    pass


class BrowserNetworkError(OSError):
    """The browser reached a Chromium network error page through this proxy."""

    pass


class PortalServerError(RuntimeError):
    """The scheduling portal returned its own terminal HTTP 500 error page."""

    pass


def goto_with_network_handling(page, url: str, referer: str | None = None):
    """Navigate and convert Chromium proxy/network failures into a rotatable error."""
    try:
        kwargs = {"wait_until": "domcontentloaded", "timeout": 120_000}
        if referer:
            kwargs["referer"] = referer
        return page.goto(url, **kwargs)
    except Exception as exc:
        message = str(exc).casefold()
        for marker in NETWORK_ERROR_MARKERS:
            if marker.startswith("err_") and marker in message:
                raise BrowserNetworkError(
                    f"{marker.upper()} while opening {safe_url(url)}"
                ) from exc
        raise


def safe_url(value: str) -> str:
    """Remove transient query and fragment values from a URL before persistence."""
    parts = urlsplit(value)
    return urlunsplit((parts.scheme, parts.netloc, parts.path, "", ""))


def is_login_entry_url(value: str) -> bool:
    """Identify portal SignIn and every Azure B2C login transaction page."""
    parts = urlsplit(value)
    host = (parts.hostname or "").casefold()
    path = parts.path.rstrip("/").casefold()
    return host.endswith("b2clogin.com") or (
        host.endswith("usvisascheduling.com") and path.endswith("/signin")
    )


def page_state(page) -> dict[str, object]:
    """Read bounded page evidence used to classify the Cloudflare state."""
    return page.evaluate(
        """() => ({
            url: location.href,
            title: document.title || '',
            text: document.body ? document.body.innerText.slice(0, 3000) : '',
            readyState: document.readyState,
            challengeFrame: !!(
                typeof window._cf_chl_opt !== 'undefined' ||
                document.querySelector(
                    'iframe[src*="challenges.cloudflare.com"], #challenge-form, input[name="cf-turnstile-response"]'
                )
            ),
            userAgent: navigator.userAgent
        })"""
    )


def canonical_browser_header_name(name: str) -> str:
    """Return stable casing for browser identity headers."""
    lower = name.casefold()
    known = {
        "user-agent": "User-Agent",
        "accept-language": "Accept-Language",
        "dnt": "DNT",
    }
    if lower in known:
        return known[lower]
    if lower.startswith("sec-ch-ua"):
        return "-".join(
            "CH" if part == "ch" else "UA" if part == "ua" else part.capitalize()
            for part in lower.split("-")
        )
    return name


CAPTURED_BROWSER_HEADER_NAMES = {
    "user-agent",
    "accept",
    "accept-language",
    "accept-encoding",
    "cache-control",
    "dnt",
    "priority",
    "upgrade-insecure-requests",
    "sec-fetch-dest",
    "sec-fetch-mode",
    "sec-fetch-site",
    "sec-fetch-user",
}


def install_browser_identity_capture(page) -> dict[str, str]:
    """Capture the exact identity headers Chromium sends on main-frame navigations."""
    captured: dict[str, str] = {}

    def capture(request) -> None:
        """仅记录主文档请求中会影响协议客户端指纹的一组请求头。"""

        try:
            if request.resource_type != "document" or request.frame != page.main_frame:
                return
            for name, value in request.all_headers().items():
                lower = str(name).casefold()
                if lower in CAPTURED_BROWSER_HEADER_NAMES or lower.startswith("sec-ch-ua"):
                    captured[canonical_browser_header_name(lower)] = str(value)
        except Exception:
            return

    page.on("request", capture)
    return captured


def browser_identity_headers(
    page,
    observed_headers: dict[str, str] | None = None,
) -> dict[str, str]:
    """Read browser identity, preferring headers captured from its real requests."""
    identity = page.evaluate(
        """() => ({
            userAgent: navigator.userAgent || '',
            languages: Array.from(navigator.languages || []).filter(Boolean),
            language: navigator.language || '',
            userAgentData: navigator.userAgentData ? {
                brands: Array.from(navigator.userAgentData.brands || []),
                mobile: !!navigator.userAgentData.mobile,
                platform: navigator.userAgentData.platform || ''
            } : null
        })"""
    )
    headers: dict[str, str] = {}
    user_agent = str(identity.get("userAgent") or "").strip()
    if user_agent:
        headers["User-Agent"] = user_agent

    languages = [str(item).strip() for item in identity.get("languages") or [] if str(item).strip()]
    fallback_language = str(identity.get("language") or "").strip()
    if not languages and fallback_language:
        languages = [fallback_language]
    if languages:
        values = [languages[0]]
        for index, language in enumerate(languages[1:], 1):
            quality = max(0.1, 1.0 - index * 0.1)
            values.append(f"{language};q={quality:.1f}")
        headers["Accept-Language"] = ",".join(values)

    user_agent_data = identity.get("userAgentData")
    if isinstance(user_agent_data, dict):
        brands = []
        for item in user_agent_data.get("brands") or []:
            if not isinstance(item, dict):
                continue
            brand = str(item.get("brand") or "").replace("\\", "\\\\").replace('"', '\\"')
            version = str(item.get("version") or "").replace("\\", "\\\\").replace('"', '\\"')
            if brand and version:
                brands.append(f'"{brand}";v="{version}"')
        if brands:
            headers["Sec-CH-UA"] = ", ".join(brands)
        headers["Sec-CH-UA-Mobile"] = "?1" if user_agent_data.get("mobile") else "?0"
        platform = str(user_agent_data.get("platform") or "").strip()
        if platform:
            headers["Sec-CH-UA-Platform"] = f'"{platform}"'
    for name, value in (observed_headers or {}).items():
        if str(value).strip():
            headers[canonical_browser_header_name(str(name))] = str(value)
    return headers


def challenge_active(state: dict[str, object]) -> bool:
    """Return whether the current page still shows a solvable challenge."""
    combined = f"{state.get('title', '')}\n{state.get('text', '')}".casefold()
    return (
        bool(state.get("challengeFrame"))
        or any(marker in combined for marker in CHALLENGE_MARKERS)
        or waiting_room_active(state)
    )


def waiting_room_active(state: dict[str, object]) -> bool:
    """Detect Cloudflare Waiting Room pages that must remain in the browser."""
    combined = f"{state.get('title', '')}\n{state.get('text', '')}".casefold()
    return any(marker in combined for marker in WAITING_ROOM_MARKERS)


def network_error_active(state: dict[str, object]) -> bool:
    """Detect Chromium net-error documents such as ERR_TIMED_OUT."""
    combined = f"{state.get('title', '')}\n{state.get('text', '')}".casefold()
    return any(marker in combined for marker in NETWORK_ERROR_MARKERS)


def network_error_code(state: dict[str, object]) -> str:
    """Return the Chromium ERR_* code when one is visible."""
    combined = f"{state.get('title', '')}\n{state.get('text', '')}".upper()
    for marker in NETWORK_ERROR_MARKERS:
        if marker.startswith("err_") and marker.upper() in combined:
            return marker.upper()
    return "BROWSER_NETWORK_ERROR"


def reload_after_network_error(page, state: dict[str, object], attempt: int) -> None:
    """Retry a transient browser network failure without changing identity."""
    print(json.dumps({
        "status": "browser_network_error",
        "error": network_error_code(state),
        "reload_attempt": attempt,
        "max_reload_attempts": NETWORK_ERROR_RELOAD_ATTEMPTS,
        "next_action": "reload_same_environment",
        "url": safe_url(str(state.get("url", ""))),
    }, ensure_ascii=False), flush=True)
    try:
        page.reload(wait_until="domcontentloaded", timeout=120_000)
    except Exception as exc:
        raise BrowserNetworkError(
            f"{network_error_code(state)} reload failed: {exc}"
        ) from exc


def blocked(state: dict[str, object]) -> bool:
    """Detect terminal block pages that require a new IP and environment."""
    combined = f"{state.get('title', '')}\n{state.get('text', '')}".casefold()
    return any(marker in combined for marker in BLOCK_MARKERS)


def temporary_blocked(state: dict[str, object]) -> bool:
    """Detect only the short-lived explicit Cloudflare block document."""

    combined = f"{state.get('title', '')}\n{state.get('text', '')}".casefold()
    return any(marker in combined for marker in TEMPORARY_BLOCK_MARKERS)


def cloudflare_block_error(state: dict[str, object], message: str) -> CloudflareBlocked:
    """Return the retryable or terminal block exception for the current page."""

    error_type = TemporaryCloudflareBlocked if temporary_blocked(state) else CloudflareBlocked
    return error_type(message)


def portal_server_error_active(state: dict[str, object]) -> bool:
    """Detect the portal's branded HTTP 500 page even when status is unavailable."""

    combined = f"{state.get('title', '')}\n{state.get('text', '')}".casefold()
    return any(marker in combined for marker in PORTAL_SERVER_ERROR_MARKERS)


def admitted(state: dict[str, object]) -> bool:
    """Require a loaded expected host with no remaining challenge markers."""
    host = (urlsplit(str(state.get("url", ""))).hostname or "").casefold()
    expected_host = host == "www.usvisascheduling.com" or host.endswith(".b2clogin.com")
    return (
        expected_host
        and state.get("readyState") in {"interactive", "complete"}
        and not challenge_active(state)
    )


def b2c_authorize_ready(state: dict[str, object]) -> bool:
    """Return whether the browser reached the B2C authorize document needed by protocol login."""
    parts = urlsplit(str(state.get("url", "")))
    host = (parts.hostname or "").casefold()
    path = parts.path.casefold().rstrip("/")
    return host.endswith(".b2clogin.com") and path.endswith("/oauth2/v2.0/authorize")


# def find_challenge_box(page) -> dict[str, float] | None:
#     """Locate the Turnstile widget rect via Light DOM host containers or visible iframes."""
#     return page.evaluate(
#         """() => {
#             // 1. 优先通过 Light DOM 中的 cf-turnstile-response 定位承载 closed Shadow DOM 的宿主容器
#             const inp = document.querySelector('input[name="cf-turnstile-response"]');
#             if (inp) {
#                 const containers = [
#                     inp.previousElementSibling,
#                     inp.parentElement,
#                     inp.parentElement && inp.parentElement.parentElement,
#                     inp.closest('div[style*="display: grid"]')
#                 ];
#                 for (const el of containers) {
#                     if (!el) continue;
#                     const r = el.getBoundingClientRect();
#                     if (r.width >= 150 && r.height >= 40) {
#                         return { x: r.x, y: r.y, width: r.width, height: r.height };
#                     }
#                 }
#             }
#
#             // 2. 兜底匹配常规可见 iframe
#             const frames = document.querySelectorAll(
#                 'iframe[src*="challenges.cloudflare.com"], iframe[title*="Cloudflare"], iframe[title*="Widget"], iframe'
#             );
#             for (const f of frames) {
#                 const r = f.getBoundingClientRect();
#                 if (r.width >= 150 && r.height >= 40) {
#                     return { x: r.x, y: r.y, width: r.width, height: r.height };
#                 }
#             }
#             return null;
#         }"""
#     )

def find_challenge_box(page) -> dict[str, float | bool] | None:
    """Locate the Turnstile widget rect and text direction (LTR/RTL)."""
    return page.evaluate(
        """() => {
            const isRtl = (el) => {
                const dir = (el && getComputedStyle(el).direction) ||
                            document.documentElement.dir ||
                            document.body.dir || '';
                return dir.toLowerCase() === 'rtl';
            };

            // 1. 优先通过 cf-turnstile-response 向上查找容器（不限制最大宽度，兼容 display: grid 撑满整行的父级）
            const inp = document.querySelector('input[name="cf-turnstile-response"]');
            if (inp) {
                const containers = [
                    inp.previousElementSibling,
                    inp.parentElement,
                    inp.parentElement && inp.parentElement.parentElement,
                ];
                for (const el of containers) {
                    if (!el) continue;
                    const r = el.getBoundingClientRect();
                    if (r.width >= 150 && r.height >= 40 && r.height <= 150) {
                        return { x: r.x, y: r.y, width: r.width, height: r.height, isRtl: isRtl(el) };
                    }
                }
            }

            // 2. 兜底匹配常规可见 iframe
            const frames = document.querySelectorAll(
                'iframe[src*="challenges.cloudflare.com"], iframe[title*="Cloudflare"], iframe[title*="Widget"], iframe'
            );
            for (const f of frames) {
                const r = f.getBoundingClientRect();
                if (r.width >= 150 && r.height >= 40 && r.height <= 150) {
                    return { x: r.x, y: r.y, width: r.width, height: r.height, isRtl: isRtl(f) };
                }
            }
            return null;
        }"""
    )
# def click_challenge(page) -> bool:
#     """Locate the Turnstile widget, move naturally to its checkbox, and perform a real click."""
#     try:
#         box = find_challenge_box(page)
#         if not box:
#             return False
#
#         # 等待 1.2~1.8 秒确保内部复选框画布渲染并绑定事件完成
#         time.sleep(random.uniform(1.2, 1.8))
#
#         # 复选框位于验证框左侧约 27~34px、垂直居中位置
#         target_x = box["x"] + random.uniform(27, 34)
#         target_y = box["y"] + (box["height"] / 2) + random.uniform(-2, 2)
#
#         # 确保浏览器窗口处于前台激活状态
#         page.bring_to_front()
#
#         # 分两段模拟真人鼠标轨迹（先靠近区域，再微调落点）
#         mid_x = target_x + random.uniform(40, 90)
#         mid_y = target_y + random.uniform(-25, 25)
#         page.mouse.move(mid_x, mid_y, steps=random.randint(10, 16))
#         time.sleep(random.uniform(0.08, 0.18))
#         page.mouse.move(target_x, target_y, steps=random.randint(8, 14))
#         time.sleep(random.uniform(0.12, 0.25))
#
#         # 模拟真实鼠标按下与抬起
#         page.mouse.down()
#         time.sleep(random.uniform(0.06, 0.14))
#         page.mouse.up()
#         return True
#     except Exception:
#         return False


def click_challenge(page) -> bool:
    """Locate the Turnstile widget, move naturally to its checkbox (LTR or RTL), and click."""
    try:
        box = find_challenge_box(page)
        if not box:
            print(json.dumps({"status": "cf_click_skipped", "reason": "widget_box_not_found"}), flush=True)
            return False

        # 等待 1.2~1.8 秒确保内部复选框画布渲染完成
        time.sleep(random.uniform(1.2, 1.8))

        # RTL 下复选框在右侧，LTR 下在左侧
        offset_x = random.uniform(27, 34)
        if box.get("isRtl"):
            target_x = float(box["x"]) + float(box["width"]) - offset_x
        else:
            target_x = float(box["x"]) + offset_x

        target_y = float(box["y"]) + (float(box["height"]) / 2) + random.uniform(-2, 2)

        page.bring_to_front()

        # 向验证框内侧偏移作为过渡落点
        inward_dir = -1 if box.get("isRtl") else 1
        mid_x = target_x + inward_dir * random.uniform(40, 90)
        mid_y = target_y + random.uniform(-25, 25)

        page.mouse.move(mid_x, mid_y, steps=random.randint(10, 16))
        time.sleep(random.uniform(0.08, 0.18))
        page.mouse.move(target_x, target_y, steps=random.randint(8, 14))
        time.sleep(random.uniform(0.12, 0.25))

        page.mouse.down()
        time.sleep(random.uniform(0.06, 0.14))
        page.mouse.up()
        return True
    except Exception as exc:
        print(json.dumps({"status": "cf_click_error", "error": str(exc)}), flush=True)
        return False

def browser_page_target_id(context, page) -> str | None:
    """Return the CDP target ID for one Playwright page when available."""

    cdp_session = None
    try:
        cdp_session = context.new_cdp_session(page)
        target_info = cdp_session.send("Target.getTargetInfo")
        if isinstance(target_info, dict):
            return str(
                (target_info.get("targetInfo") or {}).get("targetId") or ""
            ).strip() or None
    except Exception:
        return None
    finally:
        if cdp_session is not None:
            try:
                cdp_session.detach()
            except Exception:
                pass
    return None


def session_target_id(destination: Path | None) -> str | None:
    """Read the page target recorded by the successful login export."""

    if destination is None or not destination.exists():
        return None
    try:
        payload = json.loads(destination.read_text(encoding="utf-8"))
    except (OSError, ValueError, json.JSONDecodeError):
        return None
    return str(payload.get("cdp_target_id") or "").strip() or None


def select_context_page(
    context,
    *,
    preferred_target_id: str | None = None,
    prefer_login: bool = False,
):
    """Select one deterministic portal tab and preserve the login/query target."""

    pages = list(context.pages)
    if not pages:
        return context.new_page()
    if preferred_target_id:
        for page in reversed(pages):
            if browser_page_target_id(context, page) == preferred_target_id:
                return page
    login_pages = [page for page in pages if "b2clogin.com" in page.url.casefold()]
    portal_pages = [
        page for page in pages if "usvisascheduling.com" in page.url.casefold()
    ]
    ordered_groups = (
        (login_pages, portal_pages) if prefer_login else (portal_pages, login_pages)
    )
    for group in ordered_groups:
        if group:
            return group[-1]
    return pages[-1]


def probe_browser_clearance_state(
    cdp_endpoint: str,
    target_url: str = SITE_SIGN_IN,
    referrer_url: str = "https://www.usvisascheduling.com/zh-CN/",
    timeout_seconds: float = 60,
    protocol_session_file: Path | None = None,
) -> dict[str, object]:
    """Probe portal admission through the browser context without navigating its page.

    Chrome loads the resource through the selected page target's own network stack,
    cookies and proxy, with an explicit same-site Referer. The selected page itself
    is never navigated, so a healthy probe does not change what the user sees.
    """

    with sync_playwright() as playwright:
        browser = playwright.chromium.connect_over_cdp(
            cdp_endpoint,
            timeout=max(1000, int(timeout_seconds * 1000)),
        )
        if not browser.contexts:
            raise RuntimeError("TgeBrowser CDP connection has no browser context")
        context = browser.contexts[0]
        page = select_context_page(
            context,
            preferred_target_id=session_target_id(protocol_session_file),
        )
        before = page_state(page)
        before_url = str(before.get("url") or "")
        if network_error_active(before):
            return {
                "state": "network_error",
                "page_url": safe_url(before_url),
                "page_unchanged": True,
                "error": network_error_code(before),
            }
        if blocked(before):
            return {
                "state": "blocked",
                "page_url": safe_url(before_url),
                "page_unchanged": True,
            }
        if portal_server_error_active(before):
            return {
                "state": "server_error",
                "page_url": safe_url(before_url),
                "page_unchanged": True,
                "http_status": 500,
            }
        if challenge_active(before):
            return {
                "state": "challenge",
                "page_url": safe_url(before_url),
                "page_unchanged": True,
            }

        cdp_session = None
        response_stream = None
        try:
            cdp_session = context.new_cdp_session(page)
            cdp_session.send("Network.enable")
            cdp_session.send("Network.setExtraHTTPHeaders", {
                "headers": {
                    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
                    "Referer": referrer_url,
                }
            })
            frame_tree = cdp_session.send("Page.getFrameTree")
            frame_id = str(frame_tree["frameTree"]["frame"]["id"])
            loaded = cdp_session.send("Network.loadNetworkResource", {
                "frameId": frame_id,
                "url": target_url,
                "options": {
                    "disableCache": True,
                    "includeCredentials": True,
                },
            })
            resource = dict(loaded.get("resource") or {})
            if not resource.get("success"):
                return {
                    "state": "network_error",
                    "page_url": safe_url(before_url),
                    "page_unchanged": page.url == before_url,
                    "error": str(
                        resource.get("netErrorName")
                        or resource.get("netError")
                        or "Network.loadNetworkResource failed"
                    ),
                }
            status = int(resource.get("httpStatusCode") or 0)
            response_stream = str(resource.get("stream") or "") or None
            body = bytearray()
            while response_stream and len(body) < 4000:
                chunk = cdp_session.send("IO.read", {
                    "handle": response_stream,
                    "size": min(4000 - len(body), 4000),
                })
                data = str(chunk.get("data") or "")
                if chunk.get("base64Encoded"):
                    body.extend(base64.b64decode(data))
                else:
                    body.extend(data.encode("utf-8", errors="replace"))
                if chunk.get("eof"):
                    break
            response_text = bytes(body[:4000]).decode("utf-8", errors="replace")
            response_url = target_url
        except Exception as exc:
            return {
                "state": "network_error",
                "page_url": safe_url(before_url),
                "page_unchanged": page.url == before_url,
                "error": f"{type(exc).__name__}: {exc}",
            }
        finally:
            if cdp_session is not None:
                if response_stream:
                    try:
                        cdp_session.send("IO.close", {"handle": response_stream})
                    except Exception:
                        pass
                try:
                    cdp_session.send("Network.setExtraHTTPHeaders", {"headers": {}})
                except Exception:
                    pass
                try:
                    cdp_session.detach()
                except Exception:
                    pass

        combined = response_text.casefold()
        result: dict[str, object] = {
            "http_status": status,
            "response_url": safe_url(response_url),
            "page_url": safe_url(before_url),
            "page_unchanged": page.url == before_url,
            "referer_url": safe_url(referrer_url),
        }
        if status == 429:
            result["state"] = "rate_limited"
        elif status >= 500 or any(
            marker in combined for marker in PORTAL_SERVER_ERROR_MARKERS
        ):
            result["state"] = "server_error"
        elif status in {401, 403} or any(
            marker in combined for marker in CHALLENGE_MARKERS + WAITING_ROOM_MARKERS
        ):
            result["state"] = "challenge"
        elif any(marker in combined for marker in BLOCK_MARKERS):
            result["state"] = "blocked"
        elif 200 <= status < 400:
            result["state"] = "healthy"
        else:
            result["state"] = "unexpected"
        return result


def refresh_browser_clearance_state(
    cdp_endpoint: str,
    target_url: str = SITE_SIGN_IN,
    referrer_url: str = "https://www.usvisascheduling.com/zh-CN/",
    timeout_seconds: float = 60,
    protocol_session_file: Path | None = None,
) -> dict[str, object]:
    """Refresh the anonymous portal entry and classify the resulting page."""

    with sync_playwright() as playwright:
        browser = playwright.chromium.connect_over_cdp(
            cdp_endpoint,
            timeout=max(1000, int(timeout_seconds * 1000)),
        )
        if not browser.contexts:
            raise RuntimeError("TgeBrowser CDP connection has no browser context")
        context = browser.contexts[0]
        page = select_context_page(
            context,
            preferred_target_id=session_target_id(protocol_session_file),
        )
        before_url = str(page.url or "")
        current = urlsplit(before_url)
        target = urlsplit(target_url)
        same_target = (
            current.hostname == target.hostname
            and current.path.rstrip("/").casefold()
            == target.path.rstrip("/").casefold()
        )
        navigation = "reload" if same_target else "goto_sign_in"
        try:
            if same_target:
                page.reload(wait_until="domcontentloaded", timeout=120_000)
            else:
                goto_with_network_handling(page, target_url, referer=referrer_url)
            state = page_state(page)
        except BrowserNetworkError:
            raise
        except Exception as exc:
            return {
                "state": "network_error",
                "page_url": safe_url(before_url),
                "page_refreshed": False,
                "navigation": navigation,
                "error": f"{type(exc).__name__}: {exc}",
            }

        result: dict[str, object] = {
            "page_url": safe_url(str(state.get("url") or page.url or "")),
            "previous_page_url": safe_url(before_url),
            "page_refreshed": True,
            "navigation": navigation,
        }
        if network_error_active(state):
            result.update(state="network_error", error=network_error_code(state))
        elif blocked(state):
            result["state"] = "blocked"
        elif portal_server_error_active(state):
            result.update(state="server_error", http_status=500)
        elif challenge_active(state):
            result["state"] = "challenge"
        elif admitted(state):
            result["state"] = "healthy"
        else:
            result["state"] = "unexpected"
        return result


def export_session(
    page,
    context,
    destination: Path,
    observed_headers: dict[str, str] | None = None,
) -> dict[str, object]:
    """Export the exact browser identity required by the following HTTP stage."""
    state = page_state(page)
    headers = browser_identity_headers(page, observed_headers)
    target_id = browser_page_target_id(context, page)
    payload = {
        "created_at": int(time.time()),
        "url": safe_url(str(state["url"])),
        "user_agent": headers.get("User-Agent") or state["userAgent"],
        "headers": headers,
        "cookies": context.cookies(),
    }
    if target_id:
        payload["cdp_target_id"] = target_id
    if (urlsplit(str(state["url"])).hostname or "").casefold().endswith(".b2clogin.com"):
        payload["b2c_page_html"] = page.content()
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return payload


def is_cloudflare_cookie(cookie: dict[str, object]) -> bool:
    """Return whether one exported cookie belongs to Cloudflare clearance state."""

    name = str(cookie.get("name") or "").casefold()
    return name == "cf_clearance" or name.startswith("__cf") or name.startswith("_cf")


def is_usvisa_portal_cookie(cookie: dict[str, object]) -> bool:
    """Return whether one cookie belongs to the authenticated scheduling portal."""

    domain = str(cookie.get("domain") or "").lstrip(".").casefold()
    return domain == "usvisascheduling.com" or domain.endswith(".usvisascheduling.com")


def sync_browser_clearance_to_protocol_session(
    context,
    destination: Path,
) -> dict[str, object]:
    """Replace stale portal cookies with the current authenticated browser state."""

    if not destination.exists():
        raise FileNotFoundError(f"Authenticated protocol session is missing: {destination}")
    payload = json.loads(destination.read_text(encoding="utf-8"))
    existing_cookies = payload.get("cookies")
    if not isinstance(existing_cookies, list):
        raise ValueError("Authenticated protocol session has no cookie list")

    live_portal_cookies = [
        dict(cookie)
        for cookie in context.cookies()
        if isinstance(cookie, dict) and is_usvisa_portal_cookie(cookie)
    ]
    live_cf_cookies = [cookie for cookie in live_portal_cookies if is_cloudflare_cookie(cookie)]
    if not live_cf_cookies:
        raise RuntimeError("Refreshed browser session exported no Cloudflare cookies")
    application_cookie_refreshed = any(
        str(cookie.get("name") or "").casefold() == ".aspnet.applicationcookie"
        for cookie in live_portal_cookies
    )
    if not application_cookie_refreshed:
        raise RuntimeError(
            "Refreshed browser session is not authenticated; stale login cookies were not reused"
        )

    non_portal_cookies = [
        dict(cookie)
        for cookie in existing_cookies
        if isinstance(cookie, dict) and not is_usvisa_portal_cookie(cookie)
    ]
    original_created_at = payload.get("created_at")
    payload["cookies"] = non_portal_cookies + live_portal_cookies
    payload["cf_synced_at"] = int(time.time())
    temporary = destination.with_name(destination.name + ".tmp")
    temporary.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    temporary.replace(destination)
    result = {
        "preserved_non_portal_cookie_count": len(non_portal_cookies),
        "portal_cookie_count": len(live_portal_cookies),
        "cloudflare_cookie_count": len(live_cf_cookies),
        "application_cookie_refreshed": application_cookie_refreshed,
        "login_created_at_preserved": payload.get("created_at") == original_created_at,
    }
    print(json.dumps({
        "status": "protocol_session_cf_cookies_synced",
        "session_file": str(destination),
        **result,
    }, ensure_ascii=False))
    return result


def bootstrap_session(
    destination: Path,
    cdp_endpoint: str,
    proxy_server: str,
    timeout_seconds: float = 600,
    sign_in_url: str = SITE_SIGN_IN,
) -> Path:
    """Attach to the task-owned fingerprint browser and export its admitted state."""
    print(json.dumps({
        "status": "cf_browser_opening",
        "session_file": str(destination),
        "browser": "TgeBrowser",
        "cdp_attached": True,
        "proxy_bound": bool(proxy_server),
    }, ensure_ascii=False))

    with sync_playwright() as playwright:
        browser = playwright.chromium.connect_over_cdp(cdp_endpoint)
        if not browser.contexts:
            raise RuntimeError("TgeBrowser CDP connection has no browser context")
        context = browser.contexts[0]
        page = select_context_page(context)
        observed_headers = install_browser_identity_capture(page)
        try:
            goto_with_network_handling(page, sign_in_url)
            deadline = time.monotonic() + timeout_seconds
            last_click_time = 0.0
            click_count = 0
            stable_admission_checks = 0
            network_reload_count = 0
            next_message = 0.0

            while time.monotonic() < deadline:
                try:
                    state = page_state(page)
                except Exception as exc:
                    message = str(exc).casefold()
                    if "execution context was destroyed" in message or "navigation" in message:
                        stable_admission_checks = 0
                        time.sleep(0.5)
                        continue
                    raise

                now = time.monotonic()
                if network_error_active(state):
                    network_reload_count += 1
                    if network_reload_count <= NETWORK_ERROR_RELOAD_ATTEMPTS:
                        reload_after_network_error(page, state, network_reload_count)
                        stable_admission_checks = 0
                        continue
                    raise BrowserNetworkError(
                        f"{network_error_code(state)} persisted after "
                        f"{NETWORK_ERROR_RELOAD_ATTEMPTS} reloads"
                    )
                network_reload_count = 0
                if blocked(state):
                    print(json.dumps({
                        "status": "cf_blocked_rotate_environment",
                        "url": safe_url(str(state.get("url", ""))),
                    }, ensure_ascii=False), flush=True)
                    raise cloudflare_block_error(
                        state,
                        "Cloudflare blocked the current proxy; rotate proxy and fingerprint environment"
                    )
                if portal_server_error_active(state):
                    raise PortalServerError(
                        "The scheduling portal returned its HTTP 500 error page"
                    )
                if challenge_active(state):
                    stable_admission_checks = 0
                    if now - last_click_time >= 8.0:
                        if click_challenge(page):
                            last_click_time = time.monotonic()
                            click_count += 1
                            print(json.dumps({
                                "status": "cf_auto_clicked",
                                "attempt": click_count,
                                "url": safe_url(str(state.get("url", ""))),
                            }, ensure_ascii=False), flush=True)

                    if now >= next_message:
                        print(json.dumps({
                            "status": "cf_waiting_for_clearance",
                            "url": safe_url(str(state.get("url", ""))),
                            "clicks_sent": click_count,
                        }, ensure_ascii=False), flush=True)
                        next_message = now + 5

                elif admitted(state):
                    if not b2c_authorize_ready(state):
                        stable_admission_checks = 0
                        if now >= next_message:
                            print(json.dumps({
                                "status": "cf_waiting_for_b2c_authorize",
                                "url": safe_url(str(state.get("url", ""))),
                                "next_action": "wait_for_signin_redirect",
                            }, ensure_ascii=False), flush=True)
                            next_message = now + 5
                        time.sleep(1)
                        continue
                    stable_admission_checks += 1
                    if stable_admission_checks >= 2:
                        payload = export_session(page, context, destination, observed_headers)
                        if not str(payload.get("b2c_page_html") or "").strip():
                            stable_admission_checks = 0
                            continue
                        payload["proxy"] = proxy_server
                        destination.write_text(
                            json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
                        )
                        print(json.dumps({
                            "status": "cf_admitted",
                            "session_file": str(destination),
                            "url": safe_url(str(state.get("url", ""))),
                        }, ensure_ascii=False))
                        return destination
                else:
                    stable_admission_checks = 0

                time.sleep(1)
            raise TimeoutError(f"Cloudflare admission was not completed in {timeout_seconds:.0f}s")
        finally:
            # The task lifecycle owns the TgeBrowser process and deletes it later.
            pass


def wait_for_b2c_login_form(page, timeout_seconds: float) -> None:
    """Wait through Cloudflare or Waiting Room until a fresh B2C form is visible."""
    deadline = time.monotonic() + timeout_seconds
    next_message = 0.0
    network_reload_count = 0
    while time.monotonic() < deadline:
        try:
            state = page_state(page)
        except Exception:
            time.sleep(0.5)
            continue
        if network_error_active(state):
            network_reload_count += 1
            if network_reload_count <= NETWORK_ERROR_RELOAD_ATTEMPTS:
                reload_after_network_error(page, state, network_reload_count)
                continue
            raise BrowserNetworkError(
                f"{network_error_code(state)} persisted after "
                f"{NETWORK_ERROR_RELOAD_ATTEMPTS} reloads"
            )
        network_reload_count = 0
        if blocked(state):
            raise cloudflare_block_error(state, "Cloudflare blocked the browser login entry")
        if portal_server_error_active(state):
            raise PortalServerError(
                "The scheduling portal returned its HTTP 500 error page"
            )
        host = (urlsplit(str(state.get("url", ""))).hostname or "").casefold()
        if host.endswith(".b2clogin.com") and page.locator("#signInName").is_visible():
            return
        if challenge_active(state):
            click_challenge(page)
            now = time.monotonic()
            if now >= next_message:
                print(json.dumps({
                    "status": (
                        "browser_login_waiting_room"
                        if waiting_room_active(state)
                        else "browser_login_waiting_for_clearance"
                    ),
                    "url": safe_url(str(state.get("url", ""))),
                }, ensure_ascii=False), flush=True)
                next_message = now + 10
        time.sleep(1)
    raise TimeoutError(f"B2C login form was not available in {timeout_seconds:.0f}s")


def browser_security_question_fields(page) -> list[dict[str, str]]:
    """Read visible B2C security questions from state or the rendered DOM."""
    result = page.evaluate(
        """() => {
            const answerInputs = Array.from(
                document.querySelectorAll('input[id^="kba"][id$="_response"]')
            ).filter((input) => (
                input.offsetWidth || input.offsetHeight || input.getClientRects().length
            ));

            const source = (window.SA_FIELDS && SA_FIELDS.AttributeFields) || [];
            const stateFields = [];
            let question = '';
            for (const field of source) {
                for (const key of ['PRE', 'DN', 'U_HELP', 'TEXT', 'VALUE']) {
                    const value = field && field[key];
                    if (typeof value === 'string' && /[?\uff1f]\s*$/.test(value.trim())) {
                        question = value.trim();
                        break;
                    }
                }
                const id = (field && field.ID) || '';
                if (/^kba\d+_response$/.test(id)) {
                    stateFields.push({id, question});
                    question = '';
                }
            }
            if (
                stateFields.length === answerInputs.length &&
                stateFields.length > 0 &&
                stateFields.every((field) => field.question)
            ) {
                return stateFields;
            }

            return answerInputs.map((input) => {
                const answerItem = input.closest('li');
                let questionItem = answerItem ? answerItem.previousElementSibling : null;
                let questionNode = null;
                while (questionItem) {
                    questionNode = questionItem.querySelector(
                        'p.textInParagraph, p[id*="ReadOnly"], [aria-label][id*="ReadOnly"]'
                    );
                    if (questionNode) break;
                    questionItem = questionItem.previousElementSibling;
                }
                const ariaLabel = questionNode && questionNode.getAttribute('aria-label');
                return {
                    id: input.id,
                    question: String(
                        ariaLabel || (questionNode && questionNode.textContent) || ''
                    ).trim()
                };
            });
        }"""
    )
    if not isinstance(result, list):
        return []
    return [
        {
            "id": str(field.get("id") or "").strip(),
            "question": html.unescape(str(field.get("question") or "").strip()),
        }
        for field in result
        if isinstance(field, dict) and str(field.get("id") or "").strip()
    ]


def browser_b2c_page_state(page) -> PageState:
    """Read the current B2C transaction directly from the active browser page."""
    try:
        return parse_page_html(page.content(), page.url)
    except ProtocolError:
        raise
    except Exception as exc:
        raise ProtocolError(f"Could not read the active browser B2C transaction: {exc}") from exc


def browser_fetch_self_asserted(
    page,
    data: dict[str, str],
    stage: str,
    state: PageState | None = None,
) -> PageState:
    """Submit one B2C SelfAsserted stage through same-origin browser fetch."""
    state = state or browser_b2c_page_state(page)
    request_url = f"{state.endpoint('SelfAsserted')}?{urlencode({'tx': state.tx, 'p': state.policy})}"
    started = time.monotonic()
    print(json.dumps({
        "status": "b2c_browser_fetch_started",
        "stage": stage,
        "transport": "tgebrowser_fetch",
    }, ensure_ascii=False))
    result = page.evaluate(
        """async (request) => {
            const form = new URLSearchParams();
            form.set('request_type', 'RESPONSE');
            for (const [name, value] of Object.entries(request.data || {})) {
                form.set(name, String(value));
            }
            const response = await fetch(request.url, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Accept': 'application/json, text/javascript, */*; q=0.01',
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    'X-CSRF-TOKEN': request.csrf,
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: form.toString()
            });
            const text = await response.text();
            let payload = null;
            try { payload = JSON.parse(text); } catch (_) {}
            return {
                httpStatus: response.status,
                payload,
                responsePreview: text.slice(0, 500)
            };
        }""",
        {"url": request_url, "csrf": state.csrf, "data": data},
    )
    if not isinstance(result, dict):
        raise ProtocolError(f"B2C browser fetch returned no result for stage {stage}")
    payload = result.get("payload")
    http_status = int(result.get("httpStatus") or 0)
    if http_status < 200 or http_status >= 400 or not isinstance(payload, dict):
        raise ProtocolError(
            f"B2C browser fetch returned HTTP {http_status}: "
            f"{str(result.get('responsePreview') or '')[:300]}"
        )
    if str(payload.get("status")) != "200":
        message = payload.get("message") or payload.get("userMessage") or str(payload)
        raise ProtocolError(str(message))
    print(json.dumps({
        "status": "b2c_browser_fetch_completed",
        "stage": stage,
        "transport": "tgebrowser_fetch",
        "http_status": http_status,
        "elapsed": round(time.monotonic() - started, 2),
    }, ensure_ascii=False))
    return state


def browser_confirm_self_asserted_fetch(
    page,
    state: PageState,
    stage: str,
) -> dict[str, object]:
    """Read the next B2C document with fetch while leaving the visible page unchanged."""
    confirm_url = (
        f"{state.endpoint('api/SelfAsserted/confirmed')}?"
        f"{urlencode({'csrf_token': state.csrf, 'tx': state.tx, 'p': state.policy})}"
    )
    started = time.monotonic()
    result = page.evaluate(
        """async (url) => {
            const response = await fetch(url, {
                method: 'GET',
                credentials: 'include',
                redirect: 'follow',
                headers: {
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
                }
            });
            return {
                status: response.status,
                url: response.url,
                text: await response.text()
            };
        }""",
        confirm_url,
    )
    if not isinstance(result, dict):
        raise ProtocolError(f"B2C confirmation returned no result for stage {stage}")
    status = int(result.get("status") or 0)
    if status < 200 or status >= 400:
        raise ProtocolError(f"B2C confirmation returned HTTP {status} for stage {stage}")
    print(json.dumps({
        "status": "b2c_browser_confirm_completed",
        "stage": stage,
        "transport": "tgebrowser_fetch",
        "http_status": status,
        "page_unchanged": True,
        "elapsed": round(time.monotonic() - started, 2),
    }, ensure_ascii=False))
    return result


def security_answers_from_state(
    state: PageState,
    username: str,
    answers: dict[str, str],
) -> dict[str, str]:
    """Map the fetched security-question document to its dynamic response fields."""
    result: dict[str, str] = {"signInNameReadOnly": username}
    pending_question: str | None = None
    detected_fields: list[str] = []
    for field in state.fields:
        field_id = str(field.get("ID") or "")
        text = question_text(field)
        if text:
            pending_question = text
            continue
        if not field_id.startswith("kba") or not field_id.endswith("_response"):
            continue
        answer = resolve_security_answer(pending_question or "", answers, field_id)
        if answer is None:
            raise ValueError(f"Missing answer for security question: {pending_question!r}")
        result[field_id] = str(answer)
        detected_fields.append(field_id)
        pending_question = None
    if not detected_fields:
        raise ProtocolError("B2C security-question response fields were not found")
    print(json.dumps({
        "status": "browser_security_questions_detected",
        "field_count": len(detected_fields),
        "field_ids": detected_fields,
        "source": "fetched_b2c_document",
        "page_unchanged": True,
    }, ensure_ascii=False))
    return result


def submit_b2c_callback_in_background(
    context,
    visible_login_page,
    callback_url: str,
    callback_html: str,
):
    """Redeem the B2C form_post in a background portal tab and keep login visible."""
    action, form_data = parse_form_post(callback_html)
    action = urljoin(callback_url, action)
    portal_page = context.new_page()
    visible_login_page.bring_to_front()
    fields = "".join(
        f'<input type="hidden" name="{html.escape(str(name), quote=True)}" '
        f'value="{html.escape(str(value), quote=True)}">'
        for name, value in form_data.items()
    )
    portal_page.set_content(
        "<!doctype html><html><body>"
        f'<form method="post" action="{html.escape(action, quote=True)}">{fields}</form>'
        "</body></html>",
        wait_until="domcontentloaded",
    )
    portal_page.locator("form").evaluate("form => form.submit()")
    visible_login_page.bring_to_front()
    print(json.dumps({
        "status": "b2c_callback_submitted_in_background",
        "callback_url": safe_url(callback_url),
        "visible_page_url": safe_url(visible_login_page.url),
        "page_unchanged": True,
    }, ensure_ascii=False))
    return portal_page


def browser_confirm_self_asserted(page, state: PageState, stage: str) -> None:
    """Navigate the same browser through B2C confirmation and final callbacks."""
    confirm_url = (
        f"{state.endpoint('api/SelfAsserted/confirmed')}?"
        f"{urlencode({'csrf_token': state.csrf, 'tx': state.tx, 'p': state.policy})}"
    )
    started = time.monotonic()
    response = goto_with_network_handling(page, confirm_url, referer=state.url)
    print(json.dumps({
        "status": "b2c_browser_confirm_completed",
        "stage": stage,
        "transport": "tgebrowser_navigation",
        "http_status": getattr(response, "status", None),
        "elapsed": round(time.monotonic() - started, 2),
    }, ensure_ascii=False))


def browser_login_session(
    destination: Path,
    cdp_endpoint: str,
    proxy_server: str,
    username: str,
    password: str,
    answers: dict[str, str],
    timeout_seconds: float = 360,
    restart_transaction: bool = False,
) -> Path:
    """Log in inside the task-owned TgeBrowser, then export its authenticated state."""
    print(json.dumps({
        "status": "browser_login_started",
        "transport": "tgebrowser_fetch",
        "session_file": str(destination),
    }, ensure_ascii=False))
    with sync_playwright() as playwright:
        browser = playwright.chromium.connect_over_cdp(cdp_endpoint)
        if not browser.contexts:
            raise RuntimeError("TgeBrowser CDP connection has no browser context")
        context = browser.contexts[0]
        page = select_context_page(context, prefer_login=True)
        observed_headers = install_browser_identity_capture(page)
        page.bring_to_front()
        if restart_transaction or "b2clogin.com" not in page.url.casefold():
            goto_with_network_handling(page, SITE_SIGN_IN)

        wait_for_b2c_login_form(page, timeout_seconds)
        login_state = browser_fetch_self_asserted(
            page,
            {"signInName": username, "password": password},
            "password",
        )
        security_document = browser_confirm_self_asserted_fetch(
            page,
            login_state,
            "password_confirm",
        )
        security_state = parse_page_html(
            str(security_document.get("text") or ""),
            str(security_document.get("url") or login_state.url),
        )
        security_data = security_answers_from_state(security_state, username, answers)
        print(json.dumps({
            "status": "browser_security_answers_prepared",
            "field_count": len(security_data) - 1,
            "source": "fetched_b2c_document",
            "page_unchanged": True,
        }, ensure_ascii=False))
        browser_fetch_self_asserted(
            page,
            security_data,
            "security_answers",
            state=security_state,
        )
        callback_document = browser_confirm_self_asserted_fetch(
            page,
            security_state,
            "security_answers_confirm",
        )
        auth_page = submit_b2c_callback_in_background(
            context,
            page,
            str(callback_document.get("url") or security_state.url),
            str(callback_document.get("text") or ""),
        )

        deadline = time.monotonic() + timeout_seconds
        next_message = 0.0
        network_reload_count = 0
        while time.monotonic() < deadline:
            try:
                state = page_state(auth_page)
            except Exception:
                time.sleep(0.5)
                continue
            host = (urlsplit(str(state.get("url", ""))).hostname or "").casefold()
            if network_error_active(state):
                network_reload_count += 1
                if network_reload_count <= NETWORK_ERROR_RELOAD_ATTEMPTS:
                    reload_after_network_error(auth_page, state, network_reload_count)
                    continue
                raise BrowserNetworkError(
                    f"{network_error_code(state)} persisted after "
                    f"{NETWORK_ERROR_RELOAD_ATTEMPTS} reloads"
                )
            network_reload_count = 0
            if blocked(state):
                raise cloudflare_block_error(
                    state, "Cloudflare blocked the browser login callback"
                )
            if portal_server_error_active(state):
                raise PortalServerError(
                    "The scheduling portal returned its HTTP 500 error page"
                )
            if challenge_active(state):
                click_challenge(auth_page)
                now = time.monotonic()
                if now >= next_message:
                    print(json.dumps({
                        "status": (
                            "browser_login_waiting_room"
                            if waiting_room_active(state)
                            else "browser_login_waiting_for_clearance"
                        ),
                        "url": safe_url(str(state.get("url", ""))),
                    }, ensure_ascii=False), flush=True)
                    next_message = now + 10
            elif host == "www.usvisascheduling.com" and any(
                cookie.get("name") == ".AspNet.ApplicationCookie"
                for cookie in context.cookies()
            ):
                payload = export_session(auth_page, context, destination, observed_headers)
                payload.update({
                    "proxy": proxy_server,
                    "transport": "tgebrowser_fetch",
                    "visible_page_url": safe_url(page.url),
                    "background_portal_target": True,
                })
                destination.write_text(
                    json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
                )
                print(json.dumps({
                    "status": "browser_login_success",
                    "message": "登录成功",
                    "transport": "tgebrowser_fetch",
                    "url": safe_url(str(state.get("url", ""))),
                    "visible_page_url": safe_url(page.url),
                    "page_unchanged": True,
                    "session_file": str(destination),
                }, ensure_ascii=False))
                page.bring_to_front()
                return destination
            time.sleep(0.2)
        raise TimeoutError(f"Browser login was not completed in {timeout_seconds:.0f}s")


def _export_cf_state(
    page,
    context,
    cf_state_file: Path,
    proxy: str | None = None,
) -> dict[str, object]:
    """Export browser CF state while preserving the bound proxy for handoff checks."""
    payload = export_session(page, context, cf_state_file)
    if proxy:
        payload["proxy"] = proxy
        cf_state_file.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
        )
    return payload


def refresh_browser_clearance(
    cdp_endpoint: str,
    target_url: str = SITE_SIGN_IN,
    timeout_seconds: float = 360,
    protocol_session_file: Path | None = None,
    cf_state_file: Path | None = None,
    proxy: str | None = None,
) -> str:
    """Complete a fresh CF challenge inside the existing authenticated browser.

    When ``cf_state_file`` is supplied, only browser CF cookies and identity are
    exported there so a curl_cffi session can merge them without losing its
    own authenticated application cookies.
    """
    print(json.dumps({
        "status": "browser_clearance_refresh_started",
        "transport": "tgebrowser_page",
        "target_url": safe_url(target_url),
    }, ensure_ascii=False))
    with sync_playwright() as playwright:
        browser = playwright.chromium.connect_over_cdp(cdp_endpoint)
        if not browser.contexts:
            raise RuntimeError("TgeBrowser CDP connection has no browser context")
        context = browser.contexts[0]
        page = select_context_page(
            context,
            preferred_target_id=session_target_id(protocol_session_file),
        )
        page.bring_to_front()
        goto_with_network_handling(page, target_url)
        deadline = time.monotonic() + timeout_seconds
        network_reload_count = 0
        next_message = 0.0
        while time.monotonic() < deadline:
            state = page_state(page)
            if network_error_active(state):
                network_reload_count += 1
                if network_reload_count <= NETWORK_ERROR_RELOAD_ATTEMPTS:
                    reload_after_network_error(page, state, network_reload_count)
                    continue
                raise BrowserNetworkError(
                    f"{network_error_code(state)} persisted after "
                    f"{NETWORK_ERROR_RELOAD_ATTEMPTS} reloads"
                )
            network_reload_count = 0
            if blocked(state):
                raise cloudflare_block_error(
                    state, "Cloudflare blocked the authenticated browser"
                )
            if portal_server_error_active(state):
                raise PortalServerError(
                    "The scheduling portal returned its HTTP 500 error page"
                )
            if challenge_active(state):
                click_challenge(page)
                now = time.monotonic()
                if now >= next_message:
                    print(json.dumps({
                        "status": "browser_clearance_waiting",
                        "url": safe_url(str(state.get("url", ""))),
                    }, ensure_ascii=False), flush=True)
                    next_message = now + 10
                time.sleep(1)
                continue
            current_url = str(state.get("url", ""))
            host = (urlsplit(current_url).hostname or "").casefold()
            if is_login_entry_url(current_url):
                # 浏览器只负责 CF 挑战，没有 B2C 登录态；过 CF 后跳回 B2C 授权页
                # 是正常现象。仅导出 CF Cookie 供 curl_cffi 会话合并，不重新登录。
                exported_cf = False
                if cf_state_file is not None:
                    try:
                        _export_cf_state(page, context, Path(cf_state_file), proxy)
                        exported_cf = True
                    except Exception as exc:
                        print(json.dumps({
                            "status": "browser_clearance_cf_export_failed",
                            "url": safe_url(current_url),
                            "error": f"{type(exc).__name__}: {exc}",
                        }, ensure_ascii=False))
                print(json.dumps({
                    "status": "browser_clearance_redirected_to_login",
                    "url": safe_url(current_url),
                    "login_attempted": False,
                    "cf_state_exported": exported_cf,
                    "next_action": (
                        "merge_cf_cookies_and_retry_query"
                        if exported_cf else "pause_account_and_rotate_without_login"
                    ),
                }, ensure_ascii=False))
                return current_url
            if host.endswith("usvisascheduling.com"):
                if protocol_session_file is not None:
                    sync_browser_clearance_to_protocol_session(
                        context,
                        protocol_session_file,
                    )
                if cf_state_file is not None:
                    _export_cf_state(page, context, Path(cf_state_file), proxy)
                print(json.dumps({
                    "status": "browser_clearance_refreshed",
                    "url": safe_url(current_url),
                    "login_reused": True,
                }, ensure_ascii=False))
                return current_url
            time.sleep(1)
        raise TimeoutError(
            f"Browser clearance refresh did not complete in {timeout_seconds:.0f}s"
        )
