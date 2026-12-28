import base64
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace

from Crypto.Cipher import AES
from Crypto.Util.Padding import unpad

from pure_ita_client import (
    LOGIN_PASSPHRASE,
    _evp_bytes_to_key,
    cryptojs_encrypt_text,
    encrypt_passport_number,
    parse_login_password_mail,
    parse_otp_mail,
)
from ita_app import required_documents
from web_portal import app
from payment_monitor import next_run, notify_wechat, payment_available


def test_cryptojs_compatible_encryption():
    salt = bytes.fromhex('0011223344556677')
    encrypted = cryptojs_encrypt_text('secret', salt=salt)
    key, iv = _evp_bytes_to_key(LOGIN_PASSPHRASE, salt, 32, 16)
    clear = unpad(AES.new(key, AES.MODE_CBC, iv).decrypt(base64.b64decode(encrypted['ct'])), 16)
    assert clear.decode() == chr(34) + 'secret' + chr(34)
    assert encrypted['s'] == salt.hex()
    assert encrypted['iv'] == iv.hex()


def test_passport_encryption_matches_captured_value():
    assert encrypt_passport_number('EE5648756') == 'W3JfDBhbT/em9Wpx4kn2pQ=='


def test_parse_otp_mail_is_precise():
    mail = {
        'subject': 'One Time Password - Italy in China',
        'content_text': 'Please use this OTP 274814 to validate your email and proceed with your booking process.',
    }
    assert parse_otp_mail(mail, 'user@example.com') == '274814'
    mail['subject'] = 'Another OTP'
    assert parse_otp_mail(mail, 'user@example.com') is None


def test_parse_login_password_checks_reference_and_email():
    mail = {
        'subject': 'Login profile successfully created-1300016',
        'content_text': 'Username: user@example.com\nPassword: ExampleLoginPassword@1',
    }
    assert parse_login_password_mail(mail, 'user@example.com', '1300016') == 'ExampleLoginPassword@1'
    assert parse_login_password_mail(mail, 'other@example.com', '1300016') is None
    assert parse_login_password_mail(mail, 'user@example.com', '9999999') is None


def test_required_documents_follow_form_meaning():
    applicant = {
        'previous_visa': 1,
        'legal_representative': 1,
        'tax_applicable': 1,
        'nationality_id': 2,
    }
    assert required_documents(applicant) == [
        'passport',
        'previous_visa',
        'business_license',
        'taxation',
        'green_card',
    ]

    applicant.update(previous_visa=0, legal_representative=2, tax_applicable=2, nationality_id=1)
    assert required_documents(applicant) == ['passport', 'residence_hukou']


def test_web_portal_renders_both_branches_and_upload_fields():
    response = app.test_client().get('/')
    assert response.status_code == 200
    html = response.get_data(as_text=True)
    assert '创建账户' in html
    assert '已有账户查询' in html
    for field in ('passport', 'taxation', 'residence_hukou', 'previous_visa', 'business_license', 'green_card'):
        assert f'data-file="{field}"' in html


def test_payment_monitor_only_marks_real_entry_available():
    awaited = SimpleNamespace(payment_url=None, payment_status='Awaited', payment_form_url='https://example/payload/')
    ready_form = SimpleNamespace(payment_url=None, payment_status='Pay now', payment_form_url='https://example/payload/')
    direct = SimpleNamespace(payment_url='https://example/pay/1', payment_status='Ready', payment_form_url=None)
    assert payment_available(awaited) is False
    assert payment_available(ready_form) is True
    assert payment_available(direct) is True


def test_next_run_uses_configured_china_hours():
    tz = timezone(timedelta(hours=8))
    assert next_run(datetime(2026, 12, 13, 7, 59, tzinfo=tz), [8, 11, 14, 17, 20]).hour == 8
    assert next_run(datetime(2026, 12, 13, 8, 1, tzinfo=tz), [8, 11, 14, 17, 20]).hour == 11
    following = next_run(datetime(2026, 12, 13, 20, 1, tzinfo=tz), [8, 11, 14, 17, 20])
    assert following.date().isoformat() == '2026-12-14'
    assert following.hour == 8


def test_wechat_notification_contains_payment_entry(monkeypatch):
    captured = {}

    class Response:
        def raise_for_status(self):
            return None

        def json(self):
            return {'errcode': 0, 'errmsg': 'ok'}

    def fake_post(url, json, timeout):
        captured.update(url=url, json=json, timeout=timeout)
        return Response()

    monkeypatch.setattr('payment_monitor.requests.post', fake_post)
    progress = SimpleNamespace(
        request_id='1300383', current_status='Submitted', payment_status='Pay now',
        payment_url='https://example/pay/1', payment_form_url=None,
    )
    notify_wechat('https://example/webhook', progress)
    assert captured['json']['msgtype'] == 'text'
    assert '1300383' in captured['json']['text']['content']
    assert 'https://example/pay/1' in captured['json']['text']['content']
