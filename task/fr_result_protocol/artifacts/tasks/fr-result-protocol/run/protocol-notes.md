# Protocol Notes

## Transport

HTTPS request-response through `curl_cffi`. Chrome CDP supplies Cloudflare cookies,
User-Agent, and short-lived risk tokens; the business requests remain HTTP calls.

## Endpoints

- `GET /en-us/login` and form `POST`: authenticate account.
- `GET /workflow/appointment-booking/cnSZX2fr/{groupId}`: query slots.
- Server Action `POST` to the appointment URL: add prime service and book a slot.
- Server Action `POST` to the order summary: initialize payment.
- `POST https://payment.visas-fr.tlscontact.com/fliggy/redirto`: obtain QR URL.

## Message Types

HTML forms, appointment HTML identifiers, multipart React Server Action payloads,
303 redirects, and JSON payment responses.

## Heartbeat

No persistent protocol heartbeat. The worker polls the task server every 30 seconds.

## Schema Notes

Task input maps email from `applicationSurname1`, password from
`applicationName1`, and date/time bounds from `bookDatetimeStart` and
`bookDatetimeEnd`.

## Notes

HTTP 403 invalidates both cached Cloudflare state and the account login runtime.

