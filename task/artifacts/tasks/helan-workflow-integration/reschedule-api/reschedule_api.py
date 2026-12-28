#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TLScontact 荷兰「改约」两个接口的纯协议封装（无浏览器、无页面点击）。

来源：CDP 只读抓包 capture/network.jsonl (2026-12-25 18:07:27) +
web-reverse 的 Capture -> Note -> Rebuild 还原结果，不改动 run/ 主程序与验收哈希。

接口 A  查询日期（改约可约日期）
    GET  /workflow/appointment-booking/{issuer}/{applicationId}
    数据不在 XHR 里，而是 SSR 注入到 HTML 的 self.__next_f.push Flight 数据中，
    键名 appointmentWeeks: [{date, slots:[{day,time,labels}]}, ...]
    labels=[] 是禁用占位；labels=[""] 或 ["pta"] 才是可点击/可提交时段。

接口 B  改约提交（也是首次预约用的同一个接口）
    POST /workflow/appointment-booking/{issuer}/{applicationId}
    next-action: 7f2955712080d5db8653125d998687703f3d558053  (= bookAppointment)
    Content-Type: multipart/form-data
      _1_appointment-slot : 2027-02-04_10:30_
      _1_captchaToken     : ""（本次抓包为空）
      0                   : ["850304","cnSZX2nl","APPOINTMENT",{"status":"IDLE"},"$K1"]
    Accept: text/x-component
    next-router-state-tree: 由本模块 router_state() 生成
    响应: text/x-component -> 1:{"status":"OK","body":{"redirectTo":"/workflow/application-summary/..."}}

用法：
    # 离线自测（零网络调用）
    python reschedule_api.py self-test

    # 查询改约可约日期（cookie 从当前 CDP 窗口只读导出）
    python reschedule_api.py query --issuer cnSZX2nl --app-id 850304 --from-cdp

    # 只查某个日期/时间窗
    python reschedule_api.py query --issuer cnSZX2nl --app-id 850304 --from-cdp \
        --date-from 2027-01-01 --date-to 2027-03-31 --time-from 09:00 --time-to 12:00

    # 提交改约（会真实改动预约，谨慎）
    python reschedule_api.py book --issuer cnSZX2nl --app-id 850304 --from-cdp \
        --slot 2027-02-04_10:30_

    # cookie 也可来自主程序会话文件或直接传
    --session-file ../run/.live-session.json
    --cookie "_auth_session=xxxx"
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from urllib.parse import quote, urljoin

from curl_cffi import CurlMime
from curl_cffi import requests as curl_requests

BASE_URL = "https://app.visas-nl.tlscontact.com"
ACTION_BOOK_APPOINTMENT = "bookAppointment"
# 抓包实测值；线上若重新发版，discover_action_id() 会自动从 Turbopack chunk 重新发现
CAPTURED_ACTION_ID = "7f2955712080d5db8653125d998687703f3d558053"
DEFAULT_IMPERSONATE = "chrome"

SCRIPT_SRC_RE = re.compile(r"<script[^>]+src=[\"']([^\"']+)[\"']", re.I)
ACTION_NAME_ID_RE = re.compile(
    r"createServerReference\)?\(\s*[\"']([0-9a-f]{40,64})[\"']\s*,[^)]{0,400}?[\"']([A-Za-z_][A-Za-z0-9_]*)[\"']\s*\)",
    re.I | re.S,
)
RSC_LINE_RE = re.compile(r"^\d+:(.*)$")
NEXT_PUSH_RE = re.compile(r'self\.__next_f\.push\(\[1,("(?:\\.|[^"\\])*")\]\)')
SLOT_RE = re.compile(r"\d{4}-\d{2}-\d{2}_\d{2}:\d{2}_.*")


# ---------------------------------------------------------------------------
# RSC / Flight 解析
# ---------------------------------------------------------------------------
def parse_rsc(text: str) -> list:
    values = []
    for line in text.splitlines():
        match = RSC_LINE_RE.match(line.strip())
        if not match:
            continue
        try:
            values.append(json.loads(match.group(1)))
        except json.JSONDecodeError:
            continue
    return values


def parse_rsc_html(text: str) -> list:
    values = []
    for match in NEXT_PUSH_RE.finditer(text):
        try:
            payload = json.loads(match.group(1))
        except json.JSONDecodeError:
            continue
        if isinstance(payload, str):
            values.extend(parse_rsc(payload))
    return values or parse_rsc(text)


def find_rsc_value(values, key: str):
    if isinstance(values, dict):
        if key in values:
            return values[key]
        for child in values.values():
            found = find_rsc_value(child, key)
            if found is not None:
                return found
    elif isinstance(values, list):
        for child in values:
            found = find_rsc_value(child, key)
            if found is not None:
                return found
    return None


# ---------------------------------------------------------------------------
# 会话 / cookie（辅助浏览器只用于取 cookie，业务动作全部协议完成）
# ---------------------------------------------------------------------------
def build_session(cookies: list[dict], impersonate: str = DEFAULT_IMPERSONATE):
    session = curl_requests.Session(impersonate=impersonate)
    for cookie in cookies:
        if not cookie.get("name"):
            continue
        session.cookies.set(
            cookie["name"], cookie["value"],
            domain=cookie.get("domain") or "app.visas-nl.tlscontact.com",
            path=cookie.get("path") or "/",
        )
    return session


def cookies_from_cdp(port: int = 9338) -> list[dict]:
    """通过 CDP Storage.getCookies 只读导出当前窗口 cookie，不点页面、不注入。"""
    import urllib.request
    import websocket

    targets = json.load(urllib.request.urlopen(f"http://127.0.0.1:{port}/json/list", timeout=8))
    pages = [item for item in targets if item.get("type") == "page"]
    if not pages:
        raise RuntimeError(f"CDP {port} 没有可用页面")
    ws = websocket.create_connection(pages[0]["webSocketDebuggerUrl"], timeout=10)
    try:
        ws.send(json.dumps({"id": 1, "method": "Storage.getCookies"}))
        while True:
            message = json.loads(ws.recv())
            if message.get("id") == 1:
                cookies = (message.get("result") or {}).get("cookies") or []
                return [c for c in cookies if "tlscontact" in (c.get("domain") or "")]
    finally:
        ws.close()


def cookies_from_session_file(path: str) -> list[dict]:
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    return data.get("cookies") or []


def cookies_from_string(text: str) -> list[dict]:
    cookies = []
    for pair in text.split(";"):
        name, sep, value = pair.strip().partition("=")
        if sep and name:
            cookies.append({"name": name, "value": value,
                            "domain": "app.visas-nl.tlscontact.com", "path": "/"})
    return cookies


# ---------------------------------------------------------------------------
# 公共参数构造
# ---------------------------------------------------------------------------
def route_url(issuer: str, application_id: str) -> str:
    return f"{BASE_URL}/workflow/appointment-booking/{quote(issuer)}/{quote(str(application_id))}"


def router_state(issuer: str, application_id: str) -> str:
    """抓包里的 next-router-state-tree（URL 编码后的 Next.js Router State Tree）。"""
    tree = ["", {"children": [
        ["issuer", issuer, "d", None],
        {"children": [
            ["applicationId", str(application_id), "d", None],
            {"children": ["appointment-booking", {"children": ["__PAGE__", {}, None, None, 0]},
                          None, None, 4]},
            None, None, 8,
        ]},
        None, None, 8,
    ]}, None, None, 24]
    return quote(json.dumps(tree, separators=(",", ":")), safe="")


def discover_action_id(session, url: str, action_name: str = ACTION_BOOK_APPOINTMENT) -> str:
    """从预约页的 Turbopack chunk 动态发现 action id，构建更新后无需改代码。"""
    page = session.get(url, timeout=30)
    page.raise_for_status()
    for src in dict.fromkeys(SCRIPT_SRC_RE.findall(page.text)):
        script = session.get(urljoin(url, src), timeout=30)
        if not script.ok:
            continue
        for action_id, exported_name in ACTION_NAME_ID_RE.findall(script.text):
            if exported_name == action_name:
                return action_id
    raise RuntimeError(f"未能发现 {action_name} 的 action id")


def idle_action_state() -> dict:
    return {"status": "IDLE"}


# ---------------------------------------------------------------------------
# 接口 A：查询改约可约日期
# ---------------------------------------------------------------------------
def _collect_dates(weeks: list, *, date_from: str = "", date_to: str = "",
                   time_from: str = "", time_to: str = "") -> list[dict]:
    dates = []
    for week in weeks:
        for day in week.get("dates", []):
            slots = []
            for slot in day.get("slots", []):
                # 前端用 !isEmpty(slot.labels) 判定按钮可点击；labels=[""] 是标准可约时段
                labels = list(slot.get("labels") or [])
                if not (slot.get("day") and slot.get("time") and labels):
                    continue
                day_str, time_str = slot["day"], slot["time"]
                if date_from and day_str < date_from:
                    continue
                if date_to and day_str > date_to:
                    continue
                if time_from and time_str < time_from:
                    continue
                if time_to and time_str > time_to:
                    continue
                slots.append({
                    "day": day_str,
                    "time": time_str,
                    "labels": labels,
                    "prime_time": "pta" in [str(item).strip().lower() for item in labels],
                    "slot": f"{day_str}_{time_str}_{','.join(labels)}",
                })
            if slots:
                dates.append({"date": day.get("date") or (slots[0]["day"]), "slots": slots})

    return dates


def _result_from_weeks(weeks: list, issuer: str, application_id: str, *,
                       date_from: str = "", date_to: str = "",
                       time_from: str = "", time_to: str = "",
                       interface: str = "A_QUERY_RESCHEDULE_DATES") -> dict:
    dates = _collect_dates(weeks, date_from=date_from, date_to=date_to,
                           time_from=time_from, time_to=time_to)
    all_days = [s["day"] for d in dates for s in d["slots"]]
    return {
        "ok": True,
        "interface": interface,
        "method": "GET (offline replay)" if "OFFLINE" in interface else "GET",
        "url": route_url(issuer, application_id),
        "weeks": len(weeks),
        "available_date_count": len(dates),
        "available_slot_count": sum(len(d["slots"]) for d in dates),
        "date_range": [min(all_days), max(all_days)] if all_days else [],
        "window": {"date_from": date_from, "date_to": date_to,
                   "time_from": time_from, "time_to": time_to},
        "dates": dates,
    }


def query_reschedule_dates(session, issuer: str, application_id: str, *,
                           date_from: str = "", date_to: str = "",
                           time_from: str = "", time_to: str = "") -> dict:
    """接口 A：GET 预约页，从 SSR Flight 数据解析 appointmentWeeks。"""
    url = route_url(issuer, application_id)
    response = session.get(url, timeout=30, allow_redirects=False)
    if response.status_code != 200:
        raise RuntimeError(f"查询日期失败: HTTP {response.status_code} ({url})")
    weeks = find_rsc_value(parse_rsc_html(response.text), "appointmentWeeks")
    if weeks is None:
        bookable = "Book your appointment" in response.text
        hint = ("页面可访问但服务端未下发 appointmentWeeks：该申请当前可能已完成改约/"
                "处于不可再次改约状态（改约成功后预约页不再返回时段数据）") if bookable \
            else "登录态可能已失效或被重定向"
        raise RuntimeError(f"预约页 HTML 中没有 appointmentWeeks —— {hint}")
    return _result_from_weeks(weeks, issuer, application_id,
                              date_from=date_from, date_to=date_to,
                              time_from=time_from, time_to=time_to)


def query_from_html(html: str, issuer: str, application_id: str, *,
                    date_from: str = "", date_to: str = "",
                    time_from: str = "", time_to: str = "") -> dict:
    """接口 A 的离线回放：用抓包保存的预约页 HTML 解析日期，零网络调用。"""
    weeks = find_rsc_value(parse_rsc_html(html), "appointmentWeeks")
    if weeks is None:
        raise RuntimeError("回放 HTML 中没有 appointmentWeeks")
    return _result_from_weeks(weeks, issuer, application_id,
                              date_from=date_from, date_to=date_to,
                              time_from=time_from, time_to=time_to,
                              interface="A_QUERY_RESCHEDULE_DATES_OFFLINE")


# ---------------------------------------------------------------------------
# 接口 B：提交改约（= bookAppointment，与首次预约同一个 Server Action）
# ---------------------------------------------------------------------------
def reschedule_appointment(session, issuer: str, application_id: str, slot: str, *,
                           captcha_token: str = "", action_id: str = "",
                           previous_state: dict | None = None,
                           discover: bool = True) -> dict:
    if not SLOT_RE.fullmatch(slot):
        raise ValueError("slot 必须为 YYYY-MM-DD_HH:mm_labels，例如 2027-02-04_10:30_")
    url = route_url(issuer, application_id)
    action = action_id or (discover_action_id(session, url) if discover else "") or CAPTURED_ACTION_ID

    multipart = CurlMime()
    multipart.addpart("_1_appointment-slot", data=slot.encode("utf-8"))
    multipart.addpart("_1_captchaToken", data=captcha_token.encode("utf-8"))
    args = [str(application_id), issuer, "APPOINTMENT", previous_state or idle_action_state(), "$K1"]
    multipart.addpart("0", data=json.dumps(args, separators=(",", ":")).encode("utf-8"))

    response = session.post(
        url,
        headers={
            "Accept": "text/x-component",
            "Next-Action": action,
            "Next-Router-State-Tree": router_state(issuer, application_id),
            "Origin": BASE_URL,
            "Referer": url,
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "cors",
            "Sec-Fetch-Site": "same-origin",
        },
        multipart=multipart,
        timeout=30,
        allow_redirects=False,
    )
    values = parse_rsc(response.text)
    status = find_rsc_value(values, "status")
    redirect = find_rsc_value(values, "redirectTo")
    body = find_rsc_value(values, "body")
    return {
        "ok": response.status_code == 200 and status == "OK",
        "interface": "B_RESCHEDULE_APPOINTMENT",
        "method": "POST",
        "url": url,
        "next_action": action,
        "action_name": ACTION_BOOK_APPOINTMENT,
        "slot": slot,
        "http_status": response.status_code,
        "status": status,
        "redirect_to": redirect,
        "body": body,
        "raw": response.text[:2000],
    }


# ---------------------------------------------------------------------------
# 离线自测
# ---------------------------------------------------------------------------
def self_test() -> dict:
    captured_tree = ("%5B%22%22%2C%7B%22children%22%3A%5B%5B%22issuer%22%2C%22cnSZX2nl%22%2C"
                     "%22d%22%2Cnull%5D%2C%7B%22children%22%3A%5B%5B%22applicationId%22%2C"
                     "%22850304%22%2C%22d%22%2Cnull%5D%2C%7B%22children%22%3A%5B%22appointment-"
                     "booking%22%2C%7B%22children%22%3A%5B%22__PAGE__%22%2C%7B%7D%2Cnull%2Cnull"
                     "%2C0%5D%7D%2Cnull%2Cnull%2C4%5D%7D%2Cnull%2Cnull%2C8%5D%7D%2Cnull%2Cnull"
                     "%2C8%5D%7D%2Cnull%2Cnull%2C24%5D")
    assert router_state("cnSZX2nl", "850304") == captured_tree, "router state 与抓包不一致"
    assert route_url("cnSZX2nl", "850304").endswith("/appointment-booking/cnSZX2nl/850304")
    assert SLOT_RE.fullmatch("2027-02-04_10:30_")
    assert not SLOT_RE.fullmatch("2027-02-04")
    assert idle_action_state() == {"status": "IDLE"}

    checks = ["router_state", "route_url", "slot_regex", "action_state"]
    # 用抓包保存的预约页 HTML 做真实数据回放（不联网）
    fixture = Path(__file__).resolve().parent.parent / "capture" / "responses" / \
        "64ED399492ED6F5FF47D5785D872BD34.txt"
    if fixture.exists():
        html = fixture.read_text(encoding="utf-8", errors="replace")
        replay = query_from_html(html, "cnSZX2nl", "850304",
                                 date_from="2027-02-04", date_to="2027-02-04",
                                 time_from="10:30", time_to="10:30")
        assert replay["available_slot_count"] == 1, replay
        assert replay["dates"][0]["slots"][0]["slot"] == "2027-02-04_10:30_", replay
        assert replay["dates"][0]["slots"][0]["labels"] == [""]
        full = query_from_html(html, "cnSZX2nl", "850304")
        assert full["available_slot_count"] > 0
        assert full["date_range"] == ["2027-01-11", "2027-06-27"] or full["date_range"][0] >= "2027-01-01"
        checks += ["appointmentWeeks_parse", "captured_slot_replay", "window_filter", "interface_A_replay"]

    # 把 Rebuild 出的接口 B 参数与真实抓包逐项比对（零网络调用）
    capture = Path(__file__).resolve().parent.parent / "capture" / "network.jsonl"
    if capture.exists():
        rows = [json.loads(line) for line in capture.read_text(encoding="utf-8").splitlines() if line.strip()]
        posts = [r for r in rows if r["event"] == "request" and r["method"] == "POST"
                 and "appointment-booking" in r["url"]]
        if posts:
            post = posts[-1]
            assert post["headers"]["next-action"] == CAPTURED_ACTION_ID
            assert post["headers"]["next-router-state-tree"] == router_state("cnSZX2nl", "850304")
            body = post["postData"]
            assert 'name="_1_appointment-slot"' in body and "2027-02-04_10:30_" in body
            assert 'name="_1_captchaToken"' in body
            assert '["850304","cnSZX2nl","APPOINTMENT",{"status":"IDLE"},"$K1"]' in body
            checks.append("capture_B_rebuild_match")

    # RSC 成功响应解析
    values = parse_rsc('0:{"a":"$@1"}\n1:{"status":"OK","body":{"redirectTo":"/workflow/application-summary/cnSZX2nl/850304"}}')
    assert find_rsc_value(values, "status") == "OK"
    assert find_rsc_value(values, "redirectTo") == "/workflow/application-summary/cnSZX2nl/850304"
    checks.append("rsc_response_parse")
    return {"ok": True, "self_test": f"{len(checks)} checks passed: {', '.join(checks)}",
            "network_calls": 0, "captured_action_id": CAPTURED_ACTION_ID}


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------
def main() -> int:
    parser = argparse.ArgumentParser(description="TLScontact 改约两个接口的纯协议封装")
    sub = parser.add_subparsers(dest="command", required=True)

    p_self = sub.add_parser("self-test", help="离线自测，零网络调用")

    for name, help_text in (("query", "接口 A：查询改约可约日期"),
                            ("book", "接口 B：提交改约（真实改动预约）")):
        p = sub.add_parser(name, help=help_text)
        p.add_argument("--issuer", default="cnSZX2nl")
        p.add_argument("--app-id", default="850304")
        p.add_argument("--from-cdp", action="store_true", help="从 CDP 9338 窗口只读导出 cookie")
        p.add_argument("--cdp-port", type=int, default=9338)
        p.add_argument("--session-file", default="", help="主程序 .live-session.json")
        p.add_argument("--cookie", default="", help="直接给 cookie 串")
        p.add_argument("--impersonate", default=DEFAULT_IMPERSONATE)
        if name == "query":
            p.add_argument("--fixture", default="", help="离线回放抓包 HTML，零网络调用")
            p.add_argument("--date-from", default="")
            p.add_argument("--date-to", default="")
            p.add_argument("--time-from", default="")
            p.add_argument("--time-to", default="")
            p.add_argument("--slots-only", action="store_true", help="只输出 slot 列表")
        else:
            p.add_argument("--slot", required=True, help="如 2027-02-04_10:30_")
            p.add_argument("--captcha-token", default="")
            p.add_argument("--action-id", default="", help="默认动态发现，可用抓包值覆盖")
            p.add_argument("--no-discover", action="store_true", help="直接用抓包 action id，不额外请求 chunk")
            p.add_argument("--yes", action="store_true", help="确认真实提交（防误触）")

    args = parser.parse_args()
    try:
        if args.command == "self-test":
            result = self_test()
        elif args.command == "query" and args.fixture:
            result = query_from_html(
                Path(args.fixture).read_text(encoding="utf-8", errors="replace"),
                args.issuer, args.app_id,
                date_from=args.date_from, date_to=args.date_to,
                time_from=args.time_from, time_to=args.time_to,
            )
            if args.slots_only:
                result = {"ok": True, "slots": [s["slot"] for d in result["dates"] for s in d["slots"]]}
        else:
            if args.from_cdp:
                cookies = cookies_from_cdp(args.cdp_port)
            elif args.session_file:
                cookies = cookies_from_session_file(args.session_file)
            elif args.cookie:
                cookies = cookies_from_string(args.cookie)
            else:
                raise ValueError("需要 --from-cdp / --session-file / --cookie 之一提供登录态")
            if not cookies:
                raise ValueError("没有取到任何 cookie，登录态可能已失效")
            session = build_session(cookies, args.impersonate)
            if args.command == "query":
                result = query_reschedule_dates(
                    session, args.issuer, args.app_id,
                    date_from=args.date_from, date_to=args.date_to,
                    time_from=args.time_from, time_to=args.time_to,
                )
                if args.slots_only:
                    result = {"ok": True, "slots": [s["slot"] for d in result["dates"] for s in d["slots"]]}
            else:
                if not args.yes:
                    raise ValueError("book 会真实提交改约，确认请加 --yes")
                result = reschedule_appointment(
                    session, args.issuer, args.app_id, args.slot,
                    captcha_token=args.captcha_token, action_id=args.action_id,
                    discover=not args.no_discover,
                )
    except Exception as exc:
        print(json.dumps({"ok": False, "error": f"{type(exc).__name__}: {exc}"}, ensure_ascii=False))
        return 1
    print(json.dumps(result, ensure_ascii=False))
    return 0 if result.get("ok") else 2


if __name__ == "__main__":
    raise SystemExit(main())
