"""getTokenClassMyT.py 的「一次性指纹环境」适配层。

原文件一行都不改：本模块继承 ``getTokenClassMyT.getTokenClass``，
只替换浏览器环境的创建/启动/销毁方式，其它业务逻辑（getPox /
test_proxy_ip / CF 处理 / 抓 token / getCf / getToken / createdAccount
等）全部沿用原类。

当前策略：
    * 不再调用 GET /api/browser/list（既不列举已有环境池，也不在删除时
      查库确认），环境数量完全由本模块自己的队列文件统计。
    * 同一个账户永远用同一个浏览器环境：账户键沿用原文件的
      ``self.md5_hash``（userName 的 MD5）。首次遇到该账户才 create
      一个全新指纹环境（完整 fingerprint 参数，对齐
      fingerprint_browser.py:create）；之后复用同一个 envId，只更新代理
      与起始页（POST /api/browser/update），再 start。
    * 用完不立即删除；队列里未删除的环境数超过 12 个时，删掉最早创建的
      前 10 个（FIFO）：删环境 + 删 chrome_<profileId> 缓存 + 删本地 state，
      同时解绑指向这些环境的账户（下次这些账户会重新建环境）。
    * 删除动作沿用 fingerprint_browser.py:destroy_persistent 的
      stop -> delete(permanent=True) 3 次重试 -> 删 profile 缓存 -> 删 state，
      只是不再依赖列表接口做存在性/消失确认。

本地状态文件（tge_env_cache/ 下，跨进程重启保留）：
    env_queue.json        按创建顺序排列、尚未删除的环境
    account_env_map.json  账户 md5 -> 环境记录（同账户复用的依据）
    cleanup_failed.json   删除失败的环境，--cleanup-all 可兜底重试

切换方式（mainAllProcessMyT.py 只需改一行 import）：
    from getTokenClassMyT_tge import getTokenClass

可选环境变量：
    TGE_API_BASE                 默认 http://127.0.0.1:50326
    TGE_API_TOKEN                默认沿用原文件的 tokenKey
    TGE_STATE_DIR                默认本目录下的 tge_env_cache/
    TGE_DRIVER_PATH              /api/browser/start 未返回 driver 时的兜底路径
    TGE_LAUNCH_PATH              TgeBrowser 快捷方式，用于 API 未启动时自动拉起
    TGE_AUTO_START               默认 1；置 0 禁用自动拉起

    TGE_REUSE_PER_ACCOUNT        默认 1：同一账户复用同一环境；置 0 则每次新建
    TGE_QUEUE_LIMIT              默认 12：队列超过这个数才触发批量删除
    TGE_QUEUE_DELETE_COUNT       默认 10：每次删队列头部这么多个
    TGE_DELETE_AFTER_USE         默认 0：置 1 恢复「每次用完立即删」的旧行为
                                 （注意：开启后账户复用会失效）

    TGE_CACHE_ROOT               TgeBrowser 缓存根目录，默认
                                 %APPDATA%/TgeBrowser/browser-cache
                                 （也兼容 TGEBROWSER_CACHE_ROOT）
    TGE_ORPHAN_CACHE_MIN_AGE     孤立缓存最小存活秒数，默认 600
    TGE_CLEAN_ORPHANS_ON_START   默认 0；置 1 时实例化后按本地队列清孤立缓存
    TGE_PROFILE_ROOT             可选：额外的旧式 profile 根目录
    TGE_CLEAN_PROFILE            默认 0；置 1 才清理 PROFILE_ROOT/env_<id>
"""

from __future__ import annotations

import argparse
import json
import os
import random
import re
import shutil
import socket
import subprocess
import threading
import time
import uuid
from pathlib import Path
from urllib.parse import unquote, urlsplit

from curl_cffi import requests

import getTokenClassMyT as base

API_BASE = os.getenv("TGE_API_BASE", "http://127.0.0.1:50326").rstrip("/")
API_TOKEN = os.getenv("TGE_API_TOKEN", base.tokenKey).strip()
STATE_DIR = Path(
    os.getenv("TGE_STATE_DIR", str(Path(__file__).with_name("tge_env_cache")))
)
DRIVER_FALLBACK = os.getenv("TGE_DRIVER_PATH", "").strip()
LAUNCH_PATH = os.getenv(
    "TGE_LAUNCH_PATH",
    r"C:\ProgramData\Microsoft\Windows\Start Menu\Programs\TgeBrowser.lnk",
).strip()
AUTO_START = os.getenv("TGE_AUTO_START", "1").strip().lower() not in {
    "0", "false", "no", "off",
}

# 队列阈值：超过 QUEUE_LIMIT 就删队列头部 QUEUE_DELETE_COUNT 个。
QUEUE_LIMIT = max(1, int(os.getenv("TGE_QUEUE_LIMIT", "12") or 12))
QUEUE_DELETE_COUNT = max(1, int(os.getenv("TGE_QUEUE_DELETE_COUNT", "10") or 10))
DELETE_AFTER_USE = os.getenv("TGE_DELETE_AFTER_USE", "0").strip().lower() in {
    "1", "true", "yes", "on",
}
REUSE_PER_ACCOUNT = os.getenv("TGE_REUSE_PER_ACCOUNT", "1").strip().lower() not in {
    "0", "false", "no", "off",
}

_appdata = os.getenv("APPDATA", "").strip()
_default_cache_root = (
    Path(_appdata) if _appdata else Path.home() / "AppData" / "Roaming"
) / "TgeBrowser" / "browser-cache"
CACHE_ROOT = Path(
    os.getenv(
        "TGE_CACHE_ROOT",
        os.getenv("TGEBROWSER_CACHE_ROOT", str(_default_cache_root)),
    )
).expanduser()
ORPHAN_MIN_AGE_SECONDS = float(os.getenv("TGE_ORPHAN_CACHE_MIN_AGE", "600") or 600)
CLEAN_ORPHANS_ON_START = os.getenv(
    "TGE_CLEAN_ORPHANS_ON_START", "0"
).strip().lower() in {"1", "true", "yes", "on"}

PROFILE_ROOT_RAW = os.getenv("TGE_PROFILE_ROOT", "").strip()
PROFILE_ROOT = Path(PROFILE_ROOT_RAW) if PROFILE_ROOT_RAW else None
CLEAN_PROFILE = os.getenv("TGE_CLEAN_PROFILE", "0").strip().lower() in {
    "1", "true", "yes", "on",
}

_QUEUE_LOCK = threading.RLock()
_THREAD = threading.local()

# 与原文件 update_browser() 的选点逻辑保持一致，只是不再用于 update 请求。
_CONSULAR_CODES = ['che', 'aut', 'cze', 'nor', 'isl', 'prt', 'hrv', 'swe', 'hun', 'dnk', 'fin']
_COUNTRY_CODES = ['chn']

# 与 fingerprint_browser.py:create() 完全一致的指纹参数。
FINGERPRINT = {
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
}


def _headers() -> dict[str, str]:
    return {
        "Authorization": f"Bearer {API_TOKEN}",
        "Content-Type": "application/json",
    }


def _ensure_api_ready() -> None:
    """API 端口不通时，用快捷方式自动拉起 TgeBrowser 客户端。"""
    parsed = urlsplit(API_BASE)
    host = parsed.hostname or "127.0.0.1"
    port = parsed.port or (443 if parsed.scheme == "https" else 80)

    def listening() -> bool:
        try:
            with socket.create_connection((host, port), timeout=0.5):
                return True
        except OSError:
            return False

    if listening():
        return
    if not AUTO_START:
        raise ConnectionError(f"TgeBrowser API 未启动: {API_BASE}")
    if not Path(LAUNCH_PATH).exists():
        raise FileNotFoundError(f"TgeBrowser 快捷方式不存在: {LAUNCH_PATH}")
    subprocess.Popen(
        ["explorer.exe", LAUNCH_PATH],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )
    deadline = time.monotonic() + 45
    while time.monotonic() < deadline:
        if listening():
            return
        time.sleep(0.5)
    raise TimeoutError(f"TgeBrowser API 启动超时: {API_BASE}")


def _check_response(path: str, result: object, raw_text: str = "") -> dict[str, object]:
    """兼容两种 API 返回：带 success 字段的（新版）与不带 success 的（原文件）。"""
    if not isinstance(result, dict):
        raise RuntimeError(f"{path} 返回的不是 JSON 对象: {str(result)[:300]}")
    if "success" in result and not result.get("success"):
        message = result.get("message") or raw_text
        raise RuntimeError(f"{path} 返回失败: {str(message)[:300]}")
    return result


def _post(
    path: str,
    payload: dict[str, object],
    timeout: int = 30,
    *,
    auto_start: bool = True,
) -> dict[str, object]:
    """调用 TgeBrowser 写接口（本模块不再发出任何 GET 请求）。

    删除类操作传 auto_start=False：API 已经关掉时快速失败即可，
    不必为了一次清理把 TgeBrowser 客户端重新拉起来。
    """
    if auto_start:
        _ensure_api_ready()
    response = requests.post(
        f"{API_BASE}{path}", headers=_headers(), json=payload, timeout=timeout
    )
    if getattr(response, "status_code", 200) >= 400:
        raise RuntimeError(f"{path} HTTP {response.status_code}: {response.text[:300]}")
    return _check_response(path, response.json(), response.text)


def _make_visa_url() -> str:
    """沿用原 update_browser() 的 URL 生成规则。"""
    cl_code = random.choice(_CONSULAR_CODES)
    il_code = random.choice(_COUNTRY_CODES)
    lang = random.choice(base.languageList)
    return f"https://visa.vfsglobal.com/{il_code}/{lang}/{cl_code}/login"


def _proxy_payload(host_field: str, port: object) -> dict[str, object]:
    """把原文件 split 出来的 ip / port 还原成 create 接口要的 proxy 对象。"""
    host = str(host_field).strip()
    username = password = None
    if "@" in host:
        auth, host = host.rsplit("@", 1)
        if ":" in auth:
            username, password = auth.split(":", 1)
        else:
            username = auth
        username = unquote(username)
        if password is not None:
            password = unquote(password)
    payload: dict[str, object] = {
        "protocol": "http",
        "host": host,
        "port": int(port),
    }
    if username:
        payload["username"] = username
    if password:
        payload["password"] = password
    return payload


def _profile_id_from(data: object) -> str | None:
    """从 create / start 响应里取 profileId（不再通过列表接口补查）。"""
    if not isinstance(data, dict):
        return None
    return str(data.get("profileId") or "").strip() or None


def create_environment(
    task_id: str,
    proxy: dict[str, object],
    start_url: str,
) -> tuple[int, str, str | None]:
    """每次都新建一个独立指纹环境（等同于 fingerprint_browser.py:create）。"""
    browser_name = f"vfs-{task_id}-{uuid.uuid4().hex[:8]}"
    result = _post("/api/browser/create", {
        "browserName": browser_name,
        "remark": f"Disposable VFS token environment for {task_id}",
        "proxy": proxy,
        "fingerprint": dict(FINGERPRINT),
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
        raise RuntimeError(f"create 响应缺少 envId: {str(result)[:300]}")
    return int(data["envId"]), browser_name, _profile_id_from(data)


def start_environment(env_id: int, port: int) -> dict[str, object]:
    """启动环境（保留原文件 --incognito 参数）。"""
    return _post("/api/browser/start", {
        "envId": env_id,
        "args": ["--incognito"],
        "port": int(port),
    })


def update_environment_proxy(
    env_id: int,
    browser_name: str | None,
    proxy: dict[str, object],
    start_url: str,
) -> dict[str, object]:
    """复用已有环境时只更新代理与起始页（沿用原 update_browser 的 payload）。

    不传 fingerprint，避免把已固定的指纹重置掉；browserName 用本模块记录
    的原名，而不是原文件硬编码的「可用2」。
    """
    return _post("/api/browser/update", {
        "browserName": browser_name or f"vfs-{env_id}",
        "envId": env_id,
        "proxy": proxy,
        "startInfo": {
            "startPage": {"mode": "custom", "value": [start_url]},
            "otherConfig": {
                "openConfigPage": False,
                "checkPage": False,
                "extensionTab": False,
            },
        },
    })


# ---------------------------------------------------------------------------
# 环境队列：完全由本模块统计，不请求 /api/browser/list
# ---------------------------------------------------------------------------

def _queue_file() -> Path:
    return STATE_DIR / "env_queue.json"


def _failed_file() -> Path:
    return STATE_DIR / "cleanup_failed.json"


def _account_map_file() -> Path:
    return STATE_DIR / "account_env_map.json"


def load_account_map() -> dict[str, dict[str, object]]:
    """读取「账户 md5 -> 环境」映射（调用方持有 _QUEUE_LOCK）。"""
    path = _account_map_file()
    if not path.exists():
        return {}
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    accounts = payload.get("accounts") if isinstance(payload, dict) else None
    if not isinstance(accounts, dict):
        return {}
    return {str(k): v for k, v in accounts.items() if isinstance(v, dict)}


def _write_account_map(accounts: dict[str, dict[str, object]]) -> None:
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    path = _account_map_file()
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(json.dumps({
        "updated_at": time.time(),
        "accounts": accounts,
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, path)


def account_env_for(account_key: str) -> dict[str, object] | None:
    """查该账户已绑定的环境；不存在则返回 None（需要新建）。"""
    with _QUEUE_LOCK:
        return load_account_map().get(str(account_key))


def set_account_env(account_key: str, record: dict[str, object]) -> None:
    """把新环境绑定到账户。"""
    with _QUEUE_LOCK:
        accounts = load_account_map()
        accounts[str(account_key)] = dict(record)
        _write_account_map(accounts)


def remove_account_env_by_env_id(env_id: int) -> list[str]:
    """环境被删除时解绑所有指向它的账户，返回被解绑的账户键。"""
    with _QUEUE_LOCK:
        accounts = load_account_map()
        stale = [
            key for key, record in accounts.items()
            if int(record.get("env_id") or 0) == env_id
        ]
        for key in stale:
            accounts.pop(key, None)
        if stale:
            _write_account_map(accounts)
        return stale


def _read_records(path: Path) -> list[dict[str, object]]:
    if not path.exists():
        return []
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return []
    items = payload.get("environments") if isinstance(payload, dict) else payload
    if not isinstance(items, list):
        return []
    return [
        item for item in items
        if isinstance(item, dict) and item.get("env_id") is not None
    ]


def _write_records(path: Path, items: list[dict[str, object]]) -> None:
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(json.dumps({
        "updated_at": time.time(),
        "environments": items,
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, path)


def load_queue() -> list[dict[str, object]]:
    """读取按创建顺序排列、尚未删除的环境队列。"""
    with _QUEUE_LOCK:
        return _read_records(_queue_file())


def save_queue(items: list[dict[str, object]]) -> None:
    with _QUEUE_LOCK:
        _write_records(_queue_file(), items)


def append_failed(items: list[dict[str, object]]) -> None:
    """删除失败的环境转存，供 --cleanup-all 兜底重试。"""
    with _QUEUE_LOCK:
        existing = _read_records(_failed_file())
        seen = {int(i["env_id"]) for i in existing}
        merged = existing + [
            item for item in items if int(item["env_id"]) not in seen
        ]
        _write_records(_failed_file(), merged)


def remove_from_queue(env_id: int) -> None:
    """从队列（以及失败重试表）里摘掉一个环境。"""
    with _QUEUE_LOCK:
        for path in (_queue_file(), _failed_file()):
            items = _read_records(path)
            kept = [i for i in items if int(i["env_id"]) != env_id]
            if len(kept) != len(items):
                _write_records(path, kept)


def update_queue_profile(env_id: int, profile_id: str | None) -> None:
    """start 响应补到 profileId 时同步回队列记录和账户映射。"""
    if not profile_id:
        return
    with _QUEUE_LOCK:
        items = _read_records(_queue_file())
        changed = False
        for item in items:
            if int(item["env_id"]) == env_id:
                item["profile_id"] = profile_id
                changed = True
        if changed:
            _write_records(_queue_file(), items)
        accounts = load_account_map()
        account_changed = False
        for record in accounts.values():
            if int(record.get("env_id") or 0) == env_id:
                record["profile_id"] = profile_id
                account_changed = True
        if account_changed:
            _write_account_map(accounts)


def enqueue_environment(record: dict[str, object]) -> dict[str, object]:
    """新环境入队，并在超过阈值时删除队列头部的一批环境。"""
    with _QUEUE_LOCK:
        items = load_queue()
        items.append(record)
        _write_records(_queue_file(), items)
    return maybe_trim_queue()


def maybe_trim_queue() -> dict[str, object]:
    """队列长度 > QUEUE_LIMIT 时，删除最早的 QUEUE_DELETE_COUNT 个环境。

    先把待删批次从队列摘出再逐个删除，避免删除期间长时间持有队列锁；
    删除失败的记录写进 cleanup_failed.json，下次 --cleanup-all 可重试。
    """
    with _QUEUE_LOCK:
        items = load_queue()
        if len(items) <= QUEUE_LIMIT:
            return {
                "triggered": False,
                "queue_size": len(items),
                "limit": QUEUE_LIMIT,
            }
        # 至少保留队列最后一个（刚新建、当前正在用的环境），
        # 防止 QUEUE_DELETE_COUNT 配得过大时把自己刚建的环境删掉。
        count = min(QUEUE_DELETE_COUNT, max(0, len(items) - 1))
        if count <= 0:
            return {"triggered": False, "queue_size": len(items), "limit": QUEUE_LIMIT}
        victims = items[:count]
        _write_records(_queue_file(), items[count:])

    results: list[dict[str, object]] = []
    failed: list[dict[str, object]] = []
    for item in victims:
        env_id = int(item["env_id"])
        result = cleanup_environment(
            env_id,
            profile_id=str(item.get("profile_id") or "").strip() or None,
            settle_seconds=0.3,
        )
        results.append(result)
        if result.get("errors"):
            failed.append(item)

    if failed:
        append_failed(failed)
    summary = {
        "triggered": True,
        "limit": QUEUE_LIMIT,
        "delete_count_requested": len(victims),
        "deleted_count": sum(1 for r in results if r.get("deleted")),
        "failed_count": len(failed),
        "queue_size_after": len(load_queue()),
        "env_ids": [int(i["env_id"]) for i in victims],
        "results": results,
    }
    print(json.dumps({"status": "tge_queue_trimmed", **summary}, ensure_ascii=False))
    return summary


# ---------------------------------------------------------------------------
# 删除环境 + 删除环境缓存（对齐 fingerprint_browser.py:destroy_persistent）
# ---------------------------------------------------------------------------

def _profile_cache_path(profile_id: str) -> Path:
    """解析单个 profile 缓存路径，并拒绝 cache_root 之外的路径。"""
    normalized = str(profile_id or "").strip().casefold()
    if not re.fullmatch(r"[0-9a-f]{32}", normalized):
        raise ValueError(f"Invalid TgeBrowser profile ID: {profile_id!r}")
    root = CACHE_ROOT.resolve()
    target = (root / f"chrome_{normalized}").resolve()
    if target.parent != root or not re.fullmatch(
        r"chrome_[0-9a-f]{32}", target.name.casefold()
    ):
        raise RuntimeError(f"Unsafe TgeBrowser cache path: {target}")
    return target


def _delete_profile_cache(profile_id: str | None) -> int:
    """删除一个已校验的 chrome_<profileId> 缓存目录，返回释放的字节数。"""
    if not profile_id:
        return 0
    target = _profile_cache_path(str(profile_id))
    if not target.exists():
        return 0
    size = sum(
        item.stat().st_size for item in target.rglob("*") if item.is_file()
    )
    shutil.rmtree(target)
    return size


def cleanup_orphaned_cache(*, min_age_seconds: float | None = None) -> dict[str, object]:
    """按本地队列判断活跃缓存，清理孤立的 chrome_<profileId> 目录。

    不请求 /api/browser/list：活跃集合 = 队列里的 profileId + 失败重试表。
    注意其它程序用同一 TgeBrowser 创建的环境不在本队列里，所以默认不自动
    运行（TGE_CLEAN_ORPHANS_ON_START=0），需要时手动执行 CLI。
    """
    age = ORPHAN_MIN_AGE_SECONDS if min_age_seconds is None else min_age_seconds
    with _QUEUE_LOCK:
        records = _read_records(_queue_file()) + _read_records(_failed_file())
    active_profile_ids = {
        str(item.get("profile_id") or "").strip().casefold()
        for item in records if str(item.get("profile_id") or "").strip()
    }
    result: dict[str, object] = {
        "deleted_count": 0,
        "freed_bytes": 0,
        "active_count": len(active_profile_ids),
    }
    root = CACHE_ROOT.resolve()
    if not root.exists():
        return result
    now = time.time()
    deleted_count = 0
    freed_bytes = 0
    errors: list[str] = []
    for candidate in root.iterdir():
        if not candidate.is_dir() or not re.fullmatch(
            r"chrome_[0-9a-f]{32}", candidate.name.casefold()
        ):
            continue
        profile_id = candidate.name[7:].casefold()
        if profile_id in active_profile_ids:
            continue
        try:
            if now - candidate.stat().st_mtime < max(0.0, age):
                continue
            freed_bytes += _delete_profile_cache(profile_id)
            deleted_count += 1
        except Exception as exc:
            errors.append(f"{candidate.name}: {type(exc).__name__}: {exc}")
    result["deleted_count"] = deleted_count
    result["freed_bytes"] = freed_bytes
    result["freed_mb"] = round(freed_bytes / (1024 ** 2), 3)
    if errors:
        result["errors"] = errors
    return result


# ---------------------------------------------------------------------------
# 本模块的 state / 自建缓存目录
# ---------------------------------------------------------------------------

def _state_file(env_id: int) -> Path:
    return STATE_DIR / f"env_{env_id}.json"


def _cache_dir(env_id: int) -> Path:
    return STATE_DIR / f"env_{env_id}"


def save_state(env_id: int, info: dict[str, object]) -> None:
    """记录本次环境，供异常退出后 --cleanup-all 兜底清理。"""
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    _cache_dir(env_id).mkdir(parents=True, exist_ok=True)
    payload = {"env_id": env_id, "profile_id": None, "updated_at": time.time(), **info}
    _state_file(env_id).write_text(
        json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def load_state(env_id: int) -> dict[str, object]:
    """读取本模块记录的环境信息；损坏或缺失时返回空字典。"""
    path = _state_file(env_id)
    if not path.exists():
        return {}
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
        return payload if isinstance(payload, dict) else {}
    except (OSError, ValueError):
        return {}


def update_state(env_id: int, **fields: object) -> None:
    path = _state_file(env_id)
    if not path.exists():
        return
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return
    payload.update(fields)
    payload["updated_at"] = time.time()
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")


def list_state_env_ids() -> list[int]:
    """队列 + 失败表 + 残留 state 文件里的全部环境编号（只读本地文件）。"""
    ids: set[int] = set()
    with _QUEUE_LOCK:
        for item in _read_records(_queue_file()) + _read_records(_failed_file()):
            try:
                ids.add(int(item["env_id"]))
            except (KeyError, TypeError, ValueError):
                pass
    if STATE_DIR.exists():
        for path in STATE_DIR.glob("env_*.json"):
            stem = path.stem.removeprefix("env_")
            if stem.isdigit():
                ids.add(int(stem))
    return sorted(ids)


def delete_environment(
    env_id: int, profile_id: str | None = None
) -> dict[str, object]:
    """删除环境本体 + 删除它的浏览器缓存目录（不查列表）。

    流程：stop（已停止会拒绝，忽略）-> delete(permanent=True) 最多 3 次
    -> 删 chrome_<profileId> -> 返回结果。所有失败收进 errors，不抛出，
    避免在批量删除/finally 里中断主流程。
    """
    errors: list[str] = []
    if not profile_id:
        raw = load_state(env_id).get("profile_id")
        profile_id = str(raw).strip() if raw else None

    try:
        _post("/api/browser/stop", {"envId": env_id}, timeout=15, auto_start=False)
    except Exception:
        # 已停止的环境会拒绝 stop，但仍应继续永久删除。
        pass

    deleted = False
    last_error: Exception | None = None
    for attempt in range(3):
        try:
            _post(
                "/api/browser/delete",
                {"envId": env_id, "permanent": True},
                timeout=15,
                auto_start=False,
            )
            last_error = None
            deleted = True
            break
        except Exception as exc:
            last_error = exc
            if attempt < 2:
                time.sleep(1.0 * (attempt + 1))
    if last_error is not None:
        errors.append(
            f"delete(3 次重试后仍失败): {type(last_error).__name__}: {last_error}"
        )

    freed_bytes = 0
    try:
        freed_bytes = _delete_profile_cache(profile_id)
    except Exception as exc:
        errors.append(f"profile_cache: {type(exc).__name__}: {exc}")

    return {
        "env_id": env_id,
        "profile_id": profile_id,
        "deleted": deleted,
        "cache_freed_bytes": freed_bytes,
        "errors": errors,
    }


def _within(value: Path, root: Path) -> bool:
    try:
        return value.resolve().is_relative_to(root.resolve())
    except (OSError, ValueError):
        return False


def clean_env_cache(env_id: int) -> list[str]:
    """清本模块自建的 env_<id> 缓存目录、state 文件，及可选额外 profile 目录。"""
    removed: list[str] = []
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    targets: list[Path] = [_cache_dir(env_id), _state_file(env_id)]
    if CLEAN_PROFILE and PROFILE_ROOT is not None:
        targets.append(PROFILE_ROOT / f"env_{env_id}")
    for path in targets:
        allowed = _within(path, STATE_DIR) or (
            CLEAN_PROFILE and PROFILE_ROOT is not None and _within(path, PROFILE_ROOT)
        )
        if not allowed:
            continue
        try:
            if path.is_dir():
                shutil.rmtree(path)
                removed.append(str(path))
            elif path.exists():
                path.unlink()
                removed.append(str(path))
        except OSError as exc:
            removed.append(f"{path} 清理失败: {exc}")
    return removed


def cleanup_environment(
    env_id: int,
    profile_id: str | None = None,
    settle_seconds: float = 0.8,
) -> dict[str, object]:
    """完整清理动作：删环境 + 删 profile 缓存 + 删本模块 state/缓存目录。"""
    # 原方法 page.quit() 之后浏览器进程仍在退出，稍等再 stop/delete。
    if settle_seconds > 0:
        time.sleep(settle_seconds)
    result = delete_environment(env_id, profile_id=profile_id)
    result["state_cache_removed"] = clean_env_cache(env_id)
    # 环境已删除，解绑指向它的账户，下次该账户来会重新 create。
    result["unbound_accounts"] = remove_account_env_by_env_id(env_id)
    return result


def cleanup_all_environments() -> list[dict[str, object]]:
    """兜底清理：把队列/失败表/残留 state 里的环境全部删除并清缓存。"""
    env_ids = list_state_env_ids()
    results: list[dict[str, object]] = []
    failed: list[dict[str, object]] = []
    for env_id in env_ids:
        result = cleanup_environment(env_id, settle_seconds=0.3)
        results.append(result)
        if result.get("errors"):
            failed.append({"env_id": env_id})
        remove_from_queue(env_id)
    save_queue([])
    with _QUEUE_LOCK:
        _write_account_map({})
    if failed:
        append_failed(failed)
    else:
        with _QUEUE_LOCK:
            _write_records(_failed_file(), [])
    # 这里不扫描全局缓存目录：其它程序用同一 TgeBrowser 建的环境不在本队列，
    # 会被误判成孤立缓存。需要时显式执行 --cleanup-orphaned-cache。
    print(json.dumps({
        "status": "tge_cleanup_all_done",
        "cleaned_count": len(results),
        "failed_count": len(failed),
    }, ensure_ascii=False))
    return results


# ---------------------------------------------------------------------------
# 适配类
# ---------------------------------------------------------------------------

def _thread_env() -> dict[str, object]:
    """每次调用的环境状态按线程隔离（worker_n 若调大也不会串扰）。"""
    if not hasattr(_THREAD, "env"):
        _THREAD.env = {}
    return _THREAD.env


class getTokenClass(base.getTokenClass):
    """沿用原类全部业务逻辑，只替换指纹环境的创建与销毁方式。

    原文件 getTokenInfo() 里的调用顺序是：
        update_browser(tKey, ip, port)  ->  create_browser(tKey, portNum)
    这里让前者负责 create 新环境并入队、后者负责 start 它；
    tKey 来自模块级 tagList，本类把它置为一个哨兵，不再列举已有环境。
    """

    def __init__(self) -> None:
        STATE_DIR.mkdir(parents=True, exist_ok=True)
        base.tagList[:] = [None]
        super().__init__()
        if CLEAN_ORPHANS_ON_START:
            try:
                print(json.dumps({
                    "status": "tge_orphan_cache_cleaned",
                    **cleanup_orphaned_cache(),
                }, ensure_ascii=False))
            except Exception as exc:
                print(json.dumps({
                    "status": "tge_orphan_cache_cleanup_failed",
                    "error": f"{type(exc).__name__}: {exc}",
                }, ensure_ascii=False))

    def get_browser(self) -> list:
        """不再 GET /api/browser/list 复用已有环境池。"""
        STATE_DIR.mkdir(parents=True, exist_ok=True)
        base.tagList[:] = [None]
        return []

    def update_browser(self, evId, ip, port):
        """同一账户复用同一环境；只有首次遇到该账户才 create 并入队。

        账户键沿用原文件 getTokenInfo() 里按 userName 算好的 self.md5_hash：
        同一账户 hash 不变 -> 始终命中同一个 envId -> 只更新代理/起始页，
        不再新建环境。不同账户各自绑定自己的环境。
        """
        cur = _thread_env()
        account_key = str(getattr(self, "md5_hash", "None") or "None")
        visa_url = _make_visa_url()
        proxy = _proxy_payload(ip, port)

        bound = account_env_for(account_key) if REUSE_PER_ACCOUNT else None
        if bound and bound.get("env_id") is not None:
            env_id = int(bound["env_id"])
            browser_name = str(bound.get("browser_name") or f"vfs-{env_id}")
            profile_id = str(bound.get("profile_id") or "").strip() or None
            try:
                update_environment_proxy(env_id, browser_name, proxy, visa_url)
            except Exception as exc:
                # 环境可能已被外部删除/API 异常：解绑后回退到新建，不中断业务。
                print(json.dumps({
                    "status": "tge_reuse_update_failed",
                    "account_key": account_key,
                    "env_id": env_id,
                    "error": f"{type(exc).__name__}: {exc}",
                    "next_action": "create_new_environment",
                }, ensure_ascii=False))
                with _QUEUE_LOCK:
                    accounts = load_account_map()
                    accounts.pop(account_key, None)
                    _write_account_map(accounts)
            else:
                cur.update({
                    "env_id": env_id,
                    "browser_name": browser_name,
                    "visa_url": visa_url,
                    "proxy": proxy,
                    "profile_id": profile_id,
                })
                update_state(env_id, proxy=proxy, visa_url=visa_url)
                print(json.dumps({
                    "status": "tge_environment_reused",
                    "account_key": account_key,
                    "env_id": env_id,
                    "browser_name": browser_name,
                    "visa_url": visa_url,
                }, ensure_ascii=False))
                return visa_url

        env_id, browser_name, profile_id = create_environment(
            task_id=account_key,
            proxy=proxy,
            start_url=visa_url,
        )
        cur.update({
            "env_id": env_id,
            "browser_name": browser_name,
            "visa_url": visa_url,
            "proxy": proxy,
            "profile_id": profile_id,
        })
        record = {
            "env_id": env_id,
            "browser_name": browser_name,
            "profile_id": profile_id,
            "created_at": time.time(),
        }
        save_state(env_id, {
            "browser_name": browser_name,
            "profile_id": profile_id,
            "proxy": proxy,
            "visa_url": visa_url,
            "created_at": record["created_at"],
        })
        set_account_env(account_key, record)
        enqueue_environment(record)
        print(json.dumps({
            "status": "tge_environment_created",
            "account_key": account_key,
            "env_id": env_id,
            "browser_name": browser_name,
            "profile_id": profile_id,
            "visa_url": visa_url,
        }, ensure_ascii=False))
        return visa_url

    def create_browser(self, evId, portNum):
        """启动本次使用的环境（新建或复用），返回原文件期望的 driver 结构。"""
        cur = _thread_env()
        env_id = cur.get("env_id")
        if env_id is None:
            raise RuntimeError("没有待启动的指纹环境，请先调用 update_browser()")
        env_id = int(env_id)
        result = start_environment(env_id, int(portNum))
        raw_data = result.get("data")
        data = dict(raw_data) if isinstance(raw_data, dict) else {}
        driver = data.get("driver") or DRIVER_FALLBACK
        if not driver:
            raise RuntimeError(
                "/api/browser/start 未返回 driver，且未配置 TGE_DRIVER_PATH；"
                "请把 TgeBrowser 的 chrome.exe 路径写进 TGE_DRIVER_PATH"
            )
        data["driver"] = driver
        profile_id = _profile_id_from(raw_data) or cur.get("profile_id")
        cur["profile_id"] = profile_id
        update_state(env_id, debug_port=int(portNum), driver=driver, profile_id=profile_id)
        update_queue_profile(env_id, str(profile_id) if profile_id else None)
        result = {key: value for key, value in result.items() if key != "data"}
        result["data"] = data
        return result

    def getTokenInfo(self, pox, countryCode, userName):
        """默认用完不删，按队列阈值批量清理；TGE_DELETE_AFTER_USE=1 可恢复旧行为。"""
        if not DELETE_AFTER_USE:
            return super().getTokenInfo(pox, countryCode, userName)
        try:
            return super().getTokenInfo(pox, countryCode, userName)
        finally:
            self.cleanup_current_env()

    def delete_environment(self, env_id: int | None = None) -> dict[str, object] | None:
        """对外接口：删除指定环境 + 其 profile 缓存（默认当前线程这次创建的）。"""
        target = env_id if env_id is not None else _thread_env().get("env_id")
        if target is None:
            return None
        profile_id = _thread_env().get("profile_id")
        return delete_environment(
            int(target), profile_id=str(profile_id) if profile_id else None
        )

    def clean_env_cache(self, env_id: int | None = None) -> list[str]:
        """对外接口：清理指定环境的本模块缓存。"""
        target = env_id if env_id is not None else _thread_env().get("env_id")
        if target is None:
            return []
        return clean_env_cache(int(target))

    def cleanup_current_env(self) -> dict[str, object] | None:
        """对外接口：删除当前线程的环境 + 清全部缓存，并从队列移除。"""
        cur = _thread_env()
        env_id = cur.get("env_id")
        if env_id is None:
            return None
        env_id = int(env_id)
        profile_id = cur.get("profile_id")
        result = cleanup_environment(
            env_id, profile_id=str(profile_id) if profile_id else None
        )
        remove_from_queue(env_id)
        cur.clear()
        print(json.dumps({
            "status": "tge_environment_cleaned",
            **result,
        }, ensure_ascii=False))
        return result

    def cleanup_all(self) -> list[dict[str, object]]:
        """对外接口：清空队列，删除全部记录过的环境。"""
        return cleanup_all_environments()

    def cleanup_orphaned_cache(self, min_age_seconds: float | None = None) -> dict[str, object]:
        """对外接口：按本地队列清理孤立的 chrome_<profileId> 缓存目录。"""
        return cleanup_orphaned_cache(min_age_seconds=min_age_seconds)

    def trim_queue(self) -> dict[str, object]:
        """对外接口：手动执行一次阈值检查。"""
        return maybe_trim_queue()

    def queue_size(self) -> int:
        return len(load_queue())


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="指纹环境队列与缓存清理工具")
    parser.add_argument("--list", action="store_true", help="列出队列中的环境与阈值")
    parser.add_argument("--env-id", type=int, help="删除指定环境并清全部缓存")
    parser.add_argument("--cleanup-all", action="store_true", help="清空队列，删除全部环境")
    parser.add_argument("--cleanup-orphaned-cache", action="store_true",
                        help="按本地队列清理孤立的 chrome_<profileId> 缓存目录")
    parser.add_argument("--orphan-min-age", type=float, default=None,
                        help="孤立缓存最小存活秒数（默认取环境变量或 600）")
    parser.add_argument("--profile-id", help="只删除指定 profileId 对应的缓存目录")
    args = parser.parse_args(argv)

    if args.list:
        print(json.dumps({
            "queue_size": len(load_queue()),
            "limit": QUEUE_LIMIT,
            "delete_count": QUEUE_DELETE_COUNT,
            "reuse_per_account": REUSE_PER_ACCOUNT,
            "delete_after_use": DELETE_AFTER_USE,
            "cache_root": str(CACHE_ROOT),
            "environments": load_queue(),
            "account_env_map": load_account_map(),
            "failed": _read_records(_failed_file()),
        }, ensure_ascii=False, indent=2))
        return 0
    if args.env_id is not None:
        result = cleanup_environment(args.env_id)
        remove_from_queue(args.env_id)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0
    if args.profile_id:
        try:
            freed = _delete_profile_cache(args.profile_id)
        except Exception as exc:
            print(json.dumps({
                "status": "tge_profile_cache_delete_failed",
                "error": f"{type(exc).__name__}: {exc}",
            }, ensure_ascii=False))
            return 1
        print(json.dumps({
            "status": "tge_profile_cache_deleted",
            "profile_id": args.profile_id,
            "freed_bytes": freed,
        }, ensure_ascii=False))
        return 0
    if args.cleanup_all:
        results = cleanup_all_environments()
        print(json.dumps({"cleaned_count": len(results), "results": results},
                         ensure_ascii=False, indent=2))
        return 0
    if args.cleanup_orphaned_cache:
        print(json.dumps({
            "status": "tge_orphan_cache_cleaned",
            **cleanup_orphaned_cache(min_age_seconds=args.orphan_min_age),
        }, ensure_ascii=False, indent=2))
        return 0
    parser.print_help()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
