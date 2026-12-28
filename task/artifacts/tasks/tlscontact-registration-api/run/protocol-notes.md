# Protocol Notes

## Transport

HTTPS POST to the current registration page. Requests use multipart/form-data; responses use `text/x-component` React Server Components records.

## Endpoints

- Registration route: `/registration?issuer={issuer}`
- Local send wrapper: `POST /v1/registration/send-code`
- Local verify wrapper: `POST /v1/registration/verify-code`
- Local health check: `GET /health`

## Message Types

- `sendRegistrationOtp`: email, legal consent, optional challenge token, bound action state.
- `otpRegistration`: email code, optional challenge token, issuer/email/previous action state.

## Session

The same requests.Session instance is retained across send and verify. Successful verification introduces the `_auth_session` cookie name and the browser enters the applicants-information workflow.

## Schema Notes

- Required framework headers: `Next-Action`, `Next-Router-State-Tree`, `Origin`, and `Referer`.
- RSC results are line-framed as `index:JSON`; the implementation recursively selects the object containing `status`.
- Observed send result: `OK` with `emailSent`.
- Observed error result: `INVALID` with `ACC_E00009`.

## Evidence

See `req-41-*`, `req-42-*`, `req-45-request.txt`, `registration-actions.js`, and `fixtures.json` in this directory.
