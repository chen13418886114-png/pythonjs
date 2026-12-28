from __future__ import annotations

import json
import os
import urllib.parse
import urllib.request
import uuid
from dataclasses import dataclass
from typing import Any


SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
TEST_TOKEN = "XXXX.DUMMY.TOKEN.XXXX"
TEST_SECRET_PASS = "1x0000000000000000000000000000000AA"
TEST_SECRET_FAIL = "2x0000000000000000000000000000000AA"
TEST_SECRET_DUPLICATE = "3x0000000000000000000000000000000AA"


@dataclass(frozen=True)
class TurnstileResult:
    success: bool
    hostname: str | None
    challenge_ts: str | None
    error_codes: list[str]
    raw: dict[str, Any]


class TurnstileClient:
    def __init__(self, secret: str, timeout: float = 10.0) -> None:
        if not secret:
            raise ValueError("Turnstile secret is required")
        self.secret = secret
        self.timeout = timeout

    @classmethod
    def for_testing(cls, scenario: str = "pass", timeout: float = 10.0):
        secrets = {
            "pass": TEST_SECRET_PASS,
            "fail": TEST_SECRET_FAIL,
            "duplicate": TEST_SECRET_DUPLICATE,
        }
        try:
            return cls(secrets[scenario], timeout=timeout)
        except KeyError as exc:
            raise ValueError(f"unknown test scenario: {scenario}") from exc

    @classmethod
    def from_environment(cls, variable: str = "TURNSTILE_SECRET_KEY"):
        return cls(os.environ.get(variable, ""))

    def verify(self, token: str, remote_ip: str | None = None) -> TurnstileResult:
        if not token or len(token) > 2048:
            raise ValueError("Turnstile token must contain 1 to 2048 characters")

        payload = {
            "secret": self.secret,
            "response": token,
            "idempotency_key": str(uuid.uuid4()),
        }
        if remote_ip:
            payload["remoteip"] = remote_ip

        request = urllib.request.Request(
            SITEVERIFY_URL,
            data=urllib.parse.urlencode(payload).encode("ascii"),
            headers={"Content-Type": "application/x-www-form-urlencoded"},
            method="POST",
        )
        with urllib.request.urlopen(request, timeout=self.timeout) as response:
            raw = json.loads(response.read().decode("utf-8"))

        return TurnstileResult(
            success=bool(raw.get("success")),
            hostname=raw.get("hostname"),
            challenge_ts=raw.get("challenge_ts"),
            error_codes=list(raw.get("error-codes") or []),
            raw=raw,
        )


def getTokenInfo(pox=None, countryCode="deu", userName="fixture-user", scenario="pass"):
    del countryCode, userName
    result = TurnstileClient.for_testing(scenario).verify(TEST_TOKEN)
    token = TEST_TOKEN if result.success else None
    cf_cookie = ""
    clientsource = "TURNSTILE_TEST_SITEVERIFY"
    return token, cf_cookie, pox, clientsource


if __name__ == "__main__":
    verification = TurnstileClient.for_testing("pass").verify(TEST_TOKEN)
    print(json.dumps(verification.raw, indent=2))
