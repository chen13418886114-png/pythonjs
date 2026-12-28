from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path
from urllib.parse import parse_qs, quote, urlparse

from appointment_api import BLSAppointmentClient, PaymentQR
from appointment_files import appointment_letter_filename
from login_api import login_session
from server_bridge import SERVER_COUNTRY, ServerBridge


# Edit these values, then run this file manually.
BLS_EMAIL = 'chen13418887007@163.com'
BLS_PASSWORD = 'Visa1288@'
BLS_PROXY_API = (
    'https://sch.shanchendaili.com/api.html?'
    'action=get_ip&key=HUc35608613418886114YgEf&time=30&count=1&'
    'type=text&textSep=1&only=1'
)

# Fill one recovery source. Priority: appointment number, state file, pay URL.
APPOINTMENT_NO = ''
PAYMENT_STATE_PATH = ''
PAY_URL = ''

# Optional server and notification information.
SERVER_RECORD_ID = ''
CREATE_BY = ''
APPLICANT_NAME = ''
CENTER = ''
APPOINTMENT_DATE = ''
APPOINTMENT_TIME = ''
AUTO_LOAD_SERVER_RECORD = True

OUTPUT_DIR = Path(__file__).resolve().parent / 'results' / 'letter_recovery'
RESULTS_ROOT = Path(__file__).resolve().parent / 'results'
CAPTCHA_MAX_ATTEMPTS = 5
SERVER = ServerBridge()


def payment_qr_from_url(pay_url: str) -> PaymentQR:
    parsed = urlparse(pay_url)
    id_data = str((parse_qs(parsed.query).get('idData') or [''])[0]).strip()
    if not id_data:
        raise ValueError('PAY_URL does not contain idData')
    base_url = f'{parsed.scheme}://{parsed.netloc}'
    encoded = quote(id_data, safe='')
    return PaymentQR(
        qr_bytes=b'',
        image_type='png',
        amount='',
        order_no='',
        id_data=id_data,
        qr_url=pay_url,
        status_url=f'{base_url}/CHN/payment/CheckPaymentStatus?idData={encoded}',
        response_url=f'{base_url}/CHN/payment/paymentresponse?idData={encoded}',
    )


def payment_qr_from_state(path: str | Path) -> PaymentQR:
    state = json.loads(Path(path).read_text(encoding='utf-8'))
    return PaymentQR(
        qr_bytes=b'',
        image_type=str(state.get('image_type') or 'png'),
        amount=str(state.get('amount') or ''),
        order_no=str(state.get('order_no') or ''),
        id_data=str(state['id_data']),
        qr_url=str(state['qr_url']),
        status_url=str(state['status_url']),
        response_url=str(state['response_url']),
    )


def find_local_payment(email: str) -> tuple[Path | None, dict]:
    candidates: list[tuple[float, Path, dict]] = []
    for result_path in RESULTS_ROOT.glob('*/booking_result_*.json'):
        try:
            result = json.loads(result_path.read_text(encoding='utf-8'))
        except (OSError, ValueError):
            continue
        if str(result.get('email') or '').strip().casefold() != email.casefold():
            continue
        state_path = Path(str(result.get('payment_state_path') or ''))
        if not state_path.is_file():
            continue
        candidates.append((result_path.stat().st_mtime, state_path, result))
    if not candidates:
        return None, {}
    _, state_path, result = max(candidates, key=lambda item: item[0])
    return state_path, result


def required(value: str, name: str) -> str:
    result = str(value or '').strip()
    if not result:
        raise ValueError(f'Set {name} at the top of appointment_letter_recovery.py')
    return result


def recover_appointment_letter() -> Path:
    email = required(BLS_EMAIL, 'BLS_EMAIL')
    password = required(BLS_PASSWORD, 'BLS_PASSWORD')
    server_record: dict = {}
    local_state_path, local_result = find_local_payment(email)
    if local_state_path:
        print(f'[RECOVERY] Found local payment state: {local_state_path}')
    if AUTO_LOAD_SERVER_RECORD:
        matching_records = [
            record
            for record in SERVER.fetch_records(SERVER_COUNTRY)
            if str(record.get('bookEmail') or record.get('email') or '')
            .strip()
            .casefold()
            == email.casefold()
        ]
        if matching_records:
            server_record = matching_records[0]
            print(
                f'[RECOVERY] Loaded server record: '
                f'{server_record.get("id", "")}'
            )

    proxy_api = str(BLS_PROXY_API or '').strip() or None
    print(f'[RECOVERY] Logging in: {email}')
    login_client = login_session(
        email,
        password,
        timeout=90,
        proxy_api_url=proxy_api,
        attempts=CAPTCHA_MAX_ATTEMPTS,
        log_prefix='[LETTER_RECOVERY] ',
    )
    client = BLSAppointmentClient(login_client)

    appointment_no = str(
        APPOINTMENT_NO
        or server_record.get('fra1')
        or server_record.get('urn1')
        or ''
    ).strip()
    if not appointment_no:
        state_path = str(PAYMENT_STATE_PATH or local_state_path or '').strip()
        if state_path:
            state_file = Path(state_path)
            if not state_file.is_file():
                raise FileNotFoundError(f'payment state was not found: {state_file}')
            print(f'[RECOVERY] Loading payment state: {state_file}')
            qr = payment_qr_from_state(state_file)
        else:
            pay_url = required(
                str(PAY_URL or server_record.get('payUrl') or ''),
                'PAY_URL',
            )
            print('[RECOVERY] Restoring payment information from PAY_URL')
            qr = payment_qr_from_url(pay_url)
        print('[RECOVERY] Querying appointment number')
        appointment_no = client.get_appointment_number(qr)

    applicant_name = str(
        APPLICANT_NAME
        or server_record.get('application1')
        or '(unknown)'
    )
    center = str(
        CENTER
        or server_record.get('center')
        or local_result.get('center')
        or ''
    )
    visa_type = str(
        server_record.get('type') or local_result.get('visa_type') or ''
    )
    appointment_date = str(
        APPOINTMENT_DATE
        or server_record.get('officeTime')
        or server_record.get('appointmentDate')
        or local_result.get('appointment_date')
        or ''
    )
    appointment_time = str(
        APPOINTMENT_TIME
        or server_record.get('chooseDetailTimes')
        or server_record.get('appointmentTime')
        or local_result.get('appointment_time')
        or ''
    )
    output_dir = Path(OUTPUT_DIR)
    output_dir.mkdir(parents=True, exist_ok=True)
    pdf_path = output_dir / appointment_letter_filename(
        applicant_name=applicant_name,
        center=center,
        visa_type=visa_type,
        appointment_date=appointment_date,
        appointment_time=appointment_time,
    )
    print(f'[RECOVERY] Downloading appointment letter: {appointment_no}')
    client.download_appointment_pdf(appointment_no, email, pdf_path)
    pdf_url = SERVER.upload_file(pdf_path)

    inferred_record_id = ''
    task_id = str(local_result.get('task_id') or '')
    if task_id.startswith('server_'):
        inferred_record_id = task_id.removeprefix('server_')
    record_id = str(
        SERVER_RECORD_ID
        or server_record.get('id')
        or inferred_record_id
        or ''
    ).strip()
    if record_id:
        SERVER.update_record(
            record_id,
            urn1=appointment_no,
            fra1=appointment_no,
            download=pdf_url,
            bookStatueOpear=3,
            visaTextStatus='Appointment letter recovered',
        )
        print(f'[RECOVERY] Server record updated: {record_id}')

    create_by = str(CREATE_BY or server_record.get('createBy') or '').strip()
    if create_by:
        SERVER.send_wecom_text(
            create_by,
            f'Appointment letter recovered\nAccount: {email}\n'
            f'Applicant: {applicant_name}\n'
            f'Center: {center}\nDate: {appointment_date}\n'
            f'Time: {appointment_time}\nAppointment No: {appointment_no}\n'
            f'PDF: {pdf_url}',
        )
        print(f'[RECOVERY] WeCom notification sent: {create_by}')

    result_path = output_dir / 'last_recovery.json'
    result_path.write_text(
        json.dumps(
            {
                'recovered_at': datetime.now().isoformat(timespec='seconds'),
                'email': email,
                'appointment_no': appointment_no,
                'pdf_path': str(pdf_path),
                'pdf_url': pdf_url,
                'server_record_id': record_id,
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding='utf-8',
    )
    print(f'[RECOVERY] Completed: {pdf_path}')
    return pdf_path


if __name__ == '__main__':
    recover_appointment_letter()
