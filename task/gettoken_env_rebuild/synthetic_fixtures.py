from __future__ import annotations

import base64
import hashlib
import json
import secrets
import time
from dataclasses import asdict, dataclass


@dataclass(frozen=True)
class SyntheticTokenFixture:
    token: str
    cf_cookie: str
    clientsource: str
    created_at: int
    expires_at: int
    synthetic: bool = True


def _encoded(label: str, seed: str, size: int) -> str:
    output = bytearray()
    counter = 0
    while len(output) < size:
        output.extend(hashlib.sha256(f"{label}:{seed}:{counter}".encode()).digest())
        counter += 1
    return base64.urlsafe_b64encode(bytes(output[:size])).decode().rstrip("=")


def generate_fixture(seed: str | None = None, ttl_seconds: int = 300) -> SyntheticTokenFixture:
    seed = seed or secrets.token_hex(32)
    now = int(time.time())
    token = "SYNTHETIC.TURNSTILE." + _encoded("token", seed, 180)
    clearance = "SYNTHETIC_CF_" + _encoded("clearance", seed, 120)
    clientsource = _encoded("clientsource", seed, 256)
    return SyntheticTokenFixture(
        token=token,
        cf_cookie=f"cf_clearance={clearance}; Path=/; Secure; HttpOnly; SameSite=None",
        clientsource=clientsource,
        created_at=now,
        expires_at=now + ttl_seconds,
    )


def get_token_info_fixture(pox=None, country_code="deu", user_name="fixture-user", seed=None):
    stable_seed = seed or f"{country_code}:{user_name}"
    fixture = generate_fixture(stable_seed)
    return fixture.token, fixture.cf_cookie, pox, fixture.clientsource


if __name__ == "__main__":
    print(json.dumps(asdict(generate_fixture("vfs-local-test")), indent=2))
