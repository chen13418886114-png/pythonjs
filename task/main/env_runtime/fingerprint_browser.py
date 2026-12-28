"""Manage one disposable TgeBrowser fingerprint environment per task."""

from __future__ import annotations

import json
import os
import re
import secrets
import shutil
import socket
import subprocess
import threading
import time
import uuid
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path
from typing import Iterator
from urllib.parse import quote, unquote, urlsplit, urlunsplit

from curl_cffi import requests


_API_START_LOCK = threading.Lock()


@dataclass(frozen=True)
class FingerprintBrowserEnvironment:
    """A running TgeBrowser environment owned by exactly one task execution."""

    env_id: int
    browser_name: str
    debug_port: int
    cdp_endpoint: str
    created_at: float = 0.0
    profile_id: str | None = None


def parse_proxy(proxy_url: str) -> dict[str, object]:
    """Convert an authenticated proxy URL to the TgeBrowser proxy object."""
    parsed = urlsplit(proxy_url)
    if parsed.scheme not in {"http", "https", "socks5"}:
        raise ValueError(f"Unsupported proxy protocol: {parsed.scheme!r}")
    if not parsed.hostname or not parsed.port:
        raise ValueError("Proxy URL must include host and port")
    payload: dict[str, object] = {
        "protocol": "http" if parsed.scheme == "https" else parsed.scheme,
        "host": parsed.hostname,
        "port": parsed.port,
    }
    if parsed.username:
        payload["username"] = unquote(parsed.username)
    if parsed.password:
        payload["password"] = unquote(parsed.password)
    return payload


def rotate_sticky_proxy_session(proxy_url: str) -> str:
    """Replace a provider username's sticky session ID while preserving its endpoint."""
    parsed = urlsplit(proxy_url)
    username = unquote(parsed.username or "")
    if not username:
        return proxy_url
    alphabet = "abcdefghijklmnopqrstuvwxyz0123456789"
    session_id = "".join(secrets.choice(alphabet) for _ in range(8))
    username, replacements = re.subn(
        r"(?i)([-_]session[-_])[A-Za-z0-9]+",
        lambda match: f"{match.group(1)}{session_id}",
        username,
        count=1,
    )
    if not replacements:
        return proxy_url
    password = unquote(parsed.password or "")
    auth = quote(username, safe="")
    if parsed.password is not None:
        auth += ":" + quote(password, safe="")
    host = parsed.hostname or ""
    if ":" in host and not host.startswith("["):
        host = f"[{host}]"
    netloc = f"{auth}@{host}"
    if parsed.port is not None:
        netloc += f":{parsed.port}"
    return urlunsplit((parsed.scheme, netloc, parsed.path, parsed.query, parsed.fragment))


def reserve_debug_port() -> int:
    """Ask Windows for a currently unused localhost TCP port."""
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


class TgeBrowserClient:
    """Small client for TgeBrowser's documented local automation API."""

    def __init__(self, base_url: str, api_token: str, timeout: float = 60) -> None:
        '''初始化本地 API 地址、访问令牌和自动启动配置。'''

        if not api_token.strip():
            raise ValueError("TGEBROWSER_TOKEN is required")
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self.auto_start = os.getenv("TGEBROWSER_AUTO_START", "1").strip().lower() not in {
            "0", "false", "no", "off",
        }
        self.launch_path = os.getenv(
            "TGEBROWSER_LAUNCH_PATH",
            r"C:\ProgramData\Microsoft\Windows\Start Menu\Programs\TgeBrowser.lnk",
        ).strip()
        default_cache_root = (
            Path(os.getenv("APPDATA", "")) / "TgeBrowser" / "browser-cache"
        )
        self.cache_root = Path(os.getenv(
            "TGEBROWSER_CACHE_ROOT", str(default_cache_root)
        )).expanduser()
        self.headers = {
            "Authorization": f"Bearer {api_token.strip()}",
            "Content-Type": "application/json",
        }

    def _api_listening(self) -> bool:
        """Return whether the configured local TgeBrowser API port accepts TCP."""
        parsed = urlsplit(self.base_url)
        host = parsed.hostname or "127.0.0.1"
        port = parsed.port or (443 if parsed.scheme == "https" else 80)
        try:
            with socket.create_connection((host, port), timeout=1.0):
                return True
        except OSError:
            return False

    def ensure_api_ready(self) -> None:
        """Launch TgeBrowser through its Windows shortcut when its API is offline."""
        if self._api_listening():
            return
        if not self.auto_start:
            raise ConnectionError(f"TgeBrowser API is not listening: {self.base_url}")
        with _API_START_LOCK:
            if self._api_listening():
                return
            launch_path = Path(self.launch_path)
            if not launch_path.exists():
                raise FileNotFoundError(f"TgeBrowser launch entry does not exist: {launch_path}")
            subprocess.Popen(
                ["explorer.exe", str(launch_path)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
            )
            deadline = time.monotonic() + min(max(self.timeout, 20), 90)
            while time.monotonic() < deadline:
                if self._api_listening():
                    return
                time.sleep(0.5)
        raise TimeoutError(f"TgeBrowser API did not start: {self.base_url}")

    def _post(self, path: str, payload: dict[str, object]) -> dict[str, object]:
        '''调用会创建、启动、停止或删除环境的 TgeBrowser 写接口。'''

        self.ensure_api_ready()
        response = requests.post(
            f"{self.base_url}{path}",
            headers=self.headers,
            json=payload,
            timeout=self.timeout,
        )
        response.raise_for_status()
        result = response.json()
        if not isinstance(result, dict) or not result.get("success"):
            message = result.get("message") if isinstance(result, dict) else response.text
            raise RuntimeError(f"TgeBrowser {path} failed: {message}")
        return result

    def _get(self, path: str, params: dict[str, object]) -> dict[str, object]:
        """Call one read-only TgeBrowser API endpoint."""
        self.ensure_api_ready()
        response = requests.get(
            f"{self.base_url}{path}", headers=self.headers, params=params, timeout=self.timeout
        )
        response.raise_for_status()
        result = response.json()
        if not isinstance(result, dict) or not result.get("success"):
            message = result.get("message") if isinstance(result, dict) else response.text
            raise RuntimeError(f"TgeBrowser {path} failed: {message}")
        return result

    def proxy_by_user_index(self, user_index: int) -> dict[str, object]:
        """Return a proxy from TgeBrowser's own-proxy list by its visible number."""
        result = self._get("/api/proxies/list", {"current": 1, "pageSize": 1000})
        rows = result.get("data")
        if isinstance(rows, dict):
            rows = rows.get("list")
        if not isinstance(rows, list):
            raise RuntimeError("TgeBrowser proxy list response has an unknown shape")
        for row in rows:
            if isinstance(row, dict) and int(row.get("userIndex") or 0) == user_index:
                return row
        raise RuntimeError(f"TgeBrowser proxy number {user_index} was not found")

    def list_environments(self) -> list[dict[str, object]]:
        """Return every environment known by TgeBrowser, including manual ones."""
        rows: list[dict[str, object]] = []
        current = 1
        page_size = 1000
        while True:
            result = self._get(
                "/api/browser/list",
                {"current": current, "pageSize": page_size},
            )
            data = result.get("data")
            if not isinstance(data, dict):
                raise RuntimeError("TgeBrowser browser list response has an unknown shape")
            page_rows = data.get("list")
            if not isinstance(page_rows, list):
                raise RuntimeError("TgeBrowser browser list has no list field")
            rows.extend(item for item in page_rows if isinstance(item, dict))
            total = int(data.get("total") or len(rows))
            if len(rows) >= total or not page_rows:
                return rows
            current += 1

    def _profile_cache_path(self, profile_id: str) -> Path:
        """Resolve one exact profile cache path and reject paths outside cache_root."""
        normalized = str(profile_id or "").strip().casefold()
        if not re.fullmatch(r"[0-9a-f]{32}", normalized):
            raise ValueError(f"Invalid TgeBrowser profile ID: {profile_id!r}")
        root = self.cache_root.resolve()
        target = (root / f"chrome_{normalized}").resolve()
        if target.parent != root or not re.fullmatch(
            r"chrome_[0-9a-f]{32}", target.name.casefold()
        ):
            raise RuntimeError(f"Unsafe TgeBrowser cache path: {target}")
        return target

    def _delete_profile_cache(self, profile_id: str | None) -> int:
        """Delete one verified cache directory and return its previous byte count."""
        if not profile_id:
            return 0
        target = self._profile_cache_path(profile_id)
        if not target.exists():
            return 0
        size = sum(
            item.stat().st_size
            for item in target.rglob("*")
            if item.is_file()
        )
        shutil.rmtree(target)
        return size

    def _cache_idle_seconds(self, profile_id: str) -> float | None:
        """缓存目录的闲置时长；目录不存在时返回 None（环境记录已无缓存）。"""
        normalized = str(profile_id or "").strip().casefold()
        if not normalized:
            return None
        try:
            return max(0.0, time.time() - (self.cache_root / f"chrome_{normalized}").stat().st_mtime)
        except OSError:
            return None

    def cleanup_orphaned_environments(
        self,
        *,
        keep_env_ids: set[int] | frozenset[int] = frozenset(),
        min_age_seconds: float = 600,
        name_prefix: str = "main-",
    ) -> dict[str, int]:
        """删除 TgeBrowser 数据库中已无账户认领的 main-* 环境及其缓存目录。

        destroy_persistent 偶发失败（本地 API 断连）会把环境记录永久留在数据库里，
        此后 cleanup_orphaned_cache 会把对应缓存误判为活跃而永不删除。这里按
        envId 与本地在册账户比对，配合缓存目录闲置时长做兜底清扫。
        """
        result = {"scanned_count": 0, "deleted_count": 0, "failed_count": 0, "freed_bytes": 0}
        for item in self.list_environments():
            name = str(item.get("browserName") or "")
            if not name.startswith(name_prefix):
                continue
            result["scanned_count"] += 1
            try:
                env_id = int(item.get("envId") or 0)
            except (TypeError, ValueError):
                continue
            if env_id <= 0 or env_id in keep_env_ids:
                continue
            profile_id = str(item.get("profileId") or "").strip().casefold()
            idle = self._cache_idle_seconds(profile_id)
            # 缓存仍在被写入说明浏览器还活着；无缓存目录则视为已废弃
            if idle is not None and idle < max(0.0, min_age_seconds):
                continue
            try:
                try:
                    self.stop(env_id)
                except Exception:
                    pass
                self.delete(env_id)
                result["deleted_count"] += 1
                print(f"[TGE CLEANUP] 已删除孤儿环境 env_id={env_id} profile={profile_id}", flush=True)
            except Exception as exc:
                result["failed_count"] += 1
                print(f"[TGE CLEANUP] env_id={env_id} 删除失败：{exc}", flush=True)
                continue
            try:
                result["freed_bytes"] += self._delete_profile_cache(profile_id)
            except Exception:
                pass
        return result

    def cleanup_orphaned_cache(
        self,
        *,
        min_age_seconds: float = 600,
        fallback_active_profile_ids: set[str] | frozenset[str] | None = None,
    ) -> dict[str, int]:
        """Remove cache folders absent from the TgeBrowser environment database.

        本地 API 不可用时，可用 fallback_active_profile_ids（来自本地 state 文件）兜底；
        该模式更保守，要求缓存闲置超过 2 倍阈值才删除。
        """
        api_ok = False
        try:
            active_profile_ids = {
                str(item.get("profileId") or "").strip().casefold()
                for item in self.list_environments()
                if str(item.get("profileId") or "").strip()
            }
            api_ok = True
        except Exception:
            if fallback_active_profile_ids is None:
                raise
            active_profile_ids = {
                str(item).strip().casefold()
                for item in fallback_active_profile_ids
                if str(item).strip()
            }
        age_threshold = max(0.0, min_age_seconds) * (1 if api_ok else 2)
        root = self.cache_root.resolve()
        if not root.exists():
            return {"deleted_count": 0, "freed_bytes": 0, "active_count": len(active_profile_ids)}
        now = time.time()
        deleted_count = 0
        freed_bytes = 0
        for candidate in root.iterdir():
            if not candidate.is_dir() or not re.fullmatch(
                r"chrome_[0-9a-f]{32}", candidate.name.casefold()
            ):
                continue
            profile_id = candidate.name[7:].casefold()
            if profile_id in active_profile_ids:
                continue
            if now - candidate.stat().st_mtime < age_threshold:
                continue
            try:
                freed_bytes += self._delete_profile_cache(profile_id)
                deleted_count += 1
            except OSError as exc:
                print(f"[TGE CLEANUP] 缓存 {candidate.name} 删除失败：{exc}", flush=True)
        return {
            "deleted_count": deleted_count,
            "freed_bytes": freed_bytes,
            "active_count": len(active_profile_ids),
        }

    def proxy_url_by_user_index(self, user_index: int) -> str:
        """Build an authenticated URL usable by the protocol client."""
        proxy = self.proxy_by_user_index(user_index)
        protocol = str(proxy.get("protocol") or "http").lower()
        host = str(proxy.get("host") or "").strip()
        port = int(proxy.get("port") or 0)
        if not host or not port:
            raise RuntimeError(f"TgeBrowser proxy number {user_index} has no endpoint")
        username = str(proxy.get("username") or "")
        password = str(proxy.get("password") or "")
        auth = ""
        if username:
            auth = quote(username, safe="")
            if password:
                auth += ":" + quote(password, safe="")
            auth += "@"
        return f"{protocol}://{auth}{host}:{port}"

    def create(
        self,
        task_id: str,
        proxy_url: str,
        start_url: str,
        fingerprint: dict[str, object] | None = None,
    ) -> tuple[int, str]:
        """Create a new isolated Windows fingerprint with this task's fresh proxy."""
        browser_name = f"main-{task_id}-{uuid.uuid4().hex[:8]}"
        result = self._post("/api/browser/create", {
            "browserName": browser_name,
            "remark": f"Disposable visa task environment for {task_id}",
            "proxy": parse_proxy(proxy_url),
            "fingerprint": fingerprint if fingerprint is not None else {
                "os": "Windows",
                "platformVersion": 11,
                "kernel": "146",
                "userAgent": (
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                    "AppleWebKit/537.36 (KHTML, like Gecko) "
                    "Chrome/146.0.0.0 Safari/537.36"
                ),
                "randomFingerprint": False,
                "webrtc": "replace",
                "resolution": "1920x1080",
                "windowWidth": 1280,
                "windowHeight": 900,
                "ram": 8,
                "cpu": 8,
                "languageBaseIp": True,
                "uiLanguageBaseIp": True,
                "timezoneBaseIp": True,
                "geolocationBaseIp": True,
                "canvas": True,
                "audioContext": True,
                "speechVoices": True,
                "clientRects": True,
                "hardwareAcceleration": True,
                "disableSandbox": False,
                "deviceMedia": True,
                "doNotTrack": False,
                "syncCookies": False,
                "disableGoogleTranslate": True,
                "disableSavePasswordPrompt": True,
                "disableNotifications": True,
            },
            "startInfo": {
                "startPage": {"mode": "custom", "value": [start_url]},
                "otherConfig": {
                    "openConfigPage": False,
                    "checkPage": False,
                    "extensionTab": False,
                },
            },
        })
        data = result.get("data")
        if not isinstance(data, dict) or not data.get("envId"):
            raise RuntimeError("TgeBrowser create response is missing envId")
        return int(data["envId"]), browser_name

    def start(self, env_id: int, browser_name: str) -> FingerprintBrowserEnvironment:
        """Start an environment and return its CDP endpoint."""
        debug_port = reserve_debug_port()
        result = self._post("/api/browser/start", {"envId": env_id, "port": debug_port})
        data = result.get("data")
        if not isinstance(data, dict):
            raise RuntimeError("TgeBrowser start response is missing data")
        endpoint = str(data.get("ws") or "").strip()
        if not endpoint:
            endpoint = f"http://127.0.0.1:{int(data.get('port') or debug_port)}"
        profile_id = str(data.get("profileId") or "").strip() or None
        if profile_id is None:
            try:
                profile_id = next(
                    (
                        str(item.get("profileId") or "").strip()
                        for item in self.list_environments()
                        if int(item.get("envId") or 0) == env_id
                    ),
                    "",
                ) or None
            except Exception:
                profile_id = None
        return FingerprintBrowserEnvironment(
            env_id=env_id,
            browser_name=browser_name,
            debug_port=int(data.get("port") or debug_port),
            cdp_endpoint=endpoint,
            created_at=time.time(),
            profile_id=profile_id,
        )

    def ensure_persistent(
        self,
        state_file: Path,
        task_id: str,
        proxy_url: str,
        start_url: str,
        ttl: float,
        fingerprint: dict[str, object] | None = None,
    ) -> FingerprintBrowserEnvironment:
        """Reuse one account browser for its TTL, creating it only when expired."""
        existing = self.load_state(state_file)
        if existing and time.time() - existing.created_at < ttl:
            try:
                self.wait_until_ready(existing, timeout=6)
                return existing
            except TimeoutError:
                try:
                    restarted = self.start(existing.env_id, existing.browser_name)
                    environment = FingerprintBrowserEnvironment(
                        restarted.env_id,
                        restarted.browser_name,
                        restarted.debug_port,
                        restarted.cdp_endpoint,
                        existing.created_at,
                        restarted.profile_id or existing.profile_id,
                    )
                    self.wait_until_ready(environment)
                    self.save_state(state_file, environment)
                    return environment
                except Exception:
                    self.destroy_persistent(state_file)
        elif existing:
            self.destroy_persistent(state_file)

        env_id, browser_name = self.create(task_id, proxy_url, start_url, fingerprint)
        environment = self.start(env_id, browser_name)
        self.wait_until_ready(environment)
        self.save_state(state_file, environment)
        return environment

    def destroy_persistent(self, state_file: Path) -> None:
        """Stop and permanently delete the browser recorded for one account."""
        existing = self.load_state(state_file)
        if existing is None:
            return

        profile_id = existing.profile_id
        listing_succeeded = False
        environment_exists = True
        try:
            environments = self.list_environments()
            listing_succeeded = True
            environment = next(
                (
                    item for item in environments
                    if int(item.get("envId") or 0) == existing.env_id
                ),
                None,
            )
            environment_exists = environment is not None
            if environment is not None:
                profile_id = profile_id or str(environment.get("profileId") or "").strip() or None
        except Exception:
            environment_exists = True

        if environment_exists:
            try:
                self.stop(existing.env_id)
            except Exception:
                # 已停止的环境会拒绝 stop，但仍应继续永久删除。
                pass
            last_error: Exception | None = None
            for attempt in range(3):
                try:
                    self.delete(existing.env_id)
                    last_error = None
                    break
                except Exception as exc:
                    last_error = exc
                    if attempt < 2:
                        time.sleep(1.0 * (attempt + 1))
            if last_error is not None:
                raise RuntimeError(
                    f"TgeBrowser environment {existing.env_id} could not be deleted after 3 attempts"
                ) from last_error

            if listing_succeeded:
                for attempt in range(10):
                    remaining = self.list_environments()
                    if not any(
                        int(item.get("envId") or 0) == existing.env_id
                        for item in remaining
                    ):
                        break
                    if attempt < 9:
                        time.sleep(0.5)
                else:
                    raise RuntimeError(
                        f"TgeBrowser environment {existing.env_id} still exists after delete"
                    )

        self._delete_profile_cache(profile_id)
        state_file.unlink(missing_ok=True)

    @staticmethod
    def save_state(path: Path, environment: FingerprintBrowserEnvironment) -> None:
        '''保存环境编号和 CDP 端点，供同一账户在生命周期内复用。'''

        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps({
            "env_id": environment.env_id,
            "browser_name": environment.browser_name,
            "debug_port": environment.debug_port,
            "cdp_endpoint": environment.cdp_endpoint,
            "created_at": environment.created_at,
            "profile_id": environment.profile_id,
        }, ensure_ascii=False, indent=2), encoding="utf-8")

    @staticmethod
    def load_state(path: Path) -> FingerprintBrowserEnvironment | None:
        '''读取已保存的指纹浏览器环境；损坏或缺失时返回空值。'''

        if not path.exists():
            return None
        try:
            return FingerprintBrowserEnvironment(**json.loads(path.read_text(encoding="utf-8")))
        except (OSError, TypeError, ValueError, json.JSONDecodeError):
            return None

    def wait_until_ready(self, environment: FingerprintBrowserEnvironment, timeout: float = 60) -> None:
        """Wait until the documented CDP version endpoint is reachable."""
        deadline = time.monotonic() + timeout
        version_url = f"http://127.0.0.1:{environment.debug_port}/json/version"
        last_error: Exception | None = None
        while time.monotonic() < deadline:
            try:
                response = requests.get(version_url, timeout=4)
                if response.status_code == 200:
                    return
            except Exception as exc:
                last_error = exc
            time.sleep(0.5)
        raise TimeoutError(f"TgeBrowser CDP port did not become ready: {last_error}")

    def stop(self, env_id: int) -> None:
        """Stop a running environment."""
        self._post("/api/browser/stop", {"envId": env_id})

    def delete(self, env_id: int) -> None:
        """Permanently delete an environment and its browser data."""
        self._post("/api/browser/delete", {"envId": env_id, "permanent": True})

    @contextmanager
    def task_environment(
        self,
        task_id: str,
        proxy_url: str,
        start_url: str,
    ) -> Iterator[FingerprintBrowserEnvironment]:
        """Create/start once, then always stop and permanently delete at task end."""
        env_id: int | None = None
        try:
            env_id, browser_name = self.create(task_id, proxy_url, start_url)
            environment = self.start(env_id, browser_name)
            self.wait_until_ready(environment)
            yield environment
        finally:
            if env_id is not None:
                try:
                    self.stop(env_id)
                except Exception:
                    pass
                self.delete(env_id)
                self._delete_profile_cache(
                    environment.profile_id if "environment" in locals() else None
                )
