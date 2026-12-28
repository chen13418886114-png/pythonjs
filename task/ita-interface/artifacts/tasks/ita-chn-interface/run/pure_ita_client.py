from __future__ import annotations

import base64
import hashlib
import json
import mimetypes
import os
import re
import secrets
import sys
import time
from dataclasses import dataclass
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Callable, Iterable
from urllib.parse import urljoin

import requests
import zmail
from bs4 import BeautifulSoup
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad

BASE_URL = 'https://ita.mioot.com/forms/ITACHN'
LOGIN_PASSPHRASE = b'gVJHPpIzgNqjGjxV'


class ItaError(RuntimeError):
    pass


@dataclass(frozen=True)
class VisitorSession:
    session_id: str
    session_token: str


@dataclass(frozen=True)
class CustomerSession:
    request_id: str
    session_id: str
    session_token: str
    customer_name: str


@dataclass(frozen=True)
class CustomerProgress:
    request_id: str
    applicant_count: str
    payment_status: str
    payment_url: str | None
    submitted_on: str
    current_status: str
    vac: str
    payment_form_url: str | None = None
    payment_form_fields: dict[str, str] | None = None


CaptchaResolver = Callable[[bytes], str]


def _evp_bytes_to_key(password: bytes, salt: bytes, key_len: int, iv_len: int) -> tuple[bytes, bytes]:
    material = b''
    block = b''
    while len(material) < key_len + iv_len:
        block = hashlib.md5(block + password + salt).digest()
        material += block
    return material[:key_len], material[key_len:key_len + iv_len]


def cryptojs_encrypt_text(value: str, salt: bytes | None = None) -> dict[str, str]:
    salt = salt or secrets.token_bytes(8)
    key, iv = _evp_bytes_to_key(LOGIN_PASSPHRASE, salt, 32, 16)
    plaintext = json.dumps(value, ensure_ascii=False, separators=(',', ':')).encode()
    ciphertext = AES.new(key, AES.MODE_CBC, iv).encrypt(pad(plaintext, AES.block_size))
    return {'ct': base64.b64encode(ciphertext).decode(), 'iv': iv.hex(), 's': salt.hex()}


def encrypt_passport_number(value: str) -> str:
    key = b'8080808080808080'
    ciphertext = AES.new(key, AES.MODE_CBC, key).encrypt(pad(value.upper().encode(), AES.block_size))
    return base64.b64encode(ciphertext).decode()


def ddddocr_resolver(image: bytes) -> str:
    try:
        import ddddocr
    except ImportError as exc:
        raise ItaError(f'Install ddddocr first: "{sys.executable}" -m pip install ddddocr') from exc
    result = ddddocr.DdddOcr(show_ad=False).classification(image)
    value = re.sub(r'[^A-Za-z0-9]', '', result or '')
    if not value:
        raise ItaError('Captcha OCR returned an empty value')
    return value


class ItaClient:
    def __init__(self, base_url: str = BASE_URL, timeout: float = 30) -> None:
        self.base_url = base_url.rstrip('/')
        self.timeout = timeout
        self.http = requests.Session()
        self.http.headers.update({
            'Accept': 'application/json, text/plain, */*',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36',
            'Origin': 'https://ita.mioot.com',
            'Referer': f'{self.base_url}/',
        })

    def _url(self, path: str) -> str:
        return f'{self.base_url}/{path.lstrip(chr(47))}'

    def _json(self, method: str, path: str, **kwargs: Any) -> dict[str, Any]:
        response = self.http.request(method, self._url(path), timeout=self.timeout, **kwargs)
        response.raise_for_status()
        try:
            data = response.json()
        except ValueError as exc:
            raise ItaError(f'Non-JSON response from {path}: {response.text[:200]}') from exc
        if not isinstance(data, dict):
            raise ItaError(f'Unexpected response from {path}: {data!r}')
        return data

    def _api_post(self, path: str, payload: dict[str, Any]) -> dict[str, Any]:
        return self._json(
            'POST',
            path,
            data=json.dumps(payload, ensure_ascii=False, separators=(',', ':')),
            headers={'Content-Type': 'text/plain'},
        )

    @staticmethod
    def _success(data: dict[str, Any], action: str) -> dict[str, Any]:
        if str(data.get('status')) != '1':
            message = data.get('message') or data.get('msg') or data
            raise ItaError(f'{action} failed: {message}')
        return data

    def verify_email(self, email: str) -> dict[str, Any]:
        return self._success(self._api_post('api/emailVerify/', {'email_id': email}), 'email verification')

    def create_visitor_session(self) -> VisitorSession:
        data = self._success(self._api_post('api/vLogin/', {}), 'visitor login')
        return VisitorSession(str(data['session_id']), str(data['session_token']))

    def get_registration_captcha(self, visitor: VisitorSession) -> bytes:
        response = self.http.get(self._url('api/captcha/'), params={'session_id': visitor.session_id}, timeout=self.timeout)
        response.raise_for_status()
        return response.content

    def send_otp(self, email: str, visitor: VisitorSession, captcha: str) -> dict[str, Any]:
        payload = {
            'email_id': email,
            'session_id': visitor.session_id,
            'session_token': visitor.session_token,
            'captcha_id': captcha,
            'language_id': 1,
        }
        return self._success(self._api_post('api/sendOTP/', payload), 'send OTP')

    def send_otp_with_retry(self, email: str, visitor: VisitorSession, resolver: CaptchaResolver, attempts: int = 5) -> str:
        errors = []
        for _ in range(attempts):
            captcha = resolver(self.get_registration_captcha(visitor))
            try:
                self.send_otp(email, visitor, captcha)
                return captcha
            except ItaError as exc:
                errors.append(str(exc))
        raise ItaError('Captcha attempts exhausted: ' + ' | '.join(errors))

    def validate_otp(self, visitor: VisitorSession, otp: str, captcha: str) -> dict[str, Any]:
        payload = {
            'session_id': visitor.session_id,
            'session_token': visitor.session_token,
            'otp': otp,
            'captcha_id': captcha,
        }
        return self._success(self._api_post('api/validateOTP/', payload), 'validate OTP')

    def open_submission(self, visitor: VisitorSession, receipt_id: str) -> requests.Response:
        response = self.http.post(self._url('submission/'), data={
            'receiptId': receipt_id,
            'session_id': visitor.session_id,
            'session_token': visitor.session_token,
            'remember': 'on',
            'remember1': 'on',
        }, timeout=self.timeout)
        response.raise_for_status()
        return response

    def check_slots(self, visitor: VisitorSession, priority: int = 0) -> dict[str, Any]:
        payload = {'session_id': visitor.session_id, 'session_token': visitor.session_token, 'isPriority': priority}
        return self._success(self._api_post('api/slotCheck/', payload), 'slot check')

    def upload_document(self, visitor: VisitorSession, path: str | Path, file_type: int) -> dict[str, Any]:
        file_path = Path(path)
        mime = mimetypes.guess_type(file_path.name)[0] or 'application/octet-stream'
        encoded = base64.b64encode(file_path.read_bytes()).decode()
        payload = {
            'session_id': visitor.session_id,
            'session_token': visitor.session_token,
            'fileType': file_type,
            'fileName': file_path.name,
            'fileData': f'data:{mime};base64,{encoded}',
        }
        return self._success(self._json('POST', 'api/uploadDocument/', json=payload), f'upload {file_path.name}')

    def submit_form(self, visitor: VisitorSession, form: dict[str, Any]) -> dict[str, Any]:
        payload = dict(form)
        payload.update(session_id=visitor.session_id, session_token=visitor.session_token)
        return self._success(self._api_post('api/formSubmission/', payload), 'form submission')

    def get_customer_login_challenge(self) -> tuple[str, bytes]:
        page = self.http.get(self._url('customer/'), timeout=self.timeout)
        page.raise_for_status()
        script = self.http.get(self._url('customer/js/customer.js'), timeout=self.timeout)
        script.raise_for_status()
        token_match = re.search(r'var\s+Token\s*=\s*.([A-Za-z0-9]{16}).', script.text)
        if not token_match:
            raise ItaError('Customer token was not found')
        token_data = self._json(
            'POST',
            'customer/generate_token.php',
            data=json.dumps({'token': token_match.group(1)}, separators=(',', ':')),
            headers={
                'Content-Type': 'text/plain',
                'Referer': self._url('customer/'),
                'X-Requested-With': 'XMLHttpRequest',
            },
        )
        session_id = str(token_data.get('session_id') or token_data.get('sessionId') or '')
        if not session_id:
            raise ItaError(f'Login session_id missing: {token_data}')
        captcha = self.http.get(self._url('customer/captcha/'), params={'session_id': session_id}, timeout=self.timeout)
        captcha.raise_for_status()
        return session_id, captcha.content

    def customer_login(self, email: str, password: str, session_id: str, captcha: str) -> CustomerSession:
        encrypted = cryptojs_encrypt_text(password)
        payload = {
            'email': email,
            'password': encrypted['ct'],
            'captcha': captcha,
            'p1': encrypted['s'],
            'p2': encrypted['iv'],
            'p3': encrypted['ct'],
            'session_id': session_id,
        }
        data = self._success(self._json(
            'POST',
            'customer/customerValidationAjax.php',
            json=payload,
            headers={'Referer': self._url('customer/'), 'X-Requested-With': 'XMLHttpRequest'},
        ), 'customer login')
        return CustomerSession(
            request_id=str(data['GlobalRequestId']),
            session_id=str(data['Globalsessionid']),
            session_token=str(data['Globalsessiontoken']),
            customer_name=str(data.get('CustomerName', '')),
        )

    def customer_login_with_retry(self, email: str, password: str, resolver: CaptchaResolver, attempts: int = 5) -> CustomerSession:
        errors = []
        for _ in range(attempts):
            session_id, image = self.get_customer_login_challenge()
            captcha = resolver(image)
            try:
                return self.customer_login(email, password, session_id, captcha)
            except ItaError as exc:
                errors.append(str(exc))
        raise ItaError('Login captcha attempts exhausted: ' + ' | '.join(errors))

    def get_customer_progress(self, customer: CustomerSession) -> CustomerProgress:
        response = self.http.post(
            self._url('customer/mydetail/'),
            data={
                'GlobalRequestId': customer.request_id,
                'Globalsessionid': customer.session_id,
                'Globalsessiontoken': customer.session_token,
                'CustomerName': customer.customer_name,
                'session_id': customer.session_id,
            },
            headers={'Referer': self._url('customer/')},
            timeout=self.timeout,
        )
        response.raise_for_status()
        soup = BeautifulSoup(response.text, 'html.parser')
        values: dict[str, str] = {}
        payment_url: str | None = None
        payment_form_url: str | None = None
        payment_form_fields: dict[str, str] | None = None
        for row in soup.select('tr'):
            cells = row.find_all('td', recursive=False)
            if len(cells) < 2:
                continue
            label = ' '.join(cells[0].get_text(' ', strip=True).split()).rstrip('*')
            value = ' '.join(cells[1].get_text(' ', strip=True).split())
            if label == 'Payment Link':
                link = cells[1].find('a', href=True)
                if link:
                    payment_url = urljoin(response.url, str(link['href']))
            if label and value:
                values[label] = value
        payment_form = soup.select_one('form#actionForm[action], form[name="actionForm"][action]')
        if payment_form:
            payment_form_url = urljoin(response.url, str(payment_form.get('action', '')))
            payment_form_fields = {
                str(field.get('name')): str(field.get('value', ''))
                for field in payment_form.select('input[name]')
            }
        required = ('Request ID', 'No.of Applicant', 'Payment Link', 'Submitted On', 'Current Status', 'VAC')
        missing = [field for field in required if field not in values]
        if missing:
            raise ItaError(f'Progress fields missing: {missing}')
        return CustomerProgress(
            request_id=values['Request ID'],
            applicant_count=values['No.of Applicant'],
            payment_status=values['Payment Link'],
            payment_url=payment_url,
            submitted_on=values['Submitted On'],
            current_status=values['Current Status'],
            vac=values['VAC'],
            payment_form_url=payment_form_url,
            payment_form_fields=payment_form_fields,
        )


def _mail_text(mail: dict[str, Any]) -> str:
    values = []
    for key in ('content_text', 'content_html', 'subject'):
        value = mail.get(key)
        if isinstance(value, str):
            values.append(value)
        elif isinstance(value, Iterable):
            values.extend(str(item) for item in value)
    return '\n'.join(values)


def parse_otp_mail(mail: dict[str, Any], email: str) -> str | None:
    if str(mail.get('subject', '')).strip() != 'One Time Password - Italy in China':
        return None
    text = re.sub(r'<[^>]+>', ' ', _mail_text(mail))
    text = re.sub(r'\s+', ' ', text)
    match = re.search(r'Please use this OTP\s+(\d{6})\s+to validate your email', text, re.I)
    return match.group(1) if match else None


def parse_login_password_mail(mail: dict[str, Any], email: str, reference_no: str) -> str | None:
    if str(mail.get('subject', '')).strip() != f'Login profile successfully created-{reference_no}':
        return None
    text = re.sub(r'<[^>]+>', ' ', _mail_text(mail))
    text = re.sub(r'\s+', ' ', text)
    username = re.search(r'Username:\s*(\S+)', text, re.I)
    password = re.search(r'Password:\s*(\S+)', text, re.I)
    if not username or username.group(1).lower() != email.lower() or not password:
        return None
    return password.group(1)


def wait_for_mail_value(
    email: str,
    mail_password: str,
    parser: Callable[[dict[str, Any]], str | None],
    timeout: int = 180,
    min_mail_id: int = 0,
) -> str:
    server = zmail.server(email, mail_password)
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        headers = server.get_headers() or []
        for header in reversed(headers[-30:]):
            mail_id = header.get('id') or header.get('mail_id')
            if mail_id is None or int(mail_id) <= min_mail_id:
                continue
            value = parser(server.get_mail(mail_id))
            if value:
                return value
        time.sleep(5)
    raise ItaError('Timed out waiting for matching mail')


def latest_mail_id(email: str, mail_password: str) -> int:
    headers = zmail.server(email, mail_password).get_headers() or []
    return max((int(item.get('id') or item.get('mail_id') or 0) for item in headers), default=0)
