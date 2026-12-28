#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
easy-good.com 自建邮箱 —— Python 建号 + 收验证码工具

依赖：pip install paramiko

两种用法：
  A. 不建号（推荐，最省事）：catch-all 已开启，任意 xxx@easy-good.com 都能收信，
     全部汇总到 postmaster，收信时按 To 头区分是哪个地址。
  B. 建独立账号：每个地址是一个真正的邮箱账号，可独立登录、独立管理。

注意：本文件包含服务器连接信息，请勿外发或上传到公开仓库。
"""
import re
import sys
import time
import imaplib
import smtplib
import subprocess
import datetime as dt
from email import message_from_bytes
from email.header import decode_header, make_header
from email.utils import parsedate_to_datetime, getaddresses

# ==================== 配置 ====================
DOMAIN = "easy-good.com"

SSH_HOST = "192.129.143.168"
SSH_USER = "root"
SSH_PASS = "7rFqvNh2c8vN"
CREATE_SCRIPT = "/usr/local/bin/eg_create_mailbox.py"

IMAP_HOST = "mail.easy-good.com"
IMAP_PORT = 993
SMTP_HOST = "mail.easy-good.com"
SMTP_PORT = 25

ADMIN_ADDR = "postmaster@easy-good.com"
ADMIN_PASS = "EasyGood2026Mail"

DEFAULT_DAYS = 7  # 默认查询最近多少天邮件（可在 mail_api.py 中单独配置）
# ==============================================


def create_mailbox(local_part: str, password: str, quota_mb: int = 100) -> str:
    """创建一个独立邮箱账号，返回完整邮箱地址。"""
    import paramiko
    addr = f"{local_part}@{DOMAIN}"
    c = paramiko.SSHClient()
    c.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    c.connect(SSH_HOST, username=SSH_USER, password=SSH_PASS,
              timeout=20, look_for_keys=False, allow_agent=False)
    try:
        cmd = f"python3 {CREATE_SCRIPT} {local_part} '{password}' {quota_mb}"
        _, out, err = c.exec_command(cmd, timeout=60)
        stdout = out.read().decode(errors="replace").strip()
        stderr = err.read().decode(errors="replace").strip()
        if out.channel.recv_exit_status() != 0:
            raise RuntimeError(f"创建失败: {stdout} {stderr}")
        return addr
    finally:
        c.close()


def _decode_subject(raw: str) -> str:
    try:
        return str(make_header(decode_header(raw or "")))
    except Exception:
        return raw or ""


def _get_body(msg) -> str:
    parts = []
    if msg.is_multipart():
        for p in msg.walk():
            if p.get_content_type() == "text/plain":
                payload = p.get_payload(decode=True) or b""
                parts.append(payload.decode(p.get_content_charset() or "utf-8", errors="replace"))
    else:
        payload = msg.get_payload(decode=True) or b""
        parts.append(payload.decode(msg.get_content_charset() or "utf-8", errors="replace"))
    return "\n".join(parts)


def fetch_unread(user: str, password: str, folders=("INBOX", "Junk")):
    """读取指定账号的未读邮件，读后标记为已读。"""
    m = imaplib.IMAP4_SSL(IMAP_HOST, IMAP_PORT)
    m.login(user, password)
    results = []
    try:
        for folder in folders:
            st, _ = m.select(folder)
            if st != "OK":
                continue
            st, data = m.search(None, "UNSEEN")
            if st != "OK":
                continue
            for mid in data[0].split():
                _, raw = m.fetch(mid, "(RFC822)")
                if not raw or not raw[0]:
                    continue
                msg = message_from_bytes(raw[0][1])
                results.append({
                    "folder": folder,
                    "to": msg.get("To", ""),
                    "from": msg.get("From", ""),
                    "subject": _decode_subject(msg.get("Subject", "")),
                    "body": _get_body(msg),
                })
    finally:
        m.logout()
    return results


_MONTHS = ("Jan", "Feb", "Mar", "Apr", "May", "Jun",
           "Jul", "Aug", "Sep", "Oct", "Nov", "Dec")


def _imap_date(d: dt.date) -> str:
    """生成与系统 locale 无关的 IMAP 日期，如 23-Dec-2026。"""
    return f"{d.day:02d}-{_MONTHS[d.month - 1]}-{d.year:04d}"


def _parse_date(raw: str):
    if not raw:
        return None
    try:
        d = parsedate_to_datetime(raw)
        if d.tzinfo is None:
            d = d.replace(tzinfo=dt.timezone.utc)
        return d
    except Exception:
        return None


def _get_body_any(msg) -> str:
    """取正文：优先 text/plain，没有则把 text/html 简单转文本。"""
    body = _get_body(msg)
    if body.strip():
        return body
    parts = []
    if msg.is_multipart():
        for p in msg.walk():
            if p.get_content_type() == "text/html":
                payload = p.get_payload(decode=True) or b""
                text = payload.decode(p.get_content_charset() or "utf-8", errors="replace")
                parts.append(re.sub(r"<[^>]+>", " ", text))
    else:
        payload = msg.get_payload(decode=True) or b""
        parts.append(re.sub(r"<[^>]+>", " ", payload.decode(msg.get_content_charset() or "utf-8", errors="replace")))
    return re.sub(r"\s+", " ", "\n".join(parts)).strip()


def _extract_addrs(header: str):
    """从 To/From 头解析出纯邮箱地址列表（兼容显示名、多个地址）。"""
    return [addr.strip().lower() for _, addr in getaddresses([header or ""]) if "@" in addr]


def query_recent_mail(days: float = None, user: str = ADMIN_ADDR, password: str = ADMIN_PASS):
    """
    查询最近 N 天内的全部邮件（不做任何过滤），按时间倒序返回。

    days: 最近多少天，可传小数如 0.5（12 小时）；不传则用配置区 DEFAULT_DAYS
    返回 list[dict]，每项含：
      date         邮件发送时间（ISO）
      to           To 头原文（注册时填的邮箱地址就在这里）
      to_addr      To 头里的第一个邮箱地址（最常用，用来区分是哪个邮箱）
      to_addrs     To 头里的全部邮箱地址
      local_part   邮箱 @ 前的名字，如 reg_9527（便于按邮箱名分组）
      delivered_to 实际落盘地址（catch-all 下恒为 postmaster@easy-good.com）
      from / subject / body / folder
    默认用 postmaster 登录，catch-all 汇总的所有地址邮件都在这里。
    只读不标记已读，不影响 wait_for_code 的未读轮询。
    """
    if days is None:
        days = DEFAULT_DAYS
    if days <= 0:
        raise ValueError("days 必须大于 0")
    earliest = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=days)
    since = _imap_date(earliest.date())
    results = []

    m = imaplib.IMAP4_SSL(IMAP_HOST, IMAP_PORT)
    m.login(user, password)
    try:
        for folder in ("INBOX", "Junk"):
            st, _ = m.select(folder)
            if st != "OK":
                continue
            st, data = m.search(None, f'(SINCE "{since}")')
            if st != "OK" or not data or not data[0]:
                continue
            for mid in data[0].split():
                _, raw = m.fetch(mid, "(BODY.PEEK[])")
                if not raw or not raw[0]:
                    continue
                msg = message_from_bytes(raw[0][1])
                sent = _parse_date(msg.get("Date"))
                if sent is not None and sent < earliest:
                    continue
                to = _decode_subject(msg.get("To", ""))
                to_addrs = _extract_addrs(to)
                own_addrs = [a for a in to_addrs if a.endswith("@" + DOMAIN)]
                results.append({
                    "date": sent.isoformat() if sent else None,
                    "to": to,
                    "to_addr": to_addrs[0] if to_addrs else None,
                    "to_addrs": to_addrs,
                    "local_part": own_addrs[0].split("@")[0] if own_addrs else None,
                    "delivered_to": _decode_subject(msg.get("Delivered-To", "")),
                    "from": _decode_subject(msg.get("From", "")),
                    "subject": _decode_subject(msg.get("Subject", "")),
                    "body": _get_body_any(msg),
                    "folder": folder,
                })
    finally:
        m.logout()

    results.sort(key=lambda x: x["date"] or "", reverse=True)
    return results


def wait_for_code(
    target_addr: str,
    password: str = None,
    code_pattern: str = r"\b\d{6}\b",
    timeout: int = 180,
    interval: int = 3,
    folder_hint: str = None,
):
    """
    轮询等待验证码。

    target_addr: 注册时填写的邮箱地址（如 abc123@easy-good.com）
    password:    该账号密码；不传则走 catch-all，用管理员账号收并按 To 匹配
    code_pattern: 验证码正则，默认 6 位数字，可按平台改成 r"\\d{4,8}" 等
    folder_hint:  可选，额外按邮件主题/正文关键字过滤（如平台名）
    """
    login_user = target_addr if password else ADMIN_ADDR
    login_pass = password if password else ADMIN_PASS
    deadline = time.time() + timeout
    print(f"等待发往 {target_addr} 的验证码（最长 {timeout} 秒）...")
    while time.time() < deadline:
        try:
            mails = fetch_unread(login_user, login_pass)
        except Exception as ex:
            print(f"  [轮询异常] {ex}")
            time.sleep(interval)
            continue
        for mail in mails:
            if target_addr.lower() not in mail["to"].lower():
                continue
            if folder_hint and folder_hint.lower() not in (mail["subject"] + mail["body"]).lower():
                continue
            # 优先从主题提取（主题通常更干净），再退回正文
            codes = re.findall(code_pattern, mail["subject"])
            if not codes:
                codes = re.findall(code_pattern, mail["body"])
            if codes:
                return {
                    "code": codes[-1],
                    "all_codes": codes,
                    "subject": mail["subject"],
                    "from": mail["from"],
                    "folder": mail["folder"],
                }
            print(f"  收到一封邮件但没提取到验证码: {mail['subject']}")
        time.sleep(interval)
    raise TimeoutError(f"{timeout} 秒内未收到 {target_addr} 的验证码")


def wait_for_mail(
    target_addr: str,
    password: str = None,
    keyword: str = None,
    timeout: int = 180,
    interval: int = 3,
):
    """
    等待发往 target_addr 的邮件并返回完整内容（适合激活链接、确认邮件）。
    keyword: 可选，按主题或正文关键字过滤（如 "激活" / "activate"）
    """
    login_user = target_addr if password else ADMIN_ADDR
    login_pass = password if password else ADMIN_PASS
    deadline = time.time() + timeout
    print(f"等待发往 {target_addr} 的邮件（最长 {timeout} 秒）...")
    while time.time() < deadline:
        try:
            mails = fetch_unread(login_user, login_pass)
        except Exception as ex:
            print(f"  [轮询异常] {ex}")
            time.sleep(interval)
            continue
        for mail in mails:
            if target_addr.lower() not in mail["to"].lower():
                continue
            content = mail["subject"] + "\n" + mail["body"]
            if keyword and keyword.lower() not in content.lower():
                continue
            links = re.findall(r"https?://[^\s<>\"']+", content)
            mail["links"] = links
            return mail
        time.sleep(interval)
    raise TimeoutError(f"{timeout} 秒内未收到 {target_addr} 的邮件")


def send_test(target_addr: str, subject: str = "验证码 123456"):
    """从外部 SMTP 投递一封测试信（用于验证链路）。"""
    from email.message import EmailMessage
    msg = EmailMessage()
    msg["From"] = "test@gmail.com"
    msg["To"] = target_addr
    msg["Subject"] = subject
    m = re.search(r"\d{4,8}", subject)
    code = m.group(0) if m else "123456"
    msg.set_content(f"您的验证码是 {code}，5 分钟内有效。")
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT, timeout=20) as s:
        s.ehlo()
        s.send_message(msg)


if __name__ == "__main__":
    # 一键自测：创建账号 -> 投递一封测试验证码 -> 自动登录收信并提取验证码
    test_user = "demo002"
    test_pass = "DemoPass123456"
    addr = 'demo002@easy-good.com'
    # addr = create_mailbox(test_user, test_pass)
    # print("已创建:", addr)
    # send_test(addr, "【测试平台】您的验证码是 832462")
    print("已投递测试验证码邮件，等待接收...")
    result = wait_for_code(addr, password=test_pass, timeout=60)
    print("收信成功:", result)
