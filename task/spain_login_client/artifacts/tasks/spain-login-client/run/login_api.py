"""Importable API for the BLS Spain China login protocol."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Callable, Sequence

import requests

from bls_spain_login import BLSLoginClient, CaptchaPage
from captcha_ocr import solve_numeric_captcha


CaptchaSolver = Callable[[str, Sequence[str]], Sequence[int]]


@dataclass
class LoginChallenge:
    client: BLSLoginClient
    captcha: CaptchaPage

    @property
    def target(self) -> str:
        return self.captcha.targets[0] if self.captcha.targets else ""

    @property
    def images(self) -> list[str]:
        """Captcha images as data URLs, ordered from position 1."""
        return self.captcha.image_data_urls

    def submit(self, password: str, selected_positions: Sequence[int]) -> requests.Response:
        selected_ids = []
        for position in selected_positions:
            if position < 1 or position > len(self.captcha.image_ids):
                raise ValueError(
                    f"captcha position {position} is outside 1..{len(self.captcha.image_ids)}"
                )
            selected_ids.append(self.captcha.image_ids[position - 1])
        return self.client.submit_login(self.captcha, password, selected_ids)


def create_challenge(
    email: str,
    timeout: float = 60.0,
    proxy_api_url: str | None = None,
) -> LoginChallenge:
    """Start a login session and return its live captcha challenge."""
    client = BLSLoginClient(timeout=timeout, proxy_api_url=proxy_api_url)
    return LoginChallenge(client=client, captcha=client.verify_email(email))


def login_with_solver(
    email: str,
    password: str,
    solver: CaptchaSolver,
    timeout: float = 60.0,
    proxy_api_url: str | None = None,
) -> requests.Response:
    """Complete login through a caller-provided captcha recognition function."""
    challenge = create_challenge(
        email,
        timeout=timeout,
        proxy_api_url=proxy_api_url,
    )
    positions = solver(challenge.target, challenge.images)
    return challenge.submit(password, positions)


def login(
    email: str,
    password: str,
    timeout: float = 60.0,
    proxy_api_url: str | None = None,
) -> requests.Response:
    """Complete the login with automatic captcha recognition."""
    return login_with_solver(
        email=email,
        password=password,
        solver=solve_numeric_captcha,
        timeout=timeout,
        proxy_api_url=proxy_api_url,
    )


def login_session(
    email: str, password: str, timeout: float = 60.0,
    proxy_api_url: str | None = None, attempts: int = 5,
    log_prefix: str = '',
) -> BLSLoginClient:
    client = BLSLoginClient(timeout=timeout, proxy_api_url=proxy_api_url)
    for attempt in range(1, attempts + 1):
        try:
            challenge = LoginChallenge(client=client, captcha=client.verify_email(email))
            positions = solve_numeric_captcha(challenge.target, challenge.images)
            response = challenge.submit(password, positions)
            if '/newcaptcha/logincaptcha' not in response.url.lower():
                return client
            reason = 'captcha rejected'
        except (requests.RequestException, RuntimeError, ValueError) as exc:
            reason = str(exc)
        if attempt < attempts:
            print(
                f'{log_prefix}Login captcha failed ({attempt}/{attempts}): {reason}; '
                'requesting a new captcha...'
            )
    client.session.close()
    raise RuntimeError(f'login captcha was rejected after {attempts} attempts')


if __name__ == "__main__":
    print("login_api.py is an importable API module.")
    print("Run example_call.py or import login() in your application.")
