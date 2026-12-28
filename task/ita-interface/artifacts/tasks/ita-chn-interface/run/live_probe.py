import os
import zmail
from functools import partial
from pathlib import Path

from pure_ita_client import ItaClient, ddddocr_resolver, parse_otp_mail, wait_for_mail_value

email = os.environ['ITA_EMAIL']
mail_code = os.environ['ITA_MAIL_AUTH_CODE']
client = ItaClient()
mail_server = zmail.server(email, mail_code)
headers = mail_server.get_headers() or []
last_mail_id = max((int(item.get('id', 0)) for item in headers), default=0)
print('email_status', client.verify_email(email).get('status'))
visitor = client.create_visitor_session()
captcha = client.send_otp_with_retry(email, visitor, ddddocr_resolver, attempts=12)
print('otp_sent', visitor.session_id, captcha)
otp = wait_for_mail_value(
    email,
    mail_code,
    partial(parse_otp_mail, email=email),
    timeout=240,
    min_mail_id=last_mail_id,
)
print('otp_received', otp)
result = client.validate_otp(visitor, otp, captcha)
print('otp_status', result.get('status'), sorted(result))
receipt_id = str(result.get('receiptId') or result.get('receipt_id') or '')
response = client.open_submission(visitor, receipt_id)
Path('submission.html').write_text(response.text, encoding='utf-8')
print('submission_saved', len(response.text), receipt_id)
