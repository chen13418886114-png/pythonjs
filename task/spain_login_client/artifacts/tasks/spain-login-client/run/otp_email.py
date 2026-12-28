from __future__ import annotations

import re
import time
from datetime import datetime, timedelta, timezone


def _extract_code(subject: str, body: str, password_mail: bool) -> str | None:
    content = f'{subject}\n{body}'
    if password_mail:
        match = re.search(r'Password:\s*(\d{6})', content, re.I)
        return match.group(1) if match else None
    normalized_subject = subject.casefold()
    verification_subjects = (
        'user verification',
        'email verification',
    )
    if not any(value in normalized_subject for value in verification_subjects):
        return None
    match = re.search(r'(?<!\d)(\d{6})(?!\d)', content)
    return match.group(1) if match else None


def get_otp(email_addr: str, password: str, *, password_mail: bool = False,
            timeout: float = 180, poll_interval: float = 5,
            since: datetime | None = None) -> str:
    since = since or datetime.now(timezone.utc) - timedelta(minutes=2)
    deadline = time.monotonic() + timeout
    seen: set[str] = set()
    if email_addr.lower().endswith(('@163.com', '@126.com')):
        import zmail
        server = zmail.server(email_addr, password)
        while time.monotonic() < deadline:
            mail = server.get_latest()
            if mail:
                mail_date = mail.get('date')
                if isinstance(mail_date, datetime):
                    if mail_date.tzinfo is None:
                        mail_date = mail_date.replace(tzinfo=timezone.utc)
                    if mail_date.astimezone(timezone.utc) < since:
                        time.sleep(poll_interval)
                        continue
                subject = str(mail.get('subject', ''))
                body = '\n'.join(mail.get('content_text', []))
                body += '\n' + '\n'.join(mail.get('content_html', []))
                code = _extract_code(subject, body, password_mail)
                if code:
                    return code
            time.sleep(poll_interval)
        raise TimeoutError('timed out waiting for a fresh email code')

    from imap_tools import AND, MailBox
    while time.monotonic() < deadline:
        with MailBox('imap.rambler.ru').login(email_addr, password) as mailbox:
            folders = {item.name for item in mailbox.folder.list()}
            candidates = [name for name in ('INBOX', 'Spam') if name in folders]
            for folder in candidates or ['INBOX']:
                mailbox.folder.set(folder)
                messages = mailbox.fetch(
                    AND(date_gte=since.date()), reverse=True, limit=20
                )
                for msg in messages:
                    key = f'{folder}:{msg.uid}'
                    if key in seen:
                        continue
                    seen.add(key)
                    message_date = msg.date
                    if message_date.tzinfo is None:
                        message_date = message_date.replace(tzinfo=timezone.utc)
                    if message_date < since:
                        continue
                    body = (msg.text or '') + '\n' + (msg.html or '')
                    code = _extract_code(msg.subject or '', body, password_mail)
                    if code:
                        return code
        time.sleep(poll_interval)
    raise TimeoutError('timed out waiting for a fresh email code')


def get_opt(email_addr: str, pwd: str, sta_fl: int = 0) -> str:
    return get_otp(email_addr, pwd, password_mail=sta_fl == 1)
