"""Protocol-oriented NL TLScontact workflow and server bridge.

Live TLScontact calls require current route state, OTP/CAPTCHA values, and an
appointment slot observed from the current session. Those values are inputs,
not guessed defaults. The appointment PDF is supplied as a local file because
the observed confirmation flow exposes browser printing rather than a PDF API.
"""
from __future__ import annotations

import argparse
import asyncio
import base64
import fnmatch
import hashlib
import html
import imaplib
import json
import os
import re
import shutil
import socket
import sys
import tempfile
import threading
import time
import urllib.error
import uuid
import urllib.request
from dataclasses import dataclass, field
from datetime import date, datetime, timedelta, timezone
from email import message_from_bytes
from email.header import decode_header, make_header
from email.utils import parsedate_to_datetime
from pathlib import Path
from typing import Any, Iterable, Protocol
from urllib.parse import quote, urljoin, urlparse

import requests
import websocket
import yaml
from curl_cffi import CurlMime
from curl_cffi import requests as curl_requests

from helan_scheduler_config import CONFIG, WorkerGroupConfig

# 业务会话统一走 curl_cffi；TLS 指纹与浏览器主版本对齐，DNS 交给独立代理解析。
_IMPERSONATION_ARGS = getattr(
    getattr(curl_requests, "BrowserTypeLiteral", None), "__args__", ()
)
SUPPORTED_IMPERSONATIONS = frozenset(
    item for item in _IMPERSONATION_ARGS
    if isinstance(item, str) and item.startswith("chrome")
)
BROWSER_SESSION_EXCLUDED_HEADERS = {
    "connection", "content-length", "content-type", "cookie", "host",
    "origin", "referer", "transfer-encoding", "upgrade",
}
CAPTURED_BROWSER_HEADER_NAMES = {
    "user-agent", "accept", "accept-language", "accept-encoding", "cache-control",
    "dnt", "priority", "upgrade-insecure-requests", "sec-fetch-dest",
    "sec-fetch-mode", "sec-fetch-site", "sec-fetch-user",
}
_OBSERVED_BROWSER_HEADERS: dict[int, dict[str, str]] = {}

SERVER_BASE = CONFIG.server_base_url
TLS_BASE = CONFIG.tls_base
TLS_DOMAIN = CONFIG.tls_domain
DEFAULT_ISSUER = CONFIG.default_issuer
TASK_ENVIRONMENT_DIR = CONFIG.task_environment_dir
CF_TTL_SECONDS = CONFIG.cf_ttl_seconds
ACCOUNT_SESSION_TTL_SECONDS = CONFIG.account_session_ttl_seconds
BUSINESS_TIMEOUT_SECONDS = CONFIG.business_timeout_seconds
REQUEST_TIMEOUT_SECONDS = CONFIG.request_timeout_seconds
ENVIRONMENT_MODE = CONFIG.environment_mode
# 直连协议模式：站点无 Cloudflare 挑战时，跳过 TgeBrowser/Mihomo 环境创建，
# 仅用 curl_cffi 协议会话（可选从辅助 Chrome 导出身份头、Cookie 与 captchaToken）。
_direct_env = os.getenv("HELAN_DIRECT_PROTOCOL", "").strip().lower()
DIRECT_PROTOCOL = (
    _direct_env in ("1", "true", "yes", "on")
    if _direct_env else ENVIRONMENT_MODE == "direct"
)
if DIRECT_PROTOCOL:
    ENVIRONMENT_MODE = "direct"
HELAN_PROXY = os.getenv("HELAN_PROXY", "").strip()
# 独立 Mihomo 代理池开关：直连协议模式下也可为每账户租用独立订阅节点，默认关闭保持直连
ACCOUNT_PROXY_POOL_ENABLED = os.getenv("HELAN_ACCOUNT_PROXY_POOL", "0").strip().lower() in (
    "1", "true", "yes", "on"
)
HELAN_CDP_PORT = int(os.getenv("HELAN_CDP_PORT", "0") or 0)
# 调试开关：只查询可约时段，不提交真实预约（HELAN_QUERY_SLOTS_ONLY=1）。
QUERY_SLOTS_ONLY = os.getenv("HELAN_QUERY_SLOTS_ONLY", "").strip().lower() in ("1", "true", "yes", "on")
# 待办状态：当前服务端把待处理记录放在 bookStatue=6，旧契约为 2；按顺序尝试并去重。
PENDING_BOOK_STATUSES = [
    value.strip() for value in os.getenv("HELAN_PENDING_BOOK_STATUSES", "2").split(",") if value.strip()
]
# 邮箱池预检：取到邮箱后先真实完成一次 OTP 登录/注册验证，失败换下一个，最多 5 个。
MAILBOX_MAX_ATTEMPTS = max(1, int(os.getenv("HELAN_MAILBOX_MAX_ATTEMPTS", "5") or 5))
HELAN_BROWSER_PARAMS_FILE = os.getenv(
    "HELAN_BROWSER_PARAMS_FILE",
    str(Path(__file__).resolve().parent / ".browser-params.json"),
)
# /applications 页面实测 Server Action ID（2026-12-25 CDP 抓包）；站点重新构建时可用环境变量覆盖。
APPLICATIONS_DELETE_ACTION_ID = os.getenv(
    "HELAN_APPLICATIONS_DELETE_ACTION_ID", "7f1e519adcb446458db89c967c8f43d02f3030ea83"
)
APPLICATIONS_CREATE_ACTION_ID = os.getenv(
    "HELAN_APPLICATIONS_CREATE_ACTION_ID", "7f7b047a346b325932412211739e76874c7c685fa8"
)
APPLICATIONS_OPEN_ACTION_ID = os.getenv(
    "HELAN_APPLICATIONS_OPEN_ACTION_ID", "7ffadb879329fc5b63ecec67791ef97ec052e1a696"
)
APPLICATION_CREATE_GROUP = os.getenv("HELAN_APPLICATION_CREATE_GROUP", "Travel group")
# 与 CDP 抓包一致的 FlightRouterState（/applications 与 /applications/create）
APPLICATIONS_ROUTER_STATE = (
    '["",{"children":["applications",{"children":["__PAGE__",{},null,null,0]},'
    'null,null,0]},null,null,16]'
)
APPLICATIONS_CREATE_ROUTER_STATE = (
    '["",{"children":["applications",{"children":["create",{"children":'
    '["__PAGE__",{},null,null,0]},null,null,0]},null,null,0]},null,null,16]'
)
APPLICANT_ID_CACHE_FILE = os.getenv(
    "HELAN_APPLICANT_ID_CACHE_FILE",
    str(Path(__file__).resolve().parent / ".applicant-ids.json"),
)
UNIQUE_FIELD_CONFLICT_MARKERS = (
    "THIS_PHONE_IS_ALREADY_USED",
    "THE_PASSPORT_NUMBER_WHICH_ALREADY_BEEN_USED",
    "ALREADY_USED_IN_ANOTHER",
    "ALREADY_BEEN_USED_FOR_OTHER_APPLICATION",
)
BROKEN_DRAFT_MARKERS = (
    "APPLICANT_NOT_FOUND",
    "APPLICATION_NOT_FOUND",
    "DRAFT_NOT_FOUND",
    "INVALID_DRAFT",
    "INVALID_APPLICATION",
    "CANNOT_BE_EDITED",
    "FORM_ALREADY_SUBMITTED",
    "ALREADY_SUBMITTED",
    "DRAFT_EXPIRED",
    "SESSION_EXPIRED",
)


def _text_of_error(value: Any) -> str:
    return json.dumps(value, ensure_ascii=False, default=str) if not isinstance(value, str) else value


def is_unique_field_conflict(*values: Any) -> bool:
    text = " ".join(_text_of_error(v) for v in values if v is not None).upper()
    return any(marker in text for marker in UNIQUE_FIELD_CONFLICT_MARKERS)


def is_broken_draft_error(http_status: int, *values: Any) -> bool:
    """仅识别草稿/申请本身损坏或过期；唯一性冲突、鉴权失败不在此列。"""
    text = " ".join(_text_of_error(v) for v in values if v is not None).upper()
    if is_unique_field_conflict(text):
        return False
    if http_status in (401, 403):
        return False
    if http_status >= 400:
        return True
    return any(marker in text for marker in BROKEN_DRAFT_MARKERS)


def load_applicant_id_cache() -> dict[str, str]:
    try:
        data = json.loads(Path(APPLICANT_ID_CACHE_FILE).read_text(encoding="utf-8"))
        return {str(k): str(v) for k, v in data.items() if k and v} if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_applicant_id_cache(application_id: str, applicant_id: str) -> None:
    if not application_id or not applicant_id:
        return
    path = Path(APPLICANT_ID_CACHE_FILE)
    cache = load_applicant_id_cache()
    cache[str(application_id)] = str(applicant_id)
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(cache, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    except Exception as exc:
        log_step("APPLICANT_CACHE", "WARN", f"applicant_id 缓存写入失败：{type(exc).__name__}: {exc}")


def clear_applicant_id_cache(application_id: str) -> None:
    cache = load_applicant_id_cache()
    if str(application_id) in cache:
        cache.pop(str(application_id), None)
        try:
            Path(APPLICANT_ID_CACHE_FILE).write_text(
                json.dumps(cache, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
            )
        except Exception:
            pass
TGEBROWSER_API_URL = CONFIG.tgebrowser_api_url
TGEBROWSER_TOKEN = CONFIG.tgebrowser_token
CLASH_CONTROLLER = CONFIG.clash_controller
CLASH_SECRET = CONFIG.clash_secret
CLASH_MIXED_PROXY = CONFIG.clash_mixed_proxy
CLASH_MIHOMO_EXECUTABLE = CONFIG.clash_mihomo_executable
CLASH_BASE_CONFIG = CONFIG.clash_base_config
CLASH_PROXY_GROUP = CONFIG.clash_proxy_group
# 启动页只用于过 CF 并导出域名级 cf_clearance，与中心/issuer 无关；
# 各中心的 registration?issuer=... 由业务请求按 RuntimeInputs.issuer 拼装。
TLSCONTACT_URL = CONFIG.start_url
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36"
)
ACTION_ID_RE = re.compile(r"createServerReference\)?\([\"']([0-9a-f]{40,64})[\"']", re.I)
# 新版 Turbopack chunk 把 action 名放在 id 之后：
# (0,n.createServerReference)("<40hex>",n.callServer,void 0,n.findSourceMapURL,"sendRegistrationOtp")
ACTION_NAME_ID_RE = re.compile(
    r"createServerReference\)?\(\s*[\"']([0-9a-f]{40,64})[\"']\s*,[^)]{0,400}?[\"']([A-Za-z_][A-Za-z0-9_]*)[\"']\s*\)",
    re.I | re.S,
)
SCRIPT_SRC_RE = re.compile(r"<script[^>]+src=[\"']([^\"']+)[\"']", re.I)
RSC_LINE_RE = re.compile(r"^\d+:(.*)$")
# TLScontact 实际发送 6 位大写字母数字码：既可能是混合码（AN6N4X / X7QKD8），
# 也可能是纯字母码（登录 OTP 如 TBAKVM），并非纯数字。
OTP_CODE_RE = r"(?<![A-Za-z0-9])([A-Z0-9]{6})(?![A-Za-z0-9])"
OTP_CONTEXT_RE = re.compile(
    r"(?i:one[\s-]*time\s+password|verification\s+code|security\s+code|confirmation\s+code|otp|验证码)"
    r".{0,120}?" + OTP_CODE_RE,
    re.S,
)
OTP_FALLBACK_RE = re.compile(
    r"(?<![A-Za-z0-9])(?=[A-Z0-9]{0,5}[0-9]|[A-Z]{6})([A-Z0-9]{6})(?![A-Za-z0-9])"
)
# easy-good.com 自建邮箱专用登录分支：登录方法复用 detail/email/easy_good_mail.py
# （catch-all 开启，任意 xxx@easy-good.com 汇总到 postmaster），
# 仅替换「如何登录」，验证码的检索/过滤/提取仍走通用 ImapOtpReader._read_once。
EASY_GOOD_DOMAIN = "easy-good.com"
EASY_GOOD_MAIL_DIR = Path(
    os.getenv("HELAN_EASY_GOOD_MAIL_DIR", r"D:\pythonPj\detail\email")
)
# catchall=管理员账号（默认，与 easy_good_mail.wait_for_code() 不传 password 时一致）
# account=用该地址自己的密码登录（与 fetch_unread(target_addr, password) 一致）
EASY_GOOD_LOGIN_MODE = os.getenv("HELAN_EASY_GOOD_LOGIN_MODE", "catchall").strip().lower()
_EASY_GOOD_MAIL_MODULE: Any = None

DEFAULT_IMAP_HOSTS = {
    "easy-good.com": "mail.easy-good.com",
    "gmail.com": "imap.gmail.com",
    "googlemail.com": "imap.gmail.com",
    "outlook.com": "outlook.office365.com",
    "hotmail.com": "outlook.office365.com",
    "live.com": "outlook.office365.com",
    "163.com": "imap.163.com",
    "126.com": "imap.126.com",
    "qq.com": "imap.qq.com",
}


LOG_ENABLED = True


def log_step(owner: str, step: str, message: str) -> None:
    """统一结构化日志，便于与 US / TLS 法国项目对齐排查。"""
    if not LOG_ENABLED:
        return
    print(f"[{datetime.now().strftime('%H:%M:%S')}] [{owner}] [{step}] {message}", flush=True)


def _environment_components():
    """按需加载 US 项目共用的 Mihomo 与 TgeBrowser 环境组件。"""
    source = str(CONFIG.environment_source)
    if source not in sys.path:
        sys.path.insert(0, source)
    from clash_vpn import ClashVpnManager, isolated_runtime_is_live
    from fingerprint_browser import TgeBrowserClient
    return ClashVpnManager, isolated_runtime_is_live, TgeBrowserClient


@dataclass(frozen=True)
class ClashSubscription:
    """自动发现的 Clash 订阅及其代理组。"""

    name: str
    config: str
    group: str


@dataclass
class CloudflareState:
    """从浏览器取得、供 curl_cffi 会话复用的 Cloudflare 状态与身份头。"""

    clearance: str
    cf_bm: str
    user_agent: str
    browser_cookies: list[dict]
    created_at: float
    proxy: str
    debug_port: int
    headers: dict[str, str] = field(default_factory=dict)


@dataclass
class AccountEnvironment:
    """单个账户独占的 TgeBrowser 环境、独立 Mihomo 代理与 CF 状态。"""

    email: str
    debug_port: int
    profile_dir: Path
    proxy: str
    cf_state: CloudflareState | None = None
    generation: int = 0
    environment_dir: Path | None = None
    browser_state_file: Path | None = None
    clash_runtime_file: Path | None = None
    vpn_state_file: Path | None = None
    managed_by_tgebrowser: bool = False
    created_at: float = field(default_factory=time.time)
    prewarm_pool_id: str = ""


_CLASH_POOL_LOCK = threading.RLock()
_CLASH_SUBSCRIPTIONS_CACHE: tuple[ClashSubscription, ...] = ()
_CLASH_SUBSCRIPTIONS_REFRESHED_AT = 0.0
_ACCOUNT_ENVIRONMENTS: dict[str, AccountEnvironment] = {}
_ACCOUNT_RUNTIMES: dict[str, Any] = {}
_ACCOUNT_COOLDOWNS: dict[str, float] = {}

# ---------------------------------------------------------------------------
# 执行组任务批次（与 usvisa_b2c_client 的 batch_tasks / ExecutionGroup 一致）
# ---------------------------------------------------------------------------
_BATCH_TASKS: list[dict[str, Any]] = []
_SUCCESSFUL_BOOKING_TASK_IDS: set[str] = set()
_BOOKED_TASK_IDS: set[str] = set()
_BATCH_EXECUTED_TASK_IDS: set[str] = set()
_BATCH_NUMBER = 0
_GROUP_NEXT_REFILL_AT: dict[str, float] = {}

_WARM_ENVIRONMENT_POOL: list[AccountEnvironment] = []
_WARM_ENVIRONMENT_POOL_LOCK = threading.Lock()
_NEXT_CDP_PORT = CONFIG.cdp_port_base

# ---------------------------------------------------------------------------
# 运行时状态落盘 + 双进程租约锁（对齐 usvisa 的 account_cooldowns.json / 预约去重）
# ---------------------------------------------------------------------------
def _env_float(name: str, default: float) -> float:
    try:
        return float(os.getenv(name, str(default)))
    except ValueError:
        return default


def _env_int(name: str, default: int) -> int:
    try:
        return max(1, int(os.getenv(name, str(default))))
    except ValueError:
        return default


HELAN_RUNTIME_STATE_FILE = Path(os.getenv(
    "HELAN_RUNTIME_STATE_FILE",
    str(Path(__file__).resolve().parent / ".helan-runtime-state.json"),
))
HELAN_SUCCESS_RETENTION_DAYS = _env_int("HELAN_SUCCESS_RETENTION_DAYS", 7)
# 与 query-dates 共用同一把锁：两个流程不能同时预约同一批服务端记录
PROCESS_LOCK_ENABLED = os.getenv("HELAN_PROCESS_LOCK", "1").strip().lower() in ("1", "true", "yes", "on")
PROCESS_LOCK_FILE = Path(os.getenv(
    "HELAN_PROCESS_LOCK_FILE",
    str(Path(__file__).resolve().parent.parent / ".helan-process.lock"),
))
PROCESS_LOCK_TTL = _env_float("HELAN_PROCESS_LOCK_TTL", 900)
COOLDOWN_SECONDS: dict[str, float] = {
    "network": _env_float("HELAN_QUERY_COOLDOWN_NETWORK", 60),
    "rate_limit": _env_float("HELAN_QUERY_COOLDOWN_RATE_LIMIT", 300),
    "login": _env_float("HELAN_QUERY_COOLDOWN_LOGIN", 120),
    "business": _env_float("HELAN_QUERY_COOLDOWN_BUSINESS", 600),
    "unknown": _env_float("HELAN_QUERY_COOLDOWN_UNKNOWN", CONFIG.account_cooldown_seconds),
}
_RUNTIME_STATE_LOCK = threading.RLock()
_PROCESS_LOCK_OWNED = {"owner": ""}


def _read_runtime_state() -> dict[str, Any]:
    if HELAN_RUNTIME_STATE_FILE.is_file():
        try:
            data = json.loads(HELAN_RUNTIME_STATE_FILE.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                return data
        except (OSError, ValueError):
            pass
    return {"cooldowns": {}, "booked": {}, "reservations": {}}


def _write_runtime_state(data: dict[str, Any]) -> None:
    tmp = HELAN_RUNTIME_STATE_FILE.with_suffix(HELAN_RUNTIME_STATE_FILE.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(HELAN_RUNTIME_STATE_FILE)


def classify_failure(value: Any) -> str:
    """区分可重试性：网络抖动 / 限流 / 登录 / 业务冲突 / 未知。"""
    text = str(value or "").casefold()
    if any(word in text for word in ("429", "retry-after", "too many requests", "rate limit", "限流")):
        return "rate_limit"
    if any(word in text for word in ("getaddrinfo", "dns", "timed out", "timeout", "connection",
                                    "network", "ssl", "proxy", "max retries", "网络", "超时")):
        return "network"
    if any(word in text for word in ("otp", "login_failed", "登录失败", "验证码", "登录额度", "slot_full")):
        return "login"
    if any(word in text for word in ("unique", "已存在", "已被占用", "冲突", "acc_e", "passport", "phone")):
        return "business"
    return "unknown"


def cooldown_seconds_for(value: Any) -> float:
    return COOLDOWN_SECONDS[classify_failure(value)]


def load_booked_tasks() -> None:
    """重启后恢复已成功预约的任务，防止服务端状态延迟造成重复预约。"""
    with _RUNTIME_STATE_LOCK:
        data = _read_runtime_state()
        cutoff = datetime.now(timezone(timedelta(hours=8))) - timedelta(days=HELAN_SUCCESS_RETENTION_DAYS)
        booked = data.setdefault("booked", {})
        for task_id, stamp in list(booked.items()):
            try:
                if datetime.fromisoformat(str(stamp)) < cutoff:
                    del booked[task_id]
                    continue
            except (ValueError, TypeError):
                del booked[task_id]
                continue
            _SUCCESSFUL_BOOKING_TASK_IDS.add(str(task_id))
        _write_runtime_state(data)


def mark_booked_task(task_id: str) -> None:
    """预约确认后立即本地留痕，不等服务端状态更新。"""
    with _RUNTIME_STATE_LOCK:
        data = _read_runtime_state()
        data.setdefault("booked", {})[str(task_id)] = datetime.now(
            timezone(timedelta(hours=8))
        ).isoformat()
        data.setdefault("reservations", {}).pop(str(task_id), None)
        _write_runtime_state(data)


def acquire_process_lock(owner: str = "helan-main") -> bool:
    if not PROCESS_LOCK_ENABLED:
        return True
    if _PROCESS_LOCK_OWNED["owner"] == owner:
        touch_process_lock()
        return True
    now = time.time()
    for _ in range(2):
        try:
            fd = os.open(str(PROCESS_LOCK_FILE), os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            with os.fdopen(fd, "w", encoding="utf-8") as handle:
                json.dump({"pid": os.getpid(), "owner": owner, "at": now}, handle)
            _PROCESS_LOCK_OWNED["owner"] = owner
            return True
        except FileExistsError:
            try:
                data = json.loads(PROCESS_LOCK_FILE.read_text(encoding="utf-8"))
                stale = (now - float(data.get("at") or 0) > PROCESS_LOCK_TTL
                         or str(data.get("pid") or "") == str(os.getpid()))
                holder = str(data.get("owner") or "unknown")
            except (OSError, ValueError, TypeError):
                stale, holder = True, "unknown"
            if not stale:
                log_step("SERVER", "LOCK", f"{owner} 未取得租约，{holder} 正在运行")
                return False
            PROCESS_LOCK_FILE.unlink(missing_ok=True)
    return False


def touch_process_lock() -> None:
    """常驻调度每轮续租，避免长跑进程被误判为僵死锁。"""
    if not PROCESS_LOCK_ENABLED or not _PROCESS_LOCK_OWNED["owner"]:
        return
    try:
        PROCESS_LOCK_FILE.write_text(json.dumps({
            "pid": os.getpid(), "owner": _PROCESS_LOCK_OWNED["owner"], "at": time.time(),
        }), encoding="utf-8")
    except OSError:
        pass


def release_process_lock() -> None:
    if not _PROCESS_LOCK_OWNED["owner"]:
        return
    try:
        data = json.loads(PROCESS_LOCK_FILE.read_text(encoding="utf-8"))
        if str(data.get("pid") or "") == str(os.getpid()):
            PROCESS_LOCK_FILE.unlink(missing_ok=True)
    except (OSError, ValueError):
        pass
    _PROCESS_LOCK_OWNED["owner"] = ""


def _clean_profile_value(value: str) -> str:
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in {"'", '"'}:
        return value[1:-1]
    return value


def _profile_records(index_path: Path) -> list[dict[str, str]]:
    """读取 Clash Verge profiles.yaml 中的订阅名称和随机文件名。"""
    if not index_path.is_file():
        return []
    records: list[dict[str, str]] = []
    current: dict[str, str] | None = None
    for line in index_path.read_text(encoding="utf-8").splitlines():
        uid_match = re.match(r"^\s*-\s+uid:\s*(.*?)\s*$", line)
        if uid_match:
            if current:
                records.append(current)
            current = {"uid": _clean_profile_value(uid_match.group(1))}
            continue
        if current is None:
            continue
        field_match = re.match(r"^\s+(name|file):\s*(.*?)\s*$", line)
        if field_match:
            current[field_match.group(1)] = _clean_profile_value(field_match.group(2))
    if current:
        records.append(current)
    return records


def _available_config_groups(config_path: Path) -> list[tuple[str, dict[str, list[str]]]]:
    """读取单个订阅 YAML 中所有代理组及其可用叶子节点。"""
    _environment_components()
    from clash_vpn import NODE_REGION_LABELS, _usable_node

    try:
        config = yaml.safe_load(config_path.read_text(encoding="utf-8")) or {}
    except (OSError, UnicodeError, yaml.YAMLError):
        return []
    if not isinstance(config, dict):
        return []
    proxies = {
        str(item.get("name")): item
        for item in (config.get("proxies") or [])
        if isinstance(item, dict) and item.get("name")
    }
    groups: list[tuple[str, dict[str, list[str]]]] = []
    seen_names: set[str] = set()
    for item in config.get("proxy-groups") or []:
        if not isinstance(item, dict):
            continue
        name = str(item.get("name") or "").strip()
        if not name or name in seen_names:
            continue
        seen_names.add(name)
        regions: dict[str, list[str]] = {}
        for raw_node in item.get("proxies") or []:
            node = str(raw_node).strip()
            if not _usable_node(node, proxies.get(node)):
                continue
            region = next(
                (label for label in NODE_REGION_LABELS if label in node), "其他"
            )
            regions.setdefault(region, []).append(node)
        if regions:
            groups.append((name, regions))
    return groups


def _minimal_groups_covering_all_nodes(
    groups: list[tuple[str, dict[str, list[str]]]],
) -> list[tuple[str, dict[str, list[str]]]]:
    """选出覆盖全部可用叶子节点所需的最少代理组。"""
    all_nodes = {
        node
        for _name, regions in groups
        for nodes in regions.values()
        for node in nodes
    }
    remaining = set(all_nodes)
    chosen: list[tuple[str, dict[str, list[str]]]] = []
    while remaining:
        best = max(
            groups,
            key=lambda item: len(
                remaining.intersection(
                    node for nodes in item[1].values() for node in nodes
                )
            ),
        )
        gains = remaining.intersection(
            node for nodes in best[1].values() for node in nodes
        )
        if not gains:
            break
        chosen.append(best)
        remaining.difference_update(gains)
    return chosen


def _subscription_is_excluded(name: str, uid: str, file_name: str) -> bool:
    """按 CLASH_EXCLUDE_SUBSCRIPTIONS 排除订阅（匹配名称/uid/文件名，支持子串与 * 通配）。"""
    patterns = CONFIG.clash_excluded_subscriptions
    if not patterns:
        return False
    candidates = {
        value.strip().casefold()
        for value in (name, uid, file_name)
        if value and value.strip() and value.strip().casefold() not in {"null", "none"}
    }
    for pattern in patterns:
        if any(fnmatch.fnmatchcase(candidate, pattern) for candidate in candidates):
            return True
        if not any(char in pattern for char in "*?["):
            if any(pattern in candidate for candidate in candidates):
                return True
    return False


def discover_clash_subscriptions() -> tuple[ClashSubscription, ...]:
    """自动加载全部已有订阅，并展开每个订阅的所有可用叶子节点代理组。"""
    subscriptions: list[ClashSubscription] = []
    seen: set[Path] = set()
    used_names: set[str] = set()
    if CONFIG.clash_auto_discover_subscriptions:
        index_path = CONFIG.clash_profiles_index.resolve()
        for record in _profile_records(index_path):
            file_name = str(record.get("file") or "").strip()
            if not file_name:
                continue
            candidate = (index_path.parent / "profiles" / file_name).resolve()
            base_name = str(record.get("name") or record.get("uid") or candidate.stem).strip()
            uid = str(record.get("uid") or candidate.stem).strip()
            if _subscription_is_excluded(base_name, uid, file_name):
                log_step(base_name, "CLASH", "订阅已在 CLASH_EXCLUDE_SUBSCRIPTIONS 中排除，跳过")
                continue
            if not candidate.is_file() or candidate in seen:
                continue
            try:
                groups = _available_config_groups(candidate)
            except Exception as exc:
                log_step(record.get("name", file_name), "CLASH", f"订阅读取失败，已跳过：{exc}")
                continue
            seen.add(candidate)
            for group_name, _regions in _minimal_groups_covering_all_nodes(groups):
                provider_name = base_name
                if provider_name.casefold() in used_names:
                    provider_name = f"{base_name}#{group_name}"
                if provider_name.casefold() in used_names:
                    provider_name = f"{base_name}#{uid[:8]}@{group_name}"
                suffix = 2
                while provider_name.casefold() in used_names:
                    provider_name = f"{base_name}#{suffix}"
                    suffix += 1
                used_names.add(provider_name.casefold())
                subscriptions.append(ClashSubscription(
                    name=provider_name,
                    config=str(candidate),
                    group=group_name,
                ))
    fallback = Path(CLASH_BASE_CONFIG).expanduser().resolve()
    if fallback.is_file() and fallback not in seen:
        try:
            fallback_groups = _available_config_groups(fallback)
        except Exception:
            fallback_groups = []
        for group_name, _regions in _minimal_groups_covering_all_nodes(fallback_groups) or [
            (CLASH_PROXY_GROUP, {})
        ]:
            provider_name = "默认配置"
            suffix = 2
            while provider_name.casefold() in used_names:
                provider_name = f"默认配置#{suffix}"
                suffix += 1
            used_names.add(provider_name.casefold())
            subscriptions.append(ClashSubscription(
                name=provider_name,
                config=str(fallback),
                group=group_name,
            ))
    if not subscriptions:
        raise RuntimeError(f"没有发现可用 Clash 订阅：{CONFIG.clash_profiles_index}")
    return tuple(subscriptions)


def refresh_clash_subscriptions(force: bool = False) -> tuple[ClashSubscription, ...]:
    """周期性重新加载 Clash Verge 的全部订阅与代理组。"""
    global _CLASH_SUBSCRIPTIONS_CACHE, _CLASH_SUBSCRIPTIONS_REFRESHED_AT
    if not CONFIG.clash_auto_discover_subscriptions:
        return _CLASH_SUBSCRIPTIONS_CACHE
    with _CLASH_POOL_LOCK:
        now = time.monotonic()
        if (
            not force
            and _CLASH_SUBSCRIPTIONS_CACHE
            and now - _CLASH_SUBSCRIPTIONS_REFRESHED_AT < CONFIG.clash_subscriptions_refresh_seconds
        ):
            return _CLASH_SUBSCRIPTIONS_CACHE
        updated = discover_clash_subscriptions()
        _CLASH_SUBSCRIPTIONS_CACHE = updated
        _CLASH_SUBSCRIPTIONS_REFRESHED_AT = now
        log_step("SERVER", "CLASH", f"已加载 {len(updated)} 个订阅代理组")
        return updated


def _clash_pool_signature(
    candidates: list[tuple[ClashSubscription, str, str]],
) -> str:
    digest = hashlib.sha256()
    for subscription, region, node in candidates:
        digest.update(subscription.name.encode("utf-8"))
        digest.update(b"\0")
        digest.update(subscription.group.encode("utf-8"))
        digest.update(b"\0")
        digest.update(region.encode("utf-8"))
        digest.update(b"\0")
        digest.update(node.encode("utf-8"))
        digest.update(b"\n")
    return digest.hexdigest()


def clash_pool_candidates() -> list[tuple[ClashSubscription, str, str]]:
    """把每个订阅的所有可用节点交错合并，并按订阅文件去重。"""
    ClashVpnManager, _isolated_runtime_is_live, _TgeBrowserClient = _environment_components()
    subscriptions = _CLASH_SUBSCRIPTIONS_CACHE or discover_clash_subscriptions()
    provider_nodes: list[list[tuple[ClashSubscription, str, str]]] = []
    seen_nodes: set[tuple[str, str]] = set()
    maximum = 0
    for subscription in subscriptions:
        try:
            regions = ClashVpnManager.available_config_nodes(
                subscription.config, subscription.group
            )
        except Exception as exc:
            log_step(subscription.name, "CLASH", f"订阅读取失败，已跳过：{exc}")
            continue
        config_key = str(Path(subscription.config).expanduser().resolve())
        flattened: list[tuple[ClashSubscription, str, str]] = []
        for region, nodes in regions.items():
            for node in nodes:
                node_key = (config_key, node)
                if node_key in seen_nodes:
                    continue
                seen_nodes.add(node_key)
                flattened.append((subscription, region, node))
        provider_nodes.append(flattened)
        maximum = max(maximum, len(flattened))
    result: list[tuple[ClashSubscription, str, str]] = []
    for node_index in range(maximum):
        for nodes in provider_nodes:
            if node_index < len(nodes):
                result.append(nodes[node_index])
    return result


def select_clash_pool_node(runtime_file: Path) -> tuple[ClashSubscription, str]:
    """从全订阅节点池选一个未被其他账户租用的节点并持久化游标。"""
    ClashVpnManager, _isolated_runtime_is_live, _TgeBrowserClient = _environment_components()
    with _CLASH_POOL_LOCK:
        candidates = clash_pool_candidates()
        if not candidates:
            raise RuntimeError("Clash 全订阅池中没有可用叶子节点")
        leased, _exit_ips = ClashVpnManager._active_leases(
            runtime_file, ACCOUNT_SESSION_TTL_SECONDS
        )
        cursor = 0
        signature = _clash_pool_signature(candidates)
        cursor_file = CONFIG.clash_pool_cursor_file
        if cursor_file.is_file():
            try:
                cursor_state = json.loads(cursor_file.read_text(encoding="utf-8"))
                cursor = 0 if cursor_state.get("pool_signature") != signature else int(cursor_state.get("cursor", 0))
            except (OSError, ValueError, TypeError, json.JSONDecodeError):
                cursor = 0
        for offset in range(len(candidates)):
            index = (cursor + offset) % len(candidates)
            subscription, _region, node = candidates[index]
            lease_key = ClashVpnManager.lease_key(subscription.name, node)
            if lease_key in leased:
                continue
            cursor_file.parent.mkdir(parents=True, exist_ok=True)
            cursor_file.write_text(json.dumps({
                "cursor": (index + 1) % len(candidates),
                "provider": subscription.name,
                "node": node,
                "candidate_count": len(candidates),
                "pool_signature": signature,
                "updated_at": time.time(),
            }, ensure_ascii=False, indent=2), encoding="utf-8")
            return subscription, node
    raise RuntimeError("Clash 全订阅池的节点当前均被其他账户占用")


def _allocate_cdp_port() -> int:
    global _NEXT_CDP_PORT
    while True:
        port = _NEXT_CDP_PORT
        _NEXT_CDP_PORT += 1
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
            probe.settimeout(0.2)
            if probe.connect_ex(("127.0.0.1", port)) != 0:
                return port


def _environment_paths(owner_key: str, generation: int) -> dict[str, Path]:
    digest = hashlib.sha256(owner_key.casefold().encode("utf-8")).hexdigest()[:16]
    root = TASK_ENVIRONMENT_DIR / f"{digest}-generation-{generation}"
    return {
        "root": root,
        "browser": root / "browser_state.json",
        "clash": root / "clash_runtime.json",
        "vpn": root / "vpn_state.json",
    }


def _create_managed_environment(owner_key: str, generation: int) -> AccountEnvironment:
    """为单个账户创建独立 verge-mihomo 进程与 TgeBrowser 环境。"""
    if not TGEBROWSER_TOKEN:
        raise RuntimeError("TGEBROWSER_TOKEN is required for tgebrowser_clash mode")
    ClashVpnManager, _isolated_runtime_is_live, TgeBrowserClient = _environment_components()
    paths = _environment_paths(owner_key, generation)
    paths["root"].mkdir(parents=True, exist_ok=True)
    subscription, preferred_node = select_clash_pool_node(paths["clash"])
    vpn = ClashVpnManager(
        CLASH_CONTROLLER,
        CLASH_SECRET,
        subscription.group,
        CLASH_MIXED_PROXY,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    try:
        runtime = vpn.ensure_isolated(
            paths["clash"],
            paths["vpn"],
            f"helan:{owner_key}",
            ACCOUNT_SESSION_TTL_SECONDS,
            rotate=generation > 1,
            mihomo_executable=CLASH_MIHOMO_EXECUTABLE,
            base_config=subscription.config,
            provider_name=subscription.name,
            preferred_node=preferred_node,
        )
    except Exception:
        # 出口 IP 检测失败 / 租约冲突时 ensure_isolated 只结束进程，目录与状态文件仍会残留。
        shutil.rmtree(paths["root"], ignore_errors=True)
        raise
    log_step(
        owner_key,
        "CLASH",
        f"订阅={subscription.name}, 代理组={subscription.group}, 节点={runtime.assignment.node}",
    )
    browser_client = TgeBrowserClient(
        TGEBROWSER_API_URL,
        TGEBROWSER_TOKEN,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    try:
        browser = browser_client.ensure_persistent(
            paths["browser"],
            re.sub(r"[^A-Za-z0-9_.-]+", "_", owner_key)[:80],
            runtime.proxy_url,
            TLSCONTACT_URL,
            ACCOUNT_SESSION_TTL_SECONDS,
        )
    except Exception:
        # 浏览器创建失败时，已启动的独立 Mihomo 必须关闭，已建的环境与缓存必须删除。
        try:
            browser_client.destroy_persistent(paths["browser"])
        except Exception:
            pass
        try:
            live = ClashVpnManager.load_runtime(paths["clash"])
            if live is not None:
                ClashVpnManager.destroy_isolated(live, paths["clash"])
        except Exception:
            pass
        shutil.rmtree(paths["root"], ignore_errors=True)
        raise
    return AccountEnvironment(
        email=owner_key,
        debug_port=browser.debug_port,
        profile_dir=paths["root"],
        proxy=runtime.proxy_url,
        generation=generation,
        environment_dir=paths["root"],
        browser_state_file=paths["browser"],
        clash_runtime_file=paths["clash"],
        vpn_state_file=paths["vpn"],
        managed_by_tgebrowser=True,
    )


def destroy_account_environment(environment: AccountEnvironment) -> None:
    """关闭浏览器 + 独立 Mihomo，并删除该代环境的状态/缓存目录。"""
    try:
        if environment.managed_by_tgebrowser:
            ClashVpnManager, _isolated_runtime_is_live, TgeBrowserClient = _environment_components()
            browser_client = TgeBrowserClient(
                TGEBROWSER_API_URL,
                TGEBROWSER_TOKEN,
                timeout=REQUEST_TIMEOUT_SECONDS,
            )
            if environment.browser_state_file is not None:
                browser_client.destroy_persistent(environment.browser_state_file)
            if environment.clash_runtime_file is not None:
                runtime = ClashVpnManager.load_runtime(environment.clash_runtime_file)
                if runtime is not None:
                    ClashVpnManager.destroy_isolated(runtime, environment.clash_runtime_file)
    finally:
        # destroy_persistent 已删除 TgeBrowser profile 缓存与 browser_state.json，
        # 这里再清掉本代 clash_runtime/、vpn_state.json 等残留。
        root = environment.environment_dir or environment.profile_dir
        if root is not None:
            try:
                shutil.rmtree(root, ignore_errors=True)
            except Exception:
                pass


def discard_failed_environment(owner_key: str, reason: str = "") -> None:
    """失败时关闭环境、删缓存并从复用表中移除，下一次尝试强制新建。"""
    key = owner_key.casefold()
    _ACCOUNT_RUNTIMES.pop(key, None)
    environment = _ACCOUNT_ENVIRONMENTS.pop(key, None)
    if environment is None:
        return
    try:
        destroy_account_environment(environment)
        log_step(
            owner_key, "ENV",
            f"failed_environment_closed; reason={reason}; "
            f"dir={getattr(environment, 'environment_dir', None)}",
        )
    except Exception as exc:
        log_step(owner_key, "ENV", f"失败环境清理异常：{exc}")


def account_environment(owner_key: str, force_new: bool = False) -> AccountEnvironment:
    """获取账户环境；同一账户复用同一套浏览器与代理，force_new 时轮换。"""
    key = owner_key.casefold()
    current = _ACCOUNT_ENVIRONMENTS.get(key)
    if current is not None and not force_new:
        return current
    generation = (current.generation + 1) if current is not None else 1
    if current is not None and force_new:
        destroy_account_environment(current)
        _ACCOUNT_ENVIRONMENTS.pop(key, None)
    environment = None if force_new else acquire_warm_environment(key)
    if environment is None:
        environment = _create_managed_environment(owner_key, generation)
    else:
        environment.generation = generation
        environment.email = owner_key
    _ACCOUNT_ENVIRONMENTS[key] = environment
    return environment


def warm_environment_is_fresh(environment: AccountEnvironment) -> bool:
    if time.time() - environment.created_at >= CONFIG.prewarm_max_age_seconds:
        return False
    if environment.cf_state is None:
        return False
    if time.monotonic() - environment.cf_state.created_at >= CF_TTL_SECONDS:
        return False
    try:
        with urllib.request.urlopen(
            f"http://127.0.0.1:{environment.debug_port}/json/version", timeout=1
        ):
            pass
        ClashVpnManager, isolated_runtime_is_live, _TgeBrowserClient = _environment_components()
        runtime = (
            ClashVpnManager.load_runtime(environment.clash_runtime_file)
            if environment.clash_runtime_file is not None else None
        )
        return runtime is not None and isolated_runtime_is_live(runtime)
    except Exception:
        return False


def acquire_warm_environment(owner_key: str) -> AccountEnvironment | None:
    """领取一个已过 CF 的匿名预热环境，减少新账户等待。"""
    expired: list[AccountEnvironment] = []
    selected: AccountEnvironment | None = None
    with _WARM_ENVIRONMENT_POOL_LOCK:
        while _WARM_ENVIRONMENT_POOL:
            candidate = _WARM_ENVIRONMENT_POOL.pop(0)
            if warm_environment_is_fresh(candidate):
                selected = candidate
                break
            expired.append(candidate)
    for candidate in expired:
        try:
            destroy_account_environment(candidate)
        except Exception as exc:
            log_step(candidate.prewarm_pool_id, "PREWARM", f"过期清理失败：{exc}")
    if selected is not None:
        selected.email = owner_key
        log_step(owner_key, "PREWARM", f"已领取预热环境 {selected.prewarm_pool_id}")
    return selected


def create_prewarmed_environment() -> AccountEnvironment:
    """建立匿名环境并预先完成 Cloudflare 挑战。"""
    prewarm_id = f"prewarm-{uuid.uuid4().hex[:8]}"
    environment = _create_managed_environment(prewarm_id, 1)
    environment.prewarm_pool_id = prewarm_id
    try:
        _environment, cf_state = refresh_cloudflare_state(prewarm_id)
    except Exception:
        discard_failed_environment(prewarm_id, "prewarm_cf_failed")
        raise
    environment.cf_state = cf_state
    return environment


def is_cloudflare_cookie(cookie: dict | str) -> bool:
    name = str(cookie.get("name") if isinstance(cookie, dict) else cookie or "").casefold()
    return name == "cf_clearance" or name.startswith("__cf") or name.startswith("_cf")


def canonical_browser_header_name(name: str) -> str:
    lower = name.casefold()
    known = {"user-agent": "User-Agent", "accept-language": "Accept-Language", "dnt": "DNT"}
    if lower in known:
        return known[lower]
    if lower.startswith("sec-ch-ua"):
        return "-".join(
            "CH" if part == "ch" else "UA" if part == "ua" else part.capitalize()
            for part in lower.split("-")
        )
    return name


def browser_identity_headers_from_cdp(
    identity: dict[str, Any],
    observed_headers: dict[str, str] | None = None,
) -> dict[str, str]:
    """按浏览器 navigator 信息构造主文档身份头，优先采用 CDP 捕获的真实头。"""
    headers: dict[str, str] = {}
    user_agent = str(identity.get("userAgent") or "").strip()
    if user_agent:
        headers["User-Agent"] = user_agent
    languages = [str(item).strip() for item in identity.get("languages") or [] if str(item).strip()]
    fallback_language = str(identity.get("language") or "").strip()
    if not languages and fallback_language:
        languages = [fallback_language]
    if languages:
        values = [languages[0]]
        for index, language in enumerate(languages[1:], 1):
            values.append(f"{language};q={max(0.1, 1.0 - index * 0.1):.1f}")
        headers["Accept-Language"] = ",".join(values)
    user_agent_data = identity.get("userAgentData")
    if isinstance(user_agent_data, dict):
        brands = []
        for item in user_agent_data.get("brands") or []:
            if not isinstance(item, dict):
                continue
            brand = str(item.get("brand") or "").replace("\\", "\\\\").replace('"', '\\"')
            version = str(item.get("version") or "").replace("\\", "\\\\").replace('"', '\\"')
            if brand and version:
                brands.append(f'"{brand}";v="{version}"')
        if brands:
            headers["Sec-CH-UA"] = ", ".join(brands)
        headers["Sec-CH-UA-Mobile"] = "?1" if user_agent_data.get("mobile") else "?0"
        platform = str(user_agent_data.get("platform") or "").strip()
        if platform:
            headers["Sec-CH-UA-Platform"] = f'"{platform}"'
    headers.setdefault("Accept", "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8")
    headers.setdefault("Accept-Encoding", "gzip, deflate, br, zstd")
    headers.setdefault("Upgrade-Insecure-Requests", "1")
    headers.setdefault("Sec-Fetch-Dest", "document")
    headers.setdefault("Sec-Fetch-Mode", "navigate")
    headers.setdefault("Sec-Fetch-Site", "none")
    headers.setdefault("Sec-Fetch-User", "?1")
    for name, value in (observed_headers or {}).items():
        if str(value).strip():
            headers[canonical_browser_header_name(str(name))] = str(value)
    return headers


def impersonate_from_user_agent(user_agent: str) -> str:
    """让 curl_cffi 的 TLS 指纹与真实浏览器主版本一致。"""
    match = re.search(r"Chrome/(\d+)\.", user_agent or "")
    candidate = f"chrome{match.group(1)}" if match else ""
    if candidate in SUPPORTED_IMPERSONATIONS:
        return candidate
    return "chrome142" if "chrome142" in SUPPORTED_IMPERSONATIONS else "chrome145"


def _cdp_target(debug_port: int) -> dict[str, Any]:
    with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=5) as response:
        targets = json.load(response)
    pages = [
        item for item in targets
        if item.get("type") == "page" and "tlscontact.com" in item.get("url", "")
    ]
    preferred = next(
        (item for item in pages if TLS_DOMAIN in item.get("url", "")), None
    )
    target = preferred or (pages[0] if pages else None)
    if target is None:
        raise RuntimeError(f"TLScontact page not found on CDP {debug_port}")
    return target


def _cdp_call(ws: Any, message_id: int, method: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
    """发一条 CDP 命令并等待同 id 响应，忽略期间混入的事件消息。"""
    payload: dict[str, Any] = {"id": message_id, "method": method}
    if params:
        payload["params"] = params
    ws.send(json.dumps(payload))
    while True:
        message = json.loads(ws.recv())
        if message.get("id") != message_id:
            continue
        if "error" in message:
            raise RuntimeError(f"CDP {method} failed: {message['error']}")
        return message.get("result") or {}


CAPTCHA_SITE_KEY_RE = re.compile(r'"provider"\s*:\s*"google"\s*,\s*"siteKey"\s*:\s*"([^"]+)"')
DEFAULT_CAPTCHA_SITE_KEY = "6Ld4anQfAAAAAJopsGmLxXMLkT111CByqsUqKmk9"


def cdp_captcha_token(debug_port: int, action: str = "LOGIN") -> str:
    """在已过 CF 的页面执行 Google reCAPTCHA v3，取得新鲜的 captchaToken。"""
    if not debug_port:
        return ""
    try:
        target = _cdp_target(debug_port)
        ws = websocket.create_connection(
            target["webSocketDebuggerUrl"], timeout=25, suppress_origin=True
        )
    except Exception as exc:
        log_step("CF", "CAPTCHA", f"CDP 连接失败：{type(exc).__name__}: {exc}")
        return ""
    try:
        expression = (
            "(async () => {"
            " if (!window.grecaptcha || !window.grecaptcha.execute) return '';"
            " const m = document.documentElement.outerHTML.match("
            + json.dumps(CAPTCHA_SITE_KEY_RE.pattern) + ");"
            " const key = (m && m[1]) || " + json.dumps(DEFAULT_CAPTCHA_SITE_KEY) + ";"
            " try { return await window.grecaptcha.execute(key, {action:"
            + json.dumps(action) + "}); }"
            " catch(e) { return ''; }"
            "})()"
        )
        result = _cdp_call(ws, 91, "Runtime.evaluate", {
            "expression": expression, "returnByValue": True, "awaitPromise": True,
        })
        return str((result.get("result") or {}).get("value") or "").strip()
    except Exception as exc:
        log_step("CF", "CAPTCHA", f"reCAPTCHA 获取失败：{type(exc).__name__}: {exc}")
        return ""
    finally:
        ws.close()


def chrome_bootstrap(debug_port: int = 9222) -> tuple[str, str, str, list[dict], dict[str, str]]:
    """从已过 CF 的浏览器导出全量 Cookie、UA 与主文档身份头。"""
    target = _cdp_target(debug_port)
    ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=10, suppress_origin=True)
    try:
        cookie_result = _cdp_call(ws, 1, "Storage.getCookies")
        identity_result = _cdp_call(ws, 2, "Runtime.evaluate", {
            "expression": "({userAgent:navigator.userAgent||'',language:navigator.language||'',languages:Array.from(navigator.languages||[]).filter(Boolean),userAgentData:navigator.userAgentData?{brands:Array.from(navigator.userAgentData.brands||[]),mobile:!!navigator.userAgentData.mobile,platform:navigator.userAgentData.platform||''}:null})",
            "returnByValue": True,
        })
        page_result = _cdp_call(ws, 3, "Runtime.evaluate", {
            "expression": "({title:document.title||'',text:document.body?.innerText?.slice(0,1200)||'',url:location.href,challenge:Boolean(window._cf_chl_opt)||Boolean(document.querySelector('script[src*=\"challenge-platform\"],#challenge-running,#challenge-stage'))})",
            "returnByValue": True,
        })
    finally:
        ws.close()
    browser_cookies = [
        dict(item) for item in cookie_result.get("cookies", [])
        if item.get("name")
    ]
    cookies = {item["name"]: item["value"] for item in browser_cookies}
    clearance = cookies.get("cf_clearance", "")
    identity = identity_result.get("result", {}).get("value") or {}
    user_agent = str(identity.get("userAgent") or "").strip() or USER_AGENT
    headers = browser_identity_headers_from_cdp(
        identity, _OBSERVED_BROWSER_HEADERS.get(debug_port)
    )
    page_state = page_result.get("result", {}).get("value") or {}
    challenge_text = f"{page_state.get('title', '')}\n{page_state.get('text', '')}".casefold()
    blocked_markers = (
        "attention required", "sorry, you have been blocked",
        "you are unable to access", "access denied",
    )
    challenge_markers = (
        "just a moment", "performing security verification", "security verification",
        "正在进行安全验证", "请稍候", "cf-chl-", "cloudflare ray id",
    )
    if any(marker in challenge_text for marker in blocked_markers):
        raise RuntimeError(f"Cloudflare blocked page is active: {page_state.get('url', '')}")
    if page_state.get("challenge") or any(marker in challenge_text for marker in challenge_markers):
        raise RuntimeError(f"Cloudflare challenge is still active: {page_state.get('url', '')}")
    # 站点改版后 CF 可能只发 __cf_bm / Turnstile，不再下发 cf_clearance。
    # 页面已明确不是挑战/拦截页时按无 clearance 继续；业务请求若被拦会走 403 刷新逻辑。
    if not clearance:
        page_url = str(page_state.get("url") or "")
        if page_url.startswith("chrome-error:") or not cookies:
            raise RuntimeError(
                f"Chrome page is not loaded: url={page_url}; cookies={','.join(sorted(cookies))}"
            )
        log_step(
            "CF", "BOOTSTRAP",
            f"cf_clearance 缺失但页面已过挑战，按无 clearance 继续; url={page_url}; "
            f"cookies={','.join(sorted(cookies))}",
        )
    return clearance, cookies.get("__cf_bm", ""), user_agent, browser_cookies, headers


def refresh_chrome_page(debug_port: int = 9222) -> None:
    """强制刷新当前页面并捕获浏览器真实主文档请求头。"""
    target = _cdp_target(debug_port)
    ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=20, suppress_origin=True)
    try:
        ws.send(json.dumps({"id": 1, "method": "Network.enable"}))
        ws.send(json.dumps({"id": 2, "method": "Page.reload", "params": {"ignoreCache": True}}))
        while True:
            message = json.loads(ws.recv())
            if message.get("method") == "Network.requestWillBeSent":
                request = message.get("params", {}).get("request") or {}
                if request.get("type") == "Document":
                    observed = _OBSERVED_BROWSER_HEADERS.setdefault(debug_port, {})
                    for name, value in (request.get("headers") or {}).items():
                        lower = str(name).casefold()
                        if lower in CAPTURED_BROWSER_HEADER_NAMES or lower.startswith("sec-ch-ua"):
                            observed[canonical_browser_header_name(lower)] = str(value)
            if message.get("id") == 2:
                break
    finally:
        ws.close()
    time.sleep(3)


def direct_browser_state(debug_port: int = 0, proxy: str = "") -> CloudflareState:
    """直连模式：可选从辅助 Chrome 导出身份头与 Cookie，否则用纯 curl_cffi 默认身份。"""
    headers: dict[str, str] = {}
    cookies: list[dict] = []
    user_agent = USER_AGENT
    if debug_port > 0:
        try:
            _clearance, _cf_bm, user_agent, cookies, headers = chrome_bootstrap(debug_port)
        except (RuntimeError, StopIteration, KeyError, urllib.error.URLError,
                websocket.WebSocketException) as exc:
            log_step(
                "DIRECT", "BOOTSTRAP",
                f"辅助浏览器不可用，回退纯协议身份：{type(exc).__name__}: {exc}",
            )
    return CloudflareState(
        clearance="", cf_bm="", user_agent=user_agent, browser_cookies=cookies,
        created_at=time.monotonic(), proxy=proxy, debug_port=debug_port, headers=headers,
    )


def _account_proxy_environment(owner_key: str) -> AccountEnvironment:
    """直连模式下为单账户租用独立 Mihomo 出口节点（不启动 TgeBrowser）。"""
    ClashVpnManager, _isolated_runtime_is_live, _TgeBrowserClient = _environment_components()
    digest = hashlib.sha256(owner_key.strip().casefold().encode("utf-8")).hexdigest()[:16]
    root = TASK_ENVIRONMENT_DIR / "account-proxies" / digest
    runtime_file = root / "clash_runtime.json"
    owner_file = root / "owner.json"
    existing = ClashVpnManager.load_runtime(runtime_file)
    if (
        existing is not None
        and time.time() - existing.created_at < ACCOUNT_SESSION_TTL_SECONDS
        and _isolated_runtime_is_live(existing)
        and owner_file.is_file()
        and owner_file.read_text(encoding="utf-8").strip() == owner_key
    ):
        return AccountEnvironment(
            email=owner_key, debug_port=HELAN_CDP_PORT, profile_dir=root,
            proxy=existing.proxy_url, cf_state=None, generation=1,
            environment_dir=root, clash_runtime_file=runtime_file,
            managed_by_tgebrowser=False, created_at=time.time(),
        )
    root.mkdir(parents=True, exist_ok=True)
    subscription, preferred_node = select_clash_pool_node(runtime_file)
    manager = ClashVpnManager(
        CLASH_CONTROLLER,
        CLASH_SECRET,
        subscription.group,
        CLASH_MIXED_PROXY,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    runtime = manager.ensure_isolated(
        runtime_file,
        root / "vpn_state.json",
        f"helan-main:{owner_key}",
        ACCOUNT_SESSION_TTL_SECONDS,
        mihomo_executable=CLASH_MIHOMO_EXECUTABLE,
        base_config=subscription.config,
        provider_name=subscription.name,
        preferred_node=preferred_node,
    )
    owner_file.write_text(owner_key, encoding="utf-8")
    log_step(owner_key, "CLASH", f"订阅={subscription.name}, 代理组={subscription.group}, 节点={runtime.assignment.node}")
    return AccountEnvironment(
        email=owner_key, debug_port=HELAN_CDP_PORT, profile_dir=root,
        proxy=runtime.proxy_url, cf_state=None, generation=1,
        environment_dir=root, clash_runtime_file=runtime_file,
        managed_by_tgebrowser=False, created_at=time.time(),
    )


def _destroy_account_proxy(environment: AccountEnvironment) -> None:
    """释放独立 Mihomo 客户端并清理租约目录。"""
    if environment.clash_runtime_file is None:
        return
    ClashVpnManager, _isolated_runtime_is_live, _TgeBrowserClient = _environment_components()
    runtime = ClashVpnManager.load_runtime(environment.clash_runtime_file)
    if runtime is not None:
        try:
            ClashVpnManager.destroy_isolated(runtime, environment.clash_runtime_file)
        except Exception as exc:
            log_step(environment.email, "CLASH", f"独立代理销毁失败：{exc}")
    root = environment.environment_dir or environment.clash_runtime_file.parent
    shutil.rmtree(root, ignore_errors=True)


def refresh_cloudflare_state(owner_key: str, force: bool = False) -> tuple[AccountEnvironment, CloudflareState]:
    """取得账户可用的 CF 状态；8 分钟内复用，过期用该账户自己的浏览器刷新。"""
    if DIRECT_PROTOCOL:
        # 站点直连可用时无需 TgeBrowser/Mihomo；可选为每账户租用独立 Mihomo 出口节点。
        proxy = HELAN_PROXY
        environment = None
        if ACCOUNT_PROXY_POOL_ENABLED and not proxy:
            cached_env = _ACCOUNT_ENVIRONMENTS.get(owner_key.casefold())
            if cached_env is not None and cached_env.clash_runtime_file is not None:
                runtime = _environment_components()[0].load_runtime(cached_env.clash_runtime_file)
                cached_env.proxy = runtime.proxy_url if runtime is not None else ""
            try:
                environment = _account_proxy_environment(owner_key)
                proxy = environment.proxy
            except Exception as exc:
                log_step(owner_key, "CLASH", f"独立代理池分配失败，回退直连：{type(exc).__name__}: {exc}")
                if cached_env is not None:
                    _destroy_account_proxy(cached_env)
                _ACCOUNT_ENVIRONMENTS.pop(owner_key.casefold(), None)
        cf_state = direct_browser_state(HELAN_CDP_PORT, proxy)
        if environment is None:
            environment = AccountEnvironment(
                email=owner_key, debug_port=HELAN_CDP_PORT, profile_dir=None,
                proxy=proxy, cf_state=cf_state, generation=1,
                managed_by_tgebrowser=False, created_at=time.time(),
            )
        else:
            environment.cf_state = cf_state
        _ACCOUNT_ENVIRONMENTS[owner_key.casefold()] = environment
        runtime = _ACCOUNT_RUNTIMES.get(owner_key.casefold())
        if runtime is not None:
            runtime.protocol.merge_cf_state(cf_state)
            runtime.server.merge_cf_state(cf_state)
        return environment, cf_state
    environment = account_environment(owner_key)
    now = time.monotonic()
    if (
        environment.cf_state is not None
        and not force
        and now - environment.cf_state.created_at < CF_TTL_SECONDS
    ):
        return environment, environment.cf_state

    last_error: BaseException | None = None
    max_proxy_attempts = CONFIG.network_rotation_attempts
    for attempt in range(1, max_proxy_attempts + 1):
        if environment.cf_state is not None:
            refresh_chrome_page(environment.debug_port)
        for waited in range(CONFIG.cf_wait_seconds):
            try:
                clearance, cf_bm, user_agent, browser_cookies, headers = chrome_bootstrap(
                    environment.debug_port
                )
                environment.cf_state = CloudflareState(
                    clearance=clearance,
                    cf_bm=cf_bm,
                    user_agent=user_agent,
                    browser_cookies=browser_cookies,
                    created_at=time.monotonic(),
                    proxy=environment.proxy,
                    debug_port=environment.debug_port,
                    headers=headers,
                )
                runtime = _ACCOUNT_RUNTIMES.get(owner_key.casefold())
                if runtime is not None:
                    # 仅合并 CF Cookie，保留 _auth_session 登录态。
                    runtime.protocol.merge_cf_state(environment.cf_state)
                    runtime.server.merge_cf_state(environment.cf_state)
                return environment, environment.cf_state
            except (RuntimeError, StopIteration, KeyError, urllib.error.URLError, websocket.WebSocketException) as exc:
                last_error = exc
                if waited == 0 or (waited + 1) % CONFIG.cf_refresh_seconds == 0:
                    log_step(
                        owner_key, "CF",
                        f"cf_bootstrap_pending; attempt={attempt}/{max_proxy_attempts}; "
                        f"waited={waited + 1}s; error={type(exc).__name__}: {exc}",
                    )
                is_blocked_page = "Cloudflare blocked page" in str(exc)
                if is_blocked_page and (waited == 0 or (waited + 1) % CONFIG.cf_refresh_seconds == 0):
                    try:
                        refresh_chrome_page(environment.debug_port)
                        log_step(owner_key, "CF", "检测到拦截页，已刷新当前代理会话")
                    except (RuntimeError, StopIteration, KeyError, urllib.error.URLError, websocket.WebSocketException):
                        pass
                time.sleep(1)
        if attempt < max_proxy_attempts:
            log_step(owner_key, "CF", "挑战未通过，轮换该账户独立代理")
            environment = account_environment(owner_key, force_new=True)
    # 5 轮换代理仍不过：关掉最后一轮残留的浏览器/代理并清缓存，避免失败环境堆积。
    discard_failed_environment(owner_key, "cf_not_ready")
    raise RuntimeError(
        f"Cloudflare session was not ready after {max_proxy_attempts} isolated proxy attempts; "
        f"last_error={type(last_error).__name__}: {last_error}"
    ) from last_error


class WorkflowError(RuntimeError):
    pass


def idle_action_state() -> dict[str, Any]:
    return {"status": "IDLE", "body": {"errors": {"formErrors": [], "fieldErrors": {}}}}


def parse_rsc(text: str) -> list[Any]:
    values: list[Any] = []
    for line in text.splitlines():
        match = RSC_LINE_RE.match(line.strip())
        if not match:
            continue
        try:
            values.append(json.loads(match.group(1)))
        except json.JSONDecodeError:
            continue
    return values


def parse_rsc_html(text: str) -> list[Any]:
    """从压缩成单行的 Next.js HTML 中提取 self.__next_f.push 里的 Flight 数据。"""
    values: list[Any] = []
    pattern = re.compile(r'self\.__next_f\.push\(\[1,("(?:\\.|[^"\\])*")\]\)')
    for match in pattern.finditer(text):
        try:
            payload = json.loads(match.group(1))
        except json.JSONDecodeError:
            continue
        if isinstance(payload, str):
            values.extend(parse_rsc(payload))
    return values or parse_rsc(text)


def find_rsc_value(values: Any, key: str) -> Any:
    if isinstance(values, dict):
        if key in values:
            return values[key]
        for child in values.values():
            found = find_rsc_value(child, key)
            if found is not None:
                return found
    elif isinstance(values, list):
        for child in values:
            found = find_rsc_value(child, key)
            if found is not None:
                return found
    return None


def first_status(value: Any) -> dict[str, Any] | None:
    if isinstance(value, dict):
        if isinstance(value.get("status"), str):
            return value
        for child in value.values():
            found = first_status(child)
            if found is not None:
                return found
    elif isinstance(value, list):
        for child in value:
            found = first_status(child)
            if found is not None:
                return found
    return None


def submission_validation_errors(raw_response: str) -> list[dict[str, Any]]:
    """只读取本次提交返回的 currentApplicant.validationErrors。

    Server Action 响应会顺带把整页 applicants 数组（含历史草稿的
    validationErrors）一起推回来；全文扫描会把别人的旧错误误判成
    本次表单失败，因此这里限定为当前申请人对象。
    """
    values = (
        parse_rsc_html(raw_response)
        if "<html" in raw_response.lower()
        else parse_rsc(raw_response)
    )
    errors: list[dict[str, Any]] = []

    def walk(node: Any) -> None:
        if isinstance(node, dict):
            current = node.get("currentApplicant")
            if isinstance(current, dict):
                found = current.get("validationErrors")
                if isinstance(found, list):
                    errors.extend(item for item in found if isinstance(item, dict))
            for child in node.values():
                walk(child)
        elif isinstance(node, list):
            for child in node:
                walk(child)

    walk(values)
    return errors


def parse_redirect_to(raw_response: str) -> str:
    """从 Server Action 的 RSC 响应中提取 redirectTo（支持单行压缩 HTML）。"""
    values = parse_rsc_html(raw_response) if "<html" in raw_response.lower() else parse_rsc(raw_response)
    for value in values:
        payload = first_status(value)
        if not payload:
            continue
        body = payload.get("body")
        if isinstance(body, dict) and body.get("redirectTo"):
            return str(body["redirectTo"])
        if payload.get("redirectTo"):
            return str(payload["redirectTo"])
    return ""


def application_id_from_redirect(redirect_to: str) -> str:
    match = re.search(r"/workflow/[^/]+/[^/]+/(\d+)", redirect_to or "")
    return match.group(1) if match else ""


def applicant_id_from_redirect(redirect_to: str) -> str:
    match = re.search(r"/workflow/applicants-information/[^/]+/\d+/edit/([^/?#]+)", redirect_to or "")
    return match.group(1) if match else ""


def applicant_id_from_rsc(raw_response: str) -> str:
    """从 Server Action 的 RSC Flight 路由树提取新建的 applicantId。

    createDraftApplicants / addNewApplicant 返回的新 ID 位于
    {"n":"applicantId","t":"d","k":"<id>"}，而非 redirectTo JSON。
    """
    if not raw_response:
        return ""
    match = re.search(r'"n"\s*:\s*"applicantId"\s*,\s*"t"\s*:\s*"d"\s*,\s*"k"\s*:\s*"([^"]+)"', raw_response)
    if match:
        return match.group(1)
    redirect_id = applicant_id_from_redirect(parse_redirect_to(raw_response))
    return redirect_id


def booking_window(record: dict[str, Any]) -> tuple[str, str, str, str]:
    """业务记录里的预约窗口：日期范围 + 每日时间段范围。

    bookDatetimeStart/End 形如 "2027-01-25 03:00:00"，前 10 位是日期，
    11:16 位是当天允许的最早/最晚时间（每日重复生效，非整体起止时刻）。
    """
    raw_start = str(record.get("bookDatetimeStart") or "").strip()
    raw_end = str(record.get("bookDatetimeEnd") or "").strip()
    start_day = raw_start[:10] if re.fullmatch(r"\d{4}-\d{2}-\d{2}", raw_start[:10]) else ""
    end_day = raw_end[:10] if re.fullmatch(r"\d{4}-\d{2}-\d{2}", raw_end[:10]) else ""
    start_time = raw_start[11:16] if re.fullmatch(r"\d{2}:\d{2}", raw_start[11:16]) else ""
    end_time = raw_end[11:16] if re.fullmatch(r"\d{2}:\d{2}", raw_end[11:16]) else ""
    return start_day, end_day, start_time, end_time


def slot_in_booking_window(slot: dict[str, Any], window: tuple[str, str, str, str]) -> bool:
    start_day, end_day, start_time, end_time = window
    day = str(slot.get("day") or "")
    time = str(slot.get("time") or "")
    return (
        (not start_day or day >= start_day)
        and (not end_day or day <= end_day)
        and (not start_time or time >= start_time)
        and (not end_time or time <= end_time)
    )


def filter_slots_by_booking_window(
    slots: list[dict[str, Any]], window: tuple[str, str, str, str],
) -> list[dict[str, Any]]:
    """严格过滤：配置了窗口就绝不越界；未配置时原样返回。"""
    if not (window[0] or window[1]):
        return list(slots)
    return sorted(
        (item for item in slots if slot_in_booking_window(item, window)),
        key=lambda item: (str(item.get("day") or ""), str(item.get("time") or "")),
    )


def applicant_count(record: dict[str, Any]) -> int:
    return sum(bool(record.get(f"password{i}")) for i in range(1, 6))


def applicant_names(record: dict[str, Any]) -> list[str]:
    names = []
    for index in range(1, 6):
        if not record.get(f"password{index}"):
            continue
        full_name = "_".join(
            part.strip()
            for part in (
                str(record.get(f"applicationSurname{index}") or ""),
                str(record.get(f"applicationName{index}") or ""),
            )
            if part.strip()
        )
        names.append(safe_filename(full_name or f"applicant{index}"))
    return names or [safe_filename(str(record.get("id", "applicant")))]


def safe_filename(value: str) -> str:
    cleaned = re.sub(r'[\\/:*?"<>|\s]+', "_", str(value).strip()).strip("._")
    return cleaned or "applicant"


def record_to_applicant_form(
    record: dict[str, Any], index: int, *,
    origin_departure_date: str, schengen_arrival_date: str, schengen_departure_date: str,
) -> dict[str, str]:
    """Map one server applicant to captured TLS field keys; dates stay caller-controlled."""
    if index not in range(1, 6) or not record.get(f"password{index}"):
        raise ValueError(f"applicant {index} is not present in the server record")
    sex = str(record.get(f"sex{index}") or "").strip()
    phone = str(record.get(f"phone{index}") or "").strip()
    if phone and not phone.startswith("+"):
        phone = f"+86{phone.lstrip('0')}"
    return {
        "f_visa_type": "short_stay",
        "f_trav_purpose": "tourism",
        "visaGroup": "tourism",
        "visaTemplate": "short_stay/tourism",
        "f_cai": str(record.get(f"fra{index}") or ""),
        "f_pers_surnames": str(record.get(f"applicationSurname{index}") or ""),
        "f_pers_givennames": str(record.get(f"applicationName{index}") or ""),
        "f_pers_sex": "M" if sex in ("\u7537\u6027", "M", "male", "Male") else "F",
        "f_pers_birth_date": str(record.get(f"birthday{index}") or ""),
        "f_pers_nationality": "cn",
        "f_pers_province": str(record.get(f"province{index}") or "GD"),
        "f_identity_type": "ordinary_passport",
        "f_pass_num": str(record.get(f"password{index}") or ""),
        "f_pers_occupation": str(record.get(f"occupation{index}") or "Other"),
        "f_pers_mobile_phone": phone,
        "fi_trav_first_entry": str(record.get(f"firstEntry{index}") or "xs"),
        "fi_trav_main_dest": str(record.get(f"mainDestination{index}") or "nl"),
        "fi_trav_origin_departure_date": origin_departure_date,
        "f_trav_departure_date": schengen_arrival_date,
        "f_trav_arrival_date": schengen_departure_date,
        "fi_fingerprints_collected": str(record.get(f"fingerprintsCollected{index}") or "f"),
        "fi_first_schengen_trip": str(record.get(f"firstSchengenTrip{index}") or "f"),
    }


def normalize_appointment_date(value: str | date | datetime) -> tuple[str, str]:
    if isinstance(value, datetime):
        return value.strftime("%Y-%m-%d"), value.strftime("%Y-%m-%d %H:%M")
    if isinstance(value, date):
        return value.strftime("%Y-%m-%d"), value.strftime("%Y-%m-%d")
    raw = str(value).strip()
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", raw):
        return raw, raw
    for fmt in ("%Y-%m-%d %H:%M", "%Y-%m-%d", "%A, %B %d, %Y at %I:%M %p"):
        try:
            parsed = datetime.strptime(raw, fmt)
            return parsed.strftime("%Y-%m-%d"), parsed.strftime("%Y-%m-%d %H:%M")
        except ValueError:
            continue
    raise ValueError("appointment_date must be YYYY-MM-DD, YYYY-MM-DD HH:MM, or the observed summary text")


def _decoded_header(value: str | None) -> str:
    try:
        return str(make_header(decode_header(value or "")))
    except Exception:
        return value or ""


def _message_text(message: Any) -> str:
    """Decode text/plain and text/html parts without requiring BeautifulSoup."""
    chunks: list[str] = []
    parts = message.walk() if message.is_multipart() else (message,)
    for part in parts:
        if part.get_content_maintype() == "multipart":
            continue
        content_type = part.get_content_type()
        if content_type not in ("text/plain", "text/html"):
            continue
        payload = part.get_payload(decode=True) or b""
        text = payload.decode(part.get_content_charset() or "utf-8", errors="replace")
        if content_type == "text/html":
            text = html.unescape(re.sub(r"<[^>]+>", " ", text))
        chunks.append(text)
    return re.sub(r"\s+", " ", "\n".join(chunks)).strip()


def extract_tlscontact_otp(subject: str, body: str) -> str | None:
    """Extract the six-digit TLScontact OTP; subject/context matches take priority."""
    content = f"{subject}\n{body}"
    contextual = OTP_CONTEXT_RE.search(content)
    if contextual:
        return contextual.group(1)
    if "tlscontact" in content.lower():
        fallback = OTP_FALLBACK_RE.search(content)
        if fallback:
            return fallback.group(1)
    return None


@dataclass(frozen=True)
class MailboxConfig:
    """Mailbox protocol parameters; login_user may differ from recipient for catch-all mailboxes."""

    recipient: str
    password: str
    imap_host: str
    login_user: str
    imap_port: int = 993
    folders: tuple[str, ...] = ("INBOX", "Junk", "Spam")
    use_ssl: bool = True

    @classmethod
    def from_account_record(
        cls, account: dict[str, Any], *, recipient: str | None = None,
        imap_host: str | None = None, login_user: str | None = None,
    ) -> "MailboxConfig":
        target = str(recipient or account.get("account") or account.get("email") or "").strip()
        password = str(account.get("password") or account.get("mailPassword") or "")
        if not target or not password:
            raise WorkflowError("mail account record must contain account/email and password")
        domain = target.rpartition("@")[2].lower()
        host = str(
            imap_host or account.get("imapHost") or account.get("mailHost")
            or DEFAULT_IMAP_HOSTS.get(domain) or f"imap.{domain}"
        )
        raw_folders = account.get("imapFolders") or ("INBOX", "Junk", "Spam")
        if isinstance(raw_folders, str):
            raw_folders = tuple(item.strip() for item in raw_folders.split(",") if item.strip())
        return cls(
            recipient=target,
            password=password,
            imap_host=host,
            login_user=str(login_user or account.get("loginUser") or target),
            imap_port=int(account.get("imapPort") or 993),
            folders=tuple(raw_folders),
            use_ssl=str(account.get("imapSsl", "true")).lower() not in ("0", "false", "no"),
        )


@dataclass(frozen=True)
class OtpMessage:
    code: str
    subject: str
    sender: str
    folder: str
    message_id: str
    sent_at: str | None


class OtpReader(Protocol):
    def wait_for_code(self, *, not_before: datetime | None = None) -> OtpMessage: ...


def easy_good_mail_module() -> Any:
    """按需加载 detail/email/easy_good_mail.py 的登录配置（含服务器凭据）。

    用 spec_from_file_location 单独加载，不改 sys.path、不污染主流程命名空间；
    模块顶层只依赖标准库，paramiko 仅在 create_mailbox() 内部导入。
    """
    global _EASY_GOOD_MAIL_MODULE
    if _EASY_GOOD_MAIL_MODULE is not None:
        return _EASY_GOOD_MAIL_MODULE
    import importlib.util
    path = Path(EASY_GOOD_MAIL_DIR) / "easy_good_mail.py"
    if not path.is_file():
        raise WorkflowError(f"easy_good_mail.py 不存在：{path}")
    spec = importlib.util.spec_from_file_location("helan_easy_good_mail", str(path))
    if spec is None or spec.loader is None:
        raise WorkflowError(f"无法加载 easy_good_mail.py：{path}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    _EASY_GOOD_MAIL_MODULE = module
    return module


class ImapOtpReader:
    """Poll IMAP directly (no browser automation) and return the newest TLScontact OTP."""

    def __init__(
        self, config: MailboxConfig, *, timeout: int = 180, interval: float = 3,
        message_limit: int = 30, sender_hint: str = "tlscontact",
        subject_hint: str = "one time password",
    ):
        self.config = config
        self.timeout = timeout
        self.interval = interval
        self.message_limit = message_limit
        self.sender_hint = sender_hint.lower()
        self.subject_hint = subject_hint.lower()

    def _uses_easy_good_login(self) -> bool:
        """收件人或登录用户属于 easy-good.com 时，走自建邮箱的登录分支。"""
        return any(
            str(value or "").rpartition("@")[2].lower() == EASY_GOOD_DOMAIN
            for value in (self.config.recipient, self.config.login_user)
        )

    def _easy_good_connect(self) -> Any:
        """easy-good.com 专用登录：复用 detail/email/easy_good_mail.py 的登录方法。

        只替换登录（IMAP 主机、端口、账号、密码）；取码仍由 _read_once() 按
        recipient/sender_hint/subject_hint/not_before/extract_tlscontact_otp 走通用逻辑，
        并且保持 readonly=True 不标记已读、不发 IMAP ID。
        """
        mail = easy_good_mail_module()
        mailbox = imaplib.IMAP4_SSL(mail.IMAP_HOST, mail.IMAP_PORT)
        if EASY_GOOD_LOGIN_MODE == "account":
            login_user = self.config.recipient
            login_password = self.config.password
        else:
            login_user = mail.ADMIN_ADDR
            login_password = mail.ADMIN_PASS
        mailbox.login(login_user, login_password)
        log_step(
            self.config.recipient, "MAIL",
            f"easy-good.com 走 easy_good_mail 登录方法：{login_user} @ {mail.IMAP_HOST}:{mail.IMAP_PORT}"
            f"（mode={EASY_GOOD_LOGIN_MODE}）；取码逻辑不变",
        )
        return mailbox

    def _connect(self) -> Any:
        if self._uses_easy_good_login():
            return self._easy_good_connect()
        mailbox_cls = imaplib.IMAP4_SSL if self.config.use_ssl else imaplib.IMAP4
        mailbox = mailbox_cls(self.config.imap_host, self.config.imap_port)
        mailbox.login(self.config.login_user, self.config.password)
        # 163/126 等 Coremail 服务在登录后要求发送 IMAP ID，否则 SELECT/EXAMINE
        # 会返回 "Unsafe Login" 导致无法读取 OTP 邮件；其他服务忽略此命令即可。
        imaplib.Commands.setdefault("ID", ("AUTH", "SELECTED"))
        try:
            mailbox._simple_command(
                "ID",
                '("name" "python" "version" "3.11" "vendor" "tlscontact-client")',
            )
        except Exception:
            pass
        return mailbox

    @staticmethod
    def _sent_at(message: Any) -> datetime | None:
        try:
            parsed = parsedate_to_datetime(message.get("Date"))
            if parsed and parsed.tzinfo is None:
                parsed = parsed.replace(tzinfo=timezone.utc)
            return parsed
        except Exception:
            return None

    def _read_once(self, not_before: datetime | None) -> OtpMessage | None:
        mailbox = self._connect()
        candidates: list[tuple[datetime | None, OtpMessage]] = []
        try:
            for folder in self.config.folders:
                status, _ = mailbox.select(folder, readonly=True)
                if status != "OK":
                    continue
                status, data = mailbox.search(None, "ALL")
                if status != "OK" or not data or not data[0]:
                    continue
                message_ids = list(reversed(data[0].split()))[:self.message_limit]
                for message_id in message_ids:
                    status, raw = mailbox.fetch(message_id, "(BODY.PEEK[])")
                    if status != "OK" or not raw or not isinstance(raw[0], tuple):
                        continue
                    message = message_from_bytes(raw[0][1])
                    sent = self._sent_at(message)
                    boundary = not_before
                    if boundary and boundary.tzinfo is None:
                        boundary = boundary.replace(tzinfo=timezone.utc)
                    if sent and boundary and sent < boundary:
                        continue
                    recipient_headers = " ".join(
                        _decoded_header(message.get(key))
                        for key in ("To", "Delivered-To", "X-Original-To")
                    ).lower()
                    if self.config.recipient.lower() not in recipient_headers:
                        continue
                    subject = _decoded_header(message.get("Subject"))
                    sender = _decoded_header(message.get("From"))
                    body = _message_text(message)
                    searchable = f"{subject}\n{sender}\n{body}".lower()
                    if self.sender_hint and self.sender_hint not in searchable:
                        continue
                    if self.subject_hint and self.subject_hint not in subject.lower() and "otp" not in searchable:
                        continue
                    code = extract_tlscontact_otp(subject, body)
                    if code:
                        candidates.append((sent, OtpMessage(
                            code=code,
                            subject=subject,
                            sender=sender,
                            folder=folder,
                            message_id=message_id.decode(errors="replace"),
                            sent_at=sent.isoformat() if sent else None,
                        )))
        finally:
            try:
                mailbox.logout()
            except Exception:
                pass
        if not candidates:
            return None
        # 跨文件夹按发件时间取最新，避免旧邮件（如 Spam 中的历史验证码）抢先命中。
        candidates.sort(key=lambda item: (item[0] or datetime.min.replace(tzinfo=timezone.utc)))
        return candidates[-1][1]

    def wait_for_code(self, *, not_before: datetime | None = None) -> OtpMessage:
        deadline = time.monotonic() + self.timeout
        last_error: Exception | None = None
        while time.monotonic() < deadline:
            try:
                result = self._read_once(not_before)
                if result:
                    return result
            except Exception as exc:
                last_error = exc
            time.sleep(self.interval)
        detail = f"; last IMAP error: {last_error}" if last_error else ""
        raise TimeoutError(f"TLScontact OTP was not received within {self.timeout} seconds{detail}")


def _cookie_dict(cookies: Any) -> dict[str, str]:
    """兼容 curl_cffi Cookies 与离线 MockCookies。"""
    if cookies is None:
        return {}
    if hasattr(cookies, "get_dict"):
        return dict(cookies.get_dict())
    jar = getattr(cookies, "jar", None)
    if jar is not None:
        return {item.name: item.value for item in jar if getattr(item, "name", None)}
    return dict(cookies) if isinstance(cookies, dict) else {}


class _CurlCffiTransport:
    """curl_cffi 业务会话：镜像浏览器身份头与 Cookie，CF 刷新只合并 CF Cookie。"""

    def __init__(
        self, *, timeout: float | None = None, session: Any = None, proxy: str = "",
        headers: dict[str, str] | None = None, user_agent: str = USER_AGENT,
        impersonate: str = "",
    ):
        self.timeout = float(timeout or BUSINESS_TIMEOUT_SECONDS)
        self.proxy = proxy
        self.browser_headers: dict[str, str] = {}
        self._sync_browser_headers(headers, user_agent)
        if session is not None:
            self.session = session
        else:
            self.session = curl_requests.Session(
                impersonate=impersonate or impersonate_from_user_agent(user_agent),
                proxy=proxy or None,
            )
            self.session.headers.clear()
            self.session.headers.update(self.browser_headers)

    def _sync_browser_headers(self, headers: dict[str, str] | None, user_agent: str = "") -> None:
        merged = {
            str(name): str(value)
            for name, value in (headers or {}).items()
            if str(name).casefold() not in BROWSER_SESSION_EXCLUDED_HEADERS
            and str(value).strip()
        }
        if user_agent and not any(name.casefold() == "user-agent" for name in merged):
            merged["User-Agent"] = user_agent
        merged.setdefault("User-Agent", USER_AGENT)
        merged.setdefault("Accept-Language", "zh-CN,zh;q=0.9,en;q=0.8")
        self.browser_headers = merged
        session = getattr(self, "session", None)
        if session is not None and hasattr(session, "headers"):
            session.headers.clear()
            session.headers.update(merged)

    def import_browser_cookies(self, cookies: list[dict]) -> None:
        """把浏览器 Cookie 同步到 curl_cffi 会话，保持两端身份一致。"""
        for cookie in cookies:
            if not cookie.get("name"):
                continue
            self.session.cookies.set(
                cookie["name"], cookie["value"],
                domain=cookie.get("domain") or f".{TLS_DOMAIN}",
                path=cookie.get("path") or "/",
            )

    def import_browser_session(self, cf_state: CloudflareState) -> None:
        """登录前全量同步浏览器身份头与 Cookie。"""
        self._sync_browser_headers(cf_state.headers, cf_state.user_agent)
        self.import_browser_cookies(cf_state.browser_cookies)

    def merge_cf_state(self, cf_state: CloudflareState) -> None:
        """只替换 CF Cookie 并同步身份头，保留 _auth_session 等业务登录态。"""
        jar = getattr(self.session.cookies, "jar", None)
        if jar is not None:
            retained = []
            for cookie in jar:
                if not is_cloudflare_cookie(cookie.name):
                    retained.append({
                        "name": cookie.name,
                        "value": cookie.value,
                        "domain": cookie.domain or f".{TLS_DOMAIN}",
                        "path": cookie.path or "/",
                    })
            self.session.cookies.clear()
            for cookie in retained:
                self.session.cookies.set(
                    cookie["name"], cookie["value"],
                    domain=cookie["domain"], path=cookie["path"],
                )
        self.import_browser_cookies([
            cookie for cookie in cf_state.browser_cookies
            if is_cloudflare_cookie(cookie)
        ])
        self._sync_browser_headers(cf_state.headers, cf_state.user_agent)


class ServerBridge(_CurlCffiTransport):
    """Existing queue/edit/upload protocol, with form fields kept explicit."""

    def __init__(self, base_url: str = SERVER_BASE, timeout: float = REQUEST_TIMEOUT_SECONDS,
                 session: Any = None, proxy: str = "", headers: dict[str, str] | None = None,
                 user_agent: str = USER_AGENT, impersonate: str = ""):
        super().__init__(
            timeout=timeout, session=session, proxy=proxy,
            headers=headers, user_agent=user_agent, impersonate=impersonate,
        )
        self.base_url = base_url.rstrip("/")
        self.last_fetch_endpoint = ""

    @staticmethod
    def _json_or_text(response: Any) -> Any:
        response.raise_for_status()
        try:
            return response.json()
        except (ValueError, AttributeError):
            return getattr(response, "text", "")

    @staticmethod
    def _unwrap_record(payload: Any) -> dict[str, Any] | None:
        if isinstance(payload, list):
            return payload[0] if payload else None
        if not isinstance(payload, dict):
            return None
        if payload.get("id") is not None:
            return payload
        for key in ("rows", "records", "data"):
            value = payload.get(key)
            if isinstance(value, list):
                return value[0] if value else None
            if isinstance(value, dict):
                return ServerBridge._unwrap_record(value)
        return None

    @staticmethod
    def _unwrap_records(payload: Any) -> list[dict[str, Any]]:
        """兼容单条 dict、数组以及多层 data/rows/records/list 返回结构。"""
        if isinstance(payload, list):
            return [item for item in payload if isinstance(item, dict)]
        if not isinstance(payload, dict):
            return []
        if payload.get("id") is not None:
            return [payload]
        for key in ("data", "rows", "records", "list", "result"):
            value = payload.get(key)
            if isinstance(value, (list, dict)):
                nested = ServerBridge._unwrap_records(value)
                if nested:
                    return nested
        return []

    def fetch_pending_records(self) -> list[dict[str, Any]]:
        """取当前全部待办记录；主接口为批量 /auto/auto/get1，兼容旧版 /auto/auto/get。"""
        collected: list[dict[str, Any]] = []
        seen: set[str] = set()
        self.last_fetch_endpoint = ""
        # 服务端专门新增的批量接口：一次返回 bookStatue=6 的全部荷兰待办记录。
        # /auto/auto/get 为旧单条接口，仅当 get1 无记录时作为回退。
        for endpoint in ("/auto/auto/get",):
            for book_statue in PENDING_BOOK_STATUSES:
                response = self.session.post(
                    f"{self.base_url}{endpoint}",
                    data={"bookStatue": book_statue, "country": "荷兰"},
                    headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
                    timeout=self.timeout,
                )
                for record in self._unwrap_records(self._json_or_text(response)):
                    key = str(record.get("id") or "")
                    if key and key in seen:
                        continue
                    if key:
                        seen.add(key)
                    collected.append(record)
            if collected:
                self.last_fetch_endpoint = endpoint
                break
        return collected

    def fetch_pending(self) -> dict[str, Any] | None:
        """兼容旧调用方：只返回批次中的第一条记录。"""
        records = self.fetch_pending_records()
        return records[0] if records else None

    def fetch_mail_account(self, account: str | None = None, country: str = "荷兰") -> dict[str, Any]:
        """Use the existing account pool protocol; account=None asks for the next available mailbox."""
        # backend field is intentionally named county；account=None 会被编码成
        # 字符串 "None" 导致查不到邮箱，因此只在实际指定邮箱时带上该字段。
        data = {"county": country}
        if account:
            data["account"] = str(account).strip()
        response = self.session.post(
            f"{self.base_url}/account/account/getOne",
            data=data,
            headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
            timeout=self.timeout,
        )
        record = self._unwrap_record(self._json_or_text(response))
        if not record:
            raise WorkflowError("mail account pool returned no account")
        return record

    def update(self, record_id: Any, **fields: Any) -> Any:
        data = {"id": record_id}
        data.update({key: value for key, value in fields.items() if value is not None})
        response = self.session.post(
            f"{self.base_url}/auto/auto/edit",
            data=data,
            headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
            timeout=self.timeout,
        )
        return self._json_or_text(response)

    def upload_pdf(self, pdf_path: str | Path) -> str:
        path = Path(pdf_path)
        if not path.is_file():
            raise FileNotFoundError(path)
        multipart = CurlMime()
        multipart.addpart(
            "file", filename=path.name, content_type="application/pdf",
            data=path.read_bytes(),
        )
        response = self.session.post(
            f"{self.base_url}/common/upload",
            multipart=multipart,
            timeout=self.timeout,
        )
        payload = self._json_or_text(response)
        if isinstance(payload, dict):
            for key in ("url", "download"):
                if isinstance(payload.get(key), str) and payload[key]:
                    return payload[key]
            nested = payload.get("data")
            if isinstance(nested, dict):
                for key in ("url", "download"):
                    if nested.get(key):
                        return nested[key]
        raise WorkflowError(f"upload response does not contain url/download: {payload!r}")


@dataclass
class ActionResult:
    http_status: int
    action: str
    payload: dict[str, Any]
    raw_response: str
    cookies: dict[str, str]


class TLScontactProtocol(_CurlCffiTransport):
    """Pure-HTTP Next Server Action transport; never clicks or drives a page."""

    def __init__(self, base_url: str = TLS_BASE, timeout: float = BUSINESS_TIMEOUT_SECONDS,
                 session: Any = None, proxy: str = "", debug_port: int = 0,
                 headers: dict[str, str] | None = None, user_agent: str = USER_AGENT,
                 impersonate: str = ""):
        super().__init__(
            timeout=timeout, session=session, proxy=proxy,
            headers=headers, user_agent=user_agent, impersonate=impersonate,
        )
        self.base_url = base_url.rstrip("/")
        self.debug_port = debug_port
        self.action_ids: dict[tuple[str, str], str] = {}

    def discover_action(self, route_url: str, action_name: str) -> str:
        cached = self.action_ids.get((route_url, action_name))
        if cached:
            return cached
        page = self.session.get(route_url, timeout=self.timeout)
        page.raise_for_status()
        script_urls = [urljoin(route_url, src) for src in SCRIPT_SRC_RE.findall(page.text)]
        for script_url in dict.fromkeys(script_urls):
            response = self.session.get(script_url, timeout=self.timeout)
            if not response.ok:
                continue
            source = response.text
            # 新版 Turbopack chunk: createServerReference("<id>", ..., "<action_name>")
            for action_id, exported_name in ACTION_NAME_ID_RE.findall(source):
                if exported_name == action_name:
                    self.action_ids[(route_url, action_name)] = action_id
                    return action_id
            # 兼容旧版：action 名出现在 id 之前
            for match in re.finditer(re.escape(action_name), source):
                before = source[max(0, match.start() - 1400):match.start()]
                ids = ACTION_ID_RE.findall(before)
                if ids:
                    action_id = ids[-1]
                    self.action_ids[(route_url, action_name)] = action_id
                    return action_id
        raise WorkflowError(f"could not discover current action id for {action_name} on {route_url}")

    def call_action(
        self,
        route_url: str,
        action_name: str,
        fields: Iterable[tuple[str, str]],
        action_args: list[Any],
        router_state: str,
    ) -> ActionResult:
        if not router_state:
            raise ValueError("router_state is a required captured route parameter")
        action_id = self.discover_action(route_url, action_name)
        router_header = router_state if router_state.startswith("%5B") else quote(router_state, safe="")
        origin = f"{urlparse(route_url).scheme}://{urlparse(route_url).netloc}"
        multipart = CurlMime()
        for name, value in fields:
            multipart.addpart(name, data=str(value).encode("utf-8"))
        multipart.addpart(
            "0",
            data=json.dumps(action_args, separators=(",", ":"), ensure_ascii=False).encode("utf-8"),
        )
        response = self.session.post(
            route_url,
            headers={
                "Accept": "text/x-component",
                "Next-Action": action_id,
                "Next-Router-State-Tree": router_header,
                "Origin": origin,
                "Referer": route_url,
                "Sec-Fetch-Dest": "empty",
                "Sec-Fetch-Mode": "cors",
                "Sec-Fetch-Site": "same-origin",
            },
            multipart=multipart,
            timeout=self.timeout,
            allow_redirects=False,
        )
        payload = first_status(parse_rsc(response.text)) or {}
        cookies = _cookie_dict(self.session.cookies)
        return ActionResult(response.status_code, action_name, payload, response.text, cookies)

    def call_json_action(
        self,
        route_url: str,
        action_id: str,
        action_args: list[Any],
        router_state: str,
        action_name: str = "jsonAction",
        multipart: bool = False,
    ) -> ActionResult:
        """调用 /applications 类 Server Action：text/plain JSON 数组，或 multipart 字段 0。"""
        if not action_id:
            raise ValueError("action_id is required")
        if not router_state:
            raise ValueError("router_state is a required captured route parameter")
        router_header = router_state if router_state.startswith("%5B") else quote(router_state, safe="")
        origin = f"{urlparse(route_url).scheme}://{urlparse(route_url).netloc}"
        body = json.dumps(action_args, separators=(",", ":"), ensure_ascii=False)
        headers = {
            "Accept": "text/x-component",
            "Next-Action": action_id,
            "Next-Router-State-Tree": router_header,
            "Origin": origin,
            "Referer": route_url,
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "cors",
            "Sec-Fetch-Site": "same-origin",
        }
        if multipart:
            form = CurlMime()
            form.addpart("0", data=body.encode("utf-8"))
            kwargs: dict[str, Any] = {"multipart": form}
        else:
            headers["Content-Type"] = "text/plain;charset=UTF-8"
            kwargs = {"data": body}
        response = self.session.post(
            route_url, headers=headers, timeout=self.timeout,
            allow_redirects=False, **kwargs,
        )
        payload = first_status(parse_rsc(response.text)) or {}
        cookies = _cookie_dict(self.session.cookies)
        return ActionResult(response.status_code, action_name, payload, response.text, cookies)

    def delete_application(self, application_id: str, router_state: str) -> ActionResult:
        """删除已有申请/表格：POST /applications，body=["<application_id>"]。"""
        route = f"{self.base_url}/applications"
        return self.call_json_action(
            route, APPLICATIONS_DELETE_ACTION_ID, [str(application_id)],
            router_state, action_name="deleteApplication",
        )

    def create_application(
        self, issuer: str, router_state: str, group: str = APPLICATION_CREATE_GROUP,
    ) -> ActionResult:
        """新建申请/表格：POST /applications/create，body=["<group>","<issuer>"]。"""
        route = f"{self.base_url}/applications/create"
        return self.call_json_action(
            route, APPLICATIONS_CREATE_ACTION_ID, [group, issuer],
            router_state, action_name="createApplication",
        )

    def open_application(
        self, application_id: str, issuer: str, router_state: str,
        status: str = "IDLE",
    ) -> ActionResult:
        """以 IDLE 状态打开申请：POST /applications，multipart 字段 0。"""
        route = f"{self.base_url}/applications"
        return self.call_json_action(
            route, APPLICATIONS_OPEN_ACTION_ID,
            [str(application_id), issuer, {"status": status}, "$K1"],
            router_state, action_name="openApplication", multipart=True,
        )

    def existing_applicant_id(self, issuer: str, application_id: str) -> str:
        """只读当前申请页，提取已有 applicant_id，避免重复 createDraftApplicants。"""
        route = f"{self.base_url}/workflow/applicants-information/{quote(issuer)}/{quote(str(application_id))}"
        try:
            response = self.session.get(route, timeout=self.timeout)
            response.raise_for_status()
            text = response.text or ""
        except Exception:
            return ""
        for pattern in (r"/edit/(\d+)", r'\\?"applicantId\\?"\s*:\s*\\?"(\d+)'):
            match = re.search(pattern, text)
            if match:
                return match.group(1)
        return ""

    def _captcha_token(self, explicit: str = "", action: str = "LOGIN") -> str:
        """优先用显式 token；否则从同一个已过 CF 的页面执行 reCAPTCHA v3。"""
        return explicit or cdp_captcha_token(self.debug_port, action)

    def create_draft_applicants(
        self, issuer: str, application_id: str, router_state: str,
        previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        """旅行方式选择（alone）后创建草稿申请人，返回真实 applicant_id。"""
        route = f"{self.base_url}/workflow/applicants-information/{quote(issuer)}/{quote(application_id)}"
        return self.call_action(
            route, "createDraftApplicants", [],
            [application_id, previous_state or idle_action_state(), "$K1"], router_state,
        )

    def start_submission(
        self, issuer: str, application_id: str, router_state: str,
        terms: bool = True, previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        """申请人复核通过后提交进入附加服务页。"""
        if not terms:
            raise ValueError("terms must be true")
        route = f"{self.base_url}/workflow/applicants-information/{quote(issuer)}/{quote(application_id)}"
        return self.call_action(
            route, "startSubmission", [("_1_terms", "true")],
            [application_id, issuer, previous_state or idle_action_state(), "$K1"], router_state,
        )

    def send_registration_otp(
        self, issuer: str, email: str, router_state: str, captcha_token: str = "", legal_consent: bool = True
    ) -> ActionResult:
        route = f"{self.base_url}/registration?issuer={quote(issuer)}"
        if not legal_consent:
            raise ValueError("legal_consent must be true")
        return self.call_action(
            route, "sendRegistrationOtp",
            [("_1_email", email), ("_1_legalConsent", "on"), ("_1_captchaToken", self._captcha_token(captcha_token))],
            [issuer, idle_action_state(), "$K1"], router_state,
        )

    def verify_registration_otp(
        self, issuer: str, email: str, code: str, router_state: str, captcha_token: str = ""
    ) -> ActionResult:
        if len(code.strip()) != 6:
            raise ValueError("registration OTP must contain 6 characters")
        route = f"{self.base_url}/registration?issuer={quote(issuer)}"
        return self.call_action(
            route, "otpRegistration",
            [("_1_code", code.strip()), ("_1_captchaToken", self._captcha_token(captcha_token))],
            [issuer, None, email, idle_action_state(), "$K1"], router_state,
        )

    def send_login_otp(self, email: str, router_state: str, captcha_token: str = "", risk_token: str = "") -> ActionResult:
        route = f"{self.base_url}/login"
        fields = [("_1_email", email), ("_1_captchaToken", self._captcha_token(captcha_token))]
        if risk_token:
            fields.append(("_1_riskRequestToken", risk_token))
        return self.call_action(route, "sendLoginOtp", fields, [idle_action_state(), "$K1"], router_state)

    def verify_login_otp(
        self, email: str, code: str, router_state: str, captcha_token: str = "", risk_token: str = ""
    ) -> ActionResult:
        if len(code.strip()) != 6:
            raise ValueError("login OTP must contain 6 characters")
        route = f"{self.base_url}/login"
        fields = [("_1_code", code.strip()), ("_1_captchaToken", self._captcha_token(captcha_token))]
        if risk_token:
            fields.append(("_1_riskRequestToken", risk_token))
        return self.call_action(route, "otpLogin", fields, [email, idle_action_state(), "$K1"], router_state)

    @staticmethod
    def _applicant_fields(fields: dict[str, Any]) -> list[tuple[str, str]]:
        return [(key if key.startswith("_1_") else f"_1_{key}", str(value))
                for key, value in fields.items() if value is not None]

    def save_applicant_draft(
        self, issuer: str, application_id: str, applicant_id: str, fields: dict[str, Any], router_state: str,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/applicants-information/{quote(issuer)}/{quote(application_id)}/edit/{quote(applicant_id)}"
        return self.call_action(
            route, "submitDraftApplicationAndGetFormStructure", self._applicant_fields(fields),
            [application_id, applicant_id, "$K1"], router_state,
        )

    def submit_applicant(
        self, issuer: str, application_id: str, applicant_id: str, fields: dict[str, Any], router_state: str,
        previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/applicants-information/{quote(issuer)}/{quote(application_id)}/edit/{quote(applicant_id)}"
        return self.call_action(
            route, "submitApplicant", self._applicant_fields(fields),
            [application_id, issuer, applicant_id, previous_state or {"status": "IDLE"}, "$K1"], router_state,
        )

    def add_applicant(
        self, issuer: str, application_id: str, current_applicant_id: str,
        current_fields: dict[str, Any], router_state: str,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/applicants-information/{quote(issuer)}/{quote(application_id)}/edit/{quote(current_applicant_id)}"
        return self.call_action(
            route, "addNewApplicant", self._applicant_fields(current_fields),
            [application_id, True, "$undefined", "$K1"], router_state,
        )

    def submit_partner_services(
        self, issuer: str, application_id: str, quotation_id: str, router_state: str,
        previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/partner-services/{quote(issuer)}/{quote(application_id)}"
        return self.call_action(
            route, "submitPartnerServices", [("_1_travelInsuranceQuotationId", quotation_id)],
            [application_id, issuer, previous_state or idle_action_state(), "$K1"], router_state,
        )

    def select_premium_service_level(
        self, issuer: str, application_id: str, router_state: str,
        service: str = "standard", captcha_token: str = "",
        previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        """纯协议提交服务等级选择（standard 或 PL），无需浏览器点击。"""
        route = f"{self.base_url}/workflow/service-level/{quote(issuer)}/{quote(application_id)}/premium"
        return self.call_action(
            route, "selectedPremiumServiceLevel",
            [("_1_service", service), ("_1_captchaToken", self._captcha_token(captcha_token, "BASKET_ITEM"))],
            [application_id, issuer, previous_state or idle_action_state(), "$K1"],
            router_state,
        )

    def select_courier_return_service(
        self, issuer: str, application_id: str, router_state: str,
        service: str = "skip", captcha_token: str = "",
        previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        """纯协议提交护照返还方式（skip 表示到中心自取），进入预约页。"""
        route = f"{self.base_url}/workflow/service-level/{quote(issuer)}/{quote(application_id)}/courier-return"
        return self.call_action(
            route, "selectedCourierReturnService",
            [("_1_service", service), ("_1_captchaToken", self._captcha_token(captcha_token, "BASKET_ITEM"))],
            [application_id, issuer, previous_state or idle_action_state(), "$K1"],
            router_state,
        )

    def ensure_service_level_selected(
        self, issuer: str, application_id: str, captcha_token: str = "",
    ) -> dict[str, Any]:
        """若服务等级/返还方式尚未选择，按服务端跳转链用协议补齐。"""
        route = f"{self.base_url}/workflow/service-level/{quote(issuer)}/{quote(application_id)}"
        response = self.session.get(route, timeout=self.timeout, allow_redirects=False)
        if response.status_code not in (302, 307, 308):
            return {"status": "already_selected", "location": response.headers.get("location", "")}
        location = urlparse(response.headers.get("location", "")).path
        state = _router_state_for("service-level", issuer=issuer, application_id=application_id)
        steps: list[dict[str, Any]] = []
        if location.endswith("/premium"):
            level = self.select_premium_service_level(
                issuer, application_id, state, captcha_token=captcha_token
            )
            if level.http_status != 200 or level.payload.get("status") != "OK":
                raise WorkflowError(f"服务等级选择未通过：{level.payload}")
            redirect_to = parse_redirect_to(level.raw_response)
            steps.append({"action": "selectedPremiumServiceLevel", "redirectTo": redirect_to})
            if not redirect_to:
                raise WorkflowError("selectedPremiumServiceLevel 未返回 redirectTo")
            location = urlparse(redirect_to).path
        if location.endswith("/courier-return"):
            courier = self.select_courier_return_service(
                issuer, application_id, state, captcha_token=captcha_token
            )
            if courier.http_status != 200 or courier.payload.get("status") != "OK":
                raise WorkflowError(f"护照返还方式选择未通过：{courier.payload}")
            redirect_to = parse_redirect_to(courier.raw_response)
            steps.append({"action": "selectedCourierReturnService", "redirectTo": redirect_to})
            if not redirect_to:
                raise WorkflowError("selectedCourierReturnService 未返回 redirectTo")
        return {"status": "selected", "steps": steps}

    def book_appointment(
        self, issuer: str, application_id: str, appointment_slot: str, router_state: str,
        captcha_token: str = "", previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}_\d{2}:\d{2}_.*", appointment_slot):
            raise ValueError("appointment_slot must use YYYY-MM-DD_HH:mm_labels")
        route = f"{self.base_url}/workflow/appointment-booking/{quote(issuer)}/{quote(application_id)}"
        return self.call_action(
            route, "bookAppointment",
            [("_1_appointment-slot", appointment_slot), ("_1_captchaToken", self._captcha_token(captcha_token, "book"))],
            [application_id, issuer, "APPOINTMENT", previous_state or idle_action_state(), "$K1"],
            router_state,
        )

    def query_available_slots(
        self, issuer: str, application_id: str,
    ) -> list[dict[str, Any]]:
        """GET 预约页并从 Flight 数据提取可约时段；slots 非空即表示可约。"""
        route = f"{self.base_url}/workflow/appointment-booking/{quote(issuer)}/{quote(application_id)}"
        response = self.session.get(route, timeout=self.timeout, allow_redirects=False)
        if response.status_code != 200:
            raise WorkflowError(f"appointment query failed: HTTP {response.status_code}")
        weeks = find_rsc_value(parse_rsc_html(response.text), "appointmentWeeks")
        if weeks is None:
            raise WorkflowError("appointmentWeeks not found in booking page")
        slots: list[dict[str, Any]] = []
        for week in weeks:
            for day in week.get("dates", []):
                for slot in day.get("slots", []):
                    # 前端 nX 用 !isEmpty(slot.labels) 判定按钮是否可点击；
                    # labels=[] 的时段是禁用占位，提交会被服务端拒绝为 APPOINTMENT_UNAVAILABLE。
                    labels = list(slot.get("labels") or [])
                    if slot.get("day") and slot.get("time") and labels:
                        slots.append({
                            "day": slot["day"],
                            "time": slot["time"],
                            "labels": labels,
                            "prime_time": "pta" in [str(item).strip().lower() for item in labels],
                            "slot": f"{slot['day']}_{slot['time']}_{','.join(labels)}",
                        })
        return slots

    def proceed_pay_later(
        self, issuer: str, application_id: str, router_state: str,
        previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/order-summary/{quote(issuer)}/{quote(application_id)}"
        return self.call_action(
            route, "proceedWithPayment", [("_1_paymentGatewayId", "2")],
            [application_id, "en-us", previous_state or idle_action_state(), "$K1"], router_state,
        )


@dataclass
class RuntimeInputs:
    """当前会话必须显式提供的运行时输入，缺少时报错而不猜测旧值。"""

    issuer: str = DEFAULT_ISSUER
    email: str = ""
    send_router_state: str = ""
    verify_router_state: str = ""
    applicant_router_state: str = ""
    booking_router_state: str = ""
    order_router_state: str = ""
    captcha_token: str = ""
    booking_captcha_token: str = ""
    risk_token: str = ""
    origin_departure_date: str = ""
    schengen_arrival_date: str = ""
    schengen_departure_date: str = ""
    application_id: str = ""
    applicant_id: str = ""
    appointment_slot: str = ""
    appointment_date: str = ""
    quotation_id: str = ""
    pdf_path: str = ""
    form_overrides: dict[str, Any] = field(default_factory=dict)
    protocol_state: dict[str, Any] | None = None
    booking_confirmed: bool = False


@dataclass
class AccountRuntime:
    """单个账户的 curl_cffi 业务会话与专属浏览器环境，默认复用 20 分钟。"""

    owner_key: str
    protocol: TLScontactProtocol
    server: ServerBridge
    environment: AccountEnvironment
    created_at: float


def get_account_runtime(owner_key: str) -> AccountRuntime:
    """取得账户的 curl_cffi 会话；CF 刷新会合并且仅合并 CF Cookie。"""
    environment, cf_state = refresh_cloudflare_state(owner_key)
    key = owner_key.casefold()
    existing = _ACCOUNT_RUNTIMES.get(key)
    if existing is not None and time.time() - existing.created_at < ACCOUNT_SESSION_TTL_SECONDS:
        # 刷新 CF 状态和身份头，但保留 _auth_session 业务登录态与 20 分钟起点。
        existing.protocol.merge_cf_state(cf_state)
        existing.server.merge_cf_state(cf_state)
        return existing
    protocol = TLScontactProtocol(
        proxy=environment.proxy,
        debug_port=environment.debug_port,
        headers=cf_state.headers,
        user_agent=cf_state.user_agent,
        timeout=BUSINESS_TIMEOUT_SECONDS,
    )
    # 业务服务器是境内 IP（SERVER_BASE），独立 Mihomo 的 MATCH 规则会把全流量
    # 强行导向境外节点导致 30s 超时；只有 TLScontact 协议会话需要该代理。
    server = ServerBridge(
        proxy="",
        headers=cf_state.headers,
        user_agent=cf_state.user_agent,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    protocol.import_browser_session(cf_state)
    server.import_browser_session(cf_state)
    runtime = AccountRuntime(
        owner_key=owner_key,
        protocol=protocol,
        server=server,
        environment=environment,
        created_at=time.time(),
    )
    _ACCOUNT_RUNTIMES[key] = runtime
    log_step(owner_key, "SESSION", f"curl_cffi 会话就绪，代理={environment.proxy}")
    return runtime


# 签证中心 → issuer，来自 helanFromInline.py.baseline 的 dictCenterUrl。
# /auto/auto/get1 已按 country=荷兰 过滤，center 是中心名而非国家名。
_CENTER_ISSUERS: dict[str, str] = {
    "北京": "cnBJS2nl", "广州": "cnCAN2nl", "长沙": "cnCSX2nl", "成都": "cnCNG2nl",
    "重庆": "cnCKG2nl", "福州": "cnFOC2nl", "杭州": "cnHGH2nl", "济南": "cnTNA2nl",
    "昆明": "cnKMG2nl", "南京": "cnNKG2nl", "上海": "cnSHA2nl", "沈阳": "cnSHE2nl",
    "深圳": "cnSZX2nl", "武汉": "cnWUH2nl", "西安": "cnXIY2nl", "伦敦": "gbLON2nl",
}


def task_issuer(record: dict[str, Any]) -> str:
    """按记录中心推导 issuer；显式 inputs 优先，未知中心回退默认深圳。"""
    center = str(
        record.get("center") or record.get("tlsCenter") or record.get("location") or ""
    ).strip().split("_")[0]
    if center in _CENTER_ISSUERS:
        return _CENTER_ISSUERS[center]
    if re.fullmatch(r"[a-zA-Z]{5}2nl", center):
        return center
    return DEFAULT_ISSUER


def _router_state_for(
    route: str, *, issuer: str = "", application_id: str = "", applicant_id: str = ""
) -> str:
    """Next.js App Router 的 FlightRouterState 树（与真实抓包一致）。"""
    segment = route.strip("/")
    if segment in ("login", "registration"):
        return json.dumps(
            ["", {"children": ["(auth)", {"children": [
                segment,
                {"children": ["__PAGE__", {}, None, None, 0]},
                None, None, 0,
            ]}, None, None, 0]}, None, None, 16],
            separators=(",", ":"),
        )
    if issuer and application_id:
        leaf = ["__PAGE__", {}, None, None, 0]
        if segment in ("applicants-information", "applicants-information/edit", "edit"):
            if applicant_id:
                leaf = [
                    "edit", {"children": [
                        ["applicantId", applicant_id, "d", None],
                        {"children": [leaf, None, None, 0]},
                        None, None, 0,
                    ]}, None, None, 0,
                ]
                segment = [
                    "applicants-information", {"children": [
                        "(filling)", {"children": [leaf, None, None, 4]}, None, None, 0,
                    ]}, None, None, 8,
                ]
            else:
                segment = [
                    "applicants-information", {"children": [
                        "(filling)", {"children": [leaf, None, None, 0]}, None, None, 4,
                    ]}, None, None, 8,
                ]
        else:
            segment = [segment, {"children": [leaf, None, None, 0]}, None, None, 4]
        tree = [
            "", {"children": [
                ["issuer", issuer, "d", None], {"children": [
                    ["applicationId", application_id, "d", None],
                    {"children": [segment, None, None, 8]}, None, None, 8,
                ]}, None, None, 8,
            ]}, None, None, 24,
        ]
        return json.dumps(tree, separators=(",", ":"))
    return json.dumps(
        ["", {"children": [segment, {}, None, None, 0]}, None, None, 16],
        separators=(",", ":"),
    )


CAPTCHA_TOKEN_TTL_SECONDS = int(os.getenv("HELAN_CAPTCHA_TOKEN_TTL", "90") or 90)


def refresh_expired_captcha_params(params: dict[str, Any], params_path: Path) -> bool:
    """浏览器仅辅助取参：reCAPTCHA v3 token 过期时从已过 CF 的页面重新采集。

    LOGIN 与 book 是两个不同 action 的 token，有效期约 2 分钟；常驻调度每轮
    自动刷新，业务请求始终由 curl_cffi 协议发起。CDP 不可用或页面没有
    grecaptcha 时保留原值，由状态机给出明确报错，不额外启动浏览器。
    """
    if not HELAN_CDP_PORT:
        return False
    captured = str(params.get("captured_at") or "")
    age: float | None = None
    if captured:
        try:
            stamp = datetime.fromisoformat(captured)
            if stamp.tzinfo is None:
                stamp = stamp.replace(tzinfo=timezone.utc)
            age = (datetime.now(timezone.utc) - stamp).total_seconds()
        except ValueError:
            age = None
    if age is not None and age < CAPTCHA_TOKEN_TTL_SECONDS and params.get("book_captcha_token"):
        return False
    login_token = cdp_captcha_token(HELAN_CDP_PORT, "LOGIN")
    book_token = cdp_captcha_token(HELAN_CDP_PORT, "book")
    if not book_token:
        log_step("CF", "CAPTCHA", "辅助浏览器未提供新鲜 reCAPTCHA token，沿用参数文件旧值")
        return False
    if login_token:
        params["login_captcha_token"] = login_token
        params["captcha_token"] = login_token
    params["book_captcha_token"] = book_token
    params["captured_at"] = datetime.now(timezone.utc).isoformat()
    try:
        params_path.write_text(json.dumps(params, ensure_ascii=False, indent=2), encoding="utf-8")
    except OSError:
        pass
    log_step("CF", "CAPTCHA", f"已刷新 LOGIN/book reCAPTCHA token（旧 age={age}s）")
    return True


APPOINTMENT_CONFIRMED_RE = re.compile(
    r"appointment is booked|appointment has been confirmed|预约已经确认", re.I
)


def build_appointment_pdf(
    protocol: TLScontactProtocol, issuer: str, application_id: str,
    debug_port: int = 0,
) -> Path | None:
    """预约受理后用协议 GET 申请摘要页，再借辅助浏览器把静态页排成预约信 PDF。

    浏览器只做 HTML -> PDF 排版，不驱动任何业务请求；确认文案缺失或 CDP
    不可用时返回 None，状态 3 闭环留到下一轮，不写未经确认的成功状态。
    """
    if not application_id or not debug_port:
        return None
    summary_url = (
        f"{protocol.base_url}/workflow/application-summary/{quote(issuer)}/{quote(application_id)}"
    )
    response = protocol.session.get(summary_url, timeout=protocol.timeout, allow_redirects=False)
    if response.status_code != 200 or not APPOINTMENT_CONFIRMED_RE.search(response.text):
        log_step(application_id, "PDF", "申请摘要页未显示预约已确认，暂不生成预约信")
        return None
    static_html = re.sub(r"<script\b[^>]*>[\s\S]*?</script>", "", response.text)
    static_html = re.sub(r"<link[^>]+rel=\"stylesheet\"[^>]*>", "", static_html)
    try:
        target = _cdp_target(debug_port)
        ws = websocket.create_connection(
            target["webSocketDebuggerUrl"], timeout=40, suppress_origin=True
        )
    except Exception as exc:
        log_step(application_id, "PDF", f"辅助浏览器不可用，跳过预约信排版：{type(exc).__name__}: {exc}")
        return None
    try:
        _cdp_call(ws, 1, "Page.enable")
        frame = (_cdp_call(ws, 2, "Page.getFrameTree").get("frameTree") or {}).get("frame", {}).get("id")
        _cdp_call(ws, 3, "Page.setDocumentContent", {"frameId": frame, "html": static_html})
        data = (_cdp_call(ws, 4, "Page.printToPDF", {"printBackground": True}) or {}).get("data")
        if not data:
            raise WorkflowError("CDP printToPDF 未返回 PDF 数据")
        out = Path(HELAN_BROWSER_PARAMS_FILE).parent / f"_appointment_{application_id}.pdf"
        out.write_bytes(base64.b64decode(data))
        log_step(application_id, "PDF", f"预约信已生成：{out.name} ({out.stat().st_size} bytes)")
        return out
    except Exception as exc:
        log_step(application_id, "PDF", f"预约信生成失败：{type(exc).__name__}: {exc}")
        return None
    finally:
        try:
            _cdp_call(ws, 9, "Page.navigate", {"url": f"{protocol.base_url}/login"})
        except Exception:
            pass
        ws.close()


def load_runtime_inputs(record: dict[str, Any]) -> RuntimeInputs:
    """显式 HELAN_RUNTIME_INPUTS 优先；缺省时按记录派生可发起第一步的参数。

    router_state / captcha_token / application_id 等是按会话捕获的协议参数，
    常驻调度无法预置，因此只在未显式提供时按当前分支补齐 router state 与 issuer，
    其他分支所需参数仍由状态机逐层校验并给出明确报错。
    """
    raw = os.getenv("HELAN_RUNTIME_INPUTS", "").strip()
    path = os.getenv("HELAN_RUNTIME_INPUTS_FILE", "").strip()
    if not raw and path:
        raw = Path(path).expanduser().read_text(encoding="utf-8")
    payload: dict[str, Any] = {}
    if raw:
        payload = json.loads(raw)
        if not isinstance(payload, dict):
            raise WorkflowError("HELAN_RUNTIME_INPUTS 必须是 JSON 对象")
    key = str(record.get("id") or "")
    email = str(record.get("bookEmail") or "")
    chosen = payload.get(key) or payload.get(email) or payload.get("default")
    if chosen is not None and not isinstance(chosen, dict):
        raise WorkflowError(f"运行时输入 {key or email or 'default'} 必须是 JSON 对象")
    known = {item.name for item in RuntimeInputs.__dataclass_fields__.values()}
    fields = {name: value for name, value in (chosen or {}).items() if name in known}
    inputs = RuntimeInputs(**fields)
    # 浏览器仅辅助采集 captchaToken 等会话参数；业务请求始终由 curl_cffi 协议发起。
    if "captcha_token" not in fields:
        params_path = Path(HELAN_BROWSER_PARAMS_FILE)
        if params_path.is_file():
            try:
                params = json.loads(params_path.read_text(encoding="utf-8"))
                if isinstance(params, dict):
                    refresh_expired_captcha_params(params, params_path)
                    inputs.captcha_token = str(
                        params.get("login_captcha_token") or params.get("captcha_token") or ""
                    )
                    inputs.booking_captcha_token = str(
                        params.get("book_captcha_token") or params.get("captcha_token") or ""
                    )
                    inputs.risk_token = str(params.get("risk_token") or "")
            except (OSError, ValueError):
                pass
    branch = "registration" if not email else "login"
    derived: list[str] = []
    if "issuer" not in fields:
        inputs.issuer = task_issuer(record)
        derived.append(f"issuer={inputs.issuer}")
    state = _router_state_for(branch)
    if "send_router_state" not in fields:
        inputs.send_router_state = state
        derived.append("send_router_state")
    if "verify_router_state" not in fields:
        inputs.verify_router_state = state
        derived.append("verify_router_state")
    # 行程日期：服务端记录没有专用字段时沿用原版 helanFromInline.py 的固定行程，
    # 保证常驻调度能直接推进填表分支；也可通过 HELAN_RUNTIME_INPUTS 显式覆盖。
    date_defaults = (
        ("origin_departure_date", ("origin_departure_date", "stratTime", "startTime", "travelStartDate"), "2027-03-12"),
        ("schengen_arrival_date", ("schengen_arrival_date", "entryDate", "arrivalDate", "stratTime", "startTime"), "2027-03-12"),
        ("schengen_departure_date", ("schengen_departure_date", "endTime", "travelEndDate", "returnDate"), "2027-04-17"),
    )
    for field, record_keys, fallback in date_defaults:
        if getattr(inputs, field):
            continue
        value = next(
            (str(record[k]).strip() for k in record_keys if str(record.get(k) or "").strip()),
            fallback,
        )
        setattr(inputs, field, value)
        derived.append(f"{field}={value}")
    if not inputs.form_overrides:
        overrides_raw = os.getenv("HELAN_FORM_OVERRIDES", "").strip()
        if overrides_raw:
            overrides = json.loads(overrides_raw)
            if isinstance(overrides, dict):
                inputs.form_overrides = overrides
    if derived:
        log_step(
            key, "INPUTS",
            f"derived_runtime_inputs; branch={branch}; {'; '.join(derived)}; "
            f"explicit_source={'yes' if fields else 'none'}",
        )
    return inputs


def is_http_403(exc: BaseException) -> bool:
    """判断异常是否为 Cloudflare 或站点返回的 HTTP 403。"""
    response = getattr(exc, "response", None)
    return getattr(response, "status_code", None) == 403 or "403" in str(exc)


class WorkflowCoordinator:
    def __init__(self, server: ServerBridge):
        self.server = server

    @staticmethod
    def next_step(record: dict[str, Any], protocol_state: dict[str, Any] | None = None) -> str:
        if not str(record.get("bookEmail") or "").strip():
            return "REGISTER_ACCOUNT_AND_WRITE_BACK_EMAIL"
        if protocol_state is None:
            return "READ_CURRENT_APPLICATION_PROTOCOL_STATE"
        expected = int(protocol_state.get("expectedApplicants", applicant_count(record)))
        completed = int(protocol_state.get("completedApplicants", 0))
        submitted = int(protocol_state.get("submittedApplicants", 0))
        booked = bool(protocol_state.get("appointmentBooked", False))
        if booked:
            return "RENAME_UPLOAD_APPOINTMENT_PDF_AND_SET_STATUS_3"
        if expected <= 0:
            return "CHECK_APPLICANT_COUNT_INPUT"
        if submitted >= expected:
            return "BOOK_APPOINTMENT_BY_PROTOCOL"
        if completed >= expected:
            return "SUBMIT_ALL_APPLICANTS_THEN_BOOK"
        return "FILL_ONLY_MISSING_APPLICANT_FORMS"

    def write_registration_email(self, record: dict[str, Any], email: str) -> Any:
        if not email.strip():
            raise ValueError("email is required")
        return self.server.update(record["id"], bookEmail=email.strip())

    def mark_operation_status(
        self, record: dict[str, Any], status: str, task_id: str = ""
    ) -> Any:
        """只回写节点操作状态 bookStatueOpear，不改 bookStatue。

        4 = 填表完成（申请人表单 + startSubmission + 附加服务通过）
        11 = 申请已提交，进入查日期/预约阶段（无需等到预约提交成功）
        3 = 预约成功闭环（finalize_booking 上传预约信时统一写入）
        回写失败只记警告，不中断主流程，避免重复提交预约。
        """
        owner = task_id or str(record.get("id") or "")
        try:
            result = self.server.update(record["id"], bookStatueOpear=str(status))
        except Exception as exc:
            log_step(
                owner, "STATUS_WARN",
                f"操作状态回写失败 bookStatueOpear={status}: {type(exc).__name__}: {exc}",
            )
            return None
        log_step(owner, "STATUS", f"节点状态已回写 bookStatueOpear={status}")
        return result

    def discover_new_application_id(
        self, protocol: TLScontactProtocol, issuer: str, exclude_ids: set[str],
    ) -> str:
        """删除并新建后，从申请列表找出新生成的 application_id（IDLE 状态）。"""
        try:
            response = protocol.session.get(
                f"{protocol.base_url}/applications", timeout=protocol.timeout
            )
            text = (response.text or "").replace("&quot;", '"')
        except Exception:
            return ""
        candidates: list[str] = []
        for app_id, row_issuer in re.findall(
            r'\["(\d+)","([^"]+)",\{"status":"IDLE"\}\]', text
        ):
            if app_id not in exclude_ids and (not issuer or row_issuer == issuer):
                candidates.append(app_id)
        return max(candidates, key=int) if candidates else ""

    def recreate_broken_application(
        self, protocol: TLScontactProtocol, task_id: str,
        application_id: str, issuer: str, reason: Any,
    ) -> tuple[str, str]:
        """仅当重提仍判定草稿/表单损坏时：删旧表 -> 新建 -> 返回新 application_id。"""
        log_step(
            task_id, "REBUILD",
            f"草稿损坏，删除旧申请并重建：old_application_id={application_id}; "
            f"reason={str(reason)[:200]}",
        )
        deleted = protocol.delete_application(application_id, APPLICATIONS_ROUTER_STATE)
        if deleted.http_status != 200 or is_broken_draft_error(
            deleted.http_status, deleted.raw_response, deleted.payload
        ):
            raise WorkflowError(
                f"删除旧申请失败：HTTP {deleted.http_status} {deleted.payload or deleted.raw_response[:200]}"
            )
        log_step(task_id, "DELETE", f"旧申请已删除：application_id={application_id}")
        clear_applicant_id_cache(application_id)
        created = protocol.create_application(issuer, APPLICATIONS_CREATE_ROUTER_STATE)
        if created.http_status != 200 or is_broken_draft_error(
            created.http_status, created.raw_response, created.payload
        ):
            raise WorkflowError(
                f"新建申请失败：HTTP {created.http_status} {created.payload or created.raw_response[:200]}"
            )
        new_app_id = application_id_from_redirect(parse_redirect_to(created.raw_response))
        if not new_app_id:
            match = re.search(
                r"/workflow/applicants-information/[^/\"]+/(\d+)", created.raw_response
            )
            if match:
                new_app_id = match.group(1)
        if not new_app_id:
            new_app_id = self.discover_new_application_id(
                protocol, issuer, {str(application_id)}
            )
        if not new_app_id:
            raise WorkflowError("新建申请成功但未发现新的 application_id")
        log_step(
            task_id, "CREATE",
            f"新申请已创建：old={application_id} -> new={new_app_id}; issuer={issuer}",
        )
        return new_app_id, ""

    def register_and_write_back(
        self, record: dict[str, Any], protocol: TLScontactProtocol, *, issuer: str, email: str,
        send_router_state: str, verify_router_state: str, otp_code: str | None = None,
        otp_reader: OtpReader | None = None, captcha_token: str = "",
    ) -> dict[str, Any]:
        """Send OTP, optionally read it by IMAP, verify, then write bookEmail after authentication."""
        not_before = datetime.now(timezone.utc) - timedelta(minutes=2)
        send_result = protocol.send_registration_otp(
            issuer, email, send_router_state, captcha_token=captcha_token, legal_consent=True
        )
        if send_result.http_status != 200 or send_result.payload.get("status") != "OK":
            raise WorkflowError(f"registration OTP send was not accepted: {send_result.payload}")
        otp_message: OtpMessage | None = None
        if not otp_code:
            if otp_reader is None:
                raise WorkflowError("otp_code or otp_reader is required after sending registration OTP")
            otp_message = otp_reader.wait_for_code(not_before=not_before)
            otp_code = otp_message.code
        verify_result = protocol.verify_registration_otp(
            issuer, email, otp_code, verify_router_state, captcha_token=captcha_token
        )
        if verify_result.http_status != 200 or "_auth_session" not in verify_result.cookies:
            raise WorkflowError(f"registration was not authenticated: {verify_result.payload}")
        update_result = self.write_registration_email(record, email)
        return {
            "send": send_result,
            "mail": otp_message,
            "verify": verify_result,
            "server_update": update_result,
        }

    def acquire_verified_mailbox(
        self, record: dict[str, Any], protocol: TLScontactProtocol, *, issuer: str,
        send_router_state: str, verify_router_state: str, country: str = "荷兰",
        imap_host: str | None = None, login_user: str | None = None,
        otp_timeout: int = 180, otp_interval: float = 3, captcha_token: str = "",
        max_attempts: int | None = None,
    ) -> dict[str, Any]:
        """从账号池逐个取邮箱并真实跑通 OTP 注册验证；失败换下一个，最多 5 个。

        只有拿到 _auth_session 的邮箱才算可用，随后才写回 bookEmail；
        全部失败时返回 mailbox_exhausted，由调用方放弃本轮、等待下一轮。
        """
        attempts = max(1, int(max_attempts or MAILBOX_MAX_ATTEMPTS))
        task_id = str(record.get("id") or "mail")
        tried: set[str] = set()
        errors: list[str] = []
        # 账号池可能重复返回同一邮箱，额外放宽取号次数但不计入尝试上限。
        for _ in range(attempts * 5):
            if len(tried) >= attempts:
                break
            account = self.server.fetch_mail_account(None, country=country)
            email = str(account.get("account") or account.get("email") or "").strip()
            if not email or email in tried:
                continue
            tried.add(email)
            config = MailboxConfig.from_account_record(
                account, recipient=email, imap_host=imap_host, login_user=login_user
            )
            try:
                result = self.register_and_write_back(
                    record,
                    protocol,
                    issuer=issuer,
                    email=email,
                    send_router_state=send_router_state,
                    verify_router_state=verify_router_state,
                    otp_reader=ImapOtpReader(config, timeout=otp_timeout, interval=otp_interval),
                    captcha_token=captcha_token,
                )
                session_obj = getattr(protocol, "session", protocol)
                if "_auth_session" not in _cookie_dict(session_obj.cookies):
                    raise WorkflowError("mailbox precheck did not yield _auth_session")
                result["mail_account"] = {
                    "account": email,
                    "imap_host": config.imap_host,
                    "attempt": len(tried),
                }
                log_step(task_id, "MAILBOX", f"邮箱预检通过（第 {len(tried)}/{attempts} 个）")
                return result
            except Exception as exc:
                errors.append(f"{type(exc).__name__}: {str(exc)[:160]}")
                log_step(
                    task_id, "MAILBOX",
                    f"邮箱不可用，换下一个（{len(tried)}/{attempts}）：{type(exc).__name__}: {str(exc)[:120]}",
                )
                try:
                    getattr(protocol, "session", protocol).cookies.pop("_auth_session", None)
                except Exception:
                    pass
        log_step(task_id, "MAILBOX", f"连续 {len(tried)} 个邮箱预检失败，放弃本轮等待下一轮")
        return {"status": "mailbox_exhausted", "attempts": len(tried), "errors": errors}

    def register_with_server_mailbox(
        self, record: dict[str, Any], protocol: TLScontactProtocol, *, issuer: str,
        send_router_state: str, verify_router_state: str, country: str = "荷兰",
        imap_host: str | None = None, login_user: str | None = None,
        otp_timeout: int = 180, otp_interval: float = 3, captcha_token: str = "",
        max_attempts: int | None = None,
    ) -> dict[str, Any]:
        """Full missing-email branch using /account/account/getOne plus IMAP OTP retrieval."""
        return self.acquire_verified_mailbox(
            record, protocol, issuer=issuer,
            send_router_state=send_router_state, verify_router_state=verify_router_state,
            country=country, imap_host=imap_host, login_user=login_user,
            otp_timeout=otp_timeout, otp_interval=otp_interval,
            captcha_token=captcha_token, max_attempts=max_attempts,
        )

    def login_with_mail_otp(
        self, protocol: TLScontactProtocol, *, email: str,
        send_router_state: str, verify_router_state: str,
        otp_code: str | None = None, otp_reader: OtpReader | None = None,
        captcha_token: str = "", risk_token: str = "",
        otp_timeout: int = CONFIG.otp_timeout_seconds,
        otp_interval: float = CONFIG.otp_interval_seconds,
        country: str = "荷兰",
    ) -> dict[str, Any]:
        """Login protocol using the same mailbox reader; password is never sent to TLScontact."""
        not_before = datetime.now(timezone.utc) - timedelta(minutes=2)
        send_result = protocol.send_login_otp(
            email, send_router_state, captcha_token=captcha_token, risk_token=risk_token
        )
        if send_result.http_status != 200 or send_result.payload.get("status") != "OK":
            raise WorkflowError(f"login OTP send was not accepted: {send_result.payload}")
        otp_message: OtpMessage | None = None
        if not otp_code:
            if otp_reader is None:
                account = self.server.fetch_mail_account(email, country=country)
                mailbox_config = MailboxConfig.from_account_record(account, recipient=email)
                otp_reader = ImapOtpReader(
                    mailbox_config, timeout=otp_timeout, interval=otp_interval
                )
            otp_message = otp_reader.wait_for_code(not_before=not_before)
            otp_code = otp_message.code
        verify_result = protocol.verify_login_otp(
            email, otp_code, verify_router_state,
            captcha_token=captcha_token, risk_token=risk_token,
        )
        if verify_result.http_status != 200 or "_auth_session" not in verify_result.cookies:
            raise WorkflowError(f"login was not authenticated: {verify_result.payload}")
        return {"send": send_result, "mail": otp_message, "verify": verify_result}

    def finalize_booking(
        self, record: dict[str, Any], pdf_path: str | Path, appointment_date: str | date | datetime,
        *, booking_confirmed: bool,
    ) -> tuple[Path, str]:
        if not booking_confirmed:
            raise WorkflowError("status 3 requires an observed successful booking response")
        day, office_time = normalize_appointment_date(appointment_date)
        source = Path(pdf_path)
        if not source.is_file():
            raise FileNotFoundError(source)
        target = source.with_name(f"{'_'.join(applicant_names(record))}_{day}{source.suffix or '.pdf'}")
        if source.resolve() != target.resolve():
            if target.exists():
                raise FileExistsError(target)
            source.rename(target)
        download_url = self.server.upload_pdf(target)
        self.server.update(
            record["id"],
            bookEmail=record.get("bookEmail"),
            bookStatue="3",
            bookStatueOpear="3",
            officeTime=office_time,
            download=download_url,
            visaTextStatus="预约成功",
        )
        return target, download_url

    def run_record(
        self, record: dict[str, Any], runtime: AccountRuntime, inputs: RuntimeInputs
    ) -> dict[str, Any]:
        """按状态机推进一条荷兰 TLScontact 记录，只使用 curl_cffi 协议请求。"""
        task_id = str(record.get("id") or "")
        step = self.next_step(record, inputs.protocol_state)
        log_step(task_id, "STEP", step)
        protocol = runtime.protocol

        issuer = inputs.issuer
        application_id = str(inputs.application_id or "").strip()

        if step == "REGISTER_ACCOUNT_AND_WRITE_BACK_EMAIL":
            if not (inputs.send_router_state and inputs.verify_router_state):
                raise WorkflowError("注册分支需要 send_router_state 与 verify_router_state")
            result = self.register_with_server_mailbox(
                record, protocol, issuer=issuer,
                send_router_state=inputs.send_router_state,
                verify_router_state=inputs.verify_router_state,
                otp_timeout=CONFIG.otp_timeout_seconds,
                otp_interval=CONFIG.otp_interval_seconds,
                captcha_token=inputs.captcha_token,
            )
            if result.get("status") == "mailbox_exhausted":
                return {
                    "step": step, "status": "mailbox_exhausted",
                    "attempts": result.get("attempts", 0),
                    "note": "邮箱池预检全部失败，放弃本轮等待下一轮",
                }
            application_id = application_id_from_redirect(
                parse_redirect_to(result["verify"].raw_response)
            )
            inputs.application_id = application_id
            log_step(
                task_id, "REGISTER",
                f"注册成功并回填邮箱，IMAP 来源={result['mail_account']}; application_id={application_id}",
            )
            return {"step": step, "email": result["mail_account"]["account"], "application_id": application_id}

        if "_auth_session" not in _cookie_dict(protocol.session.cookies):
            if not (inputs.send_router_state and inputs.verify_router_state):
                raise WorkflowError("登录态缺失，需要 send_router_state 与 verify_router_state 完成 OTP 登录")
            email = str(record.get("bookEmail") or "").strip()
            if not email:
                raise WorkflowError("登录分支缺少 bookEmail")
            login = self.login_with_mail_otp(
                protocol, email=email,
                send_router_state=inputs.send_router_state,
                verify_router_state=inputs.verify_router_state,
                otp_timeout=CONFIG.otp_timeout_seconds,
                otp_interval=CONFIG.otp_interval_seconds,
                captcha_token=inputs.captcha_token,
                risk_token=inputs.risk_token,
            )
            application_id = application_id_from_redirect(
                parse_redirect_to(login["verify"].raw_response)
            )
            inputs.application_id = inputs.application_id or application_id
            log_step(task_id, "LOGIN", f"IMAP OTP 登录成功，已取得 _auth_session; application_id={application_id}")

        if step == "CHECK_APPLICANT_COUNT_INPUT":
            raise WorkflowError("服务端记录中没有申请人信息（password1..5 均为空）")

        if not application_id:
            raise WorkflowError("缺少 application_id（需要从登录/注册 redirectTo 或运行时输入提供）")

        if step in (
            "READ_CURRENT_APPLICATION_PROTOCOL_STATE",
            "FILL_ONLY_MISSING_APPLICANT_FORMS",
            "SUBMIT_ALL_APPLICANTS_THEN_BOOK",
        ):
            required = (
                inputs.origin_departure_date, inputs.schengen_arrival_date,
                inputs.schengen_departure_date,
            )
            if not all(required):
                raise WorkflowError("申请人分支需要三个行程日期")
            info_state = inputs.applicant_router_state or _router_state_for(
                "applicants-information", issuer=issuer, application_id=application_id
            )
            expected = applicant_count(record)
            if expected <= 0:
                raise WorkflowError("服务端记录中没有申请人信息（password1..5 均为空）")
            applicant_id = str(inputs.applicant_id or "").strip()
            if not applicant_id:
                applicant_id = load_applicant_id_cache().get(str(application_id), "")
            if not applicant_id:
                applicant_id = protocol.existing_applicant_id(issuer, application_id)
            if applicant_id:
                inputs.applicant_id = applicant_id
                save_applicant_id_cache(application_id, applicant_id)
                log_step(
                    task_id, "DRAFT",
                    f"复用已有 applicant_id={applicant_id}，跳过 createDraftApplicants",
                )
            else:
                draft = protocol.create_draft_applicants(issuer, application_id, info_state)
                applicant_id = applicant_id_from_rsc(draft.raw_response)
                if not applicant_id:
                    raise WorkflowError(f"createDraftApplicants 未返回 applicant_id：{draft.payload}")
                inputs.applicant_id = applicant_id
                save_applicant_id_cache(application_id, applicant_id)
                log_step(task_id, "DRAFT", f"createDraftApplicants 已创建 applicant_id={applicant_id}")

            rebuilt = False
            while True:
                edit_state = _router_state_for(
                    "edit", issuer=issuer, application_id=application_id, applicant_id=applicant_id
                )
                broken_reason: Any = None
                for index in range(1, expected + 1):
                    fields = record_to_applicant_form(
                        record, index,
                        origin_departure_date=inputs.origin_departure_date,
                        schengen_arrival_date=inputs.schengen_arrival_date,
                        schengen_departure_date=inputs.schengen_departure_date,
                    )
                    for override_key, override_value in inputs.form_overrides.items():
                        if not isinstance(override_key, str):
                            continue
                        if "." in override_key:
                            owner_index, field_name = override_key.split(".", 1)
                            if owner_index.strip() != str(index):
                                continue
                        else:
                            field_name = override_key
                        fields[field_name.removeprefix("_1_")] = str(override_value)
                    if index > 1:
                        added = protocol.add_applicant(
                            issuer, application_id, applicant_id, fields, edit_state
                        )
                        new_id = applicant_id_from_rsc(added.raw_response)
                        if not new_id:
                            raise WorkflowError(f"addNewApplicant 未返回新的 applicant_id：{added.payload}")
                        applicant_id = new_id
                        edit_state = _router_state_for(
                            "edit", issuer=issuer, application_id=application_id, applicant_id=applicant_id
                        )
                    draft_result = protocol.save_applicant_draft(
                        issuer, application_id, applicant_id, fields, edit_state
                    )
                    if is_broken_draft_error(
                        draft_result.http_status, draft_result.raw_response, draft_result.payload
                    ):
                        broken_reason = (
                            f"save_applicant_draft: HTTP {draft_result.http_status} "
                            f"{draft_result.payload or draft_result.raw_response[:200]}"
                        )
                        break
                    if draft_result.http_status != 200:
                        raise WorkflowError(f"申请人草稿保存失败：HTTP {draft_result.http_status}")
                    submitted_result = protocol.submit_applicant(
                        issuer, application_id, applicant_id, fields, edit_state
                    )
                    if is_broken_draft_error(
                        submitted_result.http_status, submitted_result.raw_response,
                        submitted_result.payload,
                    ):
                        broken_reason = (
                            f"submit_applicant: HTTP {submitted_result.http_status} "
                            f"{submitted_result.payload or submitted_result.raw_response[:200]}"
                        )
                        break
                    if submitted_result.http_status != 200:
                        raise WorkflowError(f"申请人提交失败：HTTP {submitted_result.http_status}")
                    payload = submitted_result.payload if isinstance(submitted_result.payload, dict) else {}
                    validation_errors = submission_validation_errors(submitted_result.raw_response)
                    has_validation_errors = (
                        payload.get("status") == "FAILED"
                        or bool(payload.get("error"))
                        or bool(payload.get("validationErrors"))
                        or bool(validation_errors)
                    )
                    if has_validation_errors:
                        if is_unique_field_conflict(payload, validation_errors):
                            raise WorkflowError(
                                "申请人表单存在唯一性冲突（删表重建无效，需换号或释放占用方）："
                                f"{payload or validation_errors}"
                            )
                        if is_broken_draft_error(
                            submitted_result.http_status, payload, validation_errors
                        ):
                            broken_reason = f"submit_applicant validation: {payload or validation_errors}"
                            break
                        raise WorkflowError(
                            f"申请人表单存在校验错误：{payload or validation_errors}"
                        )
                if broken_reason is None:
                    break
                if rebuilt:
                    raise WorkflowError(f"删表重建后仍有损坏草稿：{broken_reason}")
                rebuilt = True
                new_app_id, _ = self.recreate_broken_application(
                    protocol, task_id, application_id, issuer, broken_reason
                )
                application_id = new_app_id
                inputs.application_id = application_id
                inputs.applicant_id = ""
                info_state = _router_state_for(
                    "applicants-information", issuer=issuer, application_id=application_id
                )
                draft = protocol.create_draft_applicants(issuer, application_id, info_state)
                applicant_id = applicant_id_from_rsc(draft.raw_response)
                if not applicant_id:
                    raise WorkflowError(f"重建后 createDraftApplicants 未返回 applicant_id：{draft.payload}")
                inputs.applicant_id = applicant_id
                save_applicant_id_cache(application_id, applicant_id)
                log_step(task_id, "DRAFT", f"重建后已创建 applicant_id={applicant_id}")
            log_step(task_id, "APPLICANTS", f"已提交 {expected} 位申请人，applicant_id={applicant_id}")
            review = protocol.start_submission(issuer, application_id, info_state, terms=True)
            if review.http_status != 200 or review.payload.get("status") == "FAILED":
                raise WorkflowError(f"startSubmission 未通过：{review.payload}")
            partner_state = _router_state_for(
                "partner-services", issuer=issuer, application_id=application_id
            )
            services = protocol.submit_partner_services(
                issuer, application_id, inputs.quotation_id or "already-insured", partner_state
            )
            if services.http_status != 200 or services.payload.get("status") == "FAILED":
                raise WorkflowError(f"submitPartnerServices 未通过：{services.payload}")
            log_step(task_id, "SERVICES", "startSubmission 与附加服务已提交，进入预约分支")
            self.mark_operation_status(record, "4", task_id)
            return {"step": step, "applicants": expected, "application_id": application_id}

        if step == "BOOK_APPOINTMENT_BY_PROTOCOL":
            # 申请已提交并进入查日期/预约阶段即视为「已提交」；
            # 即使预约窗口内暂时没有可约时段，也不影响该节点状态。
            self.mark_operation_status(record, "11", task_id)
            booking_state = inputs.booking_router_state or _router_state_for(
                "appointment-booking", issuer=issuer, application_id=application_id
            )
            order_state = inputs.order_router_state or _router_state_for(
                "order-summary", issuer=issuer, application_id=application_id
            )
            booking_captcha = inputs.booking_captcha_token or inputs.captcha_token
            appointment_slot = str(inputs.appointment_slot or "").strip()
            window = booking_window(record)
            if appointment_slot and not slot_in_booking_window(
                {"day": appointment_slot[:10], "time": appointment_slot[11:16]}, window
            ):
                raise WorkflowError(f"显式指定时段 {appointment_slot} 不在预约窗口 {window} 内")
            if not appointment_slot:
                try:
                    slots = protocol.query_available_slots(issuer, application_id)
                except WorkflowError:
                    slots = []
                if not slots:
                    service_level = protocol.ensure_service_level_selected(
                        issuer, application_id, captcha_token=booking_captcha
                    )
                    log_step(task_id, "SERVICE_LEVEL", f"补齐服务等级选择：{service_level['status']}")
                    slots = protocol.query_available_slots(issuer, application_id)
                if not slots:
                    raise WorkflowError("当前没有可预约时段")
                if QUERY_SLOTS_ONLY:
                    log_step(task_id, "SLOTS", f"查询到 {len(slots)} 个可约时段（调试模式，不提交预约）")
                    return {
                        "step": step, "query_slots_only": True,
                        "slot_count": len(slots), "slots": slots[:20],
                        "booking_window": list(window),
                        "window_slot_count": len(filter_slots_by_booking_window(slots, window)),
                    }
                preferred = filter_slots_by_booking_window(slots, window)
                if not preferred:
                    raise WorkflowError(
                        f"预约窗口 {window[0] or '*'}..{window[1] or '*'} "
                        f"每日 {window[2] or '*'}..{window[3] or '*'} 内没有可约时段，本轮不预约"
                    )
                standard = [item for item in preferred if not item.get("prime_time")]
                chosen = standard or preferred
                appointment_slot = chosen[0]["slot"]
                log_step(
                    task_id, "SLOTS",
                    f"查询到 {len(slots)} 个可约时段；窗口 {window[0] or '*'}..{window[1] or '*'} "
                    f"每日 {window[2] or '*'}..{window[3] or '*'} 内 {len(preferred)} 个，"
                    f"选定 {appointment_slot}",
                )
            result = protocol.book_appointment(
                issuer, application_id, appointment_slot, booking_state,
                captcha_token=booking_captcha,
            )
            if result.http_status != 200 or result.payload.get("status") != "OK":
                raise WorkflowError(f"预约未被接受：{result.payload}")
            redirect_to = parse_redirect_to(result.raw_response)
            order = protocol.proceed_pay_later(issuer, application_id, order_state)
            if order.http_status != 200 or order.payload.get("status") != "OK":
                raise WorkflowError(f"订单确认未通过：{order.payload}")
            log_step(
                task_id, "BOOK",
                f"预约已受理：{appointment_slot}; redirectTo={redirect_to}; pay_later=OK",
            )
            return {"step": step, "appointment_slot": appointment_slot, "redirect_to": redirect_to}

        if step == "RENAME_UPLOAD_APPOINTMENT_PDF_AND_SET_STATUS_3":
            if not (inputs.pdf_path and inputs.appointment_date and inputs.booking_confirmed):
                raise WorkflowError(
                    "状态 3 分支需要 pdf_path / appointment_date / booking_confirmed=True"
                )
            path, download_url = self.finalize_booking(
                record, inputs.pdf_path, inputs.appointment_date, booking_confirmed=True
            )
            log_step(task_id, "STATUS3", f"预约信已上传并回写状态 3：{path.name}")
            return {"step": step, "pdf": str(path), "download": download_url}

        raise WorkflowError(f"未知状态机步骤：{step}")


class _MockResponse:
    def __init__(self, payload: Any = None, text: str = "", status_code: int = 200):
        self._payload, self.text, self.status_code = payload, text, status_code
        self.ok = 200 <= status_code < 400

    def json(self) -> Any:
        if self._payload is None:
            raise ValueError("no JSON")
        return self._payload

    def raise_for_status(self) -> None:
        if self.status_code >= 400:
            raise requests.HTTPError(str(self.status_code))


class _MockCookies(dict):
    def get_dict(self) -> dict[str, str]:
        return dict(self)

    def set(self, name: str, value: str, domain: str = "", path: str = "/") -> None:
        self[name] = value


class _MockSession:
    def __init__(self):
        self.cookies = _MockCookies()
        self.posts: list[dict[str, Any]] = []

    def get(self, url: str, **kwargs: Any) -> _MockResponse:
        if url.endswith("/chunk.js"):
            actions = (
                "bookAppointment", "sendRegistrationOtp", "otpRegistration",
                "sendLoginOtp", "otpLogin",
            )
            return _MockResponse(text="".join(
                f'(0,x.createServerReference)("{"a" * 40}",x.callServer,void 0,x.findSourceMapURL,"{name}");'
                for name in actions
            ))
        return _MockResponse(text='<script src="/chunk.js"></script>')

    def post(self, url: str, **kwargs: Any) -> _MockResponse:
        self.posts.append({"url": url, **kwargs})
        multipart = kwargs.get("multipart")
        if multipart is not None:
            if url.endswith("/common/upload"):
                return _MockResponse({"url": "https://files.invalid/confirmation.pdf"})
            self.cookies["_auth_session"] = "fixture-session"
            return _MockResponse(text='0:{"status":"OK","body":{"result":"accepted"}}')
        files = kwargs.get("files")
        if isinstance(files, dict) and "file" in files:
            return _MockResponse({"url": "https://files.invalid/confirmation.pdf"})
        data = kwargs.get("data", {})
        if not isinstance(data, dict):
            return _MockResponse(text='0:{"status":"OK"}')
        if url.endswith("/account/account/getOne"):
            return _MockResponse({"rows": [{
                "account": data.get("account") or "fixture@easy-good.com",
                "password": "fixture-mail-password",
                "imapHost": "mail.easy-good.com",
            }]})
        if data.get("bookStatue") in PENDING_BOOK_STATUSES:
            return _MockResponse({"id": 7, "bookEmail": "", "password1": "P1"})
        if isinstance(files, list):
            form = {name: part[1] for name, part in files if isinstance(part, tuple) and len(part) >= 2}
            if "_1_code" in form:
                self.cookies["_auth_session"] = "fixture-session"
            return _MockResponse(text='0:{"status":"OK","body":{"result":"accepted"}}')
        return _MockResponse({"ok": True})


class _NamedActionProtocol(TLScontactProtocol):
    """离线自测：用 action 名充当 Next-Action，便于断言调用了哪个 Server Action。"""

    def discover_action(self, route_url: str, action_name: str) -> str:
        return action_name


class _FormFlowSession(_MockSession):
    """可控的填表/删表/新建会话，覆盖复用、唯一性冲突与草稿损坏重建三条路径。"""

    def __init__(self, *, broken_first_submit: bool = False, unique_conflict: bool = False):
        super().__init__()
        self.broken_first_submit = broken_first_submit
        self.unique_conflict = unique_conflict
        self._broken_used = False
        self.create_draft_calls = 0
        self.delete_calls = 0
        self.create_app_calls = 0
        self.new_application_id = "850999"

    def get(self, url: str, **kwargs: Any) -> _MockResponse:
        if "/workflow/applicants-information/" in url and url.endswith("/850476"):
            return _MockResponse(
                text='<a href="/workflow/applicants-information/cnSZX2nl/850476/edit/917962">edit</a>'
            )
        if url.endswith("/applications"):
            return _MockResponse(
                text=f'[[&quot;{self.new_application_id}&quot;,&quot;cnSZX2nl&quot;,'
                '{&quot;status&quot;:&quot;IDLE&quot;}]]'
            )
        return super().get(url, **kwargs)

    def post(self, url: str, **kwargs: Any) -> _MockResponse:
        self.posts.append({"url": url, **kwargs})
        headers = kwargs.get("headers") or {}
        action = headers.get("Next-Action") or headers.get("next-action") or ""
        if action == "createApplication" or (
            url.endswith("/applications/create") and isinstance(kwargs.get("data"), str)
        ):
            self.create_app_calls += 1
            return _MockResponse(
                text=f'0:{{"status":"OK","redirectTo":'
                f'"/workflow/applicants-information/cnSZX2nl/{self.new_application_id}"}}'
            )
        if action == "deleteApplication" or (
            url.endswith("/applications") and isinstance(kwargs.get("data"), str)
        ):
            self.delete_calls += 1
            return _MockResponse(text='0:{"status":"OK"}')
        if action == "createDraftApplicants":
            self.create_draft_calls += 1
            return _MockResponse(
                text='10:[["children",{"s":{"n":"applicantId","t":"d","k":"917962","s":[]}}]]'
            )
        if action == "submitApplicant":
            if self.unique_conflict:
                return _MockResponse(
                    text='0:{"status":"FAILED","error":{"f_pers_mobile_phone":'
                    '"THIS_PHONE_IS_ALREADY_USED_IN_ANOTHER_APPLICATION_FORM"}}'
                )
            if self.broken_first_submit and not self._broken_used and self.delete_calls == 0:
                self._broken_used = True
                return _MockResponse(
                    text='0:{"status":"FAILED","error":"APPLICANT_NOT_FOUND"}'
                )
            return _MockResponse(text='0:{"status":"OK"}')
        return super().post(url, **kwargs)


class _FixtureOtpReader:
    def __init__(self, code: str = "654321"):
        self.code = code
        self.calls = 0

    def wait_for_code(self, *, not_before: datetime | None = None) -> OtpMessage:
        assert not_before is not None
        self.calls += 1
        return OtpMessage(
            code=self.code,
            subject="TLScontact - One Time Password",
            sender="noreply@tlscontact.com",
            folder="INBOX",
            message_id=str(self.calls),
            sent_at="2027-01-01T00:00:00+00:00",
        )


def account_cooldown_remaining(owner_key: str) -> float:
    """内存视图 + 落盘视图合并；重启后仍遵守未到期的冷却。"""
    key = owner_key.casefold()
    with _RUNTIME_STATE_LOCK:
        data = _read_runtime_state()
        now = time.time()
        entry = (data.get("cooldowns") or {}).get(key) or {}
        until = max(float(entry.get("until") or 0), float(_ACCOUNT_COOLDOWNS.get(key) or 0))
        if until <= now:
            _ACCOUNT_COOLDOWNS.pop(key, None)
            if key in (data.get("cooldowns") or {}):
                del data["cooldowns"][key]
                _write_runtime_state(data)
            return 0.0
        return until - now


def set_account_cooldown(owner_key: str, seconds: float, reason: str = "") -> None:
    key = owner_key.casefold()
    with _RUNTIME_STATE_LOCK:
        _ACCOUNT_COOLDOWNS[key] = time.time() + seconds
        data = _read_runtime_state()
        data.setdefault("cooldowns", {})[key] = {
            "until": _ACCOUNT_COOLDOWNS[key], "reason": reason, "at": time.time(),
        }
        _write_runtime_state(data)
    if reason:
        log_step(owner_key, "COOLDOWN", f"冷却 {seconds:.0f}s，原因={reason}")


def is_within_active_hours(now: datetime | None = None) -> bool:
    """北京时间允许启动新任务的时段。"""
    current = now or datetime.now(timezone(timedelta(hours=8)))
    return CONFIG.active_start_hour <= current.hour < CONFIG.active_end_hour


async def prewarm_pool_maintainer() -> None:
    """维护已过 CF 的匿名预热环境池，供新账户即时领取。"""
    while True:
        try:
            with _WARM_ENVIRONMENT_POOL_LOCK:
                candidates = list(_WARM_ENVIRONMENT_POOL)
                _WARM_ENVIRONMENT_POOL.clear()
            expired = [item for item in candidates if not warm_environment_is_fresh(item)]
            with _WARM_ENVIRONMENT_POOL_LOCK:
                _WARM_ENVIRONMENT_POOL.extend(item for item in candidates if item not in expired)
            for item in expired:
                try:
                    destroy_account_environment(item)
                except Exception as exc:
                    log_step(item.prewarm_pool_id, "PREWARM", f"过期清理失败：{exc}")
            while len(_WARM_ENVIRONMENT_POOL) < CONFIG.prewarm_pool_size:
                environment = await asyncio.to_thread(create_prewarmed_environment)
                with _WARM_ENVIRONMENT_POOL_LOCK:
                    _WARM_ENVIRONMENT_POOL.append(environment)
                log_step("PREWARM", "READY", f"预热环境就绪 CDP={environment.debug_port}")
        except Exception as exc:
            log_step("PREWARM", "ERROR", f"{type(exc).__name__}: {exc}")
        await asyncio.sleep(CONFIG.prewarm_health_check_seconds)


# ---------------------------------------------------------------------------
# 执行组任务批次：取完整批次 → 路由到组 → 成功后从组数组删除 → 组耗尽即重建
# ---------------------------------------------------------------------------
def task_group_key(record: dict[str, Any]) -> tuple[str, str]:
    """从服务端记录解析中心与业务类型，用于执行组路由。"""
    center = str(
        record.get("center")
        or record.get("tlsCenter")
        or record.get("location")
        or CONFIG.default_issuer
    )
    appointment_type = str(
        record.get("type")
        or record.get("visaType")
        or record.get("appointmentType")
        or ""
    )
    return center.strip().casefold(), appointment_type.strip().casefold()


def execution_group_for_task(
    task: dict[str, Any],
    groups: tuple[WorkerGroupConfig, ...] | None = None,
) -> WorkerGroupConfig | None:
    """把一条记录路由到配置中的执行组叶子；未匹配返回 None。"""
    center, appointment_type = task_group_key(task.get("record") or task)
    for group in CONFIG.execution_groups if groups is None else groups:
        if group.matches(center, appointment_type):
            return group
    return None


def worker_group_for_task(task: dict[str, Any]) -> WorkerGroupConfig:
    """路由执行组；配置未覆盖时生成独立兜底组，避免记录被静默丢弃。"""
    group = execution_group_for_task(task)
    if group is not None:
        return group
    center, appointment_type = task_group_key(task.get("record") or task)
    return WorkerGroupConfig(
        name=f"default:{center}:{appointment_type}",
        key=f"default:{center}:{appointment_type}",
        center_aliases=(center,),
        appointment_type_aliases=(appointment_type,) if appointment_type else (),
        online_account_limit=1,
    )


def tasks_for_execution_group(
    tasks: list[dict[str, Any]], group: WorkerGroupConfig,
) -> list[dict[str, Any]]:
    """返回一个执行组叶子拥有的全部任务。"""
    return [task for task in tasks if worker_group_for_task(task).key == group.key]


def remove_task_from_collection(tasks: list[dict[str, Any]], task_id: str) -> int:
    """从当前任务批次/组数组删除一条已成功预约的记录（US 同名函数）。"""
    original_count = len(tasks)
    tasks[:] = [task for task in tasks if str(task.get("task_id")) != task_id]
    return original_count - len(tasks)


def reset_task_batch() -> None:
    """清空常驻任务批次，下一轮重新取完整批次。"""
    global _BATCH_TASKS, _BATCH_NUMBER
    _BATCH_TASKS = []
    _BATCH_NUMBER = 0
    _BOOKED_TASK_IDS.clear()
    _BATCH_EXECUTED_TASK_IDS.clear()
    _GROUP_NEXT_REFILL_AT.clear()


def group_active_now(group: WorkerGroupConfig, now: datetime | None = None) -> bool:
    """判断执行组的 active_time_ranges 是否覆盖当前北京时间（支持跨零点）。"""
    if not group.active_time_ranges:
        return True
    current = now or datetime.now(timezone(timedelta(hours=8)))
    minute = current.hour * 60 + current.minute
    for value in group.active_time_ranges:
        try:
            start_text, end_text = str(value).split("-", 1)
            start_hour, start_minute = (int(part) for part in start_text.split(":"))
            end_hour, end_minute = (int(part) for part in end_text.split(":"))
        except (ValueError, TypeError):
            continue
        start = start_hour * 60 + start_minute
        end = end_hour * 60 + end_minute
        if start <= end:
            if start <= minute < end:
                return True
        elif minute >= start or minute < end:
            return True
    return False


def booking_succeeded(result: dict[str, Any]) -> bool:
    """状态 3 闭环（或配置允许的预约受理）才算成功，可从任务组删除。"""
    if str(result.get("status")) != "ok":
        return False
    step = str((result.get("result") or {}).get("step") or "")
    if step == "RENAME_UPLOAD_APPOINTMENT_PDF_AND_SET_STATUS_3":
        return True
    return (
        CONFIG.remove_task_on_booking_accepted
        and step == "BOOK_APPOINTMENT_BY_PROTOCOL"
    )


async def fetch_complete_task_batch() -> tuple[list[dict[str, Any]], dict[str, Any]]:
    """取一整批记录；接口返回多条时一次完成，单条模式按 ID 循环判定结束。"""
    server = ServerBridge()
    collected: list[dict[str, Any]] = []
    seen_task_ids: set[str] = set()
    skipped_booked: list[str] = []
    unmatched: list[str] = []
    fetch_calls = 0
    stop_reason = "fetch_limit_reached"
    while fetch_calls < CONFIG.task_batch_fetch_limit:
        page = await asyncio.to_thread(server.fetch_pending_records)
        fetch_calls += 1
        new_records = [
            record for record in page
            if f"nl_{record.get('id')}" not in seen_task_ids
        ]
        if not page:
            stop_reason = "empty_response"
            break
        if not new_records:
            stop_reason = "task_id_cycle_repeated"
            break
        for record in new_records:
            record_id = str(record.get("id") or "")
            task_id = f"nl_{record_id}"
            seen_task_ids.add(task_id)
            if task_id in _SUCCESSFUL_BOOKING_TASK_IDS:
                skipped_booked.append(task_id)
                log_step(
                    task_id, "SKIP",
                    "task_fetch_skipped_locally_booked; wait_for_background_server_status_update",
                )
                continue
            center, appointment_type = task_group_key(record)
            group = execution_group_for_task(record)
            if group is None:
                unmatched.append(task_id)
                log_step(
                    task_id, "SKIP",
                    f"task_execution_group_unmatched; center={center}; "
                    f"type={appointment_type}; next_action=skip_without_login_or_environment",
                )
                continue
            collected.append({
                "task_id": task_id,
                "record_id": record_id,
                "record": record,
                "center": center,
                "appointment_type": appointment_type,
                "group": group.name,
                "group_key": group.key,
            })
            log_step(
                task_id, "GROUP",
                f"task_execution_group_routed; group={group.name}; key={group.key}",
            )
        if getattr(server, "last_fetch_endpoint", "") == "/auto/auto/get":
            stop_reason = "batch_endpoint_complete"
            break
        if len(page) > 1:
            stop_reason = "multi_record_response_complete"
            break
    return collected, {
        "fetch_calls": fetch_calls,
        "stop_reason": stop_reason,
        "task_ids": [str(task["task_id"]) for task in collected],
        "skipped_booked_task_ids": skipped_booked,
        "unmatched_task_ids": unmatched,
    }


async def refill_execution_group_task_arrays(
    groups: list[WorkerGroupConfig],
) -> bool:
    """按执行组补充/替换任务数组，不打扰其他组（US 同名机制）。"""
    global _BATCH_TASKS
    requested_keys = {group.key for group in groups}
    log_step(
        "SERVER", "GROUP",
        f"execution_group_task_refill_started: {[group.name for group in groups]}",
    )
    try:
        fetched_tasks, _batch_fetch = await fetch_complete_task_batch()
    except Exception as exc:
        log_step("SERVER", "GROUP", f"execution_group_task_refill_failed: {exc}")
        return False
    fetched_by_group: dict[str, list[dict[str, Any]]] = {
        group.key: [] for group in groups
    }
    for task in fetched_tasks:
        key = str(task.get("group_key") or "")
        if key in requested_keys:
            fetched_by_group[key].append(task)
    changed = False
    for group in groups:
        current_group_tasks = tasks_for_execution_group(_BATCH_TASKS, group)
        group_has_unexecuted = any(
            str(task["task_id"]) not in _BATCH_EXECUTED_TASK_IDS
            for task in current_group_tasks
        )
        fetched_group_tasks = fetched_by_group[group.key]
        if not group_has_unexecuted:
            current_ids = {str(task["task_id"]) for task in current_group_tasks}
            _BATCH_TASKS = [
                task for task in _BATCH_TASKS
                if str(task["task_id"]) not in current_ids
            ]
            _BATCH_EXECUTED_TASK_IDS.difference_update(current_ids)
            _BATCH_TASKS.extend(fetched_group_tasks)
            mode = "replace_exhausted_group_array"
            changed = changed or bool(current_group_tasks or fetched_group_tasks)
        else:
            existing_ids = {str(task["task_id"]) for task in _BATCH_TASKS}
            for task in fetched_group_tasks:
                if str(task["task_id"]) not in existing_ids:
                    _BATCH_TASKS.append(task)
                    existing_ids.add(str(task["task_id"]))
                    changed = True
            mode = "supplement_group_array"
        log_step(
            "SERVER", "GROUP",
            f"execution_group_task_refilled: group={group.name}, mode={mode}, "
            f"added={len(fetched_group_tasks)}, remaining={len(_BATCH_TASKS)}",
        )
        _GROUP_NEXT_REFILL_AT[group.key] = (
            time.monotonic() + CONFIG.poll_interval_seconds
        )
    return changed


def advance_record_to_booking(
    coordinator: WorkflowCoordinator, record: dict[str, Any],
    runtime: AccountRuntime, inputs: RuntimeInputs,
) -> dict[str, Any]:
    """在同一认证会话内连续推进状态机，避免注册后立即重发登录 OTP 触发限流。"""
    last: dict[str, Any] = {}
    for _ in range(5):
        last = coordinator.run_record(record, runtime, inputs)
        step = str(last.get("step") or "")
        if last.get("status") == "mailbox_exhausted" or last.get("query_slots_only"):
            return last
        if step == "RENAME_UPLOAD_APPOINTMENT_PDF_AND_SET_STATUS_3":
            return last
        if step == "BOOK_APPOINTMENT_BY_PROTOCOL":
            pdf = build_appointment_pdf(
                runtime.protocol, inputs.issuer,
                str(inputs.application_id or last.get("application_id") or ""),
                debug_port=HELAN_CDP_PORT,
            )
            if pdf is None:
                return last
            expected = applicant_count(record)
            inputs.pdf_path = str(pdf)
            inputs.appointment_date = str(last.get("appointment_slot") or "")[:10]
            inputs.booking_confirmed = True
            inputs.protocol_state = {
                "expectedApplicants": expected,
                "completedApplicants": expected,
                "submittedApplicants": expected,
                "appointmentBooked": True,
            }
            continue
        if step == "REGISTER_ACCOUNT_AND_WRITE_BACK_EMAIL":
            record["bookEmail"] = last.get("email")
            inputs.application_id = last.get("application_id") or inputs.application_id
            inputs.protocol_state = None
            continue
        if step in (
            "READ_CURRENT_APPLICATION_PROTOCOL_STATE",
            "FILL_ONLY_MISSING_APPLICANT_FORMS",
            "SUBMIT_ALL_APPLICANTS_THEN_BOOK",
        ):
            expected = applicant_count(record)
            inputs.protocol_state = {
                "expectedApplicants": expected,
                "completedApplicants": expected,
                "submittedApplicants": expected,
                "appointmentBooked": False,
            }
            continue
        return last
    return last


async def execute_batch_task(
    task: dict[str, Any], semaphore: asyncio.Semaphore,
) -> dict[str, Any]:
    """按状态机推进批次中的一条记录；单条失败不影响同组其他任务。"""
    task_id = str(task["task_id"])
    record = task["record"]
    group = str(task.get("group") or "default")
    owner_key = str(
        record.get("bookEmail") or record.get("fillForm") or f"record-{task_id}"
    ).strip()
    remaining = account_cooldown_remaining(owner_key)
    if remaining > 0:
        log_step(task_id, "COOLDOWN", f"账户冷却中，剩余 {remaining:.0f}s")
        return {"status": "cooldown", "task_id": task_id, "group": group, "source": "queue"}
    async with semaphore:
        try:
            inputs = load_runtime_inputs(record)
            runtime = await asyncio.to_thread(get_account_runtime, owner_key)
        except Exception as exc:
            log_step(task_id, "ENV", f"输入或环境准备失败：{exc}")
            discard_failed_environment(owner_key, "env_failed")
            set_account_cooldown(owner_key, cooldown_seconds_for(exc),
                                 f"env_failed/{classify_failure(exc)}")
            return {
                "status": "failed", "task_id": task_id, "group": group,
                "source": "queue", "error": str(exc),
            }
        coordinator = WorkflowCoordinator(runtime.server)
        try:
            result = await asyncio.to_thread(advance_record_to_booking, coordinator, record, runtime, inputs)
            return {
                "status": "ok", "task_id": task_id, "group": group,
                "source": "queue", "result": result,
            }
        except Exception as exc:
            if is_http_403(exc):
                log_step(task_id, "CF", "HTTP 403，刷新该账户 CF 状态后重试一次")
                try:
                    await asyncio.to_thread(refresh_cloudflare_state, owner_key, True)
                    result = await asyncio.to_thread(
                        advance_record_to_booking, coordinator, record, runtime, inputs
                    )
                    return {
                        "status": "ok", "task_id": task_id, "group": group,
                        "source": "queue", "result": result,
                    }
                except Exception as retry_exc:
                    exc = retry_exc
            log_step(task_id, "ERROR", f"{type(exc).__name__}: {exc}")
            discard_failed_environment(owner_key, "task_failed")
            set_account_cooldown(owner_key, cooldown_seconds_for(exc),
                                 f"task_failed/{classify_failure(exc)}")
            return {
                "status": "failed", "task_id": task_id, "group": group,
                "source": "queue", "error": str(exc),
            }


async def run_cycle() -> list[dict[str, Any]]:
    """执行一轮执行组任务批次；预约成功的任务立即从当前任务组删除。"""
    global _BATCH_TASKS, _BATCH_NUMBER
    _BOOKED_TASK_IDS.clear()
    load_booked_tasks()
    if not _BATCH_TASKS:
        fetched_tasks, batch_fetch = await fetch_complete_task_batch()
        if not fetched_tasks:
            log_step("SERVER", "IDLE", "暂无待处理的荷兰记录")
            return []
        _BATCH_NUMBER += 1
        _BATCH_TASKS = list(fetched_tasks)
        _BATCH_EXECUTED_TASK_IDS.clear()
        _GROUP_NEXT_REFILL_AT.clear()
        log_step(
            "SERVER", "BATCH",
            f"task_batch_saved: batch={_BATCH_NUMBER}, count={len(_BATCH_TASKS)}, "
            f"ids={[str(t['task_id']) for t in _BATCH_TASKS]}, fetch={batch_fetch}",
        )
    tasks = list(_BATCH_TASKS)
    results: list[dict[str, Any]] = []
    grouped: dict[str, tuple[WorkerGroupConfig, list[dict[str, Any]]]] = {}
    for task in tasks:
        group = worker_group_for_task(task)
        if not group_active_now(group):
            results.append({
                "task_id": str(task["task_id"]), "status": "inactive",
                "group": group.name, "source": "queue",
            })
            continue
        grouped.setdefault(group.key, (group, []))[1].append(task)
    for group, _group_tasks in grouped.values():
        if group.active_time_ranges:
            log_step(
                "SERVER", "GROUP",
                f"Group={group.name} active ({', '.join(group.active_time_ranges)})",
            )
    semaphore = asyncio.Semaphore(CONFIG.online_account_limit)
    active_tasks = [task for _group, items in grouped.values() for task in items]
    if active_tasks:
        results.extend(await asyncio.gather(*(
            execute_batch_task(task, semaphore) for task in active_tasks
        )))

    # 与 US 一致：预约成功后立刻把任务从当前执行组数组删除，并跨轮去重。
    task_by_id = {str(task["task_id"]): task for task in tasks}
    batch_changed = False
    emptied_groups: list[WorkerGroupConfig] = []
    for result in results:
        task_id = str(result.get("task_id") or "")
        task = task_by_id.get(task_id)
        if task is None:
            continue
        _BATCH_EXECUTED_TASK_IDS.add(task_id)
        if task_id in _BOOKED_TASK_IDS or not booking_succeeded(result):
            continue
        _BOOKED_TASK_IDS.add(task_id)
        _SUCCESSFUL_BOOKING_TASK_IDS.add(task_id)
        mark_booked_task(task_id)  # 立即落盘：服务端状态延迟也不会重复预约
        group = worker_group_for_task(task)
        removed_count = remove_task_from_collection(_BATCH_TASKS, task_id)
        batch_changed = batch_changed or removed_count > 0
        log_step(
            task_id, "BATCH",
            f"booked_task_removed_from_batch: removed={removed_count}, "
            f"group={group.name}, remaining={len(_BATCH_TASKS)}, "
            f"next_action=rebuild_current_task_collection",
        )
        if group not in emptied_groups and not tasks_for_execution_group(_BATCH_TASKS, group):
            emptied_groups.append(group)
            log_step(
                "SERVER", "GROUP",
                f"task_group_removed_after_booking: group={group.name}, key={group.key}, "
                f"next_action=replace_exhausted_group_array",
            )
    if batch_changed:
        if not _BATCH_TASKS:
            log_step(
                "SERVER", "BATCH",
                "task_batch_changed_after_booking: empty batch, "
                "next_action=refetch_after_cycle",
            )
        elif emptied_groups:
            log_step(
                "SERVER", "GROUP",
                "task_group_removed_after_booking: "
                f"group={[group.name for group in emptied_groups]}, "
                "next_action=refetch_after_cycle",
            )
        else:
            log_step(
                "SERVER", "BATCH",
                "task_batch_changed_after_booking: "
                f"remaining={len(_BATCH_TASKS)}, next_action=refetch_after_cycle",
            )
    # 每轮执行完立即重新拉取服务端待办，避免失败/冷却任务让批次长期驻留、看不到新记录。
    # 不清 _SUCCESSFUL_BOOKING_TASK_IDS，防止服务端状态延迟更新时重复预约。
    _BATCH_TASKS = []
    _BOOKED_TASK_IDS.clear()
    _BATCH_EXECUTED_TASK_IDS.clear()
    _GROUP_NEXT_REFILL_AT.clear()
    fetched_tasks, batch_fetch = await fetch_complete_task_batch()
    if fetched_tasks:
        _BATCH_NUMBER += 1
        _BATCH_TASKS = list(fetched_tasks)
        log_step(
            "SERVER", "BATCH",
            f"task_batch_refreshed_after_cycle: batch={_BATCH_NUMBER}, "
            f"count={len(_BATCH_TASKS)}, ids={[str(t['task_id']) for t in _BATCH_TASKS]}, "
            f"fetch={batch_fetch}",
        )
    else:
        log_step("SERVER", "IDLE", "暂无待处理的荷兰记录")
    return results


async def run_scheduler() -> None:
    """常驻调度入口：全订阅池刷新 + 预热环境 + curl_cffi 协议推进。"""
    if not acquire_process_lock():
        log_step("SERVER", "LOCK", "query-dates 正在运行，主流程常驻调度本轮不启动")
        return
    prewarm_task: asyncio.Task | None = None
    if ENVIRONMENT_MODE == "tgebrowser_clash" and CONFIG.prewarm_pool_size > 0:
        prewarm_task = asyncio.create_task(
            prewarm_pool_maintainer(), name="helan-prewarm-environment-pool"
        )
    semaphore = asyncio.Semaphore(CONFIG.online_account_limit)
    log_step(
        "SERVER", "START",
        f"environment={ENVIRONMENT_MODE}, online_limit={CONFIG.online_account_limit}, "
        f"prewarm_pool={CONFIG.prewarm_pool_size}, server={SERVER_BASE}, "
        f"transport={CONFIG.business_transport}, business_timeout={BUSINESS_TIMEOUT_SECONDS:.0f}s, "
        f"active_hours={CONFIG.active_start_hour:02d}:00-{CONFIG.active_end_hour:02d}:00, "
        f"execution_groups={[group.name for group in CONFIG.execution_groups]}, "
        f"batch_fetch_limit={CONFIG.task_batch_fetch_limit}",
    )
    try:
        while True:
            touch_process_lock()
            if not is_within_active_hours():
                log_step(
                    "SERVER", "IDLE",
                    f"活跃时段外 {CONFIG.active_start_hour:02d}:00-{CONFIG.active_end_hour:02d}:00",
                )
                await asyncio.sleep(CONFIG.poll_interval_seconds)
                continue
            if not DIRECT_PROTOCOL or ACCOUNT_PROXY_POOL_ENABLED:
                try:
                    refresh_clash_subscriptions()
                except Exception as exc:
                    log_step("SERVER", "CLASH", f"订阅自动发现失败，沿用上次节点池：{exc}")
            cycle_started = time.monotonic()
            async with semaphore:
                try:
                    await run_cycle()
                except Exception as exc:
                    log_step("SERVER", "ERROR", f"{type(exc).__name__}: {exc}")
            elapsed = time.monotonic() - cycle_started
            await asyncio.sleep(max(0.0, CONFIG.poll_interval_seconds - elapsed))
    finally:
        release_process_lock()
        if prewarm_task is not None:
            prewarm_task.cancel()
            await asyncio.gather(prewarm_task, return_exceptions=True)


def self_test() -> dict[str, Any]:
    """离线自测入口：静默步骤日志，保证 stdout 为纯 JSON。"""
    global LOG_ENABLED
    previous = LOG_ENABLED
    LOG_ENABLED = False
    # 自测隔离：运行时状态与租约锁都指向临时文件，不污染真实运行状态
    saved_state_file = globals()["HELAN_RUNTIME_STATE_FILE"]
    saved_lock_enabled = globals()["PROCESS_LOCK_ENABLED"]
    tmp_state = Path(__file__).resolve().parent / ".helan-runtime-state.selftest.json"
    globals()["HELAN_RUNTIME_STATE_FILE"] = tmp_state
    globals()["PROCESS_LOCK_ENABLED"] = False
    try:
        # 独立代理池：无网络调用，验证每账户租用的 Mihomo 代理会话与释放逻辑
        saved_pool_enabled = globals()["ACCOUNT_PROXY_POOL_ENABLED"]
        saved_select_node = globals()["select_clash_pool_node"]
        saved_refresh_subs = globals()["refresh_clash_subscriptions"]
        saved_pool_root = globals()["TASK_ENVIRONMENT_DIR"]
        pool_tmp = Path(tempfile.gettempdir()) / f".helan-proxy-pool-test-{os.getpid()}"
        fake_sub = ClashSubscription("fixture", "fixture.yaml", "Proxies")

        def fake_ensure_isolated(self, runtime_file, state_file, task_key, ttl, **kwargs):
            import dataclasses
            from clash_vpn import IsolatedClashRuntime, VpnAssignment
            runtime = IsolatedClashRuntime(
                assignment=VpnAssignment(region="日本", node="fixture-node"),
                proxy_url="http://127.0.0.1:7899",
                controller="http://127.0.0.1:7898",
                secret="fixture", pid=os.getpid(), created_at=time.time(),
            )
            Path(runtime_file).write_text(
                json.dumps(dataclasses.asdict(runtime), ensure_ascii=False), encoding="utf-8",
            )
            return runtime

        class _FakePoolManager:
            def __init__(self, *args, **kwargs):
                pass

            ensure_isolated = fake_ensure_isolated

            @staticmethod
            def load_runtime(path):
                return None

            @staticmethod
            def destroy_isolated(runtime, path):
                return None

        globals()["ACCOUNT_PROXY_POOL_ENABLED"] = True
        globals()["TASK_ENVIRONMENT_DIR"] = pool_tmp
        globals()["select_clash_pool_node"] = lambda runtime_file: (fake_sub, "fixture-node")
        globals()["refresh_clash_subscriptions"] = lambda: (fake_sub,)
        saved_env_components = globals()["_environment_components"]
        saved_env_source = sys.path[:]
        if str(CONFIG.environment_source) not in sys.path:
            sys.path.insert(0, str(CONFIG.environment_source))
        globals()["_environment_components"] = lambda: (
            _FakePoolManager, lambda runtime: True, object,
        )
        try:
            pool_env, pool_cf = refresh_cloudflare_state("pool@example.com")
            assert pool_env.proxy == "http://127.0.0.1:7899"
            assert pool_cf.proxy == "http://127.0.0.1:7899"
            assert pool_env.clash_runtime_file is not None
            assert pool_env.clash_runtime_file.is_file()
            _destroy_account_proxy(pool_env)
            assert not pool_env.environment_dir.exists()
            _ACCOUNT_ENVIRONMENTS.pop("pool@example.com", None)
        finally:
            globals()["_environment_components"] = saved_env_components
            sys.path[:] = saved_env_source
            globals()["ACCOUNT_PROXY_POOL_ENABLED"] = saved_pool_enabled
            globals()["select_clash_pool_node"] = saved_select_node
            globals()["refresh_clash_subscriptions"] = saved_refresh_subs
            globals()["TASK_ENVIRONMENT_DIR"] = saved_pool_root
            shutil.rmtree(pool_tmp, ignore_errors=True)

        return _self_test_body()
    finally:
        LOG_ENABLED = previous
        globals()["HELAN_RUNTIME_STATE_FILE"] = saved_state_file
        globals()["PROCESS_LOCK_ENABLED"] = saved_lock_enabled
        tmp_state.unlink(missing_ok=True)
        tmp_state.with_suffix(tmp_state.suffix + ".tmp").unlink(missing_ok=True)
        release_process_lock()


def _self_test_body() -> dict[str, Any]:
    mock = _MockSession()
    server = ServerBridge(session=mock)
    record = server.fetch_pending()
    assert record and record["id"] == 7
    assert mock.posts[0]["url"].endswith("/auto/auto/get")
    assert mock.posts[0]["data"] == {"bookStatue": PENDING_BOOK_STATUSES[0], "country": "\u8377\u5170"}
    coordinator = WorkflowCoordinator(server)
    assert coordinator.next_step(record) == "REGISTER_ACCOUNT_AND_WRITE_BACK_EMAIL"
    mapped = record_to_applicant_form(
        {**record, "applicationSurname1": "Lin", "applicationName1": "An", "sex1": "\u5973\u6027",
         "birthday1": "1990-01-02", "phone1": "+8613800000000", "fra1": "REF-1"},
        1, origin_departure_date="2027-03-12", schengen_arrival_date="2027-03-12",
        schengen_departure_date="2027-04-17",
    )
    assert mapped["f_pers_sex"] == "F" and mapped["f_pass_num"] == "P1"
    assert applicant_id_from_rsc(
        '10:[["children",{"s":{"n":"applicantId","t":"d","k":"917629","s":[]}}]]'
    ) == "917629"
    assert extract_tlscontact_otp(
        "TLScontact - One Time Password",
        "<html><body>Your one time password is <strong>654321</strong>.</body></html>",
    ) == "654321"
    mail_account = server.fetch_mail_account()
    mailbox = MailboxConfig.from_account_record(mail_account)
    assert mailbox.imap_host == "mail.easy-good.com" and mailbox.recipient == "fixture@easy-good.com"

    # --- easy-good.com 登录分支：只换登录方法，取码逻辑与其他邮箱共用一套 ---
    import types as _types
    imap_calls: list[tuple[Any, ...]] = []
    imap_logins: list[tuple[str, str]] = []
    fake_raw = (
        b"From: no-reply@tlscontact.com\r\n"
        b"To: fixture@easy-good.com\r\n"
        b"Subject: TLScontact - One Time Password\r\n"
        b"Date: Fri, 26 Dec 2026 12:00:00 +0000\r\n"
        b"\r\nYour one time password is 654321.\r\n"
    )

    class _FakeImap:
        def __init__(self, host, port):
            imap_calls.append(("connect", host, port))

        def login(self, user, password):
            imap_logins.append((user, password))

        def _simple_command(self, *args, **kwargs):
            imap_calls.append(("simple_command",) + args)

        def select(self, folder, readonly=False):
            imap_calls.append(("select", folder, readonly))
            return ("OK", [b"1"])

        def search(self, charset, *criteria):
            return ("OK", [b"1"])

        def fetch(self, message_id, parts):
            return ("OK", [(b"1 (BODY.PEEK[] {...})", fake_raw)])

        def logout(self):
            imap_calls.append(("logout",))

    saved_imap_ssl = imaplib.IMAP4_SSL
    saved_mode = globals()["EASY_GOOD_LOGIN_MODE"]
    saved_eg_module = globals()["_EASY_GOOD_MAIL_MODULE"]
    fake_module = _types.SimpleNamespace(
        IMAP_HOST="mail.easy-good.com", IMAP_PORT=993,
        ADMIN_ADDR="postmaster@easy-good.com", ADMIN_PASS="fixture-admin-pass",
    )
    imaplib.IMAP4_SSL = _FakeImap
    globals()["_EASY_GOOD_MAIL_MODULE"] = fake_module
    try:
        eg_reader = ImapOtpReader(mailbox)
        assert eg_reader._uses_easy_good_login(), "easy-good.com 域名应命中专用登录分支"
        eg_reader._connect()
        assert imap_calls[0] == ("connect", "mail.easy-good.com", 993)
        assert imap_logins[-1] == ("postmaster@easy-good.com", "fixture-admin-pass"), \
            "默认 catchall 应复用 easy_good_mail 的管理员登录"
        assert not any(c[0] == "simple_command" for c in imap_calls), \
            "easy-good 分支按 easy_good_mail 登录方法，不发 IMAP ID"
        # 取码仍是通用 _read_once：readonly 选择、To 头按 recipient 过滤、同一套提取规则
        imap_calls.clear()
        otp = eg_reader._read_once(None)
        assert otp is not None and otp.code == "654321"
        assert ("select", "INBOX", True) in imap_calls
        assert eg_reader.config.recipient == "fixture@easy-good.com"
        # account 模式：与该地址自己的密码登录（fetch_unread 的等价行为）
        globals()["EASY_GOOD_LOGIN_MODE"] = "account"
        eg_reader._connect()
        assert imap_logins[-1] == ("fixture@easy-good.com", mailbox.password)
        globals()["EASY_GOOD_LOGIN_MODE"] = saved_mode
        # 其他域名完全走原登录方法，不受新分支影响
        other = MailboxConfig(
            recipient="user@163.com", password="pw",
            imap_host="imap.163.com", login_user="user@163.com",
        )
        other_reader = ImapOtpReader(other)
        assert not other_reader._uses_easy_good_login()
        imap_calls.clear()
        imap_logins.clear()
        other_reader._connect()
        assert imap_calls[0] == ("connect", "imap.163.com", 993)
        assert imap_logins[-1] == ("user@163.com", "pw")
        assert any(c[0] == "simple_command" for c in imap_calls), "其他邮箱仍发 IMAP ID"
        # 真实模块接线检查（只读本地文件，不联网）
        eg_path = Path(EASY_GOOD_MAIL_DIR) / "easy_good_mail.py"
        if eg_path.is_file():
            globals()["_EASY_GOOD_MAIL_MODULE"] = None
            real = easy_good_mail_module()
            assert real.IMAP_HOST == "mail.easy-good.com" and real.IMAP_PORT == 993
            assert str(real.ADMIN_ADDR).endswith("@" + EASY_GOOD_DOMAIN)
    finally:
        imaplib.IMAP4_SSL = saved_imap_ssl
        globals()["EASY_GOOD_LOGIN_MODE"] = saved_mode
        globals()["_EASY_GOOD_MAIL_MODULE"] = saved_eg_module

    protocol = TLScontactProtocol(session=mock)
    otp_reader = _FixtureOtpReader()
    registration = coordinator.register_and_write_back(
        record, protocol, issuer="cnSZX2nl", email="fixture@example.invalid",
        send_router_state='["",{"children":["registration",{},null,null,0]},null,null,16]',
        verify_router_state='["",{"children":["registration",{},null,null,0]},null,null,16]',
        otp_reader=otp_reader,
    )
    assert registration["verify"].cookies["_auth_session"] == "fixture-session"
    assert registration["mail"].subject == "TLScontact - One Time Password"
    mock.cookies.clear()
    login = coordinator.login_with_mail_otp(
        protocol,
        email="fixture@example.invalid",
        send_router_state='["",{"children":["login",{},null,null,0]},null,null,16]',
        verify_router_state='["",{"children":["login",{},null,null,0]},null,null,16]',
        otp_reader=otp_reader,
    )
    assert login["verify"].cookies["_auth_session"] == "fixture-session"
    assert otp_reader.calls == 2

    # 邮箱池预检：失败自动换下一个，最多 5 个；全失败则放弃本轮等待下一轮
    mailbox_seq = iter(range(1, 30))
    probe_server = ServerBridge(session=_MockSession())
    probe_server.fetch_mail_account = lambda *a, **kw: {
        "account": f"probe{next(mailbox_seq)}@example.invalid",
        "password": "fixture-pass",
        "imapHost": "mail.easy-good.com",
    }

    class _FlakyMailboxCoordinator(WorkflowCoordinator):
        def __init__(self, *a, **kw):
            super().__init__(*a, **kw)
            self.mail_attempts = 0

        def register_and_write_back(self, rec, proto, *, email, **kw):
            self.mail_attempts += 1
            if self.mail_attempts < 3:
                raise WorkflowError("FAILED_TO_LOGIN")
            proto.cookies["_auth_session"] = "fixture-session"
            return {"email": email}

    flaky = _FlakyMailboxCoordinator(probe_server)
    verified = flaky.acquire_verified_mailbox(
        {"id": "7"}, _MockSession(), issuer="cnSZX2nl",
        send_router_state="s", verify_router_state="v",
        max_attempts=MAILBOX_MAX_ATTEMPTS,
    )
    assert verified["mail_account"]["attempt"] == 3
    assert verified["mail_account"]["account"] == "probe3@example.invalid"

    class _AllBadMailboxCoordinator(WorkflowCoordinator):
        def register_and_write_back(self, *a, **kw):
            raise WorkflowError("FAILED_TO_LOGIN")

    exhausted = _AllBadMailboxCoordinator(probe_server).acquire_verified_mailbox(
        {"id": "7"}, _MockSession(), issuer="cnSZX2nl",
        send_router_state="s", verify_router_state="v",
        max_attempts=MAILBOX_MAX_ATTEMPTS,
    )
    assert exhausted["status"] == "mailbox_exhausted"
    assert exhausted["attempts"] == MAILBOX_MAX_ATTEMPTS

    result = protocol.call_action(
        "https://app.visas-nl.tlscontact.com/login", "bookAppointment",
        [("_1_appointment-slot", "2027-01-11_11:00_")],
        ["APP", "cnSZX2nl", "APPOINTMENT", idle_action_state(), "$K1"],
        '["",{"children":["login",{},null,null,0]},null,null,16]',
    )
    assert result.http_status == 200 and result.payload["status"] == "OK"
    assert mock.posts[-1]["headers"]["Next-Action"] == "a" * 40

    with tempfile.TemporaryDirectory() as folder:
        pdf = Path(folder) / "saved.pdf"
        pdf.write_bytes(b"%PDF-1.4 fixture")
        record.update({"bookEmail": "fixture@example.invalid", "applicationSurname1": "Lin", "applicationName1": "An", "password1": "P1"})
        path, url = coordinator.finalize_booking(
            record, pdf, "2027-01-11", booking_confirmed=True
        )
        assert path.name == "Lin_An_2027-01-11.pdf"
        assert url.endswith("confirmation.pdf")
        status_update = mock.posts[-1]["data"]
        assert status_update["bookStatue"] == "3" and status_update["bookStatueOpear"] == "3"
        assert status_update["officeTime"] == "2027-01-11" and status_update["download"] == url
        coordinator.mark_operation_status(record, "4", "7")
        assert mock.posts[-1]["url"].endswith("/auto/auto/edit")
        assert mock.posts[-1]["data"]["bookStatueOpear"] == "4"
        assert "bookStatue" not in mock.posts[-1]["data"]
        coordinator.mark_operation_status(record, "11", "7")
        assert mock.posts[-1]["data"]["bookStatueOpear"] == "11"
        assert "bookStatue" not in mock.posts[-1]["data"]

    # curl_cffi 会话、浏览器身份镜像与 CF Cookie 合并（零网络调用）
    headers = {
        "User-Agent": USER_AGENT,
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        "Sec-CH-UA": '"Chromium";v="145"',
        "Sec-Fetch-Dest": "document",
    }
    cf_state = CloudflareState(
        clearance="cf-value",
        cf_bm="bm-value",
        user_agent=USER_AGENT,
        browser_cookies=[
            {"name": "cf_clearance", "value": "cf-value", "domain": f".{TLS_DOMAIN}"},
            {"name": "__cf_bm", "value": "bm-value", "domain": f".{TLS_DOMAIN}"},
        ],
        created_at=time.monotonic(),
        proxy="",
        debug_port=9333,
        headers=headers,
    )
    impersonate = impersonate_from_user_agent(USER_AGENT)
    assert impersonate in SUPPORTED_IMPERSONATIONS
    curl_session = curl_requests.Session(impersonate=impersonate)
    try:
        curl_session.headers.clear()
        curl_session.headers.update(headers)
        assert curl_session.headers["User-Agent"] == USER_AGENT
        assert curl_session.headers["Sec-CH-UA"] == headers["Sec-CH-UA"]
    finally:
        curl_session.close()
    merge_session = _MockSession()
    merge_session.cookies["_auth_session"] = "keep-login"
    merge_session.cookies["cf_clearance"] = "old-cf"
    merge_transport = TLScontactProtocol(session=merge_session)
    merge_transport.merge_cf_state(cf_state)
    merged_cookies = _cookie_dict(merge_session.cookies)
    assert merged_cookies["_auth_session"] == "keep-login"
    assert merged_cookies["cf_clearance"] == "cf-value"
    assert merge_transport.browser_headers["Sec-Fetch-Dest"] == "document"

    # 执行组任务批次：多记录取批 → 路由 → 成功后从组数组删除 → 跨轮去重（零网络调用）
    group_records = [
        {"id": 71, "bookEmail": "g71@example.com", "center": "荷兰"},
        {"id": 72, "bookEmail": "g72@example.com", "center": "荷兰"},
    ]
    completed = {"nl_71"}
    original_fetch_records = ServerBridge.fetch_pending_records
    original_execute_batch = globals()["execute_batch_task"]
    original_group_active = globals()["group_active_now"]
    original_log_step = globals()["log_step"]

    async def fake_execute_batch(task, semaphore):
        task_id = str(task["task_id"])
        step = (
            "RENAME_UPLOAD_APPOINTMENT_PDF_AND_SET_STATUS_3"
            if task_id in completed else "READ_CURRENT_APPLICATION_PROTOCOL_STATE"
        )
        return {
            "status": "ok", "task_id": task_id,
            "group": str(task.get("group") or ""), "source": "queue",
            "result": {"step": step},
        }

    ServerBridge.fetch_pending_records = lambda self: list(group_records)
    globals()["execute_batch_task"] = fake_execute_batch
    globals()["group_active_now"] = lambda group: True
    globals()["log_step"] = lambda *args, **kwargs: None  # 保持 self-test stdout 为纯 JSON
    reset_task_batch()
    _SUCCESSFUL_BOOKING_TASK_IDS.clear()
    try:
        asyncio.run(run_cycle())
        assert [item["task_id"] for item in _BATCH_TASKS] == ["nl_72"]
        assert "nl_71" in _SUCCESSFUL_BOOKING_TASK_IDS
        asyncio.run(run_cycle())
        assert [item["task_id"] for item in _BATCH_TASKS] == ["nl_72"]
        completed.add("nl_72")
        asyncio.run(run_cycle())
        assert _BATCH_TASKS == []
    finally:
        ServerBridge.fetch_pending_records = original_fetch_records
        globals()["execute_batch_task"] = original_execute_batch
        globals()["group_active_now"] = original_group_active
        globals()["log_step"] = original_log_step
        _SUCCESSFUL_BOOKING_TASK_IDS.clear()
        reset_task_batch()
    saved_cdp_port = globals()["HELAN_CDP_PORT"]
    globals()["HELAN_CDP_PORT"] = 0
    try:
        assert refresh_expired_captcha_params({}, Path(HELAN_BROWSER_PARAMS_FILE)) is False
        assert build_appointment_pdf(protocol, "cnSZX2nl", "7", debug_port=0) is None
        history = ('1:{"applicants":[{"id":"1","validationErrors":'
                   '[{"key":"f_pass_num","value":"duplicate"}]}],'
                   '"currentApplicant":{"id":"2","validationErrors":[]}}')
        assert submission_validation_errors(history) == []
        current = ('1:{"currentApplicant":{"id":"2","validationErrors":'
                   '[{"key":"f_cai","value":"used"}]}}')
        assert submission_validation_errors(current) == [{"key": "f_cai", "value": "used"}]
        window_record = {
            "bookDatetimeStart": "2027-01-25 03:00:00",
            "bookDatetimeEnd": "2027-01-29 19:00:00",
        }
        window = booking_window(window_record)
        assert window == ("2027-01-25", "2027-01-29", "03:00", "19:00")
        window_slots = [
            {"day": "2027-01-24", "time": "10:00"},
            {"day": "2027-01-25", "time": "02:30"},
            {"day": "2027-01-25", "time": "14:00", "prime_time": False},
            {"day": "2027-01-26", "time": "20:00"},
            {"day": "2027-01-30", "time": "09:00"},
        ]
        assert [item["time"] for item in filter_slots_by_booking_window(window_slots, window)] == ["14:00"]
        assert filter_slots_by_booking_window(window_slots, booking_window({})) == window_slots
        assert slot_in_booking_window({"day": "2027-01-29", "time": "19:00"}, window) is True
        assert filter_slots_by_booking_window(window_slots[:2], window) == []
        saved_builder = globals()["build_appointment_pdf"]
        fixture_pdf = Path(HELAN_BROWSER_PARAMS_FILE).parent / "_close_loop_fixture.pdf"
        fixture_pdf.write_bytes(b"%PDF-1.4 close-loop fixture")
        globals()["build_appointment_pdf"] = lambda *a, **k: fixture_pdf

        class _LoopCoordinator:
            def run_record(self, rec, rt, inp):
                step = WorkflowCoordinator.next_step(rec, inp.protocol_state)
                return {"step": step, "appointment_slot": "2027-01-11_09:00_"}

        _loop_protocol = protocol

        class _LoopRuntime:
            protocol = _loop_protocol

        try:
            loop_inputs = RuntimeInputs(issuer="cnSZX2nl", application_id="7")
            loop_result = advance_record_to_booking(
                _LoopCoordinator(), record, _LoopRuntime(), loop_inputs
            )
            assert loop_result["step"] == "RENAME_UPLOAD_APPOINTMENT_PDF_AND_SET_STATUS_3"
            assert loop_inputs.appointment_date == "2027-01-11"
            assert loop_inputs.booking_confirmed is True
        finally:
            globals()["build_appointment_pdf"] = saved_builder
            fixture_pdf.unlink(missing_ok=True)
    finally:
        globals()["HELAN_CDP_PORT"] = saved_cdp_port

    global APPLICANT_ID_CACHE_FILE
    saved_cache_file = APPLICANT_ID_CACHE_FILE
    APPLICANT_ID_CACHE_FILE = str(
        Path(tempfile.gettempdir()) / f".helan-test-applicant-ids-{os.getpid()}.json"
    )
    try:
        assert is_unique_field_conflict(
            {"error": {"f_pers_mobile_phone": "THIS_PHONE_IS_ALREADY_USED_IN_ANOTHER_APPLICATION_FORM"}}
        )
        assert not is_broken_draft_error(
            200, {"error": "THIS_PHONE_IS_ALREADY_USED_IN_ANOTHER_APPLICATION_FORM"}
        )
        assert is_broken_draft_error(200, {"error": "APPLICANT_NOT_FOUND"})
        assert not is_broken_draft_error(403, {"error": "forbidden"})

        json_session = _MockSession()
        json_proto = TLScontactProtocol(session=json_session)
        assert json_proto.delete_application("850476", APPLICATIONS_ROUTER_STATE).http_status == 200
        del_post = json_session.posts[-1]
        assert del_post["url"].endswith("/applications")
        assert del_post["data"] == '["850476"]'
        assert del_post["headers"]["Next-Action"] == APPLICATIONS_DELETE_ACTION_ID
        assert del_post["headers"]["Content-Type"] == "text/plain;charset=UTF-8"
        assert json_proto.create_application(
            "cnSZX2nl", APPLICATIONS_CREATE_ROUTER_STATE
        ).http_status == 200
        assert json_session.posts[-1]["data"] == '["Travel group","cnSZX2nl"]'

        def _make_runtime(sess: _FormFlowSession) -> AccountRuntime:
            proto = _NamedActionProtocol(session=sess)
            sess.cookies["_auth_session"] = "fixture-session"
            return AccountRuntime("77", proto, ServerBridge(session=sess), None, 0.0)

        def _make_inputs(app_id: str = "850476") -> RuntimeInputs:
            return RuntimeInputs(
                issuer="cnSZX2nl", application_id=app_id,
                applicant_router_state=_router_state_for(
                    "applicants-information", issuer="cnSZX2nl", application_id=app_id
                ),
                origin_departure_date="2027-03-12",
                schengen_arrival_date="2027-03-12",
                schengen_departure_date="2027-04-17",
            )

        form_record = {
            "id": "77", "bookEmail": "fixture@example.invalid",
            "password1": "P1", "applicationSurname1": "Lin", "applicationName1": "An",
            "sex1": "女性", "birthday1": "1990-01-02",
            "phone1": "+8613800000000", "fra1": "REF-1",
        }
        reuse_session = _FormFlowSession()
        reuse_runtime = _make_runtime(reuse_session)
        reuse_inputs = _make_inputs()
        reuse_result = WorkflowCoordinator(reuse_runtime.server).run_record(
            form_record, reuse_runtime, reuse_inputs
        )
        assert reuse_result["application_id"] == "850476" and reuse_inputs.applicant_id == "917962"
        assert reuse_session.create_draft_calls == 0 and reuse_session.delete_calls == 0
        assert load_applicant_id_cache()["850476"] == "917962"

        conflict_session = _FormFlowSession(unique_conflict=True)
        conflict_runtime = _make_runtime(conflict_session)
        try:
            WorkflowCoordinator(conflict_runtime.server).run_record(
                form_record, conflict_runtime, _make_inputs()
            )
            raise AssertionError("expected unique-field conflict")
        except WorkflowError as exc:
            assert "唯一性冲突" in str(exc)
        assert conflict_session.delete_calls == 0 and conflict_session.create_app_calls == 0

        broken_session = _FormFlowSession(broken_first_submit=True)
        broken_runtime = _make_runtime(broken_session)
        broken_inputs = _make_inputs()
        broken_result = WorkflowCoordinator(broken_runtime.server).run_record(
            form_record, broken_runtime, broken_inputs
        )
        assert broken_session.delete_calls == 1 and broken_session.create_app_calls == 1
        assert broken_result["application_id"] == "850999" and broken_inputs.application_id == "850999"
        assert broken_session.create_draft_calls == 1
        assert "850476" not in load_applicant_id_cache()

        # 已提交进入查日期阶段、但预约窗口内没有可约时段时，仍须回写 bookStatueOpear=11
        window_miss_session = _MockSession()
        window_miss_session.cookies["_auth_session"] = "fixture-session"

        class _WindowMissProtocol:
            session = window_miss_session

            def query_available_slots(self, issuer, application_id):
                return [{"slot": "2027-01-24_10:00_", "day": "2027-01-24", "time": "10:00"}]

        miss_runtime = AccountRuntime(
            "88", _WindowMissProtocol(), ServerBridge(session=window_miss_session), None, 0.0
        )
        miss_inputs = RuntimeInputs(
            issuer="cnSZX2nl", application_id="850476",
            protocol_state={
                "expectedApplicants": 1, "completedApplicants": 1,
                "submittedApplicants": 1, "appointmentBooked": False,
            },
        )
        miss_record = {
            "id": "88", "bookEmail": "fixture@example.invalid", "password1": "P1",
            "bookDatetimeStart": "2027-01-25 03:00:00",
            "bookDatetimeEnd": "2027-01-29 19:00:00",
        }
        try:
            WorkflowCoordinator(miss_runtime.server).run_record(
                miss_record, miss_runtime, miss_inputs
            )
            raise AssertionError("expected booking window miss")
        except WorkflowError as exc:
            assert "没有可约时段" in str(exc)
        assert window_miss_session.posts[-1]["url"].endswith("/auto/auto/edit")
        assert window_miss_session.posts[-1]["data"]["bookStatueOpear"] == "11"
        assert "bookStatue" not in window_miss_session.posts[-1]["data"]
    finally:
        Path(APPLICANT_ID_CACHE_FILE).unlink(missing_ok=True)
        APPLICANT_ID_CACHE_FILE = saved_cache_file

    # --- 失败分级冷却 / 成功去重落盘 / 双进程租约锁（离线，零网络调用）---
    assert classify_failure("getaddrinfo failed") == "network"
    assert classify_failure("429 Too Many Requests") == "rate_limit"
    assert classify_failure("otp_login_failed") == "login"
    assert classify_failure("护照号已被占用") == "business"
    assert cooldown_seconds_for("getaddrinfo failed") == COOLDOWN_SECONDS["network"]
    set_account_cooldown("selftest@example.com", cooldown_seconds_for("getaddrinfo failed"),
                         "task_failed/network")
    assert account_cooldown_remaining("selftest@example.com") > 0
    assert "selftest@example.com" in _read_runtime_state()["cooldowns"], "冷却必须落盘"
    _ACCOUNT_COOLDOWNS.clear()  # 模拟进程重启：内存冷却清零
    assert account_cooldown_remaining("selftest@example.com") > 0
    mark_booked_task("nl_selftest_booked")
    _SUCCESSFUL_BOOKING_TASK_IDS.discard("nl_selftest_booked")
    load_booked_tasks()
    assert "nl_selftest_booked" in _SUCCESSFUL_BOOKING_TASK_IDS, "成功去重必须跨重启生效"
    _SUCCESSFUL_BOOKING_TASK_IDS.discard("nl_selftest_booked")
    saved_lock_file = globals()["PROCESS_LOCK_FILE"]
    saved_lock_flag = globals()["PROCESS_LOCK_ENABLED"]
    tmp_lock = Path(__file__).resolve().parent / ".helan-process.selftest.lock"
    globals()["PROCESS_LOCK_FILE"] = tmp_lock
    globals()["PROCESS_LOCK_ENABLED"] = True
    try:
        assert acquire_process_lock("selftest") is True and tmp_lock.is_file()
        tmp_lock.write_text(json.dumps({"pid": 999999, "owner": "query-dates",
                                        "at": time.time()}), encoding="utf-8")
        _PROCESS_LOCK_OWNED["owner"] = ""
        assert acquire_process_lock("selftest") is False, "对方持锁时不能启动主流程"
        tmp_lock.write_text(json.dumps({"pid": 999999, "owner": "query-dates",
                                        "at": time.time() - PROCESS_LOCK_TTL - 1}), encoding="utf-8")
        assert acquire_process_lock("selftest") is True, "僵死租约可接管"
        release_process_lock()
        assert not tmp_lock.exists()
    finally:
        globals()["PROCESS_LOCK_FILE"] = saved_lock_file
        globals()["PROCESS_LOCK_ENABLED"] = saved_lock_flag
        tmp_lock.unlink(missing_ok=True)
        release_process_lock()
    return {
        "ok": True,
        "mock_server_fetch": f"POST /auto/auto/get bookStatue={'/'.join(PENDING_BOOK_STATUSES)} country=荷兰",
        "protocol_action_discovery": "passed with fixture action id",
        "mailbox_account_protocol": "POST /account/account/getOne county=荷兰 account=<optional>",
        "otp_mail_protocol": "IMAP TLScontact - One Time Password -> six-digit code",
        "registration_and_login_otp": "send -> IMAP poll -> verify -> _auth_session",
        "state_branch": "missing bookEmail -> REGISTER_ACCOUNT_AND_WRITE_BACK_EMAIL",
        "mailbox_precheck": f"verify OTP login before use; retry up to {MAILBOX_MAX_ATTEMPTS} mailboxes, then wait next cycle",
        "pdf_name_and_upload": "Lin_An_2027-01-11.pdf -> fixture upload URL",
        "transport": "curl_cffi",
        "cf_merge_preserves_auth_session": True,
        "execution_group_batch": "multi-record batch routed, booked tasks removed, refetch deduplicated",
        "captcha_param_refresh": "CDP-assisted LOGIN/book token refresh only when expired",
        "appointment_pdf_close_loop": "confirmed summary -> CDP print -> upload -> status 3",
        "applicant_validation_scope": "currentApplicant only, ignore historical draft errors",
        "booking_window": "date range + daily time range, strict no-fallback when empty",
        "draft_reuse_and_rebuild": "reuse applicant_id; delete+create only on broken draft, never on unique-field conflict",
        "live_tlscontact_calls": 0,
    }


def collect_browser_params(debug_port: int, action: str = "LOGIN") -> dict[str, Any]:
    """浏览器辅助：只采集 captchaToken、身份头、Cookie 名与站点配置，不驱动业务请求。"""
    if debug_port <= 0:
        raise WorkflowError("需要 --cdp-port 或 HELAN_CDP_PORT 指定辅助浏览器调试端口")
    target = _cdp_target(debug_port)
    token = cdp_captcha_token(debug_port, action)
    _clearance, _cf_bm, user_agent, cookies, headers = chrome_bootstrap(debug_port)
    ws = websocket.create_connection(
        target["webSocketDebuggerUrl"], timeout=10, suppress_origin=True
    )
    try:
        expression = (
            "(function(){var m=document.documentElement.outerHTML.match("
            + json.dumps(r"siteKey[^A-Za-z0-9_-]{0,12}([A-Za-z0-9_-]{20,})")
            + ");return {url:location.href,siteKey:m?m[1]:''};})()"
        )
        result = _cdp_call(ws, 1, "Runtime.evaluate", {
            "expression": expression, "returnByValue": True,
        })
        site = result.get("result", {}).get("value") or {}
    finally:
        ws.close()
    return {
        "captcha_token": token,
        "site_key": str(site.get("siteKey") or ""),
        "page_url": str(site.get("url") or ""),
        "user_agent": user_agent,
        "headers": headers,
        "cookie_names": sorted({
            str(item.get("name") or "") for item in cookies if item.get("name")
        }),
        "captured_at": datetime.now(timezone.utc).isoformat(),
    }


def live_protocol_probe(debug_port: int = 0, proxy: str = "") -> dict[str, Any]:
    """真实站点非破坏性协议自检：不写业务库、不提交预约、不发送真实 OTP。"""
    server = ServerBridge()
    records = server.fetch_pending_records()
    protocol = TLScontactProtocol(debug_port=debug_port, proxy=proxy)
    login = protocol.send_login_otp(
        "probe-invalid@example.invalid", _router_state_for("login"), captcha_token=""
    )
    account = server.fetch_mail_account()
    mailbox = MailboxConfig.from_account_record(account)
    imap_ok = False
    try:
        connection = ImapOtpReader(mailbox, timeout=5, interval=2)._connect()
        connection.logout()
        imap_ok = True
    except Exception as exc:
        log_step("PROBE", "IMAP", f"连接失败：{type(exc).__name__}: {exc}")
    return {
        "ok": (
            login.http_status == 200
            and login.payload.get("error") == "USER_ACCOUNT_NOT_FOUND"
            and bool(account.get("account"))
        ),
        "pending_records": len(records),
        "login_action": {"http_status": login.http_status, "payload": login.payload},
        "action_id_discovered": bool(protocol.action_ids),
        "mail_account_pool": {"ok": bool(account.get("account")), "imap_host": mailbox.imap_host},
        "imap_connect": imap_ok,
        "browser_captcha_available": bool(cdp_captcha_token(debug_port, "LOGIN")) if debug_port > 0 else False,
        "writes_performed": 0,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "command", nargs="?", default="run",
        choices=("self-test", "fetch", "otp", "cycle", "run", "params", "probe"),
    )
    parser.add_argument("--email", help="OTP recipient; for otp command this is required")
    parser.add_argument("--mail-password", help="Mailbox password; omitted means read it from account pool")
    parser.add_argument("--imap-host", help="Override IMAP host, e.g. mail.easy-good.com")
    parser.add_argument("--imap-port", type=int, default=993, help="IMAP port (default: 993)")
    parser.add_argument("--login-user", help="Catch-all/admin IMAP login; default is recipient")
    parser.add_argument("--timeout", type=int, default=180, help="Maximum OTP wait seconds")
    parser.add_argument("--interval", type=float, default=3, help="IMAP poll interval seconds")
    parser.add_argument("--no-ssl", action="store_true", help="Use plain IMAP instead of IMAP4_SSL")
    parser.add_argument("--cdp-port", type=int, default=HELAN_CDP_PORT, help="辅助浏览器 CDP 端口")
    parser.add_argument("--proxy", default=HELAN_PROXY, help="TLScontact 协议代理（留空直连）")
    parser.add_argument("--captcha-action", default="LOGIN", help="reCAPTCHA action 名称")
    args = parser.parse_args()
    if args.command == "self-test":
        print(json.dumps(self_test(), ensure_ascii=False, indent=2))
        return
    if args.command == "params":
        params = collect_browser_params(args.cdp_port, args.captcha_action)
        Path(HELAN_BROWSER_PARAMS_FILE).write_text(
            json.dumps(params, ensure_ascii=False, indent=2), encoding="utf-8"
        )
        print(json.dumps({
            "ok": bool(params["captcha_token"]),
            "captcha_token_len": len(params["captcha_token"]),
            "site_key": params["site_key"],
            "page_url": params["page_url"],
            "cookie_names": params["cookie_names"],
            "saved_to": HELAN_BROWSER_PARAMS_FILE,
        }, ensure_ascii=False, indent=2))
        return
    if args.command == "probe":
        print(json.dumps(live_protocol_probe(args.cdp_port, args.proxy), ensure_ascii=False, indent=2))
        return
    server = ServerBridge()
    if args.command == "fetch":
        print(json.dumps(server.fetch_pending(), ensure_ascii=False, indent=2))
        return
    if args.command == "cycle":
        if not acquire_process_lock():
            print(json.dumps({"ok": False, "skipped": "process_lock_busy"}, ensure_ascii=False))
            return
        try:
            print(json.dumps(asyncio.run(run_cycle()), ensure_ascii=False, indent=2))
        finally:
            release_process_lock()
        return
    if args.command == "run":
        asyncio.run(run_scheduler())
        return
    if not args.email:
        parser.error("otp requires --email")
    if args.mail_password:
        account = {"account": args.email, "password": args.mail_password}
    else:
        account = server.fetch_mail_account(args.email)
    account["imapPort"] = args.imap_port
    account["imapSsl"] = not args.no_ssl
    config = MailboxConfig.from_account_record(
        account, recipient=args.email, imap_host=args.imap_host, login_user=args.login_user
    )
    message = ImapOtpReader(config, timeout=args.timeout, interval=args.interval).wait_for_code()
    print(json.dumps({
        "code": message.code,
        "subject": message.subject,
        "sender": message.sender,
        "folder": message.folder,
        "sent_at": message.sent_at,
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
