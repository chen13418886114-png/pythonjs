from appointment_api import BLSAppointmentClient
from login_api import login_session

ACCOUNT = ''
PASSWORD = ''
PROXY_API_URL = ''
SLOT_SELECTION_URL = ''
APPOINTMENT_DATE = ''
SLOT_ID = ''
EMAIL_OTP = ''
TRAVEL_DATE = ''
ARRIVAL_DATE = ''
DEPARTURE_DATE = ''
APPLICANT_ID = ''
PHOTO_PATH = ''


login_client = login_session(
    ACCOUNT, PASSWORD, proxy_api_url=PROXY_API_URL or None
)
api = BLSAppointmentClient(login_client)
state = api.load_dates(SLOT_SELECTION_URL)
dates = api.available_dates(state)
print('available dates:', [item['DateText'] for item in dates])

if not APPOINTMENT_DATE:
    raise SystemExit('Set APPOINTMENT_DATE after checking the date list')
slots = api.get_slots(state, APPOINTMENT_DATE)
print('available slots:',
      [(item['Id'], item['Name'], item['Count'])
       for item in slots if item['Count'] > 0])

if not SLOT_ID:
    raise SystemExit('Set SLOT_ID after checking the slot list')
applicant_state = api.select_slot(state, APPOINTMENT_DATE, SLOT_ID)
print('applicants:', applicant_state.applicants)

required = [EMAIL_OTP, TRAVEL_DATE, ARRIVAL_DATE,
            DEPARTURE_DATE, APPLICANT_ID]
if not all(required):
    raise SystemExit('Set OTP, travel dates, and APPLICANT_ID')
photo_id = (
    api.upload_photo(applicant_state, PHOTO_PATH)
    if PHOTO_PATH else applicant_state.photo_id
)
payment = api.submit_applicant(
    applicant_state,
    email_code=EMAIL_OTP,
    travel_date=TRAVEL_DATE,
    arrival_date=ARRIVAL_DATE,
    departure_date=DEPARTURE_DATE,
    applicant_id=APPLICANT_ID,
    photo_id=photo_id,
)
qr = api.create_wechat_qr(payment)
path = qr.save('payment_qr.png')
print('amount:', qr.amount)
print('order:', qr.order_no)
print('QR:', path.resolve())
print('status URL:', qr.status_url)
