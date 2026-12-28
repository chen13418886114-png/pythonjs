from __future__ import annotations

import json
import random
import re
import threading
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

import requests

from appointment_api import (
    BLSAppointmentClient,
    NoAppointmentSlotsError,
    PendingAppointmentError,
)
from appointment_files import appointment_letter_filename
from bls_spain_login import BLSLoginClient
from login_api import login_session
from otp_email import get_otp
from server_bridge import SERVER_COUNTRY, ServerBridge


# Shared settings. A task can override proxy_api or output_dir.
DEFAULT_PROXY_API = (
    'https://sch.shanchendaili.com/api.html?'
    'action=get_ip&key=HUc35608613418886114YgEf&time=30&count=1&'
    'type=text&textSep=1&only=1'
)
DEFAULT_OUTPUT_DIR = Path(__file__).resolve().parent / 'results'
# Delay after one account finishes and before the next account starts.
ACCOUNT_INTERVAL_SECONDS = 30
# Reuse one account's authenticated session until this age is reached.
LOGIN_SESSION_TTL_SECONDS = 10 * 60
# Keep the account on the same proxy until this age is reached.
PROXY_TTL_SECONDS = 10 * 60
# Maximum retries for login and appointment image captchas.
CAPTCHA_MAX_ATTEMPTS = 5
# Maximum number of different matching slots submitted for one booking task.
SLOT_SUBMISSION_MAX_ATTEMPTS = 5
USE_SERVER_TASKS = True
DEFAULT_BLS_LOGIN_PASSWORD = 'Visa1288@'
# Query the appointment number and letter two and five minutes after QR creation.
APPOINTMENT_FOLLOW_UP_SECONDS = (2 * 60, 5 * 60)
# Prevent one account from being scheduled again for three minutes.
FAST_TASK_PAUSE_SECONDS = 3 * 60

# Process-local account runtimes. Sessions and proxies are never shared by accounts.
_ACCOUNT_RUNTIMES: dict[str, dict[str, Any]] = {}
_FOLLOW_UP_THREADS: list[threading.Thread] = []
_FAST_BOOKING_THREADS: list[threading.Thread] = []
_PAUSED_TASKS: dict[str, float] = {}
_ACTIVE_TASKS: set[str] = set()
_FAST_TASKS_LOCK = threading.Lock()
SERVER = ServerBridge()

# Each task owns its credentials, booking selections, proxy and runtime session.
BOOKING_TASKS: list[dict[str, Any]] = [
    {
        'task_id': 'tmrntivxym',
        'email': 'tmrntivxym@rambler.ru',
        'login_password': 'Visa1288@',
        'mail_password': '7678887yXfrNA',
        'photo_path': r'C:\Users\27137\Desktop\2.png',
        'proxy_api': DEFAULT_PROXY_API,
        'center': 'SHENZHEN',
        'visa_type': 'Business/Professional Training',
        'category': 'PRIME_TIME',
        'appointment_date': '2026-12-17',
        'appointment_time': '08:00-08:10',
    },
    {
        'task_id': 'twaqkhudmp',
        'email': 'twaqkhudmp@rambler.ru',
        'login_password': 'Visa1288@',
        'mail_password': '74584161jqpVV',
        'photo_path': r'C:\Users\27137\Desktop\2.png',
        'proxy_api': DEFAULT_PROXY_API,
        'center': 'SHENZHEN',
        'visa_type': 'Business/Professional Training',
        'category': 'PRIME_TIME',
        'appointment_date': '2026-12-17',
        'appointment_time': '08:00-08:10',
    },
]

SERVER_VISA_TYPES = {
    'business': 'Business/Professional Training',
    'business/professional training': 'Business/Professional Training',
    'tourism': 'Tourism',
    'visiting family or friends': 'Visiting family or friends',
    'cultural reasons': 'Cultural reasons',
    'study': 'Study',
    'transit(for seamen)': 'Transit(for seamen)',
}

VALID_CENTERS = (
    'WUHAN', 'SHENZHEN', 'SHANGHAI', 'HANGZHOU', 'BEIJING',
    'GUANGZHOU', 'KUNMING', 'JINAN', 'CHONGQING', 'FUZHOU',
    'XIAN', 'SHENYANG', 'CHENGDU', 'CHANGSHA', 'NANJING',
)
VALID_VISA_TYPES_DICT = {
    "旅游": "Tourism",
    "商务": "Business/Professional Training",
    "探亲": "Visiting family or friends",
    "文化": "Cultural reasons",
    "学习": "Study",
    "转机": "Transit(for seamen)"
}
VALID_VISA_TYPES = (
    'Business/Professional Training',
    'Tourism',
    'Visiting family or friends',
    'Cultural reasons',
    'Study',
    'Transit(for seamen)',
)

VALID_APPOINTMENT_CATEGORIES = (
    'CATEGORY_NORMAL',
    'PRIME_TIME',
    'CATEGORY_PREMIUM',
)


def validated_value(value: str, choices: tuple[str, ...], label: str) -> str:
    selected = value.strip()
    canonical_values = {choice.casefold(): choice for choice in choices}
    canonical = canonical_values.get(selected.casefold())
    if canonical is not None:
        return canonical
    available = ', '.join(choices)
    raise ValueError(f'unknown {label} {selected!r}; available values: {available}')


def normalized_time(value: str) -> str:
    return re.sub(r'\s+', '', value)


def date_value(item: dict) -> str:
    raw_value = str(
        item.get('DateText')
        or item.get('Date')
        or item.get('AppointmentDate')
        or ''
    )
    match = re.search(r'\d{4}-\d{2}-\d{2}', raw_value)
    return match.group(0) if match else ''


def required_task_value(task: dict[str, Any], name: str) -> str:
    value = str(task.get(name, '')).strip()
    if not value:
        task_id = task.get('task_id', '(unknown)')
        raise ValueError(f'task {task_id!r} is missing {name}')
    return value


def log_step(task_id: str, step: str, message: str) -> None:
    timestamp = datetime.now().strftime('%H:%M:%S')
    print(f'[{timestamp}] [{task_id}] [{step}] {message}')


def task_account_key(task: dict[str, Any]) -> str:
    return str(task.get('email') or task.get('task_id') or '').strip().casefold()


def cleanup_paused_tasks(now: float | None = None) -> None:
    current = time.monotonic() if now is None else now
    expired = [
        key for key, expires_at in _PAUSED_TASKS.items()
        if expires_at <= current
    ]
    for key in expired:
        del _PAUSED_TASKS[key]


def reserve_task(task: dict[str, Any]) -> bool:
    key = task_account_key(task)
    if not key:
        return False
    now = time.monotonic()
    with _FAST_TASKS_LOCK:
        cleanup_paused_tasks(now)
        if key in _ACTIVE_TASKS or key in _PAUSED_TASKS:
            return False
        _ACTIVE_TASKS.add(key)
        _PAUSED_TASKS[key] = now + FAST_TASK_PAUSE_SECONDS
        return True


def release_active_task(task: dict[str, Any]) -> None:
    key = task_account_key(task)
    with _FAST_TASKS_LOCK:
        _ACTIVE_TASKS.discard(key)


def task_is_paused(task: dict[str, Any]) -> tuple[bool, int]:
    key = task_account_key(task)
    now = time.monotonic()
    with _FAST_TASKS_LOCK:
        cleanup_paused_tasks(now)
        expires_at = _PAUSED_TASKS.get(key, 0.0)
        paused = key in _ACTIVE_TASKS or expires_at > now
        remaining = max(0, int(expires_at - now + 0.999))
    return paused, remaining


def send_availability_notice(
    task: dict[str, Any],
    *,
    title: str,
    values: list[str],
    selected_date: str = '',
) -> None:
    task_id = str(task.get('task_id') or '(unknown)')
    create_by = str(task.get('create_by') or '').strip()
    if not create_by:
        log_step(task_id, 'WECOM', f'Skipping {title}: createBy is empty')
        return
    lines = [
        f'Account: {task.get("email", "")}',
        f'Center: {task.get("location") or task.get("center", "")}',
        f'Visa: {task.get("visa_sub_type") or task.get("visa_type", "")}',
        f'Category: {task.get("category", "")}',
    ]
    if selected_date:
        lines.append(f'Date: {selected_date}')
    lines.append('Available:')
    lines.extend(values or ['(none)'])
    try:
        SERVER.send_wecom_text(create_by, f'{title}\n' + '\n'.join(lines))
        log_step(
            task_id,
            'WECOM',
            f'Sent {title} to {create_by}; count={len(values)}',
        )
    except Exception as exc:
        log_step(task_id, 'WECOM', f'Could not send {title}: {exc}')


def send_query_notice(task: dict[str, Any], message: str) -> None:
    task_id = str(task.get('task_id') or '(unknown)')
    create_by = str(task.get('create_by') or '').strip()
    if not create_by:
        log_step(task_id, 'WECOM', 'Skipping query notice: createBy is empty')
        return
    content = (
        f'BLS Spain booking query\n'
        f'Account: {task.get("email", "")}\n'
        f'Center: {task.get("location") or task.get("center", "")}\n'
        f'Visa: {task.get("visa_sub_type") or task.get("visa_type", "")}\n'
        f'Category: {task.get("category", "")}\n'
        f'{message}'
    )
    try:
        SERVER.send_wecom_text(create_by, content)
        log_step(task_id, 'WECOM', f'Sent query notice to {create_by}: {message}')
    except Exception as exc:
        log_step(task_id, 'WECOM', f'Could not send query notice: {exc}')


def first_value(data: dict[str, Any], *names: str, default: str = '') -> str:
    for name in names:
        value = data.get(name)
        if value is not None and str(value).strip():
            return str(value).strip()
    return default


def server_center(record: dict[str, Any]) -> str:
    value = first_value(record, 'blsCenter', 'location', 'center')
    if '_' in value:
        value = value.rsplit('_', 1)[-1]
    return value.upper()


def server_visa_type(record: dict[str, Any]) -> str:
    value = first_value(
        record, 'visaType', 'visaSubType', 'type',
        default='Business/Professional Training',
    )
    mapped = SERVER_VISA_TYPES.get(value.casefold())
    if mapped:
        return mapped
    if value in VALID_VISA_TYPES:
        return value
    return 'Tourism'


def date_part(value: str) -> str:
    match = re.search(r'\d{4}-\d{2}-\d{2}', value)
    if not match:
        return ''
    return match.group(0)


def booking_date_time_arrays(record: dict[str, Any]) -> tuple[list[str], list[str]]:
    start_text = first_value(record, 'bookDatetimeStart')
    end_text = first_value(record, 'bookDatetimeEnd')
    if not start_text or not end_text:
        return [], []
    try:
        start = datetime.strptime(start_text, '%Y-%m-%d %H:%M:%S')
        end = datetime.strptime(end_text, '%Y-%m-%d %H:%M:%S')
    except ValueError as exc:
        raise ValueError(
            'bookDatetimeStart and bookDatetimeEnd must use '
            'YYYY-MM-DD HH:MM:SS format'
        ) from exc
    if end < start:
        raise ValueError('bookDatetimeEnd must not be earlier than bookDatetimeStart')

    dates: list[str] = []
    current_date = start.date()
    while current_date <= end.date():
        dates.append(current_date.isoformat())
        current_date += timedelta(days=1)

    slot_start = start.replace(second=0, microsecond=0)
    if start.second or start.minute % 10:
        minutes_to_next_slot = (10 - start.minute % 10) % 10
        if minutes_to_next_slot == 0:
            minutes_to_next_slot = 10
        slot_start += timedelta(minutes=minutes_to_next_slot)
        slot_start = slot_start.replace(second=0, microsecond=0)
    base = datetime(2000, 1, 1)
    current_slot = datetime.combine(base.date(), slot_start.time())
    slot_end = datetime.combine(base.date(), end.time())
    times: list[str] = []
    while current_slot + timedelta(minutes=10) <= slot_end:
        next_slot = current_slot + timedelta(minutes=10)
        times.append(
            f'{current_slot.strftime("%H:%M")}-{next_slot.strftime("%H:%M")}'
        )
        current_slot = next_slot
    return dates, times


def load_server_tasks() -> list[dict[str, Any]]:
    records = SERVER.fetch_records(SERVER_COUNTRY)
    existing_tasks = {
        str(task.get('task_id')): task
        for task in BOOKING_TASKS
        if task.get('task_id')
    }
    tasks: list[dict[str, Any]] = []
    for record in records:
        bookStatueOpear = record['bookStatueOpear']
        bookStatue = record['bookStatue']
        v_type = record['type']
        if bookStatueOpear != 9:
            continue

        # 如果有暂停执行状态的就跳过
        if bookStatue ==  9:
            continue
        record_id = record.get('id')
        task_id = f'server_{record_id}'
        try:
            account_name = first_value(record, 'bookEmail', 'email') or None
            account = SERVER.fetch_account(account_name)
            email = first_value(account, 'account', 'email', default=account_name or '')
            mail_password = first_value(
                account, 'password', 'mailPassword', 'emailPassword'
            )
            output_dir = DEFAULT_OUTPUT_DIR / task_id
            photo_url = first_value(record, 'pickUrl1', 'photoUrl', 'photo')
            if not photo_url:
                raise ValueError('server record has no photo URL')
            photo_path = SERVER.download_photo(photo_url, output_dir / 'applicant.jpg')
            appointment_dates, appointment_times = booking_date_time_arrays(record)
            travel_start_date = date_part(first_value(record, 'startTime'))
            travel_end_date = date_part(first_value(record, 'endTime'))
            if not travel_start_date or not travel_end_date:
                raise ValueError(
                    'server record startTime and endTime must contain '
                    'dates in YYYY-MM-DD format'
                )
            if travel_start_date >= travel_end_date:
                raise ValueError(
                    'server record startTime must be earlier than endTime; '
                    f'got startTime={travel_start_date}, '
                    f'endTime={travel_end_date}'
                )
            task = {
                'task_id': task_id,
                'server_record_id': record_id,
                'server_record': record,
                'email': email,
                'login_password': DEFAULT_BLS_LOGIN_PASSWORD,
                'mail_password': mail_password,
                'photo_path': photo_path,
                'proxy_api': DEFAULT_PROXY_API,
                'center': server_center(record),
                'visa_type': VALID_VISA_TYPES_DICT[v_type],
                'category': first_value(
                    record,
                    'appointmentCategory',
                    'category',
                    default=(
                        'PRIME_TIME'
                        if int(record.get('isAcceptVip') or 0) == 1
                        else 'CATEGORY_NORMAL'
                    ),
                ),
                'appointment_dates': appointment_dates,
                'appointment_times': appointment_times,
                'travel_date': travel_start_date,
                'departure_date': travel_start_date,
                'arrival_date': travel_end_date,
                'create_by': first_value(record, 'createBy'),
                'application_name': first_value(
                    record, 'application1', 'applicationName1'
                ),
                'record_center': first_value(record, 'center'),
                'record_type': first_value(record, 'type'),
                'record_application1': first_value(record, 'application1'),
            }
            existing_task = existing_tasks.get(task_id)
            if existing_task is not None:
                existing_task.update(task)
                task = existing_task
            tasks.append(task)
            log_step(task_id, 'SERVER', f'Loaded server record for {email}')
        except Exception as exc:
            log_step(task_id, 'SERVER', f'Could not build task: {exc}')

    BOOKING_TASKS.clear()
    BOOKING_TASKS.extend(tasks)
    return BOOKING_TASKS


def positive_seconds(task: dict[str, Any], name: str, default: int) -> int:
    raw_value = task.get(name, default)
    try:
        value = int(raw_value)
    except (TypeError, ValueError) as exc:
        raise ValueError(f'{name} must be an integer number of seconds') from exc
    if value <= 0:
        raise ValueError(f'{name} must be greater than zero')
    return value


def get_login_client(
    task: dict[str, Any],
    *,
    task_id: str,
    email: str,
    login_password: str,
    proxy_api: str | None,
) -> BLSLoginClient:
    login_ttl = positive_seconds(
        task, 'login_session_ttl_seconds', LOGIN_SESSION_TTL_SECONDS
    )
    proxy_ttl = positive_seconds(task, 'proxy_ttl_seconds', PROXY_TTL_SECONDS)
    fingerprint = (email, login_password, proxy_api)
    now = time.monotonic()
    runtime = _ACCOUNT_RUNTIMES.get(task_id)

    if runtime is not None and runtime.get('fingerprint') == fingerprint:
        login_age = now - float(runtime['login_created_at'])
        proxy_age = now - float(runtime['proxy_created_at'])
        if login_age < login_ttl and proxy_age < proxy_ttl:
            cached_client = runtime['client']
            log_step(
                task_id,
                'LOGIN',
                f'Reusing session: login age={login_age:.0f}s, '
                f'proxy age={proxy_age:.0f}s, proxy={cached_client.proxy_url}'
            )
            return cached_client
        log_step(
            task_id,
            'LOGIN',
            f'Refreshing session: login age={login_age:.0f}s/'
            f'{login_ttl}s, proxy age={proxy_age:.0f}s/{proxy_ttl}s'
        )
        runtime['client'].session.close()
    elif runtime is not None:
        runtime['client'].session.close()
        log_step(task_id, 'LOGIN', 'Account configuration changed; refreshing session')

    log_step(task_id, 'LOGIN', 'Getting proxy and logging in')
    client = login_session(
        email,
        login_password,
        timeout=90,
        proxy_api_url=proxy_api,
        attempts=CAPTCHA_MAX_ATTEMPTS,
        log_prefix=f'[{task_id}] ',
    )
    created_at = time.monotonic()
    _ACCOUNT_RUNTIMES[task_id] = {
        'client': client,
        'fingerprint': fingerprint,
        'login_created_at': created_at,
        'proxy_created_at': created_at,
    }
    log_step(task_id, 'LOGIN', f'Login successful; proxy={client.proxy_url}')
    return client


def appointment_follow_up(
    task: dict[str, Any],
    client: BLSAppointmentClient,
    qr: Any,
    task_output: Path,
) -> None:
    task_id = str(task['task_id'])
    record_id = task.get('server_record_id')
    email = str(task['email'])
    create_by = str(task.get('create_by') or '')
    applicant_name = str(task.get('application_name') or '').strip() or '(unknown)'
    center = str(task.get('center') or task.get('location') or '').strip()
    selected_date = str(
        task.get('selected_date') or task.get('appointment_date') or ''
    ).strip()
    selected_time = str(
        task.get('selected_time') or task.get('appointment_time') or ''
    ).strip()
    previous_delay = 0
    last_error = ''

    follow_up_seconds = APPOINTMENT_FOLLOW_UP_SECONDS
    if float(str(qr.amount or '0')) == 0:
        follow_up_seconds = (0, *APPOINTMENT_FOLLOW_UP_SECONDS)

    for due_seconds in follow_up_seconds:
        wait_seconds = max(0, due_seconds - previous_delay)
        previous_delay = due_seconds
        log_step(
            task_id,
            'FOLLOW_UP',
            f'Waiting {wait_seconds}s before appointment number lookup '
            f'at T+{due_seconds}s',
        )
        time.sleep(wait_seconds)
        try:
            record = task.get('server_record') or {}
            pdf_center = str(
                record.get('center')
                or task.get('record_center')
                or center
            ).strip()
            pdf_applicant = str(
                record.get('application1')
                or task.get('record_application1')
                or applicant_name
            ).strip()
            pdf_type = str(
                record.get('type')
                or task.get('record_type')
                or task.get('visa_type')
                or ''
            ).strip()
            pdf_path = task_output / appointment_letter_filename(
                center=pdf_center,
                visa_type=pdf_type,
                applicant_name=pdf_applicant,
                appointment_date=selected_date,
                appointment_time=selected_time,
            )
            if float(str(qr.amount or '0')) == 0 and qr.appointment_id:
                appointment_no = ''
                log_step(
                    task_id,
                    'FOLLOW_UP',
                    'Free appointment; downloading letter by appointment ID',
                )
                client.download_appointment_pdf_by_id(qr.appointment_id, pdf_path)
            else:
                log_step(task_id, 'FOLLOW_UP', 'Looking up appointment number')
                appointment_no = client.get_appointment_number(qr)
                log_step(
                    task_id,
                    'FOLLOW_UP',
                    f'Appointment number={appointment_no}; downloading letter',
                )
                client.download_appointment_pdf(appointment_no, email, pdf_path)
            pdf_url = SERVER.upload_file(pdf_path)
            if record_id is not None:
                update_fields = {
                    'download': pdf_url,
                    'bookStatueOpear': 3,
                    'visaTextStatus': 'Appointment letter downloaded',
                }
                if appointment_no:
                    update_fields.update(urn1=appointment_no, fra1=appointment_no)
                SERVER.update_record(record_id, **update_fields)
            if create_by:
                SERVER.send_wecom_text(
                    create_by,
                    f'Appointment completed\nAccount: {email}\n'
                    f'Applicant: {applicant_name}\n'
                    f'Center: {center}\n'
                    f'Date: {selected_date}\n'
                    f'Time: {selected_time}\n'
                    f'Appointment No: {appointment_no}\n'
                    f'PDF: {pdf_url}',
                )
            log_step(
                task_id,
                'FOLLOW_UP',
                f'Appointment letter saved and uploaded: {pdf_url}',
            )
            return
        except Exception as exc:
            last_error = str(exc)
            log_step(
                task_id,
                'FOLLOW_UP',
                f'Appointment number not ready at T+{due_seconds}s: {exc}',
            )

    if record_id is not None:
        try:
            SERVER.update_record(
                record_id,
                visaTextStatus=(
                    'Payment QR created, but appointment number was not ready '
                    f'after follow-up: {last_error}'
                ),
            )
        except Exception as exc:
            log_step(task_id, 'FOLLOW_UP', f'Could not update follow-up error: {exc}')


def handle_booking_success(
    task: dict[str, Any],
    client: BLSAppointmentClient,
    qr: Any,
    qr_path: Path,
    task_output: Path,
    selected_date: str,
    selected_time: str,
) -> None:
    task_id = str(task['task_id'])
    record_id = task.get('server_record_id')
    create_by = str(task.get('create_by') or '')
    no_payment_required = float(str(qr.amount or '0')) == 0
    if record_id is not None:
        try:
            qr_server_url = '' if no_payment_required else SERVER.upload_file(qr_path)
            SERVER.update_record(
                record_id,
                bookStatueOpear=3,
                bookEmail=task.get('email'),
                officeTime=selected_date,
                chooseDetailTimes=selected_time,
                download=qr_server_url or None,
                payUrl=qr.qr_url,
                visaTextStatus=(
                    'No payment required; downloading appointment letter'
                    if no_payment_required
                    else 'Payment QR created'
                ),
            )
            log_step(
                task_id,
                'SERVER',
                'No-payment appointment saved'
                if no_payment_required
                else f'QR result updated: {qr_server_url}',
            )
        except Exception as exc:
            log_step(task_id, 'SERVER', f'QR server update failed: {exc}')
        if create_by:
            try:
                email = str(task.get('email') or '')
                applicant_name = str(
                    task.get('application_name') or ''
                ).strip() or '(unknown)'
                center = str(
                    task.get('center') or task.get('location') or ''
                ).strip()
                if not no_payment_required:
                    SERVER.send_wecom_image(create_by, qr_path)
                SERVER.send_wecom_text(
                    create_by,
                    (
                        'No payment required; downloading appointment letter\n'
                        if no_payment_required
                        else 'Payment QR created\n'
                    )
                    + f'Account: {email}\n'
                    f'Applicant: {applicant_name}\n'
                    f'Center: {center}\n'
                    f'Date: {selected_date}\nTime: {selected_time}',
                )
                log_step(task_id, 'WECOM', f'QR notification sent to {create_by}')
            except Exception as exc:
                log_step(task_id, 'WECOM', f'QR notification failed: {exc}')

    thread = threading.Thread(
        target=appointment_follow_up,
        args=(task, client, qr, task_output),
        name=f'appointment-follow-up-{task_id}',
        daemon=False,
    )
    _FOLLOW_UP_THREADS.append(thread)
    thread.start()
    log_step(task_id, 'FOLLOW_UP', 'Background appointment-letter worker started')


def fast_task_matches(
    source_task: dict[str, Any],
    candidate: dict[str, Any],
    available_date: str,
) -> bool:
    if candidate is source_task:
        return False
    source_center = str(source_task.get('center') or '').strip().upper()
    candidate_center = str(candidate.get('center') or '').strip().upper()
    source_visa = str(source_task.get('visa_type') or '').strip().casefold()
    candidate_visa = str(candidate.get('visa_type') or '').strip().casefold()
    source_category = str(source_task.get('category') or '').strip().upper()
    candidate_category = str(candidate.get('category') or '').strip().upper()
    candidate_dates = {
        str(value).strip()
        for value in candidate.get('appointment_dates') or []
        if str(value).strip()
    }
    return (
        source_center == candidate_center
        and source_visa == candidate_visa
        and source_category == candidate_category
        and available_date in candidate_dates
    )


def fast_booking_worker(task: dict[str, Any]) -> None:
    task_id = str(task.get('task_id') or '(unknown)')
    task['runtime_status'] = 'running_async'
    task['runtime_error'] = ''
    task['runtime_updated_at'] = datetime.now().isoformat(timespec='seconds')
    log_step(task_id, 'FAST', 'Asynchronous matching task started')
    try:
        qr_path = run_booking(task)
        report_execution_result(
            task,
            status='completed',
            result_path=str(qr_path),
        )
        task['runtime_status'] = 'completed'
        log_step(task_id, 'FAST', f'Asynchronous task completed: {qr_path}')
    except Exception as exc:
        if isinstance(exc, PendingAppointmentError):
            status = 'pending_appointment'
        elif isinstance(exc, NoAppointmentSlotsError):
            status = 'no_slots'
        else:
            status = 'rate_limited' if is_rate_limited(exc) else 'failed'
        report_execution_result(task, status=status, error=exc)
        task['runtime_status'] = status
        task['runtime_error'] = str(exc)
        log_step(task_id, 'FAST', f'Asynchronous task {status}: {exc}')
    finally:
        task['runtime_updated_at'] = datetime.now().isoformat(timespec='seconds')
        release_active_task(task)


def start_matching_fast_tasks(
    source_task: dict[str, Any], available_date: str
) -> int:
    started = 0
    for candidate in list(BOOKING_TASKS):
        if not fast_task_matches(source_task, candidate, available_date):
            continue
        task_id = str(candidate.get('task_id') or '(unknown)')
        if not reserve_task(candidate):
            paused, remaining = task_is_paused(candidate)
            if paused:
                log_step(
                    task_id,
                    'FAST',
                    f'Matching task skipped; account paused for {remaining}s',
                )
            continue
        thread = threading.Thread(
            target=fast_booking_worker,
            args=(candidate,),
            name=f'fast-booking-{task_id}',
            daemon=False,
        )
        _FAST_BOOKING_THREADS.append(thread)
        thread.start()
        started += 1
        log_step(
            task_id,
            'FAST',
            f'Matched {available_date}; async booking thread started',
        )
    return started


def run_booking(task: dict[str, Any]) -> Path:
    task_id = required_task_value(task, 'task_id')
    log_step(task_id, 'START', 'Starting booking task')
    email = required_task_value(task, 'email')
    login_password = required_task_value(task, 'login_password')
    mail_password = str(task.get('mail_password') or login_password).strip()
    photo_path = required_task_value(task, 'photo_path')
    proxy_api = str(task.get('proxy_api') or DEFAULT_PROXY_API).strip() or None
    center_text = required_task_value(task, 'center')
    visa_text = required_task_value(task, 'visa_type')
    category_text = required_task_value(task, 'category')
    requested_dates = [
        str(value).strip()
        for value in task.get('appointment_dates') or []
        if str(value).strip()
    ]
    requested_times = [
        normalized_time(str(value))
        for value in task.get('appointment_times') or []
        if str(value).strip()
    ]
    if not requested_dates:
        raise ValueError('appointment_dates generated array is required')
    if not requested_times:
        raise ValueError('appointment_times generated array is required')
    location = validated_value(center_text, VALID_CENTERS, 'center')
    visa_sub_type = validated_value(visa_text, VALID_VISA_TYPES, 'visa type')
    category = validated_value(
        category_text, VALID_APPOINTMENT_CATEGORIES, 'appointment category'
    )
    for index, value in enumerate(requested_dates):
        try:
            requested_dates[index] = datetime.strptime(
                value, '%Y-%m-%d'
            ).date().isoformat()
        except ValueError as exc:
            raise ValueError(
                f'appointment_dates contains invalid date {value!r}'
            ) from exc

    login_client = get_login_client(
        task,
        task_id=task_id,
        email=email,
        login_password=login_password,
        proxy_api=proxy_api,
    )
    client = BLSAppointmentClient(login_client)
    log_step(
        task_id,
        'VISA',
        f'Selecting center={location}, visa={visa_sub_type}, category={category}',
    )
    slot_url = client.start_appointment(
        location=location,
        visa_sub_type=visa_sub_type,
        category=category,
        captcha_attempts=CAPTCHA_MAX_ATTEMPTS,
        log_prefix=f'[{task_id}] ',
    )
    log_step(
        task_id,
        'VISA',
        'Visa selection accepted; continuing to slot selection',
    )
    log_step(task_id, 'DATES', 'Loading available appointment dates')
    send_query_notice(task, 'Querying available appointment dates')
    appointment_flow = client.appointment_flow(location)
    log_step(
        task_id,
        'ROUTE',
        f'Using {appointment_flow} appointment query flow for {location}',
    )
    state, dates = client.query_dates(slot_url, center=location)
    available_date_values = [
        value for value in (date_value(item) for item in dates) if value
    ]
    send_availability_notice(
        task,
        title='BLS Spain available dates',
        values=available_date_values,
    )
    if not dates:
        raise RuntimeError('no available appointment dates were returned')
    candidate_dates = [
        value for value in requested_dates if value in available_date_values
    ]
    if not candidate_dates:
        raise RuntimeError(
            f'none of appointment_dates are available; '
            f'requested: {", ".join(requested_dates)}; '
            f'available: {", ".join(available_date_values) or "(none)"}'
        )
    eligible_pairs: list[tuple[str, dict[str, Any]]] = []
    availability_by_date: dict[str, list[str]] = {}
    dates_to_query = list(candidate_dates)
    random.shuffle(dates_to_query)
    for candidate_date in dates_to_query:
        log_step(task_id, 'SLOTS', f'Loading time slots for {candidate_date}')
        send_query_notice(task, f'Querying time slots for {candidate_date}')
        candidate_slots = [
            slot for slot in client.query_slots(
                state, candidate_date, center=location
            )
            if int(slot.get('Count') or 0) > 0
        ]
        available_slot_names = [
            str(slot.get('Name') or '').strip()
            for slot in candidate_slots
            if str(slot.get('Name') or '').strip()
        ]
        availability_by_date[candidate_date] = available_slot_names
        send_availability_notice(
            task,
            title='BLS Spain available time slots',
            values=available_slot_names,
            selected_date=candidate_date,
        )
        # Keep the requested date restriction, then spread bookings across all
        # time slots that currently have capacity on the selected date.
        matching_slots = list(candidate_slots)
        if matching_slots:
            eligible_pairs.extend(
                (candidate_date, slot) for slot in matching_slots
            )
            fast_started = start_matching_fast_tasks(task, candidate_date)
            if fast_started:
                log_step(
                    task_id,
                    'FAST',
                    f'Started {fast_started} matching async task(s) for '
                    f'{candidate_date}',
                )
            log_step(
                task_id,
                'SLOTS',
                f'Found {len(matching_slots)} available time slot(s) on '
                f'{candidate_date}; stopping further date queries',
            )
            break

    if not eligible_pairs:
        details = '; '.join(
            f'{date}: {", ".join(values) or "(none)"}'
            for date, values in availability_by_date.items()
        )
        requested_text = ', '.join(requested_times)
        raise RuntimeError(
            f'no requested appointment time was available; '
            f'requested dates: {", ".join(candidate_dates)}; '
            f'requested times: {requested_text}; availability: {details}'
        )

    slot_candidates = list(eligible_pairs)
    random.shuffle(slot_candidates)
    slot_candidates = slot_candidates[:SLOT_SUBMISSION_MAX_ATTEMPTS]
    last_slot_error: RuntimeError | None = None
    applicant_state = None
    payment = None
    otp_since = datetime.now(timezone.utc)
    for attempt, (selected_date, chosen_slot) in enumerate(
        slot_candidates, start=1
    ):
        selected_time = str(chosen_slot.get('Name') or '')
        selected_slot_id = str(chosen_slot.get('Id') or '')
        task['selected_date'] = selected_date
        task['selected_time'] = selected_time
        task['selected_slot_id'] = selected_slot_id
        task['runtime_status'] = 'slot_selected'
        task['runtime_updated_at'] = datetime.now().isoformat(timespec='seconds')
        log_step(task_id, 'DATES', f'Selected date={selected_date}')
        log_step(
            task_id,
            'SLOTS',
            f'Attempt {attempt}/{len(slot_candidates)}: '
            f'time={selected_time}, slot_id={selected_slot_id}',
        )

        appointment_day = datetime.strptime(selected_date, '%Y-%m-%d').date()
        departure = appointment_day + timedelta(days=22)
        arrival = departure + timedelta(days=7)
        travel = str(task.get('travel_date') or departure.isoformat())
        departure_text = str(
            task.get('departure_date') or departure.isoformat()
        )
        arrival_text = str(task.get('arrival_date') or arrival.isoformat())
        try:
            departure_day = datetime.strptime(
                departure_text, '%Y-%m-%d'
            ).date()
            arrival_day = datetime.strptime(
                arrival_text, '%Y-%m-%d'
            ).date()
        except ValueError as exc:
            raise ValueError(
                'departure_date and arrival_date must use YYYY-MM-DD'
            ) from exc
        if departure_day >= arrival_day:
            raise ValueError(
                'departure_date must be earlier than arrival_date; '
                f'got departure={departure_text}, arrival={arrival_text}'
            )

        try:
            if appointment_flow == 'beijing':
                log_step(
                    task_id,
                    'SLOT',
                    'Submitting Beijing slot, applicant and travel information',
                )
                payment = client.select_beijing_slot(
                    state,
                    selected_date,
                    selected_slot_id,
                    arrival_date=arrival_text,
                    departure_date=departure_text,
                )
            else:
                otp_since = datetime.now(timezone.utc) - timedelta(seconds=2)
                log_step(task_id, 'SLOT', 'Submitting selected date and time')
                applicant_state = client.select_slot(
                    state, selected_date, selected_slot_id
                )
        except PendingAppointmentError:
            raise
        except RuntimeError as exc:
            error_text = str(exc).lower()
            if 'slot submission returned' not in error_text and (
                'slot submission rejected' not in error_text
            ):
                raise
            last_slot_error = exc
            log_step(
                task_id,
                'SLOT',
                f'Slot rejected; skipping {selected_date} {selected_time} '
                'and trying another matching slot',
            )
            continue
        break
    else:
        raise RuntimeError(
            f'all {len(slot_candidates)} matching appointment slots were '
            f'rejected; last error: {last_slot_error}'
        )

    if appointment_flow != 'beijing':
        if applicant_state is None:
            raise RuntimeError('slot submission did not return applicant state')
        log_step(task_id, 'OTP', 'Waiting for email verification code')
        code = get_otp(email, mail_password, timeout=240, since=otp_since)
        log_step(task_id, 'OTP', 'Email verification code received')
        if not applicant_state.applicants:
            raise RuntimeError('applicant page did not contain an applicant')
        applicant_id = applicant_state.applicants[0]['id']
        photo_id = applicant_state.photo_id
        if not photo_id:
            if not Path(photo_path).is_file():
                raise RuntimeError(f'applicant photo was not found: {photo_path}')
            log_step(task_id, 'PHOTO', f'Uploading applicant photo: {photo_path}')
            photo_id = client.upload_photo(applicant_state, photo_path)
            log_step(task_id, 'PHOTO', 'Applicant photo uploaded')
        log_step(task_id, 'SUBMIT', 'Submitting applicant and travel information')
        payment = client.submit_applicant(
            applicant_state, email_code=code, travel_date=travel,
            arrival_date=arrival_text, departure_date=departure_text,
            applicant_id=applicant_id, photo_id=photo_id,
        )
    log_step(task_id, 'PAYMENT', 'Creating payment QR code')
    qr = client.create_wechat_qr(payment)
    output_root = Path(task.get('output_dir') or DEFAULT_OUTPUT_DIR)
    task_output = output_root / task_id
    task_output.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    output = task_output / f'payment_qr_{stamp}.png'
    if qr.qr_bytes:
        qr.save(output)
    else:
        output = task_output / f'no_payment_{stamp}.json'
        output.write_text(
            json.dumps(
                {
                    'amount': qr.amount,
                    'appointment_id': qr.appointment_id,
                    'response_url': qr.response_url,
                },
                ensure_ascii=False,
                indent=2,
            ),
            encoding='utf-8',
        )
    state_output = task_output / f'payment_state_{stamp}.json'
    client.save_payment_state(qr, state_output, output)
    runtime_output = task_output / f'booking_result_{stamp}.json'
    runtime_output.write_text(
        json.dumps(
            {
                'task_id': task_id,
                'email': email,
                'center': location,
                'visa_type': visa_sub_type,
                'category': category,
                'appointment_date': selected_date,
                'appointment_time': str(chosen_slot.get('Name') or ''),
                'proxy': login_client.proxy_url,
                'order_no': qr.order_no,
                'amount': qr.amount,
                'qr_path': str(output),
                'payment_state_path': str(state_output),
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding='utf-8',
    )
    task.update(
        {
            'runtime_status': 'completed',
            'runtime_updated_at': datetime.now().isoformat(timespec='seconds'),
            'order_no': qr.order_no,
            'amount': qr.amount,
            'qr_path': str(output),
            'payment_state_path': str(state_output),
            'booking_result_path': str(runtime_output),
        }
    )
    handle_booking_success(
        task,
        client,
        qr,
        output,
        task_output,
        selected_date,
        selected_time,
    )
    log_step(task_id, 'DONE', f'Order={qr.order_no}, amount CNY={qr.amount}')
    log_step(task_id, 'DONE', f'QR saved: {output}')
    log_step(task_id, 'DONE', f'Payment state saved: {state_output}')
    log_step(task_id, 'DONE', f'Booking result saved: {runtime_output}')
    return output


def is_rate_limited(exc: BaseException) -> bool:
    if isinstance(exc, requests.HTTPError) and exc.response is not None:
        return exc.response.status_code == 429
    text = str(exc).casefold()
    return '429' in text or 'too many requests' in text


def run(task: dict[str, Any] | None = None) -> Path:
    return run_booking(task or BOOKING_TASKS[0])


def report_execution_result(
    task: dict[str, Any],
    *,
    status: str,
    result_path: str = '',
    error: BaseException | None = None,
) -> str:
    task_id = str(task.get('task_id') or '(unknown)')
    error_text = ''
    error_type = ''
    if error is not None:
        error_type = type(error).__name__
        error_text = str(error).strip() or repr(error)
    payload = {
        'executed_at': datetime.now(
            timezone(timedelta(hours=8))
        ).isoformat(timespec='seconds'),
        'task_id': task_id,
        'email': str(task.get('email') or ''),
        'status': status,
        'center': str(
            task.get('record_center') or task.get('center') or ''
        ),
        'type': str(task.get('record_type') or task.get('visa_type') or ''),
        'selected_date': str(task.get('selected_date') or ''),
        'selected_time': str(task.get('selected_time') or ''),
        'order_no': str(task.get('order_no') or ''),
        'result_path': result_path,
        'error_type': error_type,
        'error': error_text,
    }
    report = json.dumps(payload, ensure_ascii=False, separators=(',', ':'))
    record_id = task.get('server_record_id')
    if record_id is not None:
        try:
            SERVER.update_record(record_id, visaTextStatus=report[:3000])
            log_step(task_id, 'SERVER', f'Execution result reported: {status}')
        except Exception as update_exc:
            log_step(
                task_id,
                'SERVER',
                f'Could not report execution result: {update_exc}',
            )
    return report


def run_all(tasks: list[dict[str, Any]] | None = None) -> list[dict[str, Any]]:
    if tasks is not None:
        queue = tasks
    elif USE_SERVER_TASKS:
        log_step('SERVER', 'LOAD', 'Fetching booking records from server')
        queue = load_server_tasks()
    else:
        queue = BOOKING_TASKS

    if not queue:
        log_step('SERVER', 'LOAD', 'No booking records were returned')
    results: list[dict[str, Any]] = []
    for index, task in enumerate(queue, start=1):
        task_id = str(task.get('task_id') or f'task_{index}')
        if not reserve_task(task):
            paused, remaining = task_is_paused(task)
            log_step(
                task_id,
                'QUEUE',
                f'Skipping login; account is active or paused for {remaining}s',
            )
            results.append({
                'task_id': task_id,
                'status': 'paused',
                'remaining_seconds': remaining,
            })
            continue
        task['runtime_status'] = 'running'
        task['runtime_error'] = ''
        task['runtime_updated_at'] = datetime.now().isoformat(timespec='seconds')
        log_step(task_id, 'QUEUE', f'Running account {index}/{len(queue)}')
        record_id = task.get('server_record_id')
        try:
            qr_path = run_booking(task)
            report = report_execution_result(
                task,
                status='completed',
                result_path=str(qr_path),
            )
            results.append({
                'task_id': task_id,
                'status': 'completed',
                'qr_path': str(qr_path),
                'server_report': report,
            })
        except Exception as exc:
            if isinstance(exc, PendingAppointmentError):
                status = 'pending_appointment'
            elif isinstance(exc, NoAppointmentSlotsError):
                status = 'no_slots'
            else:
                status = 'rate_limited' if is_rate_limited(exc) else 'failed'
            report = report_execution_result(task, status=status, error=exc)
            results.append({
                'task_id': task_id,
                'status': status,
                'error': str(exc).strip() or repr(exc),
                'server_report': report,
            })
            task['runtime_status'] = status
            task['runtime_error'] = str(exc)
            task['runtime_updated_at'] = datetime.now().isoformat(timespec='seconds')
            if status == 'pending_appointment':
                log_step(
                    task_id,
                    'SLOT',
                    'Account has a pending/locked appointment or the slot was '
                    'taken. No payment QR was generated; moving to next account.',
                )
                log_step(task_id, 'DETAIL', str(exc))
            elif status == 'no_slots':
                log_step(
                    task_id,
                    'SLOT',
                    'Appointment captcha accepted, but no appointment slots '
                    'are currently available; moving to next account.',
                )
                log_step(task_id, 'DETAIL', str(exc))
            else:
                log_step(task_id, 'ERROR', f'{status}: {exc}')
            if status == 'rate_limited':
                print('Rate limit detected; stopping the queue.')
                release_active_task(task)
                break
        release_active_task(task)
        if index < len(queue) and ACCOUNT_INTERVAL_SECONDS > 0:
            print(
                f'Waiting {ACCOUNT_INTERVAL_SECONDS} seconds '
                'before the next account...'
            )
            time.sleep(ACCOUNT_INTERVAL_SECONDS)

    summary_path = DEFAULT_OUTPUT_DIR / 'last_run_summary.json'
    summary_path.parent.mkdir(parents=True, exist_ok=True)
    summary_path.write_text(
        json.dumps(results, ensure_ascii=False, indent=2), encoding='utf-8'
    )
    print('Run summary saved:', summary_path)
    return results


if __name__ == '__main__':
    while True:
        run_all()
        time.sleep(300)
