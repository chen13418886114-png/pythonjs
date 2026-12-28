from functools import partial
import os

from pure_ita_client import (
    ItaClient,
    ddddocr_resolver,
    parse_login_password_mail,
    parse_otp_mail,
    wait_for_mail_value,
)

EMAIL = os.environ['ITA_EMAIL']
MAIL_AUTH_CODE = os.environ['ITA_MAIL_AUTH_CODE']
PDF_PATH = os.environ.get('ITA_PDF_PATH', r'C:\Users\27137\Desktop\ScreenShot_2026-11-21_081058_049.pdf')


def create_account():
    client = ItaClient()
    client.verify_email(EMAIL)
    visitor = client.create_visitor_session()
    captcha = client.send_otp_with_retry(EMAIL, visitor, ddddocr_resolver)
    otp = wait_for_mail_value(EMAIL, MAIL_AUTH_CODE, partial(parse_otp_mail, email=EMAIL))
    result = client.validate_otp(visitor, otp, captcha)
    receipt_id = str(result.get('receiptId') or result.get('receipt_id') or '')
    if receipt_id:
        client.open_submission(visitor, receipt_id)
    return client, visitor


def upload_required_documents(client, visitor):
    return {kind: client.upload_document(visitor, PDF_PATH, kind) for kind in (1, 2, 3, 6)}


def login(reference_no: str):
    parser = partial(parse_login_password_mail, email=EMAIL, reference_no=reference_no)
    password = wait_for_mail_value(EMAIL, MAIL_AUTH_CODE, parser)
    return ItaClient().customer_login_with_retry(EMAIL, password, ddddocr_resolver)


if __name__ == '__main__':
    api, visitor_session = create_account()
    print('OTP validated; visitor session:', visitor_session.session_id)
    print('Uploaded documents:', upload_required_documents(api, visitor_session))
