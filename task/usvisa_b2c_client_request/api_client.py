"""登录后的业务接口客户端。

``ProtocolApiClient`` 直接读取 ``protocol_session.json`` 发送 HTTP 请求；
``BrowserApiClient`` 则在已登录 Chrome 页面上下文中调用相同业务接口。任务
运行时使用当前登录页的同源 ``fetch``，避免把 Cookie 带到另一套传输指纹中。
"""

from __future__ import annotations

import json
import base64
import os
import re
import socket
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import quote, urlparse

from bs4 import BeautifulSoup
from curl_cffi.const import CurlOpt

from client import AtlasLoginClient
from cdp_client import CDPError, ChromePage, ensure_chrome


BASE_URL = "https://www.usvisascheduling.com"
PROTOCOL_SESSION_FILE = Path(__file__).with_name("protocol_session.json")
CLOUDFLARE_CHALLENGE_MARKERS = (
    "cf-chl-",
    "__cf_chl",
    "challenges.cloudflare.com",
    "just a moment",
    "performing security verification",
    "security verification",
    "checking your browser",
    "incompatible browser extension or network configuration",
    "\u6b63\u5728\u8fdb\u884c\u5b89\u5168\u9a8c\u8bc1",
    "\u8bf7\u9a8c\u8bc1\u60a8\u662f\u771f\u4eba",
)


def cloudflare_challenge_response(
    status: int | None,
    response_url: str | None,
    response_text: str | None,
) -> bool:
    """Detect both HTTP 403 and HTTP 200 Cloudflare verification documents."""

    if int(status or 0) == 403:
        return True
    combined = f"{response_url or ''}\n{response_text or ''}".casefold()
    return any(marker in combined for marker in CLOUDFLARE_CHALLENGE_MARKERS)


DEFAULT_CONSULAR_POSTS = {
    "\u5317\u4eac": {
        "ID": "6b6af614-b0db-ec11-a7b4-001dd80234f6",
        "Name": "BEIJING (\u5317\u4eac)",
    },
    "\u5e7f\u5dde": {
        "ID": "a26af614-b0db-ec11-a7b4-001dd80234f6",
        "Name": "GUANGZHOU (\u5e7f\u5dde)",
    },
    "\u4e0a\u6d77": {
        "ID": "096bf614-b0db-ec11-a7b4-001dd80234f6",
        "Name": "SHANGHAI (\u4e0a\u6d77)",
    },
    "\u6c88\u9633": {
        "ID": "0f6bf614-b0db-ec11-a7b4-001dd80234f6",
        "Name": "SHENYANG (\u6c88\u9633)",
    },
    "\u6b66\u6c49": {
        "ID": "7b6af614-b0db-ec11-a7b4-001dd80234f6",
        "Name": "WUHAN (\u6b66\u6c49)",
    },
}


def configured_consular_post(requested: str | None) -> dict[str, str]:
    """Return a configured fixed post without calling query-consular-posts."""
    configured = dict(DEFAULT_CONSULAR_POSTS)
    raw = os.getenv("USVISA_CONSULAR_POSTS_JSON", "").strip()
    if raw:
        try:
            custom = json.loads(raw)
        except json.JSONDecodeError as exc:
            raise ValueError("USVISA_CONSULAR_POSTS_JSON must contain valid JSON") from exc
        if not isinstance(custom, dict):
            raise ValueError("USVISA_CONSULAR_POSTS_JSON must be a JSON object")
        for center, value in custom.items():
            if isinstance(value, str):
                configured[str(center).strip()] = {
                    "ID": value.strip(),
                    "Name": str(center).strip(),
                }
            elif isinstance(value, dict) and value.get("ID"):
                configured[str(center).strip()] = {
                    "ID": str(value["ID"]).strip(),
                    "Name": str(value.get("Name") or center).strip(),
                }

    needle = str(requested or "").split("_", 1)[0].strip()
    aliases = {
        "BEIJING": "\u5317\u4eac",
        "GUANGZHOU": "\u5e7f\u5dde",
        "SHANGHAI": "\u4e0a\u6d77",
        "SHENYANG": "\u6c88\u9633",
        "WUHAN": "\u6b66\u6c49",
    }
    center = aliases.get(needle.upper(), needle)
    post = configured.get(center)
    if not post:
        raise ValueError(
            f"No fixed consular post configured for {needle!r}; "
            "add it to USVISA_CONSULAR_POSTS_JSON"
        )
    if not post.get("ID"):
        raise ValueError(f"Fixed consular post for {needle!r} is missing ID")
    return dict(post)


def _pause_between_information_queries(client: object) -> None:
    """Space uncached application-information requests by one configured interval."""
    try:
        delay_seconds = max(
            0.0,
            float(getattr(client, "information_query_delay_seconds", 1.0)),
        )
    except (TypeError, ValueError):
        delay_seconds = 0.0
    if delay_seconds <= 0:
        return
    print(json.dumps({
        "status": "schedule_information_query_waiting",
        "route": "uncached_application_information",
        "sleep_seconds": delay_seconds,
        "next_action": "query_next_application_information_interface",
    }, ensure_ascii=False))
    time.sleep(delay_seconds)


def schedule_utc_date(value: str) -> str:
    """Normalize a schedule date to the UTC representation used by the API."""
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return f"{value}T00:00:00.000Z"
    parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")


def select_consular_post(posts: list[dict[str, Any]], requested: str | None) -> dict[str, Any] | None:
    """Select a consular post from an exact name, city name, or common alias."""
    if not posts:
        return None
    if not requested or not requested.strip():
        return posts[0]

    aliases = {
        "\u5317\u4eac": "BEIJING",
        "\u5e7f\u5dde": "GUANGZHOU",
        "\u4e0a\u6d77": "SHANGHAI",
        "\u6c88\u9633": "SHENYANG",
        "\u6b66\u6c49": "WUHAN",
    }
    needle = requested.strip().casefold()
    alias = aliases.get(requested.strip(), requested.strip()).casefold()

    for post in posts:
        if str(post.get("Name", "")).strip().casefold() == needle:
            return post
    for post in posts:
        name = str(post.get("Name", "")).strip().casefold()
        if needle in name or alias in name or name in needle:
            return post
    return None


def empty_schedule_result(
    *,
    reason: str,
    is_reschedule: bool,
    primary_id: str | None = None,
    appd: str | None = None,
    members: list[dict[str, Any]] | None = None,
    posts: list[dict[str, Any]] | None = None,
    applications_url: str = "",
) -> dict[str, Any]:
    """Return a successful empty query for business states that have no schedule data."""
    member_items = members or []
    return {
        "appd": appd,
        "primary_id": primary_id,
        "application_ids": [
            item.get("ApplicationID") for item in member_items if item.get("ApplicationID")
        ],
        "is_reschedule": is_reschedule,
        "member_query_route": (
            "query-family-members-consular-reschedule"
            if is_reschedule
            else "query-family-members-consular"
        ),
        "submit_route": (
            "reschedule-consular-appointments-for-family"
            if is_reschedule
            else "schedule-consular-appointments-for-family"
        ),
        "post": None,
        "posts": posts or [],
        "members": [
            {
                "full_name": item.get("FullName"),
                "application_id": item.get("ApplicationID"),
                "visa_class": item.get("VisaClassName"),
            }
            for item in member_items
        ],
        "schedule_days": [],
        "schedule_entries": [],
        "token": None,
        "category_id": None,
        "has_error": False,
        "unavailable_reason": reason,
        "applications_url": applications_url,
    }


class SessionExpired(RuntimeError):
    """登录会话、业务 Cookie 或页面动态状态已经失效。"""

    pass


class CloudflareChallenge(RuntimeError):
    """业务请求重新进入 Cloudflare 挑战或封禁页面。"""

    pass


class ScheduleRateLimited(OSError):
    """The current network identity is temporarily rate-limited on scheduling."""

    def __init__(self, message: str, retry_after: int | None = None) -> None:
        '''记录服务端返回的限流原因和 Retry-After 秒数。'''

        super().__init__(message)
        self.retry_after = retry_after


class SchedulePageError(RuntimeError):
    """排期页未加载申请人、出现业务弹窗或返回 HTTP 500。"""

    def __init__(
        self,
        message: str,
        *,
        kind: str,
        error_id: str | None = None,
        retry_after: int = 600,
    ) -> None:
        super().__init__(message)
        self.kind = kind
        self.error_id = error_id
        self.retry_after = retry_after


class ProtocolApiClient:
    """不依赖浏览器页面操作的已认证业务接口客户端。"""

    def __init__(self, session_file: Path = PROTOCOL_SESSION_FILE) -> None:
        """从登录阶段导出的会话文件恢复 Cookie 与 UA。"""
        if not session_file.exists():
            raise SessionExpired("protocol_session.json is missing; run main.py first")
        self.client = AtlasLoginClient()
        self.client.import_browser_session(session_file)
        self.session = self.client.session

    def close(self) -> None:
        """Release the direct HTTP session when the owning task client closes."""
        close = getattr(self.session, "close", None)
        if callable(close):
            close()

    @staticmethod
    def _check(response: Any) -> Any:
        """把 CF 挑战和普通 HTTP 错误转换成明确异常。"""
        if cloudflare_challenge_response(
            response.status_code,
            getattr(response, "url", ""),
            response.text,
        ):
            raise CloudflareChallenge("Cloudflare session expired; run cf_bootstrap.py and main.py")
        if response.status_code == 429:
            raw_retry_after = str(response.headers.get("Retry-After") or "").strip()
            retry_after = int(raw_retry_after) if raw_retry_after.isdigit() else None
            suffix = f"; retry after {retry_after}s" if retry_after is not None else ""
            raise ScheduleRateLimited(f"Schedule endpoint returned HTTP 429{suffix}", retry_after)
        if response.status_code >= 400:
            raise SessionExpired(f"Authenticated request failed: HTTP {response.status_code}")
        return response

    def _get(self, url: str, **kwargs: Any) -> Any:
        """带 DNS 重新解析与有限退避的 GET 请求。"""
        last_error: Exception | None = None
        for attempt in range(3):
            try:
                return self.session.get(url, **kwargs)
            except Exception as exc:
                last_error = exc
                if attempt < 2:
                    host = re.match(r"https://([^/]+)", url)
                    if host:
                        try:
                            ip = socket.gethostbyname(host.group(1))
                            self.session.curl_options[CurlOpt.RESOLVE] = [
                                f"{host.group(1)}:443:{ip}".encode()
                            ]
                        except OSError:
                            pass
                    time.sleep(1.5 * (attempt + 1))
        raise SessionExpired(f"HTTP transport failed after 3 attempts: {last_error}") from last_error

    def _post(self, url: str, **kwargs: Any) -> Any:
        """带有限退避的 POST 请求。"""
        last_error: Exception | None = None
        for attempt in range(3):
            try:
                return self.session.post(url, **kwargs)
            except Exception as exc:
                last_error = exc
                if attempt < 2:
                    time.sleep(1.5 * (attempt + 1))
        raise SessionExpired(f"HTTP transport failed after 3 attempts: {last_error}") from last_error

    @staticmethod
    def _custom_action_json(response: Any) -> dict[str, Any]:
        """从 custom-actions 可能带包装字符的响应中截取 JSON。"""
        text = response.content.decode("utf-8").strip()
        start = text.find("{")
        end = text.rfind("}")
        if start < 0 or end < start:
            raise SessionExpired("Custom action returned a non-JSON response")
        return json.loads(text[start:end + 1])

    def _schedule_action(self, route: str, appd: str, parameters: dict[str, Any]) -> dict[str, Any]:
        """调用预约模块的统一 custom-actions 转发接口。"""
        response = self._check(self._post(
            f"{BASE_URL}/zh-CN/custom-actions/",
            params={
                "route": f"/api/v1/schedule-group/{route}",
                "appd": appd,
                "cacheString": str(int(time.time() * 1000)),
            },
            data={"parameters": json.dumps(parameters, separators=(",", ":"))},
            headers={
                "Accept": "application/json, text/javascript, */*; q=0.01",
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                "Referer": f"{BASE_URL}/zh-CN/schedule/",
                "X-Requested-With": "XMLHttpRequest",
            },
            timeout=60,
        ))
        return self._custom_action_json(response)

    def schedule_days(
        self,
        post_name: str | None = None,
        is_reschedule: bool = False,
    ) -> dict[str, Any]:
        """加载当前申请、申请人、领馆以及可预约日期。"""
        applications_page = self.manage_applications()
        records = applications_page["applications"]
        if not records:
            return empty_schedule_result(
                reason=str(applications_page.get("unavailable_reason") or "no_active_application"),
                is_reschedule=is_reschedule,
                applications_url=str(applications_page.get("url") or ""),
            )
        primary_id = records[0]["id"]

        self._check(self._get(f"{BASE_URL}/zh-CN/schedule/", timeout=60))
        appd = self.session.cookies.get("ppuid", domain="www.usvisascheduling.com")
        if not appd:
            appd = self.session.cookies.get("ppuid")
        if not appd:
            raise SessionExpired("ppuid is missing from the authenticated session")

        member_route = (
            "query-family-members-consular-reschedule"
            if is_reschedule
            else "query-family-members-consular"
        )
        members_result = self._schedule_action(
            member_route,
            appd,
            {"primaryId": primary_id, "visaClass": "all"},
        )
        members = members_result.get("Members", [])
        application_ids = [item["ApplicationID"] for item in members]
        if not application_ids:
            return empty_schedule_result(
                reason="no_reschedule_members" if is_reschedule else "no_schedule_members",
                is_reschedule=is_reschedule,
                primary_id=primary_id,
                appd=appd,
                members=members,
                applications_url=str(applications_page.get("url") or ""),
            )

        selected = configured_consular_post(post_name)
        posts = [selected]
        _pause_between_information_queries(self)
        result = self._schedule_action(
            "get-family-consular-schedule-days",
            appd,
            {
                "primaryId": primary_id,
                "applications": application_ids,
                "scheduleDayId": "",
                "scheduleEntryId": "",
                "postId": selected["ID"],
                "isReschedule": "true" if is_reschedule else "false",
            },
        )
        return {
            "appd": appd,
            "primary_id": primary_id,
            "application_ids": application_ids,
            "is_reschedule": is_reschedule,
            "member_query_route": member_route,
            "submit_route": (
                "reschedule-consular-appointments-for-family"
                if is_reschedule
                else "schedule-consular-appointments-for-family"
            ),
            "post": selected,
            "posts": posts,
            "members": [
                {
                    "full_name": item.get("FullName"),
                    "application_id": item.get("ApplicationID"),
                    "visa_class": item.get("VisaClassName"),
                }
                for item in members
            ],
            "schedule_days": result.get("ScheduleDays", []),
            "schedule_entries": result.get("ScheduleEntries"),
            "token": result.get("Token"),
            "category_id": result.get("CategoryID"),
            "has_error": result.get("HasError", False),
            "unavailable_reason": None,
            "applications_url": str(applications_page.get("url") or ""),
        }

    def schedule_days_from_context(self, context: dict[str, Any]) -> dict[str, Any]:
        """Query fresh days using cached member, application and post identifiers."""
        appd = self.session.cookies.get("ppuid", domain="www.usvisascheduling.com")
        if not appd:
            appd = self.session.cookies.get("ppuid")
        if not appd:
            raise SessionExpired("ppuid is missing from the browser session")
        result = self._schedule_action(
            "get-family-consular-schedule-days",
            appd,
            {
                "primaryId": context["primary_id"],
                "applications": context["application_ids"],
                "scheduleDayId": "",
                "scheduleEntryId": "",
                "postId": context["post"]["ID"],
                "isReschedule": "true" if context.get("is_reschedule") else "false",
            },
        )
        return {
            **context,
            "appd": appd,
            "schedule_days": result.get("ScheduleDays", []),
            "schedule_entries": result.get("ScheduleEntries"),
            "token": result.get("Token"),
            "category_id": result.get("CategoryID"),
            "has_error": result.get("HasError", False),
            "unavailable_reason": None,
        }

    def schedule_entries(self, schedule: dict[str, Any], day: dict[str, Any]) -> dict[str, Any]:
        """Query appointment time entries for one available day."""
        result = self._schedule_action(
            "get-family-consular-schedule-entries",
            schedule["appd"],
            {
                "primaryId": None,
                "applications": None,
                "scheduleDayId": day.get("ID"),
                "scheduleEntryId": "",
                "postId": None,
                "Token": schedule["token"],
                "Date": schedule_utc_date(str(day["Date"])),
                "isReschedule": "true" if schedule.get("is_reschedule") else "false",
            },
        )
        return {
            "day": day,
            "entries": result.get("ScheduleEntries", []),
            "token": result.get("Token"),
            "has_error": result.get("HasError", False),
        }

    def submit_appointment(
        self,
        schedule: dict[str, Any],
        day: dict[str, Any],
        entry: dict[str, Any],
        entry_token: str,
        *,
        confirm: bool = False,
    ) -> dict[str, Any]:
        """Submit a booking or reschedule request after explicit confirmation."""
        if not confirm:
            raise ValueError("Appointment submission requires confirm=True")
        route = (
            "reschedule-consular-appointments-for-family"
            if schedule.get("is_reschedule")
            else "schedule-consular-appointments-for-family"
        )
        return self._schedule_action(
            route,
            schedule["appd"],
            {
                "primaryId": None,
                "applications": None,
                "scheduleDayId": day.get("ID"),
                "scheduleEntryId": "",
                "postId": None,
                "Token": entry_token,
                "Date": schedule_utc_date(str(day["Date"])),
                "Num": str(entry["Num"]),
            },
        )

    def navigation(self, application_id: str | None = None) -> dict[str, Any]:
        """查询首页导航接口，返回当前申请允许进入的业务流程。"""
        home = self._check(self._get(f"{BASE_URL}/zh-CN/", timeout=60))
        if application_id is None:
            match = re.search(r"additional_visa_options/[^\"']*\?id=([0-9a-f-]{36})", home.text, re.I)
            if not match:
                match = re.search(r'"applicationId"\s*:\s*"([0-9a-f-]{36})"', home.text, re.I)
            if not match:
                raise SessionExpired("Current applicationId was not found in the authenticated home page")
            application_id = match.group(1)
        response = self._check(self._get(
            f"{BASE_URL}/zh-CN/custom-actions/",
            params={
                "route": "/api/v1/navigation/link",
                "cacheString": str(int(time.time() * 1000)),
                "parameters": json.dumps({"applicationId": application_id}, separators=(",", ":")),
            },
            headers={
                "Accept": "application/json, text/javascript, */*; q=0.01",
                "Referer": f"{BASE_URL}/zh-CN/",
                "X-Requested-With": "XMLHttpRequest",
            },
            timeout=60,
        ))
        return response.json()

    def manage_applications(self) -> dict[str, Any]:
        """解析管理申请页面配置并调用实体列表接口。"""
        page = self._check(self._get(f"{BASE_URL}/zh-CN/applications/", timeout=60))
        soup = BeautifulSoup(page.text, "html.parser")
        grid = soup.select_one(".entity-grid[data-get-url][data-view-layouts]")
        if grid is None:
            path = urlparse(str(page.url)).path.casefold()
            if path.rstrip("/").endswith("/profile"):
                return {
                    "url": str(page.url),
                    "more_records": False,
                    "applications": [],
                    "unavailable_reason": "profile_required",
                }
            raise SessionExpired("Application entity-grid configuration was not found")

        layouts = json.loads(base64.b64decode(grid["data-view-layouts"]).decode("utf-8"))
        selected = grid.get("data-selected-view")
        layout = next((item for item in layouts if item.get("Id") == selected), layouts[0])
        token_page = self._check(self._get(
            f"{BASE_URL}/_layout/tokenhtml",
            headers={"Referer": page.url},
            timeout=60,
        ))
        token_input = BeautifulSoup(token_page.text, "html.parser").select_one(
            'input[name="__RequestVerificationToken"]'
        )
        if token_input is None:
            raise SessionExpired("Request verification token was not returned")

        configuration = layout["Configuration"]
        payload = {
            "base64SecureConfiguration": layout["Base64SecureConfiguration"],
            "sortExpression": layout.get("SortExpression"),
            "search": None,
            "page": 1,
            "pageSize": configuration.get("PageSize", 10),
            "pagingCookie": "",
            "filter": None,
            "metaFilter": None,
            "nlSearchFilter": None,
            "timezoneOffset": 480,
            "customParameters": {},
            "entityName": None,
            "entityId": None,
        }
        endpoint = grid["data-get-url"]
        response = self._check(self._post(
            endpoint if endpoint.startswith("http") else f"{BASE_URL}{endpoint}",
            json=payload,
            headers={
                "Referer": page.url,
                "X-Requested-With": "XMLHttpRequest",
                "__RequestVerificationToken": token_input["value"],
            },
            timeout=60,
        ))
        data = json.loads(response.content.decode("utf-8"))
        applications = []
        for record in data.get("Records", []):
            values = {
                attribute["Name"]: attribute.get("DisplayValue") or attribute.get("FormattedValue")
                for attribute in record.get("Attributes", [])
            }
            applications.append({
                "id": record.get("Id"),
                "name": values.get("atlas_name"),
                "applicant": values.get("atlas_applicant"),
                "status": values.get("atlas_application_status"),
                "country": values.get("atlas_country"),
                "post": values.get("atlas_post"),
                "created_on": values.get("createdon"),
            })
        return {
            "url": page.url,
            "more_records": data.get("MoreRecords", False),
            "applications": applications,
        }


class BrowserApiClient:
    """通过已登录普通 Chrome 页面上下文调用业务接口。"""

    def __init__(
        self,
        cdp_endpoint: str | None = None,
        session_file: Path | None = None,
    ) -> None:
        """Attach to a task browser and import authenticated business cookies."""
        if cdp_endpoint is None:
            ensure_chrome()
        preferred_target_id: str | None = None
        if session_file is not None and session_file.exists():
            try:
                session_payload = json.loads(session_file.read_text(encoding="utf-8"))
                preferred_target_id = str(
                    session_payload.get("cdp_target_id") or ""
                ).strip() or None
            except (OSError, ValueError, json.JSONDecodeError):
                preferred_target_id = None
        self.page = ChromePage.connect(
            cdp_endpoint or "http://127.0.0.1:9222",
            preferred_target_id=preferred_target_id,
        )
        self.session_file = session_file
        if session_file is not None:
            self.import_session(session_file)

    def close(self) -> None:
        """Release the attached CDP connections."""
        self.page.close()

    @staticmethod
    def _is_cloudflare_cookie(cookie: dict[str, Any]) -> bool:
        """Return whether the cookie belongs to live browser clearance state."""
        name = str(cookie.get("name") or "").casefold()
        return name == "cf_clearance" or name.startswith("__cf") or name.startswith("_cf")

    def import_session(self, session_file: Path) -> None:
        """Import protocol-login cookies without replacing browser CF cookies."""
        if not session_file.exists():
            raise SessionExpired(f"Authenticated session is missing: {session_file}")
        try:
            payload = json.loads(session_file.read_text(encoding="utf-8"))
        except (OSError, ValueError, json.JSONDecodeError) as exc:
            raise SessionExpired(f"Authenticated session could not be read: {exc}") from exc
        cookies = payload.get("cookies")
        if not isinstance(cookies, list):
            raise SessionExpired("Authenticated session has no cookie list")
        business_cookies = [
            dict(cookie)
            for cookie in cookies
            if isinstance(cookie, dict) and not self._is_cloudflare_cookie(cookie)
        ]
        if not any(
            str(cookie.get("name") or "") == ".AspNet.ApplicationCookie"
            for cookie in business_cookies
        ):
            raise SessionExpired("Authenticated application cookie is missing")
        self.page.set_cookies(business_cookies)

    def _home_application_context(self) -> tuple[str | None, str | None, str]:
        """Fetch the portal home document without navigating the background page."""
        target_url = f"{BASE_URL}/zh-CN/"
        result = self.page.evaluate(
            f"""
            (async () => {{
              const response = await fetch({json.dumps(target_url)}, {{
                method: 'GET',
                credentials: 'include',
                cache: 'no-store',
                headers: {{
                  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
                }}
              }});
              return {{
                status: response.status,
                url: response.url,
                retryAfter: response.headers.get('Retry-After'),
                text: await response.text()
              }};
            }})()
            """
        )
        if not isinstance(result, dict):
            raise SessionExpired("Portal home fetch did not return a browser result")
        status = int(result.get("status") or 0)
        response_url = str(result.get("url") or target_url)
        response_text = str(result.get("text") or "")
        if cloudflare_challenge_response(status, response_url, response_text):
            raise CloudflareChallenge("Cloudflare challenged the portal home fetch")
        if status == 429:
            raw_retry_after = str(result.get("retryAfter") or "").strip()
            retry_after = int(raw_retry_after) if raw_retry_after.isdigit() else None
            raise ScheduleRateLimited("Portal home fetch returned HTTP 429", retry_after)
        if status >= 500:
            raise SchedulePageError(
                f"Portal home fetch returned HTTP {status}",
                kind="http_500",
                retry_after=600,
            )
        if status != 200:
            raise SessionExpired(f"Portal home fetch failed: HTTP {status}")

        parsed = urlparse(response_url)
        host = (parsed.hostname or "").casefold()
        path = parsed.path.casefold().rstrip("/")
        if host.endswith(".b2clogin.com") or path.endswith("/signin"):
            raise SessionExpired("Portal home fetch was redirected to the login flow")
        if path.endswith("/profile"):
            return None, "profile_required", response_url
        if path.endswith("/applications"):
            return None, "no_active_application", response_url

        match = re.search(
            r"additional_visa_options/[^\"']*\?id=([0-9a-f-]{36})",
            response_text,
            re.IGNORECASE,
        )
        if not match:
            match = re.search(
                r'"applicationId"\s*:\s*"([0-9a-f-]{36})"',
                response_text,
                re.IGNORECASE,
            )
        if not match:
            raise SessionExpired(
                "Current applicationId was not found in the authenticated home fetch"
            )
        return match.group(1), None, response_url

    def _schedule_context(
        self,
        is_reschedule: bool,
        expected_member_names: list[str] | None = None,
    ) -> tuple[str | None, str | None, str]:
        """Navigate to schedule and return primaryId or a business-empty reason."""
        suffix = "?reschedule=true" if is_reschedule else ""
        target_url = f"{BASE_URL}/zh-CN/schedule/{suffix}"
        expected_names = [
            str(name).strip()
            for name in (expected_member_names or [])
            if str(name).strip()
        ]
        self.page.capture_javascript_alerts()
        self.page.navigate(target_url)
        # 给排期页跳转、页面脚本初始化和 primaryId 注入预留完整时间。
        deadline = time.monotonic() + 150
        last_url = target_url
        saw_primary_id = False
        while time.monotonic() < deadline:
            try:
                state = self.page.evaluate(
                    """(() => ({
                      url: location.href,
                      title: document.title || '',
                      ready: document.readyState,
                      text: document.body ? document.body.innerText.slice(0, 12000) : '',
                      challenge: typeof window._cf_chl_opt !== 'undefined' ||
                        !!document.querySelector('#challenge-form, iframe[src*="challenges.cloudflare.com"]'),
                      navigationStatus: Number(
                        (performance.getEntriesByType('navigation')[0] || {}).responseStatus || 0
                      ),
                      scheduleResponses: performance.getEntriesByType('resource')
                        .filter(item => item.name.includes('/custom-actions/'))
                        .slice(-20)
                        .map(item => ({
                          url: item.name,
                          status: Number(item.responseStatus || 0)
                        })),
                      alerts: Array.isArray(window.__codexAlerts)
                        ? window.__codexAlerts.slice(-10) : [],
                      primaryId: typeof jsdata !== 'undefined' && jsdata.primaryId
                        ? jsdata.primaryId : null
                    }))()"""
                )
            except CDPError as exc:
                message = str(exc).casefold()
                if "context" in message or "navigation" in message:
                    time.sleep(0.5)
                    continue
                raise
            last_url = str(state.get("url") or target_url)
            title = str(state.get("title") or "")
            text = str(state.get("text") or "")
            page_content = f"{title}\n{text}"
            lowered = page_content.casefold()
            navigation_status = int(state.get("navigationStatus") or 0)
            schedule_responses = state.get("scheduleResponses") or []
            rate_limited_responses = [
                item for item in schedule_responses
                if isinstance(item, dict) and int(item.get("status") or 0) == 429
            ]
            if navigation_status == 429 or rate_limited_responses:
                raise ScheduleRateLimited(
                    "Schedule page or its initialization API returned HTTP 429"
                )
            if last_url.startswith("chrome-error://") or any(
                marker.casefold() in lowered
                for marker in (
                    "ERR_PROXY_CONNECTION_FAILED",
                    "ERR_TIMED_OUT",
                    "ERR_CONNECTION_RESET",
                    "未连接到互联网",
                    "无法访问此网站",
                )
            ):
                raise OSError(f"Browser network error while loading schedule page: {last_url}")
            if state.get("challenge") or cloudflare_challenge_response(
                navigation_status,
                last_url,
                page_content,
            ):
                raise CloudflareChallenge("Cloudflare verification is active in the task browser")
            if any(
                marker in lowered
                for marker in (
                    "sorry, you have been blocked",
                    "you are unable to access usvisascheduling.com",
                    "attention required",
                )
            ):
                raise CloudflareChallenge("Cloudflare blocked the scheduling page")
            failed_responses = [
                item for item in schedule_responses
                if isinstance(item, dict) and int(item.get("status") or 0) >= 500
            ]
            http_500_page = navigation_status >= 500 or failed_responses or any(
                marker in lowered
                for marker in (
                    "出现错误(500)",
                    "出现错误（500）",
                    "http 500",
                    "error (500)",
                    "error(500)",
                    "错误 id 编号",
                    "error id",
                )
            )
            if http_500_page:
                error_id_match = re.search(
                    r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
                    page_content,
                    re.IGNORECASE,
                )
                error_id = error_id_match.group(0) if error_id_match else None
                suffix_message = f"; error ID {error_id}" if error_id else ""
                raise SchedulePageError(
                    f"Schedule page or its initialization API returned HTTP 500{suffix_message}",
                    kind="http_500",
                    error_id=error_id,
                    retry_after=600,
                )
            alerts = [
                str(item).strip()
                for item in (state.get("alerts") or [])
                if str(item).strip()
            ]
            if alerts:
                alert_message = "; ".join(alerts)
                alert_lower = alert_message.casefold()
                applicant_state_error = any(
                    marker in alert_lower
                    for marker in (
                        "当前状态和任何现有的预约",
                        "无法进行调度",
                        "等待1小时",
                        "wait 1 hour",
                        "unable to schedule",
                        "current status",
                    )
                )
                raise SchedulePageError(
                    f"Schedule page alert: {alert_message}",
                    kind=(
                        "applicant_state_unavailable"
                        if applicant_state_error
                        else "schedule_alert"
                    ),
                    retry_after=3600 if applicant_state_error else 600,
                )
            primary_id = state.get("primaryId")
            if primary_id:
                saw_primary_id = True
                missing_names = [
                    name for name in expected_names
                    if name.casefold() not in lowered
                ]
                if not missing_names:
                    return str(primary_id), None, last_url
            parsed = urlparse(last_url)
            host = (parsed.hostname or "").casefold()
            path = parsed.path.casefold().rstrip("/")
            if host.endswith(".b2clogin.com") or path.endswith("/signin"):
                raise SessionExpired("Task browser was redirected to the login flow")
            if state.get("ready") == "complete" and path.endswith("/profile"):
                return None, "profile_required", last_url
            if state.get("ready") == "complete" and path.endswith("/applications"):
                return None, "no_active_application", last_url
            time.sleep(0.5)
        if expected_names:
            raise SchedulePageError(
                (
                    "Schedule page exposed primaryId but did not render the cached applicant names: "
                    if saw_primary_id
                    else "Schedule page did not expose primaryId or render the cached applicant names: "
                )
                + ", ".join(expected_names),
                kind="applicant_not_loaded",
                retry_after=600,
            )
        raise SessionExpired(f"Schedule page did not expose jsdata.primaryId: {last_url}")

    def _schedule_action(self, route: str, appd: str, parameters: dict[str, Any]) -> dict[str, Any]:
        """在页面内使用 fetch 调用预约 custom-actions 接口。"""
        url = (
            f"{BASE_URL}/zh-CN/custom-actions/?route=/api/v1/schedule-group/{route}"
            f"&appd={quote(appd)}&cacheString={int(time.time() * 1000)}"
        )
        body = "parameters=" + quote(json.dumps(parameters, separators=(",", ":")))
        result = self.page.evaluate(
            f"""
            (async () => {{
              const response = await fetch({json.dumps(url)}, {{
                method: 'POST',
                credentials: 'include',
                headers: {{
                  'Accept': 'application/json, text/javascript, */*; q=0.01',
                  'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                  'X-Requested-With': 'XMLHttpRequest'
                }},
                body: {json.dumps(body)}
              }});
              return {{
                status: response.status,
                url: response.url,
                retryAfter: response.headers.get('Retry-After'),
                text: await response.text()
              }};
            }})()
            """
        )
        if not isinstance(result, dict):
            raise SessionExpired("Schedule API did not return a browser result")
        response_text = str(result.get("text") or "")
        if cloudflare_challenge_response(
            int(result.get("status") or 0),
            str(result.get("url") or ""),
            response_text,
        ):
            raise CloudflareChallenge(f"Cloudflare challenged browser schedule request: {route}")
        if result.get("status") == 429:
            raw_retry_after = str(result.get("retryAfter") or "").strip()
            retry_after = int(raw_retry_after) if raw_retry_after.isdigit() else None
            raise ScheduleRateLimited(
                f"Schedule API returned HTTP 429: {route}", retry_after
            )
        if int(result.get("status") or 0) >= 500:
            error_id_match = re.search(
                r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
                response_text,
                re.IGNORECASE,
            )
            error_id = error_id_match.group(0) if error_id_match else None
            suffix = f"; error ID {error_id}" if error_id else ""
            raise SchedulePageError(
                f"Schedule API returned HTTP {result['status']}: {route}{suffix}",
                kind="http_500",
                error_id=error_id,
                retry_after=600,
            )
        if result["status"] != 200:
            raise SessionExpired(f"Schedule API failed: HTTP {result['status']}")
        return ProtocolApiClient._custom_action_json(
            type("Response", (), {"content": result["text"].encode("utf-8")})()
        )

    def schedule_days(
        self,
        post_name: str | None = None,
        is_reschedule: bool = False,
    ) -> dict[str, Any]:
        """Fetch primaryId and appointment days without schedule-page navigation."""
        primary_id, unavailable_reason, applications_url = self._home_application_context()
        if unavailable_reason:
            return empty_schedule_result(
                reason=unavailable_reason,
                is_reschedule=is_reschedule,
                applications_url=applications_url,
            )
        if not primary_id:
            raise SessionExpired("Schedule page did not expose jsdata.primaryId")

        _pause_between_information_queries(self)

        appd = next(
            (
                cookie["value"]
                for cookie in self.page.cookies()
                if cookie.get("name") == "ppuid"
                and "usvisascheduling.com" in cookie.get("domain", "")
            ),
            None,
        )
        if not appd:
            raise SessionExpired("ppuid is missing from the browser session")

        member_route = (
            "query-family-members-consular-reschedule"
            if is_reschedule
            else "query-family-members-consular"
        )
        members_result = self._schedule_action(
            member_route,
            appd,
            {"primaryId": primary_id, "visaClass": "all"},
        )
        members = members_result.get("Members", [])
        application_ids = [item["ApplicationID"] for item in members]
        if not application_ids:
            return empty_schedule_result(
                reason="no_reschedule_members" if is_reschedule else "no_schedule_members",
                is_reschedule=is_reschedule,
                primary_id=primary_id,
                appd=appd,
                members=members,
                applications_url=applications_url,
            )
        selected = configured_consular_post(post_name)
        posts = [selected]
        _pause_between_information_queries(self)
        result = self._schedule_action(
            "get-family-consular-schedule-days",
            appd,
            {
                "primaryId": primary_id,
                "applications": application_ids,
                "scheduleDayId": "",
                "scheduleEntryId": "",
                "postId": selected["ID"],
                "isReschedule": "true" if is_reschedule else "false",
            },
        )
        return {
            "appd": appd,
            "primary_id": primary_id,
            "application_ids": application_ids,
            "is_reschedule": is_reschedule,
            "member_query_route": member_route,
            "submit_route": (
                "reschedule-consular-appointments-for-family"
                if is_reschedule
                else "schedule-consular-appointments-for-family"
            ),
            "post": selected,
            "posts": posts,
            "members": [
                {
                    "full_name": item.get("FullName"),
                    "application_id": item.get("ApplicationID"),
                    "visa_class": item.get("VisaClassName"),
                }
                for item in members
            ],
            "schedule_days": result.get("ScheduleDays", []),
            "schedule_entries": result.get("ScheduleEntries"),
            "token": result.get("Token"),
            "category_id": result.get("CategoryID"),
            "has_error": result.get("HasError", False),
            "unavailable_reason": None,
            "applications_url": applications_url,
            "schedule_transport": "tgebrowser_fetch_home",
            "schedule_page_navigation_skipped": True,
        }

    def schedule_days_from_context(self, context: dict[str, Any]) -> dict[str, Any]:
        """Query cached identifiers with fetch in the current authenticated browser."""
        appd = next(
            (
                cookie["value"]
                for cookie in self.page.cookies()
                if cookie.get("name") == "ppuid"
                and "usvisascheduling.com" in cookie.get("domain", "")
            ),
            None,
        )
        if not appd:
            raise SessionExpired("ppuid is missing from the browser session")
        result = self._schedule_action(
            "get-family-consular-schedule-days",
            appd,
            {
                "primaryId": context["primary_id"],
                "applications": context["application_ids"],
                "scheduleDayId": "",
                "scheduleEntryId": "",
                "postId": context["post"]["ID"],
                "isReschedule": "true" if context.get("is_reschedule") else "false",
            },
        )
        return {
            **context,
            "appd": appd,
            "schedule_days": result.get("ScheduleDays", []),
            "schedule_entries": result.get("ScheduleEntries"),
            "token": result.get("Token"),
            "category_id": result.get("CategoryID"),
            "has_error": result.get("HasError", False),
            "unavailable_reason": None,
            "schedule_transport": "tgebrowser_fetch_cache",
            "schedule_page_navigation_skipped": True,
        }

    def schedule_entries(self, schedule: dict[str, Any], day: dict[str, Any]) -> dict[str, Any]:
        """Query appointment entries through the authenticated browser transport."""
        result = self._schedule_action(
            "get-family-consular-schedule-entries",
            schedule["appd"],
            {
                "primaryId": None,
                "applications": None,
                "scheduleDayId": day.get("ID"),
                "scheduleEntryId": "",
                "postId": None,
                "Token": schedule["token"],
                "Date": schedule_utc_date(str(day["Date"])),
                "isReschedule": "true" if schedule.get("is_reschedule") else "false",
            },
        )
        return {
            "day": day,
            "entries": result.get("ScheduleEntries", []),
            "token": result.get("Token"),
            "has_error": result.get("HasError", False),
        }

    def submit_appointment(
        self,
        schedule: dict[str, Any],
        day: dict[str, Any],
        entry: dict[str, Any],
        entry_token: str,
        *,
        confirm: bool = False,
    ) -> dict[str, Any]:
        """Submit the selected appointment through the same browser transport."""
        if not confirm:
            raise ValueError("Appointment submission requires confirm=True")
        route = (
            "reschedule-consular-appointments-for-family"
            if schedule.get("is_reschedule")
            else "schedule-consular-appointments-for-family"
        )
        return self._schedule_action(
            route,
            schedule["appd"],
            {
                "primaryId": None,
                "applications": None,
                "scheduleDayId": day.get("ID"),
                "scheduleEntryId": "",
                "postId": None,
                "Token": entry_token,
                "Date": schedule_utc_date(str(day["Date"])),
                "Num": str(entry["Num"]),
            },
        )

    def navigation(self, application_id: str | None = None) -> dict[str, Any]:
        """在登录首页上下文中查询当前申请导航。"""
        snapshot = self.page.snapshot()
        has_active_challenge = self.page.evaluate(
            "!!document.querySelector('#challenge-form, iframe[src*=\"challenges.cloudflare.com\"]')"
        )
        if has_active_challenge:
            raise CloudflareChallenge(
                "Cloudflare verification is active; complete it in the attached Chrome window"
            )
        if "Qiang Li" not in snapshot["text"]:
            raise SessionExpired("The attached Chrome page is not at the authenticated home page")

        if application_id is None:
            application_id = self.page.evaluate(
                "(() => { const a=document.querySelector('a[href*=additional_visa_options]'); "
                "return a ? new URL(a.href).searchParams.get('id') : null; })()"
            )
        if not application_id:
            raise ValueError("Current applicationId was not found in the logged-in page")

        parameters = json.dumps({"applicationId": application_id}, separators=(",", ":"))
        url = (
            f"{BASE_URL}/zh-CN/custom-actions/?route=/api/v1/navigation/link"
            f"&cacheString={int(time.time() * 1000)}&parameters={quote(parameters)}"
        )
        result = self.page.evaluate(
            f"""
            (async () => {{
              const response = await fetch({json.dumps(url)}, {{
                credentials: 'include',
                headers: {{
                  'Accept': 'application/json, text/javascript, */*; q=0.01',
                  'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                  'X-Requested-With': 'XMLHttpRequest'
                }}
              }});
              return {{status: response.status, text: await response.text()}};
            }})()
            """
        )
        if result["status"] != 200:
            raise SessionExpired(f"Browser API request failed: HTTP {result['status']}")
        try:
            return json.loads(result["text"].strip())
        except json.JSONDecodeError as exc:
            raise SessionExpired("Browser API returned a non-JSON response") from exc

    def manage_applications(self) -> dict[str, Any]:
        """Load the server-rendered application manager through authenticated Chrome."""
        self.page.navigate(f"{BASE_URL}/zh-CN/applications/")
        deadline = time.monotonic() + 60
        while time.monotonic() < deadline:
            if self.page.evaluate(
                "typeof window._cf_chl_opt !== 'undefined' || "
                "!!document.querySelector('#challenge-form, iframe[src*=\"challenges.cloudflare.com\"]')"
            ):
                raise CloudflareChallenge(
                    "Cloudflare verification is active; complete it in the attached Chrome window"
                )
            state = self.page.evaluate(
                """(() => ({
                  url: location.href,
                  ready: document.readyState,
                  user: document.body && document.body.innerText.includes('Qiang Li'),
                  rows: [...document.querySelectorAll('table tr[data-id], table tbody tr')].map(row => ({
                    id: row.getAttribute('data-id'),
                    name: row.getAttribute('data-name'),
                    values: [...row.querySelectorAll('td')].map(cell => ({
                      attribute: cell.getAttribute('data-attribute'),
                      value: cell.innerText.trim()
                    })).filter(cell => cell.value)
                  }))
                }))()"""
            )
            if state["ready"] == "complete" and state["user"] and state["rows"]:
                return {
                    "url": state["url"],
                    "applications": [row for row in state["rows"] if row["values"]],
                }
            time.sleep(0.5)
        raise SessionExpired("Application manager did not load in the authenticated session")


def main() -> int:
    """命令行入口：默认查询导航，可切换浏览器模式或管理申请。"""
    browser_mode = "--browser" in sys.argv[1:]
    client = BrowserApiClient() if browser_mode else ProtocolApiClient()
    try:
        result = client.manage_applications() if "--applications" in sys.argv[1:] else client.navigation()
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0
    finally:
        if browser_mode:
            client.close()


if __name__ == "__main__":
    raise SystemExit(main())
