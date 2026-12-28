import os
import re
import zmail
from pathlib import Path

from pure_ita_client import ItaClient, VisitorSession, encrypt_passport_number

email = os.environ['ITA_EMAIL']
mail_code = os.environ['ITA_MAIL_AUTH_CODE']
pdf_path = Path(os.environ['ITA_PDF_PATH'])
html = Path('submission.html').read_text(encoding='utf-8')
session_id = re.search(r'var sessionId=(\d+)', html).group(1)
session_token = re.search(r'var sessionToken=.(.{32}).', html).group(1)
visitor = VisitorSession(session_id, session_token)
client = ItaClient()

headers = zmail.server(email, mail_code).get_headers() or []
last_mail_id = max((int(item.get('id', 0)) for item in headers), default=0)

files = {}
for file_type in (1, 2, 3, 6):
    result = client.upload_document(visitor, pdf_path, file_type)
    files[file_type] = result.get('fileName')
    print('uploaded', file_type, files[file_type])

applicant = {
    'sponsor': '1',
    'first_name': 'CHEN',
    'last_name': 'WENLIN',
    'dob': '1991-11-12',
    'is_tax_applicable': 2,
    'category_id': 1,
    'previous_visa': 1,
    'prv_visa_issue_date': '2026-11-09',
    'is_legal_representative': 2,
    'total_amt_prv_12month': 0,
    'nationality_id': 1,
    'passport_number': encrypt_passport_number('EE5648757'),
    'mobile_number': '15347654426',
    'departure_date': '2026-12-24',
    'green_card_file_name': '',
    'passport_file_name': files[1],
    'business_license': '',
    'taxation_file_name': files[2],
    'previous_visa_file_name': files[3],
    'residence_file_name': files[6],
    'passport_expiry_date': '2030-11-20',
    'order_details': [],
}

form = {
    'no_of_applicant': 1,
    'region_id': 1,
    'city_id': 3,
    'priority': 0,
    'applicant_details': [applicant],
}
submitted = client.submit_form(visitor, form)
print('submitted', submitted)
