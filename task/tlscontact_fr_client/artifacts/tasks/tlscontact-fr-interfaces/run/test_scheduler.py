import importlib.util
import asyncio
import sys
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parent
SPEC = importlib.util.spec_from_file_location("tls_scheduler", ROOT / "pure_http_tlscontact.py")
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC.loader is not None
sys.modules[SPEC.name] = MODULE
SPEC.loader.exec_module(MODULE)

# 所有生命周期/计数/冷却状态隔离到临时目录，避免污染项目与跨次运行累积。
_TMP_STATE = Path(tempfile.mkdtemp(prefix="tls-test-state-"))
MODULE.ACCOUNT_LIFECYCLE_DIR = _TMP_STATE / "account_lifecycles"
MODULE.DAILY_QUERY_STATE_FILE = _TMP_STATE / "scheduler_daily_query_state.json"
MODULE.ACCOUNT_COOLDOWN_STATE_FILE = _TMP_STATE / "account_cooldowns.json"
REAL_TLS_CONTACT_HTTP = MODULE.TLSContactHTTP

payload = {
    "data": {
        "rows": [{
            "id": 17,
            "applicationSurname1": "[test@example.com](mailto:test@example.com)",
            "applicationName1": "Secret123",
            "bookDatetimeStart": "2026-12-01 15:45:00",
            "bookDatetimeEnd": "2026-12-02 16:15:00",
            "center": "法国_shenzhen",
            "type": "旅游",
            "isAcceptVip": "1",
            "createBy": "",
        }]
    }
}
records = MODULE.extract_records(payload)
assert len(records) == 1
assert MODULE.first_value(records[0], "applicationSurname1").startswith("[test@example.com]")


class FakeResponse:
    def raise_for_status(self):
        return None

    def json(self):
        return payload


original_post = MODULE.requests.post
MODULE.requests.post = lambda *args, **kwargs: FakeResponse()
try:
    tasks = asyncio.run(MODULE.fetch_booking_tasks())
finally:
    MODULE.requests.post = original_post
assert tasks == [{
    "task_id": "fr_17",
    "record_id": "17",
    "record": records[0],
    "email": "test@example.com",
    "password": "Secret123",
    "appointment_dates": ["2026-12-01", "2026-12-02"],
    "appointment_times": ["15:45", "16:00", "16:15"],
    "center": "法国_shenzhen",
    "appointment_type": "旅游",
    "is_accept_vip": "1",
    "create_by": "",
}]

matching_task = tasks[0]
assert MODULE.task_match_key(matching_task) == ("法国_shenzhen", "旅游")
assert MODULE.task_matches_slots(
    matching_task,
    [MODULE.Slot("2026-12-02", "16:00", "prime")],
)
assert not MODULE.task_matches_slots(
    matching_task,
    [MODULE.Slot("2026-12-03", "16:00", "prime")],
)
assert MODULE.task_accepts_slot_type(matching_task, MODULE.Slot("2026-12-02", "16:00", "prime"))
assert MODULE.task_accepts_slot_type(matching_task, MODULE.Slot("2026-12-02", "16:00", "standard"))
standard_only_task = {**matching_task, "record": {**matching_task["record"], "isAcceptVip": "2"}}
assert MODULE.task_accepts_slot_type(standard_only_task, MODULE.Slot("2026-12-02", "16:00", "standard"))
assert MODULE.task_accepts_slot_type(standard_only_task, MODULE.Slot("2026-12-28", "13:30", "default"))
assert not MODULE.task_accepts_slot_type(standard_only_task, MODULE.Slot("2026-12-02", "16:00", "prime"))


class FakeClient:
    login_count = 0

    def __init__(self, *args, **kwargs):
        self.cookies = []

    def import_browser_cookies(self, cookies):
        self.cookies = list(cookies)

    def import_browser_session(self, cf_state):
        self.cookies = list(cf_state.browser_cookies)
        self.headers = dict(cf_state.headers)

    def merge_cf_state(self, cf_state):
        retained = [c for c in self.cookies if not MODULE.is_cloudflare_cookie(c)]
        self.cookies = retained + [
            c for c in cf_state.browser_cookies if MODULE.is_cloudflare_cookie(c)
        ]

    def login(self, email, password):
        type(self).login_count += 1
        return ["123456"]


clock = [1000.0]
MODULE.time.monotonic = lambda: clock[0]
MODULE._PAUSED_ACCOUNTS.clear()
assert MODULE.pause_task_account(tasks[0])
assert MODULE.task_account_is_paused(tasks[0])
assert not MODULE.pause_task_account(tasks[0])
clock[0] += MODULE.PAUSED_ACCOUNT_TTL_SECONDS + 1
assert not MODULE.task_account_is_paused(tasks[0])
assert MODULE.task_account_key(tasks[0]) not in MODULE._PAUSED_ACCOUNTS

MODULE.TLSContactHTTP = FakeClient
MODULE._ACCOUNT_RUNTIMES.clear()
MODULE._ACCOUNT_ENVIRONMENTS.clear()
environment = MODULE.AccountEnvironment(
    email="test@example.com",
    debug_port=9320,
    profile_dir=ROOT / "test-profile",
    proxy="http://127.0.0.1:18080",
)
environment.cf_state = MODULE.CloudflareState(
    clearance="clearance",
    cf_bm="bm",
    user_agent="ua",
    browser_cookies=[{"name": "cf_clearance", "value": "clearance"}],
    created_at=clock[0],
    proxy=environment.proxy,
    debug_port=environment.debug_port,
)
MODULE._ACCOUNT_ENVIRONMENTS["test@example.com"] = environment
MODULE.refresh_cloudflare_state = lambda email, force=False: (
    MODULE._ACCOUNT_ENVIRONMENTS[email.casefold()],
    MODULE._ACCOUNT_ENVIRONMENTS[email.casefold()].cf_state,
)
task = {
    "task_id": "fr_17",
    "email": "test@example.com",
    "password": "Visa1288@",
    "create_by": "",
}
first = MODULE.get_account_runtime(task)
clock[0] += 60
second = MODULE.get_account_runtime(task)
assert first is second
assert FakeClient.login_count == 1

clock[0] += MODULE.LOGIN_TTL_SECONDS + 1
environment.cf_state.created_at = clock[0]
third = MODULE.get_account_runtime(task)
assert third is not second
assert FakeClient.login_count == 2

second_environment = MODULE.AccountEnvironment(
    email="other@example.com",
    debug_port=9321,
    profile_dir=ROOT / "other-profile",
    proxy="http://127.0.0.1:18081",
)
second_environment.cf_state = MODULE.CloudflareState(
    clearance="other-clearance",
    cf_bm="other-bm",
    user_agent="other-ua",
    browser_cookies=[{"name": "cf_clearance", "value": "other-clearance"}],
    created_at=clock[0],
    proxy=second_environment.proxy,
    debug_port=second_environment.debug_port,
)
MODULE._ACCOUNT_ENVIRONMENTS["other@example.com"] = second_environment
other = MODULE.get_account_runtime({
    "task_id": "fr_18",
    "email": "other@example.com",
    "password": "Visa1288@",
    "create_by": "",
})
assert other.environment is second_environment
assert other.client is not third.client
assert other.environment.proxy != third.environment.proxy
assert other.environment.debug_port != third.environment.debug_port


events = []


class FakeBookingClient:
    def slots(self, group_id, vac=MODULE.DEFAULT_VAC):
        events.append(("slots", vac))
        return [MODULE.Slot("2026-12-02", "16:00", "prime")]

    def add_prime_service(self, group_id, vac=MODULE.DEFAULT_VAC):
        events.append(("prime", vac))

    def book(self, group_id, slot, vac=MODULE.DEFAULT_VAC):
        events.append(("book", vac))
        return f"https://visas-fr.tlscontact.com/en-us/{group_id}/workflow/order-summary"

    def initialize_payment(self, order_url):
        events.append("payment")
        return "https://payment.visas-fr.tlscontact.com/checkout/123?lang=en-us&country=cn"

    def fliggy_qr(self, checkout_url, vac=MODULE.DEFAULT_VAC):
        events.append(("qr", vac))
        return "https://dm.feizhu.com/vfs/pay.html?id=TEST"


class FakeServer:
    def update_record(self, record_id, **fields):
        events.append(("update", fields.copy()))

    def upload_file(self, path):
        events.append("upload")
        return "http://server/qr.png"

    def send_wecom_text(self, user_name, message):
        events.append("wecom_text")

    def send_wecom_image(self, user_name, path):
        events.append("wecom_image")


runtime = MODULE.AccountRuntime(
    client=FakeBookingClient(),
    group_id="123456",
    email="test@example.com",
    password="Secret123",
    login_created_at=clock[0],
    environment=environment,
)
MODULE.get_account_runtime = lambda task: runtime
MODULE.SERVER = FakeServer()
MODULE._COMPLETED_RECORD_IDS.clear()
with tempfile.TemporaryDirectory() as temp_dir:
    MODULE.OUTPUT_DIR = Path(temp_dir)
    output = MODULE.run_booking_task(tasks[0])
    assert output is not None and output.exists()
assert ("slots", "cnSZX2fr") in events
assert ("book", "cnSZX2fr") in events
assert events.index(("book", "cnSZX2fr")) < next(
    index for index, event in enumerate(events)
    if isinstance(event, tuple)
    and event[0] == "update"
    and event[1].get("bookStatue") == 1
    and event[1].get("bookStatueOpear") == 3
)
assert next(
    event for event in events
    if isinstance(event, tuple) and event[0] == "update" and event[1].get("visaTextStatus", "").startswith("TLS France appointment booked")
)
assert "upload" in events
assert "wecom_image" not in events

assert MODULE.POLL_INTERVAL_SECONDS == 30
assert MODULE.LOGIN_TTL_SECONDS == 20 * 60
assert MODULE.CF_TTL_SECONDS == 8 * 60
assert MODULE.PAUSED_ACCOUNT_TTL_SECONDS == 3 * 60


async def test_slot_trigger_scheduler():
    linked_tasks = [
        {
            "task_id": "fr_a",
            "record_id": "a",
            "record": {"center": "法国_shenzhen", "type": "旅游"},
            "email": "a@example.com",
            "appointment_dates": ["2026-12-10"],
            "appointment_times": ["15:45"],
        },
        {
            "task_id": "fr_b",
            "record_id": "b",
            "record": {"center": "法国_shenzhen", "type": "旅游"},
            "email": "b@example.com",
            "appointment_dates": ["2026-12-10"],
            "appointment_times": ["15:45"],
        },
        {
            "task_id": "fr_c",
            "record_id": "c",
            "record": {"center": "法国_shenzhen", "type": "商务"},
            "email": "c@example.com",
            "appointment_dates": ["2026-12-10"],
            "appointment_times": ["15:45"],
        },
    ]
    executed = []

    async def fake_fetch_booking_tasks():
        return linked_tasks

    async def fake_execute_booking_task(task, *, on_slots=None, source="queue"):
        executed.append((task["task_id"], source))
        if task["task_id"] == "fr_a" and on_slots is not None:
            on_slots(task, [MODULE.Slot("2026-12-10", "15:45", "prime")])
        await asyncio.sleep(0)
        return {"task_id": task["task_id"], "status": "completed", "source": source}

    original_fetch = MODULE.fetch_booking_tasks
    original_execute = MODULE.execute_booking_task
    original_group_active = MODULE.group_active_now
    MODULE.fetch_booking_tasks = fake_fetch_booking_tasks
    MODULE.execute_booking_task = fake_execute_booking_task
    MODULE.group_active_now = lambda group: True
    MODULE._PAUSED_ACCOUNTS.clear()
    MODULE._COMPLETED_RECORD_IDS.clear()
    MODULE.reset_task_batch()
    MODULE._SUCCESSFUL_BOOKING_TASK_IDS.clear()
    try:
        linked_results = await MODULE.run_cycle()
    finally:
        MODULE.fetch_booking_tasks = original_fetch
        MODULE.execute_booking_task = original_execute
        MODULE.group_active_now = original_group_active

    assert ("fr_a", "queue") in executed
    assert ("fr_b", "slot-trigger") in executed
    assert ("fr_b", "queue") not in executed
    assert ("fr_c", "queue") in executed
    assert next(item for item in linked_results if item["task_id"] == "fr_b" and item["status"] == "paused")
    assert next(item for item in linked_results if item["task_id"] == "fr_b" and item["source"] == "slot-trigger")


asyncio.run(test_slot_trigger_scheduler())


def test_account_lifecycle_and_cf_merge():
    email = "quota@example.com"
    MODULE.account_lifecycle_file(email).unlink(missing_ok=True)
    MODULE.ensure_account_lifecycle_started(email)
    assert not MODULE.account_lifecycle_query_limit_reached(email)
    for expected in (1, 2, 3):
        assert MODULE.increment_account_lifecycle_query_count(email) == expected
    assert MODULE.account_lifecycle_query_limit_reached(email)
    # 环境销毁不清零，避免绕过 20 分钟 3 次上限
    MODULE.clear_account_lifecycle(email)
    assert MODULE.account_lifecycle_query_limit_reached(email)
    # 20 分钟窗口到期后自动开启新周期
    path = MODULE.account_lifecycle_file(email)
    payload = MODULE._read_json_state(path)
    payload["started_at"] = MODULE.time.time() - MODULE.LOGIN_TTL_SECONDS - 1
    MODULE._write_json_state(path, payload)
    assert not MODULE.account_lifecycle_query_limit_reached(email)
    assert MODULE.increment_account_lifecycle_query_count(email) == 1

    # 日计数跨日自动重置
    yesterday = (MODULE.datetime.now() - MODULE.timedelta(days=1)).strftime("%Y-%m-%d")
    MODULE._write_json_state(
        MODULE.DAILY_QUERY_STATE_FILE,
        {"date": yesterday, "accounts": {email: MODULE.MAX_DAILY_QUERIES_PER_ACCOUNT}},
    )
    assert not MODULE.daily_query_limit_reached(email)
    assert MODULE.increment_daily_query_count(email) == 1
    assert MODULE.daily_query_limit_reached(email) is (
        1 >= MODULE.MAX_DAILY_QUERIES_PER_ACCOUNT
    )

    # 冷却读写与过期
    MODULE.set_account_cooldown(email, 60, "unit-test")
    assert MODULE.account_cooldown_remaining(email) > 0
    cooldowns = MODULE.load_account_cooldowns()
    cooldowns[email]["paused_until"] = MODULE.time.time() - 1
    MODULE.save_account_cooldowns(cooldowns)
    assert MODULE.account_cooldown_remaining(email) == 0

    # 浏览器请求头与 Cookie 全量镜像，且 impersonate 与浏览器主版本一致
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/145.0.0.0 Safari/537.36",
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        "Sec-CH-UA": '"Chromium";v="145"',
        "Sec-Fetch-Dest": "document",
        "Host": "visas-fr.tlscontact.com",
    }
    client = REAL_TLS_CONTACT_HTTP(
        "clearance-1", "bm-1", headers=headers, proxy="http://127.0.0.1:18080"
    )
    assert client.http.headers.get("User-Agent") == headers["User-Agent"]
    assert client.http.headers.get("Sec-CH-UA") == headers["Sec-CH-UA"]
    assert "host" not in {key.casefold() for key in client.http.headers.keys()}
    assert "chrome145" in str(getattr(client.http, "impersonate", ""))

    # CF 刷新只替换 CF Cookie，保留 tls_auth/tls_id 登录态
    client.http.cookies.set(
        "tls_auth", "session-token", domain=".visas-fr.tlscontact.com", path="/"
    )
    cf_state = MODULE.CloudflareState(
        clearance="clearance-2",
        cf_bm="bm-2",
        user_agent=headers["User-Agent"],
        browser_cookies=[
            {"name": "cf_clearance", "value": "clearance-2",
             "domain": ".visas-fr.tlscontact.com", "path": "/"},
            {"name": "tls_auth", "value": "stale-browser-token",
             "domain": ".visas-fr.tlscontact.com", "path": "/"},
        ],
        created_at=0,
        proxy="",
        debug_port=9320,
        headers=headers,
    )
    client.merge_cf_state(cf_state)
    jar = {cookie.name: cookie.value for cookie in client.http.cookies.jar}
    assert jar["cf_clearance"] == "clearance-2"
    assert jar["tls_auth"] == "session-token"

    action_headers = REAL_TLS_CONTACT_HTTP._action_headers("action-id", "https://example.test")
    assert action_headers["sec-fetch-dest"] == "empty"
    assert action_headers["sec-fetch-mode"] == "cors"
    assert action_headers["next-action"] == "action-id"


def test_clash_auto_discovery():
    """自动发现每份订阅的全部可用代理组，所有叶子节点入池且同名订阅不冲突。"""
    from dataclasses import replace

    with tempfile.TemporaryDirectory() as directory:
        root = Path(directory)
        profiles_dir = root / "profiles"
        profiles_dir.mkdir(parents=True, exist_ok=True)
        index_path = root / "profiles.yaml"
        index_lines = []
        for name, uid, nodes in (
            ("西游云", "AAA11111", ["a-1", "a-2", "a-3"]),
            ("西游云", "BBB22222", ["b-1", "b-2", "b-3"]),
            ("速鹰", "CCC33333", ["c-1", "c-2", "c-3"]),
        ):
            file_name = f"{uid}.yaml"
            proxies = "\n".join(
                f"  - {{name: '{node}', type: ss, server: 1.1.1.1, port: 443}}"
                for node in nodes
            )
            (profiles_dir / file_name).write_text(
                "proxies:\n" + proxies + "\n"
                "proxy-groups:\n"
                f"  - {{name: '主组', type: select, proxies: [{', '.join(nodes[:2])}, '自动选择']}}\n"
                f"  - {{name: '自动选择', type: url-test, proxies: [{', '.join(nodes[:2])}]}}\n"
                f"  - {{name: '备用组', type: select, proxies: [{', '.join(nodes[2:])}]}}\n",
                encoding="utf-8",
            )
            index_lines.append(f"- uid: {uid}\n  name: '{name}'\n  file: {file_name}\n")
        index_path.write_text("".join(index_lines), encoding="utf-8")

        original_config = MODULE.CONFIG
        original_base = MODULE.CLASH_BASE_CONFIG
        original_cache = MODULE._CLASH_SUBSCRIPTIONS_CACHE
        original_refreshed = MODULE._CLASH_SUBSCRIPTIONS_REFRESHED_AT
        try:
            MODULE.CONFIG = replace(
                original_config,
                clash_profiles_index=index_path,
                clash_auto_discover_subscriptions=True,
            )
            MODULE.CLASH_BASE_CONFIG = str(root / "missing.yaml")
            MODULE._CLASH_SUBSCRIPTIONS_CACHE = ()
            MODULE._CLASH_SUBSCRIPTIONS_REFRESHED_AT = 0.0
            subscriptions = MODULE.refresh_clash_subscriptions(force=True)
            candidates = MODULE.clash_pool_candidates()
        finally:
            MODULE.CONFIG = original_config
            MODULE.CLASH_BASE_CONFIG = original_base
            MODULE._CLASH_SUBSCRIPTIONS_CACHE = original_cache
            MODULE._CLASH_SUBSCRIPTIONS_REFRESHED_AT = original_refreshed

    provider_names = [item.name for item in subscriptions]
    assert len(provider_names) == len(set(provider_names))
    assert len(subscriptions) == 6
    assert {item.group for item in subscriptions} == {"主组", "备用组"}
    selected_nodes = {node for _subscription, _region, node in candidates}
    assert selected_nodes == {
        "a-1", "a-2", "a-3", "b-1", "b-2", "b-3", "c-1", "c-2", "c-3"
    }
    assert len(candidates) == len(selected_nodes)


def test_priority_fixes():
    """覆盖中心 vac 路由、查询间隔、预登录窗口、分组时段与服务器地址配置。"""
    from dataclasses import replace
    from datetime import datetime

    # 中心显示名与 vac 代码的映射
    assert MODULE.task_vac({"center": "法国_guangzhou"}) == "cnGZU2fr"
    assert MODULE.task_vac({"record": {"center": "cnGZU2fr"}}) == "cnGZU2fr"
    assert MODULE.task_vac({"center": "法国_shenzhen"}) == "cnSZX2fr"
    assert MODULE.task_vac({"center": "cnPAR2fr"}) == "cnPAR2fr"
    assert MODULE.task_vac({"center": "未知中心"}) == MODULE.DEFAULT_VAC
    assert MODULE.SERVER_BASE_URL == MODULE.CONFIG.server_base_url
    assert MODULE.TASK_API_URL == f"{MODULE.SERVER_BASE_URL}/auto/auto/get1"

    # 广州任务：查询、Prime 服务、预约、二维码全部使用 cnGZU2fr
    MODULE._ACCOUNT_NEXT_QUERY_AT.clear()
    MODULE._PRELOGIN_NOTIFIED.clear()
    events.clear()
    with tempfile.TemporaryDirectory() as temp_dir:
        MODULE.OUTPUT_DIR = Path(temp_dir)
        guangzhou_task = {
            "task_id": "fr_gz",
            "record_id": "gz_1",
            "record": {"center": "法国_guangzhou", "isAcceptVip": "1"},
            "center": "法国_guangzhou",
            "email": "test@example.com",
            "password": "Visa1288@",
            "create_by": "",
            "appointment_dates": ["2026-12-02"],
            "appointment_times": ["16:00"],
        }
        assert MODULE.run_booking_task(guangzhou_task) is not None
    for step in ("slots", "prime", "book", "qr"):
        assert (step, "cnGZU2fr") in events
    assert not any(
        isinstance(event, tuple) and len(event) == 2 and event[1] == "cnSZX2fr"
        for event in events
    )

    # 6 分钟查询间隔 + 生命周期末尾预登录窗口
    email = "interval@example.com"
    original_jitter = MODULE.ACCOUNT_QUERY_JITTER_SECONDS
    try:
        MODULE.ACCOUNT_QUERY_JITTER_SECONDS = 0
        MODULE._ACCOUNT_NEXT_QUERY_AT.clear()
        assert MODULE.account_query_wait_remaining(email) == 0
        MODULE.mark_account_queried(email)
        assert MODULE.ACCOUNT_QUERY_INTERVAL_SECONDS - 1 <= MODULE.account_query_wait_remaining(email) <= MODULE.ACCOUNT_QUERY_INTERVAL_SECONDS

        MODULE._ACCOUNT_NEXT_QUERY_AT.clear()
        path = MODULE.account_lifecycle_file(email)
        MODULE._write_json_state(path, {
            "started_at": MODULE.time.time() - (MODULE.LOGIN_TTL_SECONDS - 120),
            "query_count": 1,
        })
        assert 119 < MODULE.account_query_wait_remaining(email) <= 121
        MODULE._write_json_state(path, {
            "started_at": MODULE.time.time() - MODULE.LOGIN_TTL_SECONDS - 1,
            "query_count": 3,
        })
        assert MODULE.account_query_wait_remaining(email) == 0
    finally:
        MODULE.ACCOUNT_QUERY_JITTER_SECONDS = original_jitter
        MODULE._ACCOUNT_NEXT_QUERY_AT.clear()

    # 分组 active_time_ranges 生效，含跨零点时段
    group = replace(MODULE.CONFIG.execution_groups[0], active_time_ranges=("08:00-17:00",))
    assert MODULE.group_active_now(group, datetime(2026, 12, 23, 9, 0))
    assert not MODULE.group_active_now(group, datetime(2026, 12, 23, 18, 0))
    night = replace(group, active_time_ranges=("22:00-02:00",))
    assert MODULE.group_active_now(night, datetime(2026, 12, 23, 23, 0))
    assert MODULE.group_active_now(night, datetime(2026, 12, 23, 1, 0))
    assert not MODULE.group_active_now(night, datetime(2026, 12, 23, 12, 0))


async def test_global_limit_and_trigger_dedup():
    """全局并发不超过 ONLINE_ACCOUNT_LIMIT，重复 on_slots 只联动一次。"""
    linked_tasks = [
        {
            "task_id": "fr_x", "record_id": "x",
            "record": {"center": "cnGZU2fr", "type": "旅游"},
            "email": "x@example.com",
            "appointment_dates": ["2026-12-10"],
            "appointment_times": ["15:45"],
        },
        {
            "task_id": "fr_y", "record_id": "y",
            "record": {"center": "cnGZU2fr", "type": "旅游"},
            "email": "y@example.com",
            "appointment_dates": ["2026-12-10"],
            "appointment_times": ["15:45"],
        },
        {
            "task_id": "fr_z", "record_id": "z",
            "record": {"center": "cnGZU2fr", "type": "旅游"},
            "email": "z@example.com",
            "appointment_dates": ["2026-12-11"],
            "appointment_times": ["09:00"],
        },
    ]
    original_fetch = MODULE.fetch_booking_tasks
    original_execute = MODULE.execute_booking_task
    original_group_active = MODULE.group_active_now
    active = [0]
    max_active = [0]

    async def fake_fetch_booking_tasks():
        return linked_tasks

    async def fake_execute_booking_task(task, *, on_slots=None, source="queue"):
        active[0] += 1
        max_active[0] = max(max_active[0], active[0])
        try:
            await asyncio.sleep(0.01)
            if task["task_id"] == "fr_x" and on_slots is not None:
                # 模拟 403 重试时 on_slots 被多次触发
                slots = [MODULE.Slot("2026-12-10", "15:45", "prime")]
                on_slots(task, slots)
                on_slots(task, slots)
            return {"task_id": task["task_id"], "status": "completed", "source": source}
        finally:
            active[0] -= 1

    MODULE.fetch_booking_tasks = fake_fetch_booking_tasks
    MODULE.execute_booking_task = fake_execute_booking_task
    MODULE.group_active_now = lambda group: True
    MODULE._PAUSED_ACCOUNTS.clear()
    MODULE._COMPLETED_RECORD_IDS.clear()
    MODULE.reset_task_batch()
    MODULE._SUCCESSFUL_BOOKING_TASK_IDS.clear()
    try:
        results = await MODULE.run_cycle()
    finally:
        MODULE.fetch_booking_tasks = original_fetch
        MODULE.execute_booking_task = original_execute
        MODULE.group_active_now = original_group_active

    assert max_active[0] <= MODULE.ONLINE_ACCOUNT_LIMIT
    assert sum(1 for item in results if item.get("source") == "slot-trigger") == 1


async def test_execution_group_task_batch():
    """执行组批次：完整取批、路由、预约成功即从组数组删除、跨轮去重、组耗尽替换。"""
    batch = [
        {
            "task_id": "fr_g1", "record_id": "g1",
            "record": {"center": "法国_shenzhen", "type": "旅游"},
            "email": "g1@example.com",
            "appointment_dates": ["2026-12-10"], "appointment_times": ["15:45"],
        },
        {
            "task_id": "fr_g2", "record_id": "g2",
            "record": {"center": "法国_shenzhen", "type": "旅游"},
            "email": "g2@example.com",
            "appointment_dates": ["2026-12-10"], "appointment_times": ["15:45"],
        },
        {
            "task_id": "fr_g3", "record_id": "g3",
            "record": {"center": "法国_guangzhou", "type": "商务"},
            "email": "g3@example.com",
            "appointment_dates": ["2026-12-10"], "appointment_times": ["15:45"],
        },
    ]
    original_fetch = MODULE.fetch_booking_tasks
    original_execute = MODULE.execute_booking_task
    original_group_active = MODULE.group_active_now
    successful = {"fr_g1"}

    async def fake_fetch():
        return list(batch)

    async def fake_execute(task, *, on_slots=None, source="queue"):
        task_id = task["task_id"]
        if task_id in successful:
            MODULE._COMPLETED_RECORD_IDS.add(str(task["record_id"]))
            return {"task_id": task_id, "status": "completed", "source": source}
        return {"task_id": task_id, "status": "skipped", "source": source}

    MODULE.fetch_booking_tasks = fake_fetch
    MODULE.execute_booking_task = fake_execute
    MODULE.group_active_now = lambda group: True
    MODULE._PAUSED_ACCOUNTS.clear()
    MODULE._COMPLETED_RECORD_IDS.clear()
    MODULE.reset_task_batch()
    MODULE._SUCCESSFUL_BOOKING_TASK_IDS.clear()
    try:
        group1 = MODULE.execution_group_for_task(batch[0])
        group3 = MODULE.execution_group_for_task(batch[2])
        assert group1 is not None and group3 is not None and group1.key != group3.key
        assert len(MODULE.tasks_for_execution_group(batch, group1)) == 2
        assert MODULE.remove_task_from_collection(
            [dict(item) for item in batch], "fr_g1"
        ) == 1

        await MODULE.run_cycle()
        assert MODULE._BATCH_NUMBER == 1
        assert "fr_g1" in MODULE._SUCCESSFUL_BOOKING_TASK_IDS
        assert [t["task_id"] for t in MODULE._BATCH_TASKS] == ["fr_g2", "fr_g3"]

        # 下一轮复用常驻批次，即使接口仍返回已成功的记录也不会重新入组。
        await MODULE.run_cycle()
        assert [t["task_id"] for t in MODULE._BATCH_TASKS] == ["fr_g2", "fr_g3"]
        assert MODULE._BATCH_NUMBER == 1

        # 同组最后一个任务成功后，该执行组数组被删除并尝试替换。
        successful.add("fr_g2")
        await MODULE.run_cycle()
        assert "fr_g2" in MODULE._SUCCESSFUL_BOOKING_TASK_IDS
        assert [t["task_id"] for t in MODULE._BATCH_TASKS] == ["fr_g3"]
        assert not MODULE.tasks_for_execution_group(MODULE._BATCH_TASKS, group1)

        successful.add("fr_g3")
        await MODULE.run_cycle()
        assert MODULE._BATCH_TASKS == []
        assert MODULE._BATCH_NUMBER == 0
    finally:
        MODULE.fetch_booking_tasks = original_fetch
        MODULE.execute_booking_task = original_execute
        MODULE.group_active_now = original_group_active
        MODULE._PAUSED_ACCOUNTS.clear()
        MODULE._COMPLETED_RECORD_IDS.clear()
        MODULE._SUCCESSFUL_BOOKING_TASK_IDS.clear()
        MODULE.reset_task_batch()


test_priority_fixes()
asyncio.run(test_global_limit_and_trigger_dedup())
test_account_lifecycle_and_cf_merge()
test_clash_auto_discovery()
asyncio.run(test_execution_group_task_batch())
print("scheduler tests passed")
