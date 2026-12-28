"""Pure HTTP client for querying and submitting visa appointments.

The request order is context -> available days -> available entries -> booking.
The final booking call requires both --book and --confirm so a read-only query
cannot accidentally create an appointment.
"""

from __future__ import annotations

import argparse
import json
import re
import socket
import time
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Iterable

from curl_cffi import requests
from curl_cffi.const import CurlOpt

BASE_URL = "https://www.usvisascheduling.com"
SCHEDULE_URL = f"{BASE_URL}/zh-CN/schedule/"


class ProtocolError(RuntimeError):
    """The schedule session, response shape, or business state is invalid."""

    pass


@dataclass
class ScheduleContext:
    """State shared by all schedule requests in one authenticated session."""

    primary_id: str
    appd: str
    applications: list[str]
    post: dict[str, Any]


def _extract_json(text: str) -> dict[str, Any]:
    """Extract the outer JSON object from a custom-actions response."""
    start, end = text.find("{"), text.rfind("}")
    if start < 0 or end < start:
        raise ProtocolError("接口返回内容中没有 JSON")
    return json.loads(text[start : end + 1])


def _utc_date(value: str) -> str:
    """Normalize a date or datetime value to the API UTC representation."""
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return f"{value}T00:00:00.000Z"
    parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")


def _day_date(day: dict[str, Any]) -> datetime:
    """Convert a ScheduleDay date into a sortable UTC datetime."""
    value = str(day.get("Date", ""))
    if not value:
        raise ProtocolError("Schedule day does not contain Date")
    parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def select_day(
    days: list[dict[str, Any]], *, date: str | None = None,
    month: str | None = None, latest: bool = False,
) -> dict[str, Any]:
    """Filter available days and optionally select the latest matching day."""
    candidates = days
    if date:
        candidates = [item for item in candidates if str(item.get("Date", "")).startswith(date)]
    if month:
        if not re.fullmatch(r"\d{4}-\d{2}", month):
            raise ValueError("month must use YYYY-MM format")
        candidates = [item for item in candidates if str(item.get("Date", "")).startswith(month)]
    if not candidates:
        wanted = date or month or "available range"
        raise ProtocolError(f"No available schedule day found for {wanted}")
    return max(candidates, key=_day_date) if latest else candidates[0]


class UsVisaScheduleClient:
    """签证预约查询和提交的纯 HTTP 客户端。"""

    def __init__(self, timeout: float = 30.0, impersonate: str = "chrome142") -> None:
        """Create a browser-shaped HTTP session for schedule endpoints."""
        resolve: list[bytes] = []
        try:
            ip = socket.gethostbyname("www.usvisascheduling.com")
            resolve.append(f"www.usvisascheduling.com:443:{ip}".encode())
        except OSError:
            pass
        self.timeout = timeout
        self.session = requests.Session(
            impersonate=impersonate,
            curl_options={CurlOpt.RESOLVE: resolve} if resolve else None,
        )
        self.session.headers.update({
            "Accept-Language": "zh-CN,zh;q=0.9",
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/142.0.0.0 Safari/537.36"
            ),
        })

    def import_session(self, path: str | Path) -> None:
        """Restore User-Agent and cookies from the protocol login output."""
        payload = json.loads(Path(path).read_text(encoding="utf-8"))
        if payload.get("user_agent"):
            self.session.headers["User-Agent"] = payload["user_agent"]
        self.import_cookies(payload.get("cookies", []))

    def import_cookies(self, cookies: Iterable[dict[str, Any]]) -> None:
        """Import browser-shaped cookies into the curl_cffi session."""
        for cookie in cookies:
            self.session.cookies.set(
                cookie["name"], cookie["value"],
                domain=cookie.get("domain"), path=cookie.get("path", "/"),
            )

    def _check(self, response: Any) -> Any:
        """Reject Cloudflare challenge pages and ordinary HTTP failures."""
        if response.status_code == 403 or "cf-chl-" in response.text:
            mitigated = response.headers.get("cf-mitigated")
            suffix = f" (cf-mitigated={mitigated})" if mitigated else ""
            raise ProtocolError(f"Cloudflare challenge blocked the protocol request{suffix}")
        if response.status_code == 403 or "cf-chl-" in response.text:
            raise ProtocolError("Cloudflare 会话已失效，需要更新登录会话")
        if response.status_code >= 400:
            raise ProtocolError(f"HTTP {response.status_code}: {response.text[:300]}")
        return response

    def _action(self, route: str, appd: str, parameters: dict[str, Any]) -> dict[str, Any]:
        """Call one schedule-group custom-actions route and validate its payload."""
        response = self._check(self.session.post(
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
                "Referer": SCHEDULE_URL,
                "Origin": BASE_URL,
                "X-Requested-With": "XMLHttpRequest",
            },
            timeout=self.timeout,
        ))
        result = _extract_json(response.text)
        if result.get("HasError"):
            errors = result.get("Errors") or {}
            raise ProtocolError(errors.get("m_StringValue") or result.get("ErrorString") or "接口错误")
        return result

    def context(self, post_name: str | None = None) -> ScheduleContext:
        """Load primary ID, ppuid, applicants, and the selected consular post."""
        page = self._check(self.session.get(SCHEDULE_URL, timeout=self.timeout))
        match = re.search(r"jsdata\[['\"]primaryId['\"]\]\s*=\s*['\"]([0-9a-f-]{36})", page.text, re.I)
        if not match:
            raise ProtocolError("预约页面中没有找到 primaryId，登录可能已失效")
        primary_id = match.group(1)
        appd = self.session.cookies.get("ppuid", domain="www.usvisascheduling.com")
        if not appd:
            appd = self.session.cookies.get("ppuid")
        if not appd:
            raise ProtocolError("当前会话中没有 ppuid/appd")

        members = self._action(
            "query-family-members-consular", appd,
            {"primaryId": primary_id, "visaClass": "all"},
        ).get("Members", [])
        applications = [member["ApplicationID"] for member in members]
        if not applications:
            raise ProtocolError("接口没有返回预约申请人")
        posts = self._action(
            "query-consular-posts", appd, {"applicationId": primary_id},
        ).get("Posts", [])
        post = (
            next((item for item in posts if item.get("Name") == post_name), None)
            if post_name else (posts[0] if posts else None)
        )
        if post is None:
            raise ProtocolError(f"没有找到领事馆：{post_name!r}")
        return ScheduleContext(primary_id, appd, applications, post)

    def query_days(self, context: ScheduleContext) -> dict[str, Any]:
        """Return available days and the token required by the entry query."""
        result = self._action(
            "get-family-consular-schedule-days", context.appd,
            {
                "primaryId": context.primary_id,
                "applications": context.applications,
                "scheduleDayId": "", "scheduleEntryId": "",
                "postId": context.post["ID"], "isReschedule": "false",
            },
        )
        return {
            "post": context.post,
            "days": result.get("ScheduleDays", []),
            "category_id": result.get("CategoryID"),
            "token": result.get("Token"),
        }

    def query_entries(self, context: ScheduleContext, day: dict[str, Any], day_token: str) -> dict[str, Any]:
        """Return time entries for one day and the token required by booking."""
        date_value = _utc_date(day["Date"])
        result = self._action(
            "get-family-consular-schedule-entries", context.appd,
            {
                "primaryId": None, "applications": None,
                "scheduleDayId": day["ID"], "scheduleEntryId": "",
                "postId": None, "Token": day_token, "Date": date_value,
                "isReschedule": "false",
            },
        )
        return {
            "day": day,
            "request_date": date_value,
            "entries": result.get("ScheduleEntries", []),
            "token": result.get("Token"),
        }

    def book(
        self, context: ScheduleContext, day: dict[str, Any], entry: dict[str, Any],
        entry_token: str, *, confirm: bool = False,
    ) -> dict[str, Any]:
        """Submit the chosen day and entry after explicit confirmation."""
        if not confirm:
            raise ValueError("提交预约必须显式传入 confirm=True")
        return self._action(
            "schedule-consular-appointments-for-family", context.appd,
            {
                "primaryId": None, "applications": None,
                "scheduleDayId": day["ID"], "scheduleEntryId": "",
                "postId": None, "Token": entry_token,
                "Date": _utc_date(day["Date"]), "Num": str(entry["Num"]),
            },
        )


def main() -> int:
    """Parse CLI options and execute the required schedule request chain."""
    parser = argparse.ArgumentParser(description="查询或提交美国签证预约")
    parser.add_argument("--session", default="protocol_session.json")
    parser.add_argument("--post", default=None, help="例如 SHANGHAI (上海)")
    parser.add_argument("--date", default=None, help="预约日期，例如 2027-06-30")
    parser.add_argument("--time", default=None, help="预约时间，例如 08:15")
    parser.add_argument("--book", action="store_true", help="提交所选日期和时间")
    parser.add_argument("--confirm", action="store_true", help="确认执行真实预约提交")
    parser.add_argument("--month", default=None, help="Filter available dates by YYYY-MM")
    parser.add_argument("--latest", action="store_true", help="Choose the latest matching date")
    args = parser.parse_args()

    client = UsVisaScheduleClient()
    client.import_session(args.session)
    context = client.context(args.post)
    days_result = client.query_days(context)
    output: dict[str, Any] = {"query": days_result}
    days = days_result["days"]
    if args.date or args.month or args.book:
        if not days:
            raise ProtocolError("当前没有可预约日期")
        day = (
            next((item for item in days if str(item.get("Date", "")).startswith(args.date)), None)
            if args.date else days[0]
        )
        if day is None:
            raise ProtocolError(f"没有找到可预约日期：{args.date}")
        if args.month or args.latest:
            day = select_day(days, date=args.date, month=args.month, latest=args.latest)
        entries_result = client.query_entries(context, day, days_result["token"])
        output["entries"] = entries_result
    if args.book:
        if not entries_result["entries"]:
            raise ProtocolError("所选日期没有可预约时间")
        entry = (
            next((item for item in entries_result["entries"] if item.get("Time") == args.time), None)
            if args.time else entries_result["entries"][0]
        )
        if entry is None:
            raise ProtocolError(f"没有找到可预约时间：{args.time}")
        output["booking"] = client.book(
            context, day, entry,
            entries_result["token"], confirm=args.confirm,
        )
    print(json.dumps(output, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
