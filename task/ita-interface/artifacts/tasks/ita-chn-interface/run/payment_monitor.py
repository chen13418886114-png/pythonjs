from __future__ import annotations

import argparse
import json
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

import requests

from pure_ita_client import ItaClient, ddddocr_resolver


# Account and notification variables. Edit these values directly when needed.
ACCOUNT_EMAIL = 'chen13418886444@163.com'
ACCOUNT_PASSWORD = 'Guip3jV6uuzG5NXc*'
WECHAT_WEBHOOK_URL = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=5247a09d-0215-471c-a634-235159689e2f'

# China-time schedule: one login at each hour, then up to 10 detail queries.
SCHEDULE_HOURS = [8, 11, 14, 17]
QUERY_COUNT_PER_LOGIN = 10
QUERY_INTERVAL_SECONDS = 60
LOGIN_CAPTCHA_ATTEMPTS = 12
LOGIN_ROUND_RETRIES = 3
LOGIN_RETRY_INTERVAL_SECONDS = 30

ROOT = Path(__file__).resolve().parent
LOG_PATH = ROOT / 'input' / 'payment_monitor.jsonl'
STATE_PATH = ROOT / 'input' / 'payment_monitor_state.json'
CHINA_TZ = timezone(timedelta(hours=8), name='Asia/Shanghai')


def append_log(record: dict[str, Any]) -> None:
    LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    with LOG_PATH.open('a', encoding='utf-8') as stream:
        stream.write(json.dumps(record, ensure_ascii=False, separators=(',', ':')) + '\n')


def payment_available(progress: Any) -> bool:
    if progress.payment_url:
        return True
    status = progress.payment_status.strip().lower()
    return status not in {'', 'awaited', 'pending', 'not available'} and bool(progress.payment_form_url)


def payment_fingerprint(progress: Any) -> str:
    return '|'.join([
        progress.request_id,
        progress.payment_status,
        progress.payment_url or '',
        progress.payment_form_url or '',
    ])


def already_notified(fingerprint: str) -> bool:
    if not STATE_PATH.exists():
        return False
    state = json.loads(STATE_PATH.read_text(encoding='utf-8'))
    return state.get('last_notified_fingerprint') == fingerprint


def remember_notification(fingerprint: str) -> None:
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATE_PATH.write_text(json.dumps({
        'last_notified_fingerprint': fingerprint,
        'notified_at': datetime.now(CHINA_TZ).isoformat(),
    }, ensure_ascii=False, indent=2), encoding='utf-8')


def notify_wechat(webhook_url: str, progress: Any) -> None:
    entry_url = progress.payment_url or progress.payment_form_url or 'Payment detail page'
    content = (
        'ITACHN payment entry detected\n'
        f'Request ID: {progress.request_id}\n'
        f'Current status: {progress.current_status}\n'
        f'Payment status: {progress.payment_status}\n'
        f'Payment entry: {entry_url}\n'
        f'Checked at: {datetime.now(CHINA_TZ):%Y-%m-%d %H:%M:%S} China time'
    )
    response = requests.post(webhook_url, json={
        'msgtype': 'text',
        'text': {'content': content},
    }, timeout=20)
    response.raise_for_status()
    result = response.json()
    if int(result.get('errcode', -1)) != 0:
        raise RuntimeError(f'WeChat notification failed: {result.get("errmsg") or result}')


def run_round() -> bool:
    started = datetime.now(CHINA_TZ)
    client = ItaClient()
    customer = client.customer_login_with_retry(
        ACCOUNT_EMAIL,
        ACCOUNT_PASSWORD,
        ddddocr_resolver,
        attempts=LOGIN_CAPTCHA_ATTEMPTS,
    )

    for index in range(1, QUERY_COUNT_PER_LOGIN + 1):
        checked_at = datetime.now(CHINA_TZ)
        try:
            progress = client.get_customer_progress(customer)
            found = payment_available(progress)
            append_log({
                'checked_at': checked_at.isoformat(),
                'round_started_at': started.isoformat(),
                'query_index': index,
                'ok': True,
                'payment_available': found,
                'request_id': progress.request_id,
                'applicant_count': progress.applicant_count,
                'payment_status': progress.payment_status,
                'payment_url': progress.payment_url,
                'payment_form_url': progress.payment_form_url,
                'submitted_on': progress.submitted_on,
                'current_status': progress.current_status,
                'vac': progress.vac,
            })
            print(
                f'[{checked_at:%Y-%m-%d %H:%M:%S}] query {index}/{QUERY_COUNT_PER_LOGIN} '
                f'payment={progress.payment_status} url={progress.payment_url or "-"}',
                flush=True,
            )
            if found:
                fingerprint = payment_fingerprint(progress)
                if not already_notified(fingerprint):
                    notify_wechat(WECHAT_WEBHOOK_URL, progress)
                    remember_notification(fingerprint)
                    print('WeChat notification sent.', flush=True)
                else:
                    print('This payment entry was already notified.', flush=True)
                return True
        except Exception as exc:
            append_log({
                'checked_at': checked_at.isoformat(),
                'round_started_at': started.isoformat(),
                'query_index': index,
                'ok': False,
                'error': str(exc),
            })
            print(f'[{checked_at:%Y-%m-%d %H:%M:%S}] query failed: {exc}', file=sys.stderr, flush=True)
        if index < QUERY_COUNT_PER_LOGIN:
            time.sleep(QUERY_INTERVAL_SECONDS)
    return False


def next_run(now: datetime, hours: list[int]) -> datetime:
    for hour in sorted(hours):
        candidate = now.replace(hour=hour, minute=0, second=0, microsecond=0)
        if candidate > now:
            return candidate
    tomorrow = now + timedelta(days=1)
    return tomorrow.replace(hour=min(hours), minute=0, second=0, microsecond=0)


def daemon() -> None:
    print(f'Monitor started. China-time hours: {SCHEDULE_HOURS}', flush=True)
    while True:
        target = next_run(datetime.now(CHINA_TZ), SCHEDULE_HOURS)
        wait_seconds = max(0, (target - datetime.now(CHINA_TZ)).total_seconds())
        print(f'Next run: {target:%Y-%m-%d %H:%M:%S} China time', flush=True)
        time.sleep(wait_seconds)
        for attempt in range(1, LOGIN_ROUND_RETRIES + 1):
            try:
                run_round()
                break
            except Exception as exc:
                message = str(exc)
                append_log({
                    'checked_at': datetime.now(CHINA_TZ).isoformat(),
                    'ok': False,
                    'stage': 'login',
                    'attempt': attempt,
                    'error': message,
                })
                print(
                    f'Login round failed ({attempt}/{LOGIN_ROUND_RETRIES}): {message}',
                    file=sys.stderr,
                    flush=True,
                )
                if 'ddddocr' in message.lower() and 'install' in message.lower():
                    print(
                        f'Install it with: "{sys.executable}" -m pip install ddddocr',
                        file=sys.stderr,
                        flush=True,
                    )
                    break
                if attempt < LOGIN_ROUND_RETRIES:
                    time.sleep(LOGIN_RETRY_INTERVAL_SECONDS)


def main() -> int:
    parser = argparse.ArgumentParser(description='ITACHN backend payment monitor')
    parser.add_argument(
        'command',
        nargs='?',
        choices=('daemon', 'run-once'),
        default='daemon',
        help='daemon is the default; run-once executes one login/query round now',
    )
    args = parser.parse_args()
    try:
        if args.command == 'run-once':
            run_round()
        else:
            daemon()
    except KeyboardInterrupt:
        print('Monitor stopped.')
    except Exception as exc:
        print(f'Execution failed: {exc}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())