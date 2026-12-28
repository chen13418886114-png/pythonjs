# France TLScontact protocol worker

Entry point:

```powershell
C:\Users\27137\AppData\Local\Programs\Python\Python311\python.exe pure_fr_result_protocol.py
```

The worker polls France records, maps `applicationSurname1` to the TLS account,
maps `applicationName1` to the password, builds requested dates/times from
`bookDatetimeStart` and `bookDatetimeEnd`, and then performs login, group lookup,
slot query, booking, payment QR creation, server update, and WeCom notification.

Chrome is launched automatically for Cloudflare/risk bootstrap on CDP port 9222.
The business flow after bootstrap uses HTTP protocol requests. HTTP 403 clears
both cached Cloudflare state and the account login session before the next cycle.

Environment variables:

- `FR_TASK_API_URL`: task API, default `/auto/auto/get1`
- `FR_TASK_BOOK_STATUS`: task status, default `6`
- `FR_TASK_COUNTRY`: country name, default `France` in Chinese
- `FR_POLL_SECONDS`: poll interval, default `30`
- `FR_LOGIN_TTL_SECONDS`: login cache, default `1200`
- `FR_CF_TTL_SECONDS`: Cloudflare cache, default `480`
- `FR_SERVER_BASE_URL`: update/upload server base URL
- `TLS_PROXY`: optional HTTP proxy
- `TLS_CDP_PORT`: Chrome debugging port, default `9222`

Install dependencies:

```powershell
python -m pip install -r requirements.txt
```

