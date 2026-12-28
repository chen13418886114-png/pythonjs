# VFS local test fixtures

This directory contains synthetic test data with the same return contract as:

```python
token, cf_cookie, pox, clientsource = getTokenInfo(...)
```

Run:

```powershell
python .\test_synthetic_fixtures.py
python .\synthetic_fixtures.py
```

The generated values are visibly prefixed with `SYNTHETIC` and are intended for local unit and integration tests. They are not server-issued Cloudflare credentials.

## Python Siteverify call

Run Cloudflare's official test flow directly from Python:

```powershell
python .\turnstile_client.py
python .\test_turnstile_client.py
```

Compatible return contract:

```python
from turnstile_client import getTokenInfo

token, cf_cookie, proxy, clientsource = getTokenInfo(
    pox={"http": "http://127.0.0.1:8080"},
    scenario="pass",
)
```

For a system you own, configure its production secret only on the backend:

```powershell
$env:TURNSTILE_SECRET_KEY = "your-secret"
```

Then call `TurnstileClient.from_environment().verify(token)`. A production token must come from the Turnstile widget configured for your hostname.
