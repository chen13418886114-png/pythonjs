#!/usr/bin/env python3
"""TLScontact 法国预约任务。

整体流程：
1. 每 30 秒从业务服务器读取待处理的法国记录；
2. 为每个 TLS 账户创建独立的代理、Chrome 用户目录和 CDP 调试端口；
3. Chrome 只负责取得 Cloudflare 状态及临时风控 token，主要业务请求由 HTTP 完成；
4. 登录后查询可预约时段，匹配服务器记录中的日期和时间范围；
5. 预约成功后先回填业务状态，再创建付款订单、二维码并上传服务器；
6. 登录状态缓存 20 分钟，Cloudflare 状态缓存 8 分钟，HTTP 403 时仅重建当前账户环境。
"""

import asyncio
import base64
import hashlib
import json
import os
import random
import re
import secrets
import socket
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any
from urllib.parse import urljoin, urlparse

import qrcode
import requests as server_requests
import websocket
import yaml
from bs4 import BeautifulSoup
from curl_cffi import CurlMime, requests
from tls_scheduler_config import CONFIG, WorkerGroupConfig

APP = "https://visas-fr.tlscontact.com"
PAY = "https://payment.visas-fr.tlscontact.com"
RECAPTCHA = "https://recaptcha.net/recaptcha"
SITE_KEY = "6LcTpXcfAAAAAM3VojNhyV-F1z92ADJIvcSZ39Y9"
BOOK_ACTION = "607872fb03e83d979a739d43bd0ef473a0ff8eab16"
ADD_SERVICE_ACTION = "40b91a1ede03053f14f29ead5c5022d96d0b9b6fc5"
PAYMENT_ACTION = "7c95878904e6b25b6c9a36e2b6a8d8c0a5b5bebdee"
USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36"

# 与 US 一致：业务请求头全量镜像浏览器主文档身份头，只排除逐请求/逐连接头。
# 浏览器实际支持的 impersonate 版本从 curl_cffi 读取，UA 与之保持一致。
from curl_cffi import requests as _curl_requests
_IMPERSONATION_ARGS = getattr(getattr(_curl_requests, "BrowserTypeLiteral", None), "__args__", ())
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
# 由 CDP Network.requestWillBeSent 捕获的真实主文档请求头，按 CDP 端口缓存。
_OBSERVED_BROWSER_HEADERS: dict[int, dict[str, str]] = {}

# TLS 接口地址、Server Action 标识以及浏览器指纹。
# Action 标识来自网页当前版本；网站发布新版本后若流程失效，应优先检查这些值。
SERVER_BASE_URL = CONFIG.server_base_url
TASK_API_URL = f"{SERVER_BASE_URL}/auto/auto/get1"
TASK_API_DATA = {"bookStatue": "6", "country": "法国"}
DEFAULT_PASSWORD = "Visa1288@"
TASK_API_DATA["country"] = "法国"

# 调度与缓存时间。脚本可直接通过 python pure_http_tlscontact.py 启动。
POLL_INTERVAL_SECONDS = CONFIG.poll_interval_seconds
LOGIN_TTL_SECONDS = CONFIG.login_ttl_seconds
CF_TTL_SECONDS = CONFIG.cf_ttl_seconds
PAUSED_ACCOUNT_TTL_SECONDS = CONFIG.paused_account_ttl_seconds
REQUEST_TIMEOUT_SECONDS = CONFIG.request_timeout_seconds
BUSINESS_TIMEOUT_SECONDS = CONFIG.business_timeout_seconds
BUSINESS_TRANSPORT = CONFIG.business_transport
ONLINE_ACCOUNT_LIMIT = CONFIG.online_account_limit
ACCOUNT_QUERY_INTERVAL_SECONDS = CONFIG.account_query_interval_seconds
ACCOUNT_QUERY_JITTER_SECONDS = CONFIG.account_query_jitter_seconds
NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS = CONFIG.next_account_prelogin_remaining_seconds
OUTPUT_DIR = Path(__file__).resolve().parent / "results"
MAX_DAILY_QUERIES_PER_ACCOUNT = CONFIG.max_daily_queries_per_account
MAX_QUERIES_PER_ACCOUNT_LIFECYCLE = CONFIG.max_queries_per_account_lifecycle
ACCOUNT_LIFECYCLE_DIR = CONFIG.account_lifecycle_dir
DAILY_QUERY_STATE_FILE = CONFIG.daily_query_state_file
ACCOUNT_COOLDOWN_STATE_FILE = CONFIG.account_cooldown_state_file
LOGIN_FAILURE_PAUSE_SECONDS = CONFIG.login_failure_pause_seconds
ACCOUNT_RECYCLE_PAUSE_SECONDS = CONFIG.account_recycle_pause_seconds
ACTIVE_START_HOUR = CONFIG.active_start_hour
ACTIVE_END_HOUR = CONFIG.active_end_hour
WECOM_WEBHOOKS = {
    "default": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799",
    "lin001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799",
    "gaoyue001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=2c40c96f-72e3-4e28-ac80-4feb21bd5585",
    "zechao001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=cd5a3554-973f-43cb-b2b8-f66fc9046705",
    "jiapei001": "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=72d7ba00-f803-437b-bc41-e46f9a9abf01",
}

# 中心显示名 -> TLScontact 预约 URL 中的 vac 代码。
DEFAULT_VAC = "cnSZX2fr"
VAC_ALIASES = {
    "cnGZU2fr": ("cnGZU2fr", "guangzhou", "广州"),
    "cnSZX2fr": ("cnSZX2fr", "shenzhen", "深圳"),
}
TLSCONTACT_URL = f"{APP}/en-us/country/cn/vac/{DEFAULT_VAC}"
SCRIPT_DIR = Path(__file__).resolve().parent
CHROME_PROFILE = SCRIPT_DIR / "chrome-profile"
PROXY_API_URL = CONFIG.proxy_api_url
PROXY_MODE = CONFIG.proxy_mode
CDP_PORT_BASE = CONFIG.cdp_port_base

# Shared environment layer from usvisa_b2c_client. TLS business requests remain
# implemented in this file; only Mihomo, TgeBrowser and lifecycle code is reused.
USVISA_CLIENT_DIR = CONFIG.environment_source
ENVIRONMENT_MODE = CONFIG.environment_mode
TGEBROWSER_API_URL = CONFIG.tgebrowser_api_url
TGEBROWSER_TOKEN = CONFIG.tgebrowser_token
CLASH_CONTROLLER = CONFIG.clash_controller
CLASH_SECRET = CONFIG.clash_secret
CLASH_PROXY_GROUP = CONFIG.clash_proxy_group
CLASH_MIXED_PROXY = CONFIG.clash_mixed_proxy
CLASH_MIHOMO_EXECUTABLE = CONFIG.clash_mihomo_executable
CLASH_BASE_CONFIG = CONFIG.clash_base_config
TASK_ENVIRONMENT_DIR = CONFIG.task_environment_dir
PREWARM_ENVIRONMENT_POOL_SIZE = CONFIG.prewarm_pool_size
PREWARM_ENVIRONMENT_MAX_AGE_SECONDS = CONFIG.prewarm_max_age_seconds
PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS = CONFIG.prewarm_health_check_seconds
ONLINE_ACCOUNT_LIMIT = CONFIG.online_account_limit


def _environment_components():
    """Load shared environment components only when the new backend is used."""
    source = str(USVISA_CLIENT_DIR)
    if source not in sys.path:
        sys.path.insert(0, source)
    from clash_vpn import ClashVpnManager, isolated_runtime_is_live
    from fingerprint_browser import TgeBrowserClient
    return ClashVpnManager, isolated_runtime_is_live, TgeBrowserClient


@dataclass(frozen=True)
class ClashSubscription:
    """一个自动发现的 Clash 订阅及其可用代理组。"""

    name: str
    config: str
    group: str


_CLASH_POOL_LOCK = threading.RLock()
CLASH_POOL_CURSOR_FILE = TASK_ENVIRONMENT_DIR / "clash_subscription_cursor.json"


def _clean_profile_value(value: str) -> str:
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in {"'", '"'}:
        return value[1:-1]
    return value


def _profile_records(index_path: Path) -> list[dict[str, str]]:
    """读取 Clash Verge profiles.yaml 中的订阅名称和当前随机文件名。"""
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
    """读取单个订阅 YAML 中所有代理组及其可用叶子节点（按地区归类）。"""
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
    """Pick the fewest proxy groups that still cover every usable leaf node."""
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
            if not candidate.is_file() or candidate in seen:
                continue
            try:
                groups = _available_config_groups(candidate)
            except Exception as exc:
                log_step(record.get("name", file_name), "CLASH", f"订阅读取失败，已跳过：{exc}")
                continue
            seen.add(candidate)
            base_name = str(record.get("name") or record.get("uid") or candidate.stem).strip()
            uid = str(record.get("uid") or candidate.stem).strip()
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
        raise RuntimeError(
            f"没有发现可用 Clash 订阅：{CONFIG.clash_profiles_index}"
        )
    return tuple(subscriptions)


CLASH_SUBSCRIPTIONS_REFRESH_SECONDS = float(os.getenv("TLS_CLASH_SUBSCRIPTIONS_REFRESH_SECONDS", "60"))
_CLASH_SUBSCRIPTIONS_CACHE: tuple[ClashSubscription, ...] = ()
_CLASH_SUBSCRIPTIONS_REFRESHED_AT = 0.0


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
            and now - _CLASH_SUBSCRIPTIONS_REFRESHED_AT < CLASH_SUBSCRIPTIONS_REFRESH_SECONDS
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
    """Return a stable digest so persisted cursors never use an obsolete layout."""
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
    """从全订阅节点池选择一个未被其他账户租用的节点并持久化游标。"""
    ClashVpnManager, _isolated_runtime_is_live, _TgeBrowserClient = _environment_components()
    with _CLASH_POOL_LOCK:
        candidates = clash_pool_candidates()
        if not candidates:
            raise RuntimeError("Clash 全订阅池中没有可用叶子节点")
        leased, _exit_ips = ClashVpnManager._active_leases(
            runtime_file, LOGIN_TTL_SECONDS
        )
        cursor = 0
        signature = _clash_pool_signature(candidates)
        if CLASH_POOL_CURSOR_FILE.is_file():
            try:
                cursor_state = json.loads(CLASH_POOL_CURSOR_FILE.read_text(encoding="utf-8"))
                cursor = 0 if cursor_state.get("pool_signature") != signature else int(cursor_state.get("cursor", 0))
            except (OSError, ValueError, TypeError, json.JSONDecodeError):
                cursor = 0
        for offset in range(len(candidates)):
            index = (cursor + offset) % len(candidates)
            subscription, _region, node = candidates[index]
            lease_key = ClashVpnManager.lease_key(subscription.name, node)
            if lease_key in leased:
                continue
            CLASH_POOL_CURSOR_FILE.parent.mkdir(parents=True, exist_ok=True)
            CLASH_POOL_CURSOR_FILE.write_text(json.dumps({
                "cursor": (index + 1) % len(candidates),
                "provider": subscription.name,
                "node": node,
                "candidate_count": len(candidates),
                "pool_signature": signature,
                "updated_at": time.time(),
            }, ensure_ascii=False, indent=2), encoding="utf-8")
            return subscription, node
    raise RuntimeError("Clash 全订阅池的节点当前均被其他账户占用")


def find_chrome() -> Path:
    """从 Windows 常见安装目录寻找 Chrome 可执行文件。"""
    candidates = [
        Path(os.environ.get("PROGRAMFILES", "")) / "Google/Chrome/Application/chrome.exe",
        Path(os.environ.get("PROGRAMFILES(X86)", "")) / "Google/Chrome/Application/chrome.exe",
        Path(os.environ.get("LOCALAPPDATA", "")) / "Google/Chrome/Application/chrome.exe",
    ]
    for candidate in candidates:
        if candidate.is_file():
            return candidate
    raise RuntimeError("Google Chrome was not found")


def ensure_chrome(debug_port: int, profile_dir: Path, proxy: str = "") -> None:
    """确保指定账户的 Chrome 已启动，并开放对应的 CDP 调试端口。

    profile_dir 和 proxy 都属于单个账户，防止不同账户共享 Cookie、缓存或出口 IP。
    如果端口已经可访问，说明浏览器仍在运行，此处直接复用。
    """
    endpoint = f"http://127.0.0.1:{debug_port}/json"
    try:
        with urllib.request.urlopen(endpoint, timeout=1):
            return
    except (urllib.error.URLError, TimeoutError):
        pass

    chrome = find_chrome()
    profile_dir.mkdir(parents=True, exist_ok=True)
    creation_flags = 0
    if os.name == "nt":
        creation_flags = subprocess.CREATE_NEW_PROCESS_GROUP | subprocess.DETACHED_PROCESS
    arguments = [
        str(chrome),
        f"--remote-debugging-port={debug_port}",
        "--remote-allow-origins=*",
        f"--user-data-dir={profile_dir}",
        "--no-first-run",
        "--no-default-browser-check",
    ]
    if proxy:
        arguments.append(f"--proxy-server={proxy}")
    arguments.append(TLSCONTACT_URL)
    subprocess.Popen(
        arguments,
        creationflags=creation_flags,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    for _ in range(30):
        try:
            with urllib.request.urlopen(endpoint, timeout=1):
                return
        except (urllib.error.URLError, TimeoutError):
            time.sleep(1)
    raise RuntimeError(f"Chrome debugging port {debug_port} did not start")


@dataclass(frozen=True)
class Slot:
    """TLS 返回的一个可预约时段。"""
    date: str
    time: str
    label: str


@dataclass
class CloudflareState:
    """从浏览器取得、供 HTTP 会话复用的 Cloudflare 环境与身份头。"""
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
    """单个账户独占的浏览器、代理和 Cloudflare 状态。"""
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


@dataclass
class AccountRuntime:
    """单个账户登录成功后的运行时状态，默认最多复用 20 分钟。"""
    client: "TLSContactHTTP"
    group_id: str
    email: str
    password: str
    login_created_at: float
    environment: AccountEnvironment
    completed_record_ids: set[str] = field(default_factory=set)


# 以下缓存均按小写邮箱隔离，不同账户之间不会共用登录态或浏览器环境。
_ACCOUNT_ENVIRONMENTS: dict[str, AccountEnvironment] = {}
_ACCOUNT_RUNTIMES: dict[str, AccountRuntime] = {}
_COMPLETED_RECORD_IDS: set[str] = set()

# ---------------------------------------------------------------------------
# 执行组任务批次（与 usvisa_b2c_client 的 batch_tasks / ExecutionGroup 一致）
# ---------------------------------------------------------------------------
_BATCH_TASKS: list[dict[str, Any]] = []
_SUCCESSFUL_BOOKING_TASK_IDS: set[str] = set()
_BOOKED_TASK_IDS: set[str] = set()
_BATCH_EXECUTED_TASK_IDS: set[str] = set()
_BATCH_NUMBER = 0
_GROUP_NEXT_REFILL_AT: dict[str, float] = {}

_PAUSED_ACCOUNTS: dict[str, float] = {}
_PAUSED_ACCOUNTS_LOCK = threading.Lock()
_NEXT_CDP_PORT = CDP_PORT_BASE
_WARM_ENVIRONMENT_POOL: list[AccountEnvironment] = []
_WARM_ENVIRONMENT_POOL_LOCK = threading.Lock()


def _allocate_cdp_port() -> int:
    """从基础端口向后查找一个尚未占用的本地 CDP 端口。"""
    global _NEXT_CDP_PORT
    while True:
        port = _NEXT_CDP_PORT
        _NEXT_CDP_PORT += 1
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
            probe.settimeout(0.2)
            if probe.connect_ex(("127.0.0.1", port)) != 0:
                return port


def acquire_proxy() -> str:
    """取得新代理地址。

    优先读取 TLS_PROXY 固定代理；TLS_PROXY_MODE=direct 时直连；
    其他情况从代理供应商接口提取一条 host:port。
    """
    fixed_proxy = os.getenv("TLS_PROXY", "").strip()
    if fixed_proxy:
        return fixed_proxy
    if PROXY_MODE in {"", "direct", "off", "none"}:
        return ""
    response = server_requests.get(PROXY_API_URL, timeout=REQUEST_TIMEOUT_SECONDS)
    response.raise_for_status()
    content_type = response.headers.get("content-type", "")
    if "json" in content_type or response.text.lstrip().startswith("{"):
        payload = response.json()
        values = payload.get("list") or payload.get("data") or []
        if not values:
            raise RuntimeError(f"proxy provider returned no address: {payload}")
        item = values[0]
        host = str(item.get("sever") or item.get("server") or item.get("ip") or "").strip()
        port = str(item.get("port") or "").strip()
        if not host or not port:
            raise RuntimeError(f"proxy provider response is incomplete: {item}")
        return f"http://{host}:{port}"
    address = response.text.strip().splitlines()[0].strip()
    if not re.fullmatch(r"[^:\s]+:\d+", address):
        raise RuntimeError(f"proxy provider returned an invalid address: {address!r}")
    return f"http://{address}"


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
    """Create one isolated Mihomo + TgeBrowser environment for TLScontact."""
    if not TGEBROWSER_TOKEN:
        raise RuntimeError("TGEBROWSER_TOKEN is required for TLS_ENVIRONMENT_MODE=tgebrowser_clash")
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
    runtime = vpn.ensure_isolated(
        paths["clash"],
        paths["vpn"],
        f"tlscontact:{owner_key}",
        LOGIN_TTL_SECONDS,
        rotate=generation > 1,
        mihomo_executable=CLASH_MIHOMO_EXECUTABLE,
        base_config=subscription.config,
        provider_name=subscription.name,
        preferred_node=preferred_node,
    )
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
    browser = browser_client.ensure_persistent(
        paths["browser"],
        re.sub(r"[^A-Za-z0-9_.-]+", "_", owner_key)[:80],
        runtime.proxy_url,
        TLSCONTACT_URL,
        LOGIN_TTL_SECONDS,
    )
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
    """Close exactly one account/prewarm browser and its dedicated Mihomo process."""
    if not environment.managed_by_tgebrowser:
        close_chrome(environment.debug_port)
        return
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


def warm_environment_is_fresh(environment: AccountEnvironment) -> bool:
    """Check age, CF state, TgeBrowser CDP and the dedicated Mihomo process."""
    if time.time() - environment.created_at >= PREWARM_ENVIRONMENT_MAX_AGE_SECONDS:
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


def acquire_warm_environment(email: str) -> AccountEnvironment | None:
    """Transfer the oldest healthy anonymous, CF-cleared environment to an account."""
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
            log_step(candidate.prewarm_pool_id, "PREWARM", f"Expired cleanup failed: {exc}")
    if selected is not None:
        selected.email = email
        log_step(email, "PREWARM", f"Adopted CF-ready environment {selected.prewarm_pool_id}")
    return selected


def account_environment(email: str, force_new: bool = False) -> AccountEnvironment:
    """获取账户环境；force_new=True 时轮换代理、端口和 Chrome 目录。"""
    key = email.casefold()
    current = _ACCOUNT_ENVIRONMENTS.get(key)
    if current is not None and not force_new:
        return current
    generation = (current.generation + 1) if current is not None else 1
    if current is not None and force_new:
        destroy_account_environment(current)
    if ENVIRONMENT_MODE == "tgebrowser_clash":
        environment = None if force_new else acquire_warm_environment(email)
        if environment is None:
            environment = _create_managed_environment(email, generation)
        else:
            environment.generation = generation
        _ACCOUNT_ENVIRONMENTS[key] = environment
        return environment
    account_hash = hashlib.sha256(key.encode("utf-8")).hexdigest()[:12]
    debug_port = _allocate_cdp_port()
    environment = AccountEnvironment(
        email=email,
        debug_port=debug_port,
        profile_dir=CHROME_PROFILE / account_hash / f"generation-{generation}-cdp-{debug_port}",
        proxy=acquire_proxy(),
        generation=generation,
    )
    _ACCOUNT_ENVIRONMENTS[key] = environment
    return environment


def close_chrome(debug_port: int) -> None:
    """通过 CDP 关闭指定账户的 Chrome；浏览器已退出时静默返回。"""
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=2) as response:
            targets = json.load(response)
        target = next(item for item in targets if item.get("webSocketDebuggerUrl"))
        ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=3, suppress_origin=True)
        try:
            ws.send(json.dumps({"id": 99, "method": "Browser.close"}))
        finally:
            ws.close()
    except (OSError, KeyError, StopIteration, urllib.error.URLError, websocket.WebSocketException):
        return


def invalidate_account_environment(email: str, rotate_proxy: bool = True) -> None:
    """清除当前账户登录态和 CF 状态，必要时同时轮换代理与 Chrome。"""
    key = email.casefold()
    runtime = _ACCOUNT_RUNTIMES.pop(key, None)
    environment = _ACCOUNT_ENVIRONMENTS.get(key)
    if environment is None and runtime is not None:
        environment = runtime.environment
    if environment is not None:
        environment.cf_state = None
        if rotate_proxy:
            account_environment(email, force_new=True)


def is_http_403(exc: BaseException) -> bool:
    """判断异常是否为 Cloudflare 或目标站返回的 HTTP 403。"""
    response = getattr(exc, "response", None)
    return getattr(response, "status_code", None) == 403 or "HTTP Error 403" in str(exc)


def is_cloudflare_cookie(cookie: dict | str) -> bool:
    """与 US 一致：只把 CF 相关 Cookie 视为可安全替换的清关状态。"""
    name = str(cookie.get("name") if isinstance(cookie, dict) else cookie or "").casefold()
    return name == "cf_clearance" or name.startswith("__cf") or name.startswith("_cf")


def canonical_browser_header_name(name: str) -> str:
    """返回浏览器身份头的稳定大小写。"""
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
    """按浏览器 navigator 信息构造主文档身份头，并优先采用捕获到的真实头。"""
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
    """让 curl_cffi TLS 指纹与浏览器主版本号一致，未支持时退回 chrome142。"""
    match = re.search(r"Chrome/(\d+)\.", user_agent or "")
    candidate = f"chrome{match.group(1)}" if match else ""
    if candidate in SUPPORTED_IMPERSONATIONS:
        return candidate
    return "chrome142" if "chrome142" in SUPPORTED_IMPERSONATIONS else "chrome145"


def chrome_bootstrap(debug_port: int = 9222) -> tuple[str, str, str, str, list[dict], dict[str, str]]:
    """从已通过验证的 Chrome 页面读取 CF Cookie、UA 和页面状态。

    页面仍停留在 Cloudflare challenge 时会抛出异常，由上层继续等待或轮换代理。
    """
    with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=5) as response:
        targets = json.load(response)
    target = next(
        item for item in targets
        if item.get("type") == "page" and "visas-fr.tlscontact.com" in item.get("url", "")
    )
    ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=10, suppress_origin=True)
    try:
        ws.send(json.dumps({"id": 1, "method": "Storage.getCookies"}))
        cookie_result = json.loads(ws.recv())
        ws.send(json.dumps({
            "id": 2,
            "method": "Runtime.evaluate",
            "params": {
                "expression": "({userAgent:navigator.userAgent||'',language:navigator.language||'',languages:Array.from(navigator.languages||[]).filter(Boolean),userAgentData:navigator.userAgentData?{brands:Array.from(navigator.userAgentData.brands||[]),mobile:!!navigator.userAgentData.mobile,platform:navigator.userAgentData.platform||''}:null})",
                "returnByValue": True,
            },
        }))
        identity_result = json.loads(ws.recv())
        ws.send(json.dumps({
            "id": 3,
            "method": "Runtime.evaluate",
            "params": {
                "expression": "({risk:document.getElementById('__tls-risk-bridge')?.dataset.token||'',title:document.title||'',text:document.body?.innerText?.slice(0,1200)||'',url:location.href,challenge:Boolean(window._cf_chl_opt)||Boolean(document.querySelector('script[src*=\"challenge-platform\"],#challenge-running,#challenge-stage'))})",
                "returnByValue": True,
            },
        }))
        page_result = json.loads(ws.recv())
    finally:
        ws.close()
    # 导出浏览器全量 Cookie（含 CF 与 B2C 会话 Cookie），由调用方按场景全量或增量合并。
    browser_cookies = [
        dict(item) for item in cookie_result["result"]["cookies"]
        if item.get("name")
    ]
    cookies = {
        item["name"]: item["value"]
        for item in browser_cookies
    }
    clearance = cookies.get("cf_clearance", "")
    if not clearance:
        raise RuntimeError("cf_clearance not found in the cleared Chrome session")
    identity = identity_result["result"]["result"].get("value") or {}
    user_agent = str(identity.get("userAgent") or "").strip() or USER_AGENT
    headers = browser_identity_headers_from_cdp(
        identity, _OBSERVED_BROWSER_HEADERS.get(debug_port)
    )
    page_state = page_result["result"]["result"].get("value", {})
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
    risk_token = page_state.get("risk", "")
    return clearance, cookies.get("__cf_bm", ""), user_agent, risk_token, browser_cookies, headers


def refresh_chrome_page(debug_port: int = 9222) -> None:
    """强制刷新指定 Chrome 页面，用于重新取得 Cloudflare 状态。"""
    with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=5) as response:
        targets = json.load(response)
    target = next(
        item for item in targets
        if item.get("type") == "page" and "visas-fr.tlscontact.com" in item.get("url", "")
    )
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


def chrome_authenticated_booking_tokens(cookies, appointment_url: str, debug_port: int = 9222) -> tuple[str, str]:
    """在已登录浏览器上下文中临时生成预约所需的 risk 和 captcha token。

    token 通常短效且可能只能使用一次，因此预约前即时获取，不写入长期缓存。
    """
    with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=5) as response:
        targets = json.load(response)
    target = next(item for item in targets if item.get("type") == "page" and "visas-fr.tlscontact.com" in item.get("url", ""))
    ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=20, suppress_origin=True)

    def command(command_id: int, method: str, params: dict) -> dict:
        ws.send(json.dumps({"id": command_id, "method": method, "params": params}))
        while True:
            message = json.loads(ws.recv())
            if message.get("id") == command_id:
                return message

    try:
        auth_cookies = []
        for cookie in cookies.jar:
            if cookie.name in {"tls_auth", "tls_id"}:
                auth_cookies.append({
                    "name": cookie.name, "value": cookie.value,
                    "domain": cookie.domain or ".visas-fr.tlscontact.com",
                    "path": cookie.path or "/", "secure": True, "httpOnly": True,
                })
        if auth_cookies:
            command(11, "Network.setCookies", {"cookies": auth_cookies})
        expression = f"""(async()=>{{
          const old=location.href; history.replaceState({{}},'',{json.dumps(appointment_url)});
          try {{
            let r; self.webpackChunk_N_E.push([[Math.floor(Math.random()*1e9)],{{}},e=>{{r=e}}]);
            await r.e(3771); const m=r(57088),s=m.default||m;
            const c=s.configure({{pk:'pk_w4UFqw1UKEGtqfdvtisRNqFTYpyCpqxm'}});
            await new Promise(x=>setTimeout(x,900));
            const risk=await c.createRequestToken();
            const captcha=await new Promise((resolve,reject)=>grecaptcha.ready(async()=>{{
              try {{ resolve(await grecaptcha.execute({json.dumps(SITE_KEY)},{{action:'book'}})); }} catch(e) {{ reject(e); }}
            }}));
            return {{risk,captcha}};
          }} finally {{ history.replaceState({{}},'',old); }}
        }})()"""
        result = command(12, "Runtime.evaluate", {
            "expression": expression, "awaitPromise": True, "returnByValue": True,
        })
    finally:
        ws.close()
    tokens = result.get("result", {}).get("result", {}).get("value", {})
    if not tokens.get("risk") or not tokens.get("captcha"):
        raise RuntimeError(f"authenticated browser booking tokens failed: {result.get('result', {}).get('exceptionDetails', {})}")
    return tokens["risk"], tokens["captcha"]


def chrome_authenticated_captcha(cookies, page_url: str, action: str, debug_port: int = 9222) -> str:
    """在登录态浏览器中生成指定 action 的 reCAPTCHA token。"""
    with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json", timeout=5) as response:
        targets = json.load(response)
    target = next(item for item in targets if item.get("type") == "page" and "visas-fr.tlscontact.com" in item.get("url", ""))
    ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=20, suppress_origin=True)

    def command(command_id: int, method: str, params: dict) -> dict:
        ws.send(json.dumps({"id": command_id, "method": method, "params": params}))
        while True:
            message = json.loads(ws.recv())
            if message.get("id") == command_id:
                return message

    try:
        auth_cookies = [{
            "name": cookie.name, "value": cookie.value,
            "domain": cookie.domain or ".visas-fr.tlscontact.com", "path": cookie.path or "/",
            "secure": True, "httpOnly": True,
        } for cookie in cookies.jar if cookie.name in {"tls_auth", "tls_id"}]
        if auth_cookies:
            command(21, "Network.setCookies", {"cookies": auth_cookies})
        expression = f"""(async()=>{{const old=location.href;history.replaceState({{}},'',{json.dumps(page_url)});try{{
          return await new Promise((resolve,reject)=>grecaptcha.ready(async()=>{{try{{resolve(await grecaptcha.execute({json.dumps(SITE_KEY)},{{action:{json.dumps(action)}}}));}}catch(e){{reject(e);}}}}));
        }}finally{{history.replaceState({{}},'',old);}}}})()"""
        result = command(22, "Runtime.evaluate", {"expression": expression, "awaitPromise": True, "returnByValue": True})
    finally:
        ws.close()
    token = result.get("result", {}).get("result", {}).get("value", "")
    if not token:
        raise RuntimeError("authenticated browser captcha generation failed")
    return token


def recaptcha_token(action: str, site_key: str = SITE_KEY) -> str:
    """通过 reCAPTCHA Web 接口生成 token，保留作独立协议实现和调试用途。"""
    session = requests.Session(
        impersonate=impersonate_from_user_agent(USER_AGENT),
        headers={"user-agent": USER_AGENT},
    )
    api = session.get(f"{RECAPTCHA}/api.js", params={"render": site_key}, timeout=BUSINESS_TIMEOUT_SECONDS)
    api.raise_for_status()
    version = re.search(r"releases/([^/]+)/", api.text)
    if not version:
        raise RuntimeError("reCAPTCHA release version not found")
    origin = "https://visas-fr.tlscontact.com:443"
    co = base64.b64encode(origin.encode()).decode().replace("=", ".")
    common = {"k": site_key, "co": co, "hl": "zh-CN", "v": version.group(1), "size": "invisible"}
    anchor = session.get(f"{RECAPTCHA}/api2/anchor", params={
        **common, "ar": "1", "cb": secrets.token_urlsafe(12),
    }, timeout=BUSINESS_TIMEOUT_SECONDS)
    anchor.raise_for_status()
    challenge = re.search(r'id="recaptcha-token" value="([^"]+)', anchor.text)
    if not challenge:
        raise RuntimeError("reCAPTCHA anchor token not found")
    reload_response = session.post(
        f"{RECAPTCHA}/api2/reload",
        params={"k": site_key},
        data={**common, "reason": "q", "c": challenge.group(1), "action": action},
        timeout=BUSINESS_TIMEOUT_SECONDS,
    )
    reload_response.raise_for_status()
    result = re.search(r'\["rresp","([^"]+)', reload_response.text)
    if not result:
        raise RuntimeError("reCAPTCHA response token not found")
    return result.group(1)


class TLSContactHTTP:
    """封装 TLScontact 登录、查位、预约和付款二维码相关 HTTP 请求。"""

    def __init__(self, clearance: str, cf_bm: str = "", lang: str = "en-us", proxy: str = "",
                 user_agent: str = USER_AGENT, impersonate: str = "",
                 debug_port: int = 9222, headers: dict[str, str] | None = None,
                 timeout: float = BUSINESS_TIMEOUT_SECONDS):
        """建立与浏览器代理、UA、请求头、CF Cookie 一致的 curl_cffi 会话。"""
        self.lang = lang
        self.debug_port = debug_port
        self.timeout = timeout
        self.browser_headers: dict[str, str] = {}
        self._sync_browser_headers(headers, user_agent)
        # 让 curl_cffi 的 TLS/JA3 指纹与真实浏览器一致，DNS 由独立代理解析
        self.http = requests.Session(
            impersonate=impersonate or impersonate_from_user_agent(user_agent),
            proxy=proxy or None,
        )
        self.http.headers.clear()
        self.http.headers.update(self.browser_headers)
        if clearance:
            self.http.cookies.set("cf_clearance", clearance, domain=".visas-fr.tlscontact.com", path="/")
        if cf_bm:
            self.http.cookies.set("__cf_bm", cf_bm, domain=".visas-fr.tlscontact.com", path="/")

    def _sync_browser_headers(self, headers: dict[str, str] | None, user_agent: str = "") -> None:
        """全量镜像浏览器身份头，排除逐请求/逐连接头。"""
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
        if hasattr(self, "http"):
            self.http.headers.clear()
            self.http.headers.update(merged)

    def import_browser_cookies(self, cookies: list[dict]) -> None:
        """将浏览器 Cookie 同步到协议会话，保持两端身份一致。"""
        for cookie in cookies:
            if not cookie.get("name"):
                continue
            self.http.cookies.set(
                cookie["name"], cookie["value"],
                domain=cookie.get("domain") or ".visas-fr.tlscontact.com",
                path=cookie.get("path") or "/",
            )

    def import_browser_session(self, cf_state: CloudflareState) -> None:
        """登录前全量同步浏览器身份头与 Cookie。"""
        self._sync_browser_headers(cf_state.headers, cf_state.user_agent)
        self.import_browser_cookies(cf_state.browser_cookies)

    def merge_cf_state(self, cf_state: CloudflareState) -> None:
        """只替换 CF Cookie 并同步身份头，保留 tls_auth/tls_id 登录态。

        与 US 的 merge_cf_cookies_into_session 一致：CF 刷新不延长 20 分钟窗口，
        也不覆盖业务登录 Cookie。
        """
        retained = []
        for cookie in self.http.cookies.jar:
            if not is_cloudflare_cookie(cookie.name):
                retained.append({
                    "name": cookie.name,
                    "value": cookie.value,
                    "domain": cookie.domain or ".visas-fr.tlscontact.com",
                    "path": cookie.path or "/",
                })
        self.http.cookies.clear()
        for cookie in retained:
            self.http.cookies.set(
                cookie["name"], cookie["value"],
                domain=cookie["domain"], path=cookie["path"],
            )
        self.import_browser_cookies([
            cookie for cookie in cf_state.browser_cookies
            if is_cloudflare_cookie(cookie)
        ])
        self._sync_browser_headers(cf_state.headers, cf_state.user_agent)

    def login(self, email: str, password: str) -> list[str]:
        """登录 TLS，并从返回页面提取该账户的全部 group_id。"""
        page = self.http.get(f"{APP}/{self.lang}/login", timeout=self.timeout)
        page.raise_for_status()
        form = BeautifulSoup(page.text, "html.parser").select_one("form[action]")
        if form is None:
            raise RuntimeError("login form not found")
        response = self.http.post(urljoin(page.url, form["action"]), data={
            "username": email,
            "password": password,
            "g-recaptcha-response": "",
        }, timeout=self.timeout)
        if "travel-groups" not in str(response.url):
            soup = BeautifulSoup(response.text, "html.parser")
            selectors = (
                "[role='alert']",
                ".alert-error",
                ".kc-feedback-text",
                ".pf-c-alert__title",
                "#input-error",
            )
            messages = []
            for selector in selectors:
                for element in soup.select(selector):
                    text = " ".join(element.get_text(" ", strip=True).split())
                    if text and text not in messages:
                        messages.append(text)
            detail = " | ".join(messages[:3]) or "authentication form was returned without an error message"
            raise RuntimeError(
                f"login failed: {response.status_code} {response.url}; detail: {detail}"
            )
        return list(dict.fromkeys(
            re.findall(r'formGroupId\\?"?:\\?"(\d+)', response.text)
        ))

    @staticmethod
    def appointment_url(group_id: str, vac: str = DEFAULT_VAC) -> str:
        """生成指定申请组的预约页面地址。"""
        return f"{APP}/workflow/appointment-booking/{vac}/{group_id}"

    def slots(self, group_id: str, vac: str = DEFAULT_VAC) -> list[Slot]:
        """读取预约页面并解析所有标准/Prime 可用时段。"""
        response = self.http.get(self.appointment_url(group_id, vac), timeout=self.timeout)
        response.raise_for_status()
        pattern = re.compile(r"btn-available-slot(?:-([a-z-]+))?-(\d{4}-\d{2}-\d{2})_(\d{2}:\d{2})")
        return sorted({Slot(date, time, label or "standard") for label, date, time in pattern.findall(response.text)}, key=lambda x: (x.date, x.time, x.label))

    @staticmethod
    def _action_headers(action_id: str, referer: str) -> dict[str, str]:
        """生成 Next.js Server Action 请求头，补齐与浏览器一致的 Fetch 元数据。"""
        return {
            "accept": "text/x-component",
            "next-action": action_id,
            "origin": APP,
            "referer": referer,
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-origin",
        }

    def add_prime_service(self, group_id: str, vac: str = DEFAULT_VAC):
        """选中 Prime 时段前，为申请组添加 Prime Time 服务。"""
        url = self.appointment_url(group_id, vac)
        response = self.http.post(url, headers=self._action_headers(ADD_SERVICE_ACTION, url),
                                  data=json.dumps([{"groupId": group_id, "lang": self.lang, "labels": ["pta"]}]), timeout=self.timeout)
        response.raise_for_status()

    @staticmethod
    def _state_form(fields: dict[str, str], previous_state=None) -> CurlMime:
        """按网页捕获到的 Server Action 格式组装 multipart 表单。"""
        style = os.getenv("TLS_ACTION_STYLE", "capturedstate")
        prefix = "1_" if style.startswith("plain") else "_1_"
        state = ({"status": "IDLE"} if previous_state is None else previous_state)
        control = [state, "$K1"] if previous_state is not False and style.endswith("state") else ["$K1"]
        form = CurlMime()
        for name, value in fields.items():
            form.addpart(f"{prefix}{name}", data=value.encode())
        form.addpart("0", data=json.dumps(control, separators=(",", ":")).encode())
        return form

    @staticmethod
    def _bound_state_form(fields: dict[str, str], bound: list[str], previous_state=None) -> CurlMime:
        """组装带服务端绑定参数的 Server Action multipart 表单。"""
        state = previous_state if previous_state is not None else {"status": "IDLE"}
        form_index = len(bound) + 1
        form = CurlMime()
        for name, value in fields.items():
            form.addpart(f"_{form_index}_{name}", data=value.encode())
        control = [*bound, state, f"$K{form_index}"]
        form.addpart("0", data=json.dumps(control, separators=(",", ":")).encode())
        return form

    def book(self, group_id: str, slot: Slot, vac: str = DEFAULT_VAC) -> str:
        """提交预约并返回订单摘要页地址。

        环境变量可手工提供 token；未提供时从当前账户的登录态 Chrome 即时生成。
        """
        url = self.appointment_url(group_id, vac)
        risk_token = os.getenv("TLS_RISK_TOKEN", "")
        captcha_token = os.getenv("TLS_BOOK_CAPTCHA", "")
        if not risk_token or not captcha_token:
            browser_risk, browser_captcha = chrome_authenticated_booking_tokens(
                self.http.cookies, url, self.debug_port
            )
            risk_token = risk_token or browser_risk
            captcha_token = captcha_token or browser_captcha
        fields = {
            "formGroupId": group_id, "lang": self.lang, "process": "APPOINTMENT",
            "location": vac, "date": slot.date, "time": slot.time,
            "appointmentLabel": "pta" if slot.label == "prime" else slot.label,
            "captchaToken": captcha_token,
        }
        if risk_token:
            fields["riskRequestToken"] = risk_token
        response = self.http.post(url, headers=self._action_headers(BOOK_ACTION, url),
                                  multipart=self._state_form(fields), allow_redirects=False, timeout=self.timeout)
        redirect = response.headers.get("x-action-redirect") or response.headers.get("location")
        if response.status_code != 303 or not redirect:
            raise RuntimeError(f"booking failed: {response.status_code} {response.text[:400]}")
        return urljoin(APP, redirect.split(";", 1)[0])

    def initialize_payment(self, order_url: str) -> str:
        """从订单摘要页初始化在线付款，返回支付 checkout 地址。"""
        captcha = os.getenv("TLS_PAYMENT_CAPTCHA", "") or chrome_authenticated_captcha(
            self.http.cookies, order_url, "BASKETS", self.debug_port
        )
        fields = {"basketType": "TLS_SERVICES", "captchaToken": captcha}
        group_id = order_url.rstrip("/").split("/")[-3]
        redirect_url = urlparse(order_url).path
        response = self.http.post(order_url, headers=self._action_headers(PAYMENT_ACTION, order_url),
                                  multipart=self._bound_state_form(fields, [group_id, self.lang, redirect_url]),
                                  allow_redirects=False, timeout=self.timeout)
        redirect = response.headers.get("x-action-redirect") or response.headers.get("location")
        if response.status_code != 303 or not redirect:
            raise RuntimeError(f"payment initialization failed: {response.status_code} {response.text[:400]}")
        return urljoin(APP, redirect.split(";", 1)[0])

    def fliggy_qr(self, checkout_url: str, vac: str = DEFAULT_VAC) -> str:
        """调用付款站接口取得二维码实际承载的支付 URL。"""
        checkout = self.http.get(checkout_url, timeout=self.timeout)
        checkout.raise_for_status()
        checkout_id = urlparse(checkout_url).path.rstrip("/").split("/")[-1]
        response = self.http.post(f"{PAY}/fliggy/redirto", json={
            "t_id": checkout_id, "lang": self.lang,
            "t_transaction_id": f"visa-fr-{vac}-{int(checkout_id):010d}", "pa_id": 79,
        }, timeout=self.timeout)
        response.raise_for_status()
        data = response.json()
        return data.get("qrCodeUrl") or data.get("url") or (data.get("form_fields") or {}).get("qrCodeUrl")


def save_qr(url: str, output: Path):
    """把支付 URL 保存为 PNG 二维码，同时写一份同名 TXT 便于排查。"""
    output.parent.mkdir(parents=True, exist_ok=True)
    qrcode.make(url).save(output)
    output.with_suffix(".txt").write_text(url + "\n", encoding="utf-8")


def print_slots(slots: list[Slot]) -> None:
    """将时段列表打印到控制台，主要用于人工调试。"""
    print("\nAvailable appointment slots:")
    for index, slot in enumerate(slots, 1):
        print(f"  {index:2d}. {slot.date} {slot.time} [{slot.label}]")


def log_step(task_id: str, step: str, message: str) -> None:
    """输出带时间、任务号和阶段名称的统一日志。"""
    print(f"[{datetime.now().strftime('%H:%M:%S')}] [{task_id}] [{step}] {message}")


def first_value(record: dict[str, Any], *names: str, default: str = "") -> str:
    """按候选字段顺序取得服务器记录中的第一个非空值。"""
    for name in names:
        value = record.get(name)
        if value is not None and str(value).strip():
            return str(value).strip()
    return default


def task_account_key(task: dict[str, Any]) -> str:
    """暂停字典使用小写邮箱作为键，同一账户的多条记录共用暂停时间。"""
    return str(task.get("email") or "").strip().casefold()


# ---------------------------------------------------------------------------
# 账户生命周期、日查询计数与冷却（与 US 一致：账户级，环境销毁不清零）
# ---------------------------------------------------------------------------

def _read_json_state(path: Path) -> dict[str, Any]:
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
        return payload if isinstance(payload, dict) else {}
    except (OSError, ValueError):
        return {}


def _write_json_state(path: Path, payload: dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_name(path.name + ".tmp")
    temporary.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    temporary.replace(path)


def account_lifecycle_file(email: str) -> Path:
    """按账户邮箱哈希返回独立的 20 分钟生命周期文件。"""
    digest = hashlib.sha256(str(email).casefold().encode("utf-8")).hexdigest()[:16]
    return ACCOUNT_LIFECYCLE_DIR / f"{digest}.json"


def account_lifecycle_started_at(email: str) -> float | None:
    if not email:
        return None
    value = _read_json_state(account_lifecycle_file(email)).get("started_at")
    try:
        return float(value) if value is not None else None
    except (TypeError, ValueError):
        return None


def account_lifecycle_remaining_seconds(email: str) -> float:
    started_at = account_lifecycle_started_at(email)
    if started_at is None:
        return 0.0
    return max(0.0, LOGIN_TTL_SECONDS - (time.time() - started_at))


def ensure_account_lifecycle_started(email: str) -> float:
    """返回当前 20 分钟窗口起点，过期才开新窗口并重置查询计数。"""
    existing = account_lifecycle_started_at(email)
    if existing is not None and time.time() - existing < LOGIN_TTL_SECONDS:
        return existing
    started_at = time.time()
    _write_json_state(account_lifecycle_file(email), {
        "started_at": started_at,
        "username_hash": hashlib.sha256(str(email).casefold().encode("utf-8")).hexdigest()[:16],
        "query_count": 0,
    })
    return started_at


def clear_account_lifecycle(email: str) -> None:
    """与 US 一致：销毁浏览器环境不清零，避免绕过 20 分钟 3 次上限。"""
    return


def account_lifecycle_query_count(email: str) -> int:
    if account_lifecycle_remaining_seconds(email) <= 0:
        return 0
    value = _read_json_state(account_lifecycle_file(email)).get("query_count", 0)
    try:
        return max(0, int(value))
    except (TypeError, ValueError):
        return 0


def increment_account_lifecycle_query_count(email: str) -> int:
    """一次成功的日期查询计一次；失败重试不计入。"""
    started_at = ensure_account_lifecycle_started(email)
    path = account_lifecycle_file(email)
    payload = _read_json_state(path)
    if float(payload.get("started_at") or 0) != started_at:
        payload = {"started_at": started_at, "query_count": 0}
    try:
        count = max(0, int(payload.get("query_count", 0)))
    except (TypeError, ValueError):
        count = 0
    count += 1
    payload["query_count"] = count
    _write_json_state(path, payload)
    return count


def account_lifecycle_query_limit_reached(email: str) -> bool:
    """账户级 20 分钟生命周期内最多查询 MAX_QUERIES_PER_ACCOUNT_LIFECYCLE 次。"""
    if account_lifecycle_remaining_seconds(email) <= 0:
        return False
    return account_lifecycle_query_count(email) >= MAX_QUERIES_PER_ACCOUNT_LIFECYCLE


# 同一账户两次成功查询之间的最小间隔（monotonic 时钟），以及预登录窗口的提示去重。
_ACCOUNT_NEXT_QUERY_AT: dict[str, float] = {}
_PRELOGIN_NOTIFIED: set[str] = set()


def account_query_wait_remaining(email: str) -> float:
    """返回该账户距离下一次允许查询还需等待的秒数，0 表示可以立即查询。

    同时受两项规则约束：
    1. 两次成功查询之间至少间隔 ACCOUNT_QUERY_INTERVAL_SECONDS（含随机偏差）；
    2. 20 分钟生命周期剩余不足 NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS 时，
       不再启动接近过期的登录态，等待新生命周期开始再查询。
    """
    key = str(email or "").casefold()
    if not key:
        return 0.0
    wait = max(0.0, _ACCOUNT_NEXT_QUERY_AT.get(key, 0.0) - time.monotonic())
    remaining = account_lifecycle_remaining_seconds(email)
    if 0 < remaining <= NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS:
        wait = max(wait, remaining + 1.0)
    return wait


def mark_account_queried(email: str) -> float:
    """记录一次成功查询，并按配置计算下一次查询时间。"""
    key = str(email or "").casefold()
    if not key:
        return 0.0
    jitter = ACCOUNT_QUERY_JITTER_SECONDS
    offset = random.uniform(-jitter, jitter) if jitter > 0 else 0.0
    next_at = time.monotonic() + max(1.0, ACCOUNT_QUERY_INTERVAL_SECONDS + offset)
    _ACCOUNT_NEXT_QUERY_AT[key] = next_at
    return next_at


def load_daily_query_counts(now: datetime | None = None) -> tuple[str, dict[str, int]]:
    """读取当日查询计数，跨日自动重置。"""
    today = (now or datetime.now()).strftime("%Y-%m-%d")
    payload = _read_json_state(DAILY_QUERY_STATE_FILE)
    if payload.get("date") != today:
        return today, {}
    accounts = payload.get("accounts")
    if not isinstance(accounts, dict):
        return today, {}
    return today, {
        str(name): max(0, int(value))
        for name, value in accounts.items()
        if isinstance(value, (int, float, str))
    }


def save_daily_query_counts(day: str, counts: dict[str, int]) -> None:
    _write_json_state(DAILY_QUERY_STATE_FILE, {"date": day, "accounts": counts})


def daily_query_limit_reached(email: str) -> bool:
    _, counts = load_daily_query_counts()
    return counts.get(str(email).casefold(), 0) >= MAX_DAILY_QUERIES_PER_ACCOUNT


def increment_daily_query_count(email: str) -> int:
    key = str(email).casefold()
    day, counts = load_daily_query_counts()
    counts[key] = counts.get(key, 0) + 1
    save_daily_query_counts(day, counts)
    return counts[key]


def load_account_cooldowns() -> dict[str, dict[str, Any]]:
    payload = _read_json_state(ACCOUNT_COOLDOWN_STATE_FILE)
    accounts = payload.get("accounts")
    return accounts if isinstance(accounts, dict) else {}


def save_account_cooldowns(cooldowns: dict[str, dict[str, Any]]) -> None:
    _write_json_state(ACCOUNT_COOLDOWN_STATE_FILE, {"accounts": cooldowns})


def account_cooldown_remaining(email: str) -> float:
    key = str(email).casefold()
    cooldowns = load_account_cooldowns()
    item = cooldowns.get(key)
    if not isinstance(item, dict):
        return 0.0
    try:
        remaining = float(item.get("paused_until") or 0) - time.time()
    except (TypeError, ValueError):
        return 0.0
    if remaining <= 0:
        cooldowns.pop(key, None)
        save_account_cooldowns(cooldowns)
        return 0.0
    return remaining


def set_account_cooldown(email: str, seconds: float, reason: str = "") -> None:
    key = str(email).casefold()
    if not key or seconds <= 0:
        return
    cooldowns = load_account_cooldowns()
    cooldowns[key] = {
        "paused_until": time.time() + seconds,
        "reason": reason,
    }
    save_account_cooldowns(cooldowns)


def is_within_active_hours(now: datetime | None = None) -> bool:
    """北京时间允许启动新任务的时段；与 US 的 ACTIVE_START_HOUR/END_HOUR 一致。"""
    hour = (now or datetime.now()).hour
    if ACTIVE_START_HOUR <= ACTIVE_END_HOUR:
        return ACTIVE_START_HOUR <= hour < ACTIVE_END_HOUR
    return hour >= ACTIVE_START_HOUR or hour < ACTIVE_END_HOUR


def task_vac(task: dict[str, Any]) -> str:
    """把任务中心解析成 TLScontact 预约 URL 实际使用的 vac 代码。"""
    record = task.get("record") or {}
    center = first_value(
        record, "center", "tlsCenter", "location", "vac",
        default=str(task.get("center") or DEFAULT_VAC),
    )
    normalized = str(center or "").strip().casefold()
    if not normalized:
        return DEFAULT_VAC
    for vac, aliases in VAC_ALIASES.items():
        if any(alias.casefold() in normalized for alias in aliases):
            return vac
    if re.fullmatch(r"cn[a-z0-9]{2,}fr", normalized):
        return f"cn{normalized[2:-2].upper()}fr"
    return DEFAULT_VAC


def group_active_now(group: WorkerGroupConfig, now: datetime | None = None) -> bool:
    """按分组配置的 active_time_ranges 判断该 worker 分组当前是否允许执行。"""
    if not group.active_time_ranges:
        return True
    current = now or datetime.now()
    minutes = current.hour * 60 + current.minute
    for item in group.active_time_ranges:
        match = re.fullmatch(
            r"(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})", str(item).strip()
        )
        if not match:
            continue
        start_h, start_m, end_h, end_m = (int(part) for part in match.groups())
        start = start_h * 60 + start_m
        end = end_h * 60 + end_m
        if end <= start:
            end += 24 * 60
        if start <= minutes < end or (end > 24 * 60 and start <= minutes + 24 * 60 < end):
            return True
    return False


def task_match_key(task: dict[str, Any]) -> tuple[str, str]:
    """返回用于时段联动的“中心 + 业务类型”匹配键。"""
    record = task.get("record") or {}
    center = first_value(
        record, "center", "tlsCenter", "location", "vac",
        default=str(task.get("center") or DEFAULT_VAC),
    )
    appointment_type = first_value(
        record, "type", "visaType", "visaSubType", "appointmentType",
        default=str(task.get("appointment_type") or ""),
    )
    return center.strip().casefold(), appointment_type.strip().casefold()


def worker_group_for_task(task: dict[str, Any]) -> WorkerGroupConfig:
    """Resolve one task to the configured center/type worker granularity."""
    center, appointment_type = task_match_key(task)
    for group in CONFIG.execution_groups:
        if group.matches(center, appointment_type):
            return group
    return WorkerGroupConfig(
        name=f"default:{center}:{appointment_type}",
        center_aliases=(center,),
        appointment_type_aliases=(appointment_type,) if appointment_type else (),
        online_account_limit=1,
        key=f"default:{center}:{appointment_type}",
    )


def task_accepts_slot_type(task: dict[str, Any], slot: Slot) -> bool:
    """Filter slot types using isAcceptVip: 1=all, 2=standard only, other=all."""
    record = task.get("record") or {}
    accept_vip = first_value(
        record,
        "isAcceptVip",
        default=str(task.get("is_accept_vip") or ""),
    )
    if accept_vip != "2":
        return True

    is_standard = slot.label.strip().casefold() in {
        "", "default", "standard", "regular", "normal",
    }
    return is_standard


def task_matches_slots(task: dict[str, Any], slots: list[Slot]) -> bool:
    """判断已发现的可用位置中，是否存在该任务允许的日期和时间。"""
    dates = {str(value) for value in task.get("appointment_dates") or []}
    times = {str(value) for value in task.get("appointment_times") or []}
    return bool(dates and times and any(
        slot.date in dates
        and slot.time in times
        and task_accepts_slot_type(task, slot)
        for slot in slots
    ))


def cleanup_paused_accounts(now: float | None = None) -> None:
    """删除已经超过 3 分钟的账户暂停记录。"""
    current = time.monotonic() if now is None else now
    with _PAUSED_ACCOUNTS_LOCK:
        expired = [
            key for key, expires_at in _PAUSED_ACCOUNTS.items()
            if expires_at <= current
        ]
        for key in expired:
            del _PAUSED_ACCOUNTS[key]


def pause_task_account(task: dict[str, Any], now: float | None = None) -> bool:
    """尝试暂停账户 3 分钟；账户仍在暂停时返回 False，避免重复启动。"""
    key = task_account_key(task)
    if not key:
        return False
    current = time.monotonic() if now is None else now
    with _PAUSED_ACCOUNTS_LOCK:
        expired = [
            account for account, expires_at in _PAUSED_ACCOUNTS.items()
            if expires_at <= current
        ]
        for account in expired:
            del _PAUSED_ACCOUNTS[account]
        if key in _PAUSED_ACCOUNTS:
            return False
        _PAUSED_ACCOUNTS[key] = current + PAUSED_ACCOUNT_TTL_SECONDS
        return True


def task_account_is_paused(task: dict[str, Any], now: float | None = None) -> bool:
    """检查账户是否仍处于联动任务的 3 分钟暂停窗口。"""
    key = task_account_key(task)
    if not key:
        return False
    current = time.monotonic() if now is None else now
    with _PAUSED_ACCOUNTS_LOCK:
        expires_at = _PAUSED_ACCOUNTS.get(key)
        if expires_at is None:
            return False
        if expires_at <= current:
            del _PAUSED_ACCOUNTS[key]
            return False
        return True


def booking_date_time_arrays(record: dict[str, Any]) -> tuple[list[str], list[str]]:
    """把服务器的起止时间展开为允许预约的日期数组和 15 分钟时间数组。

    例如 2026-12-01 15:30:00 到 2026-12-03 16:00:00 会生成三天日期，
    以及 15:30、15:45、16:00 三个目标时间。
    """
    start_text = first_value(record, "bookDatetimeStart")
    end_text = first_value(record, "bookDatetimeEnd")
    if not start_text or not end_text:
        return [], []
    try:
        start = datetime.strptime(start_text, "%Y-%m-%d %H:%M:%S")
        end = datetime.strptime(end_text, "%Y-%m-%d %H:%M:%S")
    except ValueError as exc:
        raise ValueError(
            "bookDatetimeStart and bookDatetimeEnd must use YYYY-MM-DD HH:MM:SS"
        ) from exc
    # if end < start:
    #     raise ValueError("bookDatetimeEnd must not be earlier than bookDatetimeStart")

    dates: list[str] = []
    current_date = start.date()
    while current_date <= end.date():
        dates.append(current_date.isoformat())
        current_date += timedelta(days=1)

    slot_start = start.replace(second=0, microsecond=0)
    remainder = slot_start.minute % 15
    if start.second or remainder:
        slot_start += timedelta(minutes=(15 - remainder) % 15 or 15)
        slot_start = slot_start.replace(second=0, microsecond=0)
    base = datetime(2000, 1, 1)
    current_slot = datetime.combine(base.date(), slot_start.time())
    slot_end = datetime.combine(base.date(), end.time())
    times: list[str] = []
    while current_slot <= slot_end:
        times.append(current_slot.strftime("%H:%M"))
        current_slot += timedelta(minutes=15)
    return dates, times


class ServerBridge:
    """封装业务服务器回填、文件上传和企业微信通知。"""

    def __init__(self) -> None:
        self.session = server_requests.Session()

    def update_record(self, record_id: Any, **fields: Any) -> None:
        """按记录 ID 回填业务字段，并校验业务服务器返回码。"""
        data = {"id": record_id}
        data.update({key: value for key, value in fields.items() if value is not None})
        response = self.session.post(
            f"{SERVER_BASE_URL}/auto/auto/edit",
            data=data,
            headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        result = response.json()
        if int(result.get("code", 200)) not in {0, 200}:
            raise RuntimeError(f"server record update failed: {result}")

    def upload_file(self, path: str | Path) -> str:
        """上传二维码文件并返回服务器文件 URL。"""
        file_path = Path(path)
        with file_path.open("rb") as stream:
            response = self.session.post(
                f"{SERVER_BASE_URL}/common/upload",
                files={"file": (file_path.name, stream)},
                timeout=REQUEST_TIMEOUT_SECONDS,
            )
        response.raise_for_status()
        result = response.json()
        url = str(result.get("url") or "").strip()
        if not url:
            raise RuntimeError(f"file upload did not return a URL: {result}")
        return url

    @staticmethod
    def _webhook(user_name: str) -> str:
        """按记录创建人选择企业微信群机器人，未知用户使用默认机器人。"""
        return WECOM_WEBHOOKS.get(user_name, WECOM_WEBHOOKS["default"])

    def send_wecom_text(self, user_name: str, message: str) -> None:
        """发送企业微信文本消息。"""
        response = self.session.post(
            self._webhook(user_name),
            json={"msgtype": "text", "text": {"content": message}},
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        result = response.json()
        if int(result.get("errcode") or 0) != 0:
            raise RuntimeError(f"WeCom text send failed: {result}")

    def send_wecom_image(self, user_name: str, image_path: str | Path) -> None:
        """按企业微信要求以 Base64 和 MD5 发送图片。"""
        import hashlib

        image = Path(image_path).read_bytes()
        response = self.session.post(
            self._webhook(user_name),
            json={
                "msgtype": "image",
                "image": {
                    "base64": base64.b64encode(image).decode("ascii"),
                    "md5": hashlib.md5(image).hexdigest(),
                },
            },
            timeout=REQUEST_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        result = response.json()
        if int(result.get("errcode") or 0) != 0:
            raise RuntimeError(f"WeCom image send failed: {result}")


SERVER = ServerBridge()


def send_wecom_notice(task: dict[str, Any], message: str) -> None:
    """发送任务通知；记录没有 createBy 时只记日志，不中断预约。"""
    create_by = str(task.get("create_by") or "").strip()
    if not create_by:
        log_step(str(task["task_id"]), "WECOM", "createBy is empty; notice skipped")
        return
    try:
        SERVER.send_wecom_text(create_by, message)
    except Exception as exc:
        log_step(str(task["task_id"]), "WECOM", f"notice failed: {exc}")


def extract_records(payload: Any) -> list[dict[str, Any]]:
    """兼容业务接口常见的多层 data/rows/list 返回结构。"""
    if isinstance(payload, list):
        return [item for item in payload if isinstance(item, dict)]
    if not isinstance(payload, dict):
        return []
    for name in ("data", "rows", "records", "list", "result"):
        value = payload.get(name)
        if isinstance(value, list):
            return [item for item in value if isinstance(item, dict)]
        if isinstance(value, dict):
            nested = extract_records(value)
            if nested:
                return nested
    return []


async def fetch_booking_tasks() -> list[dict[str, Any]]:
    """读取待预约记录，并统一解析账户、密码、日期范围和通知人。"""
    headers = {"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"}
    response = await asyncio.to_thread(
        requests.post,
        TASK_API_URL,
        data=TASK_API_DATA,
        headers=headers,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    response.raise_for_status()
    records = extract_records(response.json())
    tasks: list[dict[str, Any]] = []
    for index, record in enumerate(records, 1):
        record_id = first_value(record, "id", "recordId", "taskId", default=str(index))
        credential_text = first_value(record, "application1")
        credential_parts = credential_text.split("-", 2)
        if len(credential_parts) == 3:
            email, password = credential_parts[1], credential_parts[2]
        else:
            email = first_value(record, "bookEmail", "applicationSurname1")
            markdown_email = re.search(r"\[([^]]+)]\(mailto:[^)]+\)", email)
            if markdown_email:
                email = markdown_email.group(1)
            password = first_value(record, "applicationName1", default=DEFAULT_PASSWORD)
        appointment_dates, appointment_times = booking_date_time_arrays(record)
        tasks.append({
            "task_id": f"fr_{record_id}",
            "record_id": record_id,
            "record": record,
            "email": email,
            "password": password,
            "appointment_dates": appointment_dates,
            "appointment_times": appointment_times,
            "center": first_value(record, "center", "tlsCenter", "location", "vac", default=DEFAULT_VAC),
            "appointment_type": first_value(record, "type", "visaType", "visaSubType", "appointmentType"),
            "is_accept_vip": first_value(record, "isAcceptVip"),
            "create_by": first_value(record, "createBy"),
        })
    return tasks


# ---------------------------------------------------------------------------
# 执行组任务批次：取完整批次 → 路由到组 → 成功后从组数组删除 → 组耗尽即重建
# ---------------------------------------------------------------------------
def execution_group_for_task(
    task: dict[str, Any],
    groups: tuple[WorkerGroupConfig, ...] | None = None,
) -> WorkerGroupConfig | None:
    """把一条记录路由到配置中的执行组叶子；未匹配返回 None。"""
    center, appointment_type = task_match_key(task)
    for group in CONFIG.execution_groups if groups is None else groups:
        if group.matches(center, appointment_type):
            return group
    return None


def tasks_for_execution_group(
    tasks: list[dict[str, Any]], group: WorkerGroupConfig,
) -> list[dict[str, Any]]:
    """返回一个执行组叶子拥有的全部任务（US 的 tasks_for_execution_group）。"""
    return [
        task for task in tasks
        if worker_group_for_task(task).key == group.key
    ]


def remove_task_from_collection(tasks: list[dict[str, Any]], task_id: str) -> int:
    """从当前任务批次/组数组删除一条已成功预约的记录（US 同名函数）。"""
    original_count = len(tasks)
    tasks[:] = [task for task in tasks if str(task.get("task_id")) != task_id]
    return original_count - len(tasks)


def reset_task_batch() -> None:
    """清空常驻任务批次，下一轮重新取完整批次（测试与跨日重置用）。"""
    global _BATCH_TASKS, _BATCH_NUMBER
    _BATCH_TASKS = []
    _BATCH_NUMBER = 0
    _BOOKED_TASK_IDS.clear()
    _BATCH_EXECUTED_TASK_IDS.clear()
    _GROUP_NEXT_REFILL_AT.clear()


def booking_succeeded(task: dict[str, Any], result: dict[str, Any]) -> bool:
    """只有真正完成预约（run_booking_task 写入 _COMPLETED_RECORD_IDS）才算成功。"""
    if str(result.get("status")) != "completed":
        return False
    record_id = str(task.get("record_id") or "")
    return not record_id or record_id in _COMPLETED_RECORD_IDS


async def fetch_complete_task_batch() -> tuple[list[dict[str, Any]], dict[str, Any]]:
    """取一整批记录；接口返回多条时一次完成，单条模式按 ID 循环判定结束。"""
    collected: list[dict[str, Any]] = []
    seen_task_ids: set[str] = set()
    skipped_booked: list[str] = []
    unmatched: list[str] = []
    fetch_calls = 0
    stop_reason = "fetch_limit_reached"
    while fetch_calls < CONFIG.task_batch_fetch_limit:
        page = await fetch_booking_tasks()
        fetch_calls += 1
        new_tasks = [
            task for task in page
            if str(task.get("task_id")) not in seen_task_ids
        ]
        if not page:
            stop_reason = "empty_response"
            break
        if not new_tasks:
            stop_reason = "task_id_cycle_repeated"
            break
        for task in new_tasks:
            task_id = str(task.get("task_id"))
            seen_task_ids.add(task_id)
            if task_id in _SUCCESSFUL_BOOKING_TASK_IDS:
                skipped_booked.append(task_id)
                log_step(
                    task_id, "SKIP",
                    "task_fetch_skipped_locally_booked; wait_for_background_server_status_update",
                )
                continue
            group = execution_group_for_task(task)
            if group is None:
                unmatched.append(task_id)
                log_step(task_id, "SKIP", "task_execution_group_unmatched")
                continue
            collected.append(task)
            log_step(
                task_id, "GROUP",
                f"task_execution_group_routed; group={group.name}; key={group.key}",
            )
        # 多记录响应即服务端完整列表，无需继续循环。
        if len(page) > 1:
            stop_reason = "multi_record_response_complete"
            break
    return collected, {
        "fetch_calls": fetch_calls,
        "stop_reason": stop_reason,
        "task_ids": [str(task.get("task_id")) for task in collected],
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
        group = execution_group_for_task(task)
        if group is not None and group.key in requested_keys:
            fetched_by_group[group.key].append(task)
    changed = False
    for group in groups:
        current_group_tasks = tasks_for_execution_group(_BATCH_TASKS, group)
        group_has_unexecuted = any(
            str(task.get("task_id")) not in _BATCH_EXECUTED_TASK_IDS
            for task in current_group_tasks
        )
        fetched_group_tasks = fetched_by_group[group.key]
        if not group_has_unexecuted:
            current_ids = {
                str(task.get("task_id")) for task in current_group_tasks
            }
            _BATCH_TASKS = [
                task for task in _BATCH_TASKS
                if str(task.get("task_id")) not in current_ids
            ]
            _BATCH_EXECUTED_TASK_IDS.difference_update(current_ids)
            _BATCH_TASKS.extend(fetched_group_tasks)
            mode = "replace_exhausted_group_array"
            changed = changed or bool(current_group_tasks or fetched_group_tasks)
        else:
            existing_ids = {str(task.get("task_id")) for task in _BATCH_TASKS}
            for task in fetched_group_tasks:
                if str(task.get("task_id")) not in existing_ids:
                    _BATCH_TASKS.append(task)
                    existing_ids.add(str(task.get("task_id")))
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


def refresh_cloudflare_state(email: str, force: bool = False) -> tuple[AccountEnvironment, CloudflareState]:
    """取得当前账户可用的 Cloudflare 状态。

    8 分钟内优先复用；过期或强制刷新时操作该账户自己的 Chrome。
    challenge 长时间未通过会轮换该账户代理，其他账户不受影响。
    """
    environment = account_environment(email)
    now = time.monotonic()
    if (
        environment.cf_state is not None
        and not force
        and now - environment.cf_state.created_at < CF_TTL_SECONDS
    ):
        return environment, environment.cf_state

    last_error: BaseException | None = None
    max_proxy_attempts = int(os.getenv(
        "TLS_CF_PROXY_ATTEMPTS", str(CONFIG.network_rotation_attempts)
    ))
    wait_seconds = int(os.getenv("TLS_CF_WAIT_SECONDS", "45"))
    refresh_seconds = max(1, int(os.getenv("TLS_CF_REFRESH_SECONDS", "10")))
    for attempt in range(1, max_proxy_attempts + 1):
        # TgeBrowser 模式由 TgeBrowser 托管浏览器生命周期，不再另启本地 Chrome。
        if not environment.managed_by_tgebrowser:
            ensure_chrome(environment.debug_port, environment.profile_dir, environment.proxy)
        print(
            f"Refreshing Cloudflare session for {email} on CDP {environment.debug_port} "
            f"(proxy attempt {attempt}/{max_proxy_attempts})..."
        )
        if environment.cf_state is not None:
            refresh_chrome_page(environment.debug_port)
        for waited in range(wait_seconds):
            try:
                clearance, cf_bm, user_agent, _, browser_cookies, headers = chrome_bootstrap(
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
                runtime = _ACCOUNT_RUNTIMES.get(email.casefold())
                if runtime is not None:
                    # 仅合并 CF Cookie，保留 tls_auth/tls_id 登录态与 20 分钟起点。
                    runtime.client.merge_cf_state(environment.cf_state)
                return environment, environment.cf_state
            except (RuntimeError, StopIteration, KeyError, urllib.error.URLError) as exc:
                last_error = exc
                # Do not reload while a normal challenge is spinning because that
                # restarts it. Only blocked/error pages are periodically refreshed.
                is_blocked_page = "Cloudflare blocked page" in str(exc)
                if is_blocked_page and (waited == 0 or (waited + 1) % refresh_seconds == 0):
                    try:
                        refresh_chrome_page(environment.debug_port)
                        log_step(email, "CF", "Blocked page detected; refreshed current proxy session")
                    except (RuntimeError, StopIteration, KeyError, urllib.error.URLError, websocket.WebSocketException):
                        pass
                time.sleep(1)
        if attempt < max_proxy_attempts:
            log_step(email, "CF", "Challenge did not clear; rotating this account proxy")
            if not environment.managed_by_tgebrowser:
                close_chrome(environment.debug_port)
            environment = account_environment(email, force_new=True)
    raise RuntimeError(
        f"Cloudflare session was not ready after {max_proxy_attempts} isolated proxy attempts."
    ) from last_error


def create_prewarmed_environment() -> AccountEnvironment:
    """Create an anonymous TgeBrowser/Mihomo environment and finish CF first."""
    pool_id = secrets.token_hex(8)
    owner = f"_prewarm_{pool_id}"
    environment = _create_managed_environment(owner, 1)
    environment.prewarm_pool_id = pool_id
    key = owner.casefold()
    _ACCOUNT_ENVIRONMENTS[key] = environment
    try:
        _environment, state = refresh_cloudflare_state(owner, force=True)
        environment.cf_state = state
        log_step(owner, "PREWARM", "Anonymous environment is CF-ready")
        return environment
    except Exception:
        destroy_account_environment(environment)
        raise
    finally:
        _ACCOUNT_ENVIRONMENTS.pop(key, None)


async def prewarm_pool_maintainer() -> None:
    """Keep a configured number of anonymous CF-ready environments available."""
    log_step(
        "PREWARM",
        "START",
        f"Target={PREWARM_ENVIRONMENT_POOL_SIZE}, max_age={PREWARM_ENVIRONMENT_MAX_AGE_SECONDS:.0f}s",
    )
    try:
        while True:
            expired: list[AccountEnvironment] = []
            with _WARM_ENVIRONMENT_POOL_LOCK:
                retained = []
                for environment in _WARM_ENVIRONMENT_POOL:
                    if warm_environment_is_fresh(environment):
                        retained.append(environment)
                    else:
                        expired.append(environment)
                _WARM_ENVIRONMENT_POOL[:] = retained
                ready_count = len(_WARM_ENVIRONMENT_POOL)
            for environment in expired:
                await asyncio.to_thread(destroy_account_environment, environment)
            while ready_count < PREWARM_ENVIRONMENT_POOL_SIZE:
                try:
                    environment = await asyncio.to_thread(create_prewarmed_environment)
                except Exception as exc:
                    log_step("PREWARM", "ERROR", f"{type(exc).__name__}: {exc}")
                    break
                with _WARM_ENVIRONMENT_POOL_LOCK:
                    _WARM_ENVIRONMENT_POOL.append(environment)
                    ready_count = len(_WARM_ENVIRONMENT_POOL)
                log_step("PREWARM", "READY", f"Ready environments: {ready_count}")
            await asyncio.sleep(PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS)
    finally:
        with _WARM_ENVIRONMENT_POOL_LOCK:
            remaining = list(_WARM_ENVIRONMENT_POOL)
            _WARM_ENVIRONMENT_POOL.clear()
        for environment in remaining:
            try:
                await asyncio.to_thread(destroy_account_environment, environment)
            except Exception as exc:
                log_step("PREWARM", "CLEANUP", f"{type(exc).__name__}: {exc}")


def get_account_runtime(task: dict[str, Any]) -> AccountRuntime:
    """取得账户登录运行时，20 分钟内复用已有 TLS 登录态。

    group_id 为 0 时按账户失效处理；大于 1 时告警并使用第一个。
    """
    email = str(task["email"])
    password = str(task["password"])
    if not email:
        raise ValueError("server record is missing account email")
    key = email.casefold()
    now = time.monotonic()
    environment, cf = refresh_cloudflare_state(email)
    runtime = _ACCOUNT_RUNTIMES.get(key)
    if (
        runtime is not None
        and runtime.password == password
        and now - runtime.login_created_at < LOGIN_TTL_SECONDS
        and runtime.environment is environment
    ):
        runtime.client.merge_cf_state(cf)
        log_step(str(task["task_id"]), "LOGIN", "Reusing login session")
        return runtime

    client = TLSContactHTTP(
        cf.clearance,
        cf.cf_bm,
        proxy=environment.proxy,
        user_agent=cf.user_agent,
        impersonate=os.getenv("TLS_IMPERSONATE", ""),
        debug_port=environment.debug_port,
        headers=cf.headers,
        timeout=BUSINESS_TIMEOUT_SECONDS,
    )
    client.import_browser_session(cf)
    log_step(str(task["task_id"]), "LOGIN", f"Logging in as {email}")
    group_ids = client.login(email, password)
    if not group_ids:
        send_wecom_notice(
            task,
            f"[WARNING] TLS France account may have expired\n"
            f"Account: {email}\n"
            "Group ID count: 0\n"
            "No slot query or booking was attempted.",
        )
        raise RuntimeError(f"account may have expired; group ID count is 0: {email}")
    if len(group_ids) > 1:
        send_wecom_notice(
            task,
            f"TLS France account has multiple group IDs\nAccount: {email}\n"
            f"Groups: {', '.join(group_ids)}\nUsing: {group_ids[0]}",
        )
    group_id = group_ids[0]
    runtime = AccountRuntime(
        client=client,
        group_id=group_id,
        email=email,
        password=password,
        login_created_at=time.monotonic(),
        environment=environment,
    )
    _ACCOUNT_RUNTIMES[key] = runtime
    return runtime


def run_booking_task(task: dict[str, Any], on_slots=None) -> Path | None:
    """执行一条记录的完整预约与付款二维码流程。

    预约成功后立即回填 bookStatue=1、bookStatueOpear=3；随后生成付款二维码，
    上传成功后再补充二维码地址和最终状态。进程内已完成记录不会重复提交。
    """
    task_id = str(task["task_id"])
    email = task_account_key(task)
    requested_dates = [str(value) for value in task.get("appointment_dates") or []]
    requested_times = [str(value) for value in task.get("appointment_times") or []]
    if not requested_dates or not requested_times:
        raise ValueError("server record is missing bookDatetimeStart or bookDatetimeEnd")

    cooldown_remaining = account_cooldown_remaining(email)
    if cooldown_remaining > 0:
        log_step(task_id, "QUOTA", f"Account cooldown active, remaining {cooldown_remaining:.0f}s")
        return None
    query_wait = account_query_wait_remaining(email)
    if query_wait > 0:
        remaining = account_lifecycle_remaining_seconds(email)
        reason = (
            "prelogin window" if 0 < remaining <= NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS
            else "query interval"
        )
        log_step(task_id, "INTERVAL", f"Skipping ({reason}), next query in {query_wait:.0f}s")
        return None
    if daily_query_limit_reached(email):
        log_step(task_id, "QUOTA", f"Daily query limit reached ({MAX_DAILY_QUERIES_PER_ACCOUNT})")
        return None
    if account_lifecycle_query_limit_reached(email):
        log_step(
            task_id, "QUOTA",
            f"20-minute lifecycle query limit reached "
            f"({MAX_QUERIES_PER_ACCOUNT_LIFECYCLE}/{LOGIN_TTL_SECONDS:.0f}s)",
        )
        return None

    runtime = get_account_runtime(task)
    record_id = str(task["record_id"])
    if record_id in _COMPLETED_RECORD_IDS:
        log_step(task_id, "SKIP", "Record already completed in this process")
        return None

    vac = task_vac(task)
    slots = runtime.client.slots(runtime.group_id, vac)
    mark_account_queried(email)
    lifecycle_count = increment_account_lifecycle_query_count(email)
    daily_count = increment_daily_query_count(email)
    log_step(
        task_id, "QUOTA",
        f"Vac={vac}; query counted: lifecycle {lifecycle_count}/{MAX_QUERIES_PER_ACCOUNT_LIFECYCLE}, "
        f"daily {daily_count}/{MAX_DAILY_QUERIES_PER_ACCOUNT}",
    )
    if on_slots is not None:
        on_slots(task, slots)
    slot = next(
        (
            item for item in slots
            if item.date in requested_dates
            and item.time in requested_times
            and task_accepts_slot_type(task, item)
        ),
        None,
    )
    if slot is None:
        available = ", ".join(
            f"{item.date} {item.time} [{item.label}]" for item in slots
        ) or "(none)"
        raise RuntimeError(
            f"no slot matched requested dates/times; available: {available}"
        )

    log_step(task_id, "BOOK", f"Selected {slot.date} {slot.time} [{slot.label}]")
    if slot.label == "prime":
        # Prime 时段必须先绑定 Prime Time 服务，再提交预约动作。
        runtime.client.add_prime_service(runtime.group_id, vac)
    order_url = runtime.client.book(runtime.group_id, slot, vac)
    runtime.completed_record_ids.add(record_id)
    _COMPLETED_RECORD_IDS.add(record_id)
    try:
        # 预约已经成功时立即回填，避免二维码阶段异常导致服务器仍认为尚未预约。
        SERVER.update_record(
            record_id,
            bookStatue=1,
            bookStatueOpear=3,
            bookEmail=runtime.email,
            officeTime=slot.date,
            chooseDetailTimes=slot.time,
            visaTextStatus="TLS France appointment booked; creating payment QR",
        )
        log_step(task_id, "SERVER", "Booking status updated to bookStatue=1, bookStatueOpear=3")
    except Exception as exc:
        log_step(task_id, "SERVER", f"Booking status update failed: {exc}")
    send_wecom_notice(
        task,
        f"TLS France appointment booked\nAccount: {runtime.email}\n"
        f"Group ID: {runtime.group_id}\nDate: {slot.date}\nTime: {slot.time}",
    )

    checkout_url = runtime.client.initialize_payment(order_url)
    qr_url = runtime.client.fliggy_qr(checkout_url, vac)
    output_dir = OUTPUT_DIR / task_id
    output = output_dir / f"payment-qr-{runtime.group_id}.png"
    save_qr(qr_url, output)
    result = {
        "task_id": task_id,
        "record_id": record_id,
        "email": runtime.email,
        "group_id": runtime.group_id,
        "date": slot.date,
        "time": slot.time,
        "order_url": order_url,
        "checkout_url": checkout_url,
        "qr_url": qr_url,
        "qr_output": str(output),
    }
    output.with_suffix(".json").write_text(
        json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    try:
        # 二维码先上传业务服务器，再保存 URL，方便后台和企业微信直接访问。
        qr_server_url = SERVER.upload_file(output)
        SERVER.update_record(
            record_id,
            # bookStatue=3,
            download=qr_server_url,
            payUrl=qr_url,
            visaTextStatus="TLS France payment QR created",
        )
        log_step(task_id, "SERVER", f"QR result updated: {qr_server_url}")
    except Exception as exc:
        qr_server_url = ""
        log_step(task_id, "SERVER", f"QR upload/update failed: {exc}")

    create_by = str(task.get("create_by") or "").strip()
    if create_by:
        try:
            SERVER.send_wecom_image(create_by, output)
            SERVER.send_wecom_text(
                create_by,
                f"TLS France payment QR created\nAccount: {runtime.email}\n"
                f"Group ID: {runtime.group_id}\nDate: {slot.date}\nTime: {slot.time}\n"
                f"QR: {qr_server_url or '(upload failed; image attached)'}",
            )
        except Exception as exc:
            log_step(task_id, "WECOM", f"QR notice failed: {exc}")
    log_step(task_id, "DONE", f"QR saved: {output}")
    return output


async def execute_booking_task(
    task: dict[str, Any],
    *,
    on_slots=None,
    source: str = "queue",
) -> dict[str, Any]:
    """在线程中执行任务，并统一处理单账户 HTTP 403 重建与重试。"""
    task_id = str(task["task_id"])
    try:
        output = await asyncio.to_thread(run_booking_task, task, on_slots)
        status = "completed" if output else "skipped"
        return {"task_id": task_id, "status": status, "output": str(output or ""), "source": source}
    except Exception as exc:
        if is_http_403(exc):
            email = str(task.get("email") or "")
            log_step(
                task_id,
                "SESSION",
                "HTTP 403; keeping current Chrome/proxy and waiting for CF refresh",
            )
            invalidate_account_environment(email, rotate_proxy=False)
            try:
                output = await asyncio.to_thread(run_booking_task, task, on_slots)
                status = "completed" if output else "skipped"
                return {"task_id": task_id, "status": status, "output": str(output or ""), "source": source}
            except Exception as retry_exc:
                exc = retry_exc
                if is_http_403(retry_exc):
                    log_step(
                        task_id,
                        "SESSION",
                        "HTTP 403 remained after refresh; rotating this account proxy/Chrome",
                    )
                    invalidate_account_environment(email, rotate_proxy=True)
                    try:
                        output = await asyncio.to_thread(run_booking_task, task, on_slots)
                        status = "completed" if output else "skipped"
                        return {
                            "task_id": task_id,
                            "status": status,
                            "output": str(output or ""),
                            "source": source,
                        }
                    except Exception as rotated_retry_exc:
                        exc = rotated_retry_exc
        email = task_account_key(task)
        if email:
            set_account_cooldown(email, LOGIN_FAILURE_PAUSE_SECONDS, str(exc)[:200])
        log_step(task_id, "ERROR", f"{type(exc).__name__}: {exc}")
        return {"task_id": task_id, "status": "failed", "error": str(exc), "source": source}


async def run_cycle() -> list[dict[str, Any]]:
    """执行一轮执行组任务批次；预约成功的任务立即从当前任务组删除。

    批次常驻内存并跨轮复用，只有批次耗尽或跨日时才重新取完整批次，
    与 usvisa_b2c_client 的 batch_tasks / ExecutionGroup 模型一致。
    """
    global _BATCH_TASKS, _BATCH_NUMBER
    cleanup_paused_accounts()
    _BOOKED_TASK_IDS.clear()
    if not _BATCH_TASKS:
        fetched_tasks, batch_fetch = await fetch_complete_task_batch()
        if not fetched_tasks:
            log_step("SERVER", "IDLE", "No routed France records in this batch")
            return []
        _BATCH_NUMBER += 1
        _BATCH_TASKS = list(fetched_tasks)
        _BATCH_EXECUTED_TASK_IDS.clear()
        _GROUP_NEXT_REFILL_AT.clear()
        log_step(
            "SERVER", "BATCH",
            f"task_batch_saved: batch={_BATCH_NUMBER}, count={len(_BATCH_TASKS)}, "
            f"ids={[str(t.get('task_id')) for t in _BATCH_TASKS]}, fetch={batch_fetch}",
        )
    tasks = list(_BATCH_TASKS)
    log_step("SERVER", "LOAD", f"Loaded {len(tasks)} France records from group batch")
    results: list[dict[str, Any]] = []
    loop = asyncio.get_running_loop()
    triggered_futures = []
    triggered_lock = threading.Lock()
    triggered_slot_matches: set[tuple[str, str]] = set()
    global_semaphore = asyncio.Semaphore(ONLINE_ACCOUNT_LIMIT)

    async def run_triggered_task(task: dict[str, Any], source_task_id: str) -> dict[str, Any]:
        task_id = str(task["task_id"])
        log_step(task_id, "TRIGGER", f"Matched slots from {source_task_id}; starting immediately")
        async with global_semaphore:
            result = await execute_booking_task(task, source="slot-trigger")
        results.append(result)
        return result

    def trigger_matching_tasks(source_task: dict[str, Any], slots: list[Slot]) -> None:
        """查到位置后，在事件循环中立即并发启动同中心、同类型的匹配任务。"""
        source_id = str(source_task["task_id"])
        source_key = task_match_key(source_task)
        for candidate in tasks:
            candidate_id = str(candidate["task_id"])
            record_id = str(candidate["record_id"])
            if candidate_id == source_id or record_id in _COMPLETED_RECORD_IDS:
                continue
            # 403 重试会多次触发 on_slots；同一轮内同一对（来源任务, 候选记录）只联动一次。
            match_identity = (source_id, record_id)
            if match_identity in triggered_slot_matches:
                continue
            if task_match_key(candidate) != source_key:
                continue
            if not task_matches_slots(candidate, slots):
                continue
            if not pause_task_account(candidate):
                continue
            triggered_slot_matches.add(match_identity)
            log_step(
                candidate_id,
                "PAUSE",
                f"Reserved account for {PAUSED_ACCOUNT_TTL_SECONDS}s after slot match",
            )
            future = asyncio.run_coroutine_threadsafe(
                run_triggered_task(candidate, source_id), loop
            )
            with triggered_lock:
                triggered_futures.append(future)

    grouped_tasks: dict[str, tuple[WorkerGroupConfig, list[dict[str, Any]]]] = {}
    for task in tasks:
        group = worker_group_for_task(task)
        if not group_active_now(group):
            results.append({"task_id": str(task["task_id"]), "status": "inactive", "source": "queue"})
            continue
        grouped_tasks.setdefault(group.name, (group, []))[1].append(task)
    for group, _group_tasks in grouped_tasks.values():
        if group.active_time_ranges:
            log_step("SERVER", "GROUP", f"Group={group.name} active ({', '.join(group.active_time_ranges)})")

    async def run_group(group: WorkerGroupConfig, group_tasks: list[dict[str, Any]]) -> None:
        queue: asyncio.Queue[dict[str, Any]] = asyncio.Queue()
        for task in group_tasks:
            queue.put_nowait(task)

        async def worker(worker_index: int) -> None:
            initial_delay = group.worker_start_stagger_seconds * worker_index
            if initial_delay > 0:
                await asyncio.sleep(initial_delay)
            while not queue.empty():
                try:
                    task = queue.get_nowait()
                except asyncio.QueueEmpty:
                    return
                task_id = str(task["task_id"])
                try:
                    if task_account_is_paused(task):
                        log_step(task_id, "SKIP", "Account is paused by a slot-triggered task")
                        results.append({"task_id": task_id, "status": "paused", "source": "queue"})
                        continue
                    email = task_account_key(task)
                    query_wait = account_query_wait_remaining(email)
                    if query_wait > 0:
                        remaining = account_lifecycle_remaining_seconds(email)
                        if 0 < remaining <= NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS:
                            if email not in _PRELOGIN_NOTIFIED:
                                _PRELOGIN_NOTIFIED.add(email)
                                log_step(
                                    task_id, "PRELOGIN",
                                    f"Lifecycle remaining {remaining:.0f}s; waiting for a fresh 20-minute window",
                                )
                        else:
                            _PRELOGIN_NOTIFIED.discard(email)
                        results.append({
                            "task_id": task_id, "status": "waiting",
                            "wait_seconds": round(query_wait, 1), "source": "queue",
                        })
                        continue
                    _PRELOGIN_NOTIFIED.discard(email)
                    log_step(task_id, "WORKER", f"Group={group.name}, worker={worker_index + 1}")
                    async with global_semaphore:
                        results.append(
                            await execute_booking_task(task, on_slots=trigger_matching_tasks)
                        )
                finally:
                    queue.task_done()
                if not queue.empty() and group.task_end_pause_seconds > 0:
                    await asyncio.sleep(group.task_end_pause_seconds)

        worker_count = min(group.online_account_limit, max(1, len(group_tasks)))
        await asyncio.gather(*(worker(index) for index in range(worker_count)))

    await asyncio.gather(*(
        run_group(group, group_tasks)
        for group, group_tasks in grouped_tasks.values()
    ))

    with triggered_lock:
        pending = list(triggered_futures)
    if pending:
        await asyncio.gather(
            *(asyncio.wrap_future(future) for future in pending),
            return_exceptions=True,
        )

    # 与 US 一致：预约成功后立刻把任务从当前执行组数组删除，并跨轮去重。
    task_by_id = {str(task.get("task_id")): task for task in tasks}
    batch_changed = False
    emptied_groups: list[WorkerGroupConfig] = []
    for result in results:
        task_id = str(result.get("task_id") or "")
        task = task_by_id.get(task_id)
        if task is None:
            continue
        _BATCH_EXECUTED_TASK_IDS.add(task_id)
        if task_id in _BOOKED_TASK_IDS or not booking_succeeded(task, result):
            continue
        _BOOKED_TASK_IDS.add(task_id)
        _SUCCESSFUL_BOOKING_TASK_IDS.add(task_id)
        group = worker_group_for_task(task)
        removed_count = remove_task_from_collection(_BATCH_TASKS, task_id)
        batch_changed = batch_changed or removed_count > 0
        log_step(
            task_id, "BATCH",
            f"booked_task_removed_from_batch: removed={removed_count}, "
            f"group={group.name if group else 'none'}, remaining={len(_BATCH_TASKS)}, "
            f"next_action=rebuild_current_task_collection",
        )
        if (
            group is not None
            and group not in emptied_groups
            and not tasks_for_execution_group(_BATCH_TASKS, group)
        ):
            emptied_groups.append(group)
            log_step(
                "SERVER", "GROUP",
                f"task_group_removed_after_booking: group={group.name}, key={group.key}, "
                f"next_action=replace_exhausted_group_array",
            )
    if batch_changed:
        if not _BATCH_TASKS:
            reset_task_batch()
            log_step(
                "SERVER", "BATCH",
                "task_batch_changed_after_booking: empty batch, "
                "next_action=restart_scheduler_with_remaining_tasks",
            )
        elif emptied_groups:
            await refill_execution_group_task_arrays(emptied_groups)
        else:
            log_step(
                "SERVER", "BATCH",
                "task_batch_changed_after_booking: "
                f"remaining={len(_BATCH_TASKS)}, next_action=keep_active_group_tasks",
            )
    return results


async def main() -> None:
    """常驻调度入口，以每轮开始时间为基准保持约 30 秒轮询间隔。"""
    prewarm_task: asyncio.Task | None = None
    if ENVIRONMENT_MODE == "tgebrowser_clash" and PREWARM_ENVIRONMENT_POOL_SIZE > 0:
        prewarm_task = asyncio.create_task(
            prewarm_pool_maintainer(), name="tlscontact-prewarm-environment-pool"
        )
    log_step(
        "SERVER",
        "START",
        f"environment={ENVIRONMENT_MODE}, online_limit={ONLINE_ACCOUNT_LIMIT}, "
        f"prewarm_pool={PREWARM_ENVIRONMENT_POOL_SIZE}, "
        f"query_interval={ACCOUNT_QUERY_INTERVAL_SECONDS:.0f}s, "
        f"prelogin_remaining={NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS:.0f}s, "
        f"server={SERVER_BASE_URL}, "
        f"transport={BUSINESS_TRANSPORT}, business_timeout={BUSINESS_TIMEOUT_SECONDS:.0f}s, "
        f"execution_groups={[group.name for group in CONFIG.execution_groups]}, "
        f"batch_fetch_limit={CONFIG.task_batch_fetch_limit}",
    )
    try:
        while True:
            if not is_within_active_hours():
                log_step(
                    "SERVER", "IDLE",
                    f"Outside active hours {ACTIVE_START_HOUR:02d}:00-{ACTIVE_END_HOUR:02d}:00",
                )
                await asyncio.sleep(POLL_INTERVAL_SECONDS)
                continue
            try:
                refresh_clash_subscriptions()
            except Exception as exc:
                log_step("SERVER", "CLASH", f"订阅自动发现失败，沿用上次节点池：{exc}")
            cycle_started = time.monotonic()
            try:
                await run_cycle()
            except Exception as exc:
                log_step("SERVER", "ERROR", f"{type(exc).__name__}: {exc}")
            elapsed = time.monotonic() - cycle_started
            wait_seconds = max(0.0, POLL_INTERVAL_SECONDS - elapsed)
            log_step("SERVER", "WAIT", f"Next cycle in {wait_seconds:.0f}s")
            await asyncio.sleep(wait_seconds)
    finally:
        if prewarm_task is not None:
            prewarm_task.cancel()
            await asyncio.gather(prewarm_task, return_exceptions=True)


if __name__ == "__main__":
    asyncio.run(main())
