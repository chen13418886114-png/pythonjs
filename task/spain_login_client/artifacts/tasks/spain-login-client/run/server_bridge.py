from __future__ import annotations

import base64
import hashlib
import json
from pathlib import Path
from typing import Any

import requests


SERVER_BASE_URL = 'http://47.113.118.10'
SERVER_COUNTRY = '西班牙'
REQUEST_TIMEOUT = 30

WECOM_WEBHOOKS = {
    'default': 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799',
    'lin001': 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799',
    'gaoyue001': 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=2c40c96f-72e3-4e28-ac80-4feb21bd5585',
    'zechao001': 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=cd5a3554-973f-43cb-b2b8-f66fc9046705',
    'jiapei001': 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=72d7ba00-f803-437b-bc41-e46f9a9abf01',
}


class ServerBridge:
    def __init__(self, base_url: str = SERVER_BASE_URL, timeout: int = REQUEST_TIMEOUT):
        self.base_url = base_url.rstrip('/')
        self.timeout = timeout
        self.session = requests.Session()

    def _post(self, path: str, *, data: dict[str, Any]) -> requests.Response:
        response = self.session.post(
            f'{self.base_url}{path}',
            data=data,
            timeout=self.timeout,
            headers={
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
            },
        )
        response.raise_for_status()
        return response

    def fetch_records(self, country: str = SERVER_COUNTRY) -> list[dict[str, Any]]:
        countries = (country, 'Spain') if country != 'Spain' else (country,)
        for current_country in countries:
            response = self._post('/auto/auto/list1', data={'country': current_country})
            rows = list(response.json().get('rows') or [])
            if rows:
                return rows
        return []

    def fetch_account(self, account: str | None) -> dict[str, Any]:
        response = self._post(
            '/account/account/getOne',
            data={'county': SERVER_COUNTRY, 'account': account or ''},
        )
        rows = list(response.json().get('rows') or [])
        if not rows:
            raise RuntimeError(f'no server account found for {account!r}')
        return dict(rows[0])

    def update_record(self, record_id: Any, **fields: Any) -> None:
        data = {'id': record_id}
        data.update({key: value for key, value in fields.items() if value is not None})
        self._post('/auto/auto/edit', data=data)

    def upload_file(self, path: str | Path) -> str:
        file_path = Path(path)
        with file_path.open('rb') as stream:
            response = self.session.post(
                f'{self.base_url}/common/upload',
                files={'file': (file_path.name, stream)},
                timeout=self.timeout,
            )
        response.raise_for_status()
        result = response.json()
        url = str(result.get('url') or '').strip()
        if not url:
            raise RuntimeError(f'file upload did not return a URL: {result}')
        return url

    def download_photo(self, url: str, path: str | Path) -> Path:
        output = Path(path)
        output.parent.mkdir(parents=True, exist_ok=True)
        response = self.session.get(
            url,
            timeout=self.timeout,
            headers={
                'User-Agent': (
                    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
                    'AppleWebKit/537.36 Chrome/124 Safari/537.36'
                )
            },
        )
        response.raise_for_status()
        output.write_bytes(response.content)
        return output

    @staticmethod
    def _webhook(user_name: str) -> str:
        return WECOM_WEBHOOKS.get(user_name, WECOM_WEBHOOKS['default'])

    def send_wecom_text(self, user_name: str, message: str) -> None:
        response = self.session.post(
            self._webhook(user_name),
            json={'msgtype': 'text', 'text': {'content': message}},
            timeout=self.timeout,
        )
        response.raise_for_status()
        result = response.json()
        if int(result.get('errcode') or 0) != 0:
            raise RuntimeError(f'WeCom text send failed: {result}')

    def send_wecom_image(self, user_name: str, image_path: str | Path) -> None:
        image = Path(image_path).read_bytes()
        payload = {
            'msgtype': 'image',
            'image': {
                'base64': base64.b64encode(image).decode('ascii'),
                'md5': hashlib.md5(image).hexdigest(),
            },
        }
        response = self.session.post(
            self._webhook(user_name),
            data=json.dumps(payload),
            headers={'Content-Type': 'application/json'},
            timeout=self.timeout,
        )
        response.raise_for_status()
        result = response.json()
        if int(result.get('errcode') or 0) != 0:
            raise RuntimeError(f'WeCom image send failed: {result}')
