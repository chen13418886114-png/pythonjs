"""main 项目的可配置运行时设置（在线账户数、Mihomo、TgeBrowser、按国家独立调度）。

配置优先级：环境变量 > main/.env > main_config.json > 本文件默认值。
每次调度轮次调用 reload_config() 使国家账户数、轮询周期等参数热生效，无需重启进程。
"""

from __future__ import annotations

import json
import os
import threading
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

MAIN_DIR = Path(__file__).resolve().parent
CONFIG_FILE = MAIN_DIR / "main_config.json"


def load_dotenv(path: Path) -> None:
    """加载简单 KEY=VALUE 环境文件，已有环境变量优先。"""
    if not path.is_file():
        return
    try:
        lines = path.read_text(encoding="utf-8").splitlines()
    except OSError:
        return
    for raw_line in lines:
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        name, value = line.split("=", 1)
        name = name.strip()
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in {"'", '"'}:
            value = value[1:-1]
        os.environ.setdefault(name, value)


load_dotenv(MAIN_DIR / ".env")


def _env(name: str, default: str) -> str:
    return str(os.getenv(name, default)).strip()


def _env_int(name: str, default: int, minimum: int = 1) -> int:
    try:
        return max(minimum, int(os.getenv(name, str(default))))
    except (TypeError, ValueError):
        return default


def _env_float(name: str, default: float, minimum: float = 0.0) -> float:
    try:
        return max(minimum, float(os.getenv(name, str(default))))
    except (TypeError, ValueError):
        return default


def _env_bool(name: str, default: bool) -> bool:
    raw = os.getenv(name)
    if raw is None:
        return default
    return raw.strip().casefold() not in {"0", "false", "no", "off", ""}


def _read_config_file() -> dict[str, Any]:
    if not CONFIG_FILE.is_file():
        return {}
    try:
        data = json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
    except (OSError, ValueError, TypeError):
        return {}
    return data if isinstance(data, dict) else {}


@dataclass(frozen=True)
class ExecutionGroup:
    """按国家/签证中心划分的独立并发槽与活跃时段。"""

    name: str
    country_aliases: tuple[str, ...] = ()
    center_aliases: tuple[str, ...] = ()
    online_account_limit: int = 1
    active_time_ranges: tuple[str, ...] = ()

    def matches(self, country: str, center: str) -> bool:
        country_value = str(country or "").strip().casefold()
        center_value = str(center or "").strip().casefold()
        if self.country_aliases and not any(
            alias.casefold() in country_value for alias in self.country_aliases
        ):
            return False
        if self.center_aliases and not any(
            alias.casefold() in center_value for alias in self.center_aliases
        ):
            return False
        return True

    def active_now(self) -> bool:
        if not self.active_time_ranges:
            return True
        from datetime import datetime
        now = datetime.now()
        minutes = now.hour * 60 + now.minute
        for item in self.active_time_ranges:
            try:
                start_text, end_text = str(item).split("-", 1)
                sh, sm = (int(part) for part in start_text.split(":"))
                eh, em = (int(part) for part in end_text.split(":"))
            except (ValueError, TypeError):
                continue
            start, end = sh * 60 + sm, eh * 60 + em
            if start <= end:
                if start <= minutes < end:
                    return True
            elif minutes >= start or minutes < end:
                return True
        return False


@dataclass(frozen=True)
class CountrySchedule:
    """以国家为独立调度单元：同时在线账户数、轮询周期、可选城市与活跃时段。"""

    country: str
    online_account_limit: int = 1
    poll_cycle_seconds: float = 0.0
    active_time_ranges: tuple[str, ...] = ()
    cities: tuple[str, ...] = ()
    # 本轮各账号槽的启动间隔秒数：0=同时启动；<0=按 周期/账户数 自动错峰；>0=固定间隔
    start_stagger_seconds: float = -1.0

    def active_now(self) -> bool:
        if not self.active_time_ranges:
            return True
        probe = ExecutionGroup(name=self.country, active_time_ranges=self.active_time_ranges)
        return probe.active_now()


@dataclass(frozen=True)
class MainConfig:
    online_account_limit: int
    execution_groups: tuple[ExecutionGroup, ...]
    country_schedules: tuple[CountrySchedule, ...]
    global_online_account_limit: int
    account_session_ttl_seconds: float
    account_cooldown_seconds: float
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
    tgebrowser_api_url: str
    tgebrowser_token: str
    tgebrowser_auto_start: bool
    tgebrowser_launch_path: str
    tgebrowser_cache_root: Path
    cdp_port_base: int
    browser_start_url: str
    browser_fingerprint: dict[str, Any]
    business_impersonate: str
    prewarm_pool_size: int
    prewarm_max_age_seconds: float
    prewarm_health_check_seconds: float
    network_rotation_attempts: int
    banned_rotation_attempts: int
    poll_interval_seconds: float
    poll_cycle_seconds: float
    task_environment_dir: Path = field(default_factory=lambda: MAIN_DIR / "task-environments")
    in_city: tuple[str, ...] = ()
    earliest_date_webhook: str = ""
    earliest_date_notify_on_first: bool = False

    @property
    def clash_pool_cursor_file(self) -> Path:
        return self.task_environment_dir / "clash_subscription_cursor.json"

    def online_limit_for(self, country: str = "", center: str = "") -> int:
        """返回指定国家/中心的执行组在线账户上限；未命中时返回全局上限。"""
        for group in self.execution_groups:
            if group.matches(country, center):
                return max(1, group.online_account_limit)
        return max(1, self.online_account_limit)

    def group_active_for(self, country: str = "", center: str = "") -> bool:
        """只检查命中的最具体执行组的活跃时段；未配置时段视为全天。"""
        for group in self.execution_groups:
            if group.matches(country, center):
                return group.active_now()
        return True

    def enabled_countries(self) -> tuple[str, ...]:
        """返回显式配置的国家调度列表；为空表示未启用国家维度调度。"""
        return tuple(item.country for item in self.country_schedules)

    def country_schedule(self, country: str) -> CountrySchedule | None:
        target = str(country or "").strip()
        for item in self.country_schedules:
            if item.country == target:
                return item
        return None

    def online_limit_for_country(self, country: str, center: str = "") -> int:
        """国家维度的同时在线账户数；未单独配置时回退到执行组/全局上限。"""
        schedule = self.country_schedule(country)
        if schedule is not None:
            return max(1, schedule.online_account_limit)
        return self.online_limit_for(country, center)

    def poll_cycle_for_country(self, country: str) -> float:
        """国家维度的轮询周期（秒）；0 表示按国家基准自动计算。"""
        schedule = self.country_schedule(country)
        if schedule is not None and schedule.poll_cycle_seconds > 0:
            return float(schedule.poll_cycle_seconds)
        return float(self.poll_cycle_seconds)

    def country_active_for(self, country: str = "", center: str = "") -> bool:
        """检查国家调度自身的活跃时段；未配置国家时回退到执行组判断。"""
        schedule = self.country_schedule(country)
        if schedule is not None:
            return schedule.active_now()
        return self.group_active_for(country, center)

    def cities_for_country(self, country: str) -> tuple[str, ...]:
        """返回指定国家允许执行的城市；该国单独配了 cities 时覆盖全局 in_city。"""
        schedule = self.country_schedule(country)
        if schedule is not None and schedule.cities:
            return schedule.cities
        return self.in_city

    def effective_global_online_limit(self) -> int:
        """全局并发兜底上限：显式值优先，否则取各国上限之和，最后回退旧全局值。"""
        if self.global_online_account_limit > 0:
            return max(1, self.global_online_account_limit)
        if self.country_schedules:
            return max(1, sum(max(1, item.online_account_limit) for item in self.country_schedules))
        return max(1, self.online_account_limit)


DEFAULT_FINGERPRINT: dict[str, Any] = {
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


def _parse_groups(raw: Any) -> tuple[ExecutionGroup, ...]:
    if isinstance(raw, str):
        raw = os.getenv("MAIN_EXECUTION_GROUPS_JSON", raw)
        try:
            raw = json.loads(raw)
        except (ValueError, TypeError):
            return ()
    if not isinstance(raw, list):
        return ()
    groups: list[ExecutionGroup] = []

    def as_tuple(value: Any) -> tuple[str, ...]:
        if isinstance(value, str):
            return (value,)
        if isinstance(value, list):
            return tuple(str(item) for item in value if str(item).strip())
        return ()

    def visit(item: dict[str, Any]) -> None:
        if not isinstance(item, dict):
            return
        children = item.get("children") or []
        if children:
            for child in children:
                visit(child)
            return
        groups.append(ExecutionGroup(
            name=str(item.get("name") or "未命名分组"),
            country_aliases=as_tuple(item.get("country_aliases") or item.get("country")),
            center_aliases=as_tuple(item.get("center_aliases") or item.get("center")),
            online_account_limit=max(1, int(item.get("online_account_limit") or 1)),
            active_time_ranges=as_tuple(item.get("active_time_ranges")),
        ))

    for entry in raw:
        visit(entry)
    return tuple(groups)


def _parse_country_schedules(raw: Any) -> tuple[CountrySchedule, ...]:
    if isinstance(raw, dict):
        raw = [
            {"country": name, **(cfg if isinstance(cfg, dict) else {})}
            for name, cfg in raw.items()
        ]
    if not isinstance(raw, list):
        return ()
    schedules: list[CountrySchedule] = []
    seen: set[str] = set()
    for item in raw:
        if not isinstance(item, dict):
            continue
        country = str(item.get("country") or "").strip()
        if not country or country in seen:
            continue
        seen.add(country)
        try:
            limit = max(1, int(item.get("online_account_limit") or 1))
        except (TypeError, ValueError):
            limit = 1
        try:
            cycle = max(0.0, float(item.get("poll_cycle_seconds") or 0))
        except (TypeError, ValueError):
            cycle = 0.0
        ranges = item.get("active_time_ranges") or ()
        if isinstance(ranges, str):
            ranges = (ranges,)
        elif not isinstance(ranges, (list, tuple)):
            ranges = ()
        cities = item.get("cities") or ()
        if isinstance(cities, str):
            cities = tuple(x.strip() for x in cities.replace(";", ",").split(",") if x.strip())
        elif isinstance(cities, (list, tuple)):
            cities = tuple(str(x).strip() for x in cities if str(x).strip())
        else:
            cities = ()
        try:
            stagger = float(item.get("start_stagger_seconds", -1))
        except (TypeError, ValueError):
            stagger = -1.0
        schedules.append(CountrySchedule(
            country=country,
            online_account_limit=limit,
            poll_cycle_seconds=cycle,
            active_time_ranges=tuple(str(x) for x in ranges),
            cities=cities,
            start_stagger_seconds=stagger,
        ))
    return tuple(schedules)


DEFAULT_IN_CITY: tuple[str, ...] = (
    "上海", "北京", "南京", "广州", "成都", "昆明", "杭州", "武汉",
    "沈阳", "济南", "深圳", "福州", "西安", "重庆", "长沙",
)


def _parse_in_city(raw: Any) -> tuple[str, ...]:
    if isinstance(raw, str):
        raw = [x.strip() for x in raw.replace(";", ",").split(",") if x.strip()]
    if not isinstance(raw, (list, tuple)):
        return DEFAULT_IN_CITY
    cities = tuple(str(x).strip() for x in raw if str(x).strip())
    return cities if cities else DEFAULT_IN_CITY


def _parse_excluded(raw: str) -> tuple[str, ...]:
    return tuple(
        item.strip().casefold()
        for item in raw.replace(";", ",").split(",")
        if item.strip()
    )


def _build_config() -> MainConfig:
    file_cfg = _read_config_file()
    online_limit = _env_int(
        "MAIN_ONLINE_ACCOUNT_LIMIT",
        int(file_cfg.get("online_account_limit", 2)),
    )
    groups_raw = os.getenv("MAIN_EXECUTION_GROUPS_JSON")
    if groups_raw is None:
        groups_raw = file_cfg.get("execution_groups", [])
    groups = _parse_groups(groups_raw)
    country_schedules_raw = os.getenv("MAIN_COUNTRY_SCHEDULES_JSON")
    if not country_schedules_raw:
        country_schedules_raw = file_cfg.get("country_schedules", [])
    country_schedules = _parse_country_schedules(country_schedules_raw)
    in_city_raw = os.getenv("MAIN_IN_CITY_JSON")
    if in_city_raw is None:
        in_city_raw = file_cfg.get("in_city", DEFAULT_IN_CITY)
    try:
        in_city = _parse_in_city(json.loads(in_city_raw) if isinstance(in_city_raw, str) and in_city_raw.strip().startswith("[") else in_city_raw)
    except (TypeError, ValueError):
        in_city = _parse_in_city(in_city_raw)
    try:
        default_global_limit = int(file_cfg.get("global_online_account_limit", 0) or 0)
    except (TypeError, ValueError):
        default_global_limit = 0
    global_limit = _env_int("MAIN_GLOBAL_ONLINE_ACCOUNT_LIMIT", default_global_limit, 0)
    fingerprint = dict(DEFAULT_FINGERPRINT)
    fingerprint.update(file_cfg.get("browser_fingerprint") or {})
    base_config = _env(
        "CLASH_BASE_CONFIG",
        str(file_cfg.get("clash_base_config") or (
            Path(os.getenv("APPDATA", "")) / "io.github.clash-verge-rev.clash-verge-rev" / "clash-verge.yaml"
        )),
    )
    profiles_index = _env(
        "CLASH_PROFILES_INDEX",
        str(file_cfg.get("clash_profiles_index") or (
            Path(os.getenv("APPDATA", "")) / "io.github.clash-verge-rev.clash-verge-rev" / "profiles.yaml"
        )),
    )
    task_dir = _env(
        "MAIN_TASK_ENVIRONMENT_DIR",
        str(file_cfg.get("task_environment_dir") or (MAIN_DIR / "task-environments")),
    )
    cache_root = _env(
        "TGEBROWSER_CACHE_ROOT",
        str(file_cfg.get("tgebrowser_cache_root") or (
            Path(os.getenv("APPDATA", "")) / "TgeBrowser" / "browser-cache"
        )),
    )
    return MainConfig(
        online_account_limit=online_limit,
        execution_groups=groups,
        country_schedules=country_schedules,
        global_online_account_limit=global_limit,
        account_session_ttl_seconds=_env_float(
            "MAIN_ACCOUNT_TTL", float(file_cfg.get("account_session_ttl_seconds", 20 * 60)), 1
        ),
        account_cooldown_seconds=_env_float(
            "MAIN_ACCOUNT_COOLDOWN", float(file_cfg.get("account_cooldown_seconds", 10 * 60)), 1
        ),
        clash_controller=_env("CLASH_CONTROLLER", str(file_cfg.get("clash_controller") or "http://127.0.0.1:9097")),
        clash_secret=_env("CLASH_SECRET", str(file_cfg.get("clash_secret") or "")),
        clash_proxy_group=_env("CLASH_PROXY_GROUP", str(file_cfg.get("clash_proxy_group") or "良心云")),
        clash_mixed_proxy=_env("CLASH_MIXED_PROXY", str(file_cfg.get("clash_mixed_proxy") or "http://127.0.0.1:7897")),
        clash_mihomo_executable=_env(
            "CLASH_MIHOMO_EXECUTABLE",
            str(file_cfg.get("clash_mihomo_executable") or r"D:\soft\Clash Verge\verge-mihomo.exe"),
        ),
        clash_base_config=base_config,
        clash_auto_discover_subscriptions=_env_bool(
            "CLASH_AUTO_DISCOVER_SUBSCRIPTIONS",
            bool(file_cfg.get("clash_auto_discover_subscriptions", True)),
        ),
        clash_excluded_subscriptions=_parse_excluded(
            _env("CLASH_EXCLUDE_SUBSCRIPTIONS", str(file_cfg.get("clash_exclude_subscriptions", "")))
        ),
        clash_profiles_index=Path(profiles_index).expanduser(),
        clash_subscriptions_refresh_seconds=_env_float(
            "MAIN_CLASH_SUBSCRIPTIONS_REFRESH",
            float(file_cfg.get("clash_subscriptions_refresh_seconds", 60)),
            1,
        ),
        tgebrowser_api_url=_env("TGEBROWSER_API_URL", str(file_cfg.get("tgebrowser_api_url") or "http://127.0.0.1:50326")),
        tgebrowser_token=_env("TGEBROWSER_TOKEN", str(file_cfg.get("tgebrowser_token") or "")),
        tgebrowser_auto_start=_env_bool(
            "TGEBROWSER_AUTO_START", bool(file_cfg.get("tgebrowser_auto_start", True))
        ),
        tgebrowser_launch_path=_env(
            "TGEBROWSER_LAUNCH_PATH",
            str(file_cfg.get("tgebrowser_launch_path") or r"C:\ProgramData\Microsoft\Windows\Start Menu\Programs\TgeBrowser.lnk"),
        ),
        tgebrowser_cache_root=Path(cache_root).expanduser(),
        cdp_port_base=_env_int("MAIN_CDP_PORT_BASE", int(file_cfg.get("cdp_port_base", 9340))),
        browser_start_url=_env(
            "MAIN_BROWSER_START_URL",
            str(file_cfg.get("browser_start_url") or "https://visa.vfsglobal.com/"),
        ),
        browser_fingerprint=fingerprint,
        business_impersonate=_env(
            "MAIN_BUSINESS_IMPERSONATE",
            str(file_cfg.get("business_impersonate") or "chrome146"),
        ),
        prewarm_pool_size=_env_int("MAIN_PREWARM_POOL_SIZE", int(file_cfg.get("prewarm_pool_size", 0)), 0),
        prewarm_max_age_seconds=_env_float(
            "MAIN_PREWARM_MAX_AGE", float(file_cfg.get("prewarm_max_age_seconds", 6 * 60)), 1
        ),
        prewarm_health_check_seconds=_env_float(
            "MAIN_PREWARM_HEALTH_CHECK", float(file_cfg.get("prewarm_health_check_seconds", 30)), 1
        ),
        network_rotation_attempts=_env_int(
            "MAIN_NETWORK_ROTATION_ATTEMPTS", int(file_cfg.get("network_rotation_attempts", 5)), 1
        ),
        banned_rotation_attempts=_env_int(
            "MAIN_BANNED_ROTATION_ATTEMPTS", int(file_cfg.get("banned_rotation_attempts", 2)), 0
        ),
        poll_interval_seconds=_env_float(
            "MAIN_POLL_INTERVAL", float(file_cfg.get("poll_interval_seconds", 10)), 1
        ),
        # 一轮查询的总间隔（秒）；>0 时直接采用，0 表示按国家基准自动计算（约 80 / 130 秒）。
        # 总间隔会被平均分成 N 个时间槽，N 个账户任务依次错峰启动，不会同时执行。
        poll_cycle_seconds=_env_float(
            "MAIN_POLL_CYCLE", float(file_cfg.get("poll_cycle_seconds", 0)), 0
        ),
        task_environment_dir=Path(task_dir).expanduser(),
        in_city=in_city,
        earliest_date_webhook=_env(
            "EARLIEST_DATE_WEBHOOK", str(file_cfg.get("earliest_date_webhook") or "")
        ),
        earliest_date_notify_on_first=_env_bool(
            "EARLIEST_DATE_NOTIFY_ON_FIRST",
            bool(file_cfg.get("earliest_date_notify_on_first", False)),
        ),
    )


_CONFIG_LOCK = threading.RLock()
_CONFIG: MainConfig = _build_config()


def get_config() -> MainConfig:
    return _CONFIG


def reload_config() -> MainConfig:
    """热加载配置；返回最新配置快照。"""
    global _CONFIG
    with _CONFIG_LOCK:
        _CONFIG = _build_config()
        return _CONFIG
