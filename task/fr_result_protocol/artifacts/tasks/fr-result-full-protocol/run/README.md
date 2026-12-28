# France full protocol worker

Entry point: `full_fr_protocol.py`.

The worker preserves the `frDeal.py` business order while replacing page operations with HTTP requests:

1. Poll `/auto/auto/get` every 30 seconds, first for status 2 and then rotate 8/5/7 when status 2 returns code 500.
2. Reuse a TLS account login for 20 minutes and Cloudflare state for 8 minutes.
3. Generate missing France-Visas references through JSF form requests.
4. Create/find the TLS travel group and submit applicant forms with Next.js Server Actions.
5. Branch by `bookStatue`: 7 fill only, 8 scan only, 5 payment recovery, 2 full booking.
6. Mark `bookStatue=3` immediately after booking, then upload and report the payment QR.

Run continuously:

```powershell
python full_fr_protocol.py
```

Run one polling cycle:

```powershell
python full_fr_protocol.py --once
```

Environment overrides:

- `FR_TASK_API_URL`, `FR_SERVER_BASE_URL`
- `FR_POLL_SECONDS`, `FR_LOGIN_TTL_SECONDS`, `FR_CF_TTL_SECONDS`
- `TLS_CDP_PORT`, `TLS_PROXY`, `TLS_IMPERSONATE`
- `TLS_ADD_APPLICANT_ACTION` when the deployment does not expose an add-applicant link
- `FRANCE_VISAS_PROXY`, `FRANCE_VISAS_IMAP_HOST`
- `FRANCE_VISAS_APPLICATION_FIELDS` JSON for deployment-specific later JSF steps

Chrome is only used to refresh Cloudflare state and mint short-lived risk/captcha tokens. Login, group, applicant, slot, booking, payment and server callbacks use protocol requests.
