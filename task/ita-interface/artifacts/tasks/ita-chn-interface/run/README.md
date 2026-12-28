# ITACHN pure HTTP client

The client uses equests.Session for registration, OTP validation, document upload, form submission, and customer login. Chrome is not a runtime dependency.

## Setup

`powershell
python -m pip install -r requirements.txt
$env:ITA_EMAIL = 'your-mail@example.com'
$env:ITA_MAIL_AUTH_CODE = 'your-mail-authorization-code'
$env:ITA_PDF_PATH = 'C:\path\document.pdf'
python example_flow.py
`

ddddocr_resolver() receives the JPEG bytes returned by the captcha endpoint. Both registration and login retry with a newly fetched captcha when the API rejects the previous candidate.

The form-specific applicant payload is passed to ItaClient.submit_form(visitor, form). Uploaded file types observed from the site are 1=passport, 2=taxation, 3=previous visa, and 6=residence.

## Login only

`powershell
python login.py
`

To use another account:

`powershell
$env:ITA_EMAIL = 'your-mail@example.com'
$env:ITA_LOGIN_PASSWORD = 'your-login-password'
python login.py
`
