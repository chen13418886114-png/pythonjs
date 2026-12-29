"""美国签证任务调度、登录、日期查询与预约执行入口。

主流程从任务接口收集固定批次，把每个账户绑定到独立代理、Mihomo 进程和
TgeBrowser 环境；随后复用浏览器取得的会话和浏览器身份完成协议登录，查询
预约日期并按中心、签证类型、日期和时间范围触发预约。模块同时负责账户生命
周期、每日查询次数、HTTP 429 冷却、任务批次去重和微信通知的持久化状态。
"""

from __future__ import annotations

import argparse
import asyncio
from concurrent.futures import Future, ThreadPoolExecutor
import hashlib
from http.cookies import SimpleCookie
import ipaddress
import json
import math
import os
import random
import re
import secrets
import shutil
import threading
import time
from dataclasses import dataclass, replace
from datetime import date, datetime, time as clock_time, timedelta, timezone
from pathlib import Path
from typing import Any, Callable
from urllib.parse import parse_qsl, quote, urlencode, urlsplit, urlunsplit

import requests as provider_requests
from curl_cffi import requests
from patchright._impl._errors import TargetClosedError

from api_client import (
    BrowserApiClient,
    CloudflareChallenge,
    CloudflareWafRejected,
    ProtocolApiClient,
    SchedulePageError,
    ScheduleRateLimited,
    SessionExpired,
    TemporaryCloudflareBlocked as ApiTemporaryCloudflareBlocked,
    configured_consular_post,
)
from clash_vpn import ClashVpnManager, isolated_runtime_is_live
from clash_subscriptions import discover_clash_subscriptions
from client import (
    B2CUpstreamError,
    AtlasLoginClient,
    ProtocolError,
    positional_security_answer_key,
)
from fingerprint_browser import (
    FingerprintBrowserEnvironment,
    TgeBrowserClient,
    rotate_sticky_proxy_session,
)
from session_bridge import (
    BrowserNetworkError,
    CloudflareBlocked,
    PortalServerError,
    TemporaryCloudflareBlocked as BrowserTemporaryCloudflareBlocked,
    b2c_authorize_ready,
    bootstrap_session,
    browser_login_session,
    is_login_entry_url,
    refresh_browser_clearance_state,
    refresh_browser_clearance,
    safe_url,
)
from scheduler_config import (
    ACCOUNT_QUERY_INTERVAL_SECONDS as DEFAULT_ACCOUNT_QUERY_INTERVAL_SECONDS,
    ACCOUNT_QUERY_JITTER_SECONDS as DEFAULT_ACCOUNT_QUERY_JITTER_SECONDS,
    ACCOUNT_SESSION_TTL_SECONDS as DEFAULT_ACCOUNT_SESSION_TTL_SECONDS,
    ACTIVE_END_HOUR as DEFAULT_ACTIVE_END_HOUR,
    ACTIVE_START_HOUR as DEFAULT_ACTIVE_START_HOUR,
    DAILY_QUERY_STATE_FILENAME,
    EXECUTION_GROUPS_JSON as DEFAULT_EXECUTION_GROUPS_JSON,
    MAX_DAILY_QUERIES_PER_ACCOUNT as DEFAULT_MAX_DAILY_QUERIES_PER_ACCOUNT,
    MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE as DEFAULT_MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE,
    MAX_QUERIES_PER_ACCOUNT_LIFECYCLE as DEFAULT_MAX_QUERIES_PER_ACCOUNT_LIFECYCLE,
    NETWORK_ROTATION_ATTEMPTS as DEFAULT_NETWORK_ROTATION_ATTEMPTS,
    NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS as DEFAULT_NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS,
    ONLINE_ACCOUNT_LIMIT as DEFAULT_ONLINE_ACCOUNT_LIMIT,
    PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS as DEFAULT_PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS,
    PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS as DEFAULT_PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS,
    PREWARM_ENVIRONMENT_MAX_AGE_SECONDS as DEFAULT_PREWARM_ENVIRONMENT_MAX_AGE_SECONDS,
    PREWARM_ENVIRONMENT_POOL_SIZE as DEFAULT_PREWARM_ENVIRONMENT_POOL_SIZE,
)


ROTATABLE_ENVIRONMENT_ERRORS = (
    B2CUpstreamError,
    CloudflareBlocked,
    CloudflareChallenge,
    TargetClosedError,
    requests.RequestsError,
    OSError,
    SystemError,
)


def is_cf_admission_timeout(exc: BaseException) -> bool:
    """识别 CF 前置挑战在等待上限内始终未放行（节点质量问题，非账号问题）。"""
    return (
        isinstance(exc, TimeoutError)
        and "cloudflare admission was not completed" in str(exc).casefold()
    )


class ChallengeRefreshReturnedToLogin(RuntimeError):
    """CF refresh lost the authenticated page and returned to a login entry."""


class TemporaryBlockDeferred(RuntimeError):
    """The explicit CF block persisted once; keep the account for the next round."""

    def __init__(self, stage: str, wait_seconds: float, cause: BaseException) -> None:
        super().__init__(f"temporary Cloudflare block persisted during {stage}: {cause}")
        self.stage = stage
        self.wait_seconds = wait_seconds
        self.cause = cause


ROOT = Path(__file__).parent
CHINA_TIMEZONE = timezone(timedelta(hours=8), name="Asia/Shanghai")


def load_dotenv(path: Path) -> None:
    """Load simple KEY=VALUE settings before module-level configuration is read."""
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, value = line.split("=", 1)
        os.environ.setdefault(name.strip(), value.strip())


load_dotenv(ROOT / ".env")

# ---------------------------------------------------------------------------
# 任务接口与调度节奏
# ---------------------------------------------------------------------------
# 环境变量优先于 scheduler_config.py 中的默认值；所有时间配置均以秒为单位。
TASK_API_URL = os.getenv("USVISA_TASK_API_URL", "http://47.113.118.10/us/us/getONe1")
TASK_EDIT_URL = os.getenv("USVISA_TASK_EDIT_URL", "http://47.113.118.10/us/us/edit")
TASK_API_DATA = {"bookStatue": "6", "country": "\u7f8e\u56fd"}
TASK_HEADERS = {"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"}
EXECUTION_GROUPS_JSON = os.getenv(
    "USVISA_EXECUTION_GROUPS_JSON", DEFAULT_EXECUTION_GROUPS_JSON
).strip()
TASK_ENVIRONMENT_DIR = ROOT / "task_environments"
SIGN_IN_URL = "https://www.usvisascheduling.com/zh-CN/SignIn"
PORTAL_HOME_URL = "https://www.usvisascheduling.com/zh-CN/"
SCHEDULE_URL = "https://www.usvisascheduling.com/zh-CN/schedule/"
POLL_INTERVAL_SECONDS = float(os.getenv("USVISA_POLL_INTERVAL", "30"))
TASK_BATCH_FETCH_LIMIT = max(
    2, int(os.getenv("USVISA_TASK_BATCH_FETCH_LIMIT", "100"))
)
TASK_PAUSE_SECONDS = float(os.getenv("USVISA_TASK_PAUSE", str(5 * 60)))
LOGIN_TTL_SECONDS = float(os.getenv(
    "USVISA_LOGIN_TTL", str(DEFAULT_ACCOUNT_SESSION_TTL_SECONDS)
))
ACCOUNT_QUERY_INTERVAL_SECONDS = float(os.getenv(
    "USVISA_QUERY_INTERVAL", str(DEFAULT_ACCOUNT_QUERY_INTERVAL_SECONDS)
))
ACCOUNT_QUERY_JITTER_SECONDS = float(os.getenv(
    "USVISA_QUERY_JITTER", str(DEFAULT_ACCOUNT_QUERY_JITTER_SECONDS)
))
ENVIRONMENT_ERROR_RETRY_SECONDS = max(
    0.1, float(os.getenv("USVISA_ENVIRONMENT_ERROR_RETRY", "5"))
)
RATE_LIMIT_DEFAULT_RETRY_SECONDS = max(
    1.0, float(os.getenv("USVISA_RATE_LIMIT_DEFAULT_RETRY", "3086"))
)
RATE_LIMIT_COOLDOWN_BUFFER_SECONDS = max(
    0.0, float(os.getenv("USVISA_RATE_LIMIT_COOLDOWN_BUFFER", str(10 * 60)))
)
LOGIN_FAILURE_PAUSE_SECONDS = max(
    1.0, float(os.getenv("USVISA_LOGIN_FAILURE_PAUSE", str(10 * 60)))
)
ACCOUNT_RECYCLE_PAUSE_SECONDS = max(
    1.0, float(os.getenv("USVISA_ACCOUNT_RECYCLE_PAUSE", str(10 * 60)))
)
REQUEST_TIMEOUT_SECONDS = float(os.getenv("USVISA_TASK_TIMEOUT", "60"))
# TgeBrowser 是本机 API，正常响应在毫秒级；不要复用任务级超时，否则本地服务
# 挂起时每个环境创建都要白等 USVISA_TASK_TIMEOUT(默认 300s)，会把生命周期耗光。
TGEBROWSER_API_TIMEOUT_SECONDS = float(os.getenv(
    "USVISA_TGEBROWSER_API_TIMEOUT", "30"
))
# 预登录必须早于「剩余时间不足以完成一次完整查询」的临界点，否则会出现
# 查询被跳过、预登录又尚未启动的空窗（如 USVISA_TASK_TIMEOUT=300 而
# USVISA_PRELOGIN_REMAINING=180 时的 180~300 秒空转）。
NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS = max(
    float(os.getenv(
        "USVISA_PRELOGIN_REMAINING",
        str(DEFAULT_NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS),
    )),
    REQUEST_TIMEOUT_SECONDS,
)
MAX_DAILY_QUERIES_PER_ACCOUNT = int(os.getenv(
    "USVISA_MAX_DAILY_QUERIES", str(DEFAULT_MAX_DAILY_QUERIES_PER_ACCOUNT)
))
MAX_QUERIES_PER_ACCOUNT_LIFECYCLE = int(os.getenv(
    "USVISA_MAX_LIFECYCLE_QUERIES",
    str(DEFAULT_MAX_QUERIES_PER_ACCOUNT_LIFECYCLE),
))
MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE = int(os.getenv(
    "USVISA_MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE",
    str(DEFAULT_MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE),
))
MATCHED_BOOKING_EXTRA_QUERIES = int(os.getenv(
    "USVISA_MATCHED_BOOKING_EXTRA_QUERIES", "2"
))
ONLINE_ACCOUNT_LIMIT = int(os.getenv(
    "USVISA_ONLINE_ACCOUNT_LIMIT", str(DEFAULT_ONLINE_ACCOUNT_LIMIT)
))
ACTIVE_START_HOUR = int(os.getenv("USVISA_ACTIVE_START_HOUR", str(DEFAULT_ACTIVE_START_HOUR)))
ACTIVE_END_HOUR = int(os.getenv("USVISA_ACTIVE_END_HOUR", str(DEFAULT_ACTIVE_END_HOUR)))
CF_TTL_SECONDS = float(os.getenv("USVISA_CF_TTL", str(8 * 60)))
PREWARM_ENVIRONMENT_POOL_SIZE = max(0, int(os.getenv(
    "USVISA_PREWARM_POOL_SIZE", str(DEFAULT_PREWARM_ENVIRONMENT_POOL_SIZE)
)))
PREWARM_ENVIRONMENT_MAX_AGE_SECONDS = max(1.0, float(os.getenv(
    "USVISA_PREWARM_MAX_AGE", str(DEFAULT_PREWARM_ENVIRONMENT_MAX_AGE_SECONDS)
)))
PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS = max(1.0, float(os.getenv(
    "USVISA_PREWARM_HEALTH_CHECK",
    str(DEFAULT_PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS),
)))
PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS = max(1.0, float(os.getenv(
    "USVISA_PREWARM_KEEPALIVE",
    str(DEFAULT_PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS),
)))
BROWSER_LOGIN_TIMEOUT_SECONDS = float(os.getenv("USVISA_BROWSER_LOGIN_TIMEOUT", "1200"))
PROXY_TTL_SECONDS = float(os.getenv("USVISA_PROXY_TTL", str(25 * 60)))
APPLICATION_CONTEXT_TTL_SECONDS = float(
    os.getenv("USVISA_APPLICATION_CONTEXT_TTL", str(2 * 24 * 60 * 60))
)
APPOINTMENT_MODE_CACHE_VERSION = 2
INFORMATION_QUERY_DELAY_SECONDS = max(
    0.0,
    float(os.getenv(
        "USVISA_INFORMATION_QUERY_DELAY",
        "1",
    )),
)
BUSINESS_TRANSPORT = os.getenv(
    "USVISA_BUSINESS_TRANSPORT", "curl_cffi"
).strip().lower()
if BUSINESS_TRANSPORT not in {"curl_cffi", "fetch"}:
    raise ValueError("USVISA_BUSINESS_TRANSPORT must be 'curl_cffi' or 'fetch'")
BUSINESS_TIMEOUT_SECONDS = float(os.getenv("USVISA_BUSINESS_TIMEOUT", "60"))
TEMPORARY_BLOCK_RETRY_MIN_SECONDS = max(
    0.0, float(os.getenv("USVISA_TEMPORARY_BLOCK_RETRY_MIN_SECONDS", "30"))
)
TEMPORARY_BLOCK_RETRY_MAX_SECONDS = max(
    TEMPORARY_BLOCK_RETRY_MIN_SECONDS,
    float(os.getenv("USVISA_TEMPORARY_BLOCK_RETRY_MAX_SECONDS", "40")),
)
# Cloudflare 前置挑战的等待上限。卡在挑战页的节点应尽快轮换，不要白耗
# 整个账户生命周期；正常节点从打开页面到 cf_admitted 一般不超过 2 分钟。
CF_ADMISSION_TIMEOUT_SECONDS = max(
    60.0, float(os.getenv("USVISA_CF_ADMISSION_TIMEOUT", "180"))
)
BUSINESS_CF_COOKIE_NAMES = {
    "cf_clearance",
    "__cf_bm",
    "_cfuvid",
    "__cfwaitingroom",
    "cf_chl_rc_ni",
}
TRANSPORT_LABEL = (
    "curl_cffi:ua-matched"
    if BUSINESS_TRANSPORT == "curl_cffi"
    else "tgebrowser_fetch"
)

# ---------------------------------------------------------------------------
# 代理、指纹浏览器与网络模式
# ---------------------------------------------------------------------------
# NETWORK_MODE 决定使用独立 Clash/Mihomo 还是 TgeBrowser 代理；LOGIN_MODE
# 决定登录由协议链路或浏览器链路完成。
SHANCHEN_PROXY_API_URL = os.getenv(
    "USVISA_SHANCHEN_PROXY_API_URL",
    os.getenv(
        "USVISA_PROXY_API_URL",
        "https://sch.shanchendaili.com/api.html?action=get_ip&key=HUc35608613418886114YgEf&time=30&count=1&type=json&only=1",
    ),
)
IPZAN_PROXY_API_URL = os.getenv(
    "USVISA_IPZAN_PROXY_API_URL",
    "https://service.ipzan.com/core-extract?num=1&no=20240827361144364301&minute=30&pool=quality&mode=auth&secret=56j812ajrpivme8",
)
PROXY_PROVIDERS = tuple(
    item.strip().casefold()
    for item in os.getenv("USVISA_PROXY_PROVIDERS", "ipwo").split(",")
    if item.strip()
)
IPWO_PROXY_API_URL = os.getenv("USVISA_IPWO_PROXY_API_URL", "").strip()
IPWO_PROXY_HOST = os.getenv("USVISA_IPWO_PROXY_HOST", "us.ipwo.net").strip()
IPWO_PROXY_PORT = int(os.getenv("USVISA_IPWO_PROXY_PORT", "7878"))
IPWO_PROXY_USERNAME = os.getenv("USVISA_IPWO_PROXY_USERNAME", "").strip()
IPWO_PROXY_PASSWORD = os.getenv("USVISA_IPWO_PROXY_PASSWORD", "").strip()
IPWO_SESSION_MINUTES = max(1, min(180, int(os.getenv("USVISA_IPWO_SESSION_MINUTES", "30"))))
PROXY_USERNAME = os.getenv("USVISA_PROXY_USERNAME", "").strip()
PROXY_PASSWORD = os.getenv("USVISA_PROXY_PASSWORD", "").strip()
CF_MODE = os.getenv("USVISA_CF_MODE", "browser").strip().casefold()
TGEBROWSER_API_URL = os.getenv("TGEBROWSER_API_URL", "http://127.0.0.1:50326").strip()
TGEBROWSER_TOKEN = os.getenv("TGEBROWSER_TOKEN", "").strip()
NETWORK_MODE = os.getenv("USVISA_NETWORK_MODE", "clash_vpn").strip().casefold()
LOGIN_MODE = os.getenv("USVISA_LOGIN_MODE", "fetch").strip().casefold()
TGEBROWSER_PROXY_INDEXES = tuple(
    int(value.strip())
    for value in os.getenv("TGEBROWSER_PROXY_INDEXES", "1673").split(",")
    if value.strip()
)
BLOCK_ROTATION_ATTEMPTS = max(1, int(os.getenv(
    "USVISA_BLOCK_ROTATION_ATTEMPTS",
    str(DEFAULT_NETWORK_ROTATION_ATTEMPTS),
)))
CLASH_PROVIDER_FAILURE_THRESHOLD = max(
    1, int(os.getenv("CLASH_PROVIDER_FAILURE_THRESHOLD", "3"))
)
CLASH_PROVIDER_COOLDOWN_SECONDS = max(
    1.0, float(os.getenv("CLASH_PROVIDER_COOLDOWN_SECONDS", str(30 * 60)))
)
CLASH_EXIT_IP_FAILURE_THRESHOLD = max(
    1, int(os.getenv("CLASH_EXIT_IP_FAILURE_THRESHOLD", "1"))
)
CLASH_EXIT_IP_COOLDOWN_SECONDS = max(
    1.0, float(os.getenv("CLASH_EXIT_IP_COOLDOWN_SECONDS", str(30 * 60)))
)
CLASH_NODE_FAILURE_THRESHOLD = max(
    1, int(os.getenv("CLASH_NODE_FAILURE_THRESHOLD", "1"))
)
CLASH_NODE_COOLDOWN_SECONDS = max(
    1.0, float(os.getenv("CLASH_NODE_COOLDOWN_SECONDS", str(30 * 60)))
)
CLASH_CONTROLLER = os.getenv("CLASH_CONTROLLER", "http://127.0.0.1:9097").strip()
CLASH_SECRET = os.getenv("CLASH_SECRET", "").strip()
CLASH_PROXY_GROUP = os.getenv("CLASH_PROXY_GROUP", "西游云").strip()
CLASH_MIXED_PROXY = os.getenv("CLASH_MIXED_PROXY", "http://127.0.0.1:7897").strip()
CLASH_MIHOMO_EXECUTABLE = os.getenv(
    "CLASH_MIHOMO_EXECUTABLE", r"D:\soft\Clash Verge\verge-mihomo.exe"
).strip()
CLASH_BASE_CONFIG = os.getenv(
    "CLASH_BASE_CONFIG",
    str(Path(os.getenv("APPDATA", "")) / "io.github.clash-verge-rev.clash-verge-rev" / "clash-verge.yaml"),
).strip()
CLASH_VERGE_PROFILES_YAML = os.getenv("CLASH_VERGE_PROFILES_YAML", "").strip()
CLASH_SUBSCRIPTIONS_JSON = os.getenv("CLASH_SUBSCRIPTIONS_JSON", "").strip()
CLASH_SUBSCRIPTIONS_EXCLUDE = os.getenv("CLASH_SUBSCRIPTIONS_EXCLUDE", "").strip()

def _parse_clash_exclusions(raw: str) -> tuple[str, ...]:
    """Accept comma/Chinese comma/semicolon separated names or a JSON array."""
    raw = raw.strip()
    if not raw:
        return ()
    if raw.startswith("["):
        try:
            payload = json.loads(raw)
        except json.JSONDecodeError as exc:
            raise ValueError("CLASH_SUBSCRIPTIONS_EXCLUDE is not valid JSON") from exc
        if not isinstance(payload, list):
            raise ValueError("CLASH_SUBSCRIPTIONS_EXCLUDE must be a JSON array")
        return tuple(str(item).strip() for item in payload if str(item).strip())
    return tuple(
        part.strip()
        for part in re.split(r"[,，;；\n]", raw)
        if part.strip()
    )

CLASH_SUBSCRIPTIONS_EXCLUDED = _parse_clash_exclusions(CLASH_SUBSCRIPTIONS_EXCLUDE)

# 通知地址以及需要跨进程重启保存的查询次数、账户冷却状态。
WECHAT_QUERY_WEBHOOK = os.getenv("USVISA_WECHAT_QUERY_WEBHOOK", "").strip()
WECHAT_ALERT_WEBHOOK = os.getenv("USVISA_WECHAT_ALERT_WEBHOOK", "").strip()
WECHAT_ERROR_WEBHOOK = os.getenv(
    "USVISA_WECHAT_ERROR_WEBHOOK", WECHAT_ALERT_WEBHOOK
).strip()
WECHAT_WEBHOOK_TIMEOUT_SECONDS = float(os.getenv("USVISA_WECHAT_WEBHOOK_TIMEOUT", "20"))
DAILY_QUERY_STATE_FILE = TASK_ENVIRONMENT_DIR / DAILY_QUERY_STATE_FILENAME
ACCOUNT_COOLDOWN_STATE_FILE = TASK_ENVIRONMENT_DIR / "account_cooldowns.json"
# 查询结果机器人只在「同中心 + 同类型 + 同人数」的最早可预约日期变化时推送；
# 持久化每个分组上次成功推送的最早日期，使进程重启后不会重复刷屏。
QUERY_NOTIFICATION_STATE_FILE = TASK_ENVIRONMENT_DIR / "query_notification_state.json"
_QUERY_NOTIFICATION_LOCK = threading.RLock()

if not 0 <= ACTIVE_START_HOUR <= 23 or not 1 <= ACTIVE_END_HOUR <= 24:
    raise ValueError(
        "USVISA_ACTIVE_START_HOUR must use 0-23 and "
        "USVISA_ACTIVE_END_HOUR must use 1-24"
    )
if ACTIVE_START_HOUR >= ACTIVE_END_HOUR:
    raise ValueError("USVISA_ACTIVE_START_HOUR must be earlier than USVISA_ACTIVE_END_HOUR")
if MAX_DAILY_QUERIES_PER_ACCOUNT < 1:
    raise ValueError("USVISA_MAX_DAILY_QUERIES must be at least 1")
if MAX_QUERIES_PER_ACCOUNT_LIFECYCLE < 1:
    raise ValueError("USVISA_MAX_LIFECYCLE_QUERIES must be at least 1")
if MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE < 1:
    raise ValueError(
        "USVISA_MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE must be at least 1"
    )
if MATCHED_BOOKING_EXTRA_QUERIES < 0:
    raise ValueError("USVISA_MATCHED_BOOKING_EXTRA_QUERIES cannot be negative")
if ONLINE_ACCOUNT_LIMIT < 1:
    raise ValueError("USVISA_ONLINE_ACCOUNT_LIMIT must be at least 1")

# ---------------------------------------------------------------------------
# 安全问题映射与任务字段约定
# ---------------------------------------------------------------------------
# 任务端传入简短中文标签；协议登录阶段需要完整英文问题文本。新增标签时应同步
# 扩展 security_question_for_label() 以及对应单元测试。
FIRST_SCHOOL_QUESTION = "What was the name of your first school?"
MOTHER_QUESTION = "What is your mother's maiden name?"
FIRST_CAR_QUESTION = "What was the make of your first car?"
FAVORITE_PET_QUESTION = "What is the name of your favorite pet?"
BIRTH_CITY_QUESTION = "What city were you born in?"
CHILDHOOD_NICKNAME_QUESTION = "What was your childhood nickname?"
FATHER_BIRTH_TOWN_QUESTION = "What is the name of the town where your father was born?"
HIGH_SCHOOL_QUESTION = "What high school did you attend?"
FIRST_EMPLOYER_QUESTION = "What was the name of your first employer?"
FAVORITE_MOVIE_QUESTION = "What is your favorite movie?"
FAVORITE_FOOD_QUESTION = "What is your favorite food?"
CHILDHOOD_FRIEND_QUESTION = "What is the name of your best friend from childhood?"
FIRST_TOY_QUESTION = "What was the name of your first stuffed animal or toy?"
BIRTH_HOSPITAL_QUESTION = "What is the name of the hospital where you were born?"
FAVORITE_BOOK_QUESTION = "What is your favorite book?"
SISTER_MIDDLE_NAME_QUESTION = "What is your sister's middle name?"

# Legacy question variants remain supported for older task records.
STREET_QUESTION = "What is the name of the road/street you grew up on?"
MIDDLE_SCHOOL_QUESTION = "What is the name of the middle school you attended?"
FIRST_JOB_QUESTION = "In what city or place was your first job?"
SPOUSE_MEETING_QUESTION = "Where did you meet your spouse?"
SPOUSE_NAME_QUESTION = "What is your spouse's name?"
# Compatibility name used by existing task parsing/tests.  The compact task
# label "配偶" historically means the spouse-meeting question.
SPOUSE_QUESTION = SPOUSE_MEETING_QUESTION
FAVORITE_HERO_QUESTION = "Who is your favorite hero?"
SUPPORTED_B1_B2_TYPES = {"\u5546\u52a1", "\u65c5\u6e38", "\u63a2\u4eb2", "B1/B2", "B1B2"}
NO_LOCATION_REASONS = {"no_consular_posts", "requested_post_unavailable"}
UNAVAILABLE_REASON_MESSAGES = {
    "profile_required": "\u5f53\u524d\u8d26\u6237\u8fdb\u5165\u8d44\u6599\u9875\uff0c\u9700\u8981\u5148\u5b8c\u6210\u4e2a\u4eba\u8d44\u6599",
    "no_active_application": "\u5f53\u524d\u8d26\u6237\u6ca1\u6709\u6709\u6548\u7533\u8bf7",
    "no_reschedule_members": "\u5f53\u524d\u7533\u8bf7\u6ca1\u6709\u53ef\u6539\u7ea6\u6210\u5458",
    "no_schedule_members": "\u5f53\u524d\u7533\u8bf7\u6ca1\u6709\u53ef\u9884\u7ea6\u6210\u5458",
    "no_consular_posts": "\u5f53\u524d\u7533\u8bf7\u6ca1\u6709\u53ef\u7528\u9886\u9986\u4f4d\u7f6e",
    "requested_post_unavailable": "\u5f53\u524d\u6307\u5b9a\u7684\u9886\u9986\u4f4d\u7f6e\u4e0d\u53ef\u7528",
}
TASK_FIELD_NAMES = {
    "surname", "given_name", "center", "type", "sex", "passport_number", "id_card"
}
_PROXY_OWNERS: dict[str, str] = {}
_PROXY_REGISTRY_LOADED = False
_CLASH_POOL_LOCK = threading.RLock()
_LIVE_SCHEDULE_LOCK = threading.RLock()
_LIVE_SCHEDULE_CONTEXTS: dict[str, dict[str, Any]] = {}


# ---------------------------------------------------------------------------
# 运行期数据模型
# ---------------------------------------------------------------------------
@dataclass(frozen=True)
class ClashSubscription:
    """One independently loadable Mihomo subscription configuration."""

    name: str
    config: str
    group: str


def _clean_clash_profile_value(value: str) -> str:
    """Remove the simple quoting used by Clash Verge's profiles index."""
    cleaned = value.strip()
    if len(cleaned) >= 2 and cleaned[0] == cleaned[-1] and cleaned[0] in {"'", '"'}:
        return cleaned[1:-1]
    return cleaned


def _clash_verge_profiles_indexes(config_path: Path) -> tuple[Path, ...]:
    """Return likely Clash Verge profiles.yaml locations for a configured file."""
    candidates: list[Path] = []
    if config_path.parent.name.casefold() == "profiles":
        candidates.append(config_path.parent.parent / "profiles.yaml")
    appdata = os.getenv("APPDATA", "").strip()
    if appdata:
        candidates.append(
            Path(appdata)
            / "io.github.clash-verge-rev.clash-verge-rev"
            / "profiles.yaml"
        )
    unique: list[Path] = []
    for candidate in candidates:
        if candidate not in unique:
            unique.append(candidate)
    return tuple(unique)


def _resolve_clash_subscription_config(
    subscription_name: str,
    subscription_group: str,
    configured_path: str,
) -> str:
    """Resolve a renamed Clash Verge profile by its stable subscription name.

    Clash Verge assigns random filenames to remote subscriptions. Refreshing or
    recreating one can remove the filename saved in .env, while profiles.yaml
    still maps its stable display name to the current file.
    """
    requested_path = Path(configured_path).expanduser()
    if requested_path.is_file():
        return str(requested_path)

    wanted_names = {
        value.strip().casefold()
        for value in (subscription_name, subscription_group)
        if value.strip()
    }
    for index_path in _clash_verge_profiles_indexes(requested_path):
        if not index_path.is_file():
            continue
        current: dict[str, str] | None = None
        records: list[dict[str, str]] = []
        try:
            lines = index_path.read_text(encoding="utf-8").splitlines()
        except OSError:
            continue
        for line in lines:
            uid_match = re.match(r"^\s*-\s+uid:\s*(.*?)\s*$", line)
            if uid_match:
                if current:
                    records.append(current)
                current = {"uid": _clean_clash_profile_value(uid_match.group(1))}
                continue
            if current is None:
                continue
            field_match = re.match(r"^\s+(name|file):\s*(.*?)\s*$", line)
            if field_match:
                current[field_match.group(1)] = _clean_clash_profile_value(
                    field_match.group(2)
                )
        if current:
            records.append(current)

        for record in records:
            indexed_name = record.get("name", "").strip()
            indexed_file = record.get("file", "").strip()
            if not indexed_file or indexed_name.casefold() not in wanted_names:
                continue
            candidate = index_path.parent / "profiles" / indexed_file
            if candidate.is_file():
                print(json.dumps({
                    "status": "clash_subscription_config_resolved",
                    "subscription": subscription_name,
                    "configured_path": str(requested_path),
                    "resolved_path": str(candidate),
                }, ensure_ascii=False), flush=True)
                return str(candidate)

    raise ValueError(
        "Clash subscription config does not exist and was not found in "
        f"Clash Verge profiles.yaml: name={subscription_name!r}, "
        f"config={configured_path}"
    )


def load_clash_subscriptions() -> tuple[ClashSubscription, ...]:
    """Load an ordered provider pool from Clash Verge or explicit JSON.

    By default remote subscriptions are discovered from Clash Verge's
    profiles.yaml, so refreshing a subscription or changing its random filename
    needs no .env edit. CLASH_SUBSCRIPTIONS_JSON remains an explicit override,
    and CLASH_SUBSCRIPTIONS_EXCLUDE removes subscriptions by name or group.
    """
    if CLASH_SUBSCRIPTIONS_JSON:
        try:
            payload = json.loads(CLASH_SUBSCRIPTIONS_JSON)
        except json.JSONDecodeError as exc:
            raise ValueError("CLASH_SUBSCRIPTIONS_JSON is not valid JSON") from exc
        if not isinstance(payload, list) or not payload:
            raise ValueError("CLASH_SUBSCRIPTIONS_JSON must be a non-empty JSON array")
    else:
        payload = discover_clash_subscriptions(
            base_config=CLASH_BASE_CONFIG,
            profiles_yaml=CLASH_VERGE_PROFILES_YAML,
        )
        if not payload:
            raise ValueError(
                "No Clash Verge remote subscriptions found; check "
                "CLASH_VERGE_PROFILES_YAML or set CLASH_SUBSCRIPTIONS_JSON"
            )
    excluded = {name.casefold() for name in CLASH_SUBSCRIPTIONS_EXCLUDED}
    subscriptions: list[ClashSubscription] = []
    for index, item in enumerate(payload, 1):
        if not isinstance(item, dict):
            raise ValueError(f"CLASH_SUBSCRIPTIONS_JSON item {index} must be an object")
        subscription_name = str(item.get("name") or f"provider-{index}").strip()
        configured_path = str(item.get("config") or "").strip()
        subscription_group = str(item.get("group") or "").strip()
        if not configured_path or not subscription_group:
            raise ValueError(
                f"CLASH_SUBSCRIPTIONS_JSON item {index} requires config and group"
            )
        if (
            subscription_name.casefold() in excluded
            or subscription_group.casefold() in excluded
        ):
            print(json.dumps({
                "status": "clash_subscription_excluded",
                "subscription": subscription_name,
                "group": subscription_group,
            }, ensure_ascii=False), flush=True)
            continue
        subscription = ClashSubscription(
            name=subscription_name,
            config=_resolve_clash_subscription_config(
                subscription_name,
                subscription_group,
                configured_path,
            ),
            group=subscription_group,
        )
        subscriptions.append(subscription)
    if not subscriptions:
        raise ValueError(
            "All Clash subscriptions were excluded; check CLASH_SUBSCRIPTIONS_EXCLUDE"
        )
    return tuple(subscriptions)


CLASH_SUBSCRIPTIONS = load_clash_subscriptions()
CLASH_POOL_CURSOR_FILE = TASK_ENVIRONMENT_DIR / "clash_subscription_cursor.json"
CLASH_PROVIDER_HEALTH_FILE = TASK_ENVIRONMENT_DIR / "clash_provider_health.json"
CLASH_POOL_LAYOUT_VERSION = 2


@dataclass(frozen=True)
class ProxyRegion:
    """One supplier-supported province/city pair used for rotation."""

    province_code: str
    city_code: str
    province_name: str
    city_name: str


PROXY_REGIONS = (
    ProxyRegion("110000", "110100", "北京", "北京"),
    ProxyRegion("310000", "310100", "上海", "上海"),
    ProxyRegion("440000", "440100", "广东", "广州"),
    ProxyRegion("440000", "440300", "广东", "深圳"),
    ProxyRegion("320000", "320100", "江苏", "南京"),
    ProxyRegion("330000", "330100", "浙江", "杭州"),
    ProxyRegion("510000", "510100", "四川", "成都"),
    ProxyRegion("420000", "420100", "湖北", "武汉"),
    ProxyRegion("610000", "610100", "陕西", "西安"),
    ProxyRegion("500000", "500100", "重庆", "重庆"),
    ProxyRegion("410000", "410100", "河南", "郑州"),
    ProxyRegion("370000", "370200", "山东", "青岛"),
    ProxyRegion("350000", "350200", "福建", "厦门"),
    ProxyRegion("210000", "210100", "辽宁", "沈阳"),
    ProxyRegion("530000", "530100", "云南", "昆明"),
)
_PROXY_REGION_CURSOR = int(time.time()) % len(PROXY_REGIONS)
_PROXY_PROVIDER_CURSOR = 0


@dataclass(frozen=True)
class ProxyState:
    """One account-bound proxy allocation."""

    server: str
    created_at: float
    generation: int


@dataclass(frozen=True)
class TaskRuntime:
    """Network and browser resources that exist only for one task execution."""

    proxy: ProxyState
    browser: FingerprintBrowserEnvironment


@dataclass(frozen=True)
class WarmEnvironment:
    """One anonymous browser/proxy/clearance bundle waiting for a task owner."""

    pool_id: str
    owner_task: "UsVisaTask"
    runtime: TaskRuntime
    ready_at: float
    provider_name: str = ""
    last_maintained_at: float = 0.0


@dataclass
class AccountSlot:
    """One independently scheduled online account and its queued replacement."""

    index: int
    group_key: str = "__all__"
    group_name: str = "全部任务"
    group_slot_index: int = 1
    task_end_pause_seconds: float = 0.0
    worker_start_stagger_seconds: float | None = None
    initial_stagger_applied: bool = False
    active_time_ranges: tuple[tuple[int, int], ...] = ()
    next_task_allowed_at: float = 0.0
    active_key: str | None = None
    active_has_run: bool = False
    next_query_at: float = 0.0
    prepared_key: str | None = None
    prelogin_key: str | None = None
    prelogin_job: asyncio.Task[dict[str, Any]] | None = None
    query_job: asyncio.Task[dict[str, Any]] | None = None
    query_task_id: str | None = None
    query_started_at: float = 0.0


@dataclass(frozen=True)
class ExecutionGroup:
    """One configured task-routing leaf and its matching visa classes."""

    key: str
    name: str
    center: str | None = None
    visa_classes: tuple[str, ...] = ()
    task_end_pause_seconds: float = 0.0
    active_time_ranges: tuple[tuple[int, int], ...] = ()
    online_account_limit: int | None = None
    worker_start_stagger_seconds: float | None = None

    def matches(self, task: "UsVisaTask") -> bool:
        """Return whether this leaf owns the normalized task."""
        if self.center is not None and task.center != self.center:
            return False
        return not self.visa_classes or task.visa_class in self.visa_classes


@dataclass(frozen=True)
class BookingWindow:
    """One inclusive date/time window supplied by the task server."""

    start_date: date
    end_date: date
    start_time: str
    end_time: str


@dataclass(frozen=True)
class DailyBookingWindow:
    """One generated task date bound to its permitted time interval."""

    date: str
    time_start: str
    time_end: str


@dataclass(frozen=True)
class UsVisaTask:
    """One normalized job returned by the task server."""

    task_id: str
    username: str
    password: str
    center: str
    source_type: str
    visa_class: str
    is_reschedule: bool
    answers: dict[str, str]
    booking_windows: tuple[BookingWindow, ...]
    target_dates: tuple[str, ...]
    target_schedule_windows: tuple[DailyBookingWindow, ...]
    record: dict[str, Any]

    @property
    def session_file(self) -> Path:
        """Return a task-and-account-isolated session filename."""
        digest = hashlib.sha256(self.username.encode("utf-8")).hexdigest()[:16]
        safe_task_id = re.sub(r"[^A-Za-z0-9_.-]+", "_", self.task_id)
        return TASK_ENVIRONMENT_DIR / f"{safe_task_id}-{digest}" / "protocol_session.json"

    @property
    def environment_dir(self) -> Path:
        """Return the task-local browser and protocol environment directory."""
        return self.session_file.parent

    @property
    def account_lifecycle_file(self) -> Path:
        """返回账户硬生命周期起点文件；中途重新登录不会重置该时间。"""

        digest = hashlib.sha256(self.username.casefold().encode('utf-8')).hexdigest()
        return TASK_ENVIRONMENT_DIR / 'account_lifecycles' / f'{digest}.json'

    @property
    def cf_session_file(self) -> Path:
        """Return the task-local Cloudflare handoff file."""
        return self.environment_dir / "cf_session.json"

    @property
    def profile_dir(self) -> Path:
        """Return the task-local persistent Chrome profile directory."""
        return self.environment_dir / "chrome_profile"

    @property
    def proxy_file(self) -> Path:
        """Return the account-local proxy allocation file."""
        return self.environment_dir / "proxy.json"

    @property
    def vpn_state_file(self) -> Path:
        """Return the task-local persisted Clash region and node assignment."""
        return self.environment_dir / "vpn_state.json"

    @property
    def clash_runtime_file(self) -> Path:
        """Return the account-local dedicated Mihomo runtime state."""
        return self.environment_dir / "clash_runtime.json"

    @property
    def schedule_context_file(self) -> Path:
        """Return the two-day member/ApplicationID cache for this account."""
        return self.environment_dir / "schedule_context.json"

    @property
    def browser_state_file(self) -> Path:
        """Return the account-local persistent TgeBrowser state."""
        return self.environment_dir / "browser_state.json"

    @property
    def external_cf_result_file(self) -> Path:
        """Return the account-local handoff file for an external CF provider."""
        return self.environment_dir / "external_cf_result.json"


_WARM_ENVIRONMENT_POOL_LOCK = threading.Lock()
_WARM_ENVIRONMENT_POOL: list[WarmEnvironment] = []


def prewarm_origin_file(task: UsVisaTask) -> Path:
    """Return the marker that tracks an adopted warm runtime's original directory."""

    return task.environment_dir / "prewarm_origin.json"


def load_adopted_prewarm_origin(task: UsVisaTask) -> dict[str, Any] | None:
    """Read adoption metadata when the task is using an environment from the pool."""

    marker = prewarm_origin_file(task)
    if not marker.exists():
        return None
    try:
        payload = json.loads(marker.read_text(encoding="utf-8"))
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        return {}
    return payload if isinstance(payload, dict) else {}


def build_prewarm_task(pool_id: str | None = None) -> UsVisaTask:
    """Build an anonymous task-shaped owner for one unclaimed environment."""

    identifier = pool_id or secrets.token_hex(8)
    task_id = f"_prewarm_{identifier}"
    return UsVisaTask(
        task_id=task_id,
        username=task_id,
        password="",
        center="",
        source_type="prewarm",
        visa_class="",
        is_reschedule=False,
        answers={},
        booking_windows=(),
        target_dates=(),
        target_schedule_windows=(),
        record={"prewarm_pool_id": identifier},
    )


def warm_environment_is_fresh(
    environment: WarmEnvironment,
    now: float | None = None,
) -> bool:
    """Return whether an anonymous environment is still eligible for adoption."""

    current = time.time() if now is None else now
    if current - environment.ready_at >= PREWARM_ENVIRONMENT_MAX_AGE_SECONDS:
        return False
    task = environment.owner_task
    if not task.browser_state_file.exists() or not cf_session_is_fresh(task.cf_session_file):
        return False
    clash_runtime = ClashVpnManager.load_runtime(task.clash_runtime_file)
    return clash_runtime is not None and isolated_runtime_is_live(clash_runtime)


def warm_environment_pool_size() -> int:
    """Return the number of ready anonymous environments."""

    with _WARM_ENVIRONMENT_POOL_LOCK:
        return len(_WARM_ENVIRONMENT_POOL)


def add_warm_environment(environment: WarmEnvironment) -> None:
    """Publish one fully prepared anonymous environment."""

    with _WARM_ENVIRONMENT_POOL_LOCK:
        _WARM_ENVIRONMENT_POOL.append(environment)


def take_due_warm_environment(now: float | None = None) -> WarmEnvironment | None:
    """Temporarily claim one due environment so maintenance cannot race adoption."""

    current = time.time() if now is None else now
    with _WARM_ENVIRONMENT_POOL_LOCK:
        for index, environment in enumerate(_WARM_ENVIRONMENT_POOL):
            last_checked = max(
                environment.ready_at,
                environment.last_maintained_at,
            )
            if current - last_checked >= PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS:
                return _WARM_ENVIRONMENT_POOL.pop(index)
    return None


def maintain_prewarmed_environment(
    environment: WarmEnvironment,
) -> WarmEnvironment:
    """Refresh one anonymous login entry and finish any resulting challenge."""

    if not warm_environment_is_fresh(environment):
        raise RuntimeError("Prewarm environment expired before maintenance")
    refresh_result = refresh_browser_clearance_state(
        environment.runtime.browser.cdp_endpoint,
        target_url=SIGN_IN_URL,
        referrer_url=PORTAL_HOME_URL,
        timeout_seconds=min(120.0, max(10.0, REQUEST_TIMEOUT_SECONDS)),
        protocol_session_file=environment.owner_task.cf_session_file,
    )
    state = str(refresh_result.get("state") or "unexpected")
    print(json.dumps({
        "status": "prewarm_environment_refresh_result",
        "pool_id": environment.pool_id,
        "refresh_state": state,
        "http_status": refresh_result.get("http_status"),
        "page_refreshed": refresh_result.get("page_refreshed"),
        "navigation": refresh_result.get("navigation"),
        "page_url": refresh_result.get("page_url"),
    }, ensure_ascii=False), flush=True)
    if state == "healthy":
        return replace(environment, last_maintained_at=time.time())
    if state in {"challenge", "network_error"}:
        recovery_status = (
            "prewarm_environment_challenge_refreshing"
            if state == "challenge"
            else "prewarm_environment_network_refreshing"
        )
        print(json.dumps({
            "status": recovery_status,
            "pool_id": environment.pool_id,
            "next_action": (
                "refresh_prewarm_clearance_same_environment"
                if state == "challenge"
                else "retry_same_prewarm_environment"
            ),
        }, ensure_ascii=False), flush=True)
        ensure_cf_session(
            environment.owner_task,
            environment.runtime,
            force=True,
        )
        return replace(environment, last_maintained_at=time.time())
    raise RuntimeError(
        "Prewarm maintenance rejected environment: "
        f"state={state}, http_status={refresh_result.get('http_status')}, "
        f"error={refresh_result.get('error') or ''}"
    )


def drain_warm_environment_pool() -> list[WarmEnvironment]:
    """Atomically remove and return every unclaimed environment."""

    with _WARM_ENVIRONMENT_POOL_LOCK:
        environments = list(_WARM_ENVIRONMENT_POOL)
        _WARM_ENVIRONMENT_POOL.clear()
    return environments


def _safe_remove_prewarm_directory(path: Path) -> None:
    """Remove only a verified task_environments/_prewarm_* directory."""

    root = TASK_ENVIRONMENT_DIR.resolve()
    target = path.resolve()
    if target.parent != root or not target.name.startswith("_prewarm_"):
        raise RuntimeError(f"Unsafe prewarm directory: {target}")
    if target.exists():
        shutil.rmtree(target)


def destroy_warm_environment(environment: WarmEnvironment) -> str | None:
    """Close and delete one anonymous browser, proxy runtime and local files."""

    task = environment.owner_task
    cleanup_error: str | None = None
    try:
        browser_client = TgeBrowserClient(
            TGEBROWSER_API_URL,
            TGEBROWSER_TOKEN,
            timeout=TGEBROWSER_API_TIMEOUT_SECONDS,
        )
        browser_client.destroy_persistent(task.browser_state_file)
        clash_runtime = ClashVpnManager.load_runtime(task.clash_runtime_file)
        if clash_runtime is not None:
            ClashVpnManager.destroy_isolated(clash_runtime, task.clash_runtime_file)
        _safe_remove_prewarm_directory(task.environment_dir)
    except Exception as exc:
        cleanup_error = f"{type(exc).__name__}: {exc}"
    return cleanup_error


def cleanup_adopted_prewarm_origin(task: UsVisaTask) -> str | None:
    """Delete a warm runtime's old working directory after its adopted task stops."""

    marker = prewarm_origin_file(task)
    if not marker.exists():
        return None
    cleanup_error: str | None = None
    try:
        payload = json.loads(marker.read_text(encoding="utf-8"))
        origin = Path(str(payload.get("origin_directory") or ""))
        _safe_remove_prewarm_directory(origin)
    except Exception as exc:
        cleanup_error = f"{type(exc).__name__}: {exc}"
    finally:
        marker.unlink(missing_ok=True)
    return cleanup_error


def adopt_warm_environment(
    environment: WarmEnvironment,
    task: UsVisaTask,
) -> TaskRuntime:
    """Transfer one anonymous environment's ownership records to a real task."""

    task.environment_dir.mkdir(parents=True, exist_ok=True)
    transfers = (
        (environment.owner_task.browser_state_file, task.browser_state_file),
        (environment.owner_task.clash_runtime_file, task.clash_runtime_file),
        (environment.owner_task.vpn_state_file, task.vpn_state_file),
        (environment.owner_task.proxy_file, task.proxy_file),
        (environment.owner_task.cf_session_file, task.cf_session_file),
    )
    created_destinations: list[Path] = []
    try:
        for source, destination in transfers:
            if not source.exists():
                raise FileNotFoundError(f"Warm environment file is missing: {source}")
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(source, destination)
            created_destinations.append(destination)
        prewarm_origin_file(task).write_text(
            json.dumps({
                "pool_id": environment.pool_id,
                "origin_directory": str(environment.owner_task.environment_dir.resolve()),
                "adopted_at": time.time(),
            }, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )
        for source, _destination in transfers:
            source.unlink(missing_ok=True)
    except Exception:
        for destination in created_destinations:
            destination.unlink(missing_ok=True)
        prewarm_origin_file(task).unlink(missing_ok=True)
        raise
    return environment.runtime


def acquire_warm_environment(task: UsVisaTask) -> WarmEnvironment | None:
    """Claim the oldest healthy anonymous environment for a task with no bound runtime."""

    if any(path.exists() for path in (
        task.browser_state_file,
        task.clash_runtime_file,
        task.cf_session_file,
        task.session_file,
    )):
        return None
    expired: list[WarmEnvironment] = []
    selected: WarmEnvironment | None = None
    with _WARM_ENVIRONMENT_POOL_LOCK:
        while _WARM_ENVIRONMENT_POOL:
            candidate = _WARM_ENVIRONMENT_POOL.pop(0)
            if warm_environment_is_fresh(candidate):
                selected = candidate
                break
            expired.append(candidate)
    for candidate in expired:
        cleanup_error = destroy_warm_environment(candidate)
        print(json.dumps({
            "status": "prewarm_environment_expired",
            "pool_id": candidate.pool_id,
            "cleanup_error": cleanup_error,
            "next_action": "refill_prewarm_pool",
        }, ensure_ascii=False))
    if selected is None:
        return None
    try:
        adopt_warm_environment(selected, task)
    except Exception:
        destroy_warm_environment(selected)
        raise
    print(json.dumps({
        "status": "prewarm_environment_acquired",
        "pool_id": selected.pool_id,
        "task_id": task.task_id,
        "env_id": selected.runtime.browser.env_id,
        "remaining_ready_count": warm_environment_pool_size(),
        "next_action": "login_with_adopted_environment",
    }, ensure_ascii=False))
    return selected


# ---------------------------------------------------------------------------
# 任务字段解析与标准化
# ---------------------------------------------------------------------------
def first_value(record: dict[str, Any], *names: str, default: str = "") -> str:
    """Return the first non-empty record value among several possible field names."""
    for name in names:
        value = record.get(name)
        if value is not None and str(value).strip():
            return str(value).strip()
    return default


def security_question_for_label(label: str) -> str | None:
    """Map one task-side answer label to its canonical B2C question."""
    normalized = re.sub(r"[\W_]+", "", label.casefold(), flags=re.UNICODE)
    exact_labels = {
        "学校": FIRST_SCHOOL_QUESTION,
        "firstschool": FIRST_SCHOOL_QUESTION,
        "妈妈": MOTHER_QUESTION,
        "母亲": MOTHER_QUESTION,
        "mother": MOTHER_QUESTION,
        "mothermaidenname": MOTHER_QUESTION,
        "姐妹": SISTER_MIDDLE_NAME_QUESTION,
        "sister": SISTER_MIDDLE_NAME_QUESTION,
        "sistermiddlename": SISTER_MIDDLE_NAME_QUESTION,
        "汽车": FIRST_CAR_QUESTION,
        "firstcar": FIRST_CAR_QUESTION,
        "宠物": FAVORITE_PET_QUESTION,
        "favoritepet": FAVORITE_PET_QUESTION,
        "favouritepet": FAVORITE_PET_QUESTION,
        "出生": BIRTH_CITY_QUESTION,
        "birthcity": BIRTH_CITY_QUESTION,
        "小名": CHILDHOOD_NICKNAME_QUESTION,
        "childhoodnickname": CHILDHOOD_NICKNAME_QUESTION,
        "父亲": FATHER_BIRTH_TOWN_QUESTION,
        "fatherbirthtown": FATHER_BIRTH_TOWN_QUESTION,
        "高中": HIGH_SCHOOL_QUESTION,
        "中学": HIGH_SCHOOL_QUESTION,
        "highschool": HIGH_SCHOOL_QUESTION,
        "雇主": FIRST_EMPLOYER_QUESTION,
        "firstemployer": FIRST_EMPLOYER_QUESTION,
        "电影": FAVORITE_MOVIE_QUESTION,
        "favoritemovie": FAVORITE_MOVIE_QUESTION,
        "favouritemovie": FAVORITE_MOVIE_QUESTION,
        "食物": FAVORITE_FOOD_QUESTION,
        "favoritefood": FAVORITE_FOOD_QUESTION,
        "favouritefood": FAVORITE_FOOD_QUESTION,
        "朋友": CHILDHOOD_FRIEND_QUESTION,
        "childhoodfriend": CHILDHOOD_FRIEND_QUESTION,
        "玩具": FIRST_TOY_QUESTION,
        "firsttoy": FIRST_TOY_QUESTION,
        "医院": BIRTH_HOSPITAL_QUESTION,
        "birthhospital": BIRTH_HOSPITAL_QUESTION,
        "书籍": FAVORITE_BOOK_QUESTION,
        "favoritebook": FAVORITE_BOOK_QUESTION,
        "favouritebook": FAVORITE_BOOK_QUESTION,
        "配偶": SPOUSE_MEETING_QUESTION,
        "spouse": SPOUSE_MEETING_QUESTION,
        "遇见配偶": SPOUSE_MEETING_QUESTION,
        "spousemeeting": SPOUSE_MEETING_QUESTION,
        "配偶姓名": SPOUSE_NAME_QUESTION,
        "spousename": SPOUSE_NAME_QUESTION,
    }
    if normalized in exact_labels:
        return exact_labels[normalized]
    if any(marker in normalized for marker in ("\u6bcd\u4eb2", "\u5988\u5988", "mother")):
        return MOTHER_QUESTION
    if any(marker in normalized for marker in (
        "\u4e2d\u5b66", "\u521d\u4e2d", "\u9ad8\u4e2d", "middleschool", "secondaryschool", "highschool",
    )):
        return HIGH_SCHOOL_QUESTION
    if any(marker in normalized for marker in (
        "\u5de5\u4f5c\u57ce\u5e02", "\u57ce\u5e02", "\u5de5\u4f5c\u5730\u70b9", "\u7b2c\u4e00\u4efd\u5de5\u4f5c", "firstjob", "jobcity", "jobplace",
    )):
        return FIRST_JOB_QUESTION
    if any(marker in normalized for marker in ("遇见配偶", "在哪里遇见", "spousemeeting")):
        return SPOUSE_MEETING_QUESTION
    if any(marker in normalized for marker in ("配偶姓名", "丈夫姓名", "妻子姓名", "spousename")):
        return SPOUSE_NAME_QUESTION
    if any(marker in normalized for marker in ("\u914d\u5076", "\u4e08\u592b", "\u59bb\u5b50", "spouse")):
        return SPOUSE_MEETING_QUESTION
    if any(marker in normalized for marker in ("\u8857\u9053", "\u9053\u8def", "street", "road")):
        return STREET_QUESTION
    if any(marker in normalized for marker in (
        "\u98df\u7269", "\u6700\u559c\u6b22\u7684\u98df\u7269", "favoritefood", "favouritefood",
    )):
        return FAVORITE_FOOD_QUESTION
    if any(marker in normalized for marker in (
        "\u82f1\u96c4", "\u6700\u559c\u6b22\u7684\u82f1\u96c4", "favoritehero", "favouritehero",
    )):
        return FAVORITE_HERO_QUESTION
    return None


def parse_security_answer_entry(value: str) -> tuple[str, str]:
    """Parse ``label=answer`` while preserving a complete B2C question verbatim."""
    match = re.fullmatch(r"\s*([^=\uff1d]+?)\s*[=\uff1d]\s*(.*?)\s*", value)
    if not match:
        raise ValueError("must use the format label=answer")
    label, answer = match.groups()
    label = label.strip()
    answer = answer.strip()
    quote_pairs = {("'", "'"), ('"', '"'), ("\u2018", "\u2019"), ("\u201c", "\u201d")}
    while len(answer) >= 2 and (answer[0], answer[-1]) in quote_pairs:
        answer = answer[1:-1].strip()
    # Full question text must survive task parsing unchanged so the login layer
    # can try its highest-priority exact match before normalized/semantic fallbacks.
    question = label if label.endswith(("?", "\uff1f")) else security_question_for_label(label)
    if question is None:
        raise ValueError(f"unknown security question label: {label!r}")
    if not answer:
        raise ValueError(f"security answer is empty for label: {label!r}")
    return question, answer


def clean_security_answer(value: str) -> str:
    """Normalize one plain positional answer without changing its letter case."""
    answer = value.strip()
    quote_pairs = {("'", "'"), ('"', '"'), ("\u2018", "\u2019"), ("\u201c", "\u201d")}
    while len(answer) >= 2 and (answer[0], answer[-1]) in quote_pairs:
        answer = answer[1:-1].strip()
    return answer


def security_answers_from_applicant(applicant: dict[str, Any]) -> dict[str, str]:
    """Accept either three ``label=answer`` values or three positional answers."""
    field_names = ("sex", "passport_number", "id_card")
    raw_answers = [first_value(applicant, field_name) for field_name in field_names]
    labeled = ["=" in value or "\uff1d" in value for value in raw_answers]
    if any(labeled) and not all(labeled):
        raise ValueError(
            "applicationData security answers must either all use label=answer "
            "or all use the plain three-answer format"
        )

    if not any(labeled):
        answers: dict[str, str] = {}
        for position, (field_name, raw_value) in enumerate(
            zip(field_names, raw_answers), start=1
        ):
            answer = clean_security_answer(raw_value)
            if not answer:
                raise ValueError(
                    f"applicationData.{field_name} positional security answer is empty"
                )
            answers[positional_security_answer_key(position)] = answer
        return answers

    answers: dict[str, str] = {}
    for field_name, raw_value in zip(field_names, raw_answers):
        try:
            question, answer = parse_security_answer_entry(raw_value)
        except ValueError as exc:
            raise ValueError(f"applicationData.{field_name} {exc}") from exc
        if question in answers:
            raise ValueError(
                f"applicationData contains a duplicate security question label in {field_name}"
            )
        answers[question] = answer
    return answers


def extract_records(payload: Any) -> list[dict[str, Any]]:
    """Accept common list/data/rows/records/result response envelopes."""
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


def looks_like_task_record(record: dict[str, Any]) -> bool:
    """Distinguish a task row from API status/message objects."""
    return bool(TASK_FIELD_NAMES.intersection(record))


def normalize_visa_type(value: str) -> str:
    """Normalize task visa labels used by matching and execution groups."""
    normalized = value.strip()
    if normalized.upper() in {"B1/B2", "B1B2"}:
        return "B1/B2"
    if normalized in SUPPORTED_B1_B2_TYPES:
        return "B1/B2"
    if normalized.upper() in {"F1", "F2"}:
        return normalized.upper()
    if normalized in {"留学", "留学F类", "学生", "学生签证"}:
        return "F1"
    raise ValueError(f"Unsupported visa type: {value!r}")


def load_execution_groups(raw: str | None = None) -> tuple[ExecutionGroup, ...]:
    """Expand one- and two-level JSON routing configuration into leaf groups."""
    text = EXECUTION_GROUPS_JSON if raw is None else str(raw or "")
    if not text.strip():
        return (ExecutionGroup("__all__", "全部任务"),)
    try:
        payload = json.loads(text)
    except json.JSONDecodeError as exc:
        raise ValueError("USVISA_EXECUTION_GROUPS_JSON must be valid JSON") from exc
    if not isinstance(payload, list):
        raise ValueError("USVISA_EXECUTION_GROUPS_JSON must be a JSON array")

    groups: list[ExecutionGroup] = []
    seen: set[str] = set()

    def online_account_limit(
        config: dict[str, Any],
        *,
        inherited: int = ONLINE_ACCOUNT_LIMIT,
        context: str,
    ) -> int:
        """Read one leaf worker's concurrent account limit."""
        if "online_account_limit" not in config:
            return inherited
        raw_limit = config.get("online_account_limit")
        try:
            numeric_limit = float(raw_limit)
        except (TypeError, ValueError) as exc:
            raise ValueError(
                f"{context} online_account_limit must be an integer"
            ) from exc
        if (
            not math.isfinite(numeric_limit)
            or not numeric_limit.is_integer()
            or numeric_limit < 1
        ):
            raise ValueError(
                f"{context} online_account_limit must be an integer of at least 1"
            )
        return int(numeric_limit)

    def worker_start_stagger_seconds(
        config: dict[str, Any],
        *,
        inherited: float | None = None,
        context: str,
    ) -> float | None:
        """Read the interval between initial worker starts in one group."""
        if "worker_start_stagger_seconds" in config:
            raw_stagger = config.get("worker_start_stagger_seconds")
            multiplier = 1.0
        elif "worker_start_stagger_minutes" in config:
            raw_stagger = config.get("worker_start_stagger_minutes")
            multiplier = 60.0
        else:
            return inherited
        try:
            seconds = float(raw_stagger) * multiplier
        except (TypeError, ValueError) as exc:
            raise ValueError(
                f"{context} worker-start stagger must be a number"
            ) from exc
        if not math.isfinite(seconds) or seconds < 0:
            raise ValueError(
                f"{context} worker-start stagger must be zero or greater"
            )
        return seconds

    def pause_seconds(
        config: dict[str, Any],
        *,
        inherited: float = 0.0,
        context: str,
    ) -> float:
        """Read an optional per-worker pause, allowing seconds or minutes."""
        if "task_end_pause_seconds" in config:
            raw_pause = config.get("task_end_pause_seconds")
            multiplier = 1.0
        elif "task_end_pause_minutes" in config:
            raw_pause = config.get("task_end_pause_minutes")
            multiplier = 60.0
        else:
            return inherited
        try:
            seconds = float(raw_pause) * multiplier
        except (TypeError, ValueError) as exc:
            raise ValueError(f"{context} task-end pause must be a number") from exc
        if not math.isfinite(seconds) or seconds < 0:
            raise ValueError(f"{context} task-end pause must be zero or greater")
        return seconds

    def active_ranges(
        config: dict[str, Any],
        *,
        inherited: tuple[tuple[int, int], ...] = (),
        context: str,
    ) -> tuple[tuple[int, int], ...]:
        """Read daily Beijing-time ranges such as 08:00-12:00."""
        if "active_time_ranges" in config:
            raw_ranges = config.get("active_time_ranges")
        elif "active_time_range" in config:
            raw_ranges = config.get("active_time_range")
        else:
            return inherited
        if isinstance(raw_ranges, str):
            raw_ranges = [raw_ranges]
        if not isinstance(raw_ranges, list) or not raw_ranges:
            raise ValueError(f"{context} active_time_ranges must be a non-empty array")

        parsed: list[tuple[int, int]] = []
        pattern = re.compile(
            r"^\s*(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})\s*$"
        )
        for raw_range in raw_ranges:
            match = pattern.fullmatch(str(raw_range))
            if match is None:
                raise ValueError(
                    f"{context} active time range must use HH:MM-HH:MM"
                )
            start_hour, start_minute, end_hour, end_minute = (
                int(value) for value in match.groups()
            )
            if (
                start_hour > 23
                or start_minute > 59
                or end_hour > 24
                or end_minute > 59
                or (end_hour == 24 and end_minute != 0)
            ):
                raise ValueError(f"{context} active time range is outside a valid day")
            start = start_hour * 60 + start_minute
            end = end_hour * 60 + end_minute
            if start == end:
                raise ValueError(f"{context} active time range cannot have equal endpoints")
            parsed.append((start, end))
        return tuple(parsed)

    for index, item in enumerate(payload, 1):
        if isinstance(item, str):
            center = normalize_center(item)
            name = center
            children = None
            parent_pause_seconds = 0.0
            parent_active_time_ranges: tuple[tuple[int, int], ...] = ()
            parent_online_account_limit = ONLINE_ACCOUNT_LIMIT
            parent_worker_start_stagger_seconds = None
        elif isinstance(item, dict):
            center = normalize_center(str(item.get("center") or item.get("name") or ""))
            name = str(item.get("name") or center).strip()
            children = item.get("children")
            parent_pause_seconds = pause_seconds(
                item,
                context=f"execution group {name or index!r}",
            )
            parent_active_time_ranges = active_ranges(
                item,
                context=f"execution group {name or index!r}",
            )
            parent_online_account_limit = online_account_limit(
                item,
                context=f"execution group {name or index!r}",
            )
            parent_worker_start_stagger_seconds = worker_start_stagger_seconds(
                item,
                context=f"execution group {name or index!r}",
            )
        else:
            raise ValueError(f"execution group {index} must be a string or object")
        if not center:
            raise ValueError(f"execution group {index} is missing center")

        if children is None:
            group = ExecutionGroup(
                f"center:{center}",
                name,
                center,
                task_end_pause_seconds=parent_pause_seconds,
                active_time_ranges=parent_active_time_ranges,
                online_account_limit=parent_online_account_limit,
                worker_start_stagger_seconds=parent_worker_start_stagger_seconds,
            )
            if group.key in seen:
                raise ValueError(f"duplicate execution group: {group.key}")
            groups.append(group)
            seen.add(group.key)
            continue
        if not isinstance(children, list) or not children:
            raise ValueError(f"execution group {center!r} children must be a non-empty array")

        for child_index, child in enumerate(children, 1):
            if isinstance(child, str):
                child_name = child.strip()
                visa_values: Any = [child_name]
                child_pause_seconds = parent_pause_seconds
                child_active_time_ranges = parent_active_time_ranges
                child_online_account_limit = parent_online_account_limit
                child_worker_start_stagger_seconds = (
                    parent_worker_start_stagger_seconds
                )
            elif isinstance(child, dict):
                child_name = str(child.get("name") or child.get("visa_class") or "").strip()
                visa_values = child.get("visa_classes", child.get("visa_class"))
                if isinstance(visa_values, str):
                    visa_values = [visa_values]
                child_pause_seconds = pause_seconds(
                    child,
                    inherited=parent_pause_seconds,
                    context=f"execution group {center!r} child {child_name or child_index!r}",
                )
                child_active_time_ranges = active_ranges(
                    child,
                    inherited=parent_active_time_ranges,
                    context=f"execution group {center!r} child {child_name or child_index!r}",
                )
                child_online_account_limit = online_account_limit(
                    child,
                    inherited=parent_online_account_limit,
                    context=f"execution group {center!r} child {child_name or child_index!r}",
                )
                child_worker_start_stagger_seconds = worker_start_stagger_seconds(
                    child,
                    inherited=parent_worker_start_stagger_seconds,
                    context=f"execution group {center!r} child {child_name or child_index!r}",
                )
            else:
                raise ValueError(
                    f"execution group {center!r} child {child_index} must be a string or object"
                )
            if not isinstance(visa_values, list) or not visa_values:
                raise ValueError(
                    f"execution group {center!r} child {child_index} is missing visa_classes"
                )
            visa_classes = tuple(dict.fromkeys(
                normalize_visa_type(str(value)) for value in visa_values if str(value).strip()
            ))
            if not visa_classes:
                raise ValueError(
                    f"execution group {center!r} child {child_index} has no visa classes"
                )
            child_label = child_name or "/".join(visa_classes)
            key = f"center:{center}|visa:{','.join(visa_classes)}"
            if key in seen:
                raise ValueError(f"duplicate execution group: {key}")
            groups.append(ExecutionGroup(
                key,
                f"{name}/{child_label}",
                center,
                visa_classes,
                child_pause_seconds,
                child_active_time_ranges,
                child_online_account_limit,
                child_worker_start_stagger_seconds,
            ))
            seen.add(key)

    if not groups:
        raise ValueError("USVISA_EXECUTION_GROUPS_JSON must contain at least one group")
    return tuple(groups)


def execution_group_for_task(
    task: UsVisaTask,
    groups: tuple[ExecutionGroup, ...],
) -> ExecutionGroup | None:
    """Resolve one task to its configured leaf, preserving center-only groups."""
    for group in groups:
        if group.matches(task):
            return group
    return None


def tasks_for_execution_group(
    tasks: list[UsVisaTask],
    group: ExecutionGroup,
) -> list[UsVisaTask]:
    """Return only tasks routed to one execution leaf."""
    return [task for task in tasks if group.matches(task)]


def normalize_reschedule_flag(value: Any) -> bool:
    """Read the user-confirmed mode: 1=new booking, 2=reschedule."""
    normalized = str(value or "1").strip()
    if normalized not in {"1", "2"}:
        raise ValueError("applicationData.phone must be 1 (schedule) or 2 (reschedule)")
    return normalized == "2"


def parse_json_list(value: Any, field_name: str) -> list[dict[str, Any]]:
    """Decode a server field that stores a JSON array as text."""
    if isinstance(value, list):
        items = value
    elif isinstance(value, str) and value.strip():
        try:
            items = json.loads(value)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid JSON in {field_name}") from exc
    else:
        items = []
    if not isinstance(items, list):
        raise ValueError(f"{field_name} must contain a JSON array")
    return [item for item in items if isinstance(item, dict)]


def primary_applicant(record: dict[str, Any]) -> dict[str, Any]:
    """Return the primary applicant embedded in applicationData."""
    applicants = parse_json_list(record.get("applicationData"), "applicationData")
    if not applicants:
        return {}
    for applicant in applicants:
        role = first_value(applicant, "role")
        if role in {"\u4e3b\u7533\u8bf7\u4eba", "primary", "Primary Applicant"}:
            return applicant
    return applicants[0]


def task_applicant_names(task: UsVisaTask) -> tuple[str, ...]:
    """Return applicant names from applicationData.full_name without duplicates."""
    names: list[str] = []
    for applicant in parse_json_list(task.record.get("applicationData"), "applicationData"):
        name = first_value(applicant, "full_name", "FullName")
        if name and name not in names:
            names.append(name)
    return tuple(names)


def task_applicant_display(task: UsVisaTask) -> str:
    """Return a readable applicant-name list for console and robot messages."""
    return "、".join(task_applicant_names(task)) or "未提供 full_name"


def compact_values(values: list[str], *, limit: int = 30) -> str:
    """Format a bounded, de-duplicated list for one robot message."""
    unique = list(dict.fromkeys(value for value in values if value))
    if not unique:
        return "无"
    visible = unique[:limit]
    suffix = f"（另有 {len(unique) - limit} 项）" if len(unique) > limit else ""
    return "、".join(visible) + suffix


def schedule_date_values(days: list[dict[str, Any]]) -> list[str]:
    """Extract YYYY-MM-DD date strings from schedule-day records."""
    return [str(item.get("Date") or "")[:10] for item in days if item.get("Date")]


def appointment_mode_name(is_reschedule: bool) -> str:
    """Return the stable machine-readable appointment mode."""
    return "reschedule" if is_reschedule else "schedule"


def appointment_mode_label(value: object) -> str:
    """Return a readable appointment mode for console and robot messages."""
    normalized = str(value or "").strip().casefold()
    if normalized == "reschedule":
        return "改约"
    if normalized == "schedule":
        return "新预约"
    return "自动识别中"


def cached_appointment_mode(task: UsVisaTask) -> str | None:
    """Read the last website-detected mode from the two-day account cache."""
    context = load_schedule_context(task)
    if context is None:
        return None
    return appointment_mode_name(bool(context.get("is_reschedule")))


def rate_limit_appointment_mode(exc: ScheduleRateLimited, task: UsVisaTask) -> str:
    """Resolve the mode active when a rate-limited request was sent."""
    detected = getattr(exc, "is_reschedule", None)
    if isinstance(detected, bool):
        return appointment_mode_name(detected)
    return cached_appointment_mode(task) or "unknown"


# ---------------------------------------------------------------------------
# 微信通知
# ---------------------------------------------------------------------------
_SIDE_EFFECT_EXECUTOR = ThreadPoolExecutor(
    max_workers=1,
    thread_name_prefix="usvisa-side-effects",
)
_SIDE_EFFECT_FUTURES: set[Future[Any]] = set()
_SIDE_EFFECT_FUTURES_LOCK = threading.Lock()


def submit_background_side_effect(
    job_name: str,
    task_id: str,
    action: Callable[..., Any],
    *args: Any,
    **kwargs: Any,
) -> Future[Any]:
    """Queue slow notification/state work on one shared background thread."""

    future = _SIDE_EFFECT_EXECUTOR.submit(action, *args, **kwargs)
    with _SIDE_EFFECT_FUTURES_LOCK:
        _SIDE_EFFECT_FUTURES.add(future)

    def completed(done: Future[Any]) -> None:
        with _SIDE_EFFECT_FUTURES_LOCK:
            _SIDE_EFFECT_FUTURES.discard(done)
        try:
            done.result()
        except Exception as exc:
            print(json.dumps({
                "status": "background_side_effect_failed",
                "job": job_name,
                "task_id": task_id,
                "error": f"{type(exc).__name__}: {exc}",
            }, ensure_ascii=False), flush=True)
        else:
            print(json.dumps({
                "status": "background_side_effect_completed",
                "job": job_name,
                "task_id": task_id,
            }, ensure_ascii=False), flush=True)

    future.add_done_callback(completed)
    print(json.dumps({
        "status": "background_side_effect_scheduled",
        "job": job_name,
        "task_id": task_id,
        "worker_count": 1,
        "booking_path_blocked": False,
    }, ensure_ascii=False), flush=True)
    return future


def send_wechat_text(webhook_url: str, content: str, *, event: str, task_id: str) -> bool:
    """Send one Enterprise WeChat robot message without interrupting task execution."""
    if not webhook_url:
        return False
    try:
        response = provider_requests.post(
            webhook_url,
            json={"msgtype": "text", "text": {"content": content}},
            timeout=WECHAT_WEBHOOK_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        payload = response.json()
        if int(payload.get("errcode", -1)) != 0:
            raise RuntimeError(
                f"Enterprise WeChat robot rejected the message: "
                f"errcode={payload.get('errcode')}, errmsg={payload.get('errmsg')}"
            )
        print(json.dumps({
            "status": "wechat_notification_sent",
            "event": event,
            "task_id": task_id,
        }, ensure_ascii=False))
        return True
    except Exception as exc:
        print(json.dumps({
            "status": "wechat_notification_failed",
            "event": event,
            "task_id": task_id,
            "error": f"{type(exc).__name__}: {exc}",
        }, ensure_ascii=False))
        return False


def query_notification_group_key(
    task: UsVisaTask,
    result: dict[str, Any],
) -> str:
    """Group queries by center, visa type and applicant count."""
    center = str(result.get("center") or task.center or "").strip()
    visa_class = str(result.get("visa_class") or task.visa_class or "").strip()
    applicant_count = max(
        1,
        len(parse_json_list(task.record.get("applicationData"), "applicationData")),
    )
    return json.dumps(
        [center, visa_class, applicant_count],
        ensure_ascii=False,
        separators=(",", ":"),
    )


def legacy_query_notification_group_key(
    task: UsVisaTask,
    result: dict[str, Any],
) -> str:
    """Return the pre-migration key that also contained appointment mode."""
    center = str(result.get("center") or task.center or "").strip()
    visa_class = str(result.get("visa_class") or task.visa_class or "").strip()
    appointment_mode = str(
        result.get("appointment_mode")
        or appointment_mode_name(bool(task.is_reschedule))
    ).strip().casefold()
    applicant_count = max(
        1,
        len(parse_json_list(task.record.get("applicationData"), "applicationData")),
    )
    return json.dumps(
        [center, visa_class, appointment_mode, applicant_count],
        ensure_ascii=False,
        separators=(",", ":"),
    )


def legacy_query_notification_keys_for_group(
    state: dict[str, str | None],
    group_key: str,
) -> list[str]:
    """Find persisted four-field keys belonging to one new three-field group."""
    try:
        center, visa_class, applicant_count = json.loads(group_key)
    except (TypeError, ValueError, json.JSONDecodeError):
        return []
    matches: list[str] = []
    for key in state:
        try:
            legacy = json.loads(key)
        except (TypeError, ValueError, json.JSONDecodeError):
            continue
        if (
            isinstance(legacy, list)
            and len(legacy) == 4
            and legacy[0] == center
            and legacy[1] == visa_class
            and legacy[3] == applicant_count
        ):
            matches.append(key)
    return matches


def earliest_schedule_date(result: dict[str, Any]) -> str | None:
    """Return the earliest YYYY-MM-DD date among all available schedule days."""
    dates = [
        value
        for value in schedule_date_values(result.get("all_schedule_days") or [])
        if value
    ]
    return min(dates) if dates else None


def query_notification_eligible(result: dict[str, Any]) -> bool:
    """Only a successful query containing an available date may change the baseline."""
    return (
        result.get("status") == "schedule_query_success"
        and earliest_schedule_date(result) is not None
    )


def load_query_notification_state(
    path: Path | None = None,
) -> dict[str, str | None]:
    """Read the last notified earliest date for every result group."""
    state_path = path or QUERY_NOTIFICATION_STATE_FILE
    if not state_path.exists():
        return {}
    try:
        payload = json.loads(state_path.read_text(encoding="utf-8"))
    except (OSError, ValueError, json.JSONDecodeError):
        return {}
    raw = payload.get("earliest_dates") if isinstance(payload, dict) else None
    if not isinstance(raw, dict):
        return {}
    return {
        str(key): value if isinstance(value, str) or value is None else None
        for key, value in raw.items()
    }


def save_query_notification_state(
    state: dict[str, str | None],
    path: Path | None = None,
) -> None:
    """Atomically persist the earliest date of the last successful notification."""
    state_path = path or QUERY_NOTIFICATION_STATE_FILE
    state_path.parent.mkdir(parents=True, exist_ok=True)
    temp_path = state_path.with_name(f".{state_path.name}.{os.getpid()}.tmp")
    temp_path.write_text(json.dumps({
        "version": 1,
        "updated_at": datetime.now(CHINA_TIMEZONE).isoformat(timespec="seconds"),
        "earliest_dates": state,
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(temp_path, state_path)


def notify_query_result(
    task: UsVisaTask,
    result: dict[str, Any],
    *,
    state_path: Path | None = None,
) -> bool:
    """Notify the query robot only when this group's earliest date changes."""
    with _QUERY_NOTIFICATION_LOCK:
        earliest_date = earliest_schedule_date(result)
        if not query_notification_eligible(result):
            reason = (
                "successful_query_has_no_available_date"
                if result.get("status") == "schedule_query_success"
                else "result_is_not_a_successful_query"
            )
            print(json.dumps({
                "status": "wechat_query_notification_skipped",
                "event": "schedule_query_result",
                "task_id": task.task_id,
                "reason": reason,
                "result_status": result.get("status"),
                "earliest_date": earliest_date,
                "unavailable_reason": result.get("unavailable_reason"),
            }, ensure_ascii=False))
            return False

        group_key = query_notification_group_key(task, result)
        state = load_query_notification_state(state_path)
        previous_date = state.get(group_key)
        is_first = group_key not in state
        legacy_keys = legacy_query_notification_keys_for_group(state, group_key)
        current_legacy_key = legacy_query_notification_group_key(task, result)
        if is_first and current_legacy_key in state:
            previous_date = state[current_legacy_key]
            is_first = False
        if not is_first and previous_date == earliest_date:
            if legacy_keys:
                state[group_key] = earliest_date
                for legacy_key in legacy_keys:
                    state.pop(legacy_key, None)
                try:
                    save_query_notification_state(state, state_path)
                except OSError as exc:
                    print(json.dumps({
                        "status": "wechat_query_notification_state_save_failed",
                        "task_id": task.task_id,
                        "error": f"{type(exc).__name__}: {exc}",
                        "migration": "legacy_mode_key_to_center_visa_headcount",
                    }, ensure_ascii=False))
            print(json.dumps({
                "status": "wechat_query_notification_skipped",
                "event": "schedule_query_result",
                "task_id": task.task_id,
                "group_key": group_key,
                "earliest_date": earliest_date,
                "reason": "earliest_date_unchanged",
            }, ensure_ascii=False))
            return False

        print(json.dumps({
            "status": "wechat_query_earliest_date_changed",
            "event": "schedule_query_result",
            "task_id": task.task_id,
            "group_key": group_key,
            "previous_earliest_date": previous_date,
            "earliest_date": earliest_date,
            "first_notification": is_first,
        }, ensure_ascii=False))

        available_days = result.get("all_schedule_days") or []
        available_dates = schedule_date_values(available_days)
        available_posts = [str(item) for item in (result.get("available_posts") or []) if item]
        reason = str(result.get("unavailable_reason_message") or "").strip()
        if reason:
            outcome = reason
        elif available_dates:
            outcome = f"查到 {len(available_dates)} 个可预约日期"
        else:
            outcome = "领馆位置查询完成，当前没有可预约日期"
        content = "\n".join([
            "【美国签证位置查询】",
            f"查询时间：{result.get('queried_at') or datetime.now(CHINA_TIMEZONE).isoformat(timespec='seconds')}",
            f"查询账户：{task.username}",
            f"查询申请人：{task_applicant_display(task)}",
            f"任务编号：{task.task_id}",
            f"查询位置：{result.get('post') or task.center}",
            f"可用领馆位置：{compact_values(available_posts)}",
            f"签证类型：{result.get('visa_class') or task.visa_class}",
            f"申请人数：{max(1, len(parse_json_list(task.record.get('applicationData'), 'applicationData')))}",
            f"预约类型：{appointment_mode_label(result.get('appointment_mode'))}",
            f"查询结果：{outcome}",
            f"最早可预约日期：{earliest_date}",
            f"上次通知最早日期：{previous_date or ('无' if not is_first else '首次查询')}",
            f"可预约日期：{compact_values(available_dates)}",
        ])
        sent = send_wechat_text(
            WECHAT_QUERY_WEBHOOK,
            content,
            event="schedule_query_result",
            task_id=task.task_id,
        )
        if sent:
            # Only a delivered notification becomes the new baseline, so a
            # transient robot failure is retried by the next query.
            state[group_key] = earliest_date
            for legacy_key in legacy_keys:
                state.pop(legacy_key, None)
            try:
                save_query_notification_state(state, state_path)
            except OSError as exc:
                print(json.dumps({
                    "status": "wechat_query_notification_state_save_failed",
                    "task_id": task.task_id,
                    "error": f"{type(exc).__name__}: {exc}",
                }, ensure_ascii=False))
        return sent


def notify_matching_task(
    query_task: UsVisaTask,
    matched_task: UsVisaTask,
    matched_days: list[dict[str, Any]],
) -> bool:
    """Send a target-date match with both the querying and matched applicants."""
    matched_dates = schedule_date_values(matched_days)
    matched_date_set = set(matched_dates)
    windows = [
        f"{window.date} {window.time_start}-{window.time_end}"
        for window in matched_task.target_schedule_windows
        if window.date in matched_date_set
    ]
    content = "\n".join([
        "【美国签证日期命中】",
        f"发现时间：{datetime.now(CHINA_TIMEZONE).isoformat(timespec='seconds')}",
        f"执行查询账户：{query_task.username}",
        f"执行查询申请人：{task_applicant_display(query_task)}",
        f"命中任务申请人：{task_applicant_display(matched_task)}",
        f"命中任务编号：{matched_task.task_id}",
        f"领馆位置：{matched_task.center}",
        f"签证类型：{matched_task.visa_class}",
        f"预约类型：{appointment_mode_label(cached_appointment_mode(matched_task))}",
        f"命中日期：{compact_values(matched_dates)}",
        f"任务要求时间（尚未查询实际时段）：{compact_values(windows)}",
    ])
    return send_wechat_text(
        WECHAT_ALERT_WEBHOOK,
        content,
        event="schedule_target_matched",
        task_id=matched_task.task_id,
    )


def notify_booking_success(task: UsVisaTask, result: dict[str, Any]) -> bool:
    """Send the applicant, appointment date and time after a successful booking."""
    content = "\n".join([
        "【美国签证预约成功】",
        f"申请人：{task_applicant_display(task)}",
        f"账户：{task.username}",
        f"任务编号：{task.task_id}",
        f"领馆位置：{task.center}",
        f"预约类型：{appointment_mode_label(result.get('appointment_mode'))}",
        f"预约日期：{result.get('date') or '未知'}",
        f"预约时间：{result.get('time') or '未知'}",
        f"成功时间：{datetime.now(CHINA_TIMEZONE).isoformat(timespec='seconds')}",
    ])
    return send_wechat_text(
        WECHAT_ALERT_WEBHOOK,
        content,
        event="appointment_success",
        task_id=task.task_id,
    )


def complete_booking_success_side_effects(
    task: UsVisaTask,
    result: dict[str, Any],
    *,
    notifications_enabled: bool,
) -> dict[str, Any]:
    """Notify and update the server after the website confirms the booking."""

    started = time.monotonic()
    print(json.dumps({
        "status": "booking_success_side_effects_started",
        "task_id": task.task_id,
        "worker": "usvisa-side-effects",
        "notification_enabled": notifications_enabled,
    }, ensure_ascii=False), flush=True)
    notification_sent = (
        notify_booking_success(task, result)
        if notifications_enabled
        else False
    )
    server_update: dict[str, Any] | None = None
    server_update_error: str | None = None
    try:
        server_update = update_booking_success(task)
    except Exception as exc:
        server_update_error = f"{type(exc).__name__}: {exc}"
        print(json.dumps({
            "status": "server_booking_status_update_background_failed",
            "task_id": task.task_id,
            "error": server_update_error,
        }, ensure_ascii=False), flush=True)
    output = {
        "notification_sent": notification_sent,
        "server_update": server_update,
        "server_update_error": server_update_error,
        "elapsed_seconds": round(time.monotonic() - started, 3),
    }
    print(json.dumps({
        "status": "booking_success_side_effects_completed",
        "task_id": task.task_id,
        **output,
    }, ensure_ascii=False, default=str), flush=True)
    return output


def notify_account_rate_limited(
    task: UsVisaTask,
    *,
    stage: str,
    retry_after_seconds: float,
    cooldown_seconds: float,
    cooldown_until: str,
    exit_ip: str | None,
    appointment_mode: str,
) -> bool:
    """Send an HTTP 429 account alert to the US-visa error group."""
    stage_labels = {
        "query": "查询日期",
        "prelogin": "预登录",
        "booking": "查询时段或提交预约",
    }
    content = "\n".join([
        "【美国签证账户 HTTP 429 限流】",
        f"发生时间：{datetime.now(CHINA_TIMEZONE).isoformat(timespec='seconds')}",
        f"账户：{task.username}",
        f"申请人：{task_applicant_display(task)}",
        f"任务编号：{task.task_id}",
        f"发生阶段：{stage_labels.get(stage, stage)}",
        f"预约类型：{appointment_mode_label(appointment_mode)}",
        f"领馆位置：{task.center}",
        f"签证类型：{task.visa_class}",
        f"出口 IP：{exit_ip or task_exit_ip(task) or '未知'}",
        f"网站 Retry-After：{int(retry_after_seconds)} 秒",
        f"系统冷却：{int(cooldown_seconds)} 秒",
        f"恢复时间：{cooldown_until}",
        "处理结果：冷却期间跳过该账户，请重点关注此账户。",
    ])
    return send_wechat_text(
        WECHAT_ERROR_WEBHOOK,
        content,
        event="account_http_429",
        task_id=task.task_id,
    )


def notify_schedule_page_error(
    task: UsVisaTask,
    *,
    stage: str,
    error: SchedulePageError,
    cooldown_seconds: float,
    cooldown_until: str,
    exit_ip: str | None = None,
) -> bool:
    """把申请人未加载、排期业务弹窗和 HTTP 500 发到美国签证报错群。"""
    stage_labels = {
        "query": "查询日期",
        "booking": "查询时段或提交预约",
    }
    error_labels = {
        "applicant_state_unavailable": "排期页未加载申请人，网站提示当前状态不能调度",
        "applicant_not_loaded": "排期页已有 primaryId，但申请人姓名没有显示",
        "schedule_alert": "排期页出现业务错误弹窗",
        "http_500": "排期页面或预约接口返回 HTTP 500",
    }
    content_lines = [
        "【美国签证排期页面异常】",
        f"发生时间：{datetime.now(CHINA_TIMEZONE).isoformat(timespec='seconds')}",
        f"账户：{task.username}",
        f"申请人：{task_applicant_display(task)}",
        f"任务编号：{task.task_id}",
        f"发生阶段：{stage_labels.get(stage, stage)}",
        f"异常类型：{error_labels.get(error.kind, error.kind)}",
        f"预约类型：{appointment_mode_label(appointment_mode_name(task.is_reschedule))}",
        f"领馆位置：{task.center}",
        f"签证类型：{task.visa_class}",
        f"出口 IP：{exit_ip or task_exit_ip(task) or '未知'}",
    ]
    if error.error_id:
        content_lines.append(f"网站错误 ID：{error.error_id}")
    content_lines.extend([
        f"网站提示：{error}",
        f"系统冷却：{int(cooldown_seconds)} 秒",
        f"恢复时间：{cooldown_until}",
        "处理结果：停止当前任务，关闭并删除当前浏览器和代理环境；冷却期间跳过该账户。",
    ])
    return send_wechat_text(
        WECHAT_ERROR_WEBHOOK,
        "\n".join(content_lines),
        event="schedule_page_error",
        task_id=task.task_id,
    )


def is_account_automation_block_error(error: object) -> bool:
    """Return whether B2C explicitly rejected the account for automation use."""
    message = str(error or "").casefold()
    return (
        "login not allowed for your account at this moment" in message
        or "prohibited use of automation" in message
        or ("temporarily blocked" in message and "automation" in message)
    )


def login_failure_details(error: object) -> tuple[str, str]:
    """Return a concise Chinese reason and operator note for a login failure."""
    message = str(error or "").strip()
    folded = message.casefold()
    error_name = type(error).__name__ if error is not None else "UnknownError"

    if is_account_automation_block_error(error):
        return (
            "账户因自动化使用被临时限制",
            "网站明确提示该账户因自动化使用被临时限制，请重点关注该账户。",
        )
    if (
        "answers did not match" in folded
        or "security answers did not match" in folded
        or "security answer is incorrect" in folded
        or "incorrect security answer" in folded
    ):
        return (
            "密保答案不匹配",
            "网站明确拒绝了当前密保答案，请核对该账户保存的问题原文和对应答案。",
        )
    if (
        "missing answer for security question" in folded
        or "no answer configured for question" in folded
        or "security-question response fields were not found" in folded
    ):
        return (
            "缺少密保答案或未识别密保问题",
            "请补充该账户当前安全问题的答案，或检查问题原文映射。",
        )
    if any(fragment in folded for fragment in (
        "invalid username or password",
        "incorrect username or password",
        "invalid credentials",
        "incorrect password",
        "wrong password",
    )):
        return (
            "账号或密码校验失败",
            "请核对该账户的用户名、密码以及网站是否要求重置密码。",
        )
    if isinstance(error, TimeoutError) or "timeout" in folded or "timed out" in folded:
        return (
            "登录超时",
            "登录流程在超时时间内没有完成，请检查当前代理、页面状态和网站响应。",
        )
    if any(fragment in folded for fragment in (
        "err_proxy_connection_failed",
        "proxy connection failed",
        "connection refused",
        "connection reset",
        "name not resolved",
    )):
        return (
            "登录网络或代理连接失败",
            "请检查当前代理节点、出口网络以及浏览器环境连接状态。",
        )
    if "cloudflare" in folded or "cf_clearance" in folded:
        return (
            "Cloudflare 登录前置验证失败",
            "请检查当前代理出口与 Cloudflare 验证状态。",
        )
    return (
        f"登录异常（{error_name}）",
        "请根据网站原始错误检查账户资料、代理网络和当前登录页面状态。",
    )


def notify_account_login_failed(
    task: UsVisaTask,
    *,
    stage: str,
    error: object,
    exit_ip: str | None = None,
) -> bool:
    """Send every non-automation login failure to the US-visa error group."""
    stage_labels = {
        "login": "账户登录",
        "prelogin": "预登录",
        "query": "查询前登录",
        "booking": "命中日期后的登录预约",
    }
    failure_type, operator_note = login_failure_details(error)
    resolved_exit_ip = exit_ip or task_exit_ip(task) or "未知"
    raw_error = f"{type(error).__name__}: {error}".strip()
    if len(raw_error) > 800:
        raw_error = f"{raw_error[:797]}..."
    content = "\n".join([
        "【美国签证账户登录失败】",
        f"发生时间：{datetime.now(CHINA_TIMEZONE).isoformat(timespec='seconds')}",
        f"账户：{task.username}",
        f"申请人：{task_applicant_display(task)}",
        f"任务编号：{task.task_id}",
        f"登录阶段：{stage_labels.get(stage, stage)}",
        f"失败类型：{failure_type}",
        f"预约类型：{appointment_mode_label(appointment_mode_name(task.is_reschedule))}",
        f"领馆位置：{task.center}",
        f"签证类型：{task.visa_class}",
        f"出口 IP：{resolved_exit_ip}",
        f"失败原因：{raw_error}",
        f"备注：{operator_note}",
        "后续处理：继续沿用现有失败暂停、环境清理和任务轮换规则。",
    ])
    return send_wechat_text(
        WECHAT_ERROR_WEBHOOK,
        content,
        event="account_login_failed",
        task_id=task.task_id,
    )


def notify_account_automation_blocked(
    task: UsVisaTask,
    *,
    error: object,
    exit_ip: str | None = None,
) -> bool:
    """Send an account automation-block alert to the US-visa error group."""
    resolved_exit_ip = exit_ip or task_exit_ip(task) or "\u672a\u77e5"
    content = "\n".join([
        "\u3010\u7f8e\u56fd\u7b7e\u8bc1\u8d26\u6237\u81ea\u52a8\u5316\u5c01\u7981\u63d0\u9192\u3011",
        f"\u53d1\u751f\u65f6\u95f4\uff1a{datetime.now(CHINA_TIMEZONE).isoformat(timespec='seconds')}",
        f"\u8d26\u6237\uff1a{task.username}",
        f"\u7533\u8bf7\u4eba\uff1a{task_applicant_display(task)}",
        f"\u4efb\u52a1\u7f16\u53f7\uff1a{task.task_id}",
        f"\u9886\u9986\u4f4d\u7f6e\uff1a{task.center}",
        f"\u7b7e\u8bc1\u7c7b\u578b\uff1a{task.visa_class}",
        f"\u9884\u7ea6\u7c7b\u578b\uff1a{appointment_mode_label(appointment_mode_name(task.is_reschedule))}",
        f"\u51fa\u53e3 IP\uff1a{resolved_exit_ip}",
        f"\u7f51\u7ad9\u63d0\u793a\uff1a{error}",
        "\u5907\u6ce8\uff1a\u8fd9\u4e2a\u8d26\u6237\u56e0\u81ea\u52a8\u5316\u88ab\u5c01\u4e86\uff0c\u8bf7\u91cd\u70b9\u5173\u6ce8\u3002",
    ])
    return send_wechat_text(
        WECHAT_ERROR_WEBHOOK,
        content,
        event="account_automation_blocked",
        task_id=task.task_id,
    )


# ---------------------------------------------------------------------------
# 日期范围、时间范围与预约匹配
# ---------------------------------------------------------------------------
def normalize_center(value: str) -> str:
    """Convert values such as Guangzhou_guangzhou to the displayed city name."""
    return value.split("_", 1)[0].strip()


def parse_booking_windows(record: dict[str, Any]) -> tuple[BookingWindow, ...]:
    """Parse every bookData interval as an inclusive date range."""
    windows: list[BookingWindow] = []
    for index, item in enumerate(parse_json_list(record.get("bookData"), "bookData"), 1):
        start_value = first_value(item, "start_time")
        end_value = first_value(item, "end_time")
        if not start_value or not end_value:
            raise ValueError(f"bookData item {index} is missing start_time or end_time")
        try:
            start_date = date.fromisoformat(start_value)
            end_date = date.fromisoformat(end_value)
        except ValueError as exc:
            raise ValueError(f"bookData item {index} dates must use YYYY-MM-DD") from exc
        if start_date > end_date:
            raise ValueError(f"bookData item {index} start_time is after end_time")
        time_start = first_value(item, "time_start")
        time_end = first_value(item, "time_end")
        if not time_start or not time_end:
            raise ValueError(f"bookData item {index} is missing time_start or time_end")
        try:
            parsed_time_start = clock_time.fromisoformat(time_start)
            parsed_time_end = clock_time.fromisoformat(time_end)
        except ValueError as exc:
            raise ValueError(f"bookData item {index} times must use HH:MM") from exc
        if parsed_time_start > parsed_time_end:
            raise ValueError(f"bookData item {index} time_start is after time_end")
        windows.append(BookingWindow(
            start_date=start_date,
            end_date=end_date,
            start_time=parsed_time_start.strftime("%H:%M"),
            end_time=parsed_time_end.strftime("%H:%M"),
        ))
    return tuple(windows)


def expand_booking_dates(windows: tuple[BookingWindow, ...]) -> tuple[str, ...]:
    """Generate the exact inclusive target dates owned by one task."""
    generated: set[date] = set()
    for window in windows:
        current = window.start_date
        while current <= window.end_date:
            generated.add(current)
            current += timedelta(days=1)
    return tuple(item.isoformat() for item in sorted(generated))


def expand_daily_booking_windows(
    windows: tuple[BookingWindow, ...],
) -> tuple[DailyBookingWindow, ...]:
    """Expand ranges into one date-and-time-window entry per task day."""
    generated: dict[tuple[str, str, str], DailyBookingWindow] = {}
    for window in windows:
        current = window.start_date
        while current <= window.end_date:
            item = DailyBookingWindow(
                date=current.isoformat(),
                time_start=window.start_time,
                time_end=window.end_time,
            )
            generated[(item.date, item.time_start, item.time_end)] = item
            current += timedelta(days=1)
    return tuple(generated[key] for key in sorted(generated))


def filter_schedule_days(
    days: list[dict[str, Any]],
    target_dates: tuple[str, ...],
) -> list[dict[str, Any]]:
    """Keep days whose YYYY-MM-DD value exactly matches this task's generated dates."""
    if not target_dates:
        return days
    wanted = set(target_dates)
    matched: list[dict[str, Any]] = []
    for item in days:
        raw_value = str(item.get("Date") or item.get("date") or "").strip()
        if raw_value[:10] in wanted:
            matched.append(item)
    return matched


# ---------------------------------------------------------------------------
# 账户级暂停、冷却与一次性日期 Token
# ---------------------------------------------------------------------------
def task_pause_key(task: UsVisaTask) -> str:
    """Return the stable key shared by every task belonging to one account."""
    return hashlib.sha256(task.username.casefold().encode("utf-8")).hexdigest()


def save_live_schedule_context(task: UsVisaTask, schedule: dict[str, Any]) -> None:
    """Keep the current account's fresh date token in memory for immediate booking."""
    if not schedule.get("token") or not schedule.get("appd"):
        return
    with _LIVE_SCHEDULE_LOCK:
        _LIVE_SCHEDULE_CONTEXTS[task_pause_key(task)] = schedule


def take_live_schedule_context(task: UsVisaTask) -> dict[str, Any] | None:
    """Consume the just-queried schedule context so its token is never reused later."""
    with _LIVE_SCHEDULE_LOCK:
        return _LIVE_SCHEDULE_CONTEXTS.pop(task_pause_key(task), None)


def load_account_cooldowns(
    path: Path | None = None,
    *,
    now_timestamp: float | None = None,
) -> dict[str, dict[str, Any]]:
    """Load restart-safe login/query cooldowns and discard expired entries."""
    state_path = path or (TASK_ENVIRONMENT_DIR / "account_cooldowns.json")
    current = time.time() if now_timestamp is None else now_timestamp
    if not state_path.exists():
        return {}
    try:
        payload = json.loads(state_path.read_text(encoding="utf-8"))
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        return {}
    raw_items = payload.get("accounts") if isinstance(payload, dict) else None
    if not isinstance(raw_items, dict):
        return {}
    active: dict[str, dict[str, Any]] = {}
    for key, value in raw_items.items():
        if not isinstance(value, dict):
            continue
        try:
            deadline = float(value.get("deadline", 0.0))
        except (TypeError, ValueError):
            continue
        if not math.isfinite(deadline) or deadline <= current:
            continue
        active[str(key)] = {**value, "deadline": deadline}
    return active


def save_account_cooldowns(
    cooldowns: dict[str, dict[str, Any]],
    path: Path | None = None,
) -> None:
    """Persist account cooldowns so a restart does not retry a limited account."""
    state_path = path or (TASK_ENVIRONMENT_DIR / "account_cooldowns.json")
    state_path.parent.mkdir(parents=True, exist_ok=True)
    state_path.write_text(json.dumps({
        "updated_at": datetime.now(CHINA_TIMEZONE).isoformat(timespec="seconds"),
        "accounts": cooldowns,
    }, ensure_ascii=False, indent=2), encoding="utf-8")


def account_cooldown_remaining(
    cooldowns: dict[str, dict[str, Any]],
    account_key: str,
    *,
    now_timestamp: float | None = None,
) -> float:
    """Return one account's remaining cooldown and remove it after expiry."""
    item = cooldowns.get(account_key)
    if not isinstance(item, dict):
        return 0.0
    current = time.time() if now_timestamp is None else now_timestamp
    try:
        remaining = float(item.get("deadline", 0.0)) - current
    except (TypeError, ValueError):
        remaining = 0.0
    if remaining <= 0:
        cooldowns.pop(account_key, None)
        return 0.0
    return remaining


def task_exit_ip(task: UsVisaTask) -> str | None:
    """Read the public exit IP recorded for the task's current network binding."""
    try:
        payload = json.loads(task.vpn_state_file.read_text(encoding="utf-8"))
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        return None
    value = str(payload.get("exit_ip") or "").strip()
    return value or None


def set_account_cooldown(
    task: UsVisaTask,
    cooldowns: dict[str, dict[str, Any]],
    seconds: float,
    *,
    reason: str,
    retry_after_seconds: float | None = None,
    path: Path | None = None,
    now_timestamp: float | None = None,
) -> dict[str, Any]:
    """Pause one account, retaining the longest current deadline and exit IP."""
    current = time.time() if now_timestamp is None else now_timestamp
    duration = max(1.0, float(seconds))
    key = task_pause_key(task)
    existing = cooldowns.get(key) or {}
    deadline = max(float(existing.get("deadline", 0.0)), current + duration)
    item = {
        "deadline": deadline,
        "reason": reason,
        "task_id": task.task_id,
        "exit_ip": task_exit_ip(task),
        "retry_after_seconds": retry_after_seconds,
        "created_at": current,
    }
    cooldowns[key] = item
    save_account_cooldowns(cooldowns, path=path)
    return item


def remove_task_from_collection(tasks: list[UsVisaTask], task_id: str) -> int:
    """Remove every in-memory record for one successfully booked task ID."""
    original_count = len(tasks)
    tasks[:] = [task for task in tasks if task.task_id != task_id]
    return original_count - len(tasks)


# ---------------------------------------------------------------------------
# 调度时间、登录会话与账户硬生命周期
# ---------------------------------------------------------------------------
def query_interval_seconds(task_count: int | None = None) -> float:
    """Return one account's complete query interval with plus/minus jitter."""
    del task_count  # Kept for compatibility with older callers and tests.
    jitter_milliseconds = max(0, int(ACCOUNT_QUERY_JITTER_SECONDS * 1000))
    jitter = (
        (
            secrets.randbelow(jitter_milliseconds * 2 + 1)
            - jitter_milliseconds
        )
        / 1000
        if jitter_milliseconds
        else 0.0
    )
    return max(0.0, ACCOUNT_QUERY_INTERVAL_SECONDS + jitter)


def aggregate_query_spacing_seconds(online_count: int | None = None) -> float:
    """Return the approximate spacing between evenly staggered online slots."""
    count = ONLINE_ACCOUNT_LIMIT if online_count is None else online_count
    return ACCOUNT_QUERY_INTERVAL_SECONDS / max(1, count)


def slot_query_stagger_seconds(
    slot_index: int,
    online_count: int | None = None,
) -> float:
    """Return one slot's initial offset within the shared account interval."""
    count = max(1, ONLINE_ACCOUNT_LIMIT if online_count is None else online_count)
    normalized_index = max(1, min(slot_index, count))
    return (normalized_index - 1) * aggregate_query_spacing_seconds(count)


def worker_start_delay_seconds(
    group_slot_index: int,
    stagger_seconds: float,
) -> float:
    """Return the initial delay for one numbered worker inside its group."""
    return max(0, int(group_slot_index) - 1) * max(0.0, float(stagger_seconds))


def session_started_at(path: Path) -> float | None:
    """优先读取会话文件内的 created_at，旧文件则回退使用修改时间。"""

    if not path.exists():
        return None
    try:
        payload = json.loads(path.read_text(encoding='utf-8'))
        created_at = float(payload.get('created_at'))
        if math.isfinite(created_at) and created_at > 0:
            return created_at
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        pass
    return path.stat().st_mtime


def session_remaining_seconds(path: Path, now_timestamp: float | None = None) -> float:
    """Return how many seconds remain in one account login reuse window."""
    started_at = session_started_at(path)
    if started_at is None:
        return 0.0
    current = time.time() if now_timestamp is None else now_timestamp
    return max(0.0, LOGIN_TTL_SECONDS - (current - started_at))


def session_lifecycle_log_fields(path: Path) -> dict[str, Any]:
    """生成便于日志输出的登录开始、过期时间和有效期字段。"""

    started_at = session_started_at(path)
    if started_at is None:
        return {'login_started_at': None, 'login_expires_at': None}
    expires_at = started_at + LOGIN_TTL_SECONDS
    return {
        'login_started_at': datetime.fromtimestamp(
            started_at, CHINA_TIMEZONE
        ).isoformat(timespec='seconds'),
        'login_expires_at': datetime.fromtimestamp(
            expires_at, CHINA_TIMEZONE
        ).isoformat(timespec='seconds'),
        'login_ttl_seconds': int(LOGIN_TTL_SECONDS),
    }


def account_lifecycle_started_at(task: UsVisaTask) -> float | None:
    """读取账户本轮固定生命周期的开始时间。"""

    path = task.account_lifecycle_file
    if not path.exists():
        return None
    try:
        payload = json.loads(path.read_text(encoding='utf-8'))
        started_at = float(payload.get('started_at'))
        if math.isfinite(started_at) and started_at > 0:
            return started_at
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        pass
    return None


def ensure_account_lifecycle_started(task: UsVisaTask) -> float:
    """仅在 20 分钟窗口过期时开启新周期并清零查询额度。

    窗口起点只由 account_lifecycles/<账户hash>.json 决定，不再依赖
    session 文件的 created_at；环境销毁、重新登录都不重置窗口。
    """

    existing = account_lifecycle_started_at(task)
    if existing is not None and time.time() - existing < LOGIN_TTL_SECONDS:
        return existing
    started_at = time.time()
    path = task.account_lifecycle_file
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix('.tmp')
    temporary.write_text(json.dumps({
        'started_at': started_at,
        'username_hash': task_pause_key(task),
        'query_count': 0,
    }, ensure_ascii=False, indent=2), encoding='utf-8')
    temporary.replace(path)
    return started_at






    # """首次登录时记录生命周期起点，后续重新登录仍沿用原起点。"""
    #
    # existing = account_lifecycle_started_at(task)
    # if existing is not None:
    #     return existing
    # started_at = session_started_at(task.session_file) or time.time()
    # path = task.account_lifecycle_file
    # path.parent.mkdir(parents=True, exist_ok=True)
    # path.write_text(json.dumps({
    #     'started_at': started_at,
    #     'username_hash': task_pause_key(task),
    #     'query_count': 0,
    # }, ensure_ascii=False, indent=2), encoding='utf-8')
    # return started_at


def account_lifecycle_query_count(task: UsVisaTask) -> int:
    """Return completed date queries in the account's current hard lifecycle."""

    path = task.account_lifecycle_file
    if not path.exists():
        return 0
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
        return max(0, int(payload.get("query_count", 0)))
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        return 0


def increment_account_lifecycle_query_count(task: UsVisaTask) -> int:
    """Persist one completed date query without resetting the lifecycle start."""

    started_at = ensure_account_lifecycle_started(task)
    path = task.account_lifecycle_file
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        payload = {}
    try:
        previous_query_count = max(0, int(payload.get("query_count", 0)))
    except (TypeError, ValueError):
        previous_query_count = 0
    query_count = previous_query_count + 1
    payload.update({
        "started_at": started_at,
        "username_hash": task_pause_key(task),
        "query_count": query_count,
    })
    temporary = path.with_suffix(".tmp")
    temporary.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    temporary.replace(path)
    return query_count


def account_lifecycle_query_limit_reached(task: UsVisaTask) -> bool:

    """Return whether this account must rotate before another date query."""

    started_at = account_lifecycle_started_at(task)
    if started_at is None or time.time() - started_at >= LOGIN_TTL_SECONDS:
        return False
    return (
        account_lifecycle_query_count(task)
        >= MAX_QUERIES_PER_ACCOUNT_LIFECYCLE
    )
    # """Return whether this account must rotate before another date query."""
    #
    # return (
    #     account_lifecycle_query_count(task)
    #     >= MAX_QUERIES_PER_ACCOUNT_LIFECYCLE
    # )


def account_lifecycle_remaining_seconds(
    task: UsVisaTask,
    now_timestamp: float | None = None,
) -> float:
    """返回账户本轮硬生命周期剩余秒数。"""

    started_at = account_lifecycle_started_at(task)
    if started_at is None:
        return 0.0
    current = time.time() if now_timestamp is None else now_timestamp
    return max(0.0, LOGIN_TTL_SECONDS - (current - started_at))


def account_lifecycle_timeout_seconds(
    task: UsVisaTask,
    requested_timeout: float,
) -> float:
    """Clamp a blocking browser wait to this account cycle's hard deadline."""
    started_at = account_lifecycle_started_at(task)
    if started_at is None:
        return max(0.1, float(requested_timeout))
    remaining = account_lifecycle_remaining_seconds(task)
    if remaining <= 0:
        raise TimeoutError("Account lifecycle expired before the browser operation started")
    return max(0.1, min(float(requested_timeout), remaining))


def account_lifecycle_log_fields(task: UsVisaTask) -> dict[str, Any]:
    """生成账户轮换日志所需的开始、过期时间字段。"""

    started_at = account_lifecycle_started_at(task)
    if started_at is None:
        return {'account_started_at': None, 'account_expires_at': None}
    return {
        'account_started_at': datetime.fromtimestamp(
            started_at, CHINA_TIMEZONE
        ).isoformat(timespec='seconds'),
        'account_expires_at': datetime.fromtimestamp(
            started_at + LOGIN_TTL_SECONDS, CHINA_TIMEZONE
        ).isoformat(timespec='seconds'),
        'account_lifecycle_ttl_seconds': int(LOGIN_TTL_SECONDS),
        'account_lifecycle_query_count': account_lifecycle_query_count(task),
        'account_lifecycle_query_limit': MAX_QUERIES_PER_ACCOUNT_LIFECYCLE,
    }


def clear_account_lifecycle(task: UsVisaTask) -> None:
    """账户退休或环境销毁后保留 20 分钟窗口与查询额度。

    额度只能由 started_at + LOGIN_TTL_SECONDS 决定。环境销毁不得清零，
    否则同一账户在同一轮周期内可以反复拿到 3 次额度。
    """

    return

    # """账户退休或环境销毁后清除生命周期状态。"""
    #
    # task.account_lifecycle_file.unlink(missing_ok=True)


def recycle_expired_account_cycle(task: UsVisaTask) -> bool:
    """在独立预约线程启动前回收该账号遗留的过期环境。

    共享日期命中的账号可能没有占用查询槽位，因此不会经过 activate_slot() 的
    过期检查。这里统一清理旧浏览器、旧代理和旧会话，避免新环境创建后仍被旧的
    account_lifecycle.json 立即判定为过期。
    """

    started_at = account_lifecycle_started_at(task)
    if started_at is None or account_lifecycle_remaining_seconds(task) > 0:
        return False
    cleanup_error: str | None = None
    try:
        retire_account_environment(task)
    except Exception as exc:
        cleanup_error = f"{type(exc).__name__}: {exc}"
        invalidate_account_sessions(task)
        clear_account_lifecycle(task)
    # 旧周期已经结束且旧环境已回收：必须为即将创建的新环境开启新的生命周期
    # 窗口，否则预登录/登录链路在 bootstrap_session 阶段会被
    # account_lifecycle_timeout_seconds 的硬 deadline 直接拦截（还没发起请求）。
    # 旧周期已过期，因此这里不会放大同一轮周期的查询额度。
    new_started_at: float | None = None
    try:
        new_started_at = ensure_account_lifecycle_started(task)
    except Exception as exc:
        cleanup_error = cleanup_error or f"{type(exc).__name__}: {exc}"
    print(json.dumps({
        "status": "expired_account_cycle_recycled_before_booking",
        "task_id": task.task_id,
        "center": task.center,
        "visa_class": task.visa_class,
        "previous_started_at": datetime.fromtimestamp(
            started_at, CHINA_TIMEZONE
        ).isoformat(timespec="seconds"),
        "new_lifecycle_started_at": (
            datetime.fromtimestamp(
                new_started_at, CHINA_TIMEZONE
            ).isoformat(timespec="seconds")
            if new_started_at is not None
            else None
        ),
        "cleanup_error": cleanup_error,
        "next_action": "create_fresh_environment_for_same_task",
    }, ensure_ascii=False))
    return True


def inside_active_window(now: datetime | None = None) -> bool:
    """Return whether Beijing time is inside the configured same-day window."""
    current = now or datetime.now(CHINA_TIMEZONE)
    return ACTIVE_START_HOUR <= current.hour < ACTIVE_END_HOUR


def seconds_until_active_window(now: datetime | None = None) -> float:
    """Return seconds until the next configured start time in Beijing."""
    current = now or datetime.now(CHINA_TIMEZONE)
    start_today = current.replace(
        hour=ACTIVE_START_HOUR, minute=0, second=0, microsecond=0
    )
    if current < start_today:
        target = start_today
    else:
        target = start_today + timedelta(days=1)
    return max(0.0, (target - current).total_seconds())


def seconds_until_active_window_end(now: datetime | None = None) -> float:
    """Return seconds remaining before today's configured stop time."""
    current = now or datetime.now(CHINA_TIMEZONE)
    if ACTIVE_END_HOUR == 24:
        end_today = current.replace(hour=0, minute=0, second=0, microsecond=0) + timedelta(
            days=1
        )
    else:
        end_today = current.replace(
            hour=ACTIVE_END_HOUR, minute=0, second=0, microsecond=0
        )
    return max(0.0, (end_today - current).total_seconds())


def execution_group_time_range_labels(group: ExecutionGroup) -> list[str]:
    """Return readable configured ranges, or the global fallback range."""
    ranges = group.active_time_ranges or ((
        ACTIVE_START_HOUR * 60,
        ACTIVE_END_HOUR * 60,
    ),)

    def label(value: int) -> str:
        if value == 24 * 60:
            return "24:00"
        return f"{value // 60:02d}:{value % 60:02d}"

    return [f"{label(start)}-{label(end)}" for start, end in ranges]


def _execution_group_intervals(
    group: ExecutionGroup,
    now: datetime,
) -> list[tuple[datetime, datetime]]:
    """Build nearby concrete intervals for configured ranges, including overnight ranges."""
    midnight = now.astimezone(CHINA_TIMEZONE).replace(
        hour=0,
        minute=0,
        second=0,
        microsecond=0,
    )
    intervals: list[tuple[datetime, datetime]] = []
    for day_offset in (-1, 0, 1, 2):
        day = midnight + timedelta(days=day_offset)
        for start_minute, end_minute in group.active_time_ranges:
            start = day + timedelta(minutes=start_minute)
            if end_minute > start_minute:
                end = day + timedelta(minutes=end_minute)
            else:
                end = day + timedelta(days=1, minutes=end_minute)
            intervals.append((start, end))
    return intervals


def execution_group_is_active(
    group: ExecutionGroup,
    now: datetime | None = None,
) -> bool:
    """Return whether one worker may execute tasks at the current Beijing time."""
    current = now or datetime.now(CHINA_TIMEZONE)
    if not group.active_time_ranges:
        return inside_active_window(current)
    return any(
        start <= current < end
        for start, end in _execution_group_intervals(group, current)
    )


def seconds_until_execution_group_active(
    group: ExecutionGroup,
    now: datetime | None = None,
) -> float:
    """Return seconds until this worker's next configured execution window."""
    current = now or datetime.now(CHINA_TIMEZONE)
    if not group.active_time_ranges:
        return 0.0 if inside_active_window(current) else seconds_until_active_window(current)
    intervals = _execution_group_intervals(group, current)
    if any(start <= current < end for start, end in intervals):
        return 0.0
    future_starts = [start for start, _ in intervals if start > current]
    return max(0.0, (min(future_starts) - current).total_seconds())


def seconds_until_execution_group_inactive(
    group: ExecutionGroup,
    now: datetime | None = None,
) -> float:
    """Return seconds remaining in this worker's current execution window."""
    current = now or datetime.now(CHINA_TIMEZONE)
    if not group.active_time_ranges:
        return seconds_until_active_window_end(current)
    active_ends = [
        end
        for start, end in _execution_group_intervals(group, current)
        if start <= current < end
    ]
    if not active_ends:
        return 0.0
    return max(0.0, (min(active_ends) - current).total_seconds())


# ---------------------------------------------------------------------------
# 每日查询次数与账户选择
# ---------------------------------------------------------------------------
def load_daily_query_counts(
    now: datetime | None = None,
    path: Path | None = None,
) -> dict[str, int]:
    """Load today's persistent query counts, discarding an older day's values."""
    current = now or datetime.now(CHINA_TIMEZONE)
    state_path = path or DAILY_QUERY_STATE_FILE
    if not state_path.exists():
        return {}
    try:
        payload = json.loads(state_path.read_text(encoding="utf-8"))
    except (OSError, ValueError, json.JSONDecodeError):
        return {}
    if payload.get("date") != current.date().isoformat():
        return {}
    raw_counts = payload.get("counts")
    if not isinstance(raw_counts, dict):
        return {}
    counts: dict[str, int] = {}
    for key, value in raw_counts.items():
        try:
            counts[str(key)] = max(0, int(value))
        except (TypeError, ValueError):
            continue
    return counts


def save_daily_query_counts(
    counts: dict[str, int],
    now: datetime | None = None,
    path: Path | None = None,
) -> None:
    """Persist today's account query counts for restart-safe daily limits."""
    current = now or datetime.now(CHINA_TIMEZONE)
    state_path = path or DAILY_QUERY_STATE_FILE
    state_path.parent.mkdir(parents=True, exist_ok=True)
    state_path.write_text(json.dumps({
        "date": current.date().isoformat(),
        "updated_at": current.isoformat(timespec="seconds"),
        "counts": counts,
    }, ensure_ascii=False, indent=2), encoding="utf-8")


def increment_daily_query_count(
    task: UsVisaTask,
    counts: dict[str, int],
    now: datetime | None = None,
) -> int:
    """Increment and persist the completed date-query count for one account."""
    key = task_pause_key(task)
    counts[key] = counts.get(key, 0) + 1
    save_daily_query_counts(counts, now=now)
    return counts[key]


def reserve_matched_booking_query(
    task: UsVisaTask,
    counts: dict[str, int],
    now: datetime | None = None,
) -> tuple[bool, int, int]:
    """Reserve one query allowance for an availability-triggered booking flow.

    Normal round-robin queries stop at MAX_DAILY_QUERIES_PER_ACCOUNT.  A task
    that has already matched a shared availability result may use the small
    configured overflow budget so it can obtain its account-bound booking
    token and submit immediately.
    """
    key = task_pause_key(task)
    current = counts.get(key, 0)
    allowed_limit = MAX_DAILY_QUERIES_PER_ACCOUNT + MATCHED_BOOKING_EXTRA_QUERIES
    if current >= allowed_limit:
        return False, current, allowed_limit
    counts[key] = current + 1
    save_daily_query_counts(counts, now=now)
    return True, counts[key], allowed_limit


def unique_account_tasks(tasks: list[UsVisaTask]) -> list[UsVisaTask]:
    """Keep one query task per account while preserving server order."""
    unique: list[UsVisaTask] = []
    seen: set[str] = set()
    for task in tasks:
        key = task_pause_key(task)
        if key in seen:
            continue
        seen.add(key)
        unique.append(task)
    return unique


def next_eligible_account(
    tasks: list[UsVisaTask],
    current_key: str | None,
    counts: dict[str, int],
    excluded_keys: set[str] | None = None,
) -> UsVisaTask | None:
    """Return the next account below its daily query limit in round-robin order."""
    accounts = unique_account_tasks(tasks)
    if not accounts:
        return None
    excluded = excluded_keys or set()
    start_index = -1
    if current_key is not None:
        for index, task in enumerate(accounts):
            if task_pause_key(task) == current_key:
                start_index = index
                break
    for offset in range(1, len(accounts) + 1):
        task = accounts[(start_index + offset) % len(accounts)]
        key = task_pause_key(task)
        if key in excluded:
            continue
        if counts.get(key, 0) < MAX_DAILY_QUERIES_PER_ACCOUNT:
            return task
    return None


def matching_days_for_task(task: UsVisaTask, available_days: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Match one account's exact target dates against a shared center/type result."""
    return filter_schedule_days(available_days, task.target_dates)


def account_skip_status(query_result: dict[str, Any]) -> str | None:
    """Classify a completed query that should sleep and continue with the next account."""
    status = query_result.get("status")
    if status == "schedule_query_no_data":
        if query_result.get("unavailable_reason") in NO_LOCATION_REASONS:
            return "account_skipped_no_location"
        return "account_skipped_no_schedule_data"
    if status == "schedule_query_success" and not query_result.get("all_schedule_days"):
        return "account_skipped_no_available_dates"
    return None


def unavailable_reason_message(reason: object) -> str | None:
    """Return a console-friendly Chinese explanation for an empty schedule result."""
    value = str(reason or "").strip()
    if not value:
        return None
    return UNAVAILABLE_REASON_MESSAGES.get(
        value,
        f"\u5f53\u524d\u9884\u7ea6\u67e5\u8be2\u8fd4\u56de\u7a7a\u7ed3\u679c\uff0c\u539f\u56e0\u4ee3\u7801\uff1a{value}",
    )


def _entry_minutes(entry: dict[str, Any]) -> int | None:
    """Read a schedule entry time and convert it to minutes after midnight."""
    raw = str(entry.get("Time") or entry.get("Name") or entry.get("Label") or "").strip()
    for pattern in ("%H:%M", "%H:%M:%S", "%I:%M %p", "%I:%M%p"):
        try:
            parsed = datetime.strptime(raw, pattern)
            return parsed.hour * 60 + parsed.minute
        except ValueError:
            continue
    match = re.search(r"\b(\d{1,2}):(\d{2})\b", raw)
    if match:
        return int(match.group(1)) * 60 + int(match.group(2))
    return None


def select_entry_for_task(
    task: UsVisaTask,
    day: dict[str, Any],
    entries: list[dict[str, Any]],
) -> dict[str, Any] | None:
    """Select a random available entry inside this date's configured time window."""
    day_value = str(day.get("Date") or "")[:10]
    windows = [item for item in task.target_schedule_windows if item.date == day_value]
    applicant_count = max(1, len(parse_json_list(task.record.get("applicationData"), "applicationData")))
    for window in windows:
        start = datetime.strptime(window.time_start, "%H:%M")
        end = datetime.strptime(window.time_end, "%H:%M")
        start_minutes = start.hour * 60 + start.minute
        end_minutes = end.hour * 60 + end.minute
        candidates = []
        for entry in entries:
            available = int(entry.get("EntriesAvailable") or entry.get("Available") or applicant_count)
            minutes = _entry_minutes(entry)
            if minutes is not None and start_minutes <= minutes <= end_minutes and available >= applicant_count:
                candidates.append((minutes, entry))
        if candidates:
            return random.choice(candidates)[1]
    return None


# ---------------------------------------------------------------------------
# 服务端任务获取与标准任务对象生成
# ---------------------------------------------------------------------------
def record_to_task(record: dict[str, Any], index: int = 1) -> UsVisaTask:
    """Apply the server-to-login field mapping supplied for this project."""
    task_id = first_value(record, "id", "recordId", "taskId", default=str(index))
    applicant = primary_applicant(record)
    username = first_value(applicant, "surname")
    password = first_value(applicant, "given_name")
    center = normalize_center(first_value(record, "center"))
    source_type = first_value(record, "type")
    is_reschedule = normalize_reschedule_flag(first_value(applicant, "phone", default="1"))
    booking_windows = parse_booking_windows(record)
    target_schedule_windows = expand_daily_booking_windows(booking_windows)
    missing = [
        name for name, value in (
            ("surname", username),
            ("given_name", password),
            ("center", center),
            ("type", source_type),
            ("applicationData.sex", first_value(applicant, "sex")),
            ("applicationData.passport_number", first_value(applicant, "passport_number")),
            ("applicationData.id_card", first_value(applicant, "id_card")),
        ) if not value
    ]
    if missing:
        raise ValueError(f"Task {task_id} is missing fields: {', '.join(missing)}")
    # Validate the fixed post before creating a proxy, browser, or login session.
    # A missing local mapping is deterministic and must not trigger rapid relogins.
    configured_consular_post(center)
    answers = security_answers_from_applicant(applicant)
    return UsVisaTask(
        task_id=f"us_{task_id}",
        username=username,
        password=password,
        center=center,
        source_type=source_type,
        visa_class=normalize_visa_type(source_type),
        is_reschedule=is_reschedule,
        answers=answers,
        booking_windows=booking_windows,
        target_dates=expand_booking_dates(booking_windows),
        target_schedule_windows=target_schedule_windows,
        record=record,
    )


async def fetch_tasks() -> list[UsVisaTask]:
    """Fetch and normalize all pending task records."""
    response = await asyncio.to_thread(
        requests.post,
        TASK_API_URL,
        data=TASK_API_DATA,
        headers=TASK_HEADERS,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    response.raise_for_status()
    records = extract_records(response.json())
    # //这里反转数组
    # records.reverse()
    tasks: list[UsVisaTask] = []
    for index, record in enumerate(records, 1):
        if not looks_like_task_record(record):
            continue
        try:
            tasks.append(record_to_task(record, index))
        except ValueError as exc:
            print(json.dumps({"status": "invalid_task", "error": str(exc)}, ensure_ascii=False))
    return tasks


async def fetch_complete_task_batch() -> tuple[list[UsVisaTask], dict[str, Any]]:
    """Collect a complete cycle from an API that may return one task per call."""
    collected: list[UsVisaTask] = []
    seen_task_ids: set[str] = set()
    fetch_calls = 0
    stop_reason = "fetch_limit_reached"

    while fetch_calls < TASK_BATCH_FETCH_LIMIT:
        page = await fetch_tasks()
        fetch_calls += 1
        page_task_ids = [task.task_id for task in page]
        new_tasks = [
            task for task in page
            if task.task_id not in seen_task_ids
        ]
        duplicate_task_ids = [
            task.task_id for task in page
            if task.task_id in seen_task_ids
        ]
        print(json.dumps({
            "status": "task_batch_collecting",
            "fetch_call": fetch_calls,
            "returned_task_ids": page_task_ids,
            "new_task_ids": [task.task_id for task in new_tasks],
            "duplicate_task_ids": duplicate_task_ids,
            "collected_task_count": len(collected) + len(new_tasks),
        }, ensure_ascii=False))

        if not page:
            stop_reason = "empty_response"
            break
        if not new_tasks:
            stop_reason = "task_id_cycle_repeated"
            break

        for task in new_tasks:
            seen_task_ids.add(task.task_id)
            collected.append(task)

        # A multi-record response is already the server's complete list. The
        # repeated-ID sentinel is needed only for the one-record getONe1 mode.
        if len(page) > 1:
            stop_reason = "multi_record_response_complete"
            break

    return collected, {
        "fetch_calls": fetch_calls,
        "stop_reason": stop_reason,
        "task_ids": [task.task_id for task in collected],
    }


# ---------------------------------------------------------------------------
# 浏览器会话导出与 Cloudflare 状态桥接
# ---------------------------------------------------------------------------
def is_cloudflare_cookie(cookie: dict[str, Any]) -> bool:
    """Return whether a cookie belongs to Cloudflare clearance or waiting-room state."""
    name = str(cookie.get("name") or "").casefold()
    return name == "cf_clearance" or name.startswith("__cf") or name.startswith("_cf")


def merge_cf_cookies_into_session(
    session_file: Path,
    cf_session_file: Path,
    proxy: str,
) -> dict[str, Any]:
    """把页面维护得到的 CF Cookie 合并到 curl_cffi 会话，保留登录态与生命周期起点。

    会话文件的 mtime 保持原值，避免刷新 CF 延长登录有效期或 20 分钟窗口。
    """

    if not session_file.exists():
        raise SessionExpired("Authenticated protocol session is missing")
    original_stat = session_file.stat()
    try:
        protocol_payload = json.loads(session_file.read_text(encoding="utf-8"))
        cf_payload = json.loads(cf_session_file.read_text(encoding="utf-8"))
    except (OSError, ValueError, json.JSONDecodeError) as exc:
        raise SessionExpired(f"Could not refresh Cloudflare cookies: {exc}") from exc

    protocol_cookies = protocol_payload.get("cookies")
    browser_cookies = cf_payload.get("cookies")
    if not isinstance(protocol_cookies, list) or not isinstance(browser_cookies, list):
        raise SessionExpired("Cloudflare or protocol session has no cookie list")

    fresh_cf_cookies = [
        dict(cookie)
        for cookie in browser_cookies
        if isinstance(cookie, dict) and is_cloudflare_cookie(cookie)
    ]
    if not any(
        str(cookie.get("name") or "").casefold() == "cf_clearance"
        for cookie in fresh_cf_cookies
    ):
        raise CloudflareChallenge("Browser challenge completed without a cf_clearance cookie")

    retained_cookies = [
        dict(cookie)
        for cookie in protocol_cookies
        if isinstance(cookie, dict) and not is_cloudflare_cookie(cookie)
    ]
    protocol_payload["cookies"] = retained_cookies + fresh_cf_cookies
    protocol_payload["user_agent"] = (
        cf_payload.get("user_agent") or protocol_payload.get("user_agent")
    )
    if isinstance(cf_payload.get("headers"), dict):
        protocol_payload["headers"] = dict(cf_payload["headers"])
    protocol_payload["proxy"] = proxy or protocol_payload.get("proxy") or ""
    protocol_payload["cf_synced_at"] = int(time.time())
    temporary = session_file.with_name(session_file.name + ".tmp")
    temporary.write_text(
        json.dumps(protocol_payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    temporary.replace(session_file)
    os.utime(session_file, (original_stat.st_atime, original_stat.st_mtime))
    return {
        "cf_cookie_names": sorted({
            str(cookie.get("name") or "") for cookie in fresh_cf_cookies
        }),
        "retained_cookie_count": len(retained_cookies),
    }


def refresh_protocol_cloudflare_session(task: UsVisaTask, runtime: TaskRuntime) -> None:
    """Complete CF in the page and merge only its cookies into the logged-in session."""

    cf_session_file = ensure_cf_session(task, runtime, force=True)
    merged = merge_cf_cookies_into_session(
        task.session_file, cf_session_file, runtime.proxy.server
    )
    print(json.dumps({
        "status": "protocol_cf_clearance_refreshed",
        "task_id": task.task_id,
        "login_reused": True,
        **merged,
    }, ensure_ascii=False))


def refresh_curl_cffi_clearance(
    task: UsVisaTask,
    runtime: TaskRuntime,
    target_url: str,
) -> str:
    """Refresh CF on the retained page and merge fresh CF cookies into curl_cffi."""

    refreshed_url = refresh_browser_clearance(
        runtime.browser.cdp_endpoint,
        target_url,
        timeout_seconds=account_lifecycle_timeout_seconds(
            task, BROWSER_LOGIN_TIMEOUT_SECONDS
        ),
        protocol_session_file=None,
        cf_state_file=task.cf_session_file,
        proxy=runtime.proxy.server,
    )
    # 浏览器没有 B2C 登录态，过完 CF 跳回 B2C 授权页属正常；只要拿到新的
    # cf_clearance 并合并进 curl_cffi 会话，就保留原登录态继续重试查询。
    merged = merge_cf_cookies_into_session(
        task.session_file, task.cf_session_file, runtime.proxy.server
    )
    print(json.dumps({
        "status": "curl_cffi_cf_clearance_refreshed",
        "task_id": task.task_id,
        "login_reused": True,
        "login_entry_redirected": is_login_entry_url(refreshed_url),
        "url": safe_url(refreshed_url),
        **merged,
    }, ensure_ascii=False))
    return refreshed_url


def session_is_fresh(path: Path) -> bool:
    """Return whether an exported account session is still inside the reuse window."""
    return session_remaining_seconds(path) > 0


def cf_session_is_fresh(path: Path) -> bool:
    """Return whether browser clearance includes a reusable B2C authorize document."""
    if not path.exists() or time.time() - path.stat().st_mtime >= CF_TTL_SECONDS:
        return False
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError, json.JSONDecodeError):
        return False
    return (
        isinstance(payload, dict)
        and b2c_authorize_ready(payload)
        and bool(str(payload.get("b2c_page_html") or "").strip())
    )


# ---------------------------------------------------------------------------
# 代理供应商响应解析、出口分配与账户隔离
# ---------------------------------------------------------------------------
def normalize_proxy(value: str) -> str:
    """Normalize provider output for Patchright and curl_cffi."""
    lines = [line.strip() for line in value.strip().splitlines() if line.strip()]
    if not lines:
        raise RuntimeError("Proxy provider returned an empty address")
    candidate = lines[0]
    if not re.match(r"^[a-z]+://", candidate, re.I):
        candidate = f"http://{candidate}"
    pattern = r"^https?://(?:[^/@]+(?::[^/@]*)?@)?[^/:\s]+:\d+$"
    if not re.match(pattern, candidate, re.I):
        raise RuntimeError("Proxy provider returned an invalid address")
    return candidate


def proxy_log_fields(proxy_url: str) -> dict[str, object]:
    """Return non-secret proxy details for rotation diagnostics."""
    parsed = urlsplit(normalize_proxy(proxy_url))
    host = parsed.hostname or ""
    subnet = ""
    try:
        address = ipaddress.ip_address(host)
        if address.version == 4:
            subnet = str(ipaddress.ip_network(f"{host}/24", strict=False))
        else:
            subnet = str(ipaddress.ip_network(f"{host}/64", strict=False))
    except ValueError:
        subnet = "hostname"
    return {
        "proxy_ip": host,
        "proxy_port": parsed.port,
        "proxy_subnet": subnet,
    }


def next_proxy_region() -> ProxyRegion:
    """Return the next city in a process-wide round-robin rotation."""
    global _PROXY_REGION_CURSOR
    region = PROXY_REGIONS[_PROXY_REGION_CURSOR % len(PROXY_REGIONS)]
    _PROXY_REGION_CURSOR += 1
    return region


def next_proxy_provider() -> str:
    """Return the next configured provider; IPWO is the default and only provider."""
    global _PROXY_PROVIDER_CURSOR
    if not PROXY_PROVIDERS:
        raise RuntimeError("USVISA_PROXY_PROVIDERS contains no provider")
    provider = PROXY_PROVIDERS[_PROXY_PROVIDER_CURSOR % len(PROXY_PROVIDERS)]
    _PROXY_PROVIDER_CURSOR += 1
    return provider


def ipwo_gateway_proxy() -> str:
    """Create an account-isolated sticky IPWO gateway session."""
    if not IPWO_PROXY_USERNAME or not IPWO_PROXY_PASSWORD:
        raise RuntimeError(
            "IPWO is missing configuration: set USVISA_IPWO_PROXY_API_URL, or "
            "USVISA_IPWO_PROXY_USERNAME and USVISA_IPWO_PROXY_PASSWORD"
        )
    # IPWO dashboard-generated sticky sessions use an eight-digit numeric sid.
    session_id = str(secrets.randbelow(90_000_000) + 10_000_000)
    username = f"{IPWO_PROXY_USERNAME}_sid_{session_id}_time_{IPWO_SESSION_MINUTES}"
    return normalize_proxy(
        f"http://{quote(username, safe='')}:{quote(IPWO_PROXY_PASSWORD, safe='')}@"
        f"{IPWO_PROXY_HOST}:{IPWO_PROXY_PORT}"
    )


def proxy_region_log_fields(region: ProxyRegion) -> dict[str, str]:
    """Return supplier region details suitable for JSON logs."""
    return {
        "proxy_province": region.province_name,
        "proxy_city": region.city_name,
        "proxy_province_code": region.province_code,
        "proxy_city_code": region.city_code,
    }


def proxy_from_response(response: Any) -> str:
    """Parse text and common JSON proxy-provider response formats."""
    text = response.text.strip()
    content_type = response.headers.get("content-type", "").casefold()
    if "json" not in content_type and not text.startswith(("{", "[")):
        parts = text.split()
        if len(parts) == 3:
            address, provider_username, provider_password = parts
            proxy = normalize_proxy(
                f"http://{provider_username}:{provider_password}@{address}"
            )
        elif len(parts) == 1:
            proxy = normalize_proxy(parts[0])
        else:
            raise RuntimeError("Proxy provider returned an unsupported text format")
        if PROXY_USERNAME:
            scheme, address = proxy.split("://", 1)
            return normalize_proxy(f"{scheme}://{PROXY_USERNAME}:{PROXY_PASSWORD}@{address}")
        return proxy
    payload = response.json()
    values: Any = payload
    if isinstance(payload, dict):
        if any(key in payload for key in ("server", "sever", "ip", "host")):
            values = [payload]
        else:
            values = payload.get("list") or payload.get("data") or payload.get("rows") or payload.get("result")
    if isinstance(values, dict):
        values = [values]
    if not isinstance(values, list) or not values:
        raise RuntimeError("Proxy provider returned no address")
    item = values[0]
    if isinstance(item, str):
        return normalize_proxy(item)
    if not isinstance(item, dict):
        raise RuntimeError("Proxy provider returned an unsupported item")
    host = str(item.get("server") or item.get("sever") or item.get("ip") or item.get("host") or "").strip()
    port = str(item.get("port") or "").strip()
    username = str(item.get("username") or item.get("user") or "").strip()
    password = str(item.get("password") or item.get("pass") or "").strip()
    auth = f"{username}:{password}@" if username else ""
    return normalize_proxy(f"http://{auth}{host}:{port}")


def fetch_proxy_provider(
    provider_name: str,
    region: ProxyRegion | None = None,
) -> Any:
    """Fetch only the proxy-provider endpoint with standard requests."""
    if provider_name == "shanchen":
        provider_url = SHANCHEN_PROXY_API_URL
    elif provider_name == "ipzan":
        provider_url = IPZAN_PROXY_API_URL
    elif provider_name == "ipwo":
        provider_url = IPWO_PROXY_API_URL
        if not provider_url:
            raise RuntimeError("USVISA_IPWO_PROXY_API_URL is empty")
    else:
        raise ValueError(f"Unknown proxy provider: {provider_name}")
    parts = urlsplit(provider_url)
    query = dict(parse_qsl(parts.query, keep_blank_values=True))
    if provider_name == "shanchen":
        query["only"] = "1"
    if provider_name == "shanchen" and region is not None:
        query["province"] = region.province_code
        query["city"] = region.city_code
    request_url = urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(query), parts.fragment))
    session = provider_requests.Session()
    session.trust_env = False
    response = session.get(
        request_url,
        headers={"User-Agent": "Mozilla/5.0"},
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    response.raise_for_status()
    return response


def acquire_proxy(
    excluded: set[str] | None = None,
    region: ProxyRegion | None = None,
    provider_name: str = "ipwo",
) -> str:
    """Acquire a proxy not already assigned to a different account."""
    excluded = excluded or set()
    if provider_name == "ipwo" and not IPWO_PROXY_API_URL:
        for _ in range(8):
            proxy = ipwo_gateway_proxy()
            if proxy not in excluded and proxy not in _PROXY_OWNERS:
                return proxy
        raise RuntimeError("IPWO repeatedly generated an already assigned session")
    last_error: Exception | None = None
    for attempt in range(8):
        try:
            response = fetch_proxy_provider(provider_name, region)
            proxy = proxy_from_response(response)
            if proxy not in excluded and proxy not in _PROXY_OWNERS:
                return proxy
        except Exception as exc:
            last_error = exc
        time.sleep(min(0.5 * (attempt + 1), 3.0))
    if last_error:
        raise RuntimeError(f"Proxy acquisition failed: {last_error}") from last_error
    raise RuntimeError("Proxy provider repeatedly returned an already assigned address")


def load_proxy_state(path: Path) -> ProxyState | None:
    """Load one account's saved proxy allocation."""
    if not path.exists():
        return None
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
        return ProxyState(
            server=normalize_proxy(str(payload["server"])),
            created_at=float(payload["created_at"]),
            generation=int(payload.get("generation", 1)),
        )
    except (KeyError, TypeError, ValueError, json.JSONDecodeError):
        return None


def load_proxy_registry() -> None:
    """Register persisted account proxies so isolation survives process restarts."""
    global _PROXY_REGISTRY_LOADED
    if _PROXY_REGISTRY_LOADED:
        return
    if TASK_ENVIRONMENT_DIR.exists():
        for proxy_file in TASK_ENVIRONMENT_DIR.glob("account-*/proxy.json"):
            state = load_proxy_state(proxy_file)
            if state is None:
                continue
            owner = proxy_file.parent.name.removeprefix("account-")
            _PROXY_OWNERS.setdefault(state.server, owner)
    _PROXY_REGISTRY_LOADED = True


def save_proxy_state(path: Path, state: ProxyState) -> None:
    """Persist an account proxy without exposing it in logs."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({
        "server": state.server,
        "created_at": state.created_at,
        "generation": state.generation,
    }, ensure_ascii=False, indent=2), encoding="utf-8")


def invalidate_account_sessions(task: UsVisaTask) -> None:
    """Invalidate only the current account's network-bound session files."""
    for path in (task.cf_session_file, task.session_file):
        if path.exists():
            path.unlink()


def ensure_account_proxy(task: UsVisaTask, force: bool = False) -> ProxyState:
    """Reuse one account proxy or rotate it independently after expiry."""
    load_proxy_registry()
    account_key = hashlib.sha256(task.username.casefold().encode("utf-8")).hexdigest()[:16]
    state = load_proxy_state(task.proxy_file)
    owner = _PROXY_OWNERS.get(state.server) if state else None
    owned_by_other_account = owner is not None and owner != account_key
    if (
        state
        and not force
        and not owned_by_other_account
        and time.time() - state.created_at < PROXY_TTL_SECONDS
    ):
        _PROXY_OWNERS[state.server] = account_key
        return state
    old_server = state.server if state else ""
    generation = state.generation + 1 if state else 1
    proxy = acquire_proxy({old_server} if old_server else set())
    state = ProxyState(proxy, time.time(), generation)
    _PROXY_OWNERS[proxy] = account_key
    invalidate_account_sessions(task)
    save_proxy_state(task.proxy_file, state)
    print(json.dumps({
        "status": "account_proxy_assigned",
        "task_id": task.task_id,
        "generation": generation,
        "proxy_bound": True,
    }, ensure_ascii=False))
    return state


def comparable_proxy(value: str) -> str:
    """Normalize a proxy for identity comparison without exposing credentials."""
    return normalize_proxy(value).removeprefix("http://").removeprefix("https://")


def parse_cookie_header(value: str) -> list[dict[str, Any]]:
    """Convert an external Cookie header into browser-session cookie objects."""
    jar = SimpleCookie()
    jar.load(value)
    return [
        {
            "name": name,
            "value": morsel.value,
            "domain": ".usvisascheduling.com",
            "path": "/",
            "secure": True,
        }
        for name, morsel in jar.items()
    ]


# ---------------------------------------------------------------------------
# Cloudflare 会话、协议登录与浏览器回退
# ---------------------------------------------------------------------------
def import_external_cf_result(task: UsVisaTask, proxy_state: ProxyState) -> Path:
    """Validate and import an externally produced CF result for this account."""
    source = task.external_cf_result_file
    if not source.exists():
        raise FileNotFoundError(
            f"External CF result is missing: {source}. "
            "Write the provider result there before running the task."
        )
    payload = json.loads(source.read_text(encoding="utf-8"))
    if str(payload.get("status")) != "1":
        raise RuntimeError(f"External CF provider did not report success: {payload.get('msg')!r}")
    provider_proxy = str(payload.get("proxy") or "").strip()
    if not provider_proxy:
        raise RuntimeError("External CF result does not identify the proxy used")
    if comparable_proxy(provider_proxy) != comparable_proxy(proxy_state.server):
        raise RuntimeError("External CF result proxy does not match this account proxy")
    data = payload.get("data") if isinstance(payload.get("data"), dict) else {}
    cookies = parse_cookie_header(str(data.get("cookies") or ""))
    if not any(cookie["name"] == "cf_clearance" for cookie in cookies):
        raise RuntimeError("External CF result does not contain cf_clearance")
    user_agent = str(payload.get("user_agent") or "").strip()
    if not user_agent:
        raise RuntimeError("External CF result does not contain user_agent")
    session_payload = {
        "created_at": int(time.time()),
        "url": SIGN_IN_URL,
        "user_agent": user_agent,
        "headers": {"User-Agent": user_agent},
        "proxy": proxy_state.server,
        "cookies": cookies,
        "source": "external_provider_handoff",
    }
    task.cf_session_file.parent.mkdir(parents=True, exist_ok=True)
    task.cf_session_file.write_text(
        json.dumps(session_payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(json.dumps({
        "status": "external_cf_session_imported",
        "task_id": task.task_id,
        "session_file": str(task.cf_session_file),
        "proxy_match": True,
    }, ensure_ascii=False))
    return task.cf_session_file


def ensure_cf_session(task: UsVisaTask, runtime: TaskRuntime, force: bool = False) -> Path:
    """Refresh Cloudflare state through this task's single fingerprint browser."""
    proxy_state = runtime.proxy
    if force or not cf_session_is_fresh(task.cf_session_file):
        if CF_MODE == "browser":
            bootstrap_session(
                task.cf_session_file,
                runtime.browser.cdp_endpoint,
                proxy_state.server,
                timeout_seconds=account_lifecycle_timeout_seconds(
                    task, CF_ADMISSION_TIMEOUT_SECONDS
                ),
            )
        elif CF_MODE == "external":
            import_external_cf_result(task, proxy_state)
        else:
            raise ValueError("USVISA_CF_MODE must be 'browser' or 'external'")
    return task.cf_session_file


def protocol_login_session(task: UsVisaTask, runtime: TaskRuntime) -> Path:
    """页面只维护 Cloudflare 挑战，登录由 curl_cffi 直接走 B2C 协议完成。"""

    cf_session_file = ensure_cf_session(task, runtime)
    cf_payload = json.loads(cf_session_file.read_text(encoding="utf-8"))
    client = AtlasLoginClient(
        timeout=account_lifecycle_timeout_seconds(
            task, max(360, REQUEST_TIMEOUT_SECONDS * 3)
        )
    )
    # 完整继承浏览器当时的 Cookie（含 B2C 事务 Cookie 与 CF Cookie），
    # 保证复用 b2c_page_html 里的 tx/csrf 时事务状态与浏览器一致
    client.import_browser_session(cf_session_file)
    cf_proxy = str(cf_payload.get("proxy") or "").strip()
    runtime_proxy = str(runtime.proxy.server or "").strip()
    print(json.dumps({
        "status": "cf_session_handoff",
        "task_id": task.task_id,
        "cf_created_at": cf_payload.get("created_at"),
        "cf_age_seconds": int(time.time() - float(cf_payload.get("created_at") or 0)),
        "cf_proxy": cf_proxy,
        "runtime_proxy": runtime_proxy,
        "proxy_match": (
            comparable_proxy(cf_proxy) == comparable_proxy(runtime_proxy)
            if cf_proxy and runtime_proxy else False
        ),
        "user_agent": str(cf_payload.get("user_agent") or ""),
        "cf_clearance_present": any(
            str(item.get("name") or "").casefold() == "cf_clearance"
            for item in (cf_payload.get("cookies") or [])
        ),
        "impersonate": client.impersonate,
    }, ensure_ascii=False), flush=True)
    client.session.proxies = {
        "http": runtime.proxy.server,
        "https": runtime.proxy.server,
    }
    outcome = None
    b2c_page_html = str(cf_payload.get("b2c_page_html") or "").strip()
    authorize_url = str(cf_payload.get("url") or "").strip()
    if b2c_page_html and "b2clogin.com" in authorize_url.casefold():
        try:
            outcome = client.login_from_browser_page(
                authorize_url,
                b2c_page_html,
                task.username,
                task.password,
                task.answers,
            )
        except ProtocolError as exc:
            print(json.dumps({
                "status": "b2c_browser_transaction_expired",
                "task_id": task.task_id,
                "reason": str(exc)[:300],
                "next_action": "retry_from_sign_in_entry",
            }, ensure_ascii=False))
    if outcome is None:
        outcome = client.login_from_entry(
            SIGN_IN_URL,
            task.username,
            task.password,
            task.answers,
        )
    if outcome.status == "upstream_error":
        raise B2CUpstreamError(outcome.message or "B2C callback reached an upstream error")
    if outcome.status != "authenticated":
        raise CloudflareChallenge(
            f"B2C login reached Cloudflare challenge: {outcome.message}"
        )

    cookies = []
    for cookie in client.session.cookies.jar:
        cookies.append({
            "name": cookie.name,
            "value": cookie.value,
            "domain": cookie.domain,
            "path": cookie.path,
            "secure": cookie.secure,
            "expires": cookie.expires,
        })
    payload = {
        "created_at": int(time.time()),
        "url": outcome.callback_url,
        "user_agent": (
            client.session.headers.get("User-Agent")
            or cf_payload.get("user_agent")
        ),
        "headers": dict(client.browser_headers),
        "proxy": runtime.proxy.server,
        "transport": f"curl_cffi:{client.impersonate}",
        "cookies": cookies,
    }
    temporary = task.session_file.with_name(task.session_file.name + ".tmp")
    temporary.parent.mkdir(parents=True, exist_ok=True)
    temporary.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    temporary.replace(task.session_file)
    print(json.dumps({
        "status": "protocol_login_success",
        "task_id": task.task_id,
        "transport": f"curl_cffi:{client.impersonate}",
        "cookie_count": len(cookies),
        "session_file": str(task.session_file),
    }, ensure_ascii=False))
    return task.session_file


def login_task(
    task: UsVisaTask,
    runtime: TaskRuntime,
    *,
    success_next_action: str = "continue_account_task",
) -> Path:
    """Create a fresh authenticated session inside the task browser context."""
    login_started_at = datetime.now(CHINA_TIMEZONE)
    login_started_monotonic = time.monotonic()
    ensure_cf_session(task, runtime)
    if LOGIN_MODE not in {"fetch", "browser_fetch", "browser", "protocol"}:
        raise ValueError(
            "USVISA_LOGIN_MODE must be fetch; browser_fetch, browser and protocol "
            "are accepted as compatibility aliases"
        )
    if LOGIN_MODE != "fetch":
        print(json.dumps({
            "status": "login_mode_compatibility_alias",
            "configured_mode": LOGIN_MODE,
            "effective_mode": "fetch",
            "transport": TRANSPORT_LABEL,
        }, ensure_ascii=False))
    try:
        if BUSINESS_TRANSPORT == "curl_cffi":
            session_path = protocol_login_session(task, runtime)
        else:
            session_path = browser_login_session(
                task.session_file,
                runtime.browser.cdp_endpoint,
                runtime.proxy.server,
                task.username,
                task.password,
                task.answers,
                timeout_seconds=account_lifecycle_timeout_seconds(
                    task, max(360, REQUEST_TIMEOUT_SECONDS * 3)
                ),
            )
    except B2CUpstreamError as exc:
        print(json.dumps({
            "status": "b2c_callback_upstream_error",
            "task_id": task.task_id,
            "error": str(exc),
            "next_action": "retry_or_rotate_without_cf_refresh",
            "wechat_notification_sent": False,
        }, ensure_ascii=False), flush=True)
        raise
    except Exception as exc:
        if is_account_automation_block_error(exc):
            notify_account_automation_blocked(
                task,
                error=exc,
                exit_ip=task_exit_ip(task),
            )
            print(json.dumps({
                "status": "account_automation_blocked",
                "task_id": task.task_id,
                "username": task.username,
                "applicant": task_applicant_display(task),
                "error": str(exc),
                "next_action": "pause_account_without_immediate_reauthentication",
            }, ensure_ascii=False))
        else:
            failure_type, _ = login_failure_details(exc)
            notification_sent = notify_account_login_failed(
                task,
                stage="login",
                error=exc,
                exit_ip=task_exit_ip(task),
            )
            print(json.dumps({
                "status": "account_login_failed",
                "task_id": task.task_id,
                "username": task.username,
                "applicant": task_applicant_display(task),
                "failure_type": failure_type,
                "error": f"{type(exc).__name__}: {exc}",
                "wechat_notification_sent": notification_sent,
                "next_action": "use_existing_failure_pause_cleanup_and_rotation_rules",
            }, ensure_ascii=False))
        raise
    ensure_account_lifecycle_started(task)
    login_completed_at = datetime.now(CHINA_TIMEZONE)
    login_elapsed_seconds = round(
        max(0.0, time.monotonic() - login_started_monotonic),
        3,
    )
    prewarm_origin = load_adopted_prewarm_origin(task)
    clash_runtime = ClashVpnManager.load_runtime(task.clash_runtime_file)
    remaining_session_seconds = int(session_remaining_seconds(session_path))
    if prewarm_origin is not None:
        adopted_at = prewarm_origin.get("adopted_at")
        try:
            adopted_to_login_seconds = round(
                max(0.0, time.time() - float(adopted_at)),
                3,
            )
        except (TypeError, ValueError):
            adopted_to_login_seconds = None
        print(json.dumps({
            "status": "prewarm_environment_login_success",
            "task_id": task.task_id,
            "username": task.username,
            "applicant": task_applicant_display(task),
            "center": task.center,
            "visa_class": task.visa_class,
            "appointment_mode": appointment_mode_name(task.is_reschedule),
            "pool_id": prewarm_origin.get("pool_id"),
            "env_id": runtime.browser.env_id,
            "debug_port": runtime.browser.debug_port,
            "proxy_provider": (
                clash_runtime.provider_name if clash_runtime is not None else None
            ),
            "vpn_region": (
                clash_runtime.assignment.region if clash_runtime is not None else None
            ),
            "vpn_node": (
                clash_runtime.assignment.node if clash_runtime is not None else None
            ),
            "vpn_exit_ip": (
                clash_runtime.assignment.exit_ip if clash_runtime is not None else None
            ),
            "transport": TRANSPORT_LABEL,
            "session_remaining_seconds": remaining_session_seconds,
            "adopted_to_login_seconds": adopted_to_login_seconds,
            "next_action": success_next_action,
            **proxy_log_fields(runtime.proxy.server),
        }, ensure_ascii=False), flush=True)
    print(json.dumps({
        "status": "account_login_success_timing",
        "task_id": task.task_id,
        "username": task.username,
        "applicant": task_applicant_display(task),
        "center": task.center,
        "visa_class": task.visa_class,
        "appointment_mode": appointment_mode_name(task.is_reschedule),
        "environment_source": (
            "prewarm_pool" if prewarm_origin is not None else "task_environment"
        ),
        "pool_id": (
            prewarm_origin.get("pool_id") if prewarm_origin is not None else None
        ),
        "env_id": runtime.browser.env_id,
        "debug_port": runtime.browser.debug_port,
        "proxy_provider": (
            clash_runtime.provider_name if clash_runtime is not None else None
        ),
        "vpn_region": (
            clash_runtime.assignment.region if clash_runtime is not None else None
        ),
        "vpn_node": (
            clash_runtime.assignment.node if clash_runtime is not None else None
        ),
        "vpn_exit_ip": (
            clash_runtime.assignment.exit_ip if clash_runtime is not None else None
        ),
        "transport": TRANSPORT_LABEL,
        "login_started_at": login_started_at.isoformat(timespec="seconds"),
        "login_completed_at": login_completed_at.isoformat(timespec="seconds"),
        "login_elapsed_seconds": login_elapsed_seconds,
        "session_remaining_seconds": remaining_session_seconds,
        "next_action": success_next_action,
        **proxy_log_fields(runtime.proxy.server),
    }, ensure_ascii=False), flush=True)
    return session_path


# ---------------------------------------------------------------------------
# ApplicationID/primaryId 两天缓存与日期查询
# ---------------------------------------------------------------------------
def load_schedule_context(task: UsVisaTask) -> dict[str, Any] | None:
    """Load website-detected member/ApplicationID context inside the configured TTL."""
    path = task.schedule_context_file
    if not path.exists() or time.time() - path.stat().st_mtime >= APPLICATION_CONTEXT_TTL_SECONDS:
        return None
    try:
        context = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        return None
    if (
        context.get("mode_detection_version") != APPOINTMENT_MODE_CACHE_VERSION
        or context.get("center") != task.center
        or bool(context.get("is_reschedule")) != task.is_reschedule
        or not context.get("primary_id")
        or not context.get("application_ids")
        or not (context.get("post") or {}).get("ID")
    ):
        return None
    return context


def challenge_refresh_target(
    task: UsVisaTask,
    context: dict[str, Any] | None = None,
    *,
    fetch_only: bool = False,
) -> str:
    """Use the home page for cached fetches and the correct schedule mode otherwise."""

    if BUSINESS_TRANSPORT == "curl_cffi" or fetch_only or context is not None:
        return PORTAL_HOME_URL
    return SCHEDULE_URL + ("?reschedule=true" if task.is_reschedule else "")


def save_schedule_context(task: UsVisaTask, schedule: dict[str, Any]) -> None:
    """Persist only stable identifiers; request tokens remain per-query values."""
    if (
        schedule.get("unavailable_reason")
        or not schedule.get("primary_id")
        or not schedule.get("application_ids")
        or not (schedule.get("post") or {}).get("ID")
    ):
        return
    context = {
        "cached_at": time.time(),
        "mode_detection_version": APPOINTMENT_MODE_CACHE_VERSION,
        "center": task.center,
        "is_reschedule": bool(schedule.get("is_reschedule")),
        "primary_id": schedule["primary_id"],
        "application_ids": schedule["application_ids"],
        "member_query_route": schedule.get("member_query_route"),
        "submit_route": schedule.get("submit_route"),
        "post": schedule["post"],
        "posts": schedule.get("posts") or [],
        "members": schedule.get("members") or [],
        "applications_url": schedule.get("applications_url") or "",
    }
    task.schedule_context_file.parent.mkdir(parents=True, exist_ok=True)
    task.schedule_context_file.write_text(
        json.dumps(context, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def schedule_days_with_context_cache(
    api: BrowserApiClient,
    task: UsVisaTask,
) -> dict[str, Any]:
    """优先复用缓存窗口内的申请上下文，只调用最外层日期接口。

    缓存不存在或失效时才重新查询成员和申请信息；成功结果会刷新缓存。HTTP 429
    保留给上层调度器建立账户冷却，登录失效则由 query_task_with_recovery 处理。
    """

    api.information_query_delay_seconds = INFORMATION_QUERY_DELAY_SECONDS
    context = load_schedule_context(task)
    if context is not None:
        try:
            query_context = context
            if not context.get("members"):
                applicant_names = task_applicant_names(task)
                if applicant_names:
                    query_context = {
                        **context,
                        "members": [
                            {"full_name": name}
                            for name in applicant_names
                        ],
                    }
            result = api.schedule_days_from_context(query_context)
            result["appointment_mode"] = appointment_mode_name(
                bool(context.get("is_reschedule"))
            )
            result["appointment_mode_source"] = "cache"
            result["appointment_mode_attempts"] = [result["appointment_mode"]]
            print(json.dumps({
                "status": "schedule_context_cache_hit",
                "task_id": task.task_id,
                "application_count": len(context["application_ids"]),
                "cache_ttl_seconds": int(APPLICATION_CONTEXT_TTL_SECONDS),
                "appointment_mode": result["appointment_mode"],
                "transport": result.get("schedule_transport", "browser"),
                "schedule_page_navigation_skipped": bool(
                    result.get("schedule_page_navigation_skipped")
                ),
            }, ensure_ascii=False))
            return result
        except ScheduleRateLimited as exc:
            exc.is_reschedule = bool(context.get("is_reschedule"))
            raise
        except (SessionExpired, KeyError, TypeError, ValueError):
            task.schedule_context_file.unlink(missing_ok=True)

    mode = appointment_mode_name(task.is_reschedule)
    try:
        result = api.schedule_days(
            post_name=task.center,
            is_reschedule=task.is_reschedule,
        )
    except ScheduleRateLimited as exc:
        exc.is_reschedule = task.is_reschedule
        raise
    result["appointment_mode"] = mode
    result["appointment_mode_source"] = "task_phone"
    result["appointment_mode_attempts"] = [mode]
    save_schedule_context(task, result)
    print(json.dumps({
        "status": "appointment_mode_configured",
        "task_id": task.task_id,
        "appointment_mode": mode,
        "source": "task_phone",
        "phone": "2" if task.is_reschedule else "1",
    }, ensure_ascii=False))
    return result


def query_task(task: UsVisaTask, runtime: TaskRuntime, force_login: bool = False) -> dict[str, Any]:
    """Reuse or create a login session, then query available days for the task center."""
    if force_login or not session_is_fresh(task.session_file):
        login_task(
            task,
            runtime,
            success_next_action="query_appointment_dates",
        )
        # browser_login_session already verifies the authenticated portal cookie.
        # Continue immediately so normal and matched-booking logins never idle here.
        print(json.dumps({
            "status": "post_login_query_continuing_immediately",
            "task_id": task.task_id,
            "sleep_seconds": 0.0,
            "next_action": "query_appointment_dates",
        }, ensure_ascii=False))
    api = (
        ProtocolApiClient(task.session_file, timeout=BUSINESS_TIMEOUT_SECONDS)
        if BUSINESS_TRANSPORT == "curl_cffi"
        else BrowserApiClient(runtime.browser.cdp_endpoint, task.session_file)
    )
    print(json.dumps({
        "status": "schedule_query_started",
        "task_id": task.task_id,
        "center": task.center,
        "appointment_mode": appointment_mode_name(task.is_reschedule),
        "appointment_mode_source": "task_phone",
        "transport": TRANSPORT_LABEL,
    }, ensure_ascii=False))
    try:
        return schedule_days_with_context_cache(api, task)
    except Exception as exc:
        print(json.dumps({
            "status": "schedule_query_failed",
            "task_id": task.task_id,
            "error_type": type(exc).__name__,
            "error": str(exc),
        }, ensure_ascii=False))
        raise
    finally:
        api.close()


def retry_temporary_block_once(
    task: UsVisaTask,
    stage: str,
    action: Callable[[], Any],
    *,
    retain_authenticated_session: bool = False,
) -> Any:
    """Retry an explicit CF block only after this account has logged in."""

    temporary_errors = (
        ApiTemporaryCloudflareBlocked,
        BrowserTemporaryCloudflareBlocked,
    )
    try:
        return action()
    except temporary_errors as first_error:
        post_login_confirmed = (
            retain_authenticated_session
            and session_is_fresh(task.session_file)
        )
        if not post_login_confirmed:
            print(json.dumps({
                "status": "temporary_cf_block_before_login_success",
                "task_id": task.task_id,
                "stage": stage,
                "error": str(first_error),
                "authenticated_session_retained": False,
                "environment_retained": False,
                "next_action": "use_normal_login_failure_and_environment_rotation_flow",
            }, ensure_ascii=False), flush=True)
            raise
        wait_seconds = random.uniform(
            TEMPORARY_BLOCK_RETRY_MIN_SECONDS,
            TEMPORARY_BLOCK_RETRY_MAX_SECONDS,
        )
        print(json.dumps({
            "status": "temporary_cf_block_waiting_before_retry",
            "task_id": task.task_id,
            "stage": stage,
            "error": str(first_error),
            "sleep_seconds": round(wait_seconds, 3),
            "retry_attempt": 1,
            "environment_retained": True,
            "next_action": "retry_once_with_same_account_browser_proxy_and_session",
        }, ensure_ascii=False), flush=True)
        time.sleep(wait_seconds)
        print(json.dumps({
            "status": "temporary_cf_block_retrying",
            "task_id": task.task_id,
            "stage": stage,
            "retry_attempt": 1,
            "environment_retained": True,
        }, ensure_ascii=False), flush=True)
        try:
            return action()
        except temporary_errors as retry_error:
            post_login_confirmed = session_is_fresh(task.session_file)
            if not post_login_confirmed:
                print(json.dumps({
                    "status": "temporary_cf_block_retry_lost_authenticated_session",
                    "task_id": task.task_id,
                    "stage": stage,
                    "error": str(retry_error),
                    "retry_attempts": 1,
                    "authenticated_session_retained": False,
                    "environment_retained": False,
                    "next_action": "use_normal_failure_and_environment_rotation_flow",
                }, ensure_ascii=False), flush=True)
                raise
            print(json.dumps({
                "status": "temporary_cf_block_deferred_to_next_round",
                "task_id": task.task_id,
                "stage": stage,
                "error": str(retry_error),
                "retry_attempts": 1,
                "account_failure_recorded": False,
                "authenticated_session_retained": True,
                "environment_retained": True,
                "next_action": "keep_current_account_and_retry_on_next_polling_round",
            }, ensure_ascii=False), flush=True)
            raise TemporaryBlockDeferred(stage, wait_seconds, retry_error) from retry_error


def _query_task_with_recovery_once(task: UsVisaTask, runtime: TaskRuntime) -> dict[str, Any]:
    """Refresh CF without logging in again; reauthenticate only for an expired login session."""
    reauthentication_error: Exception | None = None
    try:
        return query_task(task, runtime, force_login=False)
    except (ApiTemporaryCloudflareBlocked, BrowserTemporaryCloudflareBlocked):
        raise
    except CloudflareWafRejected:
        # 裸 403 且没有挑战页面：属于 WAF 对请求特征的拒绝，刷新 CF Cookie
        # 与重新登录都不会改变结果，直接交给外层做节点/出口 IP 轮换。
        raise
    except CloudflareChallenge as exc:
        print(json.dumps({
            "status": "schedule_query_cf_challenge",
            "task_id": task.task_id,
            "reason": type(exc).__name__,
            "error": str(exc),
            "next_action": "complete_challenge_then_retry_query",
            "login_reused": True,
        }, ensure_ascii=False))
        detected_context = load_schedule_context(task)
        if BUSINESS_TRANSPORT == "curl_cffi":
            refreshed_url = refresh_curl_cffi_clearance(
                task, runtime, challenge_refresh_target(task, detected_context)
            )
            # CF Cookie 已合并进仍带 B2C 登录态的 curl_cffi 会话，继续重试查询。
            redirected_to_login = False
        else:
            refreshed_url = refresh_browser_clearance(
                runtime.browser.cdp_endpoint,
                challenge_refresh_target(task, detected_context),
                timeout_seconds=account_lifecycle_timeout_seconds(
                    task, BROWSER_LOGIN_TIMEOUT_SECONDS
                ),
                protocol_session_file=task.session_file,
            )
            redirected_to_login = (
                isinstance(refreshed_url, str)
                and is_login_entry_url(refreshed_url)
            )
        if redirected_to_login:
            print(json.dumps({
                "status": "schedule_query_cf_redirected_to_login",
                "task_id": task.task_id,
                "url": safe_url(refreshed_url),
                "next_action": "pause_account_and_rotate_without_login",
                "login_reused": False,
                "login_attempted": False,
            }, ensure_ascii=False))
            raise ChallengeRefreshReturnedToLogin(
                "Cloudflare refresh returned to the login page; re-login was skipped"
            )
        try:
            return query_task(task, runtime, force_login=False)
        except (SessionExpired, ProtocolError) as exc:
            reauthentication_error = exc
    except (SessionExpired, ProtocolError) as exc:
        reauthentication_error = exc

    if is_account_automation_block_error(reauthentication_error):
        print(json.dumps({
            "status": "schedule_query_account_automation_blocked",
            "task_id": task.task_id,
            "username": task.username,
            "error": str(reauthentication_error),
            "next_action": "skip_immediate_reauthentication_and_pause_account",
        }, ensure_ascii=False))
        raise reauthentication_error

    print(json.dumps({
        "status": "schedule_query_reauthenticating",
        "task_id": task.task_id,
        "reason": type(reauthentication_error).__name__,
        "error": str(reauthentication_error),
    }, ensure_ascii=False))
    ensure_cf_session(task, runtime, force=True)
    return query_task(task, runtime, force_login=True)


def query_task_with_recovery(task: UsVisaTask, runtime: TaskRuntime) -> dict[str, Any]:
    """Run the full login/query recovery chain with one in-place temporary-block retry."""

    return retry_temporary_block_once(
        task,
        "login_or_schedule_query",
        lambda: _query_task_with_recovery_once(task, runtime),
        retain_authenticated_session=True,
    )


def clash_manager_for(subscription: ClashSubscription) -> ClashVpnManager:
    """根据订阅自己的代理组创建 Clash 控制器客户端。"""

    return ClashVpnManager(
        CLASH_CONTROLLER,
        CLASH_SECRET,
        subscription.group,
        CLASH_MIXED_PROXY,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )


def clash_pool_candidates() -> list[tuple[ClashSubscription, str, str]]:
    """Interleave subscriptions while preserving each YAML's internal node order."""
    provider_candidates: list[list[tuple[ClashSubscription, str, str]]] = []
    max_provider_nodes = 0
    for subscription in CLASH_SUBSCRIPTIONS:
        nodes = ClashVpnManager.available_config_nodes(
            subscription.config, subscription.group
        )
        flattened = [
            (subscription, region, node)
            for region, region_nodes in nodes.items()
            for node in region_nodes
        ]
        provider_candidates.append(flattened)
        max_provider_nodes = max(max_provider_nodes, len(flattened))

    candidates: list[tuple[ClashSubscription, str, str]] = []
    for node_index in range(max_provider_nodes):
        for subscription_nodes in provider_candidates:
            if node_index < len(subscription_nodes):
                candidates.append(subscription_nodes[node_index])
    return candidates


def _clash_pool_signature(
    candidates: list[tuple[ClashSubscription, str, str]],
) -> str:
    """Return a stable digest so persisted cursors never use an obsolete layout."""
    digest = hashlib.sha256()
    for subscription, region, node in candidates:
        digest.update(subscription.name.encode("utf-8"))
        digest.update(b"\0")
        digest.update(region.encode("utf-8"))
        digest.update(b"\0")
        digest.update(node.encode("utf-8"))
        digest.update(b"\n")
    return digest.hexdigest()


def _load_clash_health() -> dict[str, dict[str, Any]]:
    """Load provider and exit-IP health records (backward compatible)."""
    empty: dict[str, dict[str, Any]] = {"providers": {}, "exit_ips": {}}
    if not CLASH_PROVIDER_HEALTH_FILE.exists():
        return empty
    try:
        payload = json.loads(CLASH_PROVIDER_HEALTH_FILE.read_text(encoding="utf-8"))
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        return empty
    if not isinstance(payload, dict):
        return empty
    providers = payload.get("providers")
    exit_ips = payload.get("exit_ips")
    nodes = payload.get("nodes")
    return {
        "providers": providers if isinstance(providers, dict) else {},
        "exit_ips": exit_ips if isinstance(exit_ips, dict) else {},
        "nodes": nodes if isinstance(nodes, dict) else {},
    }


def _save_clash_health(health: dict[str, dict[str, Any]]) -> None:
    """Persist provider and exit-IP health while the in-process pool lock is held."""
    CLASH_PROVIDER_HEALTH_FILE.parent.mkdir(parents=True, exist_ok=True)
    CLASH_PROVIDER_HEALTH_FILE.write_text(
        json.dumps(health, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )


def _load_clash_provider_health() -> dict[str, dict[str, Any]]:
    """Load provider failure streaks and cooldown deadlines."""
    return _load_clash_health()["providers"]


def _save_clash_provider_health(providers: dict[str, dict[str, Any]]) -> None:
    """Persist provider health while preserving exit-IP cooldown records."""
    health = _load_clash_health()
    health["providers"] = providers
    _save_clash_health(health)


def _active_clash_provider_cooldowns(now: float | None = None) -> dict[str, float]:
    """Return unexpired provider cooldowns and discard stale entries."""
    current_time = time.time() if now is None else now
    providers = _load_clash_provider_health()
    active_names = {subscription.name for subscription in CLASH_SUBSCRIPTIONS}
    changed = False
    cooldowns: dict[str, float] = {}
    for provider_name in list(providers):
        entry = providers.get(provider_name)
        if provider_name not in active_names or not isinstance(entry, dict):
            providers.pop(provider_name, None)
            changed = True
            continue
        try:
            cooldown_until = float(entry.get("cooldown_until", 0))
        except (TypeError, ValueError):
            cooldown_until = 0
        if cooldown_until > current_time:
            cooldowns[provider_name] = cooldown_until
        elif cooldown_until:
            providers.pop(provider_name, None)
            changed = True
    if changed:
        _save_clash_provider_health(providers)
    return cooldowns


def _record_clash_provider_block(provider_name: str) -> dict[str, Any]:
    """Increment one provider's CF block streak and start cooldown at the limit."""
    with _CLASH_POOL_LOCK:
        now = time.time()
        providers = _load_clash_provider_health()
        entry = providers.get(provider_name)
        if not isinstance(entry, dict):
            entry = {}
        try:
            cooldown_until = float(entry.get("cooldown_until", 0))
        except (TypeError, ValueError):
            cooldown_until = 0
        if cooldown_until and cooldown_until <= now:
            entry = {}
        try:
            failure_count = max(0, int(entry.get("consecutive_failures", 0))) + 1
        except (TypeError, ValueError):
            failure_count = 1
        cooldown_started = failure_count >= CLASH_PROVIDER_FAILURE_THRESHOLD
        if cooldown_started:
            cooldown_until = now + CLASH_PROVIDER_COOLDOWN_SECONDS
        else:
            cooldown_until = 0
        providers[provider_name] = {
            "consecutive_failures": failure_count,
            "cooldown_until": cooldown_until,
            "updated_at": now,
        }
        _save_clash_provider_health(providers)
        return {
            "provider": provider_name,
            "consecutive_failures": failure_count,
            "failure_threshold": CLASH_PROVIDER_FAILURE_THRESHOLD,
            "cooldown_started": cooldown_started,
            "cooldown_seconds": (
                CLASH_PROVIDER_COOLDOWN_SECONDS if cooldown_started else 0
            ),
            "cooldown_until": cooldown_until,
        }


def _clear_clash_provider_failures(provider_name: str) -> bool:
    """Clear a provider's prior block streak after a successful environment run."""
    with _CLASH_POOL_LOCK:
        providers = _load_clash_provider_health()
        if provider_name not in providers:
            return False
        providers.pop(provider_name, None)
        _save_clash_provider_health(providers)
        return True


def _active_clash_exit_ip_cooldowns(
    now: float | None = None,
) -> dict[str, dict[str, Any]]:
    """Return unexpired exit-IP cooldowns and discard stale entries."""
    current_time = time.time() if now is None else now
    health = _load_clash_health()
    exit_ips = health["exit_ips"]
    changed = False
    active: dict[str, dict[str, Any]] = {}
    for exit_ip in list(exit_ips):
        entry = exit_ips.get(exit_ip)
        if not isinstance(entry, dict):
            exit_ips.pop(exit_ip, None)
            changed = True
            continue
        try:
            cooldown_until = float(entry.get("cooldown_until", 0))
        except (TypeError, ValueError):
            cooldown_until = 0
        if cooldown_until > current_time:
            active[exit_ip] = entry
        elif cooldown_until:
            exit_ips.pop(exit_ip, None)
            changed = True
    if changed:
        _save_clash_health(health)
    return active


def _record_clash_exit_ip_block(
    exit_ip: str,
    provider_name: str = "",
    node: str = "",
) -> dict[str, Any]:
    """Increment one public exit IP's CF block streak and start cooldown at the limit."""
    with _CLASH_POOL_LOCK:
        now = time.time()
        health = _load_clash_health()
        exit_ips = health["exit_ips"]
        entry = exit_ips.get(exit_ip)
        if not isinstance(entry, dict):
            entry = {}
        try:
            cooldown_until = float(entry.get("cooldown_until", 0))
        except (TypeError, ValueError):
            cooldown_until = 0
        if cooldown_until and cooldown_until <= now:
            entry = {}
        try:
            failure_count = max(0, int(entry.get("consecutive_failures", 0))) + 1
        except (TypeError, ValueError):
            failure_count = 1
        cooldown_started = failure_count >= CLASH_EXIT_IP_FAILURE_THRESHOLD
        cooldown_until = now + CLASH_EXIT_IP_COOLDOWN_SECONDS if cooldown_started else 0
        exit_ips[exit_ip] = {
            "consecutive_failures": failure_count,
            "cooldown_until": cooldown_until,
            "updated_at": now,
            "provider": provider_name,
            "node": node,
        }
        _save_clash_health(health)
        return {
            "exit_ip": exit_ip,
            "provider": provider_name,
            "node": node,
            "consecutive_failures": failure_count,
            "failure_threshold": CLASH_EXIT_IP_FAILURE_THRESHOLD,
            "cooldown_started": cooldown_started,
            "cooldown_seconds": CLASH_EXIT_IP_COOLDOWN_SECONDS if cooldown_started else 0,
            "cooldown_until": cooldown_until,
        }


def _active_clash_node_cooldowns(
    now: float | None = None,
) -> dict[str, dict[str, Any]]:
    """Return unexpired node cooldowns and discard stale entries."""
    current_time = time.time() if now is None else now
    health = _load_clash_health()
    nodes = health.setdefault("nodes", {})
    changed = False
    active: dict[str, dict[str, Any]] = {}
    for node_key in list(nodes):
        entry = nodes.get(node_key)
        if not isinstance(entry, dict):
            nodes.pop(node_key, None)
            changed = True
            continue
        try:
            cooldown_until = float(entry.get("cooldown_until", 0))
        except (TypeError, ValueError):
            cooldown_until = 0
        if cooldown_until > current_time:
            active[node_key] = entry
        elif cooldown_until:
            nodes.pop(node_key, None)
            changed = True
    if changed:
        _save_clash_health(health)
    return active


def _record_clash_node_failure(
    provider_name: str,
    node: str,
    reason: str = "",
) -> dict[str, Any]:
    """Cool down one leaf node that cannot reach the target portal at all."""
    node_key = ClashVpnManager.lease_key(provider_name, node)
    with _CLASH_POOL_LOCK:
        now = time.time()
        health = _load_clash_health()
        nodes = health["nodes"]
        entry = nodes.get(node_key)
        if not isinstance(entry, dict):
            entry = {}
        try:
            cooldown_until = float(entry.get("cooldown_until", 0))
        except (TypeError, ValueError):
            cooldown_until = 0
        if cooldown_until and cooldown_until <= now:
            entry = {}
        try:
            failure_count = max(0, int(entry.get("consecutive_failures", 0))) + 1
        except (TypeError, ValueError):
            failure_count = 1
        cooldown_started = failure_count >= CLASH_NODE_FAILURE_THRESHOLD
        cooldown_until = now + CLASH_NODE_COOLDOWN_SECONDS if cooldown_started else 0
        nodes[node_key] = {
            "provider": provider_name,
            "node": node,
            "reason": reason[:200],
            "consecutive_failures": failure_count,
            "cooldown_until": cooldown_until,
            "updated_at": now,
        }
        _save_clash_health(health)
        return {
            "provider": provider_name,
            "node": node,
            "node_key": node_key,
            "reason": reason[:200],
            "consecutive_failures": failure_count,
            "failure_threshold": CLASH_NODE_FAILURE_THRESHOLD,
            "cooldown_started": cooldown_started,
            "cooldown_seconds": CLASH_NODE_COOLDOWN_SECONDS if cooldown_started else 0,
            "cooldown_until": cooldown_until,
        }


def _load_clash_pool_cursor() -> dict[str, Any]:
    """Load the persistent global-node cursor without trusting stale fields."""
    if not CLASH_POOL_CURSOR_FILE.exists():
        return {}
    try:
        payload = json.loads(CLASH_POOL_CURSOR_FILE.read_text(encoding="utf-8"))
    except (OSError, TypeError, ValueError, json.JSONDecodeError):
        return {}
    return payload if isinstance(payload, dict) else {}


def _save_clash_pool_cursor(
    *,
    cursor: int,
    pool_round: int,
    candidates: list[tuple[ClashSubscription, str, str]],
    subscription: ClashSubscription,
    node: str,
) -> None:
    """Persist the next unvisited position; len(candidates) marks round end."""
    CLASH_POOL_CURSOR_FILE.parent.mkdir(parents=True, exist_ok=True)
    CLASH_POOL_CURSOR_FILE.write_text(
        json.dumps(
            {
                "layout_version": CLASH_POOL_LAYOUT_VERSION,
                "cursor": cursor,
                "pool_round": pool_round,
                "candidate_count": len(candidates),
                "round_complete": cursor >= len(candidates),
                "subscriptions": [
                    configured.name for configured in CLASH_SUBSCRIPTIONS
                ],
                "pool_signature": _clash_pool_signature(candidates),
                "provider": subscription.name,
                "node": node,
                "updated_at": time.time(),
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )


def _log_clash_pool_refresh(
    *,
    pool_round: int,
    previous_candidate_count: int,
    candidates: list[tuple[ClashSubscription, str, str]],
    leased_nodes: set[str],
) -> None:
    """Expose each completed-pool refresh in the bilingual runtime log."""
    print(json.dumps({
        "status": "clash_active_node_pool_refreshed",
        "pool_round": pool_round,
        "previous_candidate_count": previous_candidate_count,
        "candidate_count": len(candidates),
        "leased_node_count": len(leased_nodes),
        "available_candidate_count": sum(
            1
            for subscription, _region, node in candidates
            if ClashVpnManager.lease_key(subscription.name, node) not in leased_nodes
        ),
        "next_action": "restart_rotation_from_latest_subscription_nodes",
    }, ensure_ascii=False), flush=True)


def select_clash_subscription(
    task: UsVisaTask,
    rotation_attempt: int,
) -> tuple[ClashSubscription, str]:
    """Reuse a live account assignment or lease the next global pool node."""
    existing = ClashVpnManager.load_runtime(task.clash_runtime_file)
    if existing and rotation_attempt == 1 and time.time() - existing.created_at < LOGIN_TTL_SECONDS:
        for subscription in CLASH_SUBSCRIPTIONS:
            if (
                subscription.name == existing.provider_name
                and subscription.group == existing.proxy_group
                and Path(subscription.config).resolve()
                == Path(existing.config_path or subscription.config).resolve()
            ):
                return subscription, existing.assignment.node

    with _CLASH_POOL_LOCK:
        candidates = clash_pool_candidates()
        if not candidates:
            raise RuntimeError("The configured Clash subscription pool has no leaf nodes")
        leased_nodes, _ = ClashVpnManager._active_leases(
            task.clash_runtime_file, LOGIN_TTL_SECONDS
        )
        cursor_state = _load_clash_pool_cursor()
        try:
            cursor = max(0, int(cursor_state.get("cursor", 0)))
        except (TypeError, ValueError):
            cursor = 0
        try:
            pool_round = max(1, int(cursor_state.get("pool_round", 1)))
        except (TypeError, ValueError):
            pool_round = 1

        current_signature = _clash_pool_signature(candidates)
        layout_changed = bool(cursor_state) and (
            cursor_state.get("layout_version") != CLASH_POOL_LAYOUT_VERSION
            or cursor_state.get("pool_signature") != current_signature
        )
        if layout_changed:
            previous_cursor = cursor
            previous_candidate_count = cursor_state.get("candidate_count", 0)
            cursor = 0
            pool_round += 1
            print(json.dumps({
                "status": "clash_pool_layout_reset",
                "layout_version": CLASH_POOL_LAYOUT_VERSION,
                "previous_cursor": previous_cursor,
                "previous_candidate_count": previous_candidate_count,
                "candidate_count": len(candidates),
                "subscriptions": [
                    subscription.name for subscription in CLASH_SUBSCRIPTIONS
                ],
                "next_action": "restart_interleaved_proxy_rotation",
            }, ensure_ascii=False), flush=True)

        # Older cursor files stored 0 after selecting the last node. Detect that
        # state once so upgrades also refresh before beginning another round.
        legacy_round_complete = (
            not layout_changed
            and "round_complete" not in cursor_state
            and cursor == 0
            and bool(candidates)
            and cursor_state.get("provider") == candidates[-1][0].name
            and cursor_state.get("node") == candidates[-1][2]
        )
        round_complete = (
            not layout_changed
            and (
                bool(cursor_state.get("round_complete"))
                or cursor >= len(candidates)
                or legacy_round_complete
            )
        )
        refreshed_this_call = False
        if round_complete:
            previous_candidate_count = len(candidates)
            candidates = clash_pool_candidates()
            if not candidates:
                raise RuntimeError("The refreshed Clash subscription pool has no leaf nodes")
            leased_nodes, _ = ClashVpnManager._active_leases(
                task.clash_runtime_file, LOGIN_TTL_SECONDS
            )
            cursor = 0
            pool_round += 1
            refreshed_this_call = True
            _log_clash_pool_refresh(
                pool_round=pool_round,
                previous_candidate_count=previous_candidate_count,
                candidates=candidates,
                leased_nodes=leased_nodes,
            )

        provider_cooldowns = _active_clash_provider_cooldowns()
        exit_ip_cooldowns = _active_clash_exit_ip_cooldowns()
        blocked_node_keys = set(_active_clash_node_cooldowns()) | {
            ClashVpnManager.lease_key(
                str(entry.get("provider") or ""), str(entry.get("node") or "")
            )
            for entry in exit_ip_cooldowns.values()
            if entry.get("provider") and entry.get("node")
        }
        # Different leaf nodes may share one public exit IP; also exclude any
        # live assignment whose observed exit IP is cooling down.
        for runtime_file in task.clash_runtime_file.parent.parent.glob(
            "*/clash_runtime.json"
        ):
            runtime = ClashVpnManager.load_runtime(runtime_file)
            if not runtime or time.time() - runtime.created_at >= LOGIN_TTL_SECONDS:
                continue
            if runtime.assignment.exit_ip in exit_ip_cooldowns:
                blocked_node_keys.add(
                    ClashVpnManager.lease_key(
                        runtime.provider_name, runtime.assignment.node
                    )
                )
        configured_provider_names = {
            subscription.name for subscription in CLASH_SUBSCRIPTIONS
        }
        if configured_provider_names and configured_provider_names.issubset(
            provider_cooldowns
        ):
            next_available_at = min(provider_cooldowns.values())
            raise RuntimeError(
                "All configured Clash providers are cooling down; "
                f"retry after {max(1, math.ceil(next_available_at - time.time()))} seconds"
            )

        # Do not wrap inside one pass. Reaching the end marks the current pool
        # complete, so the following allocation refreshes subscriptions first.
        for candidate_index in range(cursor, len(candidates)):
            subscription, _region, node = candidates[candidate_index]
            if subscription.name in provider_cooldowns:
                continue
            lease_key = ClashVpnManager.lease_key(subscription.name, node)
            if lease_key in leased_nodes or lease_key in blocked_node_keys:
                continue
            _save_clash_pool_cursor(
                cursor=candidate_index + 1,
                pool_round=pool_round,
                candidates=candidates,
                subscription=subscription,
                node=node,
            )
            return subscription, node

        # The unvisited tail contained only leased nodes. Complete the round and
        # refresh immediately so this allocation can use a newly added node or
        # a node from the new round without waiting for another scheduler pass.
        if not refreshed_this_call:
            previous_candidate_count = len(candidates)
            candidates = clash_pool_candidates()
            if not candidates:
                raise RuntimeError("The refreshed Clash subscription pool has no leaf nodes")
            leased_nodes, _ = ClashVpnManager._active_leases(
                task.clash_runtime_file, LOGIN_TTL_SECONDS
            )
            provider_cooldowns = _active_clash_provider_cooldowns()
            blocked_node_keys.update(_active_clash_node_cooldowns())
            pool_round += 1
            _log_clash_pool_refresh(
                pool_round=pool_round,
                previous_candidate_count=previous_candidate_count,
                candidates=candidates,
                leased_nodes=leased_nodes,
            )
            for candidate_index, (subscription, _region, node) in enumerate(candidates):
                if subscription.name in provider_cooldowns:
                    continue
                lease_key = ClashVpnManager.lease_key(subscription.name, node)
                if lease_key in leased_nodes or lease_key in blocked_node_keys:
                    continue
                _save_clash_pool_cursor(
                    cursor=candidate_index + 1,
                    pool_round=pool_round,
                    candidates=candidates,
                    subscription=subscription,
                    node=node,
                )
                return subscription, node

        # A freshly rebuilt pool can still be fully occupied by other accounts.
        # Persist round completion so the next allocation refreshes it again.
        if candidates:
            last_subscription, _last_region, last_node = candidates[-1]
            _save_clash_pool_cursor(
                cursor=len(candidates),
                pool_round=pool_round,
                candidates=candidates,
                subscription=last_subscription,
                node=last_node,
            )
    raise RuntimeError(
        "All configured Clash subscription nodes are leased or cooling down after refresh"
    )


# ---------------------------------------------------------------------------
# 账户网络环境创建、轮换、保留与退休
# ---------------------------------------------------------------------------
def reset_network_environment(
    task: UsVisaTask,
    browser_client: TgeBrowserClient,
    vpn_manager: ClashVpnManager,
    clash_runtime: Any | None,
) -> None:
    """Delete one failed browser/VPN environment and its bound sessions."""
    browser_client.destroy_persistent(task.browser_state_file)
    if clash_runtime is not None:
        vpn_manager.destroy_isolated(clash_runtime, task.clash_runtime_file)
    invalidate_account_sessions(task)
    cleanup_adopted_prewarm_origin(task)


def reset_failed_account_environment(task: UsVisaTask) -> None:
    """Replace a broken browser/proxy while preserving the account cycle deadline."""
    browser_client = TgeBrowserClient(
        TGEBROWSER_API_URL,
        TGEBROWSER_TOKEN,
        timeout=TGEBROWSER_API_TIMEOUT_SECONDS,
    )
    browser_client.destroy_persistent(task.browser_state_file)
    clash_runtime = ClashVpnManager.load_runtime(task.clash_runtime_file)
    if clash_runtime is not None:
        ClashVpnManager.destroy_isolated(clash_runtime, task.clash_runtime_file)
    invalidate_account_sessions(task)
    task.proxy_file.unlink(missing_ok=True)
    task.vpn_state_file.unlink(missing_ok=True)
    cleanup_adopted_prewarm_origin(task)


def retire_account_environment(task: UsVisaTask) -> None:
    """Delete the browser, proxy runtime and sessions for an expired account cycle."""
    reset_failed_account_environment(task)
    clear_account_lifecycle(task)


def prepare_account_login(task: UsVisaTask, runtime: TaskRuntime) -> dict[str, Any]:
    """Prepare only the next account login without querying appointment dates."""
    remaining_before = session_remaining_seconds(task.session_file)
    reused = remaining_before > NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS
    if not reused:
        retry_temporary_block_once(
            task,
            "account_prelogin",
            lambda: login_task(
                task,
                runtime,
                success_next_action="hold_authenticated_session_for_scheduled_query",
            ),
            retain_authenticated_session=False,
        )
    remaining_after = session_remaining_seconds(task.session_file)
    result = {
        "task_id": task.task_id,
        "status": "account_prelogin_ready",
        "login_reused": reused,
        "session_remaining_seconds": int(remaining_after),
        "account_lifecycle_remaining_seconds": int(
            account_lifecycle_remaining_seconds(task)
        ),
        **account_lifecycle_log_fields(task),
    }
    return result


def create_prewarmed_environment() -> WarmEnvironment:
    """Create one anonymous browser/proxy pair and stop after CF admission."""

    environment = build_prewarm_task()
    pool_id = str(environment.record["prewarm_pool_id"])
    browser_client = TgeBrowserClient(
        TGEBROWSER_API_URL,
        TGEBROWSER_TOKEN,
        timeout=TGEBROWSER_API_TIMEOUT_SECONDS,
    )
    default_vpn_manager = ClashVpnManager(
        CLASH_CONTROLLER,
        CLASH_SECRET,
        CLASH_PROXY_GROUP,
        CLASH_MIXED_PROXY,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    last_error: Exception | None = None
    for rotation_attempt in range(1, BLOCK_ROTATION_ATTEMPTS + 1):
        provider_name = ""
        clash_runtime = None
        try:
            if NETWORK_MODE == "tgebrowser_proxy":
                if not TGEBROWSER_PROXY_INDEXES:
                    raise RuntimeError("TGEBROWSER_PROXY_INDEXES contains no proxy number")
                base_proxy_index = (
                    int(hashlib.sha256(environment.username.encode()).hexdigest(), 16)
                    % len(TGEBROWSER_PROXY_INDEXES)
                )
                proxy_index = TGEBROWSER_PROXY_INDEXES[
                    (base_proxy_index + rotation_attempt - 1)
                    % len(TGEBROWSER_PROXY_INDEXES)
                ]
                upstream_proxy_url = browser_client.proxy_url_by_user_index(proxy_index)
                if rotation_attempt > 1:
                    upstream_proxy_url = rotate_sticky_proxy_session(upstream_proxy_url)
                vpn_manager = default_vpn_manager
                clash_runtime = vpn_manager.ensure_isolated(
                    environment.clash_runtime_file,
                    environment.vpn_state_file,
                    f"{environment.task_id}:tgebrowser:{proxy_index}",
                    LOGIN_TTL_SECONDS,
                    rotate=rotation_attempt > 1,
                    mihomo_executable=CLASH_MIHOMO_EXECUTABLE,
                    base_config=CLASH_BASE_CONFIG,
                    upstream_proxy_url=upstream_proxy_url,
                )
                provider_name = "tgebrowser_proxy_via_vpn"
            elif NETWORK_MODE == "clash_vpn":
                subscription, preferred_node = select_clash_subscription(
                    environment,
                    rotation_attempt,
                )
                vpn_manager = clash_manager_for(subscription)
                clash_runtime = vpn_manager.ensure_isolated(
                    environment.clash_runtime_file,
                    environment.vpn_state_file,
                    f"{environment.task_id}:{environment.username}",
                    LOGIN_TTL_SECONDS,
                    rotate=rotation_attempt > 1,
                    mihomo_executable=CLASH_MIHOMO_EXECUTABLE,
                    base_config=subscription.config,
                    provider_name=subscription.name,
                    preferred_node=preferred_node,
                )
                provider_name = subscription.name
            else:
                raise RuntimeError(
                    "USVISA_NETWORK_MODE must be clash_vpn or tgebrowser_proxy"
                )

            proxy_state = ProxyState(
                clash_runtime.proxy_url,
                clash_runtime.created_at,
                rotation_attempt,
            )
            save_proxy_state(environment.proxy_file, proxy_state)
            print(json.dumps({
                "status": "prewarm_environment_creating",
                "pool_id": pool_id,
                "rotation_attempt": rotation_attempt,
                "proxy_provider": provider_name,
                "vpn_region": clash_runtime.assignment.region,
                "vpn_node": clash_runtime.assignment.node,
                "vpn_exit_ip": clash_runtime.assignment.exit_ip,
                **proxy_log_fields(proxy_state.server),
            }, ensure_ascii=False), flush=True)
            browser = browser_client.ensure_persistent(
                environment.browser_state_file,
                environment.task_id,
                proxy_state.server,
                SIGN_IN_URL,
                LOGIN_TTL_SECONDS,
            )
            runtime = TaskRuntime(proxy=proxy_state, browser=browser)
            ensure_cf_session(environment, runtime, force=True)
            ready = WarmEnvironment(
                pool_id=pool_id,
                owner_task=environment,
                runtime=runtime,
                ready_at=time.time(),
                provider_name=provider_name,
                last_maintained_at=time.time(),
            )
            print(json.dumps({
                "status": "prewarm_environment_ready",
                "pool_id": pool_id,
                "env_id": browser.env_id,
                "debug_port": browser.debug_port,
                "proxy_provider": provider_name,
                "vpn_region": clash_runtime.assignment.region,
                "vpn_node": clash_runtime.assignment.node,
                "vpn_exit_ip": clash_runtime.assignment.exit_ip,
                "max_age_seconds": PREWARM_ENVIRONMENT_MAX_AGE_SECONDS,
                **proxy_log_fields(proxy_state.server),
            }, ensure_ascii=False), flush=True)
            return ready
        except Exception as exc:
            last_error = exc
            portal_server_error = isinstance(exc, PortalServerError)
            cleanup_error: str | None = None
            try:
                reset_failed_account_environment(environment)
            except Exception as cleanup_exc:
                cleanup_error = f"{type(cleanup_exc).__name__}: {cleanup_exc}"
            print(json.dumps({
                "status": "prewarm_environment_error",
                "pool_id": pool_id,
                "rotation_attempt": rotation_attempt,
                "reason": type(exc).__name__,
                "error": str(exc),
                "cleanup_error": cleanup_error,
                "next_action": (
                    "retry_prewarm_with_new_environment"
                    if (
                        rotation_attempt < BLOCK_ROTATION_ATTEMPTS
                        and not portal_server_error
                    )
                    else "refill_prewarm_pool_later"
                ),
            }, ensure_ascii=False), flush=True)
            if portal_server_error:
                break
    raise RuntimeError(
        f"Prewarm environment failed after {BLOCK_ROTATION_ATTEMPTS} rotations: "
        f"{type(last_error).__name__ if last_error else 'UnknownError'}: {last_error}"
    )


def prune_expired_warm_environments() -> list[WarmEnvironment]:
    """Remove stale environments from the ready queue and return them for cleanup."""

    expired: list[WarmEnvironment] = []
    with _WARM_ENVIRONMENT_POOL_LOCK:
        retained: list[WarmEnvironment] = []
        for environment in _WARM_ENVIRONMENT_POOL:
            if warm_environment_is_fresh(environment):
                retained.append(environment)
            else:
                expired.append(environment)
        _WARM_ENVIRONMENT_POOL[:] = retained
    return expired


async def prewarm_pool_maintainer(should_prepare: Any | None = None) -> None:
    """Continuously keep the configured count of anonymous CF-ready environments."""

    print(json.dumps({
        "status": "prewarm_pool_started",
        "target_ready_count": PREWARM_ENVIRONMENT_POOL_SIZE,
        "max_age_seconds": PREWARM_ENVIRONMENT_MAX_AGE_SECONDS,
        "health_check_seconds": PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS,
        "keepalive_seconds": PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS,
        "maintenance_mode": "browser_page_refresh_then_challenge_completion",
    }, ensure_ascii=False), flush=True)
    try:
        while True:
            active = should_prepare is None or bool(should_prepare())
            if not active:
                for environment in drain_warm_environment_pool():
                    await asyncio.to_thread(destroy_warm_environment, environment)
                await asyncio.sleep(PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS)
                continue

            for environment in prune_expired_warm_environments():
                cleanup_error = await asyncio.to_thread(
                    destroy_warm_environment,
                    environment,
                )
                print(json.dumps({
                    "status": "prewarm_environment_expired",
                    "pool_id": environment.pool_id,
                    "cleanup_error": cleanup_error,
                    "next_action": "refill_prewarm_pool",
                }, ensure_ascii=False), flush=True)

            maintenance_failed = False
            while True:
                environment = take_due_warm_environment()
                if environment is None:
                    break
                maintenance_task = asyncio.create_task(
                    asyncio.to_thread(maintain_prewarmed_environment, environment)
                )
                try:
                    maintained = await asyncio.shield(maintenance_task)
                except asyncio.CancelledError:
                    cleanup_target = environment
                    try:
                        cleanup_target = await asyncio.shield(maintenance_task)
                    except Exception:
                        pass
                    await asyncio.to_thread(
                        destroy_warm_environment,
                        cleanup_target,
                    )
                    raise
                except Exception as exc:
                    maintenance_failed = True
                    cleanup_error = await asyncio.to_thread(
                        destroy_warm_environment,
                        environment,
                    )
                    print(json.dumps({
                        "status": "prewarm_environment_maintenance_failed",
                        "pool_id": environment.pool_id,
                        "reason": type(exc).__name__,
                        "error": str(exc),
                        "cleanup_error": cleanup_error,
                        "next_action": "replace_failed_prewarm_environment",
                    }, ensure_ascii=False), flush=True)
                    continue
                if should_prepare is not None and not bool(should_prepare()):
                    await asyncio.to_thread(
                        destroy_warm_environment,
                        maintained,
                    )
                    break
                add_warm_environment(maintained)
                print(json.dumps({
                    "status": "prewarm_environment_maintained",
                    "pool_id": maintained.pool_id,
                    "ready_count": warm_environment_pool_size(),
                    "next_maintenance_in_seconds": PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS,
                }, ensure_ascii=False), flush=True)

            if maintenance_failed:
                await asyncio.sleep(max(
                    PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS,
                    PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS,
                ))
                continue

            while warm_environment_pool_size() < PREWARM_ENVIRONMENT_POOL_SIZE:
                print(json.dumps({
                    "status": "prewarm_pool_refilling",
                    "ready_count": warm_environment_pool_size(),
                    "target_ready_count": PREWARM_ENVIRONMENT_POOL_SIZE,
                    "next_action": "create_anonymous_cf_ready_environment",
                }, ensure_ascii=False), flush=True)
                creation_task = asyncio.create_task(
                    asyncio.to_thread(create_prewarmed_environment)
                )
                try:
                    environment = await asyncio.shield(creation_task)
                except asyncio.CancelledError:
                    try:
                        environment = await asyncio.shield(creation_task)
                    except Exception:
                        pass
                    else:
                        await asyncio.to_thread(
                            destroy_warm_environment,
                            environment,
                        )
                    raise
                except Exception as exc:
                    print(json.dumps({
                        "status": "prewarm_pool_refill_failed",
                        "reason": type(exc).__name__,
                        "error": str(exc),
                        "retry_in_seconds": PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS,
                    }, ensure_ascii=False), flush=True)
                    break
                if should_prepare is not None and not bool(should_prepare()):
                    await asyncio.to_thread(destroy_warm_environment, environment)
                    break
                add_warm_environment(environment)
                print(json.dumps({
                    "status": "prewarm_pool_ready_count_updated",
                    "ready_count": warm_environment_pool_size(),
                    "target_ready_count": PREWARM_ENVIRONMENT_POOL_SIZE,
                }, ensure_ascii=False), flush=True)
            await asyncio.sleep(PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS)
    finally:
        cleanup_errors: list[str] = []
        for environment in drain_warm_environment_pool():
            cleanup_error = await asyncio.to_thread(
                destroy_warm_environment,
                environment,
            )
            if cleanup_error:
                cleanup_errors.append(cleanup_error)
        print(json.dumps({
            "status": "prewarm_pool_stopped",
            "cleanup_errors": cleanup_errors,
        }, ensure_ascii=False), flush=True)


def process_task(task: UsVisaTask, *, login_only: bool = False) -> dict[str, Any]:
    """Run one account environment for either pre-login or one date query."""
    # 异步预约任务不一定经过调度槽位激活，进入环境创建前也要检查旧生命周期。
    recycle_expired_account_cycle(task)
    browser_client = TgeBrowserClient(
        TGEBROWSER_API_URL,
        TGEBROWSER_TOKEN,
        timeout=TGEBROWSER_API_TIMEOUT_SECONDS,
    )
    vpn_manager = ClashVpnManager(
        CLASH_CONTROLLER,
        CLASH_SECRET,
        CLASH_PROXY_GROUP,
        CLASH_MIXED_PROXY,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    result: dict[str, Any] | None = None
    warm_environment: WarmEnvironment | None = None
    try:
        warm_environment = acquire_warm_environment(task)
    except Exception as exc:
        print(json.dumps({
            "status": "prewarm_environment_adoption_failed",
            "task_id": task.task_id,
            "reason": type(exc).__name__,
            "error": str(exc),
            "next_action": "create_fresh_environment_for_same_task",
        }, ensure_ascii=False), flush=True)
        try:
            reset_failed_account_environment(task)
        except Exception:
            pass

    if warm_environment is not None:
        runtime = warm_environment.runtime
        print(json.dumps({
            "status": "task_environment_adopted_from_prewarm",
            "task_id": task.task_id,
            "pool_id": warm_environment.pool_id,
            "env_id": runtime.browser.env_id,
            "debug_port": runtime.browser.debug_port,
            "proxy_provider": warm_environment.provider_name,
            **proxy_log_fields(runtime.proxy.server),
        }, ensure_ascii=False), flush=True)
        try:
            result = (
                prepare_account_login(task, runtime)
                if login_only
                else query_task_with_recovery(task, runtime)
            )
        except ScheduleRateLimited:
            raise
        except ROTATABLE_ENVIRONMENT_ERRORS as exc:
            print(json.dumps({
                "status": "prewarm_environment_rejected",
                "task_id": task.task_id,
                "pool_id": warm_environment.pool_id,
                "reason": type(exc).__name__,
                "error": str(exc),
                "next_action": "create_fresh_environment_for_same_task",
            }, ensure_ascii=False), flush=True)
            reset_failed_account_environment(task)
            result = None
        else:
            if (
                warm_environment.provider_name
                and _clear_clash_provider_failures(warm_environment.provider_name)
            ):
                print(json.dumps({
                    "status": "clash_provider_health_recovered",
                    "provider": warm_environment.provider_name,
                    "next_action": "continue_interleaved_proxy_rotation",
                }, ensure_ascii=False), flush=True)
            print(json.dumps({
                "status": "task_environment_retained",
                "task_id": task.task_id,
                "rotation_attempt": 0,
                "prewarm_pool_id": warm_environment.pool_id,
                "env_id": runtime.browser.env_id,
                "proxy": runtime.proxy.server,
                "expires_in_seconds": max(
                    0,
                    int(
                        PREWARM_ENVIRONMENT_MAX_AGE_SECONDS
                        - (time.time() - warm_environment.ready_at)
                    ),
                ),
                "login_session_remaining_seconds": int(
                    session_remaining_seconds(task.session_file)
                ),
                **session_lifecycle_log_fields(task.session_file),
            }, ensure_ascii=False), flush=True)

    rotation_attempts = (
        range(0)
        if result is not None
        else range(1, BLOCK_ROTATION_ATTEMPTS + 1)
    )
    for rotation_attempt in rotation_attempts:
        if NETWORK_MODE == "tgebrowser_proxy":
            if not TGEBROWSER_PROXY_INDEXES:
                raise RuntimeError("TGEBROWSER_PROXY_INDEXES contains no proxy number")
            base_proxy_index = (
                int(hashlib.sha256(task.username.encode()).hexdigest(), 16)
                % len(TGEBROWSER_PROXY_INDEXES)
            )
            proxy_index = TGEBROWSER_PROXY_INDEXES[
                (base_proxy_index + rotation_attempt - 1) % len(TGEBROWSER_PROXY_INDEXES)
            ]
            clash_runtime = None
            try:
                upstream_proxy_url = browser_client.proxy_url_by_user_index(proxy_index)
                upstream_session_rotated = rotation_attempt > 1
                if upstream_session_rotated:
                    rotated_url = rotate_sticky_proxy_session(upstream_proxy_url)
                    upstream_session_rotated = rotated_url != upstream_proxy_url
                    upstream_proxy_url = rotated_url
                previous_runtime = vpn_manager.load_runtime(task.clash_runtime_file)
                clash_runtime = vpn_manager.ensure_isolated(
                    task.clash_runtime_file,
                    task.vpn_state_file,
                    f"{task.task_id}:{task.username}:tgebrowser:{proxy_index}",
                    LOGIN_TTL_SECONDS,
                    rotate=rotation_attempt > 1,
                    mihomo_executable=CLASH_MIHOMO_EXECUTABLE,
                    base_config=CLASH_BASE_CONFIG,
                    upstream_proxy_url=upstream_proxy_url,
                )
                allocation_changed = (
                    previous_runtime is None
                    or previous_runtime.pid != clash_runtime.pid
                    or previous_runtime.proxy_url != clash_runtime.proxy_url
                    or previous_runtime.upstream_proxy_url != upstream_proxy_url
                )
                if allocation_changed:
                    browser_client.destroy_persistent(task.browser_state_file)
                    invalidate_account_sessions(task)
                proxy_state = ProxyState(
                    clash_runtime.proxy_url, clash_runtime.created_at, rotation_attempt
                )
                save_proxy_state(task.proxy_file, proxy_state)
                print(json.dumps({
                    "status": "task_environment_creating",
                    "task_id": task.task_id,
                    "rotation_attempt": rotation_attempt,
                    "fresh_proxy": allocation_changed,
                    "browser": "TgeBrowser",
                    "proxy_provider": "tgebrowser_proxy_via_vpn",
                    "tgebrowser_proxy_index": proxy_index,
                    "upstream_session_rotated": upstream_session_rotated,
                    "vpn_region": clash_runtime.assignment.region,
                    "vpn_node": clash_runtime.assignment.node,
                    **proxy_log_fields(proxy_state.server),
                }, ensure_ascii=False))
                browser = browser_client.ensure_persistent(
                    task.browser_state_file,
                    task.task_id,
                    proxy_state.server,
                    SIGN_IN_URL,
                    LOGIN_TTL_SECONDS,
                )
                runtime = TaskRuntime(proxy=proxy_state, browser=browser)
                print(json.dumps({
                    "status": "task_environment_ready",
                    "task_id": task.task_id,
                    "rotation_attempt": rotation_attempt,
                    "env_id": browser.env_id,
                    "debug_port": browser.debug_port,
                    "proxy_provider": "tgebrowser_proxy_via_vpn",
                    "tgebrowser_proxy_index": proxy_index,
                    "vpn_region": clash_runtime.assignment.region,
                    "vpn_node": clash_runtime.assignment.node,
                    "vpn_exit_ip": clash_runtime.assignment.exit_ip,
                    **proxy_log_fields(proxy_state.server),
                }, ensure_ascii=False))
                result = (
                    prepare_account_login(task, runtime)
                    if login_only
                    else query_task_with_recovery(task, runtime)
                )
            except ScheduleRateLimited:
                # A 429 is an account/network cooldown signal, not a broken
                # browser environment. Preserve the bound browser and proxy so
                # the scheduler can retry the same identity after Retry-After.
                raise
            except ROTATABLE_ENVIRONMENT_ERRORS as exc:
                previous_session_remaining = session_remaining_seconds(task.session_file)
                print(json.dumps({
                    "status": "network_environment_rotating",
                    "task_id": task.task_id,
                    "rotation_attempt": rotation_attempt,
                    "next_action": "delete_browser_change_ip_restart",
                    "reason": type(exc).__name__,
                    **{
                        'login_session_invalidated': task.session_file.exists(),
                        'previous_session_remaining_seconds': int(previous_session_remaining),
                    },
                }, ensure_ascii=False))
                reset_network_environment(task, browser_client, vpn_manager, clash_runtime)
                if rotation_attempt >= BLOCK_ROTATION_ATTEMPTS:
                    print(json.dumps({
                        "status": "task_network_rotation_exhausted",
                        "task_id": task.task_id,
                        "rotation_attempts": BLOCK_ROTATION_ATTEMPTS,
                        "reason": type(exc).__name__,
                        "error": str(exc),
                        "next_action": "close_delete_and_switch_next_task",
                    }, ensure_ascii=False), flush=True)
                    raise RuntimeError(
                        f"Network environment failed after {BLOCK_ROTATION_ATTEMPTS} rotations: "
                        f"{type(exc).__name__}: {exc}"
                    ) from exc
                continue
            break
        if NETWORK_MODE != "clash_vpn":
            raise RuntimeError("USVISA_NETWORK_MODE must be clash_vpn or tgebrowser_proxy")
        subscription, preferred_node = select_clash_subscription(task, rotation_attempt)
        vpn_manager = clash_manager_for(subscription)
        previous_runtime = vpn_manager.load_runtime(task.clash_runtime_file)
        try:
            clash_runtime = vpn_manager.ensure_isolated(
                task.clash_runtime_file,
                task.vpn_state_file,
                f"{task.task_id}:{task.username}",
                LOGIN_TTL_SECONDS,
                rotate=rotation_attempt > 1,
                mihomo_executable=CLASH_MIHOMO_EXECUTABLE,
                base_config=subscription.config,
                provider_name=subscription.name,
                preferred_node=preferred_node,
            )
        except RuntimeError as exc:
            if "already leased" not in str(exc) or rotation_attempt >= BLOCK_ROTATION_ATTEMPTS:
                raise
            print(json.dumps({
                "status": "proxy_lease_collision_rejected",
                "task_id": task.task_id,
                "rotation_attempt": rotation_attempt,
                "next_action": "choose_another_node",
            }, ensure_ascii=False))
            continue
        except (requests.RequestsError, OSError) as exc:
            print(json.dumps({
                "status": "proxy_environment_probe_failed",
                "task_id": task.task_id,
                "rotation_attempt": rotation_attempt,
                "next_action": "choose_another_node",
                "reason": type(exc).__name__,
                "error": str(exc),
            }, ensure_ascii=False))
            if rotation_attempt >= BLOCK_ROTATION_ATTEMPTS:
                raise RuntimeError(
                    f"Proxy environment failed after {BLOCK_ROTATION_ATTEMPTS} rotations: "
                    f"{type(exc).__name__}: {exc}"
                ) from exc
            continue
        vpn = clash_runtime.assignment
        if vpn.exit_ip and vpn.exit_ip in _active_clash_exit_ip_cooldowns():
            print(json.dumps({
                "status": "clash_exit_ip_cooldown_rejected",
                "task_id": task.task_id,
                "rotation_attempt": rotation_attempt,
                "exit_ip": vpn.exit_ip,
                "proxy_provider": f"clash_vpn:{subscription.name}",
                "vpn_node": vpn.node,
                "next_action": "choose_another_node",
            }, ensure_ascii=False), flush=True)
            vpn_manager.destroy_isolated(clash_runtime, task.clash_runtime_file)
            if rotation_attempt >= BLOCK_ROTATION_ATTEMPTS:
                raise RuntimeError(
                    f"All available Clash exit IPs are cooling down after {BLOCK_ROTATION_ATTEMPTS} rotations"
                )
            continue
        if ClashVpnManager.lease_key(subscription.name, vpn.node) in _active_clash_node_cooldowns():
            print(json.dumps({
                "status": "clash_node_cooldown_rejected",
                "task_id": task.task_id,
                "rotation_attempt": rotation_attempt,
                "provider": subscription.name,
                "vpn_node": vpn.node,
                "proxy_provider": f"clash_vpn:{subscription.name}",
                "next_action": "choose_another_node",
            }, ensure_ascii=False), flush=True)
            vpn_manager.destroy_isolated(clash_runtime, task.clash_runtime_file)
            if rotation_attempt >= BLOCK_ROTATION_ATTEMPTS:
                raise RuntimeError(
                    f"All available Clash nodes are cooling down after {BLOCK_ROTATION_ATTEMPTS} rotations"
                )
            continue
        proxy_provider = f"clash_vpn:{subscription.name}"
        proxy_state = ProxyState(clash_runtime.proxy_url, clash_runtime.created_at, rotation_attempt)
        allocation_changed = (
            previous_runtime is None
            or previous_runtime.proxy_url != clash_runtime.proxy_url
            or previous_runtime.pid != clash_runtime.pid
        )
        if allocation_changed:
            browser_client.destroy_persistent(task.browser_state_file)
            invalidate_account_sessions(task)
        save_proxy_state(task.proxy_file, proxy_state)
        print(json.dumps({
            "status": "task_environment_creating",
            "task_id": task.task_id,
            "rotation_attempt": rotation_attempt,
            "fresh_proxy": allocation_changed,
            "browser": "TgeBrowser",
            "proxy_provider": proxy_provider,
            "clash_subscription": subscription.name,
            "clash_proxy_group": subscription.group,
            "vpn_region": vpn.region,
            "vpn_node": vpn.node,
            "vpn_exit_ip": vpn.exit_ip,
            "vpn_exit_city": vpn.exit_city,
            "vpn_exit_country": vpn.exit_country,
            "clash_controller": clash_runtime.controller,
            **proxy_log_fields(proxy_state.server),
        }, ensure_ascii=False))
        try:
            browser = browser_client.ensure_persistent(
                task.browser_state_file,
                task.task_id,
                proxy_state.server,
                SIGN_IN_URL,
                LOGIN_TTL_SECONDS,
            )
            runtime = TaskRuntime(proxy=proxy_state, browser=browser)
            print(json.dumps({
                "status": "task_environment_ready",
                "task_id": task.task_id,
                "rotation_attempt": rotation_attempt,
                "env_id": browser.env_id,
                "debug_port": browser.debug_port,
                "browser_reused": not allocation_changed,
                "proxy_provider": proxy_provider,
                "clash_subscription": subscription.name,
                "clash_proxy_group": subscription.group,
                "vpn_region": vpn.region,
                "vpn_node": vpn.node,
                "vpn_exit_ip": vpn.exit_ip,
                **proxy_log_fields(proxy_state.server),
            }, ensure_ascii=False))
            result = (
                prepare_account_login(task, runtime)
                if login_only
                else query_task_with_recovery(task, runtime)
            )
        except ScheduleRateLimited:
            # Keep this account's current browser and proxy assignment. The
            # scheduler records the server cooldown and skips all login/query
            # work until it expires.
            _clear_clash_provider_failures(subscription.name)
            raise
        except ROTATABLE_ENVIRONMENT_ERRORS as exc:
            previous_session_remaining = session_remaining_seconds(task.session_file)
            # 裸 403 WAF 拒绝是请求特征问题，不是出口 IP / 订阅被封；
            # 记冷却只会把整池代理误杀，且换 IP 也不会改变结果。
            if isinstance(exc, CloudflareWafRejected):
                print(json.dumps({
                    "status": "clash_health_cooldown_skipped_for_waf_reject",
                    "task_id": task.task_id,
                    "reason": "request-shape rejection is not an exit_ip or provider block",
                    "next_action": "rotate_environment_without_penalizing_exit_ip",
                }, ensure_ascii=False), flush=True)
            elif isinstance(exc, (CloudflareBlocked, CloudflareChallenge)):
                provider_health = _record_clash_provider_block(subscription.name)
                print(json.dumps({
                    "status": (
                        "clash_provider_cooldown_started"
                        if provider_health["cooldown_started"]
                        else "clash_provider_failure_recorded"
                    ),
                    **provider_health,
                }, ensure_ascii=False), flush=True)
                observed_exit_ip = vpn.exit_ip
                if observed_exit_ip:
                    exit_ip_health = _record_clash_exit_ip_block(
                        observed_exit_ip, subscription.name, vpn.node
                    )
                    print(json.dumps({
                        "status": (
                            "clash_exit_ip_cooldown_started"
                            if exit_ip_health["cooldown_started"]
                            else "clash_exit_ip_failure_recorded"
                        ),
                        **exit_ip_health,
                    }, ensure_ascii=False), flush=True)
            if (
                subscription.name
                and vpn.node
                and (
                    is_cf_admission_timeout(exc)
                    or (
                        not vpn.exit_ip
                        and isinstance(exc, BrowserNetworkError)
                        and "err_connection_closed" in str(exc).casefold()
                    )
                )
            ):
                # 挑战超时与空出口 IP 的 ERR_CONNECTION_CLOSED 一样是节点质量问题：
                # 不给叶子节点冷却，轮换后极可能再次选中同一个坏节点反复空转。
                node_health = _record_clash_node_failure(
                    subscription.name, vpn.node, str(exc)
                )
                print(json.dumps({
                    "status": (
                        "clash_node_cooldown_started"
                        if node_health["cooldown_started"]
                        else "clash_node_failure_recorded"
                    ),
                    **node_health,
                }, ensure_ascii=False), flush=True)
            print(json.dumps({
                "status": "task_environment_rotating_after_terminal_challenge",
                "task_id": task.task_id,
                "rotation_attempt": rotation_attempt,
                "next_action": "new_proxy_and_environment",
                "reason": type(exc).__name__,
                "error": str(exc),
                "proxy_provider": proxy_provider,
                "vpn_region": vpn.region,
                "vpn_node": vpn.node,
                **proxy_log_fields(proxy_state.server),
                **{
                    'login_session_invalidated': task.session_file.exists(),
                    'previous_session_remaining_seconds': int(previous_session_remaining),
                },
            }, ensure_ascii=False))
            browser_client.destroy_persistent(task.browser_state_file)
            vpn_manager.destroy_isolated(clash_runtime, task.clash_runtime_file)
            invalidate_account_sessions(task)
            if rotation_attempt >= BLOCK_ROTATION_ATTEMPTS:
                print(json.dumps({
                    "status": "task_network_rotation_exhausted",
                    "task_id": task.task_id,
                    "rotation_attempts": BLOCK_ROTATION_ATTEMPTS,
                    "reason": type(exc).__name__,
                    "error": str(exc),
                    "next_action": "close_delete_and_switch_next_task",
                }, ensure_ascii=False), flush=True)
                raise RuntimeError(
                    f"Network or Cloudflare validation failed after "
                    f"{BLOCK_ROTATION_ATTEMPTS} fresh VPN environments: "
                    f"{type(exc).__name__}: {exc}"
                ) from exc
            continue
        if _clear_clash_provider_failures(subscription.name):
            print(json.dumps({
                "status": "clash_provider_health_recovered",
                "provider": subscription.name,
                "next_action": "continue_interleaved_proxy_rotation",
            }, ensure_ascii=False), flush=True)
        print(json.dumps({
            "status": "task_environment_retained",
            "task_id": task.task_id,
            "rotation_attempt": rotation_attempt,
            "env_id": browser.env_id,
            "proxy": proxy_state.server,
            "expires_in_seconds": max(0, int(LOGIN_TTL_SECONDS - (time.time() - clash_runtime.created_at))),
            'login_session_remaining_seconds': int(session_remaining_seconds(task.session_file)),
            **session_lifecycle_log_fields(task.session_file),
        }, ensure_ascii=False))
        break
    if result is None:
        raise RuntimeError("Task did not produce a schedule result")
    if login_only:
        return result
    save_live_schedule_context(task, result)
    all_days = result.get("schedule_days") or []
    days = filter_schedule_days(all_days, task.target_dates)
    queried_at = datetime.now(CHINA_TIMEZONE).isoformat(timespec="seconds")
    unavailable_reason = result.get("unavailable_reason")
    reason_message = unavailable_reason_message(unavailable_reason)
    detected_appointment_mode = str(
        result.get("appointment_mode")
        or appointment_mode_name(bool(result.get("is_reschedule")))
    )
    appointment_mode_source = str(result.get("appointment_mode_source") or "task_phone")
    print(json.dumps({
        "status": "schedule_dates_result",
        "queried_at": queried_at,
        "query_date": queried_at[:10],
        "task_id": task.task_id,
        "center": task.center,
        "appointment_mode": detected_appointment_mode,
        "appointment_mode_source": appointment_mode_source,
        "unavailable_reason": unavailable_reason,
        "unavailable_reason_message": reason_message,
        "available_day_count": len(all_days),
        "matched_day_count": len(days),
        "available_dates": [str(item.get("Date") or "")[:10] for item in all_days],
        "matched_dates": [str(item.get("Date") or "")[:10] for item in days],
        "all_schedule_days": all_days,
        "matched_schedule_days": days,
    }, ensure_ascii=False, default=str))
    output = {
        "task_id": task.task_id,
        "status": "schedule_query_no_data" if unavailable_reason else "schedule_query_success",
        "message": (
            reason_message
            if unavailable_reason
            else "\u767b\u5f55\u6210\u529f\uff0c\u9884\u7ea6\u65e5\u671f\u67e5\u8be2\u5b8c\u6210"
        ),
        "queried_at": queried_at,
        "center": task.center,
        "visa_class": task.visa_class,
        "appointment_mode": detected_appointment_mode,
        "appointment_mode_source": appointment_mode_source,
        "post": (result.get("post") or {}).get("Name"),
        "unavailable_reason": unavailable_reason,
        "unavailable_reason_message": reason_message,
        "available_posts": [item.get("Name") for item in (result.get("posts") or [])],
        "available_day_count": len(all_days),
        "matched_day_count": len(days),
        "booking_windows": [
            {
                "start_date": window.start_date.isoformat(),
                "end_date": window.end_date.isoformat(),
                "time_start": window.start_time,
                "time_end": window.end_time,
            }
            for window in task.booking_windows
        ],
        "target_dates": list(task.target_dates),
        "target_schedule_windows": [
            {
                "date": window.date,
                "time_start": window.time_start,
                "time_end": window.time_end,
            }
            for window in task.target_schedule_windows
        ],
        "all_schedule_days": all_days,
        "schedule_days": days,
    }
    return output


# ---------------------------------------------------------------------------
# 即时预约：复用日期 Token、查询时间段并提交
# ---------------------------------------------------------------------------
def update_booking_success(task: UsVisaTask) -> dict[str, Any]:
    """Mark a successfully booked server task as completed."""
    record_id = first_value(task.record, "id", "recordId", "taskId")
    if record_id is None or not str(record_id).strip():
        raise ValueError(
            "Refusing to update booking status because the current task has no record id"
        )
    record_id = str(record_id).strip()
    expected_task_id = f"us_{record_id}"
    if task.task_id != expected_task_id:
        raise ValueError(
            "Refusing to update booking status because task id and record id differ: "
            f"task_id={task.task_id}, record_id={record_id}"
        )
    update_data = {
        "id": record_id,
        "bookStatue": "1",
        "bookStatueOpear": "2",
    }
    print(json.dumps({
        "status": "server_booking_status_update_started",
        "task_id": task.task_id,
        "record_id": record_id,
        "url": TASK_EDIT_URL,
        "update_fields": update_data,
        "reason": "appointment_confirmed_all_scheduled",
    }, ensure_ascii=False))
    response = provider_requests.post(
        TASK_EDIT_URL,
        data=update_data,
        headers=TASK_HEADERS,
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    response.raise_for_status()
    try:
        payload = response.json()
    except ValueError:
        payload = {"text": response.text[:500]}
    print(json.dumps({
        "status": "server_booking_status_update_completed",
        "task_id": task.task_id,
        "record_id": record_id,
        "http_status": response.status_code,
        "response": payload,
    }, ensure_ascii=False, default=str))
    return {"http_status": response.status_code, "response": payload}


def appointment_submission_succeeded(result: Any) -> bool:
    """仅在预约接口明确返回 AllScheduled=true 时确认预约成功。"""

    return (
        isinstance(result, dict)
        and result.get("HasError") is False
        and result.get("AllScheduled") is True
    )


def connect_task_browser_api(task: UsVisaTask) -> BrowserApiClient | ProtocolApiClient:
    """Reconnect to the persistent browser retained for one account."""
    clash_runtime = ClashVpnManager.load_runtime(task.clash_runtime_file)
    if clash_runtime is None or not isolated_runtime_is_live(clash_runtime):
        raise SessionExpired(
            "The account proxy runtime stopped; recreate its proxy and browser environment"
        )
    environment = TgeBrowserClient.load_state(task.browser_state_file)
    if environment is None:
        raise SessionExpired("Persistent task browser is missing")
    browser_client = TgeBrowserClient(
        TGEBROWSER_API_URL,
        TGEBROWSER_TOKEN,
        timeout=TGEBROWSER_API_TIMEOUT_SECONDS,
    )
    browser_client.wait_until_ready(environment, timeout=10)
    if BUSINESS_TRANSPORT == "curl_cffi":
        return ProtocolApiClient(task.session_file, timeout=BUSINESS_TIMEOUT_SECONDS)
    return BrowserApiClient(environment.cdp_endpoint, task.session_file)


def refresh_booking_browser_clearance(
    task: UsVisaTask,
    stage: str,
    api: Any = None,
) -> str:
    """Complete one challenge in the retained browser without starting a new login."""

    environment = TgeBrowserClient.load_state(task.browser_state_file)
    if environment is None:
        raise SessionExpired("Persistent task browser is missing during booking recovery")
    browser_client = TgeBrowserClient(
        TGEBROWSER_API_URL,
        TGEBROWSER_TOKEN,
        timeout=TGEBROWSER_API_TIMEOUT_SECONDS,
    )
    browser_client.wait_until_ready(environment, timeout=10)
    if BUSINESS_TRANSPORT == "curl_cffi":
        refreshed_url = refresh_browser_clearance(
            environment.cdp_endpoint,
            challenge_refresh_target(task, fetch_only=True),
            timeout_seconds=account_lifecycle_timeout_seconds(
                task, BROWSER_LOGIN_TIMEOUT_SECONDS
            ),
            protocol_session_file=None,
            cf_state_file=task.cf_session_file,
            proxy=str(getattr(environment, "proxy", "") or ""),
        )
        merged = merge_cf_cookies_into_session(
            task.session_file,
            task.cf_session_file,
            str(getattr(environment, "proxy", "") or ""),
        )
        if api is not None and hasattr(api, "reload_session"):
            api.reload_session()
        print(json.dumps({
            "status": "booking_curl_cffi_cf_clearance_refreshed",
            "task_id": task.task_id,
            "stage": stage,
            "login_reused": True,
            **merged,
        }, ensure_ascii=False))
    else:
        refreshed_url = refresh_browser_clearance(
            environment.cdp_endpoint,
            challenge_refresh_target(task, fetch_only=True),
            timeout_seconds=account_lifecycle_timeout_seconds(
                task, BROWSER_LOGIN_TIMEOUT_SECONDS
            ),
            protocol_session_file=task.session_file,
        )
    if is_login_entry_url(refreshed_url):
        raise ChallengeRefreshReturnedToLogin(
            f"Booking {stage} challenge returned to login; re-login was skipped"
        )
    return refreshed_url


def _booking_fetch_with_challenge_recovery_once(
    task: UsVisaTask,
    stage: str,
    action: Any,
    *,
    api: Any = None,
) -> Any:
    """Retry one booking fetch after refreshing CF in the same browser and account."""

    try:
        return action()
    except (ApiTemporaryCloudflareBlocked, BrowserTemporaryCloudflareBlocked):
        raise
    except CloudflareWafRejected:
        # 与查询阶段一致：裸 403 是请求特征被拒，不做无意义的 CF 刷新
        raise
    except CloudflareChallenge as exc:
        print(json.dumps({
            "status": "booking_fetch_cf_challenge",
            "task_id": task.task_id,
            "stage": stage,
            "error": str(exc),
            "next_action": "refresh_same_browser_then_retry_once",
            "login_attempted": False,
        }, ensure_ascii=False))
        refresh_booking_browser_clearance(task, stage, api=api)
        try:
            return action()
        except CloudflareChallenge as retry_exc:
            print(json.dumps({
                "status": "booking_fetch_cf_challenge_retry_exhausted",
                "task_id": task.task_id,
                "stage": stage,
                "error": str(retry_exc),
                "next_action": "close_environment_without_relogin",
                "login_attempted": False,
            }, ensure_ascii=False))
            raise


def booking_fetch_with_challenge_recovery(
    task: UsVisaTask,
    stage: str,
    action: Any,
    *,
    api: Any = None,
) -> Any:
    """Run booking fetch recovery with one in-place temporary-block retry."""

    return retry_temporary_block_once(
        task,
        f"booking_{stage}",
        lambda: _booking_fetch_with_challenge_recovery_once(
            task,
            stage,
            action,
            api=api,
        ),
        retain_authenticated_session=True,
    )


def prepare_booking_schedule(
    task: UsVisaTask,
) -> tuple[BrowserApiClient | ProtocolApiClient | None, dict[str, Any], bool]:
    """Reuse a live account session for booking and log in only when it is unavailable."""
    reused_session = session_is_fresh(task.session_file)
    live_schedule = take_live_schedule_context(task) if reused_session else None
    if reused_session:
        print(json.dumps({
            "status": "booking_session_reused",
            "task_id": task.task_id,
            "session_file": str(task.session_file),
        }, ensure_ascii=False))
        try:
            api = connect_task_browser_api(task)
            if live_schedule is not None:
                print(json.dumps({
                    'status': 'booking_schedule_reused_from_pending_context',
                    'task_id': task.task_id,
                    'date_token_present': bool(live_schedule.get('token')),
                    'avoided_extra_date_query': True,
                }, ensure_ascii=False))
                return api, live_schedule, True
            schedule = booking_fetch_with_challenge_recovery(
                task,
                "query_dates",
                lambda: schedule_days_with_context_cache(api, task),
                api=api,
            )
            return api, schedule, True
        except CloudflareChallenge:
            if "api" in locals():
                api.close()
            raise
        except (SessionExpired, OSError) as exc:
            if "api" in locals():
                api.close()
            print(json.dumps({
                "status": "booking_session_refresh_required",
                "task_id": task.task_id,
                "reason": type(exc).__name__,
                "error": str(exc),
            }, ensure_ascii=False))
    else:
        print(json.dumps({
            "status": "booking_session_login_required",
            "task_id": task.task_id,
            "reason": "missing_or_expired_session",
        }, ensure_ascii=False))

    query_result = process_task(task)
    available_days = query_result.get("all_schedule_days") or []
    if query_result.get("status") == "schedule_query_no_data" or not available_days:
        return None, {
            "schedule_days": available_days,
            "unavailable_reason": query_result.get("unavailable_reason"),
            "is_reschedule": query_result.get("appointment_mode") == "reschedule",
            "appointment_mode": query_result.get("appointment_mode", "unknown"),
            "appointment_mode_source": query_result.get("appointment_mode_source"),
        }, False

    api = connect_task_browser_api(task)
    schedule = take_live_schedule_context(task)
    if schedule is None:
        print(json.dumps({
            'status': 'booking_schedule_context_missing',
            'task_id': task.task_id,
            'next_action': 'stop_without_requery',
            'avoided_extra_date_query': True,
        }, ensure_ascii=False))
        api.close()
        raise ProtocolError(
            'The login query completed without a reusable date token; '
            'the booking attempt stopped to avoid a duplicate date request'
        )
    else:
        print(json.dumps({
            "status": "booking_schedule_reused_from_login_query",
            "task_id": task.task_id,
            "date_token_present": bool(schedule.get("token")),
            "avoided_extra_date_query": True,
        }, ensure_ascii=False))
    return api, schedule, False


def book_task_now(
    task: UsVisaTask,
    prepared_schedule: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Reuse this account lifecycle and immediately submit the first exact match."""
    # 旧账号周期已经结束时，其浏览器、会话和日期 Token 都不能继续复用。
    if recycle_expired_account_cycle(task):
        prepared_schedule = None
    if prepared_schedule is not None:
        api = connect_task_browser_api(task)
        schedule = prepared_schedule
        session_reused = True
        print(json.dumps({
            "status": "booking_schedule_reused_from_query",
            "task_id": task.task_id,
            "date_token_present": bool(schedule.get("token")),
            "avoided_extra_date_query": True,
        }, ensure_ascii=False))
    else:
        api, schedule, session_reused = prepare_booking_schedule(task)
    unavailable_reason = schedule.get("unavailable_reason")
    if unavailable_reason:
        if api is not None:
            api.close()
        return {
            "task_id": task.task_id,
            "status": "appointment_skipped_no_schedule_data",
            "unavailable_reason": unavailable_reason,
            "unavailable_reason_message": unavailable_reason_message(unavailable_reason),
            "session_reused": session_reused,
        }
    days = matching_days_for_task(task, schedule.get("schedule_days") or [])
    # 命中多个日期时随机打乱查询顺序；每个日期仍然只会使用网站实际返回的可用时段。
    random.shuffle(days)
    if api is None:
        return {
            "task_id": task.task_id,
            "status": "no_matching_time_entry",
            "matched_day_count": len(days),
            "session_reused": session_reused,
        }
    try:
        for day in days:
            print(json.dumps({
                "status": "appointment_entries_query_started",
                "task_id": task.task_id,
                "date": str(day.get("Date") or "")[:10],
            }, ensure_ascii=False))
            entries_result = booking_fetch_with_challenge_recovery(
                task,
                "query_entries",
                lambda: api.schedule_entries(schedule, day),
                api=api,
            )
            entries = entries_result.get("entries") or []
            print(json.dumps({
                "status": "appointment_entries_query_completed",
                "task_id": task.task_id,
                "date": str(day.get("Date") or "")[:10],
                "entry_count": len(entries),
                "available_times": [
                    item.get("Time") or item.get("Name") for item in entries
                ],
            }, ensure_ascii=False))
            entry = select_entry_for_task(task, day, entries)
            if entry is None:
                continue
            print(json.dumps({
                "status": "appointment_submit_started",
                "task_id": task.task_id,
                "date": str(day.get("Date") or "")[:10],
                "time": entry.get("Time") or entry.get("Name"),
                "num": entry.get("Num"),
            }, ensure_ascii=False))
            submit_result = booking_fetch_with_challenge_recovery(
                task,
                "submit_appointment",
                lambda: api.submit_appointment(
                    schedule,
                    day,
                    entry,
                    str(entries_result.get("token") or ""),
                    confirm=True,
                ),
                api=api,
            )
            print(json.dumps({
                "status": "appointment_submit_completed",
                "task_id": task.task_id,
                "has_error": bool(submit_result.get("HasError")),
                "all_scheduled": submit_result.get("AllScheduled"),
                "confirmed_success": appointment_submission_succeeded(submit_result),
            }, ensure_ascii=False))
            if not appointment_submission_succeeded(submit_result):
                raise RuntimeError(f"Appointment API rejected the request: {submit_result}")
            # 服务器任务状态只在网站明确确认全部申请人预约成功后更新。
            return {
                "task_id": task.task_id,
                "status": "appointment_success",
                "appointment_mode": str(
                    schedule.get("appointment_mode")
                    or appointment_mode_name(bool(schedule.get("is_reschedule")))
                ),
                "appointment_mode_source": schedule.get("appointment_mode_source"),
                "date": str(day.get("Date") or "")[:10],
                "time": entry.get("Time") or entry.get("Name"),
                "num": entry.get("Num"),
                "session_reused": session_reused,
                "post_success_pending": True,
            }
        return {
            "task_id": task.task_id,
            "status": "no_matching_time_entry",
            "matched_day_count": len(days),
            "session_reused": session_reused,
        }
    finally:
        api.close()


# ---------------------------------------------------------------------------
# 简单单轮入口与常驻多账户调度器
# ---------------------------------------------------------------------------
async def run_cycle(fetch_only: bool = False) -> list[dict[str, Any]]:
    """Fetch one server batch and process its jobs sequentially."""
    tasks, batch_fetch = await fetch_complete_task_batch()
    print(json.dumps({
        "status": "fetched",
        "task_count": len(tasks),
        "batch_fetch": batch_fetch,
    }, ensure_ascii=False))
    summaries = [
        {
            "status": "task_received",
            "task_id": task.task_id,
            "center": task.center,
            "source_type": task.source_type,
            "visa_class": task.visa_class,
            "appointment_mode": appointment_mode_name(task.is_reschedule),
            "appointment_mode_source": "task_phone",
            "applicant_count": len(parse_json_list(task.record.get("applicationData"), "applicationData")),
            "booking_windows": [
                {
                    "start_date": window.start_date.isoformat(),
                    "end_date": window.end_date.isoformat(),
                    "time_start": window.start_time,
                    "time_end": window.end_time,
                }
                for window in task.booking_windows
            ],
            "target_dates": list(task.target_dates),
            "target_schedule_windows": [
                {
                    "date": window.date,
                    "time_start": window.time_start,
                    "time_end": window.time_end,
                }
                for window in task.target_schedule_windows
            ],
        }
        for task in tasks
    ]
    for summary in summaries:
        print(json.dumps(summary, ensure_ascii=False))
    if fetch_only:
        return summaries

    results: list[dict[str, Any]] = []
    async def execute(task: UsVisaTask) -> dict[str, Any]:
        """在线程中执行阻塞任务，并把异常转换成结构化结果。"""

        try:
            return await asyncio.to_thread(process_task, task)
        except Exception as exc:
            return {
                "task_id": task.task_id,
                "status": "error",
                "center": task.center,
                "visa_class": task.visa_class,
                "error": f"{type(exc).__name__}: {exc}",
            }

    for task in tasks:
        result = await execute(task)
        results.append(result)
        print(json.dumps(result, ensure_ascii=False, default=str))
    return results


async def scheduler(
    once: bool = False,
    fetch_only: bool = False,
    poll_interval: float = POLL_INTERVAL_SECONDS,
    *,
    notifications_enabled: bool = False,
    booking_enabled: bool = True,
) -> int:
    """Run configurable online account slots backed by a round-robin queue."""
    execution_groups = load_execution_groups()
    execution_group_by_key = {group.key: group for group in execution_groups}
    # Keep the legacy single-group scheduler synchronous.  Background query
    # jobs are only needed when the user configured multiple leaf groups;
    # this preserves the original one-account/one-query lifecycle while
    # allowing Beijing/F1, Beijing/B1/B2, Shanghai, etc. to run in parallel.
    parallel_group_workers = sum(
        group.online_account_limit or ONLINE_ACCOUNT_LIMIT
        for group in execution_groups
    ) > 1

    def create_group_slots() -> list[AccountSlot]:
        """Create the original number of account slots independently per leaf."""
        slots: list[AccountSlot] = []
        for group in execution_groups:
            for group_slot_index in range(
                1,
                (group.online_account_limit or ONLINE_ACCOUNT_LIMIT) + 1,
            ):
                slots.append(AccountSlot(
                    index=len(slots) + 1,
                    group_key=group.key,
                    group_name=group.name,
                    group_slot_index=group_slot_index,
                    task_end_pause_seconds=group.task_end_pause_seconds,
                    worker_start_stagger_seconds=(
                        group.worker_start_stagger_seconds
                    ),
                    active_time_ranges=group.active_time_ranges,
                ))
        return slots

    slots = create_group_slots()
    state_date = ""
    daily_counts: dict[str, int] = {}
    batch_tasks: list[UsVisaTask] = []
    batch_executed_task_ids: set[str] = set()
    batch_completed_keys: set[str] = set()
    batch_error_keys: set[str] = set()
    successful_booking_task_ids: set[str] = set()
    batch_number = 0
    booking_pauses: dict[str, float] = {}
    group_next_refill_at: dict[str, float] = {
        group.key: 0.0 for group in execution_groups
    }
    account_cooldowns = load_account_cooldowns()

    async def refill_execution_group_task_arrays(
        groups: list[ExecutionGroup],
    ) -> bool:
        """Refresh only exhausted/blocked group arrays without disturbing peers."""

        nonlocal batch_tasks
        requested_keys = {group.key for group in groups}
        print(json.dumps({
            "status": "execution_group_task_refill_started",
            "execution_groups": [group.name for group in groups],
            "execution_group_keys": sorted(requested_keys),
            "next_action": "fetch_and_supplement_matching_group_tasks",
        }, ensure_ascii=False))
        try:
            fetched_tasks, batch_fetch = await fetch_complete_task_batch()
        except Exception as exc:
            print(json.dumps({
                "status": "execution_group_task_refill_failed",
                "execution_groups": [group.name for group in groups],
                "error": f"{type(exc).__name__}: {exc}",
                "next_action": "retry_group_refill_after_poll_interval",
            }, ensure_ascii=False))
            return False

        fetched_by_group: dict[str, list[UsVisaTask]] = {
            group.key: [] for group in groups
        }
        seen_fetched_ids: set[str] = set()
        for task in fetched_tasks:
            if task.task_id in successful_booking_task_ids:
                print(json.dumps({
                    "status": "task_refill_skipped_locally_booked",
                    "task_id": task.task_id,
                    "next_action": "wait_for_background_server_status_update",
                }, ensure_ascii=False))
                continue
            group = execution_group_for_task(task, execution_groups)
            if group is None or group.key not in requested_keys:
                continue
            if task.task_id in seen_fetched_ids:
                continue
            seen_fetched_ids.add(task.task_id)
            fetched_by_group[group.key].append(task)

        changed = False
        refill_results: list[dict[str, Any]] = []
        for group in groups:
            current_group_tasks = tasks_for_execution_group(batch_tasks, group)
            current_task_ids = [task.task_id for task in current_group_tasks]
            current_account_keys = {
                task_pause_key(task) for task in current_group_tasks
            }
            fetched_group_tasks = fetched_by_group[group.key]
            fetched_task_ids = [task.task_id for task in fetched_group_tasks]
            group_has_active_work = any(
                slot.group_key == group.key
                and (
                    slot.active_key is not None
                    or slot.prepared_key is not None
                    or slot.prelogin_job is not None
                )
                for slot in slots
            )
            group_has_unexecuted_task = any(
                task.task_id not in batch_executed_task_ids
                for task in current_group_tasks
            )
            cycle_exhausted = (
                not group_has_active_work and not group_has_unexecuted_task
            )

            added_task_ids: list[str] = []
            updated_task_ids: list[str] = []
            reset_task_ids: list[str] = []
            if cycle_exhausted:
                reset_task_ids = [
                    task_id
                    for task_id in current_task_ids
                    if task_id in batch_executed_task_ids
                ]
                batch_tasks = [
                    task
                    for task in batch_tasks
                    if execution_group_for_task(task, execution_groups) is None
                    or execution_group_for_task(task, execution_groups).key != group.key
                ]
                batch_executed_task_ids.difference_update(current_task_ids)
                batch_completed_keys.difference_update(current_account_keys)
                batch_error_keys.difference_update(current_account_keys)
                batch_tasks.extend(fetched_group_tasks)
                added_task_ids = fetched_task_ids
                changed = changed or bool(
                    current_task_ids or fetched_group_tasks or reset_task_ids
                )
                refill_mode = "replace_exhausted_group_array"
            else:
                existing_indexes = {
                    task.task_id: index for index, task in enumerate(batch_tasks)
                }
                for task in fetched_group_tasks:
                    existing_index = existing_indexes.get(task.task_id)
                    if existing_index is None:
                        batch_tasks.append(task)
                        existing_indexes[task.task_id] = len(batch_tasks) - 1
                        added_task_ids.append(task.task_id)
                        batch_completed_keys.discard(task_pause_key(task))
                        batch_error_keys.discard(task_pause_key(task))
                        changed = True
                    elif task.task_id not in batch_executed_task_ids:
                        batch_tasks[existing_index] = task
                        updated_task_ids.append(task.task_id)
                refill_mode = "supplement_group_array"

            refill_results.append({
                "execution_group": group.name,
                "execution_group_key": group.key,
                "mode": refill_mode,
                "previous_task_ids": current_task_ids,
                "fetched_task_ids": fetched_task_ids,
                "added_task_ids": added_task_ids,
                "updated_task_ids": updated_task_ids,
                "reset_task_ids": reset_task_ids,
            })

        print(json.dumps({
            "status": "execution_group_task_refill_completed",
            "batch_fetch": batch_fetch,
            "groups": refill_results,
            "batch_task_ids": [task.task_id for task in batch_tasks],
            "next_action": (
                "schedule_next_matching_group_task"
                if changed else "wait_and_refill_group_again"
            ),
        }, ensure_ascii=False))
        return changed

    def cooled_account_keys() -> set[str]:
        """Return currently paused accounts and lazily remove expired entries."""
        expired_removed = False
        active: set[str] = set()
        for key in list(account_cooldowns):
            if account_cooldown_remaining(account_cooldowns, key) > 0:
                active.add(key)
            else:
                expired_removed = True
        if expired_removed:
            save_account_cooldowns(account_cooldowns)
        return active

    async def close_and_delete_task_environment(
        task: UsVisaTask,
        *,
        reason: str,
    ) -> str | None:
        """Always close/delete one finished task environment while keeping its two-day cache."""

        cleanup_error: str | None = None
        try:
            await asyncio.to_thread(retire_account_environment, task)
        except Exception as exc:
            cleanup_error = f"{type(exc).__name__}: {exc}"
            invalidate_account_sessions(task)
            clear_account_lifecycle(task)
        print(json.dumps({
            "status": "task_environment_closed_and_deleted",
            "task_id": task.task_id,
            "reason": reason,
            "cleanup_error": cleanup_error,
            "schedule_context_cache_preserved": task.schedule_context_file.exists(),
        }, ensure_ascii=False))
        return cleanup_error

    def pending_batch_tasks() -> list[UsVisaTask]:
        """Return tasks that have not started in the current fixed batch."""
        return [
            task
            for task in batch_tasks
            if task.task_id not in batch_executed_task_ids
        ]

    def register_batch_task_execution(
        task: UsVisaTask,
        *,
        reason: str,
    ) -> bool:
        """Atomically reserve one task ID so the batch never starts it twice."""
        if task.task_id in batch_executed_task_ids:
            print(json.dumps({
                "status": "task_execution_skipped_already_registered",
                "task_id": task.task_id,
                "reason": reason,
                "executed_task_ids": sorted(batch_executed_task_ids),
            }, ensure_ascii=False))
            return False
        batch_executed_task_ids.add(task.task_id)
        account_key = task_pause_key(task)
        account_has_pending_task = any(
            candidate.task_id not in batch_executed_task_ids
            and task_pause_key(candidate) == account_key
            for candidate in batch_tasks
        )
        if not account_has_pending_task:
            batch_completed_keys.add(account_key)
        print(json.dumps({
            "status": "task_execution_registered",
            "task_id": task.task_id,
            "reason": reason,
            "executed_task_count": len(batch_executed_task_ids),
            "executed_task_ids": sorted(batch_executed_task_ids),
            "remaining_task_ids": [
                candidate.task_id
                for candidate in batch_tasks
                if candidate.task_id not in batch_executed_task_ids
            ],
        }, ensure_ascii=False))
        return True

    def booking_pause_remaining(account_key: str) -> float:
        """Return the remaining post-match pause and remove expired entries."""
        deadline = booking_pauses.get(account_key, 0.0)
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            booking_pauses.pop(account_key, None)
            return 0.0
        return remaining

    def reserve_booking_attempt(task: UsVisaTask) -> tuple[bool, str | None, int, int]:
        """Reserve the account pause and matched-booking overflow allowance."""
        now_monotonic = time.monotonic()
        key = task_pause_key(task)
        if account_cooldown_remaining(account_cooldowns, key) > 0:
            return False, "account_login_paused", daily_counts.get(key, 0), (
                MAX_DAILY_QUERIES_PER_ACCOUNT + MATCHED_BOOKING_EXTRA_QUERIES
            )
        if booking_pause_remaining(key) > 0:
            return False, "account_booking_paused", daily_counts.get(key, 0), (
                MAX_DAILY_QUERIES_PER_ACCOUNT + MATCHED_BOOKING_EXTRA_QUERIES
            )
        allowed, daily_count, allowed_limit = reserve_matched_booking_query(
            task,
            daily_counts,
            now=datetime.now(CHINA_TIMEZONE),
        )
        if not allowed:
            return False, "matched_booking_extra_limit_reached", daily_count, allowed_limit
        booking_pauses[key] = now_monotonic + TASK_PAUSE_SECONDS
        return True, None, daily_count, allowed_limit

    async def booking_worker(
        task: UsVisaTask,
        prepared_schedule: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """执行一个账户的即时预约，并统一处理 429、冷却和通知。"""

        retain_environment = False
        try:
            if prepared_schedule is None:
                result = await asyncio.to_thread(book_task_now, task)
            else:
                result = await asyncio.to_thread(
                    book_task_now, task, prepared_schedule
                )
        except TemporaryBlockDeferred as exc:
            retain_environment = True
            result = {
                "task_id": task.task_id,
                "status": "appointment_temporary_block_deferred",
                "stage": exc.stage,
                "error": str(exc.cause),
                "temporary_block_wait_seconds": round(exc.wait_seconds, 3),
                "account_failure_recorded": False,
                "authenticated_session_retained": True,
                "environment_retained": True,
                "next_action": "keep_current_account_and_retry_booking_on_next_match",
            }
        except SchedulePageError as exc:
            cooldown_seconds = float(exc.retry_after or LOGIN_FAILURE_PAUSE_SECONDS)
            item = set_account_cooldown(
                task,
                account_cooldowns,
                cooldown_seconds,
                reason=f"schedule_page_{exc.kind}",
            )
            result = {
                "task_id": task.task_id,
                "status": "appointment_schedule_page_error",
                "error": str(exc),
                "error_kind": exc.kind,
                "error_id": exc.error_id,
                "cooldown_seconds": int(cooldown_seconds),
                "cooldown_until": datetime.fromtimestamp(
                    item["deadline"], CHINA_TIMEZONE
                ).isoformat(timespec="seconds"),
                "exit_ip": item.get("exit_ip"),
            }
        except ScheduleRateLimited as exc:
            retry_after = float(exc.retry_after or RATE_LIMIT_DEFAULT_RETRY_SECONDS)
            cooldown_seconds = retry_after + RATE_LIMIT_COOLDOWN_BUFFER_SECONDS
            detected_mode = rate_limit_appointment_mode(exc, task)
            item = set_account_cooldown(
                task,
                account_cooldowns,
                cooldown_seconds,
                reason="schedule_http_429",
                retry_after_seconds=retry_after,
            )
            result = {
                "task_id": task.task_id,
                "status": "appointment_rate_limited",
                "retry_after_seconds": int(retry_after),
                "cooldown_seconds": int(cooldown_seconds),
                "cooldown_until": datetime.fromtimestamp(
                    item["deadline"], CHINA_TIMEZONE
                ).isoformat(timespec="seconds"),
                "exit_ip": item.get("exit_ip"),
                "appointment_mode": detected_mode,
            }
        except Exception as exc:
            login_failed = not session_is_fresh(task.session_file)
            cooldown_item = (
                set_account_cooldown(
                    task,
                    account_cooldowns,
                    LOGIN_FAILURE_PAUSE_SECONDS,
                    reason="booking_login_request_failed",
                )
                if login_failed else None
            )
            result = {
                "task_id": task.task_id,
                "status": "appointment_error",
                "error": f"{type(exc).__name__}: {exc}",
                "login_request_failed": login_failed,
                "cooldown_seconds": (
                    int(LOGIN_FAILURE_PAUSE_SECONDS) if cooldown_item else 0
                ),
            }
        if (
            result.get("status") == "appointment_success"
            and result.get("post_success_pending")
        ):
            submit_background_side_effect(
                "booking_success_notification_and_server_update",
                task.task_id,
                complete_booking_success_side_effects,
                task,
                dict(result),
                notifications_enabled=notifications_enabled,
            )
            result["post_success_background_scheduled"] = True
        print(json.dumps(result, ensure_ascii=False, default=str))
        if notifications_enabled:
            if result.get("status") == "appointment_rate_limited":
                await asyncio.to_thread(
                    notify_account_rate_limited,
                    task,
                    stage="booking",
                    retry_after_seconds=float(result["retry_after_seconds"]),
                    cooldown_seconds=float(result["cooldown_seconds"]),
                    cooldown_until=str(result["cooldown_until"]),
                    exit_ip=result.get("exit_ip"),
                    appointment_mode=str(result.get("appointment_mode") or "unknown"),
                )
            elif result.get("status") == "appointment_schedule_page_error":
                await asyncio.to_thread(
                    notify_schedule_page_error,
                    task,
                    stage="booking",
                    error=SchedulePageError(
                        str(result.get("error") or "Schedule page error"),
                        kind=str(result.get("error_kind") or "schedule_alert"),
                        error_id=result.get("error_id"),
                        retry_after=int(result.get("cooldown_seconds") or 600),
                    ),
                    cooldown_seconds=float(result["cooldown_seconds"]),
                    cooldown_until=str(result["cooldown_until"]),
                    exit_ip=result.get("exit_ip"),
                )
        try:
            return result
        finally:
            if retain_environment:
                print(json.dumps({
                    "status": "booking_environment_retained_after_temporary_block",
                    "task_id": task.task_id,
                    "authenticated_session_retained": True,
                    "environment_retained": True,
                    "next_action": "retry_on_next_matching_round",
                }, ensure_ascii=False), flush=True)
            else:
                await close_and_delete_task_environment(
                    task,
                    reason=str(result.get("status") or "booking_finished"),
                )

    async def prelogin_worker(task: UsVisaTask) -> dict[str, Any]:
        """后台预登录下一账户，避免切换槽位后再等待完整登录链路。"""

        try:
            return await asyncio.to_thread(process_task, task, login_only=True)
        except ScheduleRateLimited as exc:
            retry_after = float(exc.retry_after or RATE_LIMIT_DEFAULT_RETRY_SECONDS)
            cooldown_seconds = retry_after + RATE_LIMIT_COOLDOWN_BUFFER_SECONDS
            detected_mode = rate_limit_appointment_mode(exc, task)
            item = set_account_cooldown(
                task,
                account_cooldowns,
                cooldown_seconds,
                reason="schedule_http_429",
                retry_after_seconds=retry_after,
            )
            result = {
                "task_id": task.task_id,
                "status": "account_prelogin_rate_limited",
                "retry_after_seconds": int(retry_after),
                "cooldown_seconds": int(cooldown_seconds),
                "cooldown_until": datetime.fromtimestamp(
                    item["deadline"], CHINA_TIMEZONE
                ).isoformat(timespec="seconds"),
                "exit_ip": item.get("exit_ip"),
                "appointment_mode": detected_mode,
            }
            if notifications_enabled:
                await asyncio.to_thread(
                    notify_account_rate_limited,
                    task,
                    stage="prelogin",
                    retry_after_seconds=retry_after,
                    cooldown_seconds=cooldown_seconds,
                    cooldown_until=str(result["cooldown_until"]),
                    exit_ip=result.get("exit_ip"),
                    appointment_mode=detected_mode,
                )
            await close_and_delete_task_environment(
                task,
                reason="account_prelogin_rate_limited",
            )
            return result
        except Exception as exc:
            item = set_account_cooldown(
                task,
                account_cooldowns,
                LOGIN_FAILURE_PAUSE_SECONDS,
                reason="prelogin_failed",
            )
            result = {
                "task_id": task.task_id,
                "status": "account_prelogin_error",
                "error": f"{type(exc).__name__}: {exc}",
                "cooldown_seconds": int(LOGIN_FAILURE_PAUSE_SECONDS),
                "cooldown_until": datetime.fromtimestamp(
                    item["deadline"], CHINA_TIMEZONE
                ).isoformat(timespec="seconds"),
            }
            await close_and_delete_task_environment(
                task,
                reason="account_prelogin_error",
            )
            return result

    async def collect_prelogin(
        slot: AccountSlot,
        *,
        wait: bool = False,
    ) -> dict[str, Any] | None:
        """Collect one slot's background login and mark the account prepared."""
        job = slot.prelogin_job
        if job is None or (not wait and not job.done()):
            return None
        account_key = slot.prelogin_key
        try:
            result = await job
        except Exception as exc:
            result = {
                "status": "account_prelogin_error",
                "error": f"{type(exc).__name__}: {exc}",
            }
        print(json.dumps({
            **result,
            "slot": slot.index,
        }, ensure_ascii=False, default=str))
        slot.prelogin_job = None
        slot.prelogin_key = None
        if result.get("status") == "account_prelogin_ready":
            slot.prepared_key = account_key
        return result

    def reserved_account_keys(excluding_slot: AccountSlot | None = None) -> set[str]:
        """Return accounts already active or reserved by another online slot."""
        reserved: set[str] = set()
        for candidate_slot in slots:
            if candidate_slot is excluding_slot:
                continue
            for key in (
                candidate_slot.active_key,
                candidate_slot.prepared_key,
                candidate_slot.prelogin_key,
            ):
                if key:
                    reserved.add(key)
        return reserved

    def prepared_task_for_slot(
        slot: AccountSlot,
        task_by_key: dict[tuple[str, str], UsVisaTask],
    ) -> UsVisaTask | None:
        """Return a still-eligible prepared account reserved for this slot."""
        key = slot.prepared_key
        if not key:
            return None
        if key in batch_completed_keys:
            slot.prepared_key = None
            return None
        if key in reserved_account_keys(slot):
            slot.prepared_key = None
            return None
        task = task_by_key.get((slot.group_key, key))
        if (
            task is None
            or daily_counts.get(key, 0) >= MAX_DAILY_QUERIES_PER_ACCOUNT
            or account_cooldown_remaining(account_cooldowns, key) > 0
        ):
            slot.prepared_key = None
            return None
        return task

    def task_for_slot(
        slot: AccountSlot,
        task_by_key: dict[tuple[str, str], UsVisaTask],
    ) -> UsVisaTask | None:
        """Resolve an active/prepared account inside its own execution group."""
        if not slot.active_key:
            return None
        return task_by_key.get((slot.group_key, slot.active_key))

    def activate_slot(
        slot: AccountSlot,
        task: UsVisaTask,
        *,
        stagger_initial_query: bool,
    ) -> None:
        """Activate an account while preserving the slot's evenly staggered phase."""
        lifecycle_started_at = account_lifecycle_started_at(task)
        if lifecycle_started_at is not None and account_lifecycle_remaining_seconds(task) <= 0:
            try:
                retire_account_environment(task)
            except Exception:
                invalidate_account_sessions(task)
                clear_account_lifecycle(task)
        # One account execution starts when it occupies an online slot. CF,
        # login and date-query time all count toward the same 20-minute cycle.
        ensure_account_lifecycle_started(task)
        key = task_pause_key(task)
        slot.active_key = key
        slot.active_has_run = False
        slot.query_job = None
        slot.query_task_id = None
        slot.query_started_at = 0.0
        slot.next_task_allowed_at = 0.0
        if stagger_initial_query and not slot.initial_stagger_applied:
            if slot.worker_start_stagger_seconds is None:
                delay = slot_query_stagger_seconds(slot.index)
            else:
                delay = worker_start_delay_seconds(
                    slot.group_slot_index,
                    slot.worker_start_stagger_seconds,
                )
            slot.initial_stagger_applied = True
            slot.next_query_at = 0.0 if once else time.monotonic() + delay
        else:
            # A replacement account has already waited for the previous
            # account's lifecycle to finish. Do not inherit that account's
            # future five-minute query deadline; query as soon as it takes over.
            slot.next_query_at = 0.0
        if slot.prepared_key == key:
            slot.prepared_key = None

    def prewarm_pool_should_prepare() -> bool:
        """Keep warm environments only while at least one execution group is active."""

        now_beijing = datetime.now(CHINA_TIMEZONE)
        return any(
            execution_group_is_active(group, now_beijing)
            for group in execution_groups
        )

    prewarm_manager_task: asyncio.Task[None] | None = None
    if PREWARM_ENVIRONMENT_POOL_SIZE > 0 and not once and not fetch_only:
        prewarm_manager_task = asyncio.create_task(
            prewarm_pool_maintainer(prewarm_pool_should_prepare),
            name="usvisa-prewarm-environment-pool",
        )

    print(json.dumps({
        "status": "account_slot_scheduler_started",
        "online_account_limit": len(slots),
        "default_online_account_limit": ONLINE_ACCOUNT_LIMIT,
        "execution_group_count": len(execution_groups),
        "execution_groups": [
            {
                "name": group.name,
                "key": group.key,
                "center": group.center,
                "visa_classes": list(group.visa_classes),
                "slot_count": group.online_account_limit or ONLINE_ACCOUNT_LIMIT,
                "worker_start_stagger_seconds": group.worker_start_stagger_seconds,
                "task_end_pause_seconds": group.task_end_pause_seconds,
                "active_time_ranges": execution_group_time_range_labels(group),
            }
            for group in execution_groups
        ],
        "worker_count": len(slots),
        "query_interval_seconds": ACCOUNT_QUERY_INTERVAL_SECONDS,
        "aggregate_query_spacing_seconds": aggregate_query_spacing_seconds(),
        "query_jitter_plus_minus_seconds": ACCOUNT_QUERY_JITTER_SECONDS,
        "prelogin_remaining_seconds": NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS,
        "session_ttl_seconds": LOGIN_TTL_SECONDS,
        "account_lifecycle_ttl_seconds": LOGIN_TTL_SECONDS,
        "max_queries_per_account_lifecycle": MAX_QUERIES_PER_ACCOUNT_LIFECYCLE,
        "max_matched_booking_accounts_per_release": (
            MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE
        ),
        "network_rotation_attempts": BLOCK_ROTATION_ATTEMPTS,
        "prewarm_environment_pool_size": PREWARM_ENVIRONMENT_POOL_SIZE,
        "prewarm_environment_max_age_seconds": PREWARM_ENVIRONMENT_MAX_AGE_SECONDS,
        "prewarm_environment_health_check_seconds": PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS,
        "prewarm_environment_keepalive_seconds": PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS,
        "prewarm_pool_background_task_started": prewarm_manager_task is not None,
        "active_hours": f"{ACTIVE_START_HOUR:02d}:00-{ACTIVE_END_HOUR:02d}:00",
        "max_daily_queries_per_account": MAX_DAILY_QUERIES_PER_ACCOUNT,
        "persisted_account_cooldown_count": len(account_cooldowns),
        "rate_limit_cooldown_buffer_seconds": int(RATE_LIMIT_COOLDOWN_BUFFER_SECONDS),
        "login_failure_pause_seconds": int(LOGIN_FAILURE_PAUSE_SECONDS),
        "account_recycle_pause_seconds": int(ACCOUNT_RECYCLE_PAUSE_SECONDS),
        "worker_task_end_pause_enabled": any(
            group.task_end_pause_seconds > 0 for group in execution_groups
        ),
        "configured_task_end_pause_scope": "between_tasks_per_execution_group",
        "task_batch_mode": "per_group_task_arrays_with_account_owned_cooldowns",
    }, ensure_ascii=False))

    while True:
        now_beijing = datetime.now(CHINA_TIMEZONE)
        today = now_beijing.date().isoformat()
        if today != state_date:
            for slot in slots:
                if slot.prelogin_job is not None:
                    await collect_prelogin(slot, wait=True)
            state_date = today
            daily_counts = load_daily_query_counts(now_beijing)
            slots = create_group_slots()
            batch_tasks = []
            batch_executed_task_ids = set()
            batch_completed_keys = set()
            batch_error_keys = set()
            group_next_refill_at = {
                group.key: 0.0 for group in execution_groups
            }
            print(json.dumps({
                "status": "daily_query_counts_loaded",
                "date": today,
                "tracked_account_count": len(daily_counts),
            }, ensure_ascii=False))

        active_execution_groups = [
            group
            for group in execution_groups
            if execution_group_is_active(group, now_beijing)
        ]
        if not active_execution_groups:
            sleep_seconds = min(
                seconds_until_execution_group_active(group, now_beijing)
                for group in execution_groups
            )
            print(json.dumps({
                "status": "outside_active_hours",
                "current_time": now_beijing.isoformat(timespec="seconds"),
                "active_hours": {
                    group.name: execution_group_time_range_labels(group)
                    for group in execution_groups
                },
                "sleep_seconds": round(sleep_seconds, 2),
                "next_action": "wait_until_active_start",
            }, ensure_ascii=False))
            if once:
                return 0
            await asyncio.sleep(sleep_seconds)
            continue

        if fetch_only or not batch_tasks:
            if not fetch_only:
                print(json.dumps({
                    "status": "task_batch_refreshing",
                    "next_batch_number": batch_number + 1,
                    "refresh_reason": "previous_batch_exhausted",
                }, ensure_ascii=False))
            try:
                fetched_tasks, batch_fetch = await fetch_complete_task_batch()
            except Exception as exc:
                print(json.dumps({"status": "cycle_error", "error": f"{type(exc).__name__}: {exc}"}, ensure_ascii=False))
                if once:
                    return 1
                await asyncio.sleep(poll_interval)
                continue

            routed_tasks: list[UsVisaTask] = []
            for task in fetched_tasks:
                if task.task_id in successful_booking_task_ids:
                    print(json.dumps({
                        "status": "task_fetch_skipped_locally_booked",
                        "task_id": task.task_id,
                        "next_action": "wait_for_background_server_status_update",
                    }, ensure_ascii=False))
                    continue
                group = execution_group_for_task(task, execution_groups)
                if group is None:
                    print(json.dumps({
                        "status": "task_execution_group_unmatched",
                        "task_id": task.task_id,
                        "center": task.center,
                        "visa_class": task.visa_class,
                        "next_action": "skip_without_login_or_environment",
                    }, ensure_ascii=False))
                    continue
                routed_tasks.append(task)
                print(json.dumps({
                    "status": "task_execution_group_routed",
                    "task_id": task.task_id,
                    "center": task.center,
                    "visa_class": task.visa_class,
                    "execution_group": group.name,
                    "execution_group_key": group.key,
                }, ensure_ascii=False))
            fetched_tasks = routed_tasks

            print(json.dumps({
                "status": "fetched",
                "task_count": len(fetched_tasks),
                "batch_fetch": batch_fetch,
            }, ensure_ascii=False))
            if fetch_only:
                for task in fetched_tasks:
                    print(json.dumps({
                        "status": "task_received",
                        "task_id": task.task_id,
                        "center": task.center,
                        "visa_class": task.visa_class,
                        "execution_group": (
                            execution_group_for_task(task, execution_groups).name
                            if execution_group_for_task(task, execution_groups)
                            else None
                        ),
                        "appointment_mode": appointment_mode_name(task.is_reschedule),
                        "appointment_mode_source": "task_phone",
                        "target_dates": list(task.target_dates),
                    }, ensure_ascii=False))
                if once:
                    return 0
                await asyncio.sleep(poll_interval)
                continue

            if not fetched_tasks:
                if once:
                    return 0
                await asyncio.sleep(poll_interval)
                continue

            batch_number += 1
            batch_tasks = list(fetched_tasks)
            batch_executed_task_ids = set()
            batch_completed_keys = set()
            batch_error_keys = set()
            next_refill_at = time.monotonic() + max(0.1, poll_interval)
            group_next_refill_at = {
                group.key: next_refill_at for group in execution_groups
            }
            print(json.dumps({
                "status": "task_batch_saved",
                "batch_number": batch_number,
                "task_count": len(batch_tasks),
                "account_count": len(unique_account_tasks(batch_tasks)),
                "task_ids": [task.task_id for task in batch_tasks],
                "executed_task_ids": [],
                "next_action": "pop_accounts_until_batch_exhausted",
            }, ensure_ascii=False))

        tasks = batch_tasks
        if not tasks:
            if once:
                return 0
            await asyncio.sleep(poll_interval)
            continue

        account_tasks = unique_account_tasks(pending_batch_tasks())
        task_by_key: dict[tuple[str, str], UsVisaTask] = {}
        for task in account_tasks:
            group = execution_group_for_task(task, execution_groups)
            if group is not None:
                task_by_key.setdefault((group.key, task_pause_key(task)), task)
        # Executed task IDs are removed from the pending queue, but an account
        # that already occupies a slot must remain addressable until its hard
        # lifecycle expires. Otherwise the next loop treats the active account
        # as removed and starts the next task immediately after one query.
        for slot in slots:
            if slot.active_key is None or (slot.group_key, slot.active_key) in task_by_key:
                continue
            active_task = next(
                (
                    task
                    for task in batch_tasks
                    if task_pause_key(task) == slot.active_key
                    and execution_group_for_task(task, execution_groups)
                    and execution_group_for_task(task, execution_groups).key == slot.group_key
                ),
                None,
            )
            if active_task is not None:
                task_by_key[(slot.group_key, slot.active_key)] = active_task
        cooled_account_keys()

        for slot in slots:
            await collect_prelogin(slot)

        for slot in slots:
            if slot.prepared_key is not None:
                prepared_task_for_slot(slot, task_by_key)
            if (
                slot.active_key is not None
                and (slot.group_key, slot.active_key) not in task_by_key
            ):
                previous_key = slot.active_key
                batch_completed_keys.add(previous_key)
                if slot.prelogin_job is not None:
                    await collect_prelogin(slot, wait=True)
                previous_task = next(
                    (
                        task
                        for task in batch_tasks
                        if task_pause_key(task) == previous_key
                        and execution_group_for_task(task, execution_groups)
                        and execution_group_for_task(task, execution_groups).key == slot.group_key
                    ),
                    None,
                )
                if previous_task is not None:
                    await close_and_delete_task_environment(
                        previous_task,
                        reason="active_account_removed_from_queue",
                    )
                worker_pause_seconds = max(0.0, slot.task_end_pause_seconds)
                if worker_pause_seconds > 0:
                    slot.next_task_allowed_at = max(
                        slot.next_task_allowed_at,
                        time.monotonic() + worker_pause_seconds,
                    )
                group_next_refill_at[slot.group_key] = 0.0
                slot.active_key = None
                slot.active_has_run = False
                slot.next_query_at = 0.0
                print(json.dumps({
                    "status": "active_account_removed_from_queue",
                    "slot": slot.index,
                    "account_key": previous_key,
                    "worker_task_end_pause_seconds": int(worker_pause_seconds),
                    "worker_task_end_pause_remaining_seconds": int(max(
                        0.0,
                        slot.next_task_allowed_at - time.monotonic(),
                    )),
                    "next_action": "select_next_queued_account",
                }, ensure_ascii=False))

        for slot in slots:
            if slot.active_key is None:
                continue
            if slot.query_job is not None:
                # Keep the environment alive until its in-flight query result
                # has been collected and classified.
                continue
            active_task = task_for_slot(slot, task_by_key)
            if active_task is None:
                continue
            daily_count = daily_counts.get(slot.active_key, 0)
            remaining = account_lifecycle_remaining_seconds(active_task)
            switch_reason: str | None = None
            cooldown_remaining = account_cooldown_remaining(
                account_cooldowns, slot.active_key
            )
            slot_group = execution_group_by_key[slot.group_key]
            if not execution_group_is_active(slot_group, now_beijing):
                switch_reason = "execution_group_outside_active_time"
            elif cooldown_remaining > 0:
                switch_reason = "account_login_or_query_cooldown"
            elif account_lifecycle_query_limit_reached(active_task):
                switch_reason = "account_lifecycle_query_limit_reached"
            elif daily_count >= MAX_DAILY_QUERIES_PER_ACCOUNT:
                switch_reason = "daily_query_limit_reached"
            elif (
                account_lifecycle_started_at(active_task) is not None
                and remaining <= 0
            ):
                switch_reason = "account_lifecycle_expired"
            if switch_reason is None:
                continue

            if switch_reason not in {
                "account_login_or_query_cooldown",
                "execution_group_outside_active_time",
            }:
                batch_completed_keys.add(slot.active_key)
            if slot.prelogin_job is not None:
                await collect_prelogin(slot, wait=True)
            if switch_reason == "execution_group_outside_active_time":
                prepared_task = prepared_task_for_slot(slot, task_by_key)
                if prepared_task is not None:
                    await close_and_delete_task_environment(
                        prepared_task,
                        reason="execution_group_outside_active_time",
                    )
                slot.prepared_key = None
                next_task = None
            else:
                next_task = prepared_task_for_slot(slot, task_by_key)
                if next_task is None:
                    next_task = next_eligible_account(
                        tasks_for_execution_group(
                            tasks,
                            next(
                                group for group in execution_groups
                                if group.key == slot.group_key
                            ),
                        ),
                        slot.active_key,
                        daily_counts,
                        excluded_keys=(
                            reserved_account_keys(slot)
                            | batch_completed_keys
                            | cooled_account_keys()
                        ),
                    )
            previous_task = active_task
            previous_key = slot.active_key
            previous_lifecycle_query_count = account_lifecycle_query_count(
                previous_task
            )
            previous_login_remaining = session_remaining_seconds(previous_task.session_file)
            previous_lifecycle_fields = account_lifecycle_log_fields(previous_task)
            lifecycle_query_limit_cooldown_item: dict[str, Any] | None = None
            if switch_reason == "account_lifecycle_query_limit_reached":
                account_pause_seconds = max(
                    0.0,
                    remaining,
                    slot.task_end_pause_seconds,
                )
                if account_pause_seconds <= 0:
                    account_pause_seconds = ACCOUNT_RECYCLE_PAUSE_SECONDS
                lifecycle_query_limit_cooldown_item = set_account_cooldown(
                    previous_task,
                    account_cooldowns,
                    account_pause_seconds,
                    reason="account_lifecycle_query_limit_pause",
                )
            await close_and_delete_task_environment(
                previous_task,
                reason=switch_reason,
            )
            group_next_refill_at[slot.group_key] = 0.0
            worker_pause_seconds = (
                max(0.0, slot.task_end_pause_seconds)
                if switch_reason != "execution_group_outside_active_time"
                else 0.0
            )
            if worker_pause_seconds > 0:
                slot.next_task_allowed_at = max(
                    slot.next_task_allowed_at,
                    time.monotonic() + worker_pause_seconds,
                )
                if slot.prepared_key is not None:
                    prepared_task = prepared_task_for_slot(slot, task_by_key)
                    if prepared_task is not None:
                        await close_and_delete_task_environment(
                            prepared_task,
                            reason="worker_task_end_pause",
                        )
                    slot.prepared_key = None
                next_task = None
            elif switch_reason == "execution_group_outside_active_time":
                slot.next_task_allowed_at = 0.0
            recycle_item: dict[str, Any] | None = None
            if switch_reason == "account_lifecycle_expired":
                account_pause_seconds = max(
                    ACCOUNT_RECYCLE_PAUSE_SECONDS,
                    slot.task_end_pause_seconds,
                )
                recycle_item = set_account_cooldown(
                    previous_task,
                    account_cooldowns,
                    account_pause_seconds,
                    reason="account_lifecycle_recycle_pause",
                )
            if (
                next_task is None
                or switch_reason == "execution_group_outside_active_time"
            ):
                slot.active_key = None
                slot.active_has_run = False
                slot.next_query_at = 0.0
            else:
                activate_slot(slot, next_task, stagger_initial_query=False)
            print(json.dumps({
                "status": "active_account_switching",
                "slot": slot.index,
                "from_task_id": previous_task.task_id,
                "to_task_id": (
                    next_task.task_id
                    if next_task else None
                ),
                "queued_next_task_id": next_task.task_id if next_task else None,
                "reason": switch_reason,
                "worker_task_end_pause_seconds": int(worker_pause_seconds),
                "worker_task_end_pause_remaining_seconds": int(max(
                    0.0,
                    slot.next_task_allowed_at - time.monotonic(),
                )),
                "cooldown_remaining_seconds": int(cooldown_remaining),
                "daily_query_count": daily_count,
                "account_lifecycle_query_count": previous_lifecycle_query_count,
                "account_lifecycle_query_limit": MAX_QUERIES_PER_ACCOUNT_LIFECYCLE,
                "prepared_replacement": bool(
                    next_task and task_pause_key(next_task) != previous_key
                    and session_is_fresh(next_task.session_file)
                ),
                'account_lifecycle_remaining_seconds': int(remaining),
                'login_session_remaining_seconds': int(previous_login_remaining),
                'account_recycle_pause_seconds': (
                    int(account_pause_seconds) if recycle_item else 0
                ),
                'account_recycle_until': (
                    datetime.fromtimestamp(
                        recycle_item["deadline"], CHINA_TIMEZONE
                    ).isoformat(timespec="seconds")
                    if recycle_item else None
                ),
                "account_query_limit_cooldown_seconds": (
                    int(account_pause_seconds)
                    if lifecycle_query_limit_cooldown_item is not None
                    else 0
                ),
                "account_query_limit_cooldown_until": (
                    datetime.fromtimestamp(
                        lifecycle_query_limit_cooldown_item["deadline"],
                        CHINA_TIMEZONE,
                    ).isoformat(timespec="seconds")
                    if lifecycle_query_limit_cooldown_item is not None
                    else None
                ),
                **previous_lifecycle_fields,
            }, ensure_ascii=False))

        groups_needing_refill: list[ExecutionGroup] = []
        current_monotonic = time.monotonic()
        current_cooled_keys = cooled_account_keys()
        current_reserved_keys = reserved_account_keys()
        for group in active_execution_groups:
            group_has_idle_worker = any(
                slot.group_key == group.key
                and slot.active_key is None
                and slot.prepared_key is None
                and slot.prelogin_job is None
                for slot in slots
            )
            if not group_has_idle_worker:
                continue
            eligible_task = next_eligible_account(
                tasks_for_execution_group(pending_batch_tasks(), group),
                None,
                daily_counts,
                excluded_keys=(
                    current_reserved_keys
                    | batch_completed_keys
                    | current_cooled_keys
                ),
            )
            if eligible_task is not None:
                continue
            if current_monotonic < group_next_refill_at.get(group.key, 0.0):
                continue
            groups_needing_refill.append(group)

        if groups_needing_refill and not once:
            next_refill_at = time.monotonic() + max(0.1, poll_interval)
            for group in groups_needing_refill:
                group_next_refill_at[group.key] = next_refill_at
            if await refill_execution_group_task_arrays(groups_needing_refill):
                continue

        for slot in slots:
            if slot.active_key is not None:
                continue
            slot_group = execution_group_by_key[slot.group_key]
            worker_pause_remaining = max(
                0.0,
                slot.next_task_allowed_at - time.monotonic(),
            )
            if worker_pause_remaining > 0:
                print(json.dumps({
                    "status": "worker_task_end_pause_waiting",
                    "slot": slot.index,
                    "execution_group": slot.group_name,
                    "worker_task_end_pause_remaining_seconds": round(
                        worker_pause_remaining, 3
                    ),
                    "next_action": "wait_before_selecting_next_task",
                }, ensure_ascii=False))
                continue
            if not execution_group_is_active(slot_group, now_beijing):
                continue
            if slot.prelogin_job is not None:
                await collect_prelogin(slot, wait=True)
            next_task = prepared_task_for_slot(slot, task_by_key)
            if next_task is None:
                next_task = next_eligible_account(
                    tasks_for_execution_group(
                        tasks,
                        next(
                            group for group in execution_groups
                            if group.key == slot.group_key
                        ),
                    ),
                    None,
                    daily_counts,
                    excluded_keys=(
                        reserved_account_keys(slot)
                        | batch_completed_keys
                        | cooled_account_keys()
                    ),
                )
            if next_task is None:
                continue
            was_prepared = slot.prepared_key == task_pause_key(next_task)
            activate_slot(slot, next_task, stagger_initial_query=True)
            print(json.dumps({
                "status": "active_account_selected",
                "slot": slot.index,
                "execution_group": slot.group_name,
                "task_id": next_task.task_id,
                "daily_query_count": daily_counts.get(slot.active_key, 0),
                "session_prepared": was_prepared,
                "initial_query_delay_seconds": round(
                    max(0.0, slot.next_query_at - time.monotonic()), 3
                ),
            }, ensure_ascii=False))

        active_slots = [slot for slot in slots if slot.active_key is not None]
        if not active_slots:
            unfinished_keys = {
                task_pause_key(task)
                for task in account_tasks
                if task_pause_key(task) not in batch_completed_keys
                and daily_counts.get(task_pause_key(task), 0)
                < MAX_DAILY_QUERIES_PER_ACCOUNT
            }
            if not unfinished_keys:
                daily_limit_only = not batch_completed_keys
                print(json.dumps({
                    "status": "task_batch_completed",
                    "batch_number": batch_number,
                    "task_count": len(tasks),
                    "account_count": len(account_tasks),
                    "executed_account_count": len(batch_completed_keys),
                    "executed_task_count": len(batch_executed_task_ids),
                    "executed_task_ids": sorted(batch_executed_task_ids),
                    "next_action": "refetch_and_replace_task_list",
                }, ensure_ascii=False))
                batch_tasks = []
                batch_executed_task_ids = set()
                batch_completed_keys = set()
                if once:
                    return 0
                if daily_limit_only or batch_error_keys:
                    sleep_seconds = min(
                        max(0.1, poll_interval),
                        max(0.1, seconds_until_active_window_end(now_beijing)),
                    )
                    print(json.dumps({
                        "status": "task_batch_retry_backoff",
                        "reason": "query_error" if batch_error_keys else "daily_limit",
                        "failed_account_count": len(batch_error_keys),
                        "sleep_seconds": round(sleep_seconds, 2),
                        "next_action": "refetch_after_backoff",
                    }, ensure_ascii=False))
                    await asyncio.sleep(sleep_seconds)
                continue

            paused_keys = unfinished_keys & cooled_account_keys()
            all_unfinished_accounts_are_paused = bool(
                unfinished_keys and unfinished_keys <= paused_keys
            )
            sleep_seconds = max(0.1, poll_interval)
            inactive_group_waits = [
                seconds_until_execution_group_active(group, now_beijing)
                for group in execution_groups
                if not execution_group_is_active(group, now_beijing)
            ]
            if inactive_group_waits:
                sleep_seconds = min(
                    sleep_seconds,
                    max(0.1, min(inactive_group_waits)),
                )
            worker_pause_waits = [
                max(0.0, slot.next_task_allowed_at - time.monotonic())
                for slot in slots
                if slot.active_key is None
                and slot.next_task_allowed_at > time.monotonic()
            ]
            if worker_pause_waits:
                sleep_seconds = min(sleep_seconds, min(worker_pause_waits))
            wait_reason = (
                "worker_task_end_pause"
                if worker_pause_waits
                else (
                    "cooled_accounts_deferred"
                    if all_unfinished_accounts_are_paused
                    else (
                        "execution_groups_outside_active_time"
                        if inactive_group_waits
                        else "accounts_temporarily_unavailable"
                    )
                )
            )
            deferred_task_ids = [
                task.task_id
                for task in account_tasks
                if task_pause_key(task) in paused_keys
            ]
            print(json.dumps({
                "status": "all_accounts_temporarily_unavailable",
                "date": today,
                "max_daily_queries_per_account": MAX_DAILY_QUERIES_PER_ACCOUNT,
                "reason": wait_reason,
                "paused_account_count": len(paused_keys),
                "worker_pause_remaining_seconds": round(
                    min(worker_pause_waits) if worker_pause_waits else 0.0,
                    3,
                ),
                "next_execution_group_start_seconds": (
                    round(min(inactive_group_waits), 3)
                    if inactive_group_waits else 0
                ),
                "deferred_task_ids": deferred_task_ids,
                "next_action": (
                    "refetch_tasks_while_accounts_cool_down"
                    if all_unfinished_accounts_are_paused
                    else (
                        "wait_until_execution_group_active"
                        if inactive_group_waits
                        else "retry_current_batch"
                    )
                ),
                "sleep_seconds": round(sleep_seconds, 2),
            }, ensure_ascii=False))
            if all_unfinished_accounts_are_paused:
                # Keep the other execution groups intact. On the next scheduler
                # pass only the blocked leaf groups refill their own arrays.
                for group in active_execution_groups:
                    group_account_keys = {
                        task_pause_key(task)
                        for task in tasks_for_execution_group(
                            pending_batch_tasks(), group
                        )
                    }
                    if group_account_keys and group_account_keys <= paused_keys:
                        group_next_refill_at[group.key] = 0.0
            if once:
                return 0
            await asyncio.sleep(sleep_seconds)
            continue

        active_keys = {slot.active_key for slot in active_slots if slot.active_key}
        reserved_keys = reserved_account_keys()
        queued_count = sum(
            1
            for task in account_tasks
            if task_pause_key(task) not in active_keys
            and task_pause_key(task) not in reserved_keys
            and task_pause_key(task) not in batch_completed_keys
            and task_pause_key(task) not in cooled_account_keys()
            and daily_counts.get(task_pause_key(task), 0) < MAX_DAILY_QUERIES_PER_ACCOUNT
        )
        print(json.dumps({
            "status": "account_queue_state",
            "online_account_count": len(active_slots),
            "online_account_limit": len(slots),
            "queued_account_count": queued_count,
        }, ensure_ascii=False))

        booked_task_ids: set[str] = set()
        batch_changed = False
        batch_execution_progressed = False
        for slot in slots:
            if slot.active_key is None:
                continue
            query_task_item = task_for_slot(slot, task_by_key)
            if query_task_item is None:
                continue
            if query_task_item.task_id in successful_booking_task_ids:
                continue
            if query_task_item.task_id in booked_task_ids:
                continue

            # A running query belongs to this slot's account lifecycle. Leave
            # it alone until it finishes, while other group workers continue.
            query_running_in_background = slot.query_job is not None
            if query_running_in_background:
                if not slot.query_job.done():
                    continue
                slot_started = slot.query_started_at or time.monotonic()
            else:
                pause_remaining = booking_pause_remaining(slot.active_key)
                if pause_remaining > 0:
                    slot.next_query_at = max(
                        slot.next_query_at,
                        time.monotonic() + pause_remaining,
                    )
                    print(json.dumps({
                        "status": "active_account_paused_after_booking_match",
                        "slot": slot.index,
                        "execution_group": slot.group_name,
                        "task_id": query_task_item.task_id,
                        "pause_remaining_seconds": round(pause_remaining, 3),
                        "next_action": "skip_login_and_query_until_pause_expires",
                    }, ensure_ascii=False))
                    continue
                if time.monotonic() < slot.next_query_at:
                    continue

                if account_lifecycle_query_limit_reached(query_task_item):
                    slot.next_query_at = 0.0
                    print(json.dumps({
                        "status": "account_query_skipped_lifecycle_query_limit",
                        "slot": slot.index,
                        "execution_group": slot.group_name,
                        "task_id": query_task_item.task_id,
                        "account_lifecycle_query_count": (
                            account_lifecycle_query_count(query_task_item)
                        ),
                        "account_lifecycle_query_limit": (
                            MAX_QUERIES_PER_ACCOUNT_LIFECYCLE
                        ),
                        "next_action": "rotate_account_after_lifecycle_query_limit",
                    }, ensure_ascii=False))
                    continue

                lifecycle_started_at = account_lifecycle_started_at(query_task_item)
                lifecycle_remaining = account_lifecycle_remaining_seconds(query_task_item)
                if (
                    lifecycle_started_at is not None
                    and lifecycle_remaining <= REQUEST_TIMEOUT_SECONDS
                ):
                    slot.next_query_at = time.monotonic() + lifecycle_remaining
                    print(json.dumps({
                        "status": "account_query_skipped_near_lifecycle_deadline",
                        "slot": slot.index,
                        "execution_group": slot.group_name,
                        "task_id": query_task_item.task_id,
                        "account_lifecycle_remaining_seconds": int(lifecycle_remaining),
                        "minimum_required_seconds": int(REQUEST_TIMEOUT_SECONDS),
                        "next_action": "expire_and_rotate_account_environment",
                    }, ensure_ascii=False))
                    continue

                if not slot.active_has_run:
                    if not register_batch_task_execution(
                        query_task_item,
                        reason="date_query_started",
                    ):
                        await close_and_delete_task_environment(
                            query_task_item,
                            reason="task_execution_already_registered",
                        )
                        group_next_refill_at[slot.group_key] = 0.0
                        slot.active_key = None
                        slot.active_has_run = False
                        slot.next_query_at = 0.0
                        continue
                    batch_execution_progressed = True

                slot_started = time.monotonic()
                slot.query_started_at = slot_started
                slot.query_task_id = query_task_item.task_id
                if parallel_group_workers:
                    slot.query_job = asyncio.create_task(
                        asyncio.to_thread(process_task, query_task_item)
                    )
                    print(json.dumps({
                        "status": "group_worker_query_started",
                        "slot": slot.index,
                        "execution_group": slot.group_name,
                        "task_id": query_task_item.task_id,
                        "next_action": "collect_query_result_without_blocking_other_groups",
                    }, ensure_ascii=False))
                    continue
            try:
                if query_running_in_background:
                    query_result = await slot.query_job
                else:
                    query_result = await asyncio.to_thread(
                        process_task,
                        query_task_item,
                    )
            except TemporaryBlockDeferred as exc:
                query_result = {
                    "task_id": query_task_item.task_id,
                    "status": "schedule_temporary_block_deferred",
                    "stage": exc.stage,
                    "error": str(exc.cause),
                    "temporary_block_wait_seconds": round(exc.wait_seconds, 3),
                    "account_failure_recorded": False,
                    "environment_retained": True,
                    "next_action": "keep_current_account_and_retry_on_next_polling_round",
                }
            except ChallengeRefreshReturnedToLogin as exc:
                remaining_lifecycle = account_lifecycle_remaining_seconds(
                    query_task_item
                )
                cooldown_seconds = (
                    remaining_lifecycle
                    if remaining_lifecycle > 0
                    else ACCOUNT_RECYCLE_PAUSE_SECONDS
                )
                item = set_account_cooldown(
                    query_task_item,
                    account_cooldowns,
                    cooldown_seconds,
                    reason="cf_challenge_redirected_to_login",
                )
                cleanup_error = await close_and_delete_task_environment(
                    query_task_item,
                    reason="cf_challenge_redirected_to_login",
                )
                query_result = {
                    "task_id": query_task_item.task_id,
                    "status": "schedule_challenge_redirected_to_login",
                    "error": str(exc),
                    "login_attempted": False,
                    "cooldown_seconds": int(cooldown_seconds),
                    "cooldown_until": datetime.fromtimestamp(
                        item["deadline"], CHINA_TIMEZONE
                    ).isoformat(timespec="seconds"),
                    "cleanup_error": cleanup_error,
                    "next_action": "pause_account_and_rotate_without_login",
                }
            except SchedulePageError as exc:
                cooldown_seconds = float(exc.retry_after or LOGIN_FAILURE_PAUSE_SECONDS)
                item = set_account_cooldown(
                    query_task_item,
                    account_cooldowns,
                    cooldown_seconds,
                    reason=f"schedule_page_{exc.kind}",
                )
                cleanup_error = await close_and_delete_task_environment(
                    query_task_item,
                    reason=f"schedule_page_{exc.kind}",
                )
                query_result = {
                    "task_id": query_task_item.task_id,
                    "status": "schedule_page_error",
                    "error": str(exc),
                    "error_kind": exc.kind,
                    "error_id": exc.error_id,
                    "cooldown_seconds": int(cooldown_seconds),
                    "cooldown_until": datetime.fromtimestamp(
                        item["deadline"], CHINA_TIMEZONE
                    ).isoformat(timespec="seconds"),
                    "exit_ip": item.get("exit_ip"),
                    "cleanup_error": cleanup_error,
                    "next_action": "pause_account_close_environment_and_rotate",
                }
                if notifications_enabled:
                    await asyncio.to_thread(
                        notify_schedule_page_error,
                        query_task_item,
                        stage="query",
                        error=exc,
                        cooldown_seconds=cooldown_seconds,
                        cooldown_until=str(query_result["cooldown_until"]),
                        exit_ip=query_result.get("exit_ip"),
                    )
            except ScheduleRateLimited as exc:
                retry_after = float(exc.retry_after or RATE_LIMIT_DEFAULT_RETRY_SECONDS)
                cooldown_seconds = retry_after + RATE_LIMIT_COOLDOWN_BUFFER_SECONDS
                detected_mode = rate_limit_appointment_mode(exc, query_task_item)
                item = set_account_cooldown(
                    query_task_item,
                    account_cooldowns,
                    cooldown_seconds,
                    reason="schedule_http_429",
                    retry_after_seconds=retry_after,
                )
                query_result = {
                    "task_id": query_task_item.task_id,
                    "status": "schedule_rate_limited",
                    "error": str(exc),
                    "retry_after_seconds": int(retry_after),
                    "cooldown_buffer_seconds": int(RATE_LIMIT_COOLDOWN_BUFFER_SECONDS),
                    "cooldown_seconds": int(cooldown_seconds),
                    "cooldown_until": datetime.fromtimestamp(
                        item["deadline"], CHINA_TIMEZONE
                    ).isoformat(timespec="seconds"),
                    "exit_ip": item.get("exit_ip"),
                    "appointment_mode": detected_mode,
                    "next_action": "skip_account_login_and_query_until_cooldown",
                }
                if notifications_enabled:
                    await asyncio.to_thread(
                        notify_account_rate_limited,
                        query_task_item,
                        stage="query",
                        retry_after_seconds=retry_after,
                        cooldown_seconds=cooldown_seconds,
                        cooldown_until=str(query_result["cooldown_until"]),
                        exit_ip=query_result.get("exit_ip"),
                        appointment_mode=detected_mode,
                    )
                await close_and_delete_task_environment(
                    query_task_item,
                    reason="schedule_rate_limited",
                )
            except Exception as exc:
                login_failed = not session_is_fresh(query_task_item.session_file)
                cooldown_seconds = (
                    LOGIN_FAILURE_PAUSE_SECONDS
                    if login_failed else ENVIRONMENT_ERROR_RETRY_SECONDS
                )
                cooldown_seconds = max(
                    cooldown_seconds,
                    slot.task_end_pause_seconds,
                )
                cooldown_item = set_account_cooldown(
                    query_task_item,
                    account_cooldowns,
                    cooldown_seconds,
                    reason=(
                        "login_request_failed"
                        if login_failed else "query_execution_failed"
                    ),
                )
                cleanup_error = await close_and_delete_task_environment(
                    query_task_item,
                    reason=f"query_error:{type(exc).__name__}",
                )
                print(json.dumps({
                    "status": "failed_task_environment_deleted",
                    "task_id": query_task_item.task_id,
                    "reason": type(exc).__name__,
                    "error": str(exc),
                    "cleanup_error": cleanup_error,
                    "next_action": "create_new_proxy_and_browser_on_next_attempt",
                }, ensure_ascii=False))
                query_result = {
                    "task_id": query_task_item.task_id,
                    "status": "error",
                    "error": f"{type(exc).__name__}: {exc}",
                    "login_request_failed": login_failed,
                    "cooldown_seconds": int(cooldown_seconds),
                    "cooldown_until": datetime.fromtimestamp(
                        cooldown_item["deadline"], CHINA_TIMEZONE
                    ).isoformat(timespec="seconds"),
                    "next_action": "pause_account_and_rotate_without_blocking_group",
                }
            slot.query_job = None
            slot.query_task_id = None
            slot.query_started_at = 0.0
            slot.active_has_run = True
            completed_query = query_result.get("status") in {
                "schedule_query_success", "schedule_query_no_data"
            }
            temporary_block_deferred = (
                query_result.get("status") == "schedule_temporary_block_deferred"
            )
            if completed_query:
                interval = query_interval_seconds()
                slot.next_query_at = slot_started + interval
            elif temporary_block_deferred:
                interval = query_interval_seconds()
                slot.next_query_at = time.monotonic() + interval
            elif query_result.get("status") == "schedule_rate_limited":
                interval = float(query_result["cooldown_seconds"])
                slot.next_query_at = time.monotonic() + interval
            elif query_result.get("status") == "schedule_challenge_redirected_to_login":
                interval = float(query_result["cooldown_seconds"])
                slot.next_query_at = time.monotonic() + interval
            elif query_result.get("status") == "schedule_page_error":
                interval = float(query_result["cooldown_seconds"])
                slot.next_query_at = time.monotonic() + interval
            elif query_result.get("login_request_failed"):
                interval = LOGIN_FAILURE_PAUSE_SECONDS
                slot.next_query_at = time.monotonic() + interval
            else:
                interval = ENVIRONMENT_ERROR_RETRY_SECONDS
                slot.next_query_at = time.monotonic() + interval
            print(json.dumps({
                **query_result,
                "slot": slot.index,
                "next_attempt_in_seconds": round(interval, 3),
            }, ensure_ascii=False, default=str))
            query_schedule = take_live_schedule_context(query_task_item)

            if completed_query:
                lifecycle_query_count = increment_account_lifecycle_query_count(
                    query_task_item
                )
                print(json.dumps({
                    "status": "account_lifecycle_query_count_updated",
                    "slot": slot.index,
                    "task_id": query_task_item.task_id,
                    "account_lifecycle_query_count": lifecycle_query_count,
                    "account_lifecycle_query_limit": (
                        MAX_QUERIES_PER_ACCOUNT_LIFECYCLE
                    ),
                    "next_action": (
                        "rotate_account_after_lifecycle_query_limit"
                        if lifecycle_query_count
                        >= MAX_QUERIES_PER_ACCOUNT_LIFECYCLE
                        else "keep_current_account_until_lifecycle_expires"
                    ),
                }, ensure_ascii=False))
                daily_count = increment_daily_query_count(
                    query_task_item, daily_counts, now=datetime.now(CHINA_TIMEZONE)
                )
                print(json.dumps({
                    "status": "daily_query_count_updated",
                    "slot": slot.index,
                    "task_id": query_task_item.task_id,
                    "daily_query_count": daily_count,
                    "daily_query_limit": MAX_DAILY_QUERIES_PER_ACCOUNT,
                }, ensure_ascii=False))
                if notifications_enabled:
                    await asyncio.to_thread(
                        notify_query_result,
                        query_task_item,
                        query_result,
                    )
            else:
                daily_count = daily_counts.get(slot.active_key, 0)
                if not temporary_block_deferred:
                    batch_error_keys.add(slot.active_key)

            available_days = query_result.get("all_schedule_days") or []
            if (
                booking_enabled
                and query_result.get("status") == "schedule_query_success"
                and available_days
            ):
                matched_candidates: list[tuple[UsVisaTask, list[dict[str, Any]]]] = []
                same_center_type_ids: list[str] = []
                candidate_match_details: list[dict[str, Any]] = []
                center_type_candidates: list[UsVisaTask] = []
                excluded_center_type_tasks: list[dict[str, str]] = []
                query_group = next(
                    group for group in execution_groups
                    if group.key == slot.group_key
                )
                # First build a strict candidate subset. Date matching is never
                # performed for a different center or visa class.
                for candidate in tasks:
                    if candidate.task_id in booked_task_ids:
                        continue
                    if (
                        candidate.task_id in batch_executed_task_ids
                        and candidate.task_id != query_task_item.task_id
                    ):
                        continue
                    candidate_group = execution_group_for_task(candidate, execution_groups)
                    if candidate_group is None or candidate_group.key != query_group.key:
                        excluded_center_type_tasks.append({
                            "task_id": candidate.task_id,
                            "center": candidate.center,
                            "visa_class": candidate.visa_class,
                            "reason": "different_execution_group",
                        })
                        continue
                    if candidate.center != query_task_item.center:
                        excluded_center_type_tasks.append({
                            "task_id": candidate.task_id,
                            "center": candidate.center,
                            "visa_class": candidate.visa_class,
                            "reason": "different_center",
                        })
                        continue
                    if candidate.visa_class != query_task_item.visa_class:
                        excluded_center_type_tasks.append({
                            "task_id": candidate.task_id,
                            "center": candidate.center,
                            "visa_class": candidate.visa_class,
                            "reason": "different_visa_class",
                        })
                        continue
                    center_type_candidates.append(candidate)

                # Only the prefiltered center/type subset reaches date matching.
                for candidate in center_type_candidates:
                    same_center_type_ids.append(candidate.task_id)
                    matched = matching_days_for_task(candidate, available_days)
                    candidate_match_details.append({
                        "task_id": candidate.task_id,
                        "target_dates": list(candidate.target_dates),
                        "matched_dates": [
                            str(item.get("Date") or "")[:10]
                            for item in matched
                        ],
                    })
                    if matched:
                        matched_candidates.append((candidate, matched))

                # 一次放位最多唤起固定数量的不同账户。当前查询账户如果命中，
                # 必须排在第一位；其余账户沿用固定任务数组的原始顺序。
                prioritized_matched_candidates: list[
                    tuple[UsVisaTask, list[dict[str, Any]]]
                ] = []
                selected_account_keys: set[str] = set()
                own_matched_candidate = next(
                    (
                        item
                        for item in matched_candidates
                        if item[0].task_id == query_task_item.task_id
                    ),
                    None,
                )
                if own_matched_candidate is not None:
                    prioritized_matched_candidates.append(own_matched_candidate)
                    selected_account_keys.add(task_pause_key(own_matched_candidate[0]))
                for item in matched_candidates:
                    candidate = item[0]
                    candidate_key = task_pause_key(candidate)
                    if candidate_key in selected_account_keys:
                        continue
                    selected_account_keys.add(candidate_key)
                    prioritized_matched_candidates.append(item)

                selected_matched_candidates = prioritized_matched_candidates[
                    :MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE
                ]
                deferred_matched_candidates = prioritized_matched_candidates[
                    MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE:
                ]
                selected_matched_task_ids = {
                    candidate.task_id
                    for candidate, _ in selected_matched_candidates
                }

                print(json.dumps({
                    "status": "shared_availability_match_summary",
                    "candidate_source": "initial_fixed_batch",
                    "source_query_task_id": query_task_item.task_id,
                    "batch_task_count": len(tasks),
                    "center": query_task_item.center,
                    "visa_class": query_task_item.visa_class,
                    "center_type_candidate_count": len(center_type_candidates),
                    "center_type_candidate_task_ids": [
                        candidate.task_id for candidate in center_type_candidates
                    ],
                    "excluded_center_type_tasks": excluded_center_type_tasks,
                    "available_dates": [
                        str(item.get("Date") or "")[:10]
                        for item in available_days
                    ],
                    "same_center_type_task_ids": same_center_type_ids,
                    "candidate_match_details": candidate_match_details,
                    "matched_task_ids": [
                        candidate.task_id for candidate, _ in matched_candidates
                    ],
                    "selected_booking_task_ids": [
                        candidate.task_id
                        for candidate, _ in selected_matched_candidates
                    ],
                    "deferred_matched_task_ids": [
                        candidate.task_id
                        for candidate, _ in deferred_matched_candidates
                    ],
                    "matched_booking_account_limit": (
                        MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE
                    ),
                }, ensure_ascii=False))

                # 当前查询结果只会消费真正命中日期的任务。没有命中的同中心、
                # 同签证类型任务仍保留在默认队列，随后使用各自账户继续查询。
                # 这样既能让命中任务直接预约，也不会因为一次未命中就跳过其他账户。
                checked_center_type_task_ids: list[str] = [
                    query_task_item.task_id
                ]
                for candidate, _ in selected_matched_candidates:
                    if candidate.task_id == query_task_item.task_id:
                        continue
                    if register_batch_task_execution(
                        candidate,
                        reason=(
                            "shared_availability_matched:"
                            f"{query_task_item.task_id}"
                        ),
                    ):
                        batch_execution_progressed = True
                    checked_center_type_task_ids.append(candidate.task_id)
                remaining_default_query_task_ids = [
                    candidate.task_id
                    for candidate in center_type_candidates
                    if candidate.task_id != query_task_item.task_id
                    and candidate.task_id not in selected_matched_task_ids
                ]
                if deferred_matched_candidates:
                    shared_next_action = (
                        "book_limited_matches_then_continue_deferred_tasks"
                    )
                elif selected_matched_candidates and remaining_default_query_task_ids:
                    shared_next_action = "book_matches_then_query_unmatched_tasks"
                elif selected_matched_candidates:
                    shared_next_action = "book_matches_without_requerying_matched_tasks"
                else:
                    shared_next_action = "continue_default_task_queries"
                print(json.dumps({
                    "status": "shared_availability_group_checked",
                    "source_query_task_id": query_task_item.task_id,
                    "center": query_task_item.center,
                    "visa_class": query_task_item.visa_class,
                    "checked_task_ids": checked_center_type_task_ids,
                    "matched_task_ids": [
                        candidate.task_id for candidate, _ in matched_candidates
                    ],
                    "selected_booking_task_ids": [
                        candidate.task_id
                        for candidate, _ in selected_matched_candidates
                    ],
                    "deferred_matched_task_ids": [
                        candidate.task_id
                        for candidate, _ in deferred_matched_candidates
                    ],
                    "matched_booking_account_limit": (
                        MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE
                    ),
                    "remaining_default_query_task_ids": remaining_default_query_task_ids,
                    "next_action": shared_next_action,
                }, ensure_ascii=False))

                own_key = task_pause_key(query_task_item)
                own_match = next(
                    (
                        item
                        for item in selected_matched_candidates
                        if item[0].task_id == query_task_item.task_id
                    ),
                    None,
                )
                remaining_matches: list[tuple[UsVisaTask, list[dict[str, Any]]]] = []
                seen_remaining_accounts: set[str] = set()
                for item in selected_matched_candidates:
                    candidate = item[0]
                    if own_match is not None and candidate.task_id == own_match[0].task_id:
                        continue
                    candidate_key = task_pause_key(candidate)
                    if candidate_key == own_key and own_match is not None:
                        continue
                    if candidate_key in seen_remaining_accounts:
                        continue
                    seen_remaining_accounts.add(candidate_key)
                    remaining_matches.append(item)

                async def run_matched_booking(
                    candidate: UsVisaTask,
                    matched: list[dict[str, Any]],
                    *,
                    priority: str,
                    prepared_schedule: dict[str, Any] | None = None,
                ) -> tuple[UsVisaTask, dict[str, Any]]:
                    """为一个命中共享日期的任务预留次数并启动预约。"""

                    reserved, skip_reason, booking_count, booking_limit = reserve_booking_attempt(
                        candidate
                    )
                    if not reserved:
                        result = {
                            "task_id": candidate.task_id,
                            "status": "appointment_skipped",
                            "reason": skip_reason,
                            "daily_query_count": booking_count,
                            "matched_booking_query_limit": booking_limit,
                        }
                        print(json.dumps(result, ensure_ascii=False))
                        return candidate, result
                    if notifications_enabled:
                        submit_background_side_effect(
                            "matching_notification",
                            candidate.task_id,
                            notify_matching_task,
                            query_task_item,
                            candidate,
                            matched,
                        )
                    print(json.dumps({
                        "status": "booking_triggered_from_shared_availability",
                        "priority": priority,
                        "task_id": candidate.task_id,
                        "source_query_task_id": query_task_item.task_id,
                        "login_session_reusable": session_is_fresh(candidate.session_file),
                        "daily_query_count": booking_count,
                        "matched_booking_query_limit": booking_limit,
                        "pause_seconds": TASK_PAUSE_SECONDS,
                        "matched_dates": [
                            str(item.get("Date") or "")[:10]
                            for item in matched
                        ],
                    }, ensure_ascii=False))
                    return candidate, await booking_worker(
                        candidate, prepared_schedule
                    )

                booking_outcomes: list[tuple[UsVisaTask, dict[str, Any]]] = []
                if own_match is not None:
                    booking_outcomes.append(await run_matched_booking(
                        own_match[0],
                        own_match[1],
                        priority="query_account_first",
                        prepared_schedule=query_schedule,
                    ))

                other_jobs: list[asyncio.Task[tuple[UsVisaTask, dict[str, Any]]]] = []
                for candidate, matched in remaining_matches:
                    other_jobs.append(asyncio.create_task(run_matched_booking(
                        candidate,
                        matched,
                        priority="parallel_matched_account",
                    )))
                if other_jobs:
                    booking_outcomes.extend(await asyncio.gather(*other_jobs))

                for candidate, booking_result in booking_outcomes:
                    if booking_result.get("status") != "appointment_success":
                        continue
                    successful_booking_task_ids.add(candidate.task_id)
                    removed_count = remove_task_from_collection(
                        batch_tasks, candidate.task_id
                    )
                    booked_task_ids.add(candidate.task_id)
                    batch_changed = batch_changed or removed_count > 0
                    print(json.dumps({
                        "status": "booked_task_removed_from_batch",
                        "task_id": candidate.task_id,
                        "removed_record_count": removed_count,
                        "remaining_task_count": len(batch_tasks),
                        "next_action": "rebuild_current_task_collection",
                    }, ensure_ascii=False))

            skip_status = account_skip_status(query_result)
            if skip_status:
                print(json.dumps({
                    "status": skip_status,
                    "slot": slot.index,
                    "task_id": query_task_item.task_id,
                    "unavailable_reason": query_result.get("unavailable_reason"),
                    "unavailable_reason_message": unavailable_reason_message(
                        query_result.get("unavailable_reason")
                    ),
                    "next_action": "keep_current_account_until_lifecycle_expires",
                }, ensure_ascii=False))

            print(json.dumps({
                "status": "active_account_query_scheduled",
                "slot": slot.index,
                "task_id": query_task_item.task_id,
                "next_query_in_seconds": round(interval, 3),
                "configured_query_interval_seconds": round(interval, 3),
                "next_action": (
                    "rotate_account_after_lifecycle_query_limit"
                    if account_lifecycle_query_limit_reached(query_task_item)
                    else "keep_current_account_until_lifecycle_expires"
                ),
                "session_remaining_seconds": int(
                    session_remaining_seconds(query_task_item.session_file)
                ),
                "account_lifecycle_remaining_seconds": int(
                    account_lifecycle_remaining_seconds(query_task_item)
                ),
                "daily_query_count": daily_counts.get(slot.active_key, daily_count),
                "daily_query_limit": MAX_DAILY_QUERIES_PER_ACCOUNT,
                "account_lifecycle_query_count": (
                    account_lifecycle_query_count(query_task_item)
                ),
                "account_lifecycle_query_limit": (
                    MAX_QUERIES_PER_ACCOUNT_LIFECYCLE
                ),
                "matched_booking_query_limit": (
                    MAX_DAILY_QUERIES_PER_ACCOUNT + MATCHED_BOOKING_EXTRA_QUERIES
                ),
                **session_lifecycle_log_fields(query_task_item.session_file),
                **account_lifecycle_log_fields(query_task_item),
            }, ensure_ascii=False))

            # Keep the account, browser and proxy bound to this slot for the
            # complete hard lifecycle. The switch block above retires the
            # environment and selects the next unexecuted task after expiry.

        if once and not any(slot.query_job is not None for slot in slots):
            return 0

        if batch_changed:
            print(json.dumps({
                "status": "task_batch_changed_after_booking",
                "remaining_task_count": len(batch_tasks),
                "next_action": "restart_scheduler_with_remaining_tasks",
            }, ensure_ascii=False))
            continue

        if batch_execution_progressed:
            print(json.dumps({
                "status": "task_batch_execution_progressed",
                "batch_number": batch_number,
                "executed_task_count": len(batch_executed_task_ids),
                "executed_task_ids": sorted(batch_executed_task_ids),
                "remaining_task_ids": [
                    task.task_id
                    for task in batch_tasks
                    if task.task_id not in batch_executed_task_ids
                ],
                "next_action": "keep_active_slots_until_lifecycle_expires",
            }, ensure_ascii=False))
            continue

        for slot in slots:
            if slot.active_key is None:
                continue
            active_task = task_for_slot(slot, task_by_key)
            if active_task is None:
                continue
            remaining = account_lifecycle_remaining_seconds(active_task)
            if (
                daily_counts.get(slot.active_key, 0) >= MAX_DAILY_QUERIES_PER_ACCOUNT
                or remaining <= 0
                or remaining > NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS
                or slot.prelogin_job is not None
                or slot.prepared_key is not None
                or seconds_until_execution_group_inactive(
                    execution_group_by_key[slot.group_key]
                )
                <= NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS
            ):
                continue
            excluded_keys = reserved_account_keys(slot)
            excluded_keys.add(slot.active_key)
            excluded_keys.update(batch_completed_keys)
            excluded_keys.update(cooled_account_keys())
            next_task = next_eligible_account(
                tasks_for_execution_group(
                    tasks,
                    next(
                        group for group in execution_groups
                        if group.key == slot.group_key
                    ),
                ),
                slot.active_key,
                daily_counts,
                excluded_keys=excluded_keys,
            )
            if next_task is None:
                continue
            slot.prelogin_key = task_pause_key(next_task)
            print(json.dumps({
                "status": "next_account_prelogin_started",
                "slot": slot.index,
                "current_task_id": active_task.task_id,
                "next_task_id": next_task.task_id,
                "current_account_lifecycle_remaining_seconds": int(remaining),
                "current_login_session_remaining_seconds": int(
                    session_remaining_seconds(active_task.session_file)
                ),
            }, ensure_ascii=False))
            slot.prelogin_job = asyncio.create_task(prelogin_worker(next_task))

        current_monotonic = time.monotonic()
        wait_candidates = [max(0.1, poll_interval)]
        for slot in slots:
            if slot.prelogin_job is not None and slot.prelogin_job.done():
                wait_candidates.append(0.0)
            if slot.query_job is not None:
                wait_candidates.append(0.0 if slot.query_job.done() else 10.0)
                continue
            if slot.active_key is None:
                slot_group = execution_group_by_key[slot.group_key]
                worker_pause_remaining = max(
                    0.0,
                    slot.next_task_allowed_at - current_monotonic,
                )
                if worker_pause_remaining > 0:
                    wait_candidates.append(worker_pause_remaining)
                if not execution_group_is_active(slot_group):
                    wait_candidates.append(
                        seconds_until_execution_group_active(slot_group)
                    )
                continue
            active_task = task_for_slot(slot, task_by_key)
            if active_task is None:
                wait_candidates.append(0.0)
                continue
            if account_cooldown_remaining(account_cooldowns, slot.active_key) > 0:
                wait_candidates.append(0.1)
                continue
            daily_count = daily_counts.get(slot.active_key, 0)
            remaining = account_lifecycle_remaining_seconds(active_task)
            lifecycle_started_at = account_lifecycle_started_at(active_task)
            wait_candidates.append(
                seconds_until_execution_group_inactive(
                    execution_group_by_key[slot.group_key]
                )
            )
            if daily_count >= MAX_DAILY_QUERIES_PER_ACCOUNT:
                wait_candidates.append(0.0)
                continue
            if account_lifecycle_query_limit_reached(active_task):
                wait_candidates.append(0.0)
                continue
            wait_candidates.append(max(0.0, slot.next_query_at - current_monotonic))
            if slot.active_has_run and lifecycle_started_at is not None:
                wait_candidates.append(max(0.0, remaining))
            if (
                slot.prelogin_job is None
                and slot.prepared_key is None
                and lifecycle_started_at is not None
                and remaining > NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS
            ):
                wait_candidates.append(
                    remaining - NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS
                )

        sleep_seconds = max(0.1, min(wait_candidates))
        print(json.dumps({
            "status": "scheduler_waiting",
            "sleep_seconds": round(sleep_seconds, 3),
            "active_slots": [
                {
                    "slot": slot.index,
                    "execution_group": slot.group_name,
                    "task_id": task_for_slot(slot, task_by_key).task_id,
                    "account_lifecycle_remaining_seconds": int(
                        account_lifecycle_remaining_seconds(task_for_slot(slot, task_by_key))
                    ),
                    "login_session_remaining_seconds": int(
                        session_remaining_seconds(task_for_slot(slot, task_by_key).session_file)
                    ),
                    "daily_query_count": daily_counts.get(slot.active_key, 0),
                    "account_lifecycle_query_count": (
                        account_lifecycle_query_count(task_for_slot(slot, task_by_key))
                    ),
                    "account_lifecycle_query_limit": (
                        MAX_QUERIES_PER_ACCOUNT_LIFECYCLE
                    ),
                }
                for slot in slots
                if task_for_slot(slot, task_by_key) is not None
            ],
        }, ensure_ascii=False))
        await asyncio.sleep(sleep_seconds)


def main(argv: list[str] | None = None) -> int:
    """Parse task-runner options and start the asynchronous scheduler."""
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--once", action="store_true", help="run one polling cycle and exit")
    parser.add_argument("--fetch-only", action="store_true", help="fetch and validate tasks without logging in")
    parser.add_argument(
        "--query-only",
        action="store_true",
        help="query appointment availability without submitting an appointment",
    )
    parser.add_argument("--poll-interval", type=float, default=POLL_INTERVAL_SECONDS)
    args = parser.parse_args(argv)
    try:
        if not args.fetch_only:
            try:
                cleanup = TgeBrowserClient(
                    TGEBROWSER_API_URL,
                    TGEBROWSER_TOKEN,
                    timeout=TGEBROWSER_API_TIMEOUT_SECONDS,
                ).cleanup_orphaned_cache(min_age_seconds=10 * 60)
                print(json.dumps({
                    "status": "tgebrowser_orphan_cache_cleaned",
                    "deleted_directory_count": cleanup["deleted_count"],
                    "freed_bytes": cleanup["freed_bytes"],
                    "freed_gb": round(cleanup["freed_bytes"] / (1024 ** 3), 3),
                    "active_environment_count": cleanup["active_count"],
                }, ensure_ascii=False))
            except Exception as exc:
                print(json.dumps({
                    "status": "tgebrowser_orphan_cache_cleanup_failed",
                    "error": f"{type(exc).__name__}: {exc}",
                    "next_action": "continue_scheduler_and_retry_environment_cleanup_later",
                }, ensure_ascii=False))
        return asyncio.run(scheduler(
            args.once,
            args.fetch_only,
            args.poll_interval,
            notifications_enabled=True,
            booking_enabled=not args.query_only,
        ))
    except KeyboardInterrupt:
        print(json.dumps({"status": "stopped", "reason": "keyboard_interrupt"}))
        return 0


if __name__ == "__main__":
    raise SystemExit(main())
