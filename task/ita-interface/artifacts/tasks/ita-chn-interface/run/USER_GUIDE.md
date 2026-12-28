# ITACHN interactive API tool

Run `ita_app.py` and choose one of two branches:

1. Create an account, read the email OTP, upload the required documents, and submit.
2. Log in to an existing account, query its progress, and report whether a payment URL exists.

## Setup

```powershell
cd D:\pythonPj\task\ita-interface\artifacts\tasks\ita-chn-interface\run
python -m pip install -r requirements.txt
python ita_app.py
```

Passwords and the mailbox authorization code are entered at runtime and are not saved.

## Data and document locations

The first run of branch `1` asks for each field and creates:

```text
input/
  application.json
  documents/
    applicant_1/
      passport/          passport identity page
      taxation/          tax proof for the previous 12 months
      previous_visa/     previous visa proof
      residence_hukou/   hukou or residence card
      business_license/  company business license
      green_card/        Chinese green card
```

Additional applicants use `applicant_2` through `applicant_5`. Put exactly one `.pdf`, `.jpg`, or `.jpeg` in every directory printed in the checklist. Each file must be 10 MB or smaller.

Rules:

- Passport: required for every applicant.
- Previous visa selected: issue date and previous visa document are required.
- Legal representative selected: company business license is required.
- Tax applicable: tax amount and taxation proof are required.
- Tax not applicable: hukou or residence card is required.
- Nationality `Others`: Chinese green card is required.

File names are unrestricted because the directory identifies the document meaning. Non-secret fields can be corrected in `input/application.json`. Do not store the mailbox authorization code or login password there.

Run the program again and select branch `1`. It validates all fields and documents first and submits only after uppercase `YES` is entered.

## Existing account query

Choose branch `2` and enter the account email and password received by email. The result includes request ID, submission time, current status, payment status, payment URL, and VAC.

When status is `Awaited` and the page contains no link, the URL is reported as unavailable. A URL is returned only when the page provides a real link.
