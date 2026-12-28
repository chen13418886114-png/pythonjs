# BLS Spain login client

This client follows the observed two-step flow:

1. `POST /CHN/account/LoginSubmit` with the rotating email field.
2. `POST /CHN/NewCaptcha/LoginCaptchaSubmit` with the rotating password field and `SelectedImages`.

The site generates a new captcha for each session. The caller must supply the selected captcha image IDs for that live page; they are not hard-coded.

## Run

PowerShell:

```powershell
$env:BLS_EMAIL = 'your-email@example.com'
$env:BLS_PASSWORD = 'your-password'
python .\bls_spain_login.py --selected-images IMAGE_ID_1 IMAGE_ID_2
```

Use the `image_ids` and `targets` printed after `verify_email()` to drive a UI/OCR step that selects the matching current images. Do not commit credentials, cookies, or captcha images.

## Python API

For the included runnable example, edit only these lines at the top of
`example_call.py`:

```python
ACCOUNT = "your-email@example.com"
PASSWORD = "your-password"
PROXY_API_URL = None  # Direct connection
```

Then run `example_call.py`. The remaining request sequence is controlled by the
client. At startup it obtains one `IP:port` value from `PROXY_API_URL`, then
uses that same proxy for the complete email, captcha, and password session.

```python
from login_api import create_challenge

challenge = create_challenge("name@example.com")
print(challenge.target)
print(challenge.images)  # ordered data:image URLs

# Supply positions returned by your recognition service, starting at 1.
response = challenge.submit("password", [1, 2, 6, 8])
print(response.status_code, response.url, response.cookies)
```

For a single function call, pass a recognition callback:

```python
from login_api import login_with_solver

def solver(target, images):
    return recognition_service.solve(target=target, images=images)

response = login_with_solver("name@example.com", "password", solver)
```
## Appointment APIs

appointment_api.py provides the captured appointment interfaces:

- load_dates(slot_selection_url) parses the live date range.
- get_slots(state, date) returns the time slots for a date.
- select_slot(...) advances to applicant selection.
- upload_photo(...) uploads an applicant photo when needed.
- submit_applicant(...) validates OTP and opens the payment page.
- create_wechat_qr(payment) returns QR bytes, amount, order number,
  idData, and payment status URLs.
- download_appointment_pdf(appointment_no, email, path) looks up the paid
  appointment and saves its appointment-letter PDF.
- get_appointment_number(qr) extracts the appointment number from the payment
  result page. download_paid_appointment_pdf(qr, email, path) combines both
  steps and saves the PDF directly after payment.
- save_payment_state(qr, path, qr_image_path) persists the payment URLs, idData,
  order details, cookies and proxy. load_payment_state(path) restores them.

Run appointment_example.py after filling its configuration values. The
SLOT_SELECTION_URL must belong to the same authenticated session and proxy;
do not reuse an expired URL or move it to another session.

