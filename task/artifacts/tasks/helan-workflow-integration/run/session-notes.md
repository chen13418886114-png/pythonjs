# Session Notes

- Bootstrap request: `sendRegistrationOtp` or `sendLoginOtp` Server Action followed by its verify Action。
- Primary token carrier: response cookie `_auth_session` retained in one `requests.Session`。
- Acceptance boundary: registration writes `bookEmail` only after `_auth_session` is observed; login is accepted on the same condition。
- Refresh trigger: not observed; expired or absent cookie returns control to the OTP login branch。
- Expiry signal: verify response lacks `_auth_session`, or subsequent protected protocol state cannot be read。
- Relogin required: yes when authentication cookie is absent/expired。
- Cookie / storage / memory / worker / frame: cookie carrier only in this artifact; no localStorage, worker, or frame token dependency。
- Related artifacts: `helanFromInline.modified.py`, `VERIFICATION.txt`, `web-replay.js`。
