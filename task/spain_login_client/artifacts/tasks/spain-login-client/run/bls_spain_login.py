"""HTTP client for the BLS Spain China two-step login flow.

The site rotates field names and captcha image ids.  The client discovers them
from the current HTML and never stores credentials or captcha data on disk.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import secrets
import subprocess
import tempfile
import time
from dataclasses import dataclass
from datetime import datetime
from html import unescape
from pathlib import Path
from typing import Iterable
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup


BASE_URL = "https://spain.blscn.cn"
LOGIN_URL = f"{BASE_URL}/CHN/account/login"


@dataclass
class CaptchaPage:
    url: str
    html: str
    image_ids: list[str]
    image_data_urls: list[str]
    targets: list[str]


class BLSLoginClient:
    def __init__(
        self,
        timeout: float = 60.0,
        proxy_api_url: str | None = None,
    ) -> None:
        self.session = requests.Session()
        self.session.trust_env = False
        self.timeout = timeout
        self.proxy_url = ""
        self.proxies: dict[str, str] = {}
        self.proxy_api_url = proxy_api_url
        self.visitor_id = secrets.token_hex(16)
        self.session.headers.update(
            {
                "User-Agent": (
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                    "AppleWebKit/537.36 Chrome/143 Safari/537.36"
                ),
                "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
                "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
            }
        )
        if proxy_api_url:
            self._rotate_proxy()

    def _rotate_proxy(self) -> None:
        if not self.proxy_api_url:
            return
        separator = "&" if "?" in self.proxy_api_url else "?"
        request_url = f"{self.proxy_api_url}{separator}_ts={time.time_ns()}"
        self.proxy_url = self._fetch_proxy(request_url)
        self.proxies = {"http": self.proxy_url, "https": self.proxy_url}
        self.session.proxies.clear()
        self.session.proxies.update(self.proxies)
        self.session.cookies.clear()
        self.session.cookies.set(
            "visitorId",
            self.visitor_id,
            domain="spain.blscn.cn",
            path="/",
            secure=True,
        )
        print(f"Using proxies: {self.proxies}")

    def _fetch_proxy(self, proxy_api_url: str) -> str:
        response = requests.get(
            proxy_api_url,
            timeout=self.timeout,
            headers={"User-Agent": self.session.headers["User-Agent"]},
        )
        response.raise_for_status()
        value = response.text.strip().splitlines()[0].strip()
        if not re.fullmatch(r"(?:\d{1,3}\.){3}\d{1,3}:\d{2,5}", value):
            raise RuntimeError(f"proxy API returned an invalid value: {value!r}")
        return f"http://{value}"

    @staticmethod
    def _browser_path() -> Path | None:
        candidates = [
            Path(os.environ.get("PROGRAMFILES", ""))
            / "Google/Chrome/Application/chrome.exe",
            Path(os.environ.get("PROGRAMFILES(X86)", ""))
            / "Google/Chrome/Application/chrome.exe",
            Path(os.environ.get("LOCALAPPDATA", ""))
            / "Google/Chrome/Application/chrome.exe",
            Path(os.environ.get("PROGRAMFILES", ""))
            / "Microsoft/Edge/Application/msedge.exe",
            Path(os.environ.get("PROGRAMFILES(X86)", ""))
            / "Microsoft/Edge/Application/msedge.exe",
        ]
        return next((path for path in candidates if path.is_file()), None)

    def _capture_response(self, response: requests.Response, label: str) -> None:
        output_dir = Path(__file__).resolve().parent / "debug_responses"
        output_dir.mkdir(parents=True, exist_ok=True)
        stamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
        stem = output_dir / f"{stamp}_{label}"
        html_path = stem.with_suffix(".html")
        json_path = stem.with_suffix(".json")
        screenshot_path = stem.with_suffix(".png")

        html_path.write_text(response.text, encoding=response.encoding or "utf-8")
        metadata = {
            "status_code": response.status_code,
            "url": response.url,
            "response_cookies": response.cookies.get_dict(),
            "session_cookies": self.session.cookies.get_dict(),
            "redirects": [
                {"status_code": item.status_code, "url": item.url}
                for item in response.history
            ],
            "looks_like_captcha": (
                "/newcaptcha/logincaptcha" in response.url.lower()
                or 'id="captchaForm"' in response.text
            ),
        }
        json_path.write_text(
            json.dumps(metadata, ensure_ascii=False, indent=2), encoding="utf-8"
        )

        browser = self._browser_path()
        if browser:
            render_html = re.sub(
                r"<head(\s[^>]*)?>",
                lambda match: match.group(0)
                + f'<base href="{BASE_URL}/">',
                response.text,
                count=1,
                flags=re.I,
            )
            with tempfile.TemporaryDirectory(prefix="bls-response-") as profile_dir:
                render_path = Path(profile_dir) / "response.html"
                render_path.write_text(
                    render_html, encoding=response.encoding or "utf-8"
                )
                command = [
                    str(browser),
                    "--headless=new",
                    "--disable-gpu",
                    "--hide-scrollbars",
                    "--window-size=1440,2000",
                    f"--user-data-dir={profile_dir}/profile",
                    f"--screenshot={screenshot_path}",
                    render_path.as_uri(),
                ]
                try:
                    subprocess.run(
                        command,
                        check=True,
                        timeout=30,
                        stdout=subprocess.DEVNULL,
                        stderr=subprocess.DEVNULL,
                    )
                except (OSError, subprocess.SubprocessError) as exc:
                    metadata["screenshot_error"] = str(exc)
                    json_path.write_text(
                        json.dumps(metadata, ensure_ascii=False, indent=2),
                        encoding="utf-8",
                    )

        print(f"Response HTML: {html_path}")
        print(f"Response metadata: {json_path}")
        if screenshot_path.is_file():
            print(f"Response screenshot: {screenshot_path}")
        print(f"Response is captcha page: {metadata['looks_like_captcha']}")

    @staticmethod
    def _hidden(html: str) -> dict[str, str]:
        fields = {}
        for match in re.finditer(
            r'<input\b[^>]*type\s*=\s*["\']hidden["\'][^>]*>', html, re.I
        ):
            tag = match.group(0)
            name = re.search(r'\bname\s*=\s*["\']([^"\']+)', tag, re.I)
            value = re.search(r'\bvalue\s*=\s*["\']([^"\']*)', tag, re.I)
            if name:
                fields[name.group(1)] = unescape(value.group(1) if value else "")
        return fields

    @staticmethod
    def _input_names(html: str, input_type: str) -> list[str]:
        names = []
        for match in re.finditer(
            rf'<input\b[^>]*type\s*=\s*["\']{input_type}["\'][^>]*>', html, re.I
        ):
            name = re.search(r'\bname\s*=\s*["\']([^"\']+)', match.group(0), re.I)
            if name:
                names.append(name.group(1))
        return names

    @staticmethod
    def _visible_input_name(html: str, input_type: str) -> str:
        soup = BeautifulSoup(html, "html.parser")
        css = "\n".join(re.findall(r"<style[^>]*>([\s\S]*?)</style>", html, re.I))
        rules = []
        for class_name, declarations in re.findall(
            r"\.([A-Za-z_][\w-]*)\s*\{([^{}]*)\}", css
        ):
            props = {
                name.lower(): value.strip().lower()
                for name, value in re.findall(
                    r"([\w-]+)\s*:\s*([^;]+)", declarations
                )
            }
            rules.append((class_name, props))

        visible = []
        selector = f'input[type="{input_type}"]'
        for input_tag in soup.select(selector):
            name = input_tag.get("name")
            if not name:
                continue
            props = {}
            parent = input_tag.parent
            classes = set(parent.get("class", [])) if parent else set()
            for class_name, class_props in rules:
                if class_name in classes:
                    props.update(class_props)
            if parent:
                for prop_name, value in re.findall(
                    r"([\w-]+)\s*:\s*([^;]+)", parent.get("style", "")
                ):
                    props[prop_name.lower()] = value.strip().lower()
            display = (props.get("display", "").split() or [""])[0]
            visibility = (props.get("visibility", "").split() or [""])[0]
            if display != "none" and visibility != "hidden":
                visible.append(name)

        if len(visible) != 1:
            raise RuntimeError(
                f"expected one visible {input_type} field, got {visible}"
            )
        return visible[0]

    def verify_email(
        self,
        email: str,
        proxy_attempts: int = 3,
        retries_per_proxy: int = 2,
        retry_delay: float = 10.0,
    ) -> CaptchaPage:
        last_url = LOGIN_URL
        total_attempts = 0
        for proxy_attempt in range(1, proxy_attempts + 1):
            for retry in range(1, retries_per_proxy + 1):
                total_attempts += 1
                print(
                    f"Email verification: proxy {proxy_attempt}/{proxy_attempts}, "
                    f"attempt {retry}/{retries_per_proxy}"
                )
                delay = retry_delay
                try:
                    return self._verify_email_once(email)
                except requests.HTTPError as exc:
                    response = exc.response
                    if response is None or response.status_code != 429:
                        raise
                    last_url = f"HTTP 429 from {response.url}"
                    retry_after = response.headers.get("Retry-After", "").strip()
                    if retry_after.isdigit():
                        delay = min(max(int(retry_after), retry_delay), 120)
                except (requests.RequestException, RuntimeError) as exc:
                    last_url = str(exc)

                if retry < retries_per_proxy:
                    print(
                        f"Current proxy attempt failed; retrying the same proxy "
                        f"in {delay:g} seconds..."
                    )
                    time.sleep(delay)

            if proxy_attempt < proxy_attempts:
                if self.proxy_api_url:
                    print("Current proxy exhausted; fetching a fresh proxy...")
                    self._rotate_proxy()
                else:
                    self.session.cookies.clear()

        raise RuntimeError(
            f"email verification failed after {total_attempts} attempts: {last_url}"
        )

    def _verify_email_once(self, email: str) -> CaptchaPage:
        page = self.session.get(
            LOGIN_URL,
            timeout=self.timeout,
            proxies=self.proxies or None,
        )
        page.raise_for_status()
        hidden = self._hidden(page.text)
        names = self._input_names(page.text, "text")
        if not names:
            raise RuntimeError("login page did not expose the rotating email fields")
        visible_name = self._visible_input_name(page.text, "text")

        payload = {name: "" for name in names}
        payload[visible_name] = email
        payload.update(hidden)
        payload["ResponseData"] = json.dumps(
            {name: payload.get(name, "") for name in names}, separators=(",", ":")
        )
        response = self.session.post(
            urljoin(BASE_URL, "/CHN/account/LoginSubmit"),
            data=payload,
            timeout=self.timeout,
            allow_redirects=True,
            proxies=self.proxies or None,
        )
        response.raise_for_status()
        if "/newcaptcha/logincaptcha" not in response.url.lower():
            raise RuntimeError(
                f"server returned {response.url}"
            )
        self._capture_response(response, "captcha_before_submit")
        return self._parse_captcha(response.url, response.text)

    @staticmethod
    def _parse_captcha(url: str, html: str) -> CaptchaPage:
        soup = BeautifulSoup(html, "html.parser")
        css = "\n".join(re.findall(r"<style[^>]*>([\s\S]*?)</style>", html, re.I))
        rules = []
        for class_name, declarations in re.findall(
            r"\.([A-Za-z_][\w-]*)\s*\{([^{}]*)\}", css
        ):
            props = {}
            for name, value in re.findall(r"([\w-]+)\s*:\s*([^;]+)", declarations):
                props[name.lower()] = value.strip().lower()
            rules.append((class_name, props))

        def computed_props(tag) -> dict[str, str]:
            props = {}
            classes = set(tag.get("class", []))
            for class_name, class_props in rules:
                if class_name in classes:
                    props.update(class_props)
            inline = tag.get("style", "")
            for name, value in re.findall(r"([\w-]+)\s*:\s*([^;]+)", inline):
                props[name.lower()] = value.strip().lower()
            return props

        def number_prop(props: dict[str, str], name: str) -> int:
            return int(re.sub(r"[^\d-]", "", props.get(name, "0")) or 0)

        candidates = []
        for image in soup.select("img.captcha-img"):
            parent = image.parent
            props = computed_props(parent)
            if props.get("display") == "none":
                continue
            image_id = re.search(r"Select\(['\"]([^'\"]+)", image.get("onclick", ""))
            source = image.get("src")
            if not image_id or not source:
                continue
            candidates.append(
                (
                    number_prop(props, "left"),
                    number_prop(props, "top"),
                    number_prop(props, "z-index"),
                    image_id.group(1),
                    unescape(source),
                )
            )

        visible = {}
        for candidate in candidates:
            key = candidate[:2]
            if key not in visible or candidate[2] > visible[key][2]:
                visible[key] = candidate
        ordered = [visible[key] for key in sorted(visible, key=lambda p: (p[1], p[0]))]
        image_ids = [item[3] for item in ordered]
        image_data_urls = [item[4] for item in ordered]
        target_candidates = []
        for text_node in soup.find_all(string=re.compile(r"select all boxes with number", re.I)):
            match = re.search(r"select all boxes with number\s+(\d+)", text_node, re.I)
            if not match:
                continue
            layer = text_node.parent
            while layer and layer is not soup:
                props = computed_props(layer)
                if "z-index" in props or props.get("position") == "absolute":
                    break
                layer = layer.parent
            props = computed_props(layer) if layer and layer is not soup else {}
            if props.get("display") == "none":
                continue
            target_candidates.append((number_prop(props, "z-index"), match.group(1)))
        targets = [max(target_candidates)[1]] if target_candidates else []
        if len(image_ids) != 9 or len(image_ids) != len(image_data_urls):
            raise RuntimeError(f"captcha parser expected 9 visible images, got {len(image_ids)}")
        return CaptchaPage(url, html, image_ids, image_data_urls, targets)

    def submit_login(
        self, captcha_page: CaptchaPage, password: str, selected_image_ids: Iterable[str]
    ) -> requests.Response:
        hidden = self._hidden(captcha_page.html)
        names = self._input_names(captcha_page.html, "password")
        if not names:
            raise RuntimeError("captcha page did not expose the rotating password fields")
        visible_name = self._visible_input_name(captcha_page.html, "password")
        payload = {name: "" for name in names}
        payload[visible_name] = password
        print(f"Using visible password field: {visible_name}")
        payload.update(hidden)
        selected = [value for value in selected_image_ids if value]
        payload["SelectedImages"] = ",".join(selected)
        payload["ResponseData"] = json.dumps(
            {name: payload.get(name, "") for name in names}, separators=(",", ":")
        )
        response = self.session.post(
            urljoin(BASE_URL, "/CHN/NewCaptcha/LoginCaptchaSubmit"),
            data=payload,
            timeout=self.timeout,
            allow_redirects=True,
            proxies=self.proxies or None,
        )
        self._capture_response(response, "login_submit_response")
        response.raise_for_status()
        response.session_cookies = self.session.cookies.get_dict()
        return response


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--selected-images",
        nargs="+",
        required=True,
        help="captcha image ids returned by the current verify_email() result",
    )
    args = parser.parse_args()
    email = os.environ["BLS_EMAIL"]
    password = os.environ["BLS_PASSWORD"]
    client = BLSLoginClient()
    captcha = client.verify_email(email)
    print(json.dumps({"captcha_url": captcha.url, "targets": captcha.targets, "image_ids": captcha.image_ids}))
    response = client.submit_login(captcha, password, args.selected_images)
    print(json.dumps({"status": response.status_code, "url": response.url}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
