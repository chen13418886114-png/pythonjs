'''账户轮询调度配置。

修改这个文件里的默认值即可调整调度策略；同名环境变量会覆盖这里的默认值。
'''

from __future__ import annotations

import json
import os
from dataclasses import dataclass
from pathlib import Path
from typing import Any


def load_dotenv(path: Path) -> None:
    """在读取模块级配置前加载简单 KEY=VALUE 文件，已有环境变量优先。"""
    if not path.is_file():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, value = line.split("=", 1)
        os.environ.setdefault(name.strip(), value.strip())


# 与 US 共用 TgeBrowser / Clash Verge Mihomo 环境层：
# 本目录 .env 优先，未配置时自动继承 usvisa_b2c_client/.env 的代理与浏览器凭据。
_RUN_DIR = Path(__file__).resolve().parent
_USVISA_DIR = _RUN_DIR.parents[4] / "usvisa_b2c_client"
load_dotenv(_RUN_DIR / ".env")
load_dotenv(_USVISA_DIR / ".env")


# ---------------------------------------------------------------------------
# 调度与账户生命周期
# ---------------------------------------------------------------------------

# 每个账户登录会话的有效期，单位：秒。默认 20 分钟。
ACCOUNT_SESSION_TTL_SECONDS = 20 * 60

# 同一时间允许保持在线并执行查询的账户数量。
ONLINE_ACCOUNT_LIMIT = 2

# 无主预热环境池：提前创建浏览器、独立代理并完成 Cloudflare 挑战。
# 预热环境不登录账户；被领取或过期后，后台会自动补足到目标数量。
PREWARM_ENVIRONMENT_POOL_SIZE = 2
PREWARM_ENVIRONMENT_MAX_AGE_SECONDS = 6 * 60
PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS = 30

# 当前账户生命周期只剩多少秒时，后台提前准备下一个账户。
NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS = 3 * 60

# 每个活动账户两次日期查询之间的完整周期及正负随机偏差。
ACCOUNT_QUERY_INTERVAL_SECONDS = 6 * 60
ACCOUNT_QUERY_JITTER_SECONDS = 10

# 每个账户每天最多执行多少次查询。
MAX_DAILY_QUERIES_PER_ACCOUNT = 12

# 单个账户环境在固定生命周期内最多执行多少次查询。
MAX_QUERIES_PER_ACCOUNT_LIFECYCLE = 3

# 浏览器、Cloudflare 或代理环境失败时，最多轮换多少套新环境。
NETWORK_ROTATION_ATTEMPTS = 5

# 账户登录失败和生命周期结束后的冷却时间。
LOGIN_FAILURE_PAUSE_SECONDS = 10 * 60
ACCOUNT_RECYCLE_PAUSE_SECONDS = 10 * 60

# 主任务接口轮询周期、相同任务匹配后的账户预占时间。
POLL_INTERVAL_SECONDS = 30
PAUSED_ACCOUNT_TTL_SECONDS = 3 * 60

# Cloudflare 状态缓存有效期和普通 HTTP 请求超时。
CF_TTL_SECONDS = 8 * 60
REQUEST_TIMEOUT_SECONDS = 30

# 业务服务器地址（取任务、回填状态、上传二维码、企业微信通知）。
SERVER_BASE_URL = "http://47.113.118.10"

# 业务登录/查询/预约统一走 curl_cffi，超时单独配置，避免登录与查询阶段频繁超时。
BUSINESS_TRANSPORT = "curl_cffi"
BUSINESS_TIMEOUT_SECONDS = 60

# 账户生命周期文件目录（与 US 一致：环境销毁不清零，20 分钟窗口内最多 3 次查询）。
ACCOUNT_LIFECYCLE_DIR_NAME = "account_lifecycles"

# 每天允许程序开始新任务的时间，北京时间。
ACTIVE_START_HOUR = 8
ACTIVE_END_HOUR = 17

# 持久化状态文件名。
DAILY_QUERY_STATE_FILENAME = "scheduler_daily_query_state.json"
ACCOUNT_COOLDOWN_STATE_FILENAME = "account_cooldowns.json"

# 单次任务批次最多调用几次取任务接口（兼容接口一次只返回一条记录的旧模式）。
TASK_BATCH_FETCH_LIMIT = 20


# ---------------------------------------------------------------------------
# Worker 执行颗粒度
# ---------------------------------------------------------------------------

# 每个最小叶子分组拥有独立 worker 队列和在线账户槽位。
# 子分组未填写的配置会继承父分组。
# worker_start_stagger_minutes：同组多个 worker 首次启动的错开时间。
# task_end_pause_minutes：一个任务结束后，worker 等多久再取下一个任务。
EXECUTION_GROUPS_JSON = '''[
  {
    "name": "深圳",
    "center_aliases": ["深圳", "shenzhen", "cnSZX2fr"],
    "online_account_limit": 1,
    "active_time_ranges": ["08:00-17:00"],
    "children": [
      {
        "name": "深圳-商务",
        "appointment_type_aliases": ["商务", "business"],
        "worker_start_stagger_minutes": 0,
        "task_end_pause_minutes": 0
      },
      {
        "name": "深圳-旅游",
        "appointment_type_aliases": ["旅游", "tourism", "tourist"],
        "worker_start_stagger_minutes": 3,
        "task_end_pause_minutes": 0
      }
    ]
  },
  {
    "name": "广州",
    "center_aliases": ["广州", "guangzhou", "cnGZU2fr"],
    "online_account_limit": 1,
    "worker_start_stagger_minutes": 0,
    "task_end_pause_minutes": 0,
    "active_time_ranges": ["08:00-17:00"]
  }
]'''


# ---------------------------------------------------------------------------
# TgeBrowser、Clash/Mihomo 和代理
# ---------------------------------------------------------------------------

ENVIRONMENT_MODE = "tgebrowser_clash"
TGEBROWSER_API_URL = "http://127.0.0.1:50326"
TGEBROWSER_TOKEN = ""

CLASH_CONTROLLER = "http://127.0.0.1:9097"
CLASH_SECRET = ""
CLASH_PROXY_GROUP = "西游云"
CLASH_MIXED_PROXY = "http://127.0.0.1:7897"
CLASH_MIHOMO_EXECUTABLE = r"D:\soft\Clash Verge\verge-mihomo.exe"
CLASH_BASE_CONFIG = str(
    Path(os.getenv("APPDATA", ""))
    / "io.github.clash-verge-rev.clash-verge-rev"
    / "clash-verge.yaml"
)

# 自动读取 Clash Verge 的 profiles.yaml，把全部可用订阅和叶子节点合并成池。
# 开启后通常不用再逐个填写订阅文件；CLASH_BASE_CONFIG 仅作为兜底配置。
CLASH_AUTO_DISCOVER_SUBSCRIPTIONS = True
CLASH_PROFILES_INDEX = str(
    Path(os.getenv("APPDATA", ""))
    / "io.github.clash-verge-rev.clash-verge-rev"
    / "profiles.yaml"
)

PROXY_MODE = "provider"
PROXY_API_URL = (
    "https://sch.shanchendaili.com/api.html?action=get_ip&"
    "key=HUc35608613418886114YgEf&time=30&count=1&type=json&only=0"
)
CDP_PORT_BASE = 9320


def _env(name: str, default: str) -> str:
    return os.getenv(name, default).strip()


def _env_int(name: str, default: int, minimum: int | None = None) -> int:
    value = int(os.getenv(name, str(default)))
    return max(minimum, value) if minimum is not None else value


def _env_float(name: str, default: float, minimum: float | None = None) -> float:
    value = float(os.getenv(name, str(default)))
    return max(minimum, value) if minimum is not None else value


@dataclass(frozen=True)
class WorkerGroupConfig:
    """一个可独立运行的中心/预约类型 worker 叶子分组（对应 US 的 ExecutionGroup）。"""

    name: str
    center_aliases: tuple[str, ...]
    appointment_type_aliases: tuple[str, ...] = ()
    online_account_limit: int = 1
    worker_start_stagger_seconds: float = 0
    task_end_pause_seconds: float = 0
    active_time_ranges: tuple[str, ...] = ()
    key: str = ""

    def matches(self, center: str, appointment_type: str) -> bool:
        center_value = center.strip().casefold()
        type_value = appointment_type.strip().casefold()
        if not any(alias.casefold() in center_value for alias in self.center_aliases):
            return False
        if not self.appointment_type_aliases:
            return True
        return any(alias.casefold() in type_value for alias in self.appointment_type_aliases)


def _seconds(data: dict[str, Any], prefix: str, inherited: float) -> float:
    seconds_name = f"{prefix}_seconds"
    minutes_name = f"{prefix}_minutes"
    if seconds_name in data:
        return float(data[seconds_name])
    if minutes_name in data:
        return float(data[minutes_name]) * 60
    return inherited


def _parse_execution_groups() -> tuple[WorkerGroupConfig, ...]:
    raw = os.getenv("TLS_EXECUTION_GROUPS_JSON", EXECUTION_GROUPS_JSON).strip()
    if not raw:
        return ()
    payload = json.loads(raw)
    if not isinstance(payload, list):
        raise ValueError("EXECUTION_GROUPS_JSON 必须是 JSON 数组")
    result: list[WorkerGroupConfig] = []

    def visit(item: dict[str, Any], inherited: dict[str, Any]) -> None:
        merged = dict(inherited)
        merged.update({key: value for key, value in item.items() if key != "children"})
        children = item.get("children") or []
        if children:
            for child in children:
                if not isinstance(child, dict):
                    raise ValueError("EXECUTION_GROUPS_JSON 的 children 必须是对象数组")
                visit(child, merged)
            return
        center_aliases = merged.get("center_aliases") or [merged.get("center", "")]
        type_aliases = (
            merged.get("appointment_type_aliases")
            or merged.get("visa_classes")
            or []
        )
        name = str(merged.get("name") or "未命名分组")
        resolved_type_aliases = tuple(
            str(value) for value in type_aliases if str(value).strip()
        )
        result.append(WorkerGroupConfig(
            name=name,
            center_aliases=tuple(str(value) for value in center_aliases if str(value).strip()),
            appointment_type_aliases=resolved_type_aliases,
            online_account_limit=max(
                1, int(merged.get("online_account_limit") or ONLINE_ACCOUNT_LIMIT)
            ),
            worker_start_stagger_seconds=_seconds(
                merged, "worker_start_stagger", 0
            ),
            task_end_pause_seconds=_seconds(merged, "task_end_pause", 0),
            active_time_ranges=tuple(
                str(value) for value in merged.get("active_time_ranges") or []
            ),
            key=f"center:{','.join(str(v) for v in center_aliases)}|type:{','.join(resolved_type_aliases)}",
        ))

    for entry in payload:
        if not isinstance(entry, dict):
            raise ValueError("EXECUTION_GROUPS_JSON 的分组必须是对象")
        visit(entry, {})
    return tuple(result)


@dataclass(frozen=True)
class TLSConfig:
    """给运行代码使用的只读配置快照。"""

    base_dir: Path
    poll_interval_seconds: float
    login_ttl_seconds: float
    cf_ttl_seconds: float
    paused_account_ttl_seconds: float
    request_timeout_seconds: float
    business_transport: str
    business_timeout_seconds: float
    online_account_limit: int
    next_account_prelogin_remaining_seconds: float
    account_query_interval_seconds: float
    account_query_jitter_seconds: float
    max_daily_queries_per_account: int
    max_queries_per_account_lifecycle: int
    network_rotation_attempts: int
    login_failure_pause_seconds: float
    account_recycle_pause_seconds: float
    active_start_hour: int
    active_end_hour: int
    daily_query_state_filename: str
    account_cooldown_state_filename: str
    execution_groups: tuple[WorkerGroupConfig, ...]
    environment_source: Path
    environment_mode: str
    tgebrowser_api_url: str
    tgebrowser_token: str
    clash_controller: str
    clash_secret: str
    clash_proxy_group: str
    clash_mixed_proxy: str
    clash_mihomo_executable: str
    clash_base_config: str
    clash_auto_discover_subscriptions: bool
    clash_profiles_index: Path
    prewarm_pool_size: int
    prewarm_max_age_seconds: float
    prewarm_health_check_seconds: float
    proxy_mode: str
    proxy_api_url: str
    cdp_port_base: int
    server_base_url: str
    task_batch_fetch_limit: int

    @property
    def task_environment_dir(self) -> Path:
        return self.base_dir / "task-environments"

    @property
    def account_lifecycle_dir(self) -> Path:
        return self.task_environment_dir / ACCOUNT_LIFECYCLE_DIR_NAME

    @property
    def daily_query_state_file(self) -> Path:
        return self.task_environment_dir / self.daily_query_state_filename

    @property
    def account_cooldown_state_file(self) -> Path:
        return self.task_environment_dir / self.account_cooldown_state_filename


BASE_DIR = Path(__file__).resolve().parent
CONFIG = TLSConfig(
    base_dir=BASE_DIR,
    poll_interval_seconds=_env_float("TLS_POLL_INTERVAL", POLL_INTERVAL_SECONDS, 1),
    login_ttl_seconds=_env_float("TLS_LOGIN_TTL", ACCOUNT_SESSION_TTL_SECONDS, 1),
    cf_ttl_seconds=_env_float("TLS_CF_TTL", CF_TTL_SECONDS, 1),
    paused_account_ttl_seconds=_env_float(
        "TLS_PAUSED_ACCOUNT_TTL", PAUSED_ACCOUNT_TTL_SECONDS, 1
    ),
    request_timeout_seconds=_env_float("TLS_REQUEST_TIMEOUT", REQUEST_TIMEOUT_SECONDS, 1),
    business_transport=_env("TLS_BUSINESS_TRANSPORT", BUSINESS_TRANSPORT).casefold(),
    business_timeout_seconds=_env_float(
        "TLS_BUSINESS_TIMEOUT", BUSINESS_TIMEOUT_SECONDS, 1
    ),
    online_account_limit=_env_int("TLS_ONLINE_ACCOUNT_LIMIT", ONLINE_ACCOUNT_LIMIT, 1),
    next_account_prelogin_remaining_seconds=_env_float(
        "TLS_PRELOGIN_REMAINING", NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS, 0
    ),
    account_query_interval_seconds=_env_float(
        "TLS_QUERY_INTERVAL", ACCOUNT_QUERY_INTERVAL_SECONDS, 1
    ),
    account_query_jitter_seconds=_env_float(
        "TLS_QUERY_JITTER", ACCOUNT_QUERY_JITTER_SECONDS, 0
    ),
    max_daily_queries_per_account=_env_int(
        "TLS_MAX_DAILY_QUERIES", MAX_DAILY_QUERIES_PER_ACCOUNT, 1
    ),
    max_queries_per_account_lifecycle=_env_int(
        "TLS_MAX_LIFECYCLE_QUERIES", MAX_QUERIES_PER_ACCOUNT_LIFECYCLE, 1
    ),
    network_rotation_attempts=_env_int(
        "TLS_NETWORK_ROTATION_ATTEMPTS", NETWORK_ROTATION_ATTEMPTS, 1
    ),
    login_failure_pause_seconds=_env_float(
        "TLS_LOGIN_FAILURE_PAUSE", LOGIN_FAILURE_PAUSE_SECONDS, 1
    ),
    account_recycle_pause_seconds=_env_float(
        "TLS_ACCOUNT_RECYCLE_PAUSE", ACCOUNT_RECYCLE_PAUSE_SECONDS, 1
    ),
    active_start_hour=_env_int("TLS_ACTIVE_START_HOUR", ACTIVE_START_HOUR),
    active_end_hour=_env_int("TLS_ACTIVE_END_HOUR", ACTIVE_END_HOUR),
    daily_query_state_filename=_env(
        "TLS_DAILY_QUERY_STATE_FILENAME", DAILY_QUERY_STATE_FILENAME
    ),
    account_cooldown_state_filename=_env(
        "TLS_ACCOUNT_COOLDOWN_STATE_FILENAME", ACCOUNT_COOLDOWN_STATE_FILENAME
    ),
    execution_groups=_parse_execution_groups(),
    environment_source=Path(_env(
        "TLS_ENVIRONMENT_SOURCE",
        str(Path(__file__).resolve().parents[5] / "usvisa_b2c_client"),
    )).resolve(),
    environment_mode=_env("TLS_ENVIRONMENT_MODE", ENVIRONMENT_MODE).casefold(),
    tgebrowser_api_url=_env("TGEBROWSER_API_URL", TGEBROWSER_API_URL),
    tgebrowser_token=_env("TGEBROWSER_TOKEN", TGEBROWSER_TOKEN),
    clash_controller=_env("CLASH_CONTROLLER", CLASH_CONTROLLER),
    clash_secret=_env("CLASH_SECRET", CLASH_SECRET),
    clash_proxy_group=_env("CLASH_PROXY_GROUP", CLASH_PROXY_GROUP),
    clash_mixed_proxy=_env("CLASH_MIXED_PROXY", CLASH_MIXED_PROXY),
    clash_mihomo_executable=_env(
        "CLASH_MIHOMO_EXECUTABLE", CLASH_MIHOMO_EXECUTABLE
    ),
    clash_base_config=_env("CLASH_BASE_CONFIG", CLASH_BASE_CONFIG),
    clash_auto_discover_subscriptions=_env(
        "CLASH_AUTO_DISCOVER_SUBSCRIPTIONS",
        "1" if CLASH_AUTO_DISCOVER_SUBSCRIPTIONS else "0",
    ).casefold() not in {"0", "false", "no", "off"},
    clash_profiles_index=Path(_env(
        "CLASH_PROFILES_INDEX", CLASH_PROFILES_INDEX
    )).expanduser(),
    prewarm_pool_size=_env_int(
        "TLS_PREWARM_POOL_SIZE", PREWARM_ENVIRONMENT_POOL_SIZE, 0
    ),
    prewarm_max_age_seconds=_env_float(
        "TLS_PREWARM_MAX_AGE", PREWARM_ENVIRONMENT_MAX_AGE_SECONDS, 1
    ),
    prewarm_health_check_seconds=_env_float(
        "TLS_PREWARM_HEALTH_CHECK", PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS, 1
    ),
    proxy_mode=_env("TLS_PROXY_MODE", PROXY_MODE).casefold(),
    proxy_api_url=_env("TLS_PROXY_API_URL", PROXY_API_URL),
    cdp_port_base=_env_int("TLS_CDP_PORT_BASE", CDP_PORT_BASE, 1),
    server_base_url=_env("TLS_SERVER_BASE_URL", SERVER_BASE_URL).rstrip("/"),
    task_batch_fetch_limit=_env_int(
        "TLS_TASK_BATCH_FETCH_LIMIT", TASK_BATCH_FETCH_LIMIT, 1
    ),
)

if CONFIG.business_transport != BUSINESS_TRANSPORT:
    raise ValueError("TLS_BUSINESS_TRANSPORT must be 'curl_cffi'")

