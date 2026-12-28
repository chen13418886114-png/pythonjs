"""Minimal integration example for automatic login_api login."""

from login_api import login


# Fill in these two values, then run this file directly.
ACCOUNT = "skkwjabdsp@rambler.ru"
PASSWORD = "Visa1288@"
PROXY_API_URL = (
    "https://sch.shanchendaili.com/api.html?"
    "action=get_ip&key=HUc35608613418886114YgEf&time=30&count=1&"
    "type=text&textSep=1&only=1"
)


if not ACCOUNT or not PASSWORD:
    raise RuntimeError("Set ACCOUNT and PASSWORD at the top of example_call.py")

response = login(
    email=ACCOUNT,
    password=PASSWORD,
    proxy_api_url=PROXY_API_URL,
)

print("status:", response.status_code)
print("url:", response.url)
login_success = (
    "/newcaptcha/logincaptcha" not in response.url.lower()
    and ".AspNetCore.Cookies" in getattr(response, "session_cookies", {})
)
print("login_success:", login_success)
print("response cookies:", response.cookies.get_dict())
print("session cookies:", getattr(response, "session_cookies", {}))
