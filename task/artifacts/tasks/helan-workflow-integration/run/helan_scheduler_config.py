"""荷兰 TLScontact 协议调度配置（与 tlscontact_fr_client 架构对齐）。

本目录 .env 优先，未配置项自动继承 usvisa_b2c_client/.env 的 Clash/Mihomo
与 TgeBrowser 凭据；同名环境变量始终优先于文件。
"""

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


_RUN_DIR = Path(__file__).resolve().parent
_USVISA_DIR = _RUN_DIR.parents[3] / "usvisa_b2c_client"
load_dotenv(_RUN_DIR / ".env")
load_dotenv(_USVISA_DIR / ".env")

# ---------------------------------------------------------------------------
# 站点与业务服务器
# ---------------------------------------------------------------------------
TLS_BASE = "https://app.visas-nl.tlscontact.com"
TLS_DOMAIN = "app.visas-nl.tlscontact.com"
DEFAULT_ISSUER = "cnSZX2nl"
SERVER_BASE_URL = "http://47.113.118.10"

# ---------------------------------------------------------------------------
# 调度、超时与传输
# ---------------------------------------------------------------------------
POLL_INTERVAL_SECONDS = 30
REQUEST_TIMEOUT_SECONDS = 30
BUSINESS_TRANSPORT = "curl_cffi"
BUSINESS_TIMEOUT_SECONDS = 60
CF_TTL_SECONDS = 8 * 60
ACCOUNT_SESSION_TTL_SECONDS = 20 * 60
ONLINE_ACCOUNT_LIMIT = 2
PREWARM_ENVIRONMENT_POOL_SIZE = 0
PREWARM_ENVIRONMENT_MAX_AGE_SECONDS = 6 * 60
PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS = 30
NETWORK_ROTATION_ATTEMPTS = 5
CF_WAIT_SECONDS = 45
CF_REFRESH_SECONDS = 10
ACCOUNT_COOLDOWN_SECONDS = 10 * 60
# 全局活跃时段「兜底」：仅当执行组没有配置 active_time_ranges 时才生效
# （与 US 的 execution_group_is_active -> inside_active_window 回退一致）。
# 组配了时间段时，外层总闸自动跟随组配置，见 _effective_active_hours()。
# 也可用 HELAN_ACTIVE_START_HOUR / HELAN_ACTIVE_END_HOUR 显式覆盖。
ACTIVE_START_HOUR = 8
ACTIVE_END_HOUR = 17
OTP_TIMEOUT_SECONDS = 180
OTP_INTERVAL_SECONDS = 3

# 单次任务批次最多调用几次取任务接口（兼容接口一次只返回一条记录的旧模式）。
TASK_BATCH_FETCH_LIMIT = 20

# ---------------------------------------------------------------------------
# Worker 执行颗粒度（与 usvisa_b2c_client / tlscontact_fr_client 的执行组一致）
# ---------------------------------------------------------------------------
# 每个最小叶子分组拥有独立 worker 队列与在线账户槽位，children 继承父分组配置。
# 注意：/auto/auto/get 已按 country=荷兰 过滤，记录里的 center 是「签证中心」
# （广州 / 深圳 / 北京…，见 helanFromInline.py.baseline 的 dictCenterUrl），
# 不是国家名。center_aliases 用子串匹配，因此也要覆盖 "广州_xxx" 这类后缀写法。
# 未匹配到任何执行组的记录会像 US 一样 skip_without_login_or_environment。
EXECUTION_GROUPS_JSON = '''[
  {
    "name": "荷兰",
    "center_aliases": [
      "荷兰", "netherlands", "holland",
      "北京", "广州", "长沙", "成都", "重庆", "福州", "杭州",
      "济南", "昆明", "南京", "上海", "沈阳", "深圳", "武汉", "西安", "伦敦",
      "爱丁堡", "曼彻斯特",
      "cnBJS2nl", "cnCAN2nl", "cnCSX2nl", "cnCNG2nl", "cnCKG2nl",
      "cnFOC2nl", "cnHGH2nl", "cnTNA2nl", "cnKMG2nl", "cnNKG2nl",
      "cnSHA2nl", "cnSHE2nl", "cnSZX2nl", "cnWUH2nl", "cnXIY2nl", "gbLON2nl"
    ],
    "online_account_limit": 1,
    "worker_start_stagger_minutes": 0,
    "task_end_pause_minutes": 0,
    "active_time_ranges": ["02:00-23:00"]
  }
]'''

# 预约受理（BOOK_APPOINTMENT_BY_PROTOCOL）后立即把记录移出任务组；
# 默认关闭：等状态 3（PDF 上传 + bookStatue=3）完成才算闭环再删除。
REMOVE_TASK_ON_BOOKING_ACCEPTED = False

# ---------------------------------------------------------------------------
# TgeBrowser / Clash Verge Mihomo
# ---------------------------------------------------------------------------
# 站点当前无 Cloudflare 挑战：默认直连协议模式，不启动 TgeBrowser/Mihomo 预热浏览器。
# 需要回退旧模式时设置 HELAN_ENVIRONMENT_MODE=tgebrowser_clash 且 HELAN_PREWARM_POOL_SIZE=2。
ENVIRONMENT_MODE = "direct"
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
CLASH_AUTO_DISCOVER_SUBSCRIPTIONS = True
# 要从全订阅节点池排除的订阅，逗号/分号分隔，匹配订阅名、uid 或文件名；
# 大小写不敏感，支持子串与 * 通配（如 "魔戒.net,渡客*"）。留空表示不排除。
CLASH_EXCLUDE_SUBSCRIPTIONS = "魔戒.net"
CLASH_PROFILES_INDEX = str(
    Path(os.getenv("APPDATA", ""))
    / "io.github.clash-verge-rev.clash-verge-rev"
    / "profiles.yaml"
)
CLASH_SUBSCRIPTIONS_REFRESH_SECONDS = 60
CDP_PORT_BASE = 9340


def _env(name: str, default: str) -> str:
    return os.getenv(name, default).strip()


def _env_int(name: str, default: int, minimum: int | None = None) -> int:
    value = int(os.getenv(name, str(default)))
    return max(minimum, value) if minimum is not None else value


def _env_float(name: str, default: float, minimum: float | None = None) -> float:
    value = float(os.getenv(name, str(default)))
    return max(minimum, value) if minimum is not None else value


def _parse_excluded_subscriptions(raw: str) -> tuple[str, ...]:
    """把逗号/分号分隔的排除名单解析成大小写不敏感的匹配模式。"""
    return tuple(
        item.strip().casefold()
        for item in raw.replace(";", ",").split(",")
        if item.strip()
    )


@dataclass(frozen=True)
class WorkerGroupConfig:
    """一个可独立运行的中心/预约类型 worker 叶子分组（对应 US 的 ExecutionGroup）。"""

    name: str
    key: str
    center_aliases: tuple[str, ...]
    appointment_type_aliases: tuple[str, ...] = ()
    online_account_limit: int = 1
    worker_start_stagger_seconds: float = 0
    task_end_pause_seconds: float = 0
    active_time_ranges: tuple[str, ...] = ()

    def matches(self, center: str, appointment_type: str) -> bool:
        center_value = center.strip().casefold()
        type_value = appointment_type.strip().casefold()
        if not any(alias.casefold() in center_value for alias in self.center_aliases):
            return False
        if not self.appointment_type_aliases:
            return True
        return any(alias.casefold() in type_value for alias in self.appointment_type_aliases)


def _seconds(data: dict[str, Any], prefix: str) -> float:
    if f"{prefix}_seconds" in data:
        return float(data[f"{prefix}_seconds"])
    if f"{prefix}_minutes" in data:
        return float(data[f"{prefix}_minutes"]) * 60
    return 0.0


def _parse_execution_groups() -> tuple[WorkerGroupConfig, ...]:
    raw = os.getenv("HELAN_EXECUTION_GROUPS_JSON", EXECUTION_GROUPS_JSON).strip()
    if not raw:
        return ()
    payload = json.loads(raw)
    if not isinstance(payload, list):
        raise ValueError("HELAN_EXECUTION_GROUPS_JSON 必须是 JSON 数组")
    result: list[WorkerGroupConfig] = []

    def visit(item: dict[str, Any], inherited: dict[str, Any]) -> None:
        merged = dict(inherited)
        merged.update({key: value for key, value in item.items() if key != "children"})
        children = item.get("children") or []
        if children:
            for child in children:
                if not isinstance(child, dict):
                    raise ValueError("执行组的 children 必须是对象数组")
                visit(child, merged)
            return
        center_aliases = merged.get("center_aliases") or [merged.get("center", "")]
        type_aliases = merged.get("appointment_type_aliases") or []
        name = str(merged.get("name") or "未命名分组")
        resolved_centers = tuple(
            str(value) for value in center_aliases if str(value).strip()
        )
        resolved_types = tuple(str(value) for value in type_aliases if str(value).strip())
        result.append(WorkerGroupConfig(
            name=name,
            key=f"center:{','.join(resolved_centers)}|type:{','.join(resolved_types)}",
            center_aliases=resolved_centers,
            appointment_type_aliases=resolved_types,
            online_account_limit=max(1, int(merged.get("online_account_limit") or ONLINE_ACCOUNT_LIMIT)),
            worker_start_stagger_seconds=_seconds(merged, "worker_start_stagger"),
            task_end_pause_seconds=_seconds(merged, "task_end_pause"),
            active_time_ranges=tuple(
                str(value) for value in merged.get("active_time_ranges") or []
            ),
        ))

    for entry in payload:
        if not isinstance(entry, dict):
            raise ValueError("执行组的分组必须是对象")
        visit(entry, {})
    return tuple(result)


def _effective_active_hours() -> tuple[int, int]:
    """活跃时段优先级：执行组 active_time_ranges > 全局 ACTIVE_START/END_HOUR 兜底。

    组配置了时间段时，外层总闸 is_within_active_hours() 跟随组配置放宽，
    精确的时间段判断仍由 group_active_now() 按组执行；组完全没配时间段时
    才回退到全局小时区间（与 US 的 execution_group_is_active 语义一致）。
    """
    ranges: list[tuple[int, int]] = []
    for group in _parse_execution_groups():
        for value in group.active_time_ranges:
            try:
                start_text, end_text = str(value).split("-", 1)
                start_hour, start_minute = (int(part) for part in start_text.split(":"))
                end_hour, end_minute = (int(part) for part in end_text.split(":"))
            except (ValueError, TypeError):
                continue
            ranges.append((start_hour * 60 + start_minute, end_hour * 60 + end_minute))
    if not ranges:
        return ACTIVE_START_HOUR, ACTIVE_END_HOUR
    if any(end <= start for start, end in ranges):
        # 跨零点区间无法用单个小时窗口表达，外层全天放行，交给 group_active_now 精确判断。
        return 0, 24
    start = min(item[0] for item in ranges)
    end = max(item[1] for item in ranges)
    return start // 60, min(24, -(-end // 60))


_EFFECTIVE_ACTIVE_HOURS = _effective_active_hours()

# TgeBrowser 启动页只用于过 Cloudflare 并导出域名级 cf_clearance / __cf_bm，
# 与中心/issuer 无关，因此用不带 issuer 参数的通用登录页（与 sendLoginOtp 同源）。
# 各中心的 registration?issuer=... 由业务请求按 RuntimeInputs.issuer 自己拼接。
# 站点再改版时可直接用 HELAN_START_URL 覆盖成任意同域页面。
_RESOLVED_TLS_BASE = _env("HELAN_TLS_BASE", TLS_BASE).rstrip("/")
_RESOLVED_ISSUER = _env("HELAN_ISSUER", DEFAULT_ISSUER)
_RESOLVED_START_URL = _env("HELAN_START_URL", f"{_RESOLVED_TLS_BASE}/login")


@dataclass(frozen=True)
class HelanConfig:
    """给运行代码使用的只读配置快照。"""

    base_dir: Path
    environment_source: Path
    tls_base: str
    tls_domain: str
    default_issuer: str
    start_url: str
    server_base_url: str
    poll_interval_seconds: float
    request_timeout_seconds: float
    business_transport: str
    business_timeout_seconds: float
    cf_ttl_seconds: float
    account_session_ttl_seconds: float
    online_account_limit: int
    prewarm_pool_size: int
    prewarm_max_age_seconds: float
    prewarm_health_check_seconds: float
    network_rotation_attempts: int
    cf_wait_seconds: int
    cf_refresh_seconds: int
    account_cooldown_seconds: float
    active_start_hour: int
    active_end_hour: int
    otp_timeout_seconds: int
    otp_interval_seconds: float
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
    clash_excluded_subscriptions: tuple[str, ...]
    clash_profiles_index: Path
    clash_subscriptions_refresh_seconds: float
    cdp_port_base: int
    task_batch_fetch_limit: int
    execution_groups: tuple[WorkerGroupConfig, ...]
    remove_task_on_booking_accepted: bool

    @property
    def task_environment_dir(self) -> Path:
        return self.base_dir / "task-environments"

    @property
    def clash_pool_cursor_file(self) -> Path:
        return self.task_environment_dir / "clash_subscription_cursor.json"


BASE_DIR = _RUN_DIR
CONFIG = HelanConfig(
    base_dir=BASE_DIR,
    environment_source=Path(_env(
        "HELAN_ENVIRONMENT_SOURCE", str(_USVISA_DIR)
    )).resolve(),
    tls_base=_RESOLVED_TLS_BASE,
    tls_domain=_env("HELAN_TLS_DOMAIN", TLS_DOMAIN),
    default_issuer=_RESOLVED_ISSUER,
    start_url=_RESOLVED_START_URL,
    server_base_url=_env("HELAN_SERVER_BASE_URL", SERVER_BASE_URL).rstrip("/"),
    poll_interval_seconds=_env_float("HELAN_POLL_INTERVAL", POLL_INTERVAL_SECONDS, 1),
    request_timeout_seconds=_env_float("HELAN_REQUEST_TIMEOUT", REQUEST_TIMEOUT_SECONDS, 1),
    business_transport=_env("HELAN_BUSINESS_TRANSPORT", BUSINESS_TRANSPORT).casefold(),
    business_timeout_seconds=_env_float(
        "HELAN_BUSINESS_TIMEOUT", BUSINESS_TIMEOUT_SECONDS, 1
    ),
    cf_ttl_seconds=_env_float("HELAN_CF_TTL", CF_TTL_SECONDS, 1),
    account_session_ttl_seconds=_env_float(
        "HELAN_ACCOUNT_TTL", ACCOUNT_SESSION_TTL_SECONDS, 1
    ),
    online_account_limit=_env_int("HELAN_ONLINE_ACCOUNT_LIMIT", ONLINE_ACCOUNT_LIMIT, 1),
    prewarm_pool_size=_env_int("HELAN_PREWARM_POOL_SIZE", PREWARM_ENVIRONMENT_POOL_SIZE, 0),
    prewarm_max_age_seconds=_env_float(
        "HELAN_PREWARM_MAX_AGE", PREWARM_ENVIRONMENT_MAX_AGE_SECONDS, 1
    ),
    prewarm_health_check_seconds=_env_float(
        "HELAN_PREWARM_HEALTH_CHECK", PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS, 1
    ),
    network_rotation_attempts=_env_int(
        "HELAN_NETWORK_ROTATION_ATTEMPTS", NETWORK_ROTATION_ATTEMPTS, 1
    ),
    cf_wait_seconds=_env_int("HELAN_CF_WAIT_SECONDS", CF_WAIT_SECONDS, 1),
    cf_refresh_seconds=_env_int("HELAN_CF_REFRESH_SECONDS", CF_REFRESH_SECONDS, 1),
    account_cooldown_seconds=_env_float(
        "HELAN_ACCOUNT_COOLDOWN", ACCOUNT_COOLDOWN_SECONDS, 1
    ),
    active_start_hour=_env_int("HELAN_ACTIVE_START_HOUR", _EFFECTIVE_ACTIVE_HOURS[0]),
    active_end_hour=_env_int("HELAN_ACTIVE_END_HOUR", _EFFECTIVE_ACTIVE_HOURS[1]),
    otp_timeout_seconds=_env_int("HELAN_OTP_TIMEOUT", OTP_TIMEOUT_SECONDS, 1),
    otp_interval_seconds=_env_float("HELAN_OTP_INTERVAL", OTP_INTERVAL_SECONDS, 0.2),
    environment_mode=_env("HELAN_ENVIRONMENT_MODE", ENVIRONMENT_MODE).casefold(),
    tgebrowser_api_url=_env("TGEBROWSER_API_URL", TGEBROWSER_API_URL),
    tgebrowser_token=_env("TGEBROWSER_TOKEN", TGEBROWSER_TOKEN),
    clash_controller=_env("CLASH_CONTROLLER", CLASH_CONTROLLER),
    clash_secret=_env("CLASH_SECRET", CLASH_SECRET),
    clash_proxy_group=_env("CLASH_PROXY_GROUP", CLASH_PROXY_GROUP),
    clash_mixed_proxy=_env("CLASH_MIXED_PROXY", CLASH_MIXED_PROXY),
    clash_mihomo_executable=_env("CLASH_MIHOMO_EXECUTABLE", CLASH_MIHOMO_EXECUTABLE),
    clash_base_config=_env("CLASH_BASE_CONFIG", CLASH_BASE_CONFIG),
    clash_auto_discover_subscriptions=_env(
        "CLASH_AUTO_DISCOVER_SUBSCRIPTIONS",
        "1" if CLASH_AUTO_DISCOVER_SUBSCRIPTIONS else "0",
    ).casefold() not in {"0", "false", "no", "off"},
    clash_profiles_index=Path(_env(
        "CLASH_PROFILES_INDEX", CLASH_PROFILES_INDEX
    )).expanduser(),
    clash_subscriptions_refresh_seconds=_env_float(
        "HELAN_CLASH_SUBSCRIPTIONS_REFRESH", CLASH_SUBSCRIPTIONS_REFRESH_SECONDS, 1
    ),
    clash_excluded_subscriptions=_parse_excluded_subscriptions(
        _env("CLASH_EXCLUDE_SUBSCRIPTIONS", CLASH_EXCLUDE_SUBSCRIPTIONS)
    ),
    cdp_port_base=_env_int("HELAN_CDP_PORT_BASE", CDP_PORT_BASE, 1),
    task_batch_fetch_limit=_env_int(
        "HELAN_TASK_BATCH_FETCH_LIMIT", TASK_BATCH_FETCH_LIMIT, 1
    ),
    execution_groups=_parse_execution_groups(),
    remove_task_on_booking_accepted=_env(
        "HELAN_REMOVE_ON_BOOK",
        "1" if REMOVE_TASK_ON_BOOKING_ACCEPTED else "0",
    ).casefold() not in {"0", "false", "no", "off"},
)

if CONFIG.business_transport != "curl_cffi":
    raise ValueError("HELAN_BUSINESS_TRANSPORT must be 'curl_cffi'")
