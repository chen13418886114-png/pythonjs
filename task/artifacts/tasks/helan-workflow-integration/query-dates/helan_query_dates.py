"""荷兰 TLScontact「交流程」独立分支：拉取任务组 → 登录查询日期 → 匹配 → 预约。

与法国 tlscontact_fr_client 的执行组流程对齐：
  fetch_complete_task_batch / execution_group_for_task / task_match_key(中心+类型)
  / on_slots 触发同组联动任务 / get_account_runtime 登录态复用 / 账户查询配额。
流程：
  1. 登录（已有登录态直接复用，不再发 OTP）→ 预约页 GET 查询 appointmentWeeks 日期；
  2. 查到的 slots 与「同一中心 + 同一类型」的任务做日期/时间匹配；
  3. 本任务窗口内命中即纯协议预约，匹配上的同组任务也立即登录并预约；
  4. 预约成功回写业务状态，输出按任务区汇总的报告。

所有业务请求由 curl_cffi 协议发出；浏览器只在 reCAPTCHA token 过期时辅助取参。
不改动 run/ 下的主程序与离线验收交付物。
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import os
import sys
import threading
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import quote
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

BRANCH_DIR = Path(__file__).resolve().parent
RUN_DIR = BRANCH_DIR.parent / "run"
sys.path.insert(0, str(RUN_DIR))


def load_branch_dotenv() -> None:
    """集中配置入口：读取同目录 .env（KEY=VALUE，# 为注释）。

    优先级：命令行/系统环境变量 > 本分支 .env > run/.env（主程序继承配置）。
    用 setdefault 保证已经显式设置的环境变量不被文件覆盖。
    """
    path = BRANCH_DIR / ".env"
    if not path.is_file():
        return
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        os.environ.setdefault(key.strip(), value.strip())


load_branch_dotenv()


def load_main():
    spec = importlib.util.spec_from_file_location(
        "helan_main", RUN_DIR / "helanFromInline.modified.py"
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules["helan_main"] = module
    spec.loader.exec_module(module)
    return module


MAIN = load_main()

COUNTRY = os.getenv("HELAN_QUERY_COUNTRY", "荷兰")
QUERY_STATUSES = [
    item.strip() for item in os.getenv("HELAN_QUERY_STATUSES", "6").split(",") if item.strip()
]
TASK_API = MAIN.SERVER_BASE + "/auto/auto/get1"
# 只有预约成功才更新业务服务器状态；查询摘要回写默认关闭，避免无效 edit 请求消耗服务器性能
WRITE_BACK = os.getenv("HELAN_QUERY_WRITE_BACK", "1").strip().lower() in ("1", "true", "yes", "on")
WRITE_BACK_QUERY = os.getenv("HELAN_QUERY_WRITE_BACK_QUERY", "0").strip().lower() in ("1", "true", "yes", "on")
WRITE_FIELDS = [
    item.strip() for item in os.getenv("HELAN_QUERY_WRITE_FIELDS", "visaTextStatus").split(",")
    if item.strip()
]
ONLY_GROUP = os.getenv("HELAN_QUERY_ONLY_GROUP", "").strip()
# 任务区颗粒度：center（按中心，默认）/ group（按执行组配置）/ type（按预约类型）/ issuer
QUERY_TASK_AREA = os.getenv("HELAN_QUERY_TASK_AREA", "center").strip()
QUERY_INTERVAL_SECONDS = float(os.getenv("HELAN_QUERY_INTERVAL", "360"))
# 与法国 TLS_MAX_DAILY_QUERIES / TLS_MAX_LIFECYCLE_QUERIES 对齐：
# 每账户每天 120 次；每次登录（20 分钟会话窗口）120 次。实际以 .env / 环境变量为准。
MAX_DAILY_QUERIES_PER_ACCOUNT = int(os.getenv("HELAN_QUERY_MAX_DAILY", "120"))
MAX_QUERIES_PER_LOGIN = int(os.getenv(
    "HELAN_QUERY_MAX_PER_LOGIN", os.getenv("HELAN_QUERY_MAX_PER_ACCOUNT", "120")
))
SESSION_FILE = Path(os.getenv("HELAN_QUERY_SESSION_FILE", str(BRANCH_DIR / ".query-session.json")))
STATE_FILE = BRANCH_DIR / ".query-state.json"
REPORT_DIR = BRANCH_DIR / "reports"
BEIJING = timezone(timedelta(hours=8))

# 预约开关与登录态复用（与法国 get_account_runtime 的 20 分钟 LOGIN_TTL_SECONDS 一致）
BOOKING_ENABLED = os.getenv("HELAN_QUERY_BOOKING", "1").strip().lower() in ("1", "true", "yes", "on")
DRY_RUN = os.getenv("HELAN_QUERY_DRY_RUN", "0").strip().lower() in ("1", "true", "yes", "on")
LOGIN_TTL_SECONDS = float(os.getenv("HELAN_QUERY_LOGIN_TTL", "1200"))
# 每轮只让 1 个账户做真实 OTP 登录；会话失效立即结束当前任务，不重登、不等 TTL
LOGINS_PER_CYCLE = int(os.getenv("HELAN_QUERY_LOGINS_PER_CYCLE", "1"))
LOGIN_TIMEOUT_SECONDS = float(os.getenv("HELAN_QUERY_LOGIN_TIMEOUT", "60"))
_LOGIN_BUDGET = {"used": 0}
BOOK_STATUS = os.getenv("HELAN_QUERY_BOOK_STATUS", "3").strip()

# 企业微信机器人：每次查到日期，把「最早日期 + 对应中心」推送到群
WECHAT_WEBHOOK = os.getenv(
    "HELAN_QUERY_WECHAT_WEBHOOK",
    "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=77d546b8-a7c7-4e97-9ce7-6d63983658c7",
).strip()
WECHAT_NOTIFY = os.getenv("HELAN_QUERY_WECHAT_NOTIFY", "1").strip().lower() in ("1", "true", "yes", "on")
WECHAT_NOTIFY_EMPTY = os.getenv("HELAN_QUERY_WECHAT_NOTIFY_EMPTY", "0").strip().lower() in ("1", "true", "yes", "on")
WECHAT_TIMEOUT = float(os.getenv("HELAN_QUERY_WECHAT_TIMEOUT", "8"))

# 真实命中专用群：只有窗口内命中可约日期（会去预约/联动）才推，区别于「查到最早日期」
HIT_WEBHOOK = os.getenv(
    "HELAN_QUERY_HIT_WEBHOOK",
    "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=5247a09d-0215-471c-a634-235159689e2f",
).strip()
HIT_NOTIFY = os.getenv("HELAN_QUERY_HIT_NOTIFY", "1").strip().lower() in ("1", "true", "yes", "on")

# 常驻循环：只在执行组配置的活跃时段内跑 cycle；0 表示无限循环
LOOP_INTERVAL_SECONDS = float(os.getenv("HELAN_QUERY_LOOP_INTERVAL", "60"))
LOOP_IDLE_SECONDS = float(os.getenv("HELAN_QUERY_LOOP_IDLE_INTERVAL", "30"))
LOOP_MAX_CYCLES = int(os.getenv("HELAN_QUERY_LOOP_MAX_CYCLES", "0"))
# 分散调度：账户级查询间隔 / 在线账户数 = 全局节拍，每个节拍只让轮到的账户查询
DISPATCH_ENABLED = os.getenv("HELAN_QUERY_DISPATCH", "1").strip().lower() in ("1", "true", "yes", "on")
# 有效登录账户槽位：按「中心 + 类型」限制同时有效的账户数，会话过期才轮到下一个
ONLINE_LIMIT_DEFAULT = int(os.getenv("HELAN_QUERY_ONLINE_LIMIT_DEFAULT", "2"))


def parse_online_limits(text: str) -> dict[tuple[str, str], int]:
    """解析 "深圳_shenzhen|旅游:2,广州_guangzhou:1"；省略类型表示该中心所有类型。"""
    limits: dict[tuple[str, str], int] = {}
    for item in (text or "").split(","):
        if ":" not in item:
            continue
        key, value = item.rsplit(":", 1)
        parts = key.strip().split("|")
        center = (parts[0] or "").strip().casefold()
        kind = (parts[1] if len(parts) > 1 else "").strip().casefold()
        if not center:
            continue
        try:
            limits[(center, kind)] = max(1, int(value.strip()))
        except ValueError:
            continue
    return limits


ONLINE_LIMITS = parse_online_limits(os.getenv("HELAN_QUERY_ONLINE_LIMITS", ""))


def _positive_int(name: str, default: int) -> int:
    try:
        return max(1, int(os.getenv(name, str(default))))
    except ValueError:
        return default


# ---------------------------------------------------------------------------
# 命中联动限流 / 并发（对齐 usvisa MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE）
# ---------------------------------------------------------------------------
# 每轮 cycle 最多联动命中的任务数（不是候选数，是真正提交执行的任务数）
MATCH_MAX_TASKS = _positive_int("HELAN_QUERY_MATCH_MAX_TASKS", 2)
# 命中任务并发执行上限；目前按 2 个任务并发
MATCH_CONCURRENCY = _positive_int("HELAN_QUERY_MATCH_CONCURRENCY", 2)
# 联动触发源：all_dates = 用本次查询到的接口全部可约日期去匹配其他任务（命中优先）；
# own_window = 旧行为，只有源任务自己窗口内命中时才联动
MATCH_TRIGGER = os.getenv("HELAN_QUERY_MATCH_TRIGGER", "all_dates").strip().lower()
# 命中任务是否绕过分散调度/在线槽位/单轮登录额度：命中即执行，仅受上面的数量+并发限制约束
MATCH_BYPASS_SCHEDULE = os.getenv(
    "HELAN_QUERY_MATCH_BYPASS_SCHEDULE", "1"
).strip().lower() in ("1", "true", "yes", "on")
MATCH_BUDGET: dict[str, int] = {"used": 0}
MATCH_RESERVATION_TTL = float(os.getenv("HELAN_QUERY_MATCH_RESERVATION_TTL", "600"))
DEDUPE_RETENTION_DAYS = _positive_int("HELAN_QUERY_DEDUPE_RETENTION_DAYS", 7)
DEDUPE_FILE = Path(os.getenv(
    "HELAN_QUERY_DEDUPE_FILE", str(BRANCH_DIR / ".query-dedupe.json")
))
PROCESS_LOCK_ENABLED = os.getenv("HELAN_PROCESS_LOCK", "1").strip().lower() in ("1", "true", "yes", "on")
# 主脚本与 query-dates 共用同一把租约锁，避免两个进程同时预约同一批记录
PROCESS_LOCK_FILE = Path(os.getenv(
    "HELAN_PROCESS_LOCK_FILE", str(BRANCH_DIR.parent / ".helan-process.lock")
))
PROCESS_LOCK_TTL = float(os.getenv("HELAN_PROCESS_LOCK_TTL", "900"))
# 失败分级冷却（秒）：网络抖动短冷却，业务冲突/限流长冷却，不再一律 600s
COOLDOWN_SECONDS: dict[str, float] = {
    "network": float(os.getenv("HELAN_QUERY_COOLDOWN_NETWORK", "60")),
    "rate_limit": float(os.getenv("HELAN_QUERY_COOLDOWN_RATE_LIMIT", "300")),
    "login": float(os.getenv("HELAN_QUERY_COOLDOWN_LOGIN", "120")),
    "business": float(os.getenv("HELAN_QUERY_COOLDOWN_BUSINESS", "600")),
    "unknown": float(os.getenv("HELAN_QUERY_COOLDOWN_UNKNOWN", "300")),
}
SIDE_EFFECT_WORKERS = _positive_int("HELAN_QUERY_SIDE_EFFECT_WORKERS", 1)

_STATE_LOCK = threading.RLock()       # state / 日期基准
_RUNTIME_LOCK = threading.RLock()     # 登录态缓存、会话文件、登录额度、槽位
_DEDUPE_LOCK = threading.RLock()      # 去重、预留、冷却落盘
_SIDE_EFFECT_LOCK = threading.Lock()
_SIDE_EFFECT_FUTURES: list[tuple[str, Any]] = []
_SIDE_EFFECT_EXECUTOR = ThreadPoolExecutor(
    max_workers=SIDE_EFFECT_WORKERS, thread_name_prefix="helan-side-effect"
)
_PROCESS_LOCK_OWNED = {"owner": ""}


# ---------------------------------------------------------------------------
# 后台副作用：通知与状态回写串行交给单 worker，预约提交路径不被拖住
# ---------------------------------------------------------------------------
def submit_side_effect(
    fn: Any, *, tag: str = "", sink: dict[str, Any] | None = None,
    key: str = "", wait: bool = False,
) -> Any:
    """提交到单后台 worker；wait=True 时同步取结果（用于报告字段）。

    sink/key 用于把实际执行结果回填到报告 dict（cycle 末尾 drain 后可见）。
    """
    def runner():
        try:
            value = fn()
        except Exception as exc:
            log("SIDE_EFFECT", f"{tag} 异常 {type(exc).__name__}: {str(exc)[:160]}")
            value = f"failed: {type(exc).__name__}: {str(exc)[:200]}"
        if sink is not None and key:
            sink[key] = value
        return value

    future = _SIDE_EFFECT_EXECUTOR.submit(runner)
    if wait:
        return future.result()
    with _SIDE_EFFECT_LOCK:
        _SIDE_EFFECT_FUTURES.append((tag, future))
    return future


def drain_side_effects() -> int:
    """等待所有后台副作用完成（写报告/自测前调用），异常只记日志。"""
    with _SIDE_EFFECT_LOCK:
        pending, _SIDE_EFFECT_FUTURES[:] = list(_SIDE_EFFECT_FUTURES), []
    for tag, future in pending:
        try:
            future.result()
        except Exception as exc:
            log("SIDE_EFFECT", f"{tag} 等待异常 {type(exc).__name__}: {str(exc)[:160]}")
    return len(pending)


# ---------------------------------------------------------------------------
# 落盘去重 / 预留 / 分级冷却（重启不清零，双进程可见）
# ---------------------------------------------------------------------------
def read_dedupe() -> dict[str, Any]:
    if DEDUPE_FILE.is_file():
        try:
            data = json.loads(DEDUPE_FILE.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                return data
        except (OSError, ValueError):
            pass
    return {"booked": {}, "reservations": {}, "cooldowns": {}}


def save_dedupe(data: dict[str, Any]) -> None:
    tmp = DEDUPE_FILE.with_suffix(DEDUPE_FILE.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(DEDUPE_FILE)


def _prune_dedupe(data: dict[str, Any], now: float) -> None:
    cutoff = datetime.now(BEIJING) - timedelta(days=DEDUPE_RETENTION_DAYS)
    for task_id, stamp in list((data.get("booked") or {}).items()):
        try:
            if datetime.fromisoformat(str(stamp)) < cutoff:
                del data["booked"][task_id]
        except (ValueError, TypeError):
            del data["booked"][task_id]
    for task_id, entry in list((data.get("reservations") or {}).items()):
        if now - float((entry or {}).get("at") or 0) > MATCH_RESERVATION_TTL:
            del data["reservations"][task_id]
    for email, entry in list((data.get("cooldowns") or {}).items()):
        if float((entry or {}).get("until") or 0) <= now:
            del data["cooldowns"][email]


def task_booked(task_id: str) -> bool:
    """服务端状态可能延迟，本地已成功的任务一律不再预约。"""
    with _DEDUPE_LOCK:
        return str(task_id) in (read_dedupe().get("booked") or {})


def reserve_booking_attempt(task_id: str) -> bool:
    """原子预留一次预约尝试：并发线程/双进程都不会重复提交同一任务。"""
    with _DEDUPE_LOCK:
        data = read_dedupe()
        now = time.time()
        _prune_dedupe(data, now)
        key = str(task_id)
        if key in data["booked"] or key in data["reservations"]:
            return False
        data["reservations"][key] = {"at": now, "owner": "query-dates", "pid": os.getpid()}
        save_dedupe(data)
        return True


def mark_booking_success(task_id: str) -> None:
    """预约提交确认后立即本地留痕（不等服务端状态更新），防重复预约。"""
    with _DEDUPE_LOCK:
        data = read_dedupe()
        key = str(task_id)
        data.setdefault("booked", {})[key] = datetime.now(BEIJING).isoformat()
        data.setdefault("reservations", {}).pop(key, None)
        save_dedupe(data)


def release_booking_attempt(task_id: str) -> None:
    with _DEDUPE_LOCK:
        data = read_dedupe()
        data.setdefault("reservations", {}).pop(str(task_id), None)
        save_dedupe(data)


def account_cooldown_remaining(email: str) -> float:
    with _DEDUPE_LOCK:
        data = read_dedupe()
        now = time.time()
        _prune_dedupe(data, now)  # 只在内存里剔除过期项，避免每次查询都写盘
        entry = (data.get("cooldowns") or {}).get(str(email or "")) or {}
        return max(0.0, float(entry.get("until") or 0) - now)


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


def set_failure_cooldown(email: str, value: Any) -> tuple[str, float]:
    """按失败类型落盘冷却，返回 (分类, 秒数)。"""
    category = classify_failure(value)
    seconds = COOLDOWN_SECONDS[category]
    with _DEDUPE_LOCK:
        data = read_dedupe()
        now = time.time()
        _prune_dedupe(data, now)
        data.setdefault("cooldowns", {})[str(email or "")] = {
            "until": now + seconds, "category": category,
            "detail": str(value)[:200], "at": now,
        }
        save_dedupe(data)
    return category, seconds


# ---------------------------------------------------------------------------
# 双进程互斥：主脚本与 query-dates 共用租约文件，防止重复拉同一批任务去预约
# ---------------------------------------------------------------------------
def acquire_process_lock(owner: str = "query-dates") -> bool:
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
                log("LOCK", f"{owner} 未取得租约，{holder} 正在运行，本轮跳过")
                return False
            PROCESS_LOCK_FILE.unlink(missing_ok=True)
    return False


def touch_process_lock() -> None:
    """常驻循环每轮续租，避免长跑进程被误判为僵死锁。"""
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


def parse_active_ranges(values: Any) -> list[tuple[int, int]]:
    """把 "07:00-23:00" 这类配置解析成 (起始分钟, 结束分钟)；空配置视为全天。"""
    items = ([item.strip() for item in values.split(",")] if isinstance(values, str)
            else [str(item).strip() for item in values])
    parsed: list[tuple[int, int]] = []
    for value in items:
        if not value:
            continue
        try:
            start_text, end_text = value.split("-", 1)
            sh, sm = (int(part) for part in start_text.split(":"))
            eh, em = (int(part) for part in end_text.split(":"))
        except (ValueError, TypeError):
            continue
        parsed.append((sh * 60 + sm, eh * 60 + em))
    return parsed or [(0, 24 * 60)]


_RANGE_OVERRIDE = os.getenv("HELAN_QUERY_ACTIVE_RANGES", "").strip()
LOOP_ACTIVE_RANGES = parse_active_ranges(_RANGE_OVERRIDE or [
    value for group in MAIN.CONFIG.execution_groups for value in group.active_time_ranges
])

# email -> {"protocol", "application_id", "created_at"}；进程内登录态缓存
_ACCOUNT_RUNTIMES: dict[str, dict[str, Any]] = {}


def log(step: str, message: str) -> None:
    print(f"[{datetime.now(BEIJING):%H:%M:%S}] {step}: {message}", file=sys.stderr, flush=True)


# 每账号独立 Mihomo 代理客户端池：同时在线 N 个账号 => N 个独立代理进程 + N 个不同出口节点
ACCOUNT_PROXY_ENABLED = os.getenv("HELAN_QUERY_ACCOUNT_PROXY", "1").strip().lower() in (
    "1", "true", "yes", "on"
)
import account_proxy  # noqa: E402
ACCOUNT_PROXY_POOL = account_proxy.AccountProxyPool(MAIN, log, enabled=ACCOUNT_PROXY_ENABLED)
# 登录因代理/网络失败时：拉黑当前节点并换一个节点重试一次
PROXY_RETRY_ON_LOGIN_FAIL = os.getenv("HELAN_QUERY_PROXY_RETRY", "1").strip().lower() in (
    "1", "true", "yes", "on"
)


def _proxy_related_login_failure(text: Any) -> bool:
    """只针对代理/网络类登录失败换节点；调度、额度、配置类错误不重试。"""
    lower = str(text or "").lower()
    if any(word in lower for word in (
        "slot_full", "登录额度已用尽", "缺少 send/verify", "application_id", "账户槽位已满",
    )):
        return False
    return any(word in lower for word in (
        "curl:", "timed out", "timeout", "connection", "network", "proxy", "ssl", "dns",
        "getaddrinfo", "failed to perform", "otp was not received", "otp_login_failed",
        "连接", "超时",
    ))


def _rotate_account_proxy(email: str, reason: str) -> bool:
    """拉黑当前坏节点、销毁代理，并清掉内存会话缓存以便重建协议会话。"""
    email = str(email or "").strip()
    with _RUNTIME_LOCK:
        _ACCOUNT_RUNTIMES.pop(email.casefold(), None)
        return ACCOUNT_PROXY_POOL.mark_bad_node(email, reason)


# ---------------------------------------------------------------------------
# 企业微信通知：每次查询把「最早日期 + 对应中心」推到群
# ---------------------------------------------------------------------------
def date_baseline_key(result: dict[str, Any]) -> str:
    """按「中心 + 类型」构造日期基准键，与 task_match_key 口径一致。"""
    raw = result.get("match_key")
    if isinstance(raw, (list, tuple)) and len(raw) >= 2:
        return "|".join(str(x).strip().casefold() for x in raw[:2])
    if isinstance(raw, str) and "|" in raw:
        parts = [x.strip().casefold() for x in raw.split("|", 1)]
        if len(parts) == 2:
            return "|".join(parts)
    center = str(result.get("center") or "").strip().casefold()
    kind = str(
        result.get("appointment_type") or result.get("type") or ""
    ).strip().casefold()
    return f"{center}|{kind}"


def check_date_baseline(
    result: dict[str, Any], state: dict[str, Any] | None
) -> dict[str, Any]:
    """按「中心 + 类型」持久化接口最早日期；只有与上次不同才替换并提醒。

    state 为 None 时保持旧行为（离线自测/直接调用不判重）。
    日期为空时不覆盖基准，避免一次空查询导致下次重复提醒。
    """
    dates = (
        result.get("api_available_dates") or result.get("available_dates") or []
    )
    current = str((dates[0] or {}).get("date") or "") if dates else ""
    if state is None:
        return {"changed": True, "date": current, "previous": "",
                "direction": "legacy", "reason": "", "match_key": date_baseline_key(result)}
    key = date_baseline_key(result)
    baselines = state.setdefault("date_baselines", {})
    entry = baselines.get(key) or {}
    previous = str(entry.get("date") or "")
    if not current:
        return {"changed": False, "date": "", "previous": previous,
                "direction": "none", "reason": "no_available_date", "match_key": key}
    if current == previous:
        return {"changed": False, "date": current, "previous": previous,
                "direction": "unchanged", "reason": "unchanged", "match_key": key}
    direction = "first" if not previous else ("earlier" if current < previous else "later")
    baselines[key] = {
        "date": current,
        "previous_date": previous,
        "direction": direction,
        "updated_at": datetime.now(BEIJING).isoformat(),
        "record_id": str(result.get("record_id") or ""),
        "email": str(result.get("email") or ""),
        "task_area": str(result.get("task_area") or ""),
    }
    return {"changed": True, "date": current, "previous": previous,
            "direction": direction, "reason": direction, "match_key": key}


def build_wechat_message(
    result: dict[str, Any], *, label: str = "查询",
    baseline: dict[str, Any] | None = None,
) -> str:
    """纯函数，拼消息文本；日期已由 summarize_dates() 按升序排好。

    「最早可约日期」取接口实际查到的全部可约日期（api_available_dates），
    不是窗口内过滤后的日期：查询能力本身要能体现出来，窗口只决定要不要预约。
    """
    api_dates = result.get("api_available_dates") or result.get("available_dates") or []
    window_dates = result.get("available_dates") or []
    earliest = api_dates[0] if api_dates else {}
    window = result.get("booking_window") or ["", "", "", ""]
    times = earliest.get("times") or []
    lines = [
        f"【交流程 · {label}】",
        f"中心：{result.get('task_area') or result.get('group') or '-'}",
        f"最早可约日期：{earliest.get('date') or '本轮未查询到可约日期'}",
        f"该日时段：{', '.join(times[:6]) or '-'}",
        f"窗口内可约：{len(window_dates)} 天 / {result.get('matched_slots', '-')} 个时段",
        f"接口可约：{len(api_dates)} 天 / {result.get('total_slots', '-')} 个时段",
        f"查询窗口：{window[0]} ~ {window[1]}（每日 {window[2]}-{window[3]}）",
        f"记录 {result.get('record_id', '-')} | 账户 {result.get('email', '-')}",
    ]
    if not window_dates and api_dates:
        lines.append(f"提示：接口最早日期 {earliest.get('date')} 不在本任务窗口内，本轮不预约")
    if baseline and baseline.get("previous"):
        change_text = "提前" if baseline.get("direction") == "earlier" else "后移"
        lines.append(
            f"日期变化：{baseline['previous']} → {baseline['date']}（{change_text}）"
        )
    if result.get("triggered_by"):
        lines.append(f"同组联动自 {result['triggered_by']}")
    lines.append(f"时间：{datetime.now(BEIJING):%Y-%m-%d %H:%M:%S}")
    return "\n".join(lines)


def wechat_send(
    content: str, *, webhook: str | None = None, tag: str = "最早日期 + 中心",
    enabled: bool | None = None,
) -> dict[str, Any]:
    """POST 企业微信机器人 text 消息；失败只记录，绝不阻断查询/预约链路。

    webhook 为空用查询群（WECHAT_WEBHOOK），命中通知显式传专用群（HIT_WEBHOOK）。
    enabled 省略时按查询群开关，命中通知显式传 HIT_NOTIFY，两个群开关互相独立。
    """
    target = webhook or WECHAT_WEBHOOK
    allowed = WECHAT_NOTIFY if enabled is None else enabled
    if not allowed or not target:
        return {"sent": False, "reason": "disabled"}
    payload = json.dumps({"msgtype": "text", "text": {"content": content[:1800]}},
                         ensure_ascii=False).encode("utf-8")
    request = urllib.request.Request(
        target, data=payload,
        headers={"Content-Type": "application/json; charset=utf-8"}, method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=WECHAT_TIMEOUT) as response:
            body = json.loads(response.read().decode("utf-8", "replace"))
        if body.get("errcode") == 0:
            log("WECHAT", f"已推送{tag}")
            return {"sent": True, "errcode": 0}
        log("WECHAT", f"推送失败 errcode={body.get('errcode')} errmsg={body.get('errmsg')}")
        return {"sent": False, "errcode": body.get("errcode"), "errmsg": body.get("errmsg")}
    except Exception as exc:
        log("WECHAT", f"推送异常 {type(exc).__name__}: {str(exc)[:160]}")
        return {"sent": False, "error": f"{type(exc).__name__}: {str(exc)[:160]}"}


def notify_query_result(
    result: dict[str, Any], *, label: str = "查询",
    state: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """按「中心 + 类型」记住接口最早日期，只有日期变化时才通知。

    日期提前或后移都会替换基准并推送；与上次完全一致则静默。
    未传 state 时保持旧行为（每次查到日期都通知），便于离线直接调用。
    接口本身也没下发可约日期时静默（WECHAT_NOTIFY_EMPTY=1 可强制发空消息）。
    """
    with _STATE_LOCK:
        baseline = check_date_baseline(result, state)
    if state is not None:
        result["date_baseline"] = baseline
        if not baseline["changed"]:
            return {
                "sent": False, "reason": baseline["reason"],
                "date": baseline["date"], "previous": baseline["previous"],
                "match_key": baseline["match_key"],
            }
    dates = result.get("api_available_dates") or result.get("available_dates") or []
    if not (dates or WECHAT_NOTIFY_EMPTY):
        return {"sent": False, "reason": "no_available_date"}
    # 通知由单后台 worker 串行发出；同步取结果以保证报告/自测字段准确
    sent = submit_side_effect(
        lambda: wechat_send(build_wechat_message(result, label=label, baseline=baseline)),
        tag=f"查询群通知 {label}", wait=True,
    )
    if state is not None and isinstance(sent, dict):
        sent.update({
            "date": baseline["date"], "previous": baseline["previous"],
            "direction": baseline["direction"], "match_key": baseline["match_key"],
        })
    return sent


def build_hit_message(result: dict[str, Any], *, label: str = "真实命中") -> str:
    """命中专用消息：窗口内真有可约日期时才拼，附带预约结果。"""
    dates = result.get("available_dates") or []
    hit = dates[0] if dates else {}
    window = result.get("booking_window") or ["", "", "", ""]
    booking = result.get("booking") or result.get("book_status") or {}
    if isinstance(booking, str):
        booking = {"book_status": booking}
    status = booking.get("book_status", "-")
    status_text = {
        "ok": "预约成功", "failed": "预约失败", "no_slot": "未选到时段",
        "dry_run": "演练（未实际预约）", "session_expired": "会话失效",
        "deferred": "顺延到下一节拍", "quota": "配额限制",
    }.get(status, status or "未开启预约")
    lines = [
        f"【交流程 · {label}】",
        f"中心：{result.get('task_area') or result.get('group') or '-'}",
        f"命中日期：{hit.get('date') or '-'}",
        f"该日时段：{', '.join((hit.get('times') or [])[:8]) or '-'}",
        f"窗口内可约：{len(dates)} 天 / {result.get('matched_slots', '-')} 个时段",
        f"预约结果：{status_text}",
    ]
    if booking.get("slot"):
        lines.append(f"预约时段：{booking['slot']}")
    lines.extend([
        f"查询窗口：{window[0]} ~ {window[1]}（每日 {window[2]}-{window[3]}）",
        f"记录 {result.get('record_id', '-')} | 账户 {result.get('email', '-')}",
    ])
    if result.get("triggered_by"):
        lines.append(f"同组联动自 {result['triggered_by']}")
    if booking.get("error"):
        lines.append(f"失败原因：{str(booking['error'])[:120]}")
    lines.append(f"时间：{datetime.now(BEIJING):%Y-%m-%d %H:%M:%S}")
    return "\n".join(lines)


def notify_hit_result(result: dict[str, Any], *, label: str = "真实命中") -> dict[str, Any]:
    """只在「真实命中日期」= 窗口内过滤后有可约日期时推到命中专用群。

    接口查到但窗口外的日期不算命中（那是查询群的消息），不占用命中群。
    """
    if not HIT_NOTIFY or not HIT_WEBHOOK:
        return {"sent": False, "reason": "disabled"}
    if not (result.get("available_dates") or []):
        return {"sent": False, "reason": "no_hit_date"}
    return submit_side_effect(
        lambda: wechat_send(
            build_hit_message(result, label=label), webhook=HIT_WEBHOOK,
            tag="真实命中日期 + 中心", enabled=HIT_NOTIFY,
        ),
        tag=f"命中群通知 {label}", wait=True,
    )


def booking_date_time_arrays(record: dict[str, Any]) -> tuple[list[str], list[str]]:
    """与法国 booking_date_time_arrays 一致：起止时间展开成日期数组与 15 分钟时间数组。"""
    start_text = str(record.get("bookDatetimeStart") or "").strip()
    end_text = str(record.get("bookDatetimeEnd") or "").strip()
    if not start_text or not end_text:
        return [], []
    try:
        start = datetime.strptime(start_text, "%Y-%m-%d %H:%M:%S")
        end = datetime.strptime(end_text, "%Y-%m-%d %H:%M:%S")
    except ValueError:
        return [], []
    dates: list[str] = []
    day = start.date()
    while day <= end.date():
        dates.append(day.isoformat())
        day += timedelta(days=1)
    slot_start = start.replace(second=0, microsecond=0)
    remainder = slot_start.minute % 15
    if start.second or remainder:
        slot_start += timedelta(minutes=(15 - remainder) % 15 or 15)
        slot_start = slot_start.replace(second=0, microsecond=0)
    base = datetime(2000, 1, 1)
    current = datetime.combine(base.date(), slot_start.time())
    slot_end = datetime.combine(base.date(), end.time())
    times: list[str] = []
    while current <= slot_end:
        times.append(current.strftime("%H:%M"))
        current += timedelta(minutes=15)
    return dates, times


def fetch_task_group(server: Any) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    """拉取成任务组：get1 批量接口一次取完整批次，按 ID 去重。"""
    records: list[dict[str, Any]] = []
    seen: set[str] = set()
    fetch_calls = 0
    for status in QUERY_STATUSES:
        response = server.session.post(
            TASK_API,
            data={"bookStatue": status, "country": COUNTRY},
            headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
            timeout=server.timeout,
        )
        fetch_calls += 1
        for record in server._unwrap_records(server._json_or_text(response)):
            key = str(record.get("id") or "")
            if key and key in seen:
                continue
            if key:
                seen.add(key)
            records.append(record)
    return records, {
        "source": f"POST /auto/auto/get1 bookStatue={','.join(QUERY_STATUSES)} country={COUNTRY}",
        "fetch_calls": fetch_calls,
        "record_count": len(records),
        "stop_reason": "batch_endpoint_complete",
    }


def normalize_task(record: dict[str, Any]) -> dict[str, Any]:
    """规范化记录，与法国 fetch_booking_tasks 的 task 结构对齐。"""
    record_id = str(record.get("id") or "")
    requested_dates, requested_times = booking_date_time_arrays(record)
    task = {
        "task_id": f"nl_query_{record_id}",
        "record_id": record_id,
        "record": record,
        "email": str(record.get("bookEmail") or "").strip(),
        "center": str(record.get("center") or ""),
        "appointment_type": str(record.get("type") or ""),
        "issuer": MAIN.task_issuer(record),
        "booking_window": list(MAIN.booking_window(record)),
        "requested_dates": requested_dates,
        "requested_times": requested_times,
    }
    worker_group = MAIN.worker_group_for_task(task)
    task["group"] = worker_group.name
    task["group_key"] = worker_group.key
    task["task_area"] = {
        "center": task["center"], "group": task["group"],
        "type": task["appointment_type"], "issuer": task["issuer"],
    }.get(QUERY_TASK_AREA) or task["group"]
    return task


def task_match_key(task: dict[str, Any]) -> tuple[str, str]:
    """法国同名语义：用于时段联动的「中心 + 业务类型」匹配键。"""
    return (
        str(task.get("center") or "").strip().casefold(),
        str(task.get("appointment_type") or "").strip().casefold(),
    )


def group_tasks(tasks: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """按任务区（执行组叶子）聚合，保留法国的任务组语义。"""
    grouped: dict[str, dict[str, Any]] = {}
    for task in tasks:
        key = f"area:{task['task_area']}"
        entry = grouped.setdefault(key, {
            "group": task["task_area"],
            "group_key": key,
            "task_area": task["task_area"],
            "execution_group": task["group"],
            "active": MAIN.group_active_now(MAIN.worker_group_for_task(task)),
            "task_count": 0,
            "tasks": [],
        })
        entry["task_count"] += 1
        entry["tasks"].append(task)
    if ONLY_GROUP:
        grouped = {
            k: v for k, v in grouped.items()
            if ONLY_GROUP in (k, v["group"], v["execution_group"], v["task_area"])
        }
    return list(grouped.values())


def read_state() -> dict[str, Any]:
    if STATE_FILE.is_file():
        try:
            return json.loads(STATE_FILE.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            pass
    return {"accounts": {}}


def save_state(state: dict[str, Any]) -> None:
    STATE_FILE.write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")


def login_window_start(email: str) -> float:
    """本次登录的起点：取磁盘会话 saved_at（真正登录时才刷新，复用不刷新）。"""
    entry = _read_sessions().get("accounts", {}).get(email) or {}
    try:
        return datetime.fromisoformat(str(entry.get("saved_at") or "")).timestamp()
    except (ValueError, TypeError, OSError):
        return 0.0


def in_login_window(entry: dict[str, Any], now: float) -> bool:
    """登录态 20 分钟窗口内，且状态文件记录的窗口与当前会话一致。"""
    started = login_window_start(entry.get("email") or "")
    return (started > 0 and now - started < LOGIN_TTL_SECONDS
            and abs(float(entry.get("lifecycle_started_at") or 0) - started) < 1)


# ---------------------------------------------------------------------------
# 有效登录账户槽位：按「中心 + 类型」限制，会话过期才轮到下一个账户登录
# ---------------------------------------------------------------------------
_SLOT_STATE: dict[str, Any] = {"groups": {}}


def session_online(email: str, sessions: dict[str, Any] | None = None,
                    now: float | None = None) -> bool:
    """该账户是否还有有效登录态（进程内缓存或磁盘会话在 TTL 内）。"""
    email = str(email or "").strip()
    if not email:
        return False
    current = time.time() if now is None else now
    cached = _ACCOUNT_RUNTIMES.get(email.casefold())
    if cached and current - float(cached["created_at"]) < LOGIN_TTL_SECONDS:
        return True
    data = sessions if sessions is not None else _read_sessions().get("accounts", {})
    entry = data.get(email)
    if not isinstance(entry, dict):
        match = next((k for k in data if k.casefold() == email.casefold()), None)
        entry = data.get(match) if match else None
    if not isinstance(entry, dict):
        return False
    try:
        started = datetime.fromisoformat(str(entry.get("saved_at") or "")).timestamp()
    except (ValueError, TypeError, OSError):
        return False
    return started > 0 and current - started < LOGIN_TTL_SECONDS


def refresh_account_slots(tasks: list[dict[str, Any]]) -> dict[str, Any]:
    """每轮重算各组的有效账户、等待队列与下一个可登录账户。"""
    by_key: dict[tuple[str, str], list[str]] = {}
    for task in tasks:
        by_key.setdefault(task_match_key(task), []).append(str(task.get("email") or "").strip())
    sessions = _read_sessions().get("accounts", {})
    now = time.time()
    groups: dict[str, dict[str, Any]] = {}
    for (center, kind), raw in by_key.items():
        accounts = sorted({item for item in raw if item}, key=str.casefold)
        limit = ONLINE_LIMITS.get(
            (center, kind), ONLINE_LIMITS.get((center, ""), ONLINE_LIMIT_DEFAULT)
        )
        active = [item for item in accounts if session_online(item, sessions, now)][:limit]
        waiting = [item for item in accounts if item not in active]
        next_up = None
        if limit > 0 and len(active) < limit and waiting:
            tick = int(now // max(1.0, QUERY_INTERVAL_SECONDS))
            next_up = waiting[tick % len(waiting)]
        groups[f"{center}|{kind}"] = {
            "center": center, "type": kind, "limit": limit,
            "accounts": accounts, "active": active, "waiting": waiting,
            "next_up": next_up, "full": limit > 0 and len(active) >= limit,
        }
    _SLOT_STATE["groups"] = groups
    return {
        "default": ONLINE_LIMIT_DEFAULT,
        "overrides": {f"{c}|{t}": n for (c, t), n in ONLINE_LIMITS.items()},
        "groups": groups,
    }


def slot_allows_login(task: dict[str, Any]) -> tuple[bool, str]:
    """需要新登录时检查槽位：只放行本节拍轮到的下一个账户，其余等会话过期。"""
    key = "|".join(task_match_key(task))
    group = _SLOT_STATE.get("groups", {}).get(key)
    if not group or group["limit"] <= 0:
        return True, ""
    email = str(task.get("email") or "").strip()
    if email.casefold() in {item.casefold() for item in group["active"]}:
        return True, ""
    if len(group["active"]) < group["limit"] and group["next_up"] and \
            email.casefold() == group["next_up"].casefold():
        return True, ""
    return False, (f"账户槽位已满（{key} 上限 {group['limit']}；"
                   f"有效 {', '.join(group['active']) or '-'}）；"
                   f"等待会话过期后轮到下一个账户")


def slot_mark_active(task: dict[str, Any], email: str) -> None:
    """登录成功立即占槽位，本轮联动任务也能看到。"""
    group = _SLOT_STATE.get("groups", {}).get("|".join(task_match_key(task)))
    if not group:
        return
    if email.casefold() not in {item.casefold() for item in group["active"]}:
        group["active"].append(email)
    group["waiting"] = [item for item in group["waiting"]
                        if item.casefold() != email.casefold()]
    group["next_up"] = (group["waiting"][0]
                        if len(group["active"]) < group["limit"] and group["waiting"] else None)
    group["full"] = group["limit"] > 0 and len(group["active"]) >= group["limit"]


# ---------------------------------------------------------------------------
# 分散调度：查询间隔 / 在线账户数 = 全局节拍，账户按稳定顺序轮转错峰
# ---------------------------------------------------------------------------
_DISPATCH_STATE: dict[str, Any] = {
    "enabled": DISPATCH_ENABLED, "accounts": [], "owner": None,
    "beat_seconds": LOOP_INTERVAL_SECONDS,
}


def dispatch_interval(count: int) -> float:
    """全局节拍（秒）：账户间隔 / 在线账户数；关闭分散调度时退回轮间隔。"""
    if not DISPATCH_ENABLED:
        return LOOP_INTERVAL_SECONDS
    return QUERY_INTERVAL_SECONDS / max(1, count)


def dispatch_accounts(tasks: list[dict[str, Any]]) -> list[str]:
    """参与轮转的账户 = 各组槽位内有效账户 + 有空位时轮到的下一个待登录账户。"""
    if not _SLOT_STATE.get("groups"):
        refresh_account_slots(tasks)
    candidates: list[str] = []
    for group in _SLOT_STATE["groups"].values():
        candidates.extend(group["active"])
        if group["next_up"]:
            candidates.append(group["next_up"])
    return sorted(set(candidates), key=str.casefold)


def dispatch_owner(accounts: list[str], now: float | None = None) -> str | None:
    """按全局时钟节拍轮转，返回本节拍允许查询的账户；None 表示不限制。"""
    if not DISPATCH_ENABLED or not accounts:
        return None
    beat = dispatch_interval(len(accounts))
    tick = int((time.time() if now is None else now) // beat)
    return accounts[tick % len(accounts)]


def refresh_dispatch(tasks: list[dict[str, Any]]) -> dict[str, Any]:
    """每轮开头重算在线账户与本节拍归属，结果同时写进报告供 loop 调整节奏。"""
    if not _SLOT_STATE.get("groups"):
        refresh_account_slots(tasks)
    accounts = dispatch_accounts(tasks)
    _DISPATCH_STATE.update({
        "enabled": DISPATCH_ENABLED, "accounts": accounts,
        "owner": dispatch_owner(accounts),
        "beat_seconds": dispatch_interval(len(accounts)),
        "interval_seconds": QUERY_INTERVAL_SECONDS,
        "online_account_count": len(accounts),
    })
    return dict(_DISPATCH_STATE)


def dispatch_allows(email: str) -> bool:
    owner = _DISPATCH_STATE.get("owner")
    return not owner or str(email).strip().casefold() == owner.casefold()


def account_quota(state: dict[str, Any], email: str) -> tuple[bool, str]:
    """与法国账户生命周期一致：查询间隔 + 每日上限 + 每次登录上限。"""
    entry = dict(state.setdefault("accounts", {}).get(email) or {}, email=email)
    now = time.time()
    if entry.get("last_query_at") and now - float(entry["last_query_at"]) < QUERY_INTERVAL_SECONDS:
        wait = QUERY_INTERVAL_SECONDS - (now - float(entry["last_query_at"]))
        return False, f"查询间隔未到，还需 {wait:.0f}s"
    day = datetime.now(BEIJING).date().isoformat()
    if entry.get("day") == day and \
            int(entry.get("daily_count") or 0) >= MAX_DAILY_QUERIES_PER_ACCOUNT:
        return False, f"当日查询次数已达上限 {MAX_DAILY_QUERIES_PER_ACCOUNT}"
    if in_login_window(entry, now) and \
            int(entry.get("lifecycle_count") or 0) >= MAX_QUERIES_PER_LOGIN:
        return False, (f"本次登录查询次数已达上限 {MAX_QUERIES_PER_LOGIN}"
                       f"（登录 {LOGIN_TTL_SECONDS / 60:.0f} 分钟内）")
    return True, ""


def mark_queried(state: dict[str, Any], email: str) -> None:
    """一次成功查询计一次；跨天重置每日计数，重新登录重置本次登录计数。"""
    entry = state.setdefault("accounts", {}).setdefault(email, {})
    now = time.time()
    day = datetime.now(BEIJING).date().isoformat()
    if entry.get("day") != day:
        entry["day"] = day
        entry["daily_count"] = 0
    started = login_window_start(email)
    if not in_login_window({**entry, "email": email}, now):
        entry["lifecycle_started_at"] = started
        entry["lifecycle_count"] = 0
    entry["daily_count"] = int(entry.get("daily_count") or 0) + 1
    entry["lifecycle_count"] = int(entry.get("lifecycle_count") or 0) + 1
    entry["query_count"] = entry["lifecycle_count"]  # 兼容旧字段：改为本次登录计数
    entry["last_query_at"] = now


# ---------------------------------------------------------------------------
# 登录态复用：已登录的账户不再发 OTP
# ---------------------------------------------------------------------------
def _read_sessions() -> dict[str, Any]:
    if not SESSION_FILE.is_file():
        return {"accounts": {}}
    try:
        data = json.loads(SESSION_FILE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {"accounts": {}}
    if isinstance(data, dict) and isinstance(data.get("accounts"), dict):
        return data
    # 兼容旧版单账户会话文件
    email = str(data.get("email") or "") if isinstance(data, dict) else ""
    if not email:
        return {"accounts": {}}
    return {"accounts": {email: {
        "application_id": str(data.get("application_id") or ""),
        "cookies": data.get("cookies") or {},
        "saved_at": data.get("saved_at") or "",
    }}}


def load_session(protocol: Any, email: str) -> tuple[bool, str]:
    """按账户复用已登录 cookie；未过期才认为登录态有效。"""
    entry = _read_sessions().get("accounts", {}).get(email)
    if not isinstance(entry, dict):
        return False, ""
    saved = entry.get("saved_at") or ""
    if saved:
        try:
            age = (datetime.now(BEIJING) - datetime.fromisoformat(saved)).total_seconds()
            if age > LOGIN_TTL_SECONDS:
                return False, ""
        except ValueError:
            pass
    for name, value in (entry.get("cookies") or {}).items():
        protocol.session.cookies.set(name, value, domain=MAIN.TLS_DOMAIN, path="/")
    return True, str(entry.get("application_id") or "")


def save_session(protocol: Any, email: str, application_id: str, *, touch: bool = True) -> None:
    """touch=False 表示只是复用会话后同步 cookie，不刷新 20 分钟 TTL 的起点。

    原子替换写盘：并发的联动任务同时读写会话文件也不会读到半截 JSON。
    """
    with _RUNTIME_LOCK:
        data = _read_sessions()
        previous = data.get("accounts", {}).get(email) or {}
        saved_at = previous.get("saved_at") if not touch and previous.get("saved_at") \
            else datetime.now(BEIJING).isoformat()
        data.setdefault("accounts", {})[email] = {
            "application_id": application_id,
            "cookies": dict(MAIN._cookie_dict(protocol.session.cookies)),
            "saved_at": saved_at,
        }
        tmp = SESSION_FILE.with_suffix(SESSION_FILE.suffix + ".tmp")
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(SESSION_FILE)


def invalidate_session(email: str) -> None:
    """会话已失效：立刻丢弃缓存与磁盘会话，本轮不再为该账户重登。"""
    with _RUNTIME_LOCK:
        _ACCOUNT_RUNTIMES.pop(email.casefold(), None)
        data = _read_sessions()
        if email in data.get("accounts", {}):
            del data["accounts"][email]
            tmp = SESSION_FILE.with_suffix(SESSION_FILE.suffix + ".tmp")
            tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
            tmp.replace(SESSION_FILE)
    log("SESSION", f"{email} 会话失效，结束当前任务，转下一个任务")


def probe_session(protocol: Any, issuer: str, application_id: str) -> str:
    """查询失败时探一次：区分「会话失效」与「页面正常但不下发日期」的业务状态。"""
    try:
        route = (f"{protocol.base_url}/workflow/appointment-booking/"
                 f"{quote(issuer)}/{quote(application_id)}")
        response = protocol.session.get(route, timeout=protocol.timeout, allow_redirects=False)
        if response.status_code != 200:
            return "expired" if response.status_code in (301, 302, 303, 307, 308, 401, 403) \
                else "unknown"
        text = response.text or ""
        if "appointmentWeeks" in text:
            return "ok"
        if "Sign in to your account" in text or '"/login"' in text:
            return "expired"
        return "no_appointment_weeks"
    except Exception as exc:
        log("SESSION", f"探测异常 {type(exc).__name__}: {str(exc)[:120]}")
        return "unknown"


def account_runtime(
    task: dict[str, Any], server: Any, coordinator: Any, *, bypass_dispatch: bool = False,
) -> tuple[Any, str, bool]:
    """并发安全包装：会话缓存/文件、登录额度与槽位在同一把锁内更新。

    bypass_dispatch=True 只给「按查询日期命中的联动任务」使用：这类任务已经由
    HELAN_QUERY_MATCH_MAX_TASKS / HELAN_QUERY_MATCH_CONCURRENCY 限流，不再受
    分散调度节拍、在线槽位和 HELAN_QUERY_LOGINS_PER_CYCLE 的二次拦截。
    """
    with _RUNTIME_LOCK:
        return _account_runtime_locked(task, server, coordinator, bypass_dispatch=bypass_dispatch)


def _account_runtime_locked(
    task: dict[str, Any], server: Any, coordinator: Any, *, bypass_dispatch: bool = False,
) -> tuple[Any, str, bool]:
    """法国 get_account_runtime 同义：20 分钟内复用已有登录态，否则 OTP 登录。

    返回 (protocol, application_id, reused)。reused=True 表示本次没有再登录。
    """
    email = str(task.get("email") or "").strip()
    if not email:
        raise ValueError("server record is missing bookEmail")
    key = email.casefold()
    cached = _ACCOUNT_RUNTIMES.get(key)
    if cached and time.time() - float(cached["created_at"]) < LOGIN_TTL_SECONDS:
        log("LOGIN", f"复用登录态 {email}（未重新登录）")
        return cached["protocol"], str(cached["application_id"]), True

    proxy_url = ACCOUNT_PROXY_POOL.ensure(email) if ACCOUNT_PROXY_ENABLED else MAIN.HELAN_PROXY
    protocol = MAIN.TLScontactProtocol(proxy=proxy_url)
    has_session, application_id = load_session(protocol, email)
    if has_session:
        log("LOGIN", f"复用磁盘会话 {email}（未重新登录）")
    if not has_session:
        if not bypass_dispatch:
            allowed, reason = slot_allows_login(task)
            if not allowed:
                raise RuntimeError(f"SLOT_FULL: {reason}")
            if _LOGIN_BUDGET["used"] >= LOGINS_PER_CYCLE:
                raise RuntimeError(
                    f"本轮登录额度已用尽（{LOGINS_PER_CYCLE} 个账户），当前任务留到下一轮"
                )
        inputs = MAIN.load_runtime_inputs(task["record"])
        if not (inputs.send_router_state and inputs.verify_router_state):
            raise RuntimeError("缺少 send/verify router state，无法完成 OTP 登录")
        log("LOGIN", f"登录 {email}（本轮第 {_LOGIN_BUDGET['used'] + 1} 个账户）")
        login = coordinator.login_with_mail_otp(
            protocol, email=email,
            send_router_state=inputs.send_router_state,
            verify_router_state=inputs.verify_router_state,
            captcha_token=inputs.captcha_token, risk_token=inputs.risk_token,
            otp_timeout=int(LOGIN_TIMEOUT_SECONDS),
        )
        _LOGIN_BUDGET["used"] += 1
        application_id = MAIN.application_id_from_redirect(
            MAIN.parse_redirect_to(login["verify"].raw_response)
        )
    if not application_id:
        application_id = str(MAIN.load_runtime_inputs(task["record"]).application_id or "")
    if not application_id:
        raise RuntimeError("登录后未取得 application_id")
    save_session(protocol, email, application_id, touch=not has_session)
    slot_mark_active(task, email)
    _ACCOUNT_RUNTIMES[key] = {
        "protocol": protocol, "application_id": application_id, "created_at": time.time(),
    }
    # reused 的语义是「本次没有发 OTP 登录」，磁盘会话恢复同样算复用
    return protocol, application_id, bool(has_session)


# ---------------------------------------------------------------------------
# 日期查询与时段匹配
# ---------------------------------------------------------------------------
def summarize_dates(slots: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """把时段按日期聚合，这是本分支要体现的「查询日期」。"""
    by_day: dict[str, dict[str, Any]] = {}
    for slot in slots:
        day = str(slot.get("day") or "")
        entry = by_day.setdefault(day, {"date": day, "times": [], "labels": []})
        if slot.get("time") and slot["time"] not in entry["times"]:
            entry["times"].append(slot["time"])
        for label in slot.get("labels") or []:
            if label not in entry["labels"]:
                entry["labels"].append(label)
    return sorted(by_day.values(), key=lambda item: item["date"])


def slot_value(slot: dict[str, Any]) -> str:
    """主程序 query_available_slots 的 slot 串：YYYY-MM-DD_HH:mm_labels。"""
    if slot.get("slot"):
        return str(slot["slot"])
    return f"{slot.get('day', '')}_{slot.get('time', '')}_" + \
        ",".join(str(item) for item in slot.get("labels") or [])


def task_accepts_slot_type(task: dict[str, Any], slot: dict[str, Any]) -> bool:
    """法国 task_accepts_slot_type 同义：isAcceptVip=2 只接受标准时段。"""
    if str((task.get("record") or {}).get("isAcceptVip") or "") != "2":
        return True
    labels = [str(item).strip().casefold() for item in slot.get("labels") or []]
    standard = {"", "default", "standard", "regular", "normal"}
    return bool(labels) and all(label in standard for label in labels)


def task_matches_slots(task: dict[str, Any], slots: list[dict[str, Any]]) -> bool:
    """法国 task_matches_slots 同义：候选任务的日期/时间数组命中已发现的 slots。"""
    dates = {str(value) for value in task.get("requested_dates") or []}
    times = {str(value) for value in task.get("requested_times") or []}
    return bool(dates and times and any(
        str(slot.get("day")) in dates
        and str(slot.get("time")) in times
        and task_accepts_slot_type(task, slot)
        for slot in slots
    ))


def select_slot(task: dict[str, Any], slots: list[dict[str, Any]]) -> str:
    """严格窗口过滤，不做窗口外回退；优先标准时段，与荷兰主程序一致。"""
    window = tuple(task["booking_window"])
    in_window = MAIN.filter_slots_by_booking_window(slots, window)
    acceptable = [item for item in in_window if task_accepts_slot_type(task, item)]
    standard = [item for item in acceptable if not item.get("prime_time")]
    chosen = standard or acceptable
    return slot_value(chosen[0]) if chosen else ""


def query_task_dates(
    task: dict[str, Any], server: Any, coordinator: Any,
) -> dict[str, Any]:
    """登录（或复用登录态）→ 预约页 GET 查询日期 → 窗口过滤。"""
    result: dict[str, Any] = {
        "task_id": task["task_id"], "record_id": task["record_id"],
        "email": task["email"], "issuer": task["issuer"],
        "group": task["group"], "task_area": task["task_area"],
        "center": task["center"], "appointment_type": task["appointment_type"],
        "match_key": list(task_match_key(task)),
        "booking_window": task["booking_window"],
        "requested_dates": task["requested_dates"],
        "requested_times": task["requested_times"][:8],
        "query_status": "pending", "available_dates": [],
    }
    try:
        try:
            protocol, application_id, reused = account_runtime(task, server, coordinator)
        except Exception as exc:
            blocked = "登录额度已用尽" in str(exc) or "SLOT_FULL" in str(exc)
            if (not blocked and ACCOUNT_PROXY_ENABLED and PROXY_RETRY_ON_LOGIN_FAIL
                    and _proxy_related_login_failure(exc)
                    and _rotate_account_proxy(task["email"], str(exc))):
                log("PROXY", f"{task['email']} 登录失败，拉黑坏节点后换节点重试一次")
                protocol, application_id, reused = account_runtime(task, server, coordinator)
            else:
                raise
    except Exception as exc:
        blocked = "登录额度已用尽" in str(exc) or "SLOT_FULL" in str(exc)
        result["query_status"] = "deferred" if blocked else "login_failed"
        result["error"] = str(exc).replace("SLOT_FULL: ", "")[:300]
        return result
    result["login_reused"] = reused
    for attempt in range(2):
        try:
            slots = protocol.query_available_slots(task["issuer"], application_id)
            break
        except Exception as exc:
            # 查询这次 GET 就是会话探测：失效立即结束当前任务，不重登、不等 20 分钟 TTL
            verdict = probe_session(protocol, task["issuer"], application_id)
            if (attempt == 0 and verdict == "unknown" and ACCOUNT_PROXY_ENABLED
                    and PROXY_RETRY_ON_LOGIN_FAIL and _proxy_related_login_failure(exc)
                    and _rotate_account_proxy(task["email"], str(exc))):
                log("PROXY", f"{task['email']} 查询网络失败，拉黑坏节点后换节点重试一次")
                try:
                    protocol, application_id, _ = account_runtime(task, server, coordinator)
                except Exception as retry_exc:
                    result["query_status"] = "login_failed"
                    result["error"] = str(retry_exc)[:300]
                    return result
                continue
            if verdict == "expired":
                invalidate_session(task["email"])
                result["query_status"] = "session_expired"
                result["error"] = f"会话失效（探测={verdict}）：{str(exc)[:180]}"
                return result
            if verdict == "no_appointment_weeks":
                result["query_status"] = "no_appointment_weeks"
                result["error"] = "页面正常但不下发 appointmentWeeks（业务状态，非会话失效）"
                return result
            # unknown：DNS/连接抖动等探测不了的情况，保留会话，下一轮循环直接重试
            result["query_status"] = "query_failed"
            result["error"] = f"查询未完成（探测={verdict}，会话保留）：{str(exc)[:240]}"
            return result
    matched = MAIN.filter_slots_by_booking_window(slots, tuple(task["booking_window"]))
    dates = summarize_dates(matched)
    api_dates = summarize_dates(slots)
    result.update({
        "query_status": "ok",
        "total_slots": len(slots),
        "matched_slots": len(matched),
        "available_dates": dates,
        "api_available_dates": api_dates,
        "api_earliest_date": api_dates[0]["date"] if api_dates else "",
        "query_date": dates[0]["date"] if dates else "",
        "queried_at": datetime.now(BEIJING).isoformat(),
        "_protocol": protocol,
        "_application_id": application_id,
        "_matched_slots": matched,
        # 接口本次下发的全部可约时段：用于「查询出的日期去匹配同中心+同类型其他任务」
        "_all_slots": slots,
    })
    return result


# ---------------------------------------------------------------------------
# 预约与同组联动
# ---------------------------------------------------------------------------
def expected_task_id(record_id: Any) -> str:
    """与 normalize_task 口径一致：task_id 与 record_id 必须严格对应。"""
    return f"nl_query_{record_id}"


def _write_booking_status(record_id: str, fields: dict[str, Any], server: Any) -> str:
    """只在后台 worker 内执行：状态回写与通知共用同一条串行队列。"""
    if not WRITE_BACK:
        return "disabled"
    try:
        server.update(record_id, **fields)
        return "ok"
    except Exception as exc:
        return f"failed: {exc}"[:300]


def book_task(
    task: dict[str, Any], slot: str, protocol: Any, application_id: str, server: Any,
) -> dict[str, Any]:
    """命中窗口时段后纯协议预约；pay_later 确认成功才算成功并回写。

    对齐 usvisa appointment_submission_succeeded / update_booking_success：
    1. task_id 与 record_id 必须一致才允许写服务端状态；
    2. book_appointment OK 还不够，proceed_pay_later 必须 OK 才构造成功字段；
    3. 提交确认后立刻在本地落盘去重，状态回写交给单后台 worker，主路径立即返回。
    """
    base = {
        "task_id": task["task_id"], "record_id": task["record_id"],
        "email": task["email"], "slot": slot,
    }
    task_id = str(task["task_id"])
    if task_id != expected_task_id(task["record_id"]):
        return {**base, "book_status": "failed",
                "error": f"task_id 与 record_id 不一致（{task_id}），拒绝回写状态"}
    if task_booked(task_id):
        return {**base, "book_status": "duplicate", "error": "本地已记录预约成功，避免重复预约"}
    if not reserve_booking_attempt(task_id):
        return {**base, "book_status": "duplicate", "error": "该任务已有并行的预约尝试"}
    if DRY_RUN:
        release_booking_attempt(task_id)
        return {**base, "book_status": "dry_run"}
    try:
        inputs = MAIN.load_runtime_inputs(task["record"])
        booking_state = inputs.booking_router_state or MAIN._router_state_for(
            "appointment-booking", issuer=task["issuer"], application_id=application_id
        )
        order_state = inputs.order_router_state or MAIN._router_state_for(
            "order-summary", issuer=task["issuer"], application_id=application_id
        )
        captcha = inputs.booking_captcha_token or inputs.captcha_token
        result = protocol.book_appointment(
            task["issuer"], application_id, slot, booking_state, captcha_token=captcha
        )
        ok = result.http_status == 200 and result.payload.get("status") == "OK"
        if not ok:
            release_booking_attempt(task_id)
            return {**base, "book_status": "failed", "error": f"预约未被接受：{result.payload}"}
        redirect_to = MAIN.parse_redirect_to(result.raw_response)
        order_status = "skipped"
        try:
            order = protocol.proceed_pay_later(task["issuer"], application_id, order_state)
            order_status = "OK" if order.http_status == 200 and order.payload.get("status") == "OK" \
                else "FAILED"
        except Exception as exc:
            order_status = f"FAILED: {exc}"[:200]
        # pay_later 未确认 = 提交未成功：不写 bookStatue=3，不占成功去重
        if order_status != "OK":
            release_booking_attempt(task_id)
            category, seconds = set_failure_cooldown(task["email"], order_status)
            log("BOOK", f"{task_id} pay_later 未确认（{order_status}），不写成功状态；"
                        f"冷却 {category} {seconds:.0f}s")
            return {
                **base, "book_status": "failed", "redirect_to": redirect_to,
                "pay_later": order_status,
                "error": f"pay_later 未确认（{order_status}），预约成功状态未回写",
                "cooldown": {"category": category, "seconds": seconds},
            }
        fields = {
            "bookStatue": BOOK_STATUS, "bookStatueOpear": "3",
            "officeTime": slot[:10], "visaTextStatus": "预约成功",
        }
        mark_booking_success(task_id)
        booking: dict[str, Any] = {
            **base, "book_status": "ok", "redirect_to": redirect_to,
            "pay_later": order_status, "write_back": fields,
            "write_back_status": "queued",
        }
        submit_side_effect(
            lambda: _write_booking_status(task["record_id"], fields, server),
            tag=f"状态回写 {task_id}", sink=booking, key="write_back_status",
        )
        log("BOOK", f"{task_id} 预约成功 {slot}；redirectTo={redirect_to}；"
                    f"pay_later={order_status}；状态回写已入后台队列")
        return booking
    except Exception as exc:
        release_booking_attempt(task_id)
        raise


def _matched_candidate_base(
    candidate: dict[str, Any], source_task: dict[str, Any], source_key: tuple[str, str],
) -> dict[str, Any]:
    return {"task_id": str(candidate["task_id"]), "record_id": candidate["record_id"],
            "email": candidate["email"], "triggered_by": source_task["task_id"],
            "match_key": list(source_key)}


def _execute_matched_candidate(
    candidate: dict[str, Any], base: dict[str, Any], *, server: Any,
    coordinator: Any, state: dict[str, Any], bypass_schedule: bool = False,
) -> dict[str, Any]:
    """单个联动候选：配额 → 登录复用 → 自查时段 → 预约 → 通知（可在并发线程内）。"""
    with _STATE_LOCK:
        allowed, reason = account_quota(state, candidate["email"])
        cooldown = account_cooldown_remaining(candidate["email"])
    if cooldown > 0:
        return {**base, "book_status": "cooldown", "error": f"账户冷却中，还需 {cooldown:.0f}s"}
    if not allowed:
        return {**base, "book_status": "quota", "error": reason}
    if task_booked(base["task_id"]):
        return {**base, "book_status": "duplicate", "error": "本地已记录预约成功"}
    reused = False
    try:
        if bypass_schedule:
            protocol, application_id, reused = account_runtime(
                candidate, server, coordinator, bypass_dispatch=True
            )
        else:
            protocol, application_id, reused = account_runtime(candidate, server, coordinator)
        own_slots = protocol.query_available_slots(candidate["issuer"], application_id)
        with _STATE_LOCK:
            mark_queried(state, candidate["email"])
        own_matched = MAIN.filter_slots_by_booking_window(
            own_slots, tuple(candidate["booking_window"])
        )
        hit_payload = {
            **base, "task_area": candidate["task_area"],
            "booking_window": candidate["booking_window"],
            "api_available_dates": summarize_dates(own_slots),
            "available_dates": summarize_dates(own_matched),
            "matched_slots": len(own_matched),
            "total_slots": len(own_slots),
        }
        notify_query_result(hit_payload, label="同组联动", state=state)
        slot = select_slot(candidate, own_slots)
        if not slot:
            return {**base, "book_status": "no_slot", "login_reused": reused,
                    "wechat_hit": notify_hit_result(
                        {**hit_payload, "book_status": "no_slot"}, label="同组联动命中")}
        booked = book_task(candidate, slot, protocol, application_id, server)
        return {**base, "login_reused": reused, **booked,
                "wechat_hit": notify_hit_result(
                    {**hit_payload, "booking": booked}, label="同组联动命中")}
    except Exception as exc:
        category, seconds = set_failure_cooldown(candidate["email"], exc)
        if reused and ("appointment" in str(exc).lower() or "HTTP" in str(exc)):
            invalidate_session(candidate["email"])
            return {**base, "book_status": "session_expired", "error": str(exc)[:200],
                    "cooldown": {"category": category, "seconds": seconds}}
        return {
            **base,
            "book_status": "deferred" if "SLOT_FULL" in str(exc) else "failed",
            "error": str(exc).replace("SLOT_FULL: ", "")[:300],
            "cooldown": {"category": category, "seconds": seconds},
        }


def trigger_matching_tasks(
    source_task: dict[str, Any], slots: list[dict[str, Any]],
    all_tasks: list[dict[str, Any]], triggered: set[str],
    *, server: Any, coordinator: Any, state: dict[str, Any],
    bypass_schedule: bool = False,
) -> list[dict[str, Any]]:
    """用查到的日期，按配置限量选取同中心+同类型命中任务，并发登录/自查/预约。

    slots 是「本次查询到的可约日期/时段」（HELAN_QUERY_MATCH_TRIGGER=all_dates 时
    为接口全量时段，own_window 时为源任务窗口内命中时段）。只有同时满足
    task_match_key 相同且 task_matches_slots 命中的任务才进入候选，
    HELAN_QUERY_MATCH_MAX_TASKS 限每轮联动数量，HELAN_QUERY_MATCH_CONCURRENCY 限并发数；
    命中的任务用线程池并发执行，登录态仍由 account_runtime 复用，成功后本地落盘去重。
    """
    if not BOOKING_ENABLED or not slots:
        return []
    source_key = task_match_key(source_task)
    candidates: list[dict[str, Any]] = []
    for candidate in all_tasks:
        task_id = str(candidate["task_id"])
        if task_id == str(source_task["task_id"]) or task_id in triggered:
            continue
        if task_match_key(candidate) != source_key:
            continue
        if not task_matches_slots(candidate, slots):
            continue
        candidates.append(candidate)
    remaining = max(0, MATCH_MAX_TASKS - MATCH_BUDGET["used"])
    selected = candidates[:min(MATCH_MAX_TASKS, remaining)]
    if not selected:
        if candidates:
            log("MATCH", f"{source_task['task_id']} 命中 {len(candidates)} 个任务，"
                         f"但本轮联动额度已用尽（{MATCH_MAX_TASKS}）")
        return []
    # triggered 在主线程一次性登记，避免并发候选互相重复触发
    pending: list[tuple[dict[str, Any], dict[str, Any]]] = []
    results: list[dict[str, Any]] = []
    for candidate in selected:
        task_id = str(candidate["task_id"])
        triggered.add(task_id)
        base = _matched_candidate_base(candidate, source_task, source_key)
        if bypass_schedule:
            base["schedule_bypassed"] = True
        elif not dispatch_allows(candidate["email"]):
            results.append({**base, "book_status": "deferred",
                            "error": f"分散调度：本节拍轮到 {_DISPATCH_STATE.get('owner')}"})
            continue
        pending.append((candidate, base))
    if not pending:
        return results
    MATCH_BUDGET["used"] += len(pending)
    log("MATCH", f"{source_task['task_id']} 触发源={MATCH_TRIGGER}（{len(slots)} 个时段），"
                 f"命中候选={len(candidates)}，"
                 f"本轮联动={len(pending)}/{MATCH_MAX_TASKS}，"
                 f"并发={min(MATCH_CONCURRENCY, len(pending))}，"
                 f"命中优先放行={'是' if bypass_schedule else '否'}")
    workers = min(MATCH_CONCURRENCY, len(pending))
    if workers <= 1:
        results.extend(_execute_matched_candidate(
            candidate, base, server=server, coordinator=coordinator, state=state,
            bypass_schedule=bypass_schedule,
        ) for candidate, base in pending)
        return results
    # 线程池仅用于并发执行「查询+预约」链路；共享状态由 _STATE_LOCK/_RUNTIME_LOCK/
    # _DEDUPE_LOCK 保护，会话文件与去重文件均原子替换写盘
    with ThreadPoolExecutor(max_workers=workers, thread_name_prefix="helan-match") as pool:
        futures = [
            pool.submit(_execute_matched_candidate, candidate, base,
                        server=server, coordinator=coordinator, state=state,
                        bypass_schedule=bypass_schedule)
            for candidate, base in pending
        ]
        for future in futures:
            try:
                results.append(future.result())
            except Exception as exc:
                log("MATCH", f"联动任务异常 {type(exc).__name__}: {str(exc)[:160]}")
                results.append({"book_status": "failed", "error": str(exc)[:300]})
    return results


# ---------------------------------------------------------------------------
# 报告与回写
# ---------------------------------------------------------------------------
def build_write_back(result: dict[str, Any]) -> dict[str, Any]:
    """查询状态回写；预约成功的状态由 book_task 单独写，避免覆盖。"""
    dates = [item["date"] for item in result.get("available_dates") or []]
    summary = (
        f"查询到可约日期 {len(dates)} 天：{','.join(dates[:5])}"
        if dates else "本轮未查询到窗口内可约日期"
    )
    fields: dict[str, Any] = {}
    for name in WRITE_FIELDS:
        if name == "visaTextStatus":
            fields[name] = summary
        elif name == "officeTime":
            fields[name] = result.get("query_date") or None
    return fields


def write_report(report: dict[str, Any]) -> Path:
    REPORT_DIR.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(BEIJING).strftime("%Y%m%d-%H%M%S")
    path = REPORT_DIR / f"query-dates-{stamp}.json"
    path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    (REPORT_DIR / "latest.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    return path


def run_cycle() -> dict[str, Any]:
    if not acquire_process_lock():
        return {"mode": "query-and-book", "booking_disabled": not BOOKING_ENABLED,
                "dry_run": DRY_RUN, "report_path": "", "task_group_count": 0,
                "task_groups": [], "skipped_reason": "process_lock_busy",
                "generated_at": datetime.now(BEIJING).isoformat()}
    _LOGIN_BUDGET["used"] = 0
    MATCH_BUDGET["used"] = 0
    touch_process_lock()
    server = MAIN.ServerBridge()
    records, fetch = fetch_task_group(server)
    tasks = [normalize_task(record) for record in records]
    groups = group_tasks(tasks)
    online_slots = refresh_account_slots(tasks)
    dispatch = refresh_dispatch(tasks)
    active_emails = sorted({
        email
        for group in online_slots["groups"].values()
        for email in group["active"]
    })
    ACCOUNT_PROXY_POOL.sync(active_emails)
    log("BATCH", f"{fetch['source']}; records={len(records)}; groups={len(groups)}")
    for slot_key, slot_group in online_slots["groups"].items():
        log("SLOTS", f"{slot_key} 有效={len(slot_group['active'])}/{slot_group['limit']} "
                     f"[{', '.join(slot_group['active']) or '-'}]；"
                     f"等待={len(slot_group['waiting'])}；"
                     f"下一个={slot_group['next_up'] or '-'}")
    if dispatch["enabled"]:
        log("DISPATCH", f"在线账户={dispatch['online_account_count']} "
                       f"节拍={dispatch['beat_seconds']:.0f}s "
                       f"（间隔 {dispatch['interval_seconds']:.0f}s / 账户数）；"
                       f"本节拍={dispatch['owner'] or '-'}")
    state = read_state()
    coordinator = MAIN.WorkflowCoordinator(server)
    triggered: set[str] = set()
    report: dict[str, Any] = {
        "dispatch": dispatch,
        "online_slots": online_slots,
        "generated_at": datetime.now(BEIJING).isoformat(),
        "country": COUNTRY,
        "mode": "query-and-book",
        "booking_disabled": not BOOKING_ENABLED,
        "dry_run": DRY_RUN,
        "login_ttl_seconds": LOGIN_TTL_SECONDS,
        "max_queries_per_login": MAX_QUERIES_PER_LOGIN,
        "max_daily_queries_per_account": MAX_DAILY_QUERIES_PER_ACCOUNT,
        "query_interval_seconds": QUERY_INTERVAL_SECONDS,
        "logins_per_cycle": LOGINS_PER_CYCLE,
        "login_timeout_seconds": LOGIN_TIMEOUT_SECONDS,
        "hit_notify": HIT_NOTIFY,
        "write_back_query": WRITE_BACK_QUERY,
        "match_key": "center + type",
        "match_max_tasks": MATCH_MAX_TASKS,
        "match_concurrency": MATCH_CONCURRENCY,
        "match_trigger": MATCH_TRIGGER,
        "match_bypass_schedule": MATCH_BYPASS_SCHEDULE,
        "side_effect_workers": SIDE_EFFECT_WORKERS,
        "dedupe_file": str(DEDUPE_FILE),
        "process_lock_file": str(PROCESS_LOCK_FILE),
        "fetch": fetch,
        "task_group_count": len(groups),
        "task_groups": [],
    }
    for group in groups:
        entry = {
            "group": group["group"], "group_key": group["group_key"],
            "task_area": group["task_area"], "execution_group": group["execution_group"],
            "active": group["active"], "task_count": group["task_count"],
            "results": [], "triggered_results": [],
        }
        if not group["active"]:
            log("GROUP", f"{group['group']} 不在活跃时段，跳过")
            entry["skipped_reason"] = "task_area_inactive"
            report["task_groups"].append(entry)
            continue
        for task in group["tasks"]:
            email = task["email"]
            if not dispatch_allows(email):
                entry["results"].append({
                    "task_id": task["task_id"], "record_id": task["record_id"],
                    "email": email, "group": task["group"],
                    "booking_window": task["booking_window"],
                    "query_status": "deferred",
                    "error": f"分散调度：本节拍轮到 {dispatch['owner']}",
                    "available_dates": [],
                })
                continue
            cooldown = account_cooldown_remaining(email)
            if cooldown > 0:
                log("COOLDOWN", f"{task['task_id']} 冷却中，还需 {cooldown:.0f}s")
                entry["results"].append({
                    "task_id": task["task_id"], "record_id": task["record_id"],
                    "email": email, "group": task["group"],
                    "booking_window": task["booking_window"],
                    "query_status": "cooldown", "error": f"账户冷却中，还需 {cooldown:.0f}s",
                    "available_dates": [],
                })
                continue
            with _STATE_LOCK:
                allowed, reason = account_quota(state, email)
            if not allowed:
                log("QUOTA", f"{task['task_id']} 跳过：{reason}")
                entry["results"].append({
                    "task_id": task["task_id"], "record_id": task["record_id"],
                    "email": email, "group": task["group"],
                    "booking_window": task["booking_window"],
                    "query_status": "quota", "error": reason, "available_dates": [],
                })
                continue
            result = query_task_dates(task, server, coordinator)
            matched = result.pop("_matched_slots", [])
            all_slots = result.pop("_all_slots", [])
            protocol = result.pop("_protocol", None)
            application_id = result.pop("_application_id", "")
            if result["query_status"] == "ok":
                with _STATE_LOCK:
                    mark_queried(state, email)
                result["wechat"] = notify_query_result(result, state=state)
                # 1) 本任务窗口内命中即预约
                if BOOKING_ENABLED and matched:
                    slot = select_slot(task, matched)
                    if slot:
                        result["booking"] = book_task(task, slot, protocol, application_id, server)
                    else:
                        result["booking"] = {"book_status": "no_slot"}
                # 1b) 真实命中（窗口内有日期）推命中专用群，消息带上预约结果
                result["wechat_hit"] = notify_hit_result(result)
                # 2) 只有预约成功（book_task 内已写回）才更新服务器状态；
                #    查询摘要回写默认关闭，HELAN_QUERY_WRITE_BACK_QUERY=1 才恢复旧行为
                if not (result.get("booking") or {}).get("write_back"):
                    fields = build_write_back(result) if WRITE_BACK and WRITE_BACK_QUERY else {}
                    if fields:
                        result["write_back"] = fields
                        result["write_back_status"] = "queued"
                        submit_side_effect(
                            lambda rid=task["record_id"], f=fields: _write_booking_status(rid, f, server),
                            tag=f"查询摘要回写 {task['task_id']}",
                            sink=result, key="write_back_status",
                        )
                    else:
                        result["write_back_status"] = "skipped: 仅预约成功回写"
                # 3) 用本次查到的日期去联动同中心 + 同类型的任务：
                #    默认取接口全量时段（all_dates），own_window 才退回源任务窗口内命中时段；
                #    命中任务按 MATCH_MAX_TASKS / MATCH_CONCURRENCY 限量并发执行
                trigger_slots = all_slots if MATCH_TRIGGER == "all_dates" else matched
                entry["triggered_results"].extend(trigger_matching_tasks(
                    task, trigger_slots, tasks, triggered,
                    server=server, coordinator=coordinator, state=state,
                    bypass_schedule=MATCH_BYPASS_SCHEDULE,
                ))
            log("QUERY", f"{task['task_id']} {result['query_status']} "
                         f"日期={len(result.get('available_dates') or [])} "
                         f"接口最早={result.get('api_earliest_date') or '-'} "
                         f"预约={result.get('booking', {}).get('book_status', '-')}")
            entry["results"].append(result)
        report["task_groups"].append(entry)
    # 等后台副作用（状态回写）全部完成再落报告，保证报告里的状态是真实结果
    report["side_effects_drained"] = drain_side_effects()
    with _STATE_LOCK:
        save_state(state)
    report["logins_used"] = _LOGIN_BUDGET["used"]
    report["matched_tasks_used"] = MATCH_BUDGET["used"]
    report["account_proxies"] = ACCOUNT_PROXY_POOL.status()
    path = write_report(report)
    report["report_path"] = str(path)
    touch_process_lock()
    log("REPORT", str(path))
    return report


# ---------------------------------------------------------------------------
# 常驻循环：只在配置的执行组活跃时段内跑 cycle
# ---------------------------------------------------------------------------
def loop_now_active(now: datetime | None = None) -> bool:
    """当前北京时间是否落在配置的活跃时段内（支持跨零点，例如 22:00-02:00）。"""
    current = now or datetime.now(BEIJING)
    minute = current.hour * 60 + current.minute
    for start, end in LOOP_ACTIVE_RANGES:
        if start <= end:
            if start <= minute < end:
                return True
        elif minute >= start or minute < end:
            return True
    return False


def cli_summary(report: dict[str, Any]) -> dict[str, Any]:
    """CLI 输出的精简摘要，cycle 与 loop 每轮共用。"""
    return {
        "report_path": report["report_path"],
        "mode": report["mode"], "booking_disabled": report["booking_disabled"],
        "dry_run": report["dry_run"],
        "task_group_count": report["task_group_count"],
        "dispatch": report.get("dispatch"),
        "online_slots": report.get("online_slots"),
        "task_groups": [
            {"group": g["group"], "task_area": g["task_area"],
             "active": g["active"], "task_count": g["task_count"],
             "skipped_reason": g.get("skipped_reason"), "results": [
                {"task_id": r["task_id"], "query_status": r["query_status"],
                 "login_reused": r.get("login_reused"),
                 "query_date": r.get("query_date", ""),
                 "api_earliest_date": r.get("api_earliest_date", ""),
                 "available_dates": [d["date"] for d in r.get("available_dates") or []],
                 "booking": r.get("booking"),
                 "wechat": r.get("wechat"),
                 "wechat_hit": r.get("wechat_hit"),
                 "write_back": r.get("write_back")}
                for r in g["results"]],
             "triggered_results": g["triggered_results"]}
            for g in report["task_groups"]
        ],
    }


def format_earliest_line(report: dict[str, Any] | None = None) -> str:
    """简洁终端输出：当前时间点 + 本轮实际查询出的「中心 + 类型」最早可约日期。

    只展示本轮真实查到的日期，不读历史基准，也不展示未查询的中心/类型。
    本轮没有查到日期时返回空串，由调用方决定是否打印。
    """
    now = datetime.now(BEIJING).strftime("%Y-%m-%d %H:%M:%S")
    by_key: dict[str, str] = {}
    if report:
        for group in report.get("task_groups") or []:
            rows = list(group.get("results") or []) + list(group.get("triggered_results") or [])
            for r in rows:
                day = r.get("api_earliest_date") or ""
                if not day and r.get("query_status") == "ok":
                    api_dates = r.get("api_available_dates") or []
                    if api_dates and isinstance(api_dates[0], dict):
                        day = str(api_dates[0].get("date") or "")
                if not day:
                    continue
                raw_key = r.get("match_key")
                if not raw_key:
                    raw_key = [group.get("task_area") or r.get("task_area") or "", ""]
                key = "|".join(str(x).strip() for x in raw_key[:2])
                if not key.strip("|"):
                    continue
                if not by_key.get(key) or day < by_key[key]:
                    by_key[key] = day
    items = [f"{key}={day}" for key, day in sorted(by_key.items())]
    if not items:
        return ""
    return f"[{now}] 最早可约日期：{'；'.join(items)}"


def run_loop(
    max_cycles: int | None = None, *, sleeper: Any = None, cycle_fn: Any = None,
) -> int:
    """无限循环执行 cycle：非活跃时段等待，单轮异常不终止进程，Ctrl+C 停止。

    max_cycles 仅供演练（HELAN_QUERY_LOOP_MAX_CYCLES 也可设），默认 0 = 无限。
    """
    sleep = sleeper or time.sleep
    run = cycle_fn or run_cycle
    limit = LOOP_MAX_CYCLES if max_cycles is None else max_cycles
    ranges = ",".join(
        f"{start // 60:02d}:{start % 60:02d}-{end // 60:02d}:{end % 60:02d}"
        for start, end in LOOP_ACTIVE_RANGES
    )
    beat = LOOP_INTERVAL_SECONDS
    dispatch_note = (f"分散调度={QUERY_INTERVAL_SECONDS:.0f}s/在线账户数；"
                      if DISPATCH_ENABLED else f"轮间隔={beat:.0f}s；")
    log("LOOP", f"常驻循环启动：活跃时段={ranges}；{dispatch_note}"
                f"空闲检查={LOOP_IDLE_SECONDS:.0f}s；"
                f"{'无限循环' if not limit else f'最多 {limit} 轮'}（Ctrl+C 停止）")
    done = 0
    idle_logged = False
    while True:
        if not loop_now_active():
            if not idle_logged:
                log("LOOP", "当前不在活跃时段，等待下一个活跃窗口（不查询、不登录）")
                idle_logged = True
            sleep(LOOP_IDLE_SECONDS)
            continue
        if idle_logged:
            log("LOOP", "进入活跃时段，恢复执行")
            idle_logged = False
        try:
            report = run()
            done += 1
            if DISPATCH_ENABLED:
                beat = max(1.0, float((report.get("dispatch") or {}).get("beat_seconds") or beat))
            line = format_earliest_line(report)
            if line:
                print(line, flush=True)
        except KeyboardInterrupt:
            log("LOOP", "本轮被中断，保留登录态，继续下一轮")
        except BaseException as exc:
            log("LOOP", f"本轮异常 {type(exc).__name__}: {str(exc)[:200]}；"
                        f"{beat:.0f}s 后重试")
        if limit and done >= limit:
            log("LOOP", f"已完成 {done} 轮，循环结束")
            return done
        if DISPATCH_ENABLED and beat > 0:
            delay = max(1.0, (int(time.time() // beat) + 1) * beat - time.time())
        else:
            delay = beat
        sleep(delay)


# ---------------------------------------------------------------------------
# 离线自测：零网络调用，覆盖任务组、登录复用、匹配联动与预约回写
# ---------------------------------------------------------------------------
def self_test() -> dict[str, Any]:
    # 离线自测：把企业微信发送换成收集器，确保 network_calls=0
    sent_messages: list[str] = []
    sent_targets: list[str] = []
    saved_send = globals()["wechat_send"]
    # 自测把落盘去重/冷却与进程租约指向临时文件，绝不污染真实运行状态
    saved_dedupe_file = globals()["DEDUPE_FILE"]
    saved_process_lock = globals()["PROCESS_LOCK_ENABLED"]
    selftest_dedupe = BRANCH_DIR / ".query-dedupe.selftest.json"
    globals()["DEDUPE_FILE"] = selftest_dedupe
    globals()["PROCESS_LOCK_ENABLED"] = False
    # 上一次自测异常退出会留下临时去重/冷却状态，先清干净保证本次从零开始
    selftest_dedupe.unlink(missing_ok=True)
    selftest_dedupe.with_suffix(selftest_dedupe.suffix + ".tmp").unlink(missing_ok=True)

    def _collect(content, *, webhook=None, tag="", enabled=None):
        sent_messages.append(content)
        sent_targets.append(webhook or "")
        return {"sent": True, "mock": True}

    globals()["wechat_send"] = _collect
    record = {
        "id": 9001, "bookEmail": "query@example.com", "center": "深圳_shenzhen", "type": "旅游",
        "bookDatetimeStart": "2027-01-25 03:00:00", "bookDatetimeEnd": "2027-01-29 19:00:00",
    }
    dates, times = booking_date_time_arrays(record)
    assert dates == ["2027-01-25", "2027-01-26", "2027-01-27", "2027-01-28", "2027-01-29"]
    assert times[0] == "03:00" and times[-1] == "19:00" and len(times) == 65
    task = normalize_task(record)
    assert task["booking_window"] == ["2027-01-25", "2027-01-29", "03:00", "19:00"]
    assert task["task_id"] == "nl_query_9001" and task["issuer"]
    groups = group_tasks([task])
    assert len(groups) == 1 and groups[0]["task_count"] == 1
    assert groups[0]["task_area"] == "深圳_shenzhen"
    slots = [
        {"day": "2027-01-25", "time": "02:30", "labels": ["standard"]},
        {"day": "2027-01-25", "time": "14:00", "labels": ["standard"]},
        {"day": "2027-01-26", "time": "10:30", "labels": ["pta"]},
        {"day": "2027-01-30", "time": "09:00", "labels": ["standard"]},
    ]
    matched = MAIN.filter_slots_by_booking_window(slots, tuple(task["booking_window"]))
    assert [item["time"] for item in matched] == ["14:00", "10:30"]
    summary = summarize_dates(matched)
    assert [item["date"] for item in summary] == ["2027-01-25", "2027-01-26"]
    fields = build_write_back({"available_dates": summary, "query_date": "2027-01-25"})
    assert "bookStatue" not in fields and "download" not in fields
    assert "2027-01-25" in fields["visaTextStatus"]
    # 分散调度：间隔 / 在线账户数 = 全局节拍，账户按节拍轮流
    saved_dispatch = globals()["DISPATCH_ENABLED"]
    globals()["DISPATCH_ENABLED"] = True
    try:
        two = ["a@example.com", "b@example.com"]
        beat2 = dispatch_interval(2)
        assert abs(beat2 - QUERY_INTERVAL_SECONDS / 2) < 0.01
        assert abs(dispatch_interval(1) - QUERY_INTERVAL_SECONDS) < 0.01
        assert [dispatch_owner(two, now=i * beat2) for i in range(6)] == [two[0], two[1]] * 3
        assert dispatch_owner([], now=0) is None
        _SLOT_STATE["groups"] = {"test|test": {
            "center": "test", "type": "test", "limit": 2,
            "accounts": two, "active": two, "waiting": [],
            "next_up": None, "full": True,
        }}
        refresh_dispatch([{"email": item} for item in two])
        assert _DISPATCH_STATE["online_account_count"] == 2
        assert abs(_DISPATCH_STATE["beat_seconds"] - beat2) < 0.01
        assert dispatch_allows(_DISPATCH_STATE["owner"])
        assert not dispatch_allows(two[1] if _DISPATCH_STATE["owner"] == two[0] else two[0])
    finally:
        globals()["DISPATCH_ENABLED"] = saved_dispatch
        refresh_account_slots([])
        refresh_dispatch([])

    # 有效登录账户槽位：按中心+类型限制、会话过期才轮到下一个账户登录
    saved_limits = globals()["ONLINE_LIMITS"]
    saved_default = globals()["ONLINE_LIMIT_DEFAULT"]
    saved_slot_session = globals()["SESSION_FILE"]
    slot_session = BRANCH_DIR / ".query-session.slots.json"
    globals()["ONLINE_LIMITS"] = {("深圳_shenzhen", "旅游"): 2}
    globals()["ONLINE_LIMIT_DEFAULT"] = 2
    globals()["SESSION_FILE"] = slot_session
    try:
        t1 = {"center": "深圳_shenzhen", "appointment_type": "旅游", "email": "u1@x.com"}
        t2 = {**t1, "email": "u2@x.com"}
        t3 = {**t1, "email": "u3@x.com"}
        slot_tasks = [t1, t2, t3]
        for email in ("u1@x.com", "u2@x.com"):
            save_session(MAIN.TLScontactProtocol(), email, "850999")
        slot_state = refresh_account_slots(slot_tasks)
        group = slot_state["groups"]["深圳_shenzhen|旅游"]
        assert group["limit"] == 2 and len(group["active"]) == 2 and group["full"] is True
        assert group["waiting"] == ["u3@x.com"] and group["next_up"] is None
        assert slot_allows_login(t1)[0] is True
        assert slot_allows_login(t3)[0] is False and "槽位已满" in slot_allows_login(t3)[1]
        assert dispatch_accounts(slot_tasks) == ["u1@x.com", "u2@x.com"]
        payload = json.loads(slot_session.read_text(encoding="utf-8"))
        payload["accounts"]["u1@x.com"]["saved_at"] = (
            datetime.now(BEIJING) - timedelta(seconds=LOGIN_TTL_SECONDS + 10)
        ).isoformat()
        slot_session.write_text(json.dumps(payload), encoding="utf-8")
        slot_state = refresh_account_slots(slot_tasks)
        group = slot_state["groups"]["深圳_shenzhen|旅游"]
        assert len(group["active"]) == 1 and group["next_up"] in group["waiting"]
        chosen = next(t for t in slot_tasks if t["email"] == group["next_up"])
        assert slot_allows_login(chosen)[0] is True
        for other in (t for t in slot_tasks
                      if t["email"] != group["next_up"] and t["email"] not in group["active"]):
            assert slot_allows_login(other)[0] is False
        slot_mark_active(chosen, chosen["email"])
        assert group["full"] is True and group["next_up"] is None
    finally:
        globals()["ONLINE_LIMITS"] = saved_limits
        globals()["ONLINE_LIMIT_DEFAULT"] = saved_default
        globals()["SESSION_FILE"] = saved_slot_session
        slot_session.unlink(missing_ok=True)
        refresh_account_slots([])

    # 配额：查询间隔、每日上限、每次登录上限、跨天/重登重置
    state = {"accounts": {}}
    email = "query@example.com"
    assert account_quota(state, email)[0] is True
    saved_quota_session = globals()["SESSION_FILE"]
    quota_session = BRANCH_DIR / ".query-session.quota.json"
    globals()["SESSION_FILE"] = quota_session
    try:
        save_session(MAIN.TLScontactProtocol(), email, "850999")  # 模拟一次真实登录
        assert login_window_start(email) > 0
        mark_queried(state, email)
        assert account_quota(state, email)[0] is False  # 查询间隔 360s
        for _ in range(MAX_QUERIES_PER_LOGIN - 1):
            mark_queried(state, email)
        state["accounts"][email]["last_query_at"] = 0  # 忽略间隔，只测次数
        state["accounts"][email]["daily_count"] = 1    # 避免先撞当日上限
        allowed, reason = account_quota(state, email)
        assert allowed is False and "本次登录" in reason
        assert state["accounts"][email]["lifecycle_count"] == MAX_QUERIES_PER_LOGIN
        # 登录窗口过期 = 重新登录：本次登录计数重置
        payload = json.loads(quota_session.read_text(encoding="utf-8"))
        payload["accounts"][email]["saved_at"] = (
            datetime.now(BEIJING) - timedelta(seconds=LOGIN_TTL_SECONDS + 10)
        ).isoformat()
        quota_session.write_text(json.dumps(payload), encoding="utf-8")
        mark_queried(state, email)
        assert state["accounts"][email]["lifecycle_count"] == 1
        # 每日上限与跨天重置
        state["accounts"][email]["last_query_at"] = 0
        state["accounts"][email]["daily_count"] = MAX_DAILY_QUERIES_PER_ACCOUNT
        allowed, reason = account_quota(state, email)
        assert allowed is False and "当日" in reason
        state["accounts"][email]["day"] = "2000-01-01"
        assert account_quota(state, email)[0] is True
    finally:
        globals()["SESSION_FILE"] = saved_quota_session
        quota_session.unlink(missing_ok=True)

    class _Session:
        def post(self, *args, **kwargs):
            return MAIN._MockResponse([record], text=json.dumps([record], ensure_ascii=False))

    class _Server:
        timeout = 10
        session = _Session()

        def _unwrap_records(self, payload):
            return MAIN.ServerBridge._unwrap_records(payload)

        def _json_or_text(self, response):
            return MAIN.ServerBridge._json_or_text(response)

    fetched, fetch = fetch_task_group(_Server())
    assert len(fetched) == 1 and fetch["stop_reason"] == "batch_endpoint_complete"

    # --- 法国同款：中心+类型匹配、时段命中、选时段、VIP 过滤 ---
    same_group = normalize_task({**record, "id": 9002, "bookEmail": "other@example.com"})
    other_group = normalize_task({**record, "id": 9003, "center": "广州_guangzhou"})
    assert task_match_key(task) == task_match_key(same_group)
    assert task_match_key(task) != task_match_key(other_group)
    assert task_matches_slots(same_group, slots) is True
    assert task_matches_slots(other_group, slots) is True  # 只看日期/时间；中心不同由 match_key 拦截
    assert select_slot(task, slots) == "2027-01-25_14:00_standard"
    vip_task = normalize_task({**record, "id": 9004, "isAcceptVip": "2"})
    assert task_accepts_slot_type(vip_task, slots[1]) is True
    assert task_accepts_slot_type(vip_task, slots[2]) is False

    # --- 登录态复用：第二次调用不再登录 ---
    login_calls: list[str] = []
    fake_protocol = object()
    saved_runtime = _ACCOUNT_RUNTIMES.copy()
    saved_login = globals()["account_runtime"]
    try:
        _ACCOUNT_RUNTIMES.clear()
        def fake_runtime(t, s, c):
            key = t["email"].casefold()
            cached = _ACCOUNT_RUNTIMES.get(key)
            if cached:
                return cached["protocol"], cached["application_id"], True
            login_calls.append(t["email"])
            _ACCOUNT_RUNTIMES[key] = {"protocol": fake_protocol, "application_id": "850999",
                                     "created_at": time.time()}
            return fake_protocol, "850999", False
        globals()["account_runtime"] = fake_runtime
        assert account_runtime(task, _Server(), None)[2] is False
        assert account_runtime(task, _Server(), None)[2] is True
        assert login_calls == ["query@example.com"]
    finally:
        globals()["account_runtime"] = saved_login
        _ACCOUNT_RUNTIMES.clear()
        _ACCOUNT_RUNTIMES.update(saved_runtime)

    # --- 同组联动 + 预约回写（全 mock，零真实请求）---
    class _ActionResult:
        http_status = 200
        payload = {"status": "OK"}
        raw_response = '1:{"status":"OK","body":{"redirectTo":"/workflow/application-summary/x/850999"}}'

    class _Protocol:
        def query_available_slots(self, issuer, app_id):
            return [dict(item, slot=slot_value(item)) for item in slots]

        def book_appointment(self, *args, **kwargs):
            return _ActionResult()

        def proceed_pay_later(self, *args, **kwargs):
            return _ActionResult()

    updates: list[dict[str, Any]] = []
    class _WriteServer:
        def update(self, record_id, **fields):
            updates.append({"id": record_id, **fields})
            return {"code": 200}

    saved_dry_run = globals()["DRY_RUN"]
    globals()["account_runtime"] = lambda t, s, c, **kw: (_Protocol(), "850999", True)
    globals()["DRY_RUN"] = False
    try:
        booking = book_task(task, "2027-01-25_14:00_standard", _Protocol(), "850999", _WriteServer())
        drain_side_effects()  # 状态回写由单后台 worker 执行，取报告前等待完成
        assert booking["book_status"] == "ok" and booking["pay_later"] == "OK"
        assert booking["write_back_status"] == "ok"
        assert updates[-1]["bookStatue"] == BOOK_STATUS and updates[-1]["officeTime"] == "2027-01-25"
        assert updates[-1]["visaTextStatus"] == "预约成功"
        matched_for_trigger = [dict(item, slot=slot_value(item)) for item in slots]
        triggered: set[str] = set()
        linked = trigger_matching_tasks(
            task, matched_for_trigger, [task, same_group, other_group], triggered,
            server=_WriteServer(), coordinator=None, state={"accounts": {}},
        )
        assert len(linked) == 1 and linked[0]["task_id"] == "nl_query_9002"
        assert linked[0]["book_status"] == "ok" and linked[0]["login_reused"] is True
        assert linked[0]["triggered_by"] == "nl_query_9001"
        assert "nl_query_9003" not in triggered  # 中心不同，不联动
        assert trigger_matching_tasks(task, matched_for_trigger, [task, same_group], triggered,
                                      server=_WriteServer(), coordinator=None,
                                      state={"accounts": {}}) == []  # 不重复触发
    finally:
        globals()["account_runtime"] = saved_login
        globals()["DRY_RUN"] = saved_dry_run

    # --- 离线跑完整一轮（预约关闭，验证非成功状态不回写服务器）---
    saved = {
        name: globals()[name] for name in
        ("fetch_task_group", "query_task_dates", "write_report", "read_state", "save_state",
         "WRITE_BACK", "WRITE_BACK_QUERY", "BOOKING_ENABLED")
    }
    saved_main_active = MAIN.group_active_now
    saved_update = MAIN.ServerBridge.update
    cycle_updates: list[dict[str, Any]] = []
    try:
        globals()["fetch_task_group"] = lambda server: ([record], fetch)
        globals()["query_task_dates"] = lambda task, server, coordinator: {
            "task_id": task["task_id"], "record_id": task["record_id"],
            "email": task["email"], "group": task["group"], "task_area": task["task_area"],
            "booking_window": task["booking_window"], "query_status": "ok",
            "query_date": "2027-01-25",
            "available_dates": [{"date": "2027-01-25", "times": ["14:00"], "labels": ["standard"]}],
        }
        globals()["write_report"] = lambda report: Path("offline-report.json")
        globals()["read_state"] = lambda: {"accounts": {}}
        globals()["save_state"] = lambda state: None
        globals()["WRITE_BACK"] = True
        globals()["WRITE_BACK_QUERY"] = False
        globals()["BOOKING_ENABLED"] = False
        MAIN.group_active_now = lambda group: True
        MAIN.ServerBridge.update = lambda self, record_id, **fields: cycle_updates.append(
            {"id": record_id, **fields}
        ) or {"code": 200}
        report = run_cycle()
        assert report["mode"] == "query-and-book" and report["booking_disabled"] is True
        group_report = report["task_groups"][0]
        assert group_report["task_area"] == "深圳_shenzhen"
        result = group_report["results"][0]
        assert result["query_date"] == "2027-01-25"
        assert result["write_back_status"].startswith("skipped")
        assert "write_back" not in result
        assert len(cycle_updates) == 0, "只有预约成功才能调用 /auto/auto/edit"
        # 兼容开关打开时才恢复查询摘要回写（默认已关闭）
        globals()["WRITE_BACK_QUERY"] = True
        run_cycle()
        assert len(cycle_updates) == 1 and "bookStatue" not in cycle_updates[0]
        assert "2027-01-25" in cycle_updates[0]["visaTextStatus"]
    finally:
        for name, value in saved.items():
            globals()[name] = value
        MAIN.group_active_now = saved_main_active
        MAIN.ServerBridge.update = saved_update

    # --- 失败分类 / 分级冷却 / 落盘去重 / pay_later 校验 / 联动限量并发 ---
    assert classify_failure("getaddrinfo failed / DNS") == "network"
    assert classify_failure("429 Too Many Requests") == "rate_limit"
    assert classify_failure("otp_login_failed") == "login"
    assert classify_failure("手机号已被占用") == "business"
    assert classify_failure("something else") == "unknown"
    category, seconds = set_failure_cooldown("cooldown@example.com", "getaddrinfo failed")
    assert category == "network" and seconds == COOLDOWN_SECONDS["network"]
    assert account_cooldown_remaining("cooldown@example.com") > 0
    assert "cooldown@example.com" in read_dedupe()["cooldowns"], "冷却必须落盘，重启不清零"
    assert reserve_booking_attempt("nl_query_9201") is True
    assert reserve_booking_attempt("nl_query_9201") is False, "同一任务不能并发预留两次"
    mark_booking_success("nl_query_9201")
    assert task_booked("nl_query_9201") is True
    assert reserve_booking_attempt("nl_query_9201") is False
    assert reserve_booking_attempt("nl_query_9202") is True
    release_booking_attempt("nl_query_9202")
    assert reserve_booking_attempt("nl_query_9202") is True
    release_booking_attempt("nl_query_9202")

    class _PayLaterFailed(_ActionResult):
        payload = {"status": "FAILED"}

    class _ProtocolPayLaterFailed(_Protocol):
        def proceed_pay_later(self, *args, **kwargs):
            return _PayLaterFailed()

    updates_before = len(updates)
    paid = book_task(
        normalize_task({**record, "id": 9203, "bookEmail": "paylater@example.com"}),
        "2027-01-25_14:00_standard", _ProtocolPayLaterFailed(), "850999", _WriteServer(),
    )
    drain_side_effects()
    assert paid["book_status"] == "failed" and "pay_later 未确认" in paid["error"]
    assert len(updates) == updates_before, "pay_later 失败绝不写服务端成功状态"
    assert not task_booked("nl_query_9203")
    assert book_task({**task, "task_id": "nl_query_9999"}, "2027-01-25_14:00_standard",
                     _Protocol(), "850999", _WriteServer())["book_status"] == "failed", \
        "task_id 与 record_id 不一致必须拒绝回写"

    saved_mm, saved_mc = globals()["MATCH_MAX_TASKS"], globals()["MATCH_CONCURRENCY"]
    saved_allows, saved_conc_runtime = globals()["dispatch_allows"], globals()["account_runtime"]
    globals()["MATCH_MAX_TASKS"] = 2
    globals()["MATCH_CONCURRENCY"] = 2
    globals()["dispatch_allows"] = lambda email: True
    MATCH_BUDGET["used"] = 0

    class _ConcurrentProtocol(_Protocol):
        active = 0
        peak = 0
        lock = threading.Lock()

        def query_available_slots(self, issuer, app_id):
            with _ConcurrentProtocol.lock:
                _ConcurrentProtocol.active += 1
                _ConcurrentProtocol.peak = max(_ConcurrentProtocol.peak, _ConcurrentProtocol.active)
            try:
                time.sleep(0.05)  # 让两个任务的查询重叠，验证真实并发
                return super().query_available_slots(issuer, app_id)
            finally:
                with _ConcurrentProtocol.lock:
                    _ConcurrentProtocol.active -= 1

    globals()["account_runtime"] = lambda t, s, c, **kw: (_ConcurrentProtocol(), "850999", True)
    try:
        cands = [normalize_task({**record, "id": 9210 + i, "bookEmail": f"c{i}@x.com"})
                 for i in range(3)]
        linked = trigger_matching_tasks(
            task, matched_for_trigger, [task] + cands, set(),
            server=_WriteServer(), coordinator=None, state={"accounts": {}},
        )
        drain_side_effects()
        assert len(linked) == 2, "每轮联动任务数受 HELAN_QUERY_MATCH_MAX_TASKS 限制"
        assert MATCH_BUDGET["used"] == 2
        assert _ConcurrentProtocol.peak >= 2, "命中任务按 HELAN_QUERY_MATCH_CONCURRENCY 并发"
        assert all(row["book_status"] == "ok" for row in linked)
        assert trigger_matching_tasks(
            task, matched_for_trigger, [task] + cands, set(),
            server=_WriteServer(), coordinator=None, state={"accounts": {}},
        ) == [], "本轮联动额度用尽后不再触发"
    finally:
        globals()["MATCH_MAX_TASKS"], globals()["MATCH_CONCURRENCY"] = saved_mm, saved_mc
        globals()["dispatch_allows"], globals()["account_runtime"] = saved_allows, saved_conc_runtime
    MATCH_BUDGET["used"] = 0

    # --- 双进程租约锁：竞争时跳过、僵死锁可接管、退出时释放 ---
    saved_lock_enabled, saved_lock_file = globals()["PROCESS_LOCK_ENABLED"], globals()["PROCESS_LOCK_FILE"]
    test_lock = BRANCH_DIR / ".helan-process.selftest.lock"
    globals()["PROCESS_LOCK_ENABLED"] = True
    globals()["PROCESS_LOCK_FILE"] = test_lock
    try:
        assert acquire_process_lock("selftest") is True and test_lock.is_file()
        assert acquire_process_lock("selftest") is True  # 同进程可重入续租
        test_lock.write_text(json.dumps({"pid": 999999, "owner": "other", "at": time.time()}),
                             encoding="utf-8")
        _PROCESS_LOCK_OWNED["owner"] = ""
        assert acquire_process_lock("selftest") is False, "对方持锁时本轮必须跳过"
        test_lock.write_text(json.dumps({"pid": 999999, "owner": "other",
                                         "at": time.time() - PROCESS_LOCK_TTL - 1}), encoding="utf-8")
        assert acquire_process_lock("selftest") is True, "过期的僵死租约可接管"
        release_process_lock()
        assert not test_lock.exists()
    finally:
        globals()["PROCESS_LOCK_ENABLED"], globals()["PROCESS_LOCK_FILE"] = saved_lock_enabled, saved_lock_file
        test_lock.unlink(missing_ok=True)
        release_process_lock()

    # --- 跨进程磁盘会话：不发 OTP、不刷新 20 分钟 TTL、过期后需重登 ---
    saved_session_file = globals()["SESSION_FILE"]
    saved_ttl = globals()["LOGIN_TTL_SECONDS"]
    saved_runtimes = _ACCOUNT_RUNTIMES.copy()
    tmp_session = BRANCH_DIR / ".query-session.selftest.json"
    try:
        globals()["SESSION_FILE"] = tmp_session
        _ACCOUNT_RUNTIMES.clear()
        save_session(MAIN.TLScontactProtocol(), "disk@example.com", "850999")
        first_saved = json.loads(tmp_session.read_text(encoding="utf-8")) \
            ["accounts"]["disk@example.com"]["saved_at"]

        class _NoLogin:
            def login_with_mail_otp(self, *args, **kwargs):
                raise AssertionError("磁盘会话有效期内不应触发 OTP 登录")

        disk_task = normalize_task({**record, "bookEmail": "disk@example.com"})
        _, app_id, reused = account_runtime(disk_task, None, _NoLogin())
        assert reused is True and app_id == "850999"
        second_saved = json.loads(tmp_session.read_text(encoding="utf-8")) \
            ["accounts"]["disk@example.com"]["saved_at"]
        assert first_saved == second_saved, "复用会话不能把 20 分钟 TTL 变成滑动续期"
        globals()["LOGIN_TTL_SECONDS"] = 0
        assert load_session(MAIN.TLScontactProtocol(), "disk@example.com")[0] is False
    finally:
        globals()["SESSION_FILE"] = saved_session_file
        globals()["LOGIN_TTL_SECONDS"] = saved_ttl
        _ACCOUNT_RUNTIMES.clear()
        _ACCOUNT_RUNTIMES.update(saved_runtimes)
        tmp_session.unlink(missing_ok=True)

    # --- 会话失效立即结束当前任务（不重登/不等 TTL）+ 每轮只登 1 个账户 ---
    saved_file = globals()["SESSION_FILE"]
    saved_budget = dict(_LOGIN_BUDGET)
    saved_probe = globals()["probe_session"]
    saved_runtime_fn = globals()["account_runtime"]
    saved_runtimes2 = _ACCOUNT_RUNTIMES.copy()
    tmp_fail = BRANCH_DIR / ".query-session.failfast.json"
    try:
        globals()["SESSION_FILE"] = tmp_fail
        _ACCOUNT_RUNTIMES.clear()
        _LOGIN_BUDGET["used"] = 0
        save_session(MAIN.TLScontactProtocol(), "expired@example.com", "850777")

        class _ExpiredProtocol:
            def query_available_slots(self, issuer, app_id):
                raise RuntimeError("appointmentWeeks not found in booking page")

        globals()["account_runtime"] = lambda task, server, coordinator: (
            _ExpiredProtocol(), "850777", True)
        globals()["probe_session"] = lambda protocol, issuer, app_id: "expired"
        failed = query_task_dates(
            normalize_task({**record, "bookEmail": "expired@example.com"}), None, None)
        assert failed["query_status"] == "session_expired"
        assert "expired@example.com" not in _read_sessions()["accounts"]
        assert _LOGIN_BUDGET["used"] == 0, "会话失效不应触发重登"

        # DNS/网络抖动探测不了时不得误删有效会话，留到下一轮循环重试
        save_session(MAIN.TLScontactProtocol(), "expired@example.com", "850777")
        globals()["probe_session"] = lambda protocol, issuer, app_id: "unknown"
        network_failed = query_task_dates(
            normalize_task({**record, "bookEmail": "expired@example.com"}), None, None)
        assert network_failed["query_status"] == "query_failed"
        assert "expired@example.com" in _read_sessions()["accounts"], \
            "网络抖动不能清掉有效会话"

        class _Coordinator:
            calls = 0

            def login_with_mail_otp(self, *args, **kwargs):
                self.calls += 1
                verify = type("V", (), {"raw_response":
                    '1:{"status":"OK","body":{"redirectTo":"/workflow/application-summary/cnSZX2nl/850888"}}'})
                return {"verify": verify()}

        globals()["account_runtime"] = saved_runtime_fn
        refresh_account_slots([])  # 本段只测登录额度，隔离账户槽位
        coordinator = _Coordinator()
        first = normalize_task({**record, "id": 9101, "bookEmail": "new1@example.com"})
        _, app_id, _ = account_runtime(first, None, coordinator)
        assert coordinator.calls == 1 and _LOGIN_BUDGET["used"] == 1 and app_id == "850888"
        second = normalize_task({**record, "id": 9102, "bookEmail": "new2@example.com"})
        try:
            account_runtime(second, None, _Coordinator())
            raise AssertionError("本轮第二个账户不应登录")
        except RuntimeError as exc:
            assert "登录额度已用尽" in str(exc)
        assert _LOGIN_BUDGET["used"] == 1
    finally:
        globals()["SESSION_FILE"] = saved_file
        globals()["probe_session"] = saved_probe
        globals()["account_runtime"] = saved_runtime_fn
        _LOGIN_BUDGET.update(saved_budget)
        _ACCOUNT_RUNTIMES.clear()
        _ACCOUNT_RUNTIMES.update(saved_runtimes2)
        tmp_fail.unlink(missing_ok=True)

    # 查询结果必须保留「接口查到的全部日期」，窗口过滤结果只用于预约
    saved_probe_runtime = globals()["account_runtime"]
    globals()["account_runtime"] = lambda t, s, c, **kw: (_Protocol(), "850999", True)
    try:
        probed = query_task_dates(task, None, None)
    finally:
        globals()["account_runtime"] = saved_probe_runtime
    assert probed["api_earliest_date"] == "2027-01-25"
    assert [d["date"] for d in probed["api_available_dates"]] == \
        ["2027-01-25", "2027-01-26", "2027-01-30"]
    assert [d["date"] for d in probed["available_dates"]] == ["2027-01-25", "2027-01-26"]

    # 通知断言：每次查到日期都要带「最早日期 + 对应中心」
    assert len(sent_messages) >= 2, "离线整轮的联动自查 + 主任务都应推企业微信"
    assert any("中心：深圳_shenzhen" in m and "最早可约日期：2027-01-25" in m
               for m in sent_messages)
    assert any("该日时段：14:00" in m for m in sent_messages)
    # 窗口内 0 天、接口查到日期时，仍必须推「接口最早日期 + 中心」
    outside_window = {
        "task_area": "广州_guangzhou", "record_id": "1953", "email": "fanxia7641@163.com",
        "booking_window": ["2026-12-25", "2026-12-25", "19:56", "19:56"],
        "api_available_dates": [{"date": "2027-01-19", "times": ["15:00"], "labels": [""]}],
        "available_dates": [], "total_slots": 198, "matched_slots": 0,
    }
    before = len(sent_messages)
    assert notify_query_result(outside_window)["sent"] is True
    assert len(sent_messages) == before + 1
    outside_message = sent_messages[-1]
    assert "中心：广州_guangzhou" in outside_message
    assert "最早可约日期：2027-01-19" in outside_message
    assert "接口可约：1 天 / 198 个时段" in outside_message
    assert "窗口内可约：0 天 / 0 个时段" in outside_message
    assert "不在本任务窗口内，本轮不预约" in outside_message
    assert notify_query_result({
        "available_dates": [], "api_available_dates": [],
    })["reason"] == "no_available_date"

    # 按「中心 + 类型」日期基准去重：日期变化（提前/后移）才替换并提醒，相同静默
    baseline_state = {"accounts": {}}
    sz_base = {
        "match_key": ["深圳_shenzhen", "旅游"],
        "task_area": "深圳_shenzhen", "record_id": "1956",
        "email": "geyindun55381@163.com",
        "api_available_dates": [{"date": "2027-01-13", "times": ["10:00"]}],
        "available_dates": [],
    }
    before = len(sent_messages)
    first = notify_query_result(dict(sz_base), state=baseline_state)
    assert first["sent"] is True and first["direction"] == "first"
    assert len(sent_messages) == before + 1
    assert baseline_state["date_baselines"]["深圳_shenzhen|旅游"]["date"] == "2027-01-13"
    same = notify_query_result(dict(sz_base), state=baseline_state)
    assert same["sent"] is False and same["reason"] == "unchanged"
    assert len(sent_messages) == before + 1
    empty = notify_query_result(
        {**sz_base, "api_available_dates": [], "available_dates": []},
        state=baseline_state,
    )
    assert empty["sent"] is False and empty["reason"] == "no_available_date"
    assert baseline_state["date_baselines"]["深圳_shenzhen|旅游"]["date"] == "2027-01-13"
    earlier = notify_query_result(
        {**sz_base, "api_available_dates": [{"date": "2027-01-11", "times": ["09:00"]}]},
        state=baseline_state,
    )
    assert earlier["sent"] is True and earlier["direction"] == "earlier"
    assert "2027-01-13 → 2027-01-11（提前）" in sent_messages[-1]
    assert baseline_state["date_baselines"]["深圳_shenzhen|旅游"]["date"] == "2027-01-11"
    later = notify_query_result(
        {**sz_base, "api_available_dates": [{"date": "2027-01-16", "times": ["09:00"]}]},
        state=baseline_state,
    )
    assert later["sent"] is True and later["direction"] == "later"
    assert "2027-01-11 → 2027-01-16（后移）" in sent_messages[-1]
    assert baseline_state["date_baselines"]["深圳_shenzhen|旅游"]["date"] == "2027-01-16"
    gz_first = notify_query_result(
        {**sz_base, "match_key": ["广州_guangzhou", "旅游"], "task_area": "广州_guangzhou"},
        state=baseline_state,
    )
    assert gz_first["sent"] is True and gz_first["match_key"] == "广州_guangzhou|旅游"
    assert baseline_state["date_baselines"]["深圳_shenzhen|旅游"]["date"] == "2027-01-16"
    assert baseline_state["date_baselines"]["广州_guangzhou|旅游"]["date"] == "2027-01-13"

    # 真实命中：只有窗口内 available_dates 非空才推送到命中专用群
    assert any("【交流程 · 真实命中】" in m or "同组联动命中" in m for m in sent_messages), \
        "离线整轮主任务窗口内有日期，应产生命中通知"
    hit_result = {
        "task_area": "深圳_shenzhen", "record_id": "9001", "email": "query@example.com",
        "booking_window": ["2027-01-25", "2027-01-29", "03:00", "19:00"],
        "available_dates": [{"date": "2027-01-25", "times": ["14:00"], "labels": [""]}],
        "matched_slots": 1,
        "booking": {"book_status": "ok", "slot": "2027-01-25_14:00_"},
    }
    before = len(sent_messages)
    assert notify_hit_result(hit_result)["sent"] is True
    assert len(sent_messages) == before + 1
    hit_message = sent_messages[-1]
    assert "【交流程 · 真实命中】" in hit_message
    assert "中心：深圳_shenzhen" in hit_message and "命中日期：2027-01-25" in hit_message
    assert "该日时段：14:00" in hit_message and "预约结果：预约成功" in hit_message
    assert "预约时段：2027-01-25_14:00_" in hit_message
    assert sent_targets[-1] == HIT_WEBHOOK, "命中通知必须发到命中专用群"
    assert notify_hit_result({**hit_result, "available_dates": []})["reason"] == "no_hit_date"
    globals()["wechat_send"] = saved_send

    # --- 常驻循环：活跃时段判断、单轮异常不终止、按配置轮数退出 ---
    saved_ranges = globals()["LOOP_ACTIVE_RANGES"]
    try:
        assert parse_active_ranges("07:00-23:00") == [(420, 1380)]
        assert parse_active_ranges("") == [(0, 1440)]
        globals()["LOOP_ACTIVE_RANGES"] = parse_active_ranges("07:00-23:00,22:00-02:00")
        now = datetime(2026, 12, 25, 20, 35, tzinfo=BEIJING)
        assert loop_now_active(now) is True
        assert loop_now_active(now.replace(hour=6, minute=59)) is False
        assert loop_now_active(now.replace(hour=23, minute=30)) is True  # 跨零点窗口
        globals()["LOOP_ACTIVE_RANGES"] = [(0, 1440)]
        loop_calls: list[str] = []

        def fake_cycle():
            loop_calls.append("cycle")
            if len(loop_calls) == 1:
                raise RuntimeError("模拟单轮网络异常")
            return {"report_path": "offline-loop.json", "mode": "query-and-book",
                    "booking_disabled": False, "dry_run": False,
                    "task_group_count": 0, "task_groups": []}

        done = run_loop(max_cycles=2, sleeper=lambda seconds: None, cycle_fn=fake_cycle)
        assert done == 2 and len(loop_calls) == 3, "单轮异常不能终止常驻循环"
    finally:
        globals()["LOOP_ACTIVE_RANGES"] = saved_ranges

    single_report = {"task_groups": [{
        "task_area": "深圳_shenzhen",
        "results": [
            {"task_id": "nl_1952", "query_status": "no_appointment_weeks",
             "api_earliest_date": "", "match_key": ["深圳_shenzhen", "旅游"]},
            {"task_id": "nl_1956", "query_status": "ok",
             "api_earliest_date": "2027-01-13",
             "match_key": ["深圳_shenzhen", "旅游"]},
        ],
        "triggered_results": [],
    }]}
    line = format_earliest_line(single_report)
    assert "深圳_shenzhen|旅游=2027-01-13" in line, "应输出本轮实际查到的中心+类型日期"
    assert "广州" not in line, "不应带出其他中心的历史基准"
    assert format_earliest_line({"task_groups": []}) == "", "本轮无查询结果应静默"

    # --- 查到的日期触发联动：全量触发源 / 命中优先放行 / 数量与并发限制 ---
    globals()["wechat_send"] = _collect
    saved_match = {
        name: globals()[name] for name in (
            "MATCH_TRIGGER", "MATCH_BYPASS_SCHEDULE", "MATCH_MAX_TASKS", "MATCH_CONCURRENCY",
            "trigger_matching_tasks", "dispatch_allows", "account_runtime", "fetch_task_group",
            "query_task_dates", "write_report", "read_state", "save_state", "BOOKING_ENABLED",
        )
    }
    saved_group_active, saved_update = MAIN.group_active_now, MAIN.ServerBridge.update
    saved_slot_state = dict(_SLOT_STATE["groups"])
    saved_budget = _LOGIN_BUDGET["used"]
    all_slots_fixture = [dict(item, slot=slot_value(item)) for item in slots]
    matched_fixture = [item for item in all_slots_fixture if item["day"] == "2027-01-25"]
    captured: list[dict[str, Any]] = []

    def _capture_trigger(source, trigger_slots, tasks, triggered, **kwargs):
        captured.append({"slots": trigger_slots, "bypass": kwargs.get("bypass_schedule"),
                         "trigger": globals()["MATCH_TRIGGER"]})
        return []

    try:
        globals()["account_runtime"] = lambda t, s, c, **kw: (_Protocol(), "850999", True)
        queried = query_task_dates(task, None, None)
        assert queried["query_status"] == "ok"
        assert len(queried["_all_slots"]) == len(slots), "查询必须保留接口全量日期作为联动触发源"
        assert len(queried["_matched_slots"]) == 2, "本任务窗口过滤不受影响"

        globals()["fetch_task_group"] = lambda server: ([record], fetch)
        globals()["query_task_dates"] = lambda t, s, c: {
            "task_id": t["task_id"], "record_id": t["record_id"], "email": t["email"],
            "group": t["group"], "task_area": t["task_area"],
            "booking_window": t["booking_window"], "query_status": "ok",
            "available_dates": [], "query_date": "",
            "_matched_slots": matched_fixture, "_all_slots": all_slots_fixture,
        }
        globals()["trigger_matching_tasks"] = _capture_trigger
        globals()["write_report"] = lambda report: Path("offline-report.json")
        globals()["read_state"] = lambda: {"accounts": {}}
        globals()["save_state"] = lambda state: None
        globals()["BOOKING_ENABLED"] = False
        MAIN.group_active_now = lambda group: True
        MAIN.ServerBridge.update = lambda self, rid, **fields: {"code": 200}
        globals()["MATCH_MAX_TASKS"], globals()["MATCH_CONCURRENCY"] = 2, 2
        globals()["MATCH_BYPASS_SCHEDULE"] = True
        globals()["MATCH_TRIGGER"] = "all_dates"
        rep = run_cycle()
        assert rep["match_trigger"] == "all_dates" and rep["match_bypass_schedule"] is True
        assert len(captured) == 1 and captured[0]["bypass"] is True
        assert len(captured[0]["slots"]) == len(all_slots_fixture), "联动必须用接口全量日期匹配"
        assert any(s["day"] == "2027-01-30" for s in captured[0]["slots"]), "窗口外日期也要参与匹配"
        globals()["MATCH_TRIGGER"] = "own_window"
        run_cycle()
        assert sorted({s["day"] for s in captured[-1]["slots"]}) == ["2027-01-25"], \
            "own_window 应退回源任务窗口内命中时段"
        assert len(captured[-1]["slots"]) == len(matched_fixture)
        globals()["MATCH_TRIGGER"] = "all_dates"

        # 命中任务不再被分散调度/满槽/单轮登录额度拦截，只受数量 + 并发限制
        globals()["trigger_matching_tasks"] = saved_match["trigger_matching_tasks"]
        globals()["BOOKING_ENABLED"] = True
        globals()["dispatch_allows"] = lambda email: False
        _SLOT_STATE["groups"] = {"深圳_shenzhen|旅游": {
            "center": "深圳_shenzhen", "type": "旅游", "limit": 1,
            "accounts": ["query@example.com"], "active": ["query@example.com"],
            "waiting": [], "next_up": None, "full": True,
        }}
        _LOGIN_BUDGET["used"] = LOGINS_PER_CYCLE
        bypass_seen: list[bool] = []

        def _bypass_runtime(t, s, c, **kw):
            bypass_seen.append(kw.get("bypass_dispatch") is True)
            return (_ConcurrentProtocol(), "850999", True)

        globals()["account_runtime"] = _bypass_runtime
        MATCH_BUDGET["used"] = 0
        _ConcurrentProtocol.peak = 0
        cands = [normalize_task({**record, "id": 9301 + i, "bookEmail": f"m{i}@x.com"})
                 for i in range(3)]
        linked = trigger_matching_tasks(
            task, all_slots_fixture, [task] + cands, set(),
            server=_WriteServer(), coordinator=None, state={"accounts": {}},
            bypass_schedule=True,
        )
        drain_side_effects()
        assert len(linked) == 2, "命中任务数受 HELAN_QUERY_MATCH_MAX_TASKS 限制"
        assert all(x["book_status"] == "ok" for x in linked), "命中任务必须真正执行"
        assert all(x.get("schedule_bypassed") for x in linked)
        assert len(bypass_seen) == 2 and all(bypass_seen), "联动登录必须豁免调度与槽位"
        assert _ConcurrentProtocol.peak >= 2 and MATCH_BUDGET["used"] == 2, "并发按配置上限执行"
        MATCH_BUDGET["used"] = 0
        old = trigger_matching_tasks(
            task, all_slots_fixture, [task] + cands, set(),
            server=_WriteServer(), coordinator=None, state={"accounts": {}},
            bypass_schedule=False,
        )
        assert old and all(x["book_status"] == "deferred" for x in old), \
            "关闭放行开关时仍按分散调度拦截"
    finally:
        for name, value in saved_match.items():
            globals()[name] = value
        MAIN.group_active_now, MAIN.ServerBridge.update = saved_group_active, saved_update
        _SLOT_STATE["groups"] = saved_slot_state
        _LOGIN_BUDGET["used"] = saved_budget
        MATCH_BUDGET["used"] = 0
        globals()["wechat_send"] = saved_send
    drain_side_effects()
    globals()["DEDUPE_FILE"] = saved_dedupe_file
    globals()["PROCESS_LOCK_ENABLED"] = saved_process_lock
    selftest_dedupe.unlink(missing_ok=True)
    selftest_dedupe.with_suffix(selftest_dedupe.suffix + ".tmp").unlink(missing_ok=True)
    release_process_lock()
    return {
        "ok": True,
        "branch": "query-dates",
        "mode": "query-and-book",
        "task_group": "get1 batch -> execution group by center/type",
        "query_date": "bookDatetimeStart/End date array + daily window filter",
        "login_reuse": "20-minute runtime cache; no OTP for already logged-in accounts",
        "slot_trigger": "same center + type, task_matches_slots -> login (or reuse) -> book",
        "booking_enabled": BOOKING_ENABLED,
        "write_back_fields": WRITE_FIELDS,
        "wechat_notify": WECHAT_NOTIFY,
        "wechat_messages_built": len(sent_messages),
        "live_tlscontact_calls": 0,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="荷兰交流程分支（查询日期 + 同组匹配预约）")
    parser.add_argument("command", nargs="?", default="loop",
                        choices=("cycle", "loop", "groups", "self-test", "notify-test", "hit-test"))
    args = parser.parse_args()
    if args.command == "hit-test":
        # 只往「真实命中」专用群发一条自检消息，不查业务库、不登录、不预约
        message = "\n".join([
            "【交流程 · 命中通知自检】",
            "中心：深圳_shenzhen（示例）",
            "命中日期：2027-01-25（示例）",
            f"时间：{datetime.now(BEIJING):%Y-%m-%d %H:%M:%S}",
            "说明：仅验证命中专用机器人连通性，非真实查询结果。",
        ])
        print(json.dumps(wechat_send(
            message, webhook=HIT_WEBHOOK, tag="命中通知自检",
        ), ensure_ascii=False, indent=2))
        return
    if args.command == "notify-test":
        # 只往企业微信发一条自检消息，不查业务库、不登录、不预约
        message = "\n".join([
            "【交流程 · 通知自检】",
            "中心：深圳_shenzhen（示例）",
            "最早可约日期：2027-01-25（示例）",
            f"时间：{datetime.now(BEIJING):%Y-%m-%d %H:%M:%S}",
            "说明：仅验证机器人连通性，非真实查询结果。",
        ])
        print(json.dumps(wechat_send(message), ensure_ascii=False, indent=2))
        return
    if args.command == "self-test":
        ACCOUNT_PROXY_POOL.enabled = False  # 离线自检不启动真实 Mihomo 进程
        print(json.dumps(self_test(), ensure_ascii=False, indent=2))
        return
    if args.command == "groups":
        records, fetch = fetch_task_group(MAIN.ServerBridge())
        groups = group_tasks([normalize_task(record) for record in records])
        print(json.dumps({"fetch": fetch, "task_groups": [
            {k: v for k, v in group.items() if k != "tasks"} | {
                "task_ids": [task["task_id"] for task in group["tasks"]],
                "match_keys": [list(task_match_key(task)) for task in group["tasks"]]}
            for group in groups
        ]}, ensure_ascii=False, indent=2))
        return
    try:
        if args.command == "loop":
            run_loop()
            return
        report = run_cycle()
        line = format_earliest_line(report)
        if line:
            print(line)
    finally:
        release_process_lock()


if __name__ == "__main__":
    main()
