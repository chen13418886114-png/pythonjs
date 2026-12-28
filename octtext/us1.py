#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
独立 demo：给邮箱账号 + 密码（IMAP 授权码），用 Python 协议返回「登录验证码」。
逻辑直接摘自主程序 run/helanFromInline.modified.py 的 extract_tlscontact_otp / MailboxConfig / ImapOtpReader（第 1350-1595 行），
保持同一套过滤与提取规则，但完全不依赖主程序、不需要浏览器、零第三方库。

【修改说明】邮箱和密码提取为顶部变量，优先使用变量；命令行传参可覆盖变量
用法：
  1. 直接修改变量，然后运行：python otp_demo.py
  2. 也依旧支持命令行覆盖：python otp_demo.py --email xxx@xx.com --password xxx
  3. 等待新码：python otp_demo.py --wait
  4. 只输出验证码：python otp_demo.py --code-only
  5. 离线自测：python otp_demo.py --self-test
输出：单行 JSON，code 字段就是验证码；失败时 ok=false 且退出码非 0。
密码只用于 IMAP 登录，不出现在任何输出里。
"""
from __future__ import annotations

import argparse
import email.utils
import html
import imaplib
import json
import re
import sys
import time
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from email import message_from_bytes
from email.header import decode_header, make_header
from email.message import Message

# ===================== 【在这里改你的账号信息】=====================
DEFAULT_EMAIL: str = "ioazrojqep@rambler.ru"
DEFAULT_PASSWORD: str = "1349353vLqUNZ"
# 可选默认IMAP配置，不需要可以留空，程序自动识别
DEFAULT_IMAP_HOST: str = ""
DEFAULT_LOGIN_USER: str = ""
DEFAULT_FOLDERS: str = "INBOX,Junk,Spam"
# =================================================================

# ---------------------------------------------------------------------------
# 1. 验证码提取规则（与主程序一致：6 位大写字母/数字，既可能是 X7QKD8 也可能是 TBAKVM）
# ---------------------------------------------------------------------------
OTP_CODE_RE = r"(?<![A-Za-z0-9])([A-Z0-9]{6})(?![A-Za-z0-9])"
OTP_CONTEXT_RE = re.compile(
    r"(?i:one[\s-]*time\s+password|verification\s+code|security\s+code|confirmation\s+code|otp|验证码)"
    r".{0,120}?" + OTP_CODE_RE,
    re.S,
)
OTP_FALLBACK_RE = re.compile(
    r"(?<![A-Za-z0-9])(?=[A-Z0-9]{0,5}[0-9]|[A-Z]{6})([A-Z0-9]{6})(?![A-Za-z0-9])"
)

# 邮箱域名 -> IMAP 主机，未命中则用 imap.<domain>
DEFAULT_IMAP_HOSTS = {
    "easy-good.com": "mail.easy-good.com",
    "gmail.com": "imap.gmail.com",
    "googlemail.com": "imap.gmail.com",
    "outlook.com": "outlook.office365.com",
    "hotmail.com": "outlook.office365.com",
    "live.com": "outlook.office365.com",
    "163.com": "imap.163.com",
    "126.com": "imap.126.com",
    "qq.com": "imap.qq.com",
}


def decoded_header(value: str | None) -> str:
    try:
        return str(make_header(decode_header(value or "")))
    except Exception:
        return value or ""


def message_text(message: Message) -> str:
    """解出 text/plain 与 text/html 正文，不需要 BeautifulSoup。"""
    chunks: list[str] = []
    parts = message.walk() if message.is_multipart() else (message,)
    for part in parts:
        if part.get_content_maintype() == "multipart":
            continue
        content_type = part.get_content_type()
        if content_type not in ("text/plain", "text/html"):
            continue
        payload = part.get_payload(decode=True) or b""
        text = payload.decode(part.get_content_charset() or "utf-8", errors="replace")
        if content_type == "text/html":
            text = html.unescape(re.sub(r"<[^>]+>", " ", text))
        chunks.append(text)
    return re.sub(r"\s+", " ", "\n".join(chunks)).strip()


def extract_otp(subject: str, body: str) -> str | None:
    content = f"{subject}\n{body}"
    contextual = OTP_CONTEXT_RE.search(content)
    if contextual:
        return contextual.group(1)
    if "tlscontact" in content.lower():
        fallback = OTP_FALLBACK_RE.search(content)
        if fallback:
            return fallback.group(1)
    return None


# ---------------------------------------------------------------------------
# 2. IMAP 只读收码
# ---------------------------------------------------------------------------
@dataclass(frozen=True)
class Mailbox:
    recipient: str
    password: str
    imap_host: str
    login_user: str
    imap_port: int = 993
    folders: tuple[str, ...] = ("INBOX", "Junk", "Spam")
    use_ssl: bool = True

    @classmethod
    def from_credentials(cls, email_addr: str, password: str, *, imap_host: str = "",
                         login_user: str = "", imap_port: int = 993,
                         folders: str = "", use_ssl: bool = True) -> "Mailbox":
        domain = email_addr.rpartition("@")[2].lower()
        return cls(
            recipient=email_addr,
            password=password,
            imap_host=imap_host or DEFAULT_IMAP_HOSTS.get(domain) or f"imap.{domain}",
            login_user=login_user or email_addr,
            imap_port=imap_port,
            folders=tuple(item.strip() for item in (folders or "INBOX,Junk,Spam").split(",") if item.strip()),
            use_ssl=use_ssl,
        )


def connect(box: Mailbox) -> imaplib.IMAP4:
    cls = imaplib.IMAP4_SSL if box.use_ssl else imaplib.IMAP4
    conn: imaplib.IMAP4 = cls(box.imap_host, box.imap_port)
    conn.login(box.login_user, box.password)
    # 163/126 等 Coremail 要求登录后发 IMAP ID，否则 SELECT 报 Unsafe Login
    imaplib.Commands.setdefault("ID", ("AUTH", "SELECTED"))
    try:
        conn._simple_command("ID", '("name" "python" "version" "3.11" "vendor" "otp-demo")')
    except Exception:
        pass
    return conn


def sent_at(message: Message) -> datetime | None:
    try:
        parsed = email.utils.parsedate_to_datetime(message.get("Date"))
        if parsed and parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed
    except Exception:
        return None


def read_once(box: Mailbox, *, not_before: datetime | None = None,
              limit: int = 30, sender_hint: str = "tlscontact",
              subject_hint: str = "one time password") -> list[dict]:
    """只读扫描（BODY.PEEK 不标记已读），返回按发件时间升序的候选验证码。"""
    conn = connect(box)
    found: list[dict] = []
    try:
        for folder in box.folders:
            status, _ = conn.select(folder, readonly=True)
            if status != "OK":
                continue
            status, data = conn.search(None, "ALL")
            if status != "OK" or not data or not data[0]:
                continue
            ids = list(reversed(data[0].split()))[:limit]
            for uid in ids:
                status, raw = conn.fetch(uid, "(BODY.PEEK[])")
                if status != "OK" or not raw or not isinstance(raw[0], tuple):
                    continue
                message = message_from_bytes(raw[0][1])
                date = sent_at(message)
                if date and not_before and date < not_before:
                    continue
                recipients = " ".join(
                    decoded_header(message.get(key))
                    for key in ("To", "Delivered-To", "X-Original-To")
                ).lower()
                if box.recipient.lower() not in recipients:
                    continue
                subject = decoded_header(message.get("Subject"))
                sender = decoded_header(message.get("From"))
                body = message_text(message)
                searchable = f"{subject}\n{sender}\n{body}".lower()
                if sender_hint and sender_hint not in searchable:
                    continue
                if subject_hint and subject_hint not in subject.lower() and "otp" not in searchable:
                    continue
                code = extract_otp(subject, body)
                if code:
                    found.append({
                        "code": code,
                        "subject": subject,
                        "sender": sender,
                        "folder": folder,
                        "uid": uid.decode(errors="replace"),
                        "sent_at": date.isoformat() if date else None,
                        "_date": date or datetime.min.replace(tzinfo=timezone.utc),
                    })
    finally:
        try:
            conn.logout()
        except Exception:
            pass
    found.sort(key=lambda item: item["_date"])
    for item in found:
        item.pop("_date", None)
    return found


def get_code(box: Mailbox, *, wait: bool = False, timeout: int = 180,
             interval: float = 3, limit: int = 30, since_minutes: float = 0) -> dict:
    """返回最新一封验证码；wait=True 时只认调用时刻之后到达的新邮件。"""
    not_before = None
    if wait or since_minutes > 0:
        # 留 90 秒容差，规避邮件 Date 头与本地时钟/时区的偏差
        not_before = datetime.now(timezone.utc) - timedelta(seconds=90 if wait else since_minutes * 60)
    deadline = time.monotonic() + (timeout if wait else 1)
    last_error: Exception | None = None
    while True:
        try:
            messages = read_once(box, not_before=not_before, limit=limit)
            if messages:
                result = dict(messages[-1])
                result.update({"ok": True, "email": box.recipient, "imap_host": box.imap_host,
                               "attempts": "wait" if wait else "read"})
                return result
        except Exception as exc:
            last_error = exc
        if not wait or time.monotonic() >= deadline:
            break
        time.sleep(interval)
    detail = f"; last IMAP error: {type(last_error).__name__}: {last_error}" if last_error else ""
    if wait:
        raise TimeoutError(f"在 {timeout} 秒内未收到新的 TLScontact 验证码{detail}")
    raise ValueError(f"邮箱里没有匹配的 TLScontact 验证码邮件{detail}")


# ---------------------------------------------------------------------------
# 3. 离线自测（合成邮件，零网络调用）
# ---------------------------------------------------------------------------
def self_test() -> dict:
    cases = [
        ("TLScontact - One Time Password",
         "Your One Time Password is TBAKVM. It expires in 10 minutes.", "TBAKVM"),
        ("TLScontact - One Time Password",
         "Verification code: X7QKD8", "X7QKD8"),
        ("TLScontact - One Time Password",
         "<html><body><p>Your OTP</p><b>AN6N4X</b></body></html>", "AN6N4X"),
        ("TLScontact - One Time Password",
         "Welcome to TLScontact. Your security code is 483920.", "483920"),
    ]
    for subject, body, expected in cases:
        actual = extract_otp(subject, body)
        assert actual == expected, f"{subject!r} -> {actual}, expected {expected}"
    assert extract_otp("Newsletter", "some random TEXT12 here") is None
    for addr, host in (("a@163.com", "imap.163.com"),
                       ("a@easy-good.com", "mail.easy-good.com"),
                       ("a@example.org", "imap.example.org")):
        assert Mailbox.from_credentials(addr, "pw").imap_host == host
    return {"ok": True, "self_test": f"{len(cases) + 3} assertions passed",
            "network_calls": 0, "rule": "6 位大写字母/数字，上下文优先，TLScontact 兜底"}


def main() -> int:
    parser = argparse.ArgumentParser(description="独立获取邮箱登录验证码 (IMAP 协议)")
    parser.add_argument("--email", help="邮箱账号（验证码收件人），不传则使用顶部 DEFAULT_EMAIL")
    parser.add_argument("--password", "--mail-password", dest="password", help="邮箱密码 / IMAP 授权码，不传则使用顶部 DEFAULT_PASSWORD")
    parser.add_argument("--imap-host", default="", help="IMAP 主机，默认按邮箱域名推断 / 顶部变量")
    parser.add_argument("--imap-port", type=int, default=993)
    parser.add_argument("--login-user", default="", help="IMAP 登录名，默认同收件人（catch-all 时不同）")
    parser.add_argument("--folders", default="", help="扫描文件夹，不传用 DEFAULT_FOLDERS")
    parser.add_argument("--no-ssl", action="store_true", help="用普通 IMAP 而不是 IMAP4_SSL")
    parser.add_argument("--limit", type=int, default=30, help="每个文件夹最多扫描最近 N 封")
    parser.add_argument("--wait", action="store_true", help="轮询等待新验证码（只认调用后到达的邮件）")
    parser.add_argument("--timeout", type=int, default=180, help="--wait 最长等待秒数")
    parser.add_argument("--interval", type=float, default=3, help="轮询间隔秒数")
    parser.add_argument("--since-minutes", type=float, default=0, help="只要最近 N 分钟内的邮件")
    parser.add_argument("--code-only", action="store_true", help="只打印 6 位验证码，不打印 JSON")
    parser.add_argument("--self-test", action="store_true", help="离线自测，不联网")
    args = parser.parse_args()

    try:
        if args.self_test:
            result = self_test()
        else:
            # 优先级：命令行参数 > 顶部默认变量
            use_email = args.email.strip() if args.email else DEFAULT_EMAIL
            use_pwd = args.password if args.password else DEFAULT_PASSWORD
            use_imap_host = args.imap_host or DEFAULT_IMAP_HOST
            use_login_user = args.login_user or DEFAULT_LOGIN_USER
            use_folders = args.folders or DEFAULT_FOLDERS

            if not use_email or not use_pwd:
                parser.error("需要 --email 和 --password，或者在脚本顶部填写 DEFAULT_EMAIL / DEFAULT_PASSWORD")

            box = Mailbox.from_credentials(
                use_email, use_pwd,
                imap_host=use_imap_host, login_user=use_login_user,
                imap_port=args.imap_port, folders=use_folders, use_ssl=not args.no_ssl,
            )
            result = get_code(box, wait=args.wait, timeout=args.timeout,
                              interval=args.interval, limit=args.limit,
                              since_minutes=args.since_minutes)
    except Exception as exc:
        if args.code_only and not args.self_test:
            print(f"{type(exc).__name__}: {exc}", file=sys.stderr)
        else:
            print(json.dumps({"ok": False, "error": f"{type(exc).__name__}: {exc}"}, ensure_ascii=False))
        return 1
    if args.code_only and not args.self_test:
        print(result["code"])
    else:
        print(json.dumps(result, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
