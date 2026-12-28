# Session lifecycle

- Bootstrap: GET the registration page, retain the response cookies, and discover current Server Action IDs from its scripts.
- Carrier: a single `requests.Session` cookie jar shared by the send-code and verify-code calls.
- Authentication transition: successful code verification adds `_auth_session`; only its name is returned by the local wrapper.
- Local flow mapping: `flow_id` points to the retained upstream session and email for 900 seconds.
- Refresh: no refresh request was observed; the successful cookie advertised a one-hour maximum age in the browser response.
- Expiry behavior: an unknown or expired local `flow_id` returns HTTP 404 with `flow_not_found_or_expired`.
