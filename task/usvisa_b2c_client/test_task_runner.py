"""任务调度器的回归测试。

覆盖任务解析、账号生命周期、登录会话、日期与时间匹配、预约上下文复用、
限流冷却、代理隔离、浏览器环境回收，以及预约/改约路由等核心行为。
"""

import asyncio
import unittest
import json
import os
import tempfile
import threading
from dataclasses import replace
from datetime import datetime
from pathlib import Path
from unittest.mock import MagicMock, Mock, patch
import api_client
import session_bridge
import status_output
import task_runner
from client import AtlasLoginClient, PageState, positional_security_answer_key, resolve_security_answer
from patchright._impl._errors import TargetClosedError

from api_client import (
    BrowserApiClient,
    ProtocolApiClient,
    SchedulePageError,
    ScheduleRateLimited,
    SessionExpired,
    select_consular_post,
)
from cdp_client import cdp_http_url
from fingerprint_browser import (
    FingerprintBrowserEnvironment,
    TgeBrowserClient,
    parse_proxy,
    rotate_sticky_proxy_session,
)
from session_bridge import (
    BrowserNetworkError,
    b2c_authorize_ready,
    blocked,
    browser_confirm_self_asserted,
    browser_fetch_self_asserted,
    browser_identity_headers,
    browser_security_question_fields,
    challenge_active,
    goto_with_network_handling,
    install_browser_identity_capture,
    network_error_active,
    network_error_code,
    sync_browser_clearance_to_protocol_session,
    waiting_room_active,
)
from task_runner import (
    FAVORITE_FOOD_QUESTION,
    FAVORITE_HERO_QUESTION,
    FIRST_JOB_QUESTION,
    MIDDLE_SCHOOL_QUESTION,
    MOTHER_QUESTION,
    SPOUSE_QUESTION,
    STREET_QUESTION,
    extract_records,
    execution_group_for_task,
    execution_group_is_active,
    looks_like_task_record,
    load_execution_groups,
    normalize_visa_type,
    normalize_reschedule_flag,
    normalize_proxy,
    filter_schedule_days,
    proxy_log_fields,
    proxy_from_response,
    load_proxy_state,
    save_proxy_state,
    ProxyState,
    parse_cookie_header,
    record_to_task,
    matching_days_for_task,
    appointment_submission_succeeded,
    select_entry_for_task,
    task_pause_key,
    update_booking_success,
    query_interval_seconds,
    parse_security_answer_entry,
    seconds_until_execution_group_active,
    seconds_until_execution_group_inactive,
)


class TaskRunnerTests(unittest.TestCase):
    """验证调度器各阶段的确定性规则与异常恢复策略。"""

    def setUp(self) -> None:
        """为每个测试创建独立的任务环境目录，避免状态相互污染。"""

        task_runner.drain_warm_environment_pool()
        self._task_environment_temp = tempfile.TemporaryDirectory()
        self._task_environment_patch = patch.object(
            task_runner,
            'TASK_ENVIRONMENT_DIR',
            Path(self._task_environment_temp.name) / 'task_environments',
        )
        self._task_environment_patch.start()
        self._execution_groups_patch = patch.object(
            task_runner,
            'EXECUTION_GROUPS_JSON',
            '',
        )
        self._execution_groups_patch.start()
        self._prewarm_pool_size_patch = patch.object(
            task_runner,
            'PREWARM_ENVIRONMENT_POOL_SIZE',
            0,
        )
        self._prewarm_pool_size_patch.start()
        self._transport_patch = patch.object(
            task_runner,
            'BUSINESS_TRANSPORT',
            'fetch',
        )
        self._transport_patch.start()

    def tearDown(self) -> None:
        """恢复全局目录配置并清理测试生成的临时文件。"""

        task_runner.drain_warm_environment_pool()
        self._transport_patch.stop()
        self._prewarm_pool_size_patch.stop()
        self._execution_groups_patch.stop()
        self._task_environment_patch.stop()
        self._task_environment_temp.cleanup()

    # 登录会话、账号生命周期与限流识别。
    def test_session_lifetime_uses_stored_login_time(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'protocol_session.json'
            path.write_text(json.dumps({'created_at': 1000.0}), encoding='utf-8')
            os.utime(path, (1150.0, 1150.0))
            with patch.object(task_runner, 'LOGIN_TTL_SECONDS', 1200.0):
                remaining = task_runner.session_remaining_seconds(path, 1100.0)
                self.assertEqual(remaining, 1100.0)
                with patch.object(task_runner.time, 'time', return_value=2201.0):
                    self.assertFalse(task_runner.session_is_fresh(path))

    def test_account_lifecycle_is_not_reset_by_relogin(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, 'TASK_ENVIRONMENT_DIR', Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            task.session_file.parent.mkdir(parents=True, exist_ok=True)
            task.session_file.write_text(json.dumps({'created_at': 1000}), encoding='utf-8')
            with patch.object(task_runner.time, 'time', return_value=1000):
                self.assertEqual(task_runner.ensure_account_lifecycle_started(task), 1000)
            task.session_file.write_text(json.dumps({'created_at': 1500}), encoding='utf-8')
            with patch.object(task_runner.time, 'time', return_value=1500):
                self.assertEqual(task_runner.ensure_account_lifecycle_started(task), 1000)
            with patch.object(task_runner, 'LOGIN_TTL_SECONDS', 1200.0):
                remaining = task_runner.account_lifecycle_remaining_seconds(task, 1600)
            self.assertEqual(remaining, 600.0)

    def test_expired_matched_account_cycle_is_recycled_before_booking(self) -> None:
        """共享日期命中的账号不得被旧生命周期文件立即拦截。"""

        task = record_to_task(self.sample(), 1)
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ), patch.object(
            task_runner, "account_lifecycle_started_at", return_value=1000.0
        ), patch.object(
            task_runner, "account_lifecycle_remaining_seconds", return_value=0.0
        ), patch.object(
            task_runner, "retire_account_environment"
        ) as retire:
            recycled = task_runner.recycle_expired_account_cycle(task)
            payload = json.loads(task.account_lifecycle_file.read_text(encoding="utf-8"))

        self.assertTrue(recycled)
        retire.assert_called_once_with(task)
        self.assertGreater(payload["started_at"], 1000.0)
        self.assertEqual(payload["query_count"], 0)

    def test_recycled_expired_cycle_unblocks_prelogin_browser_wait(self) -> None:
        """过期预登录任务回收旧环境后必须开启新周期，不能在 CF bootstrap 前超时。"""

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ), patch.object(task_runner, "LOGIN_TTL_SECONDS", 1200.0):
            task = record_to_task(self.sample(), 1)
            task.account_lifecycle_file.parent.mkdir(parents=True, exist_ok=True)
            task.account_lifecycle_file.write_text(
                json.dumps({"started_at": 1000.0, "query_count": 3}), encoding="utf-8"
            )
            with patch.object(task_runner, "retire_account_environment"):
                self.assertTrue(task_runner.recycle_expired_account_cycle(task))

            self.assertGreater(
                task_runner.account_lifecycle_timeout_seconds(task, 600.0), 0.0
            )
            self.assertGreater(
                task_runner.account_lifecycle_remaining_seconds(task), 1190.0
            )

    def test_prelogin_threshold_is_not_below_query_minimum(self) -> None:
        """预登录阈值不得小于最小查询剩余时间，避免出现查询跳过且未预登录的空窗。"""

        import subprocess
        import sys

        env = os.environ.copy()
        env["USVISA_TASK_TIMEOUT"] = "300"
        env["USVISA_PRELOGIN_REMAINING"] = "180"
        code = (
            "import task_runner; "
            "print(task_runner.NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS, "
            "task_runner.REQUEST_TIMEOUT_SECONDS)"
        )
        output = subprocess.check_output(
            [sys.executable, "-c", code],
            cwd=str(Path(task_runner.__file__).parent),
            env=env,
            text=True,
        ).strip()
        prelogin, minimum = (float(part) for part in output.split())
        self.assertEqual(minimum, 300.0)
        self.assertGreaterEqual(prelogin, minimum)

    def test_browser_wait_is_clamped_to_account_lifecycle_deadline(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, 'TASK_ENVIRONMENT_DIR', Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            task.account_lifecycle_file.parent.mkdir(parents=True, exist_ok=True)
            task.account_lifecycle_file.write_text(
                json.dumps({'started_at': 1000.0}), encoding='utf-8'
            )
            with patch.object(task_runner, 'LOGIN_TTL_SECONDS', 1200.0), patch.object(
                task_runner.time, 'time', return_value=2100.0
            ):
                self.assertEqual(
                    task_runner.account_lifecycle_timeout_seconds(task, 600.0),
                    100.0,
                )
            with patch.object(task_runner, 'LOGIN_TTL_SECONDS', 1200.0), patch.object(
                task_runner.time, 'time', return_value=2201.0
            ):
                with self.assertRaises(TimeoutError):
                    task_runner.account_lifecycle_timeout_seconds(task, 600.0)

    def test_cached_schedule_query_uses_browser_fetch_without_schedule_navigation(self) -> None:
        api = BrowserApiClient.__new__(BrowserApiClient)
        api.page = Mock()
        api.page.cookies.return_value = [{
            "name": "ppuid",
            "value": "APPD",
            "domain": "www.usvisascheduling.com",
        }]
        api._schedule_context = Mock()
        api._schedule_action = Mock(side_effect=[
            {"ScheduleDays": [], "Token": "TOKEN"},
            {"ScheduleEntries": [], "Token": "ENTRY_TOKEN"},
            {"HasError": False},
        ])
        context = {
            "primary_id": "PRIMARY",
            "application_ids": ["APPLICATION"],
            "post": {"ID": "POST"},
            "is_reschedule": True,
        }

        result = api.schedule_days_from_context(context)

        api._schedule_context.assert_not_called()
        api.page.navigate.assert_not_called()
        self.assertEqual(result["appd"], "APPD")
        self.assertEqual(result["schedule_transport"], "tgebrowser_fetch_cache")
        self.assertTrue(result["schedule_page_navigation_skipped"])

        day = {"ID": "DAY", "Date": "2027-01-01"}
        entry = {"Num": 1}
        api.schedule_entries(result, day)
        api.submit_appointment(result, day, entry, "ENTRY_TOKEN", confirm=True)
        self.assertEqual(
            [call.args[0] for call in api._schedule_action.call_args_list],
            [
                "get-family-consular-schedule-days",
                "get-family-consular-schedule-entries",
                "reschedule-consular-appointments-for-family",
            ],
        )

    def test_browser_home_context_fetches_application_id_without_navigation(self) -> None:
        api = BrowserApiClient.__new__(BrowserApiClient)
        api.page = Mock()
        api.page.evaluate.return_value = {
            "status": 200,
            "url": "https://www.usvisascheduling.com/zh-CN/",
            "retryAfter": None,
            "text": (
                '<a href="/zh-CN/additional_visa_options/?id='
                '12345678-1234-1234-1234-123456789abc">continue</a>'
            ),
        }

        primary_id, unavailable_reason, response_url = api._home_application_context()

        self.assertEqual(primary_id, "12345678-1234-1234-1234-123456789abc")
        self.assertIsNone(unavailable_reason)
        self.assertEqual(response_url, "https://www.usvisascheduling.com/zh-CN/")
        api.page.navigate.assert_not_called()

    def test_browser_api_reconnects_to_login_exported_page_target(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            session_file = Path(directory) / "protocol_session.json"
            session_file.write_text(json.dumps({
                "cdp_target_id": "TARGET-LOGIN-PAGE",
                "cookies": [{
                    "name": ".AspNet.ApplicationCookie",
                    "value": "AUTHENTICATED",
                    "domain": "www.usvisascheduling.com",
                    "path": "/",
                }],
            }), encoding="utf-8")
            page = Mock()
            with patch.object(
                api_client.ChromePage, "connect", return_value=page
            ) as connect:
                client = BrowserApiClient("http://127.0.0.1:9222", session_file)

            connect.assert_called_once_with(
                "http://127.0.0.1:9222",
                preferred_target_id="TARGET-LOGIN-PAGE",
            )
            page.set_cookies.assert_called_once()
            client.close()

    def test_schedule_action_preserves_retry_after_for_account_cooldown(self) -> None:
        api = BrowserApiClient.__new__(BrowserApiClient)
        api.page = Mock()
        api.page.evaluate.return_value = {
            "status": 429,
            "url": "https://www.usvisascheduling.com/zh-CN/custom-actions/",
            "retryAfter": "3086",
            "text": "rate limited",
        }

        with self.assertRaises(ScheduleRateLimited) as raised:
            api._schedule_action("get-family-consular-schedule-days", "APPD", {})
        self.assertEqual(raised.exception.retry_after, 3086)

    def test_schedule_action_classifies_http_200_verification_documents(self) -> None:
        for text in (
            "Performing security verification",
            "\u6b63\u5728\u8fdb\u884c\u5b89\u5168\u9a8c\u8bc1",
        ):
            with self.subTest(text=text):
                api = BrowserApiClient.__new__(BrowserApiClient)
                api.page = Mock()
                api.page.evaluate.return_value = {
                    "status": 200,
                    "url": "https://www.usvisascheduling.com/zh-CN/custom-actions/",
                    "retryAfter": None,
                    "text": text,
                }

                with self.assertRaises(task_runner.CloudflareChallenge):
                    api._schedule_action(
                        "get-family-consular-schedule-days", "APPD", {}
                    )

    def test_schedule_page_classifies_text_only_verification_document(self) -> None:
        api = BrowserApiClient.__new__(BrowserApiClient)
        api.page = Mock()
        api.page.evaluate.return_value = {
            "url": "https://www.usvisascheduling.com/zh-CN/schedule/",
            "title": "www.usvisascheduling.com",
            "ready": "complete",
            "text": "Performing security verification",
            "challenge": False,
            "navigationStatus": 200,
            "scheduleResponses": [],
            "alerts": [],
            "primaryId": None,
        }

        with self.assertRaises(task_runner.CloudflareChallenge):
            api._schedule_context(False)

    def test_schedule_page_classifies_navigation_429_before_relogin(self) -> None:
        api = BrowserApiClient.__new__(BrowserApiClient)
        api.page = Mock()
        api.page.evaluate.return_value = {
            "url": "https://www.usvisascheduling.com/zh-CN/schedule/",
            "ready": "complete",
            "text": "",
            "challenge": False,
            "navigationStatus": 429,
            "scheduleResponses": [],
            "alerts": ["An error has occurred!"],
            "primaryId": None,
        }

        with self.assertRaises(ScheduleRateLimited):
            api._schedule_context(False)

        api.page.capture_javascript_alerts.assert_called_once_with()

    def test_schedule_page_rejects_business_alert_before_cached_primary_id(self) -> None:
        api = BrowserApiClient.__new__(BrowserApiClient)
        api.page = Mock()
        api.page.evaluate.return_value = {
            "url": "https://www.usvisascheduling.com/zh-CN/schedule/?reschedule=true",
            "title": "申请人安排预约",
            "ready": "complete",
            "text": "团体成员\nCalendar",
            "challenge": False,
            "navigationStatus": 200,
            "scheduleResponses": [],
            "alerts": ["由于申请的当前状态和任何现有的预约，无法进行调度。请等待1小时。"],
            "primaryId": "CACHED-PRIMARY",
        }

        with self.assertRaises(SchedulePageError) as raised:
            api._schedule_context(True, expected_member_names=["MING WU"])

        self.assertEqual(raised.exception.kind, "applicant_state_unavailable")
        self.assertEqual(raised.exception.retry_after, 3600)

    def test_schedule_page_extracts_http_500_error_id(self) -> None:
        api = BrowserApiClient.__new__(BrowserApiClient)
        api.page = Mock()
        error_id = "efa04b21-c536-4e28-95ff-16a0b4c64588"
        api.page.evaluate.return_value = {
            "url": "https://www.usvisascheduling.com/zh-CN/schedule/?reschedule=true",
            "title": "很抱歉，出现错误(500)",
            "ready": "complete",
            "text": f"错误 ID 编号 [{error_id}]",
            "challenge": False,
            "navigationStatus": 500,
            "scheduleResponses": [],
            "alerts": [],
            "primaryId": "CACHED-PRIMARY",
        }

        with self.assertRaises(SchedulePageError) as raised:
            api._schedule_context(True, expected_member_names=["MING WU"])

        self.assertEqual(raised.exception.kind, "http_500")
        self.assertEqual(raised.exception.error_id, error_id)

    def sample(self, visa_type: str = "\u65c5\u6e38") -> dict[str, str]:
        return {
            "id": "17",
            "center": "\u5e7f\u5dde_guangzhou",
            "type": visa_type,
            "bookData": json.dumps([{
                "start_time": "2026-05-13",
                "end_time": "2026-05-21",
                "time_start": "11:11",
                "time_end": "23:11",
            }]),
            "applicationData": json.dumps([{
                "role": "\u4e3b\u7533\u8bf7\u4eba",
                "full_name": "MING WU",
                "surname": "account-name",
                "given_name": "password-value",
                "sex": "\u6bcd\u4eb2\u59d3\u540d=wu",
                "passport_number": "\u4e2d\u5b66=one",
                "id_card": "\u5de5\u4f5c\u57ce\u5e02=zh",
                "phone": "1",
            }]),
        }

    # 服务端任务解析、安全问题映射和预约模式归一化。
    def test_extract_nested_records(self) -> None:
        self.assertEqual(extract_records({"data": {"rows": [self.sample()]}})[0]["id"], "17")

    def test_complete_batch_collects_single_task_pages_until_id_repeats(self) -> None:
        tasks: list[task_runner.UsVisaTask] = []
        for index, task_id in enumerate(("17", "18", "16"), 1):
            record = self.sample()
            record["id"] = task_id
            applicants = json.loads(record["applicationData"])
            applicants[0]["surname"] = f"account-{task_id}"
            record["applicationData"] = json.dumps(applicants)
            tasks.append(record_to_task(record, index))
        pages = iter(([tasks[0]], [tasks[1]], [tasks[2]], [tasks[0]]))

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return next(pages)

        with patch.object(task_runner, "fetch_tasks", new=fake_fetch_tasks):
            batch, details = asyncio.run(task_runner.fetch_complete_task_batch())

        self.assertEqual(
            [task.task_id for task in batch],
            ["us_17", "us_18", "us_16"],
        )
        self.assertEqual(details["fetch_calls"], 4)
        self.assertEqual(details["stop_reason"], "task_id_cycle_repeated")

    def test_status_object_is_not_a_task(self) -> None:
        self.assertFalse(looks_like_task_record({"code": 200, "msg": None, "total": 0}))
        self.assertTrue(looks_like_task_record({"surname": "account-name"}))

    def test_field_mapping(self) -> None:
        task = record_to_task(self.sample())
        self.assertEqual(task.username, "account-name")
        self.assertEqual(task.password, "password-value")
        self.assertEqual(task.center, "\u5e7f\u5dde")
        self.assertEqual(task.visa_class, "B1/B2")
        self.assertFalse(task.is_reschedule)
        self.assertEqual(task.answers[MOTHER_QUESTION], "wu")
        self.assertEqual(task.answers[task_runner.HIGH_SCHOOL_QUESTION], "one")
        self.assertEqual(task.answers[FIRST_JOB_QUESTION], "zh")
        self.assertNotIn(SPOUSE_QUESTION, task.answers)
        self.assertEqual(task.booking_windows[0].start_date.isoformat(), "2026-05-13")
        self.assertEqual(task.booking_windows[0].end_date.isoformat(), "2026-05-21")

    def test_execution_groups_expand_to_smallest_configured_leaves(self) -> None:
        groups = load_execution_groups(json.dumps([
            {
                "name": "\u5317\u4eac",
                "center": "\u5317\u4eac",
                "online_account_limit": 2,
                "worker_start_stagger_minutes": 2,
                "task_end_pause_minutes": 12,
                "active_time_ranges": ["08:00-12:00", "14:00-18:30"],
                "children": [
                    {"name": "F1", "visa_classes": ["F1"]},
                    {
                        "name": "B1/B2",
                        "visa_classes": ["B1/B2"],
                        "task_end_pause_seconds": 90,
                        "active_time_ranges": ["20:00-02:00"],
                        "online_account_limit": 3,
                        "worker_start_stagger_seconds": 30,
                    },
                ],
            },
            {
                "name": "\u4e0a\u6d77",
                "center": "\u4e0a\u6d77",
                "task_end_pause_minutes": 5,
                "active_time_ranges": ["09:15-16:45"],
            },
        ], ensure_ascii=False))

        self.assertEqual(len(groups), 3)
        self.assertEqual(
            [(group.center, group.visa_classes) for group in groups],
            [
                ("\u5317\u4eac", ("F1",)),
                ("\u5317\u4eac", ("B1/B2",)),
                ("\u4e0a\u6d77", ()),
            ],
        )
        self.assertEqual(
            [group.task_end_pause_seconds for group in groups],
            [720.0, 90.0, 300.0],
        )
        self.assertEqual(
            [group.active_time_ranges for group in groups],
            [
                ((480, 720), (840, 1110)),
                ((1200, 120),),
                ((555, 1005),),
            ],
        )
        self.assertEqual(
            [group.online_account_limit for group in groups],
            [2, 3, task_runner.ONLINE_ACCOUNT_LIMIT],
        )
        self.assertEqual(
            [group.worker_start_stagger_seconds for group in groups],
            [120.0, 30.0, None],
        )

    def test_execution_group_rejects_invalid_online_account_limit(self) -> None:
        with self.assertRaisesRegex(ValueError, "online_account_limit"):
            load_execution_groups(json.dumps([{
                "name": "\u5e7f\u5dde",
                "center": "\u5e7f\u5dde",
                "online_account_limit": 0,
            }], ensure_ascii=False))

    def test_execution_group_rejects_invalid_worker_start_stagger(self) -> None:
        with self.assertRaisesRegex(ValueError, "worker-start stagger"):
            load_execution_groups(json.dumps([{
                "name": "\u5e7f\u5dde",
                "center": "\u5e7f\u5dde",
                "worker_start_stagger_seconds": -1,
            }], ensure_ascii=False))

    def test_execution_group_active_time_ranges_support_split_and_overnight_windows(self) -> None:
        groups = load_execution_groups(json.dumps([
            {
                "name": "day",
                "center": "\u5317\u4eac",
                "active_time_ranges": ["08:00-12:00", "14:00-18:00"],
            },
            {
                "name": "night",
                "center": "\u4e0a\u6d77",
                "active_time_ranges": ["20:00-02:00"],
            },
        ], ensure_ascii=False))
        day, night = groups
        morning = datetime(2026, 12, 16, 9, 0, tzinfo=task_runner.CHINA_TIMEZONE)
        lunch = datetime(2026, 12, 16, 13, 0, tzinfo=task_runner.CHINA_TIMEZONE)
        late = datetime(2026, 12, 16, 23, 0, tzinfo=task_runner.CHINA_TIMEZONE)
        after_midnight = datetime(2026, 12, 17, 1, 0, tzinfo=task_runner.CHINA_TIMEZONE)

        self.assertTrue(execution_group_is_active(day, morning))
        self.assertFalse(execution_group_is_active(day, lunch))
        self.assertEqual(seconds_until_execution_group_active(day, lunch), 3600.0)
        self.assertEqual(seconds_until_execution_group_inactive(day, morning), 10800.0)
        self.assertTrue(execution_group_is_active(night, late))
        self.assertTrue(execution_group_is_active(night, after_midnight))
        self.assertEqual(seconds_until_execution_group_inactive(night, late), 10800.0)

    def test_execution_group_routes_tasks_to_one_leaf(self) -> None:
        groups = load_execution_groups(json.dumps([
            {
                "name": "\u5317\u4eac",
                "center": "\u5317\u4eac",
                "children": [
                    {"name": "F1", "visa_classes": ["F1"]},
                    {"name": "B1/B2", "visa_classes": ["B1/B2"]},
                ],
            },
            {"name": "\u4e0a\u6d77", "center": "\u4e0a\u6d77"},
        ], ensure_ascii=False))
        beijing_record = self.sample("F1")
        beijing_record["center"] = "\u5317\u4eac_beijing"
        shanghai_record = self.sample()
        shanghai_record["center"] = "\u4e0a\u6d77_shanghai"

        beijing_group = execution_group_for_task(
            record_to_task(beijing_record),
            groups,
        )
        shanghai_group = execution_group_for_task(
            record_to_task(shanghai_record),
            groups,
        )

        self.assertIsNotNone(beijing_group)
        self.assertEqual(beijing_group.name, "\u5317\u4eac/F1")
        self.assertIsNotNone(shanghai_group)
        self.assertEqual(shanghai_group.name, "\u4e0a\u6d77")

    def test_shanghai_task_uses_builtin_consular_post(self) -> None:
        record = self.sample()
        record["center"] = "\u4e0a\u6d77_shanghai"

        task = record_to_task(record)

        self.assertEqual(task.center, "\u4e0a\u6d77")
        self.assertEqual(
            task_runner.configured_consular_post(task.center),
            {
                "ID": "096bf614-b0db-ec11-a7b4-001dd80234f6",
                "Name": "SHANGHAI (\u4e0a\u6d77)",
            },
        )

    def test_shenyang_and_wuhan_use_builtin_consular_posts(self) -> None:
        shenyang_record = self.sample()
        shenyang_record["center"] = "\u6c88\u9633_shenyang"
        shenyang_task = record_to_task(shenyang_record)
        self.assertEqual(
            task_runner.configured_consular_post(shenyang_task.center),
            {
                "ID": "0f6bf614-b0db-ec11-a7b4-001dd80234f6",
                "Name": "SHENYANG (\u6c88\u9633)",
            },
        )

        wuhan_record = self.sample()
        wuhan_record["center"] = "\u6b66\u6c49_wuhan"
        wuhan_task = record_to_task(wuhan_record)
        self.assertEqual(
            task_runner.configured_consular_post(wuhan_task.center),
            {
                "ID": "7b6af614-b0db-ec11-a7b4-001dd80234f6",
                "Name": "WUHAN (\u6b66\u6c49)",
            },
        )

    def test_unconfigured_center_is_rejected_before_login(self) -> None:
        record = self.sample()
        record["center"] = "\u6210\u90fd_chengdu"

        with self.assertRaisesRegex(ValueError, "No fixed consular post configured"):
            record_to_task(record)

    def test_applicant_name_uses_full_name(self) -> None:
        task = record_to_task(self.sample())
        self.assertEqual(task_runner.task_applicant_names(task), ("MING WU",))
        self.assertEqual(task_runner.task_applicant_display(task), "MING WU")

    def test_query_robot_message_contains_account_applicant_location_and_dates(self) -> None:
        task = record_to_task(self.sample())
        result = {
            "queried_at": "2026-12-10T18:30:00+08:00",
            "post": "GUANGZHOU (\u5e7f\u5dde)",
            "available_posts": ["GUANGZHOU (\u5e7f\u5dde)"],
            "status": "schedule_query_success",
            "all_schedule_days": [{"Date": "2026-05-15T00:00:00Z"}],
        }
        with tempfile.TemporaryDirectory() as temp_dir:
            state_path = Path(temp_dir) / "query_notification_state.json"
            with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
                self.assertTrue(task_runner.notify_query_result(
                    task, result, state_path=state_path,
                ))
            content = send.call_args.args[1]
            self.assertEqual(send.call_args.args[0], task_runner.WECHAT_QUERY_WEBHOOK)
        self.assertIn("\u67e5\u8be2\u8d26\u6237\uff1aaccount-name", content)
        self.assertIn("\u67e5\u8be2\u7533\u8bf7\u4eba\uff1aMING WU", content)
        self.assertIn("GUANGZHOU (\u5e7f\u5dde)", content)
        self.assertIn("2026-05-15", content)

    def test_match_and_booking_robot_messages_contain_full_name_date_and_time(self) -> None:
        task = record_to_task(self.sample())
        matched_days = [{"Date": "2026-05-15T00:00:00Z"}]
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            task_runner.notify_matching_task(task, task, matched_days)
            match_content = send.call_args.args[1]
            task_runner.notify_booking_success(task, {
                "status": "appointment_success",
                "date": "2026-05-15",
                "time": "11:30",
            })
            booking_content = send.call_args.args[1]
        self.assertIn("\u547d\u4e2d\u4efb\u52a1\u7533\u8bf7\u4eba\uff1aMING WU", match_content)
        self.assertIn("2026-05-15", match_content)
        self.assertIn("\u7533\u8bf7\u4eba\uff1aMING WU", booking_content)
        self.assertIn("\u9884\u7ea6\u65e5\u671f\uff1a2026-05-15", booking_content)
        self.assertIn("\u9884\u7ea6\u65f6\u95f4\uff1a11:30", booking_content)

    def test_spouse_dictionary_entry_accepts_chinese_quotes(self) -> None:
        question, answer = parse_security_answer_entry("\u914d\u5076=\u2018hu\u2019")
        self.assertEqual(question, SPOUSE_QUESTION)
        self.assertEqual(answer, "hu")

    def test_compact_spouse_label_maps_to_meeting_question(self) -> None:
        question, answer = parse_security_answer_entry("配偶=park")
        self.assertEqual(question, "Where did you meet your spouse?")
        self.assertEqual(answer, "park")

    def test_all_supported_security_answer_labels(self) -> None:
        cases = {
            "学校=one": task_runner.FIRST_SCHOOL_QUESTION,
            "妈妈=wu": MOTHER_QUESTION,
            "汽车=ford": task_runner.FIRST_CAR_QUESTION,
            "宠物=cat": task_runner.FAVORITE_PET_QUESTION,
            "出生=wuhan": task_runner.BIRTH_CITY_QUESTION,
            "小名=ming": task_runner.CHILDHOOD_NICKNAME_QUESTION,
            "父亲=town": task_runner.FATHER_BIRTH_TOWN_QUESTION,
            "高中=school": task_runner.HIGH_SCHOOL_QUESTION,
            "雇主=company": task_runner.FIRST_EMPLOYER_QUESTION,
            "电影=movie": task_runner.FAVORITE_MOVIE_QUESTION,
            "朋友=friend": task_runner.CHILDHOOD_FRIEND_QUESTION,
            "玩具=bear": task_runner.FIRST_TOY_QUESTION,
            "医院=hospital": task_runner.BIRTH_HOSPITAL_QUESTION,
            "书籍=book": task_runner.FAVORITE_BOOK_QUESTION,
            "姐妹=may": task_runner.SISTER_MIDDLE_NAME_QUESTION,
            "\u6bcd\u4eb2=wu": MOTHER_QUESTION,
            "\u4e2d\u5b66=one": task_runner.HIGH_SCHOOL_QUESTION,
            "\u5de5\u4f5c\u57ce\u5e02=zh": FIRST_JOB_QUESTION,
            "\u57ce\u5e02=zh": FIRST_JOB_QUESTION,
            "\u914d\u5076=hu": SPOUSE_QUESTION,
            "\u8857\u9053=road": STREET_QUESTION,
            "\u98df\u7269=222": FAVORITE_FOOD_QUESTION,
            "\u82f1\u96c4=333": FAVORITE_HERO_QUESTION,
        }
        for entry, expected_question in cases.items():
            with self.subTest(entry=entry):
                question, _ = parse_security_answer_entry(entry)
                self.assertEqual(question, expected_question)

    def test_sister_middle_name_security_answer_key(self) -> None:
        question, answer = parse_security_answer_entry("姐妹=MAY")

        self.assertEqual(question, task_runner.SISTER_MIDDLE_NAME_QUESTION)
        self.assertEqual(answer, "MAY")
        self.assertEqual(
            resolve_security_answer(
                "What is your sister’s middle name?",
                {question: answer},
            ),
            "MAY",
        )

    def test_complete_security_question_label_is_preserved(self) -> None:
        questions = (
            "\u60a8\u6bcd\u4eb2\u7684\u59d3\u6c0f\u662f\u4ec0\u4e48?",
            "\u60a8\u6210\u957f\u7684\u9053\u8def/\u8857\u9053\u53eb\u79f0\u662f\u4ec0\u4e48?",
            "\u60a8\u7684\u5144\u5f1f\u59d0\u59b9\u7684\u4e2d\u95f4\u540d\u5b57\u662f\u4ec0\u4e48?",
        )

        for question in questions:
            with self.subTest(question=question):
                parsed_question, answer = parse_security_answer_entry(
                    f"{question}=VALUE"
                )
                self.assertEqual(parsed_question, question)
                self.assertEqual(answer, "VALUE")

    def test_task_accepts_new_security_question_keys(self) -> None:
        record = self.sample()
        applicants = json.loads(record["applicationData"])
        applicants[0]["sex"] = "汽车=ford"
        applicants[0]["passport_number"] = "宠物=cat"
        applicants[0]["id_card"] = "学校=one"
        record["applicationData"] = json.dumps(applicants)

        task = record_to_task(record)

        self.assertEqual(task.answers[task_runner.FIRST_CAR_QUESTION], "ford")
        self.assertEqual(task.answers[task_runner.FAVORITE_PET_QUESTION], "cat")
        self.assertEqual(task.answers[task_runner.FIRST_SCHOOL_QUESTION], "one")

    def test_task_accepts_three_plain_positional_security_answers(self) -> None:
        record = self.sample()
        applicants = json.loads(record["applicationData"])
        applicants[0]["sex"] = "answer-one"
        applicants[0]["passport_number"] = "answer-two"
        applicants[0]["id_card"] = "answer-three"
        record["applicationData"] = json.dumps(applicants)

        task = record_to_task(record)

        self.assertEqual(
            task.answers[positional_security_answer_key(1)], "answer-one"
        )
        self.assertEqual(
            task.answers[positional_security_answer_key(2)], "answer-two"
        )
        self.assertEqual(
            task.answers[positional_security_answer_key(3)], "answer-three"
        )
        self.assertEqual(
            resolve_security_answer(
                "页面问题文字可以变化", task.answers, "kba2_response"
            ),
            "answer-two",
        )

    def test_mixed_labeled_and_plain_security_answers_are_rejected(self) -> None:
        record = self.sample()
        applicants = json.loads(record["applicationData"])
        applicants[0]["sex"] = "妈妈=wu"
        applicants[0]["passport_number"] = "answer-two"
        applicants[0]["id_card"] = "answer-three"
        record["applicationData"] = json.dumps(applicants)

        with self.assertRaisesRegex(ValueError, "either all use label=answer"):
            record_to_task(record)

    def test_labeled_security_answers_still_prefer_question_text(self) -> None:
        task = record_to_task(self.sample())
        self.assertEqual(
            resolve_security_answer(
                "What is your mother's maiden name?",
                task.answers,
                "kba3_response",
            ),
            "wu",
        )

    def test_protocol_login_maps_plain_answers_by_kba_field_number(self) -> None:
        answers = {
            positional_security_answer_key(1): "answer-one",
            positional_security_answer_key(2): "answer-two",
            positional_security_answer_key(3): "answer-three",
        }
        page = PageState(
            url="https://example.test/self-asserted",
            settings={},
            fields=[
                {"PRE": "动态问题二?"},
                {"ID": "kba2_response"},
                {"PRE": "动态问题三?"},
                {"ID": "kba3_response"},
            ],
        )

        self.assertEqual(
            AtlasLoginClient._build_security_answers(page, answers),
            {
                "kba2_response": "answer-two",
                "kba3_response": "answer-three",
            },
        )

    def test_unknown_security_answer_label_is_rejected(self) -> None:
        record = self.sample()
        applicants = json.loads(record["applicationData"])
        applicants[0]["sex"] = "\u672a\u77e5\u95ee\u9898=wu"
        record["applicationData"] = json.dumps(applicants)
        with self.assertRaisesRegex(ValueError, "unknown security question label"):
            record_to_task(record)

    def test_phone_two_selects_reschedule_flow(self) -> None:
        record = self.sample()
        applicants = json.loads(record["applicationData"])
        applicants[0]["phone"] = "2"
        record["applicationData"] = json.dumps(applicants)
        task = record_to_task(record)
        self.assertTrue(task.is_reschedule)

    def test_phone_defaults_to_normal_booking(self) -> None:
        record = self.sample()
        applicants = json.loads(record["applicationData"])
        del applicants[0]["phone"]
        record["applicationData"] = json.dumps(applicants)
        self.assertFalse(record_to_task(record).is_reschedule)

    def test_unknown_phone_value_is_rejected(self) -> None:
        with self.assertRaisesRegex(ValueError, "phone must be 1"):
            normalize_reschedule_flag("3")

    # 预约/改约模式和排期上下文首次加载、缓存复用。
    def test_appointment_mode_uses_phone_two_for_reschedule(self) -> None:
        class FakeApi:
            def __init__(self) -> None:
                self.calls: list[bool] = []

            def schedule_days(self, post_name: str, is_reschedule: bool = False) -> dict:
                self.calls.append(is_reschedule)
                return {
                    "primary_id": "PRIMARY",
                    "application_ids": ["APPLICATION"],
                    "is_reschedule": is_reschedule,
                    "member_query_route": "members",
                    "submit_route": "submit",
                    "post": {"ID": "POST", "Name": post_name},
                    "posts": [{"ID": "POST", "Name": post_name}],
                    "members": [],
                    "schedule_days": [],
                    "unavailable_reason": None,
                }

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            record = self.sample()
            applicants = json.loads(record["applicationData"])
            applicants[0]["phone"] = "2"
            record["applicationData"] = json.dumps(applicants)
            task = record_to_task(record, 1)
            api = FakeApi()
            result = task_runner.schedule_days_with_context_cache(api, task)

            self.assertEqual(api.calls, [True])
            self.assertEqual(result["appointment_mode"], "reschedule")
            self.assertEqual(result["appointment_mode_source"], "task_phone")
            cached = json.loads(task.schedule_context_file.read_text(encoding="utf-8"))
            self.assertTrue(cached["is_reschedule"])

    def test_appointment_mode_uses_phone_one_without_reschedule_probe(self) -> None:
        class FakeApi:
            def __init__(self) -> None:
                self.calls: list[bool] = []

            def schedule_days(self, post_name: str, is_reschedule: bool = False) -> dict:
                self.calls.append(is_reschedule)
                return {
                    "primary_id": "PRIMARY",
                    "application_ids": ["APPLICATION"],
                    "is_reschedule": False,
                    "member_query_route": "members",
                    "submit_route": "submit",
                    "post": {"ID": "POST", "Name": post_name},
                    "posts": [{"ID": "POST", "Name": post_name}],
                    "members": [],
                    "schedule_days": [],
                    "unavailable_reason": None,
                }

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            api = FakeApi()
            result = task_runner.schedule_days_with_context_cache(api, task)

            self.assertEqual(api.calls, [False])
            self.assertEqual(result["appointment_mode"], "schedule")
            self.assertEqual(result["appointment_mode_source"], "task_phone")
            self.assertEqual(result["appointment_mode_attempts"], ["schedule"])

    def test_uncached_schedule_waits_one_second_between_information_queries(self) -> None:
        api = BrowserApiClient.__new__(BrowserApiClient)
        api.page = Mock()
        api.page.cookies.return_value = [{
            "name": "ppuid",
            "value": "APPD",
            "domain": "www.usvisascheduling.com",
        }]
        api._home_application_context = Mock(
            return_value=("PRIMARY", None, "https://www.usvisascheduling.com/zh-CN/")
        )
        api._schedule_action = Mock(side_effect=[
            {"Members": [{
                "ApplicationID": "APPLICATION",
                "FullName": "MING WU",
                "VisaClassName": "B1/B2",
            }]},
            {"ScheduleDays": [], "Token": "DATE_TOKEN"},
        ])

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ), patch.object(
            task_runner, "INFORMATION_QUERY_DELAY_SECONDS", 1.0
        ), patch.object(api_client.time, "sleep") as sleep:
            task = record_to_task(self.sample(), 1)
            result = task_runner.schedule_days_with_context_cache(api, task)

        self.assertEqual(result["appointment_mode"], "schedule")
        self.assertEqual(
            [call.args[0] for call in sleep.call_args_list],
            [1.0, 1.0],
        )
        self.assertEqual(
            [call.args[0] for call in api._schedule_action.call_args_list],
            [
                "query-family-members-consular",
                "get-family-consular-schedule-days",
            ],
        )
        self.assertEqual(
            api._schedule_action.call_args_list[-1].args[2]["postId"],
            "a26af614-b0db-ec11-a7b4-001dd80234f6",
        )
        api.page.navigate.assert_not_called()
        self.assertEqual(result["schedule_transport"], "tgebrowser_fetch_home")
        self.assertTrue(result["schedule_page_navigation_skipped"])

    def test_cached_schedule_queries_dates_without_waiting(self) -> None:
        api = BrowserApiClient.__new__(BrowserApiClient)
        api.page = Mock()
        api.page.cookies.return_value = [{
            "name": "ppuid",
            "value": "APPD",
            "domain": "www.usvisascheduling.com",
        }]
        api._schedule_context = Mock()
        api._schedule_action = Mock(return_value={
            "ScheduleDays": [],
            "Token": "DATE_TOKEN",
        })

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ), patch.object(
            task_runner, "INFORMATION_QUERY_DELAY_SECONDS", 1.0
        ), patch.object(api_client.time, "sleep") as sleep:
            task = record_to_task(self.sample(), 1)
            api.session_file = task.session_file
            task.schedule_context_file.parent.mkdir(parents=True, exist_ok=True)
            task.schedule_context_file.write_text(json.dumps({
                "cached_at": task_runner.time.time(),
                "mode_detection_version": task_runner.APPOINTMENT_MODE_CACHE_VERSION,
                "center": task.center,
                "is_reschedule": False,
                "primary_id": "PRIMARY",
                "application_ids": ["APPLICATION"],
                "post": {"ID": "POST", "Name": "GUANGZHOU (广州)"},
            }), encoding="utf-8")
            result = task_runner.schedule_days_with_context_cache(api, task)

        sleep.assert_not_called()
        api._schedule_context.assert_not_called()
        api.page.navigate.assert_not_called()
        api._schedule_action.assert_called_once_with(
            "get-family-consular-schedule-days",
            "APPD",
            {
                "primaryId": "PRIMARY",
                "applications": ["APPLICATION"],
                "scheduleDayId": "",
                "scheduleEntryId": "",
                "postId": "POST",
                "isReschedule": "false",
            },
        )
        self.assertTrue(result["schedule_page_navigation_skipped"])
        self.assertEqual(result["schedule_transport"], "tgebrowser_fetch_cache")
        self.assertEqual(result["appointment_mode_source"], "cache")

    def test_query_continues_immediately_after_fresh_login(self) -> None:
        task = record_to_task(self.sample(), 1)
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:8080", 123.0, 1),
            FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
        )
        api = Mock()
        expected = {"schedule_days": [], "unavailable_reason": None}

        with patch.object(
            task_runner, "session_is_fresh", return_value=False
        ), patch.object(
            task_runner, "login_task", return_value=task.session_file
        ) as login, patch.object(
            task_runner, "BrowserApiClient", return_value=api
        ), patch.object(
            task_runner, "schedule_days_with_context_cache", return_value=expected
        ), patch.object(task_runner.time, "sleep") as sleep:
            result = task_runner.query_task(task, runtime)

        self.assertIs(result, expected)
        login.assert_called_once()
        sleep.assert_not_called()
        api.close.assert_called_once_with()

    def test_cached_mode_must_match_phone_field(self) -> None:
        record = self.sample()
        applicants = json.loads(record["applicationData"])
        applicants[0]["phone"] = "2"
        record["applicationData"] = json.dumps(applicants)
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(record, 1)
            task.schedule_context_file.parent.mkdir(parents=True, exist_ok=True)
            task.schedule_context_file.write_text(json.dumps({
                "mode_detection_version": task_runner.APPOINTMENT_MODE_CACHE_VERSION,
                "center": task.center,
                "is_reschedule": False,
                "primary_id": "PRIMARY",
                "application_ids": ["APPLICATION"],
                "post": {"ID": "POST"},
            }), encoding="utf-8")

            context = task_runner.load_schedule_context(task)

        self.assertIsNone(context)

    def test_rate_limit_notification_identifies_account_and_stage(self) -> None:
        task = record_to_task(self.sample(), 1)
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            sent = task_runner.notify_account_rate_limited(
                task,
                stage="booking",
                retry_after_seconds=3060,
                cooldown_seconds=3660,
                cooldown_until="2026-12-11T13:00:00+08:00",
                exit_ip="203.0.113.10",
                appointment_mode="reschedule",
            )

        self.assertTrue(sent)
        content = send.call_args.args[1]
        self.assertIn("账户：account-name", content)
        self.assertIn("申请人：MING WU", content)
        self.assertIn("发生阶段：查询时段或提交预约", content)
        self.assertIn("预约类型：改约", content)
        self.assertIn("出口 IP：203.0.113.10", content)
        self.assertEqual(send.call_args.args[0], task_runner.WECHAT_ERROR_WEBHOOK)
        self.assertEqual(send.call_args.kwargs["event"], "account_http_429")

    def test_automation_block_notification_uses_usvisa_error_group(self) -> None:
        task = record_to_task(self.sample(), 1)
        error = (
            "Login not allowed for your account at this moment. Your account may "
            "have been temporarily blocked due to prohibited use of automation."
        )
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            sent = task_runner.notify_account_automation_blocked(
                task,
                error=error,
                exit_ip="203.0.113.20",
            )

        self.assertTrue(sent)
        self.assertEqual(send.call_args.args[0], task_runner.WECHAT_ERROR_WEBHOOK)
        content = send.call_args.args[1]
        self.assertIn("账户：account-name", content)
        self.assertIn("申请人：MING WU", content)
        self.assertIn(f"任务编号：{task.task_id}", content)
        self.assertIn("出口 IP：203.0.113.20", content)
        self.assertIn("这个账户因自动化被封了", content)
        self.assertEqual(send.call_args.kwargs["event"], "account_automation_blocked")

    def test_login_failure_notification_identifies_security_answer_mismatch(self) -> None:
        task = record_to_task(self.sample(), 1)
        error = task_runner.ProtocolError(
            "Answers did not match. New questions have been selected. Please try again."
        )
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            sent = task_runner.notify_account_login_failed(
                task,
                stage="login",
                error=error,
                exit_ip="203.0.113.21",
            )

        self.assertTrue(sent)
        self.assertEqual(send.call_args.args[0], task_runner.WECHAT_ERROR_WEBHOOK)
        content = send.call_args.args[1]
        self.assertIn("账户：account-name", content)
        self.assertIn("申请人：MING WU", content)
        self.assertIn(f"任务编号：{task.task_id}", content)
        self.assertIn("登录阶段：账户登录", content)
        self.assertIn("失败类型：密保答案不匹配", content)
        self.assertIn("Answers did not match", content)
        self.assertIn("出口 IP：203.0.113.21", content)
        self.assertIn("核对该账户保存的问题原文和对应答案", content)
        self.assertEqual(send.call_args.kwargs["event"], "account_login_failed")

    def test_schedule_page_error_notification_uses_usvisa_error_group(self) -> None:
        task = record_to_task(self.sample(), 1)
        error_id = "efa04b21-c536-4e28-95ff-16a0b4c64588"
        error = SchedulePageError(
            "Schedule page returned HTTP 500",
            kind="http_500",
            error_id=error_id,
            retry_after=600,
        )
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            sent = task_runner.notify_schedule_page_error(
                task,
                stage="query",
                error=error,
                cooldown_seconds=600,
                cooldown_until="2026-12-14T12:30:00+08:00",
                exit_ip="203.0.113.30",
            )

        self.assertTrue(sent)
        self.assertEqual(send.call_args.args[0], task_runner.WECHAT_ERROR_WEBHOOK)
        content = send.call_args.args[1]
        self.assertIn("账户：account-name", content)
        self.assertIn("申请人：MING WU", content)
        self.assertIn("排期页面或预约接口返回 HTTP 500", content)
        self.assertIn(f"网站错误 ID：{error_id}", content)
        self.assertIn("出口 IP：203.0.113.30", content)
        self.assertEqual(send.call_args.kwargs["event"], "schedule_page_error")

    def test_schedule_days_keep_every_date_inside_inclusive_window(self) -> None:
        task = record_to_task(self.sample())
        days = [
            {"Date": "2026-05-12T00:00:00Z", "ID": "before"},
            {"Date": "2026-05-13T00:00:00Z", "ID": "start"},
            {"Date": "2026-05-17T00:00:00Z", "ID": "middle"},
            {"Date": "2026-05-21T00:00:00Z", "ID": "end"},
            {"Date": "2026-05-22T00:00:00Z", "ID": "after"},
        ]
        matched = filter_schedule_days(days, task.target_dates)
        self.assertEqual([item["ID"] for item in matched], ["start", "middle", "end"])

    def test_account_skip_status_distinguishes_location_data_and_dates(self) -> None:
        self.assertEqual(
            task_runner.account_skip_status({
                "status": "schedule_query_no_data",
                "unavailable_reason": "requested_post_unavailable",
            }),
            "account_skipped_no_location",
        )
        self.assertEqual(
            task_runner.account_skip_status({
                "status": "schedule_query_no_data",
                "unavailable_reason": "no_reschedule_members",
            }),
            "account_skipped_no_schedule_data",
        )
        self.assertEqual(
            task_runner.account_skip_status({
                "status": "schedule_query_success",
                "all_schedule_days": [],
            }),
            "account_skipped_no_available_dates",
        )

    def test_empty_schedule_reasons_have_console_messages(self) -> None:
        expected = {
            "profile_required": "\u5f53\u524d\u8d26\u6237\u8fdb\u5165\u8d44\u6599\u9875\uff0c\u9700\u8981\u5148\u5b8c\u6210\u4e2a\u4eba\u8d44\u6599",
            "no_active_application": "\u5f53\u524d\u8d26\u6237\u6ca1\u6709\u6709\u6548\u7533\u8bf7",
            "no_reschedule_members": "\u5f53\u524d\u7533\u8bf7\u6ca1\u6709\u53ef\u6539\u7ea6\u6210\u5458",
            "no_consular_posts": "\u5f53\u524d\u7533\u8bf7\u6ca1\u6709\u53ef\u7528\u9886\u9986\u4f4d\u7f6e",
        }
        for reason, message in expected.items():
            with self.subTest(reason=reason):
                self.assertEqual(task_runner.unavailable_reason_message(reason), message)

    # 命中日期后的即时预约与登录会话复用。
    def test_booking_reuses_fresh_session_without_processing_login(self) -> None:
        class FakeBrowserApiClient:
            def __init__(self) -> None:
                self.closed = False

            def schedule_days(self, post_name: str, is_reschedule: bool = False) -> dict:
                return {"schedule_days": [], "unavailable_reason": None}

            def close(self) -> None:
                self.closed = True

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            api = FakeBrowserApiClient()
            with patch.object(
                task_runner, "session_is_fresh", return_value=True
            ), patch.object(
                task_runner, "connect_task_browser_api", return_value=api
            ), patch.object(
                task_runner, "process_task"
            ) as process_task:
                result = task_runner.book_task_now(task)

        process_task.assert_not_called()
        self.assertEqual(result["status"], "no_matching_time_entry")
        self.assertTrue(result["session_reused"])
        self.assertTrue(api.closed)

    def test_connect_task_browser_rejects_stopped_proxy_runtime(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            with patch.object(
                task_runner.ClashVpnManager, "load_runtime", return_value=Mock()
            ), patch.object(
                task_runner, "isolated_runtime_is_live", return_value=False
            ), patch.object(
                task_runner.TgeBrowserClient, "load_state"
            ) as load_browser:
                with self.assertRaisesRegex(SessionExpired, "proxy runtime stopped"):
                    task_runner.connect_task_browser_api(task)

        load_browser.assert_not_called()

    def test_clash_pool_candidates_interleave_uneven_subscriptions(self) -> None:
        provider_a = task_runner.ClashSubscription("a", "a.yaml", "a")
        provider_b = task_runner.ClashSubscription("b", "b.yaml", "b")
        provider_c = task_runner.ClashSubscription("c", "c.yaml", "c")
        configured_nodes = {
            "a.yaml": {"Japan": ["a-1", "a-2", "a-3"]},
            "b.yaml": {"Singapore": ["b-1"]},
            "c.yaml": {"US": ["c-1", "c-2"]},
        }

        with patch.object(
            task_runner, "CLASH_SUBSCRIPTIONS", (provider_a, provider_b, provider_c)
        ), patch.object(
            task_runner.ClashVpnManager,
            "available_config_nodes",
            side_effect=lambda config, _group: configured_nodes[config],
        ):
            candidates = task_runner.clash_pool_candidates()

        self.assertEqual(
            [(subscription.name, node) for subscription, _region, node in candidates],
            [
                ("a", "a-1"),
                ("b", "b-1"),
                ("c", "c-1"),
                ("a", "a-2"),
                ("c", "c-2"),
                ("a", "a-3"),
            ],
        )

    def test_obsolete_clash_cursor_restarts_interleaved_pool(self) -> None:
        task = record_to_task(self.sample(), 1)
        provider_a = task_runner.ClashSubscription("a", "a.yaml", "a")
        provider_b = task_runner.ClashSubscription("b", "b.yaml", "b")
        candidates = [
            (provider_a, "Japan", "a-1"),
            (provider_b, "Singapore", "b-1"),
            (provider_a, "Japan", "a-2"),
        ]
        cursor_file = Path(self._task_environment_temp.name) / "pool-cursor.json"
        health_file = Path(self._task_environment_temp.name) / "provider-health.json"
        cursor_file.write_text(json.dumps({
            "cursor": 173,
            "pool_round": 1,
            "candidate_count": 184,
            "round_complete": False,
            "provider": "removed-provider",
            "node": "removed-node",
        }), encoding="utf-8")

        with patch.object(
            task_runner, "CLASH_SUBSCRIPTIONS", (provider_a, provider_b)
        ), patch.object(
            task_runner, "CLASH_POOL_CURSOR_FILE", cursor_file
        ), patch.object(
            task_runner, "CLASH_PROVIDER_HEALTH_FILE", health_file
        ), patch.object(
            task_runner, "clash_pool_candidates", return_value=candidates
        ), patch.object(
            task_runner.ClashVpnManager, "load_runtime", return_value=None
        ), patch.object(
            task_runner.ClashVpnManager, "_active_leases", return_value=(set(), set())
        ):
            selected_subscription, selected_node = task_runner.select_clash_subscription(
                task, 1
            )

        self.assertEqual(selected_subscription, provider_a)
        self.assertEqual(selected_node, "a-1")
        cursor_state = json.loads(cursor_file.read_text(encoding="utf-8"))
        self.assertEqual(cursor_state["layout_version"], task_runner.CLASH_POOL_LAYOUT_VERSION)
        self.assertEqual(cursor_state["cursor"], 1)

    def test_clash_provider_enters_cooldown_after_three_blocks(self) -> None:
        health_file = Path(self._task_environment_temp.name) / "provider-health.json"
        provider = task_runner.ClashSubscription("provider-a", "a.yaml", "a")

        with patch.object(
            task_runner, "CLASH_SUBSCRIPTIONS", (provider,)
        ), patch.object(
            task_runner, "CLASH_PROVIDER_HEALTH_FILE", health_file
        ), patch.object(
            task_runner, "CLASH_PROVIDER_FAILURE_THRESHOLD", 3
        ), patch.object(
            task_runner, "CLASH_PROVIDER_COOLDOWN_SECONDS", 1800.0
        ), patch.object(task_runner.time, "time", return_value=1000.0):
            first = task_runner._record_clash_provider_block("provider-a")
            second = task_runner._record_clash_provider_block("provider-a")
            third = task_runner._record_clash_provider_block("provider-a")
            cooldowns = task_runner._active_clash_provider_cooldowns(1001.0)

        self.assertFalse(first["cooldown_started"])
        self.assertFalse(second["cooldown_started"])
        self.assertTrue(third["cooldown_started"])
        self.assertEqual(third["cooldown_until"], 2800.0)
        self.assertEqual(cooldowns, {"provider-a": 2800.0})

    def test_clash_selection_skips_provider_in_cooldown(self) -> None:
        task = record_to_task(self.sample(), 1)
        provider_a = task_runner.ClashSubscription("a", "a.yaml", "a")
        provider_b = task_runner.ClashSubscription("b", "b.yaml", "b")
        candidates = [
            (provider_a, "Japan", "a-1"),
            (provider_b, "Singapore", "b-1"),
            (provider_a, "Japan", "a-2"),
            (provider_b, "Singapore", "b-2"),
        ]
        cursor_file = Path(self._task_environment_temp.name) / "pool-cursor.json"
        health_file = Path(self._task_environment_temp.name) / "provider-health.json"
        health_file.write_text(json.dumps({"providers": {
            "a": {
                "consecutive_failures": 3,
                "cooldown_until": 2000.0,
                "updated_at": 1000.0,
            }
        }}), encoding="utf-8")

        with patch.object(
            task_runner, "CLASH_SUBSCRIPTIONS", (provider_a, provider_b)
        ), patch.object(
            task_runner, "CLASH_POOL_CURSOR_FILE", cursor_file
        ), patch.object(
            task_runner, "CLASH_PROVIDER_HEALTH_FILE", health_file
        ), patch.object(
            task_runner, "clash_pool_candidates", return_value=candidates
        ), patch.object(
            task_runner.ClashVpnManager, "load_runtime", return_value=None
        ), patch.object(
            task_runner.ClashVpnManager, "_active_leases", return_value=(set(), set())
        ), patch.object(task_runner.time, "time", return_value=1001.0):
            selected_subscription, selected_node = task_runner.select_clash_subscription(
                task, 1
            )

        self.assertEqual(selected_subscription, provider_b)
        self.assertEqual(selected_node, "b-1")

    def test_completed_clash_pool_refreshes_latest_nodes_and_skips_leases(self) -> None:
        task = record_to_task(self.sample(), 1)
        subscription = task_runner.ClashSubscription(
            name="provider-a",
            config="provider-a.yaml",
            group="provider-a",
        )
        old_candidates = [
            (subscription, "Japan", "old-1"),
            (subscription, "Japan", "old-2"),
        ]
        refreshed_candidates = [
            (subscription, "Japan", "new-1"),
            (subscription, "Japan", "new-2"),
        ]
        cursor_file = Path(self._task_environment_temp.name) / "pool-cursor.json"
        cursor_file.write_text(json.dumps({
            "layout_version": task_runner.CLASH_POOL_LAYOUT_VERSION,
            "cursor": 2,
            "pool_round": 1,
            "candidate_count": len(old_candidates),
            "round_complete": True,
            "pool_signature": task_runner._clash_pool_signature(old_candidates),
            "provider": "provider-a",
            "node": "old-2",
        }), encoding="utf-8")
        leased = {task_runner.ClashVpnManager.lease_key("provider-a", "new-1")}

        with patch.object(
            task_runner, "CLASH_POOL_CURSOR_FILE", cursor_file
        ), patch.object(
            task_runner.ClashVpnManager, "load_runtime", return_value=None
        ), patch.object(
            task_runner,
            "clash_pool_candidates",
            side_effect=[old_candidates, refreshed_candidates],
        ) as load_candidates, patch.object(
            task_runner.ClashVpnManager,
            "_active_leases",
            return_value=(leased, set()),
        ):
            selected_subscription, selected_node = (
                task_runner.select_clash_subscription(task, 1)
            )

        self.assertEqual(selected_subscription, subscription)
        self.assertEqual(selected_node, "new-2")
        self.assertEqual(load_candidates.call_count, 2)
        cursor_state = json.loads(cursor_file.read_text(encoding="utf-8"))
        self.assertEqual(cursor_state["pool_round"], 2)
        self.assertTrue(cursor_state["round_complete"])

    def test_leased_tail_refreshes_pool_during_same_allocation(self) -> None:
        task = record_to_task(self.sample(), 1)
        subscription = task_runner.ClashSubscription(
            name="provider-a",
            config="provider-a.yaml",
            group="provider-a",
        )
        old_candidates = [
            (subscription, "Japan", "old-1"),
            (subscription, "Japan", "old-2"),
        ]
        refreshed_candidates = [
            (subscription, "Singapore", "new-1"),
        ]
        cursor_file = Path(self._task_environment_temp.name) / "pool-cursor.json"
        cursor_file.write_text(json.dumps({
            "layout_version": task_runner.CLASH_POOL_LAYOUT_VERSION,
            "cursor": 1,
            "pool_round": 3,
            "candidate_count": len(old_candidates),
            "round_complete": False,
            "pool_signature": task_runner._clash_pool_signature(old_candidates),
            "provider": "provider-a",
            "node": "old-1",
        }), encoding="utf-8")
        old_lease = task_runner.ClashVpnManager.lease_key("provider-a", "old-2")

        with patch.object(
            task_runner, "CLASH_POOL_CURSOR_FILE", cursor_file
        ), patch.object(
            task_runner.ClashVpnManager, "load_runtime", return_value=None
        ), patch.object(
            task_runner,
            "clash_pool_candidates",
            side_effect=[old_candidates, refreshed_candidates],
        ) as load_candidates, patch.object(
            task_runner.ClashVpnManager,
            "_active_leases",
            side_effect=[({old_lease}, set()), (set(), set())],
        ):
            _selected_subscription, selected_node = (
                task_runner.select_clash_subscription(task, 1)
            )

        self.assertEqual(selected_node, "new-1")
        self.assertEqual(load_candidates.call_count, 2)
        cursor_state = json.loads(cursor_file.read_text(encoding="utf-8"))
        self.assertEqual(cursor_state["pool_round"], 4)
        self.assertTrue(cursor_state["round_complete"])

    def test_booking_processes_account_when_session_is_not_fresh(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            with patch.object(
                task_runner, "session_is_fresh", return_value=False
            ), patch.object(
                task_runner,
                "process_task",
                return_value={
                    "status": "schedule_query_no_data",
                    "unavailable_reason": "no_consular_posts",
                    "all_schedule_days": [],
                },
            ) as process_task, patch.object(
                task_runner, "ProtocolApiClient"
            ) as protocol_client:
                result = task_runner.book_task_now(task)

        process_task.assert_called_once_with(task)
        protocol_client.assert_not_called()
        self.assertEqual(result["status"], "appointment_skipped_no_schedule_data")
        self.assertEqual(result["unavailable_reason"], "no_consular_posts")
        self.assertEqual(
            result["unavailable_reason_message"],
            "\u5f53\u524d\u7533\u8bf7\u6ca1\u6709\u53ef\u7528\u9886\u9986\u4f4d\u7f6e",
        )
        self.assertFalse(result["session_reused"])

    def test_booking_reuses_pending_context_with_fresh_session(self) -> None:
        task = record_to_task(self.sample(), 1)
        task_runner.take_live_schedule_context(task)
        api = Mock()
        live_schedule = {
            'appd': 'APPD',
            'token': 'DATE_TOKEN',
            'schedule_days': [],
            'unavailable_reason': None,
        }
        task_runner.save_live_schedule_context(task, live_schedule)

        with patch.object(
            task_runner, 'session_is_fresh', return_value=True
        ), patch.object(
            task_runner, 'connect_task_browser_api', return_value=api
        ) as connect_api, patch.object(
            task_runner, 'schedule_days_with_context_cache'
        ) as extra_date_query, patch.object(
            task_runner, 'process_task'
        ) as process_task:
            result_api, schedule, session_reused = (
                task_runner.prepare_booking_schedule(task)
            )

        connect_api.assert_called_once_with(task)
        extra_date_query.assert_not_called()
        process_task.assert_not_called()
        self.assertIs(result_api, api)
        self.assertIs(schedule, live_schedule)
        self.assertTrue(session_reused)
        self.assertIsNone(task_runner.take_live_schedule_context(task))

    def test_booking_stops_when_login_query_context_is_missing(self) -> None:
        task = record_to_task(self.sample(), 1)
        task_runner.take_live_schedule_context(task)
        api = Mock()
        query_result = {
            'status': 'schedule_query_success',
            'all_schedule_days': [{'Date': '2026-05-15'}],
            'appointment_mode': 'schedule',
        }

        with patch.object(
            task_runner, 'session_is_fresh', return_value=False
        ), patch.object(
            task_runner, 'process_task', return_value=query_result
        ) as process_task, patch.object(
            task_runner, 'connect_task_browser_api', return_value=api
        ) as connect_api, patch.object(
            task_runner, 'schedule_days_with_context_cache'
        ) as extra_date_query:
            with self.assertRaisesRegex(
                task_runner.ProtocolError, 'duplicate date request'
            ):
                task_runner.prepare_booking_schedule(task)

        process_task.assert_called_once_with(task)
        connect_api.assert_called_once_with(task)
        extra_date_query.assert_not_called()
        api.close.assert_called_once_with()

    def test_booking_reuses_schedule_context_created_during_login_query(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, 'TASK_ENVIRONMENT_DIR', Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            api = Mock()
            live_schedule = {
                'appd': 'APPD',
                'token': 'DATE_TOKEN',
                'schedule_days': [{'ID': None, 'Date': '2026-05-15'}],
                'unavailable_reason': None,
            }

            def process_and_save(current_task):
                task_runner.save_live_schedule_context(current_task, live_schedule)
                return {
                    'status': 'schedule_query_success',
                    'all_schedule_days': live_schedule['schedule_days'],
                    'appointment_mode': 'schedule',
                }

            with patch.object(
                task_runner, 'session_is_fresh', return_value=False
            ), patch.object(
                task_runner, 'process_task', side_effect=process_and_save
            ) as process_task, patch.object(
                task_runner, 'connect_task_browser_api', return_value=api
            ) as connect_api, patch.object(
                task_runner, 'schedule_days_with_context_cache'
            ) as extra_date_query:
                result_api, schedule, session_reused = (
                    task_runner.prepare_booking_schedule(task)
                )

        process_task.assert_called_once_with(task)
        connect_api.assert_called_once_with(task)
        extra_date_query.assert_not_called()
        self.assertIs(result_api, api)
        self.assertIs(schedule, live_schedule)
        self.assertFalse(session_reused)

    def test_rejected_booking_never_updates_server_task_status(self) -> None:
        """网站未确认全部预约成功时，服务器任务状态必须保持原值。"""

        task = record_to_task(self.sample(), 1)
        api = Mock()
        api.schedule_entries.return_value = {
            "entries": [{"Time": "11:30", "Num": 1}],
            "token": "ENTRY_TOKEN",
        }
        api.submit_appointment.return_value = {
            "HasError": False,
            "AllScheduled": False,
            "Message": "An error has occurred!",
        }
        schedule = {
            "appd": "APPD",
            "token": "DATE_TOKEN",
            "schedule_days": [{"ID": "DAY_ID", "Date": "2026-05-15"}],
            "unavailable_reason": None,
            "is_reschedule": False,
        }

        with patch.object(
            task_runner, "recycle_expired_account_cycle", return_value=False
        ), patch.object(
            task_runner, "connect_task_browser_api", return_value=api
        ), patch.object(
            task_runner, "update_booking_success"
        ) as update:
            with self.assertRaisesRegex(RuntimeError, "Appointment API rejected"):
                task_runner.book_task_now(task, schedule)

        update.assert_not_called()
        api.close.assert_called_once_with()
        self.assertIsNone(task_runner.take_live_schedule_context(task))

    def test_booking_entries_and_submit_refresh_challenge_without_relogin(self) -> None:
        task = record_to_task(self.sample(), 1)
        api = Mock()
        api.schedule_entries.side_effect = [
            task_runner.CloudflareChallenge("entries challenge"),
            {
                "entries": [{
                    "Num": 1,
                    "Time": "11:30",
                    "EntriesAvailable": 1,
                }],
                "token": "ENTRY-TOKEN",
            },
        ]
        api.submit_appointment.side_effect = [
            task_runner.CloudflareChallenge("submit challenge"),
            {"HasError": False, "AllScheduled": True},
        ]
        schedule = {
            "appd": "APPD",
            "token": "DATE-TOKEN",
            "schedule_days": [{"ID": "DAY", "Date": "2026-05-15"}],
            "unavailable_reason": None,
            "is_reschedule": False,
            "appointment_mode": "schedule",
        }

        with patch.object(
            task_runner, "recycle_expired_account_cycle", return_value=False
        ), patch.object(
            task_runner, "connect_task_browser_api", return_value=api
        ), patch.object(
            task_runner,
            "refresh_booking_browser_clearance",
            return_value=task_runner.PORTAL_HOME_URL,
        ) as refresh, patch.object(
            task_runner, "update_booking_success", return_value={"http_status": 200}
        ) as update, patch.object(task_runner, "login_task") as login:
            result = task_runner.book_task_now(task, schedule)

        self.assertEqual(result["status"], "appointment_success")
        self.assertEqual(api.schedule_entries.call_count, 2)
        self.assertEqual(api.submit_appointment.call_count, 2)
        self.assertEqual(
            [call.args[1] for call in refresh.call_args_list],
            ["query_entries", "submit_appointment"],
        )
        login.assert_not_called()
        update.assert_not_called()
        self.assertTrue(result["post_success_pending"])
        api.close.assert_called_once_with()

    def test_booking_success_side_effects_notify_and_update_in_one_worker(self) -> None:
        task = record_to_task(self.sample(), 1)
        result = {
            "task_id": task.task_id,
            "status": "appointment_success",
            "date": "2026-05-15",
            "time": "11:30",
        }
        with patch.object(
            task_runner, "notify_booking_success", return_value=True
        ) as notify, patch.object(
            task_runner,
            "update_booking_success",
            return_value={"http_status": 200},
        ) as update:
            output = task_runner.complete_booking_success_side_effects(
                task,
                result,
                notifications_enabled=True,
            )

        notify.assert_called_once_with(task, result)
        update.assert_called_once_with(task)
        self.assertTrue(output["notification_sent"])
        self.assertEqual(output["server_update"], {"http_status": 200})
        self.assertIsNone(output["server_update_error"])

    def test_booking_challenge_return_to_login_stops_without_action_retry(self) -> None:
        task = record_to_task(self.sample(), 1)
        action = Mock(side_effect=task_runner.CloudflareChallenge("challenge"))
        with patch.object(
            task_runner,
            "refresh_booking_browser_clearance",
            side_effect=task_runner.ChallengeRefreshReturnedToLogin("login"),
        ):
            with self.assertRaises(task_runner.ChallengeRefreshReturnedToLogin):
                task_runner.booking_fetch_with_challenge_recovery(
                    task, "query_entries", action
                )

        action.assert_called_once_with()

    # 多日期窗口、精确时间范围和同中心同类型任务匹配。
    def test_task_pre_generates_every_inclusive_target_date(self) -> None:
        task = record_to_task(self.sample())
        self.assertEqual(task.target_dates, (
            "2026-05-13", "2026-05-14", "2026-05-15",
            "2026-05-16", "2026-05-17", "2026-05-18",
            "2026-05-19", "2026-05-20", "2026-05-21",
        ))

    def test_task_pre_generates_daily_time_windows(self) -> None:
        task = record_to_task(self.sample())
        self.assertEqual(len(task.target_schedule_windows), 9)
        self.assertEqual(
            (
                task.target_schedule_windows[0].date,
                task.target_schedule_windows[0].time_start,
                task.target_schedule_windows[0].time_end,
            ),
            ("2026-05-13", "11:11", "23:11"),
        )
        self.assertEqual(task.target_schedule_windows[-1].date, "2026-05-21")

    def test_two_booking_ranges_are_expanded_and_keep_their_own_times(self) -> None:
        record = self.sample()
        record["bookData"] = json.dumps([
            {
                "start_time": "2026-05-13",
                "end_time": "2026-05-15",
                "time_start": "09:00",
                "time_end": "11:00",
            },
            {
                "start_time": "2026-05-20",
                "end_time": "2026-05-21",
                "time_start": "14:00",
                "time_end": "17:00",
            },
        ])
        task = record_to_task(record)
        self.assertEqual(task.target_dates, (
            "2026-05-13", "2026-05-14", "2026-05-15",
            "2026-05-20", "2026-05-21",
        ))
        self.assertEqual(
            [(item.date, item.time_start, item.time_end) for item in task.target_schedule_windows],
            [
                ("2026-05-13", "09:00", "11:00"),
                ("2026-05-14", "09:00", "11:00"),
                ("2026-05-15", "09:00", "11:00"),
                ("2026-05-20", "14:00", "17:00"),
                ("2026-05-21", "14:00", "17:00"),
            ],
        )

    def test_shared_center_result_matches_each_tasks_exact_dates(self) -> None:
        task = record_to_task(self.sample())
        available = [
            {"Date": "2026-05-15T00:00:00Z"},
            {"Date": "2026-06-01T00:00:00Z"},
        ]
        self.assertEqual(
            [item["Date"] for item in matching_days_for_task(task, available)],
            ["2026-05-15T00:00:00Z"],
        )

    def test_time_entry_must_match_the_days_own_window(self) -> None:
        task = record_to_task(self.sample())
        day = {"Date": "2026-05-15T00:00:00Z"}
        entries = [
            {"Num": 1, "Time": "10:30", "EntriesAvailable": 1},
            {"Num": 2, "Time": "11:30", "EntriesAvailable": 1},
            {"Num": 3, "Time": "23:30", "EntriesAvailable": 1},
        ]
        self.assertEqual(select_entry_for_task(task, day, entries)["Num"], 2)

    def test_live_schedule_context_is_consumed_once_for_immediate_booking(self) -> None:
        task = record_to_task(self.sample())
        schedule = {"appd": "APPD", "token": "DATE_TOKEN", "schedule_days": []}
        task_runner.save_live_schedule_context(task, schedule)
        self.assertIs(task_runner.take_live_schedule_context(task), schedule)
        self.assertIsNone(task_runner.take_live_schedule_context(task))

    def test_pause_key_is_shared_by_same_account(self) -> None:
        first = record_to_task(self.sample())
        other = self.sample()
        other["id"] = "18"
        second = record_to_task(other)
        self.assertEqual(task_pause_key(first), task_pause_key(second))

    # 账号冷却、任务成功移除和批次调度持久化。
    def test_account_cooldown_is_persistent_and_records_exit_ip(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample())
            task.vpn_state_file.parent.mkdir(parents=True, exist_ok=True)
            task.vpn_state_file.write_text(
                json.dumps({"exit_ip": "203.0.113.8"}), encoding="utf-8"
            )
            state_file = Path(directory) / "cooldowns.json"
            cooldowns = {}
            item = task_runner.set_account_cooldown(
                task,
                cooldowns,
                3686,
                reason="schedule_http_429",
                retry_after_seconds=3086,
                path=state_file,
                now_timestamp=1000,
            )
            loaded = task_runner.load_account_cooldowns(
                state_file, now_timestamp=1001
            )
            key = task_pause_key(task)
            self.assertEqual(item["deadline"], 4686)
            self.assertEqual(loaded[key]["exit_ip"], "203.0.113.8")
            self.assertEqual(loaded[key]["retry_after_seconds"], 3086)
            self.assertEqual(
                task_runner.account_cooldown_remaining(
                    loaded, key, now_timestamp=1001
                ),
                3685,
            )

    def test_expired_account_cooldown_is_discarded(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            state_file = Path(directory) / "cooldowns.json"
            state_file.write_text(json.dumps({
                "accounts": {"ACCOUNT": {"deadline": 1000}}
            }), encoding="utf-8")
            self.assertEqual(
                task_runner.load_account_cooldowns(state_file, now_timestamp=1001),
                {},
            )

    def test_successfully_booked_task_is_removed_from_collection(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        second = record_to_task(second_record, 2)
        tasks = [first, second]
        removed_count = task_runner.remove_task_from_collection(tasks, first.task_id)
        self.assertEqual(removed_count, 1)
        self.assertEqual([task.task_id for task in tasks], [second.task_id])

    def test_scheduler_removes_task_immediately_after_booking_success(self) -> None:
        task = record_to_task(self.sample(), 1)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [task]

        query_result = {
            "task_id": task.task_id,
            "status": "schedule_query_success",
            "all_schedule_days": [{"Date": "2026-05-15T00:00:00Z"}],
            "unavailable_reason": None,
        }
        appointment_result = {
            "task_id": task.task_id,
            "status": "appointment_success",
            "date": "2026-05-15",
            "time": "11:30",
            "post_success_pending": True,
        }
        original_remove = task_runner.remove_task_from_collection
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", return_value=query_result
        ), patch.object(
            task_runner, "book_task_now", return_value=appointment_result
        ), patch.object(
            task_runner, "notify_query_result", return_value=True
        ), patch.object(
            task_runner, "submit_background_side_effect"
        ) as background_submit, patch.object(
            task_runner, "session_is_fresh", return_value=True
        ), patch.object(
            task_runner,
            "remove_task_from_collection",
            wraps=original_remove,
        ) as remove, patch.object(
            task_runner, "retire_account_environment"
        ) as retire:
            exit_code = asyncio.run(task_runner.scheduler(
                once=True,
                notifications_enabled=True,
            ))

        self.assertEqual(exit_code, 0)
        remove.assert_called_once()
        self.assertEqual(remove.call_args.args[1], task.task_id)
        retire.assert_called_once_with(task)
        self.assertEqual(
            [call.args[0] for call in background_submit.call_args_list],
            [
                "matching_notification",
                "booking_success_notification_and_server_update",
            ],
        )

    def test_scheduler_deletes_environment_after_booking_failure(self) -> None:
        task = record_to_task(self.sample(), 1)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [task]

        query_result = {
            "task_id": task.task_id,
            "status": "schedule_query_success",
            "all_schedule_days": [{"Date": "2026-05-15T00:00:00Z"}],
            "unavailable_reason": None,
        }
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", return_value=query_result
        ), patch.object(
            task_runner, "book_task_now", side_effect=RuntimeError("booking failed")
        ), patch.object(
            task_runner, "retire_account_environment"
        ) as retire:
            exit_code = asyncio.run(task_runner.scheduler(once=True))

        self.assertEqual(exit_code, 0)
        retire.assert_called_once_with(task)

    def test_scheduler_retains_environment_after_authenticated_booking_block(self) -> None:
        task = record_to_task(self.sample(), 1)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [task]

        query_result = {
            "task_id": task.task_id,
            "status": "schedule_query_success",
            "all_schedule_days": [{"Date": "2026-05-15T00:00:00Z"}],
            "unavailable_reason": None,
        }
        deferred = task_runner.TemporaryBlockDeferred(
            "booking_query_entries",
            35.0,
            api_client.TemporaryCloudflareBlocked("still blocked after login"),
        )
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", return_value=query_result
        ), patch.object(
            task_runner, "book_task_now", side_effect=deferred
        ), patch.object(
            task_runner, "session_is_fresh", return_value=True
        ), patch.object(
            task_runner, "retire_account_environment"
        ) as retire, patch("builtins.print") as print_mock:
            exit_code = asyncio.run(task_runner.scheduler(once=True))

        self.assertEqual(exit_code, 0)
        retire.assert_not_called()
        emitted = "\n".join(
            call.args[0]
            for call in print_mock.call_args_list
            if call.args and isinstance(call.args[0], str)
        )
        self.assertIn('"status": "appointment_temporary_block_deferred"', emitted)
        self.assertIn(
            '"status": "booking_environment_retained_after_temporary_block"',
            emitted,
        )

    def test_scheduler_deletes_environment_after_query_rate_limit(self) -> None:
        task = record_to_task(self.sample(), 1)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [task]

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ACCOUNT_COOLDOWN_STATE_FILE", Path(directory) / "cooldowns.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner,
            "process_task",
            side_effect=ScheduleRateLimited("rate limited", retry_after=60),
        ), patch.object(
            task_runner, "retire_account_environment"
        ) as retire:
            exit_code = asyncio.run(task_runner.scheduler(once=True))

        self.assertEqual(exit_code, 0)
        retire.assert_called_once_with(task)

    def test_query_only_scheduler_never_submits_appointment(self) -> None:
        task = record_to_task(self.sample(), 1)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [task]

        query_result = {
            "task_id": task.task_id,
            "status": "schedule_query_success",
            "all_schedule_days": [{"Date": "2026-05-15T00:00:00Z"}],
            "unavailable_reason": None,
        }
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", return_value=query_result
        ), patch.object(
            task_runner, "book_task_now"
        ) as book:
            exit_code = asyncio.run(task_runner.scheduler(
                once=True,
                booking_enabled=False,
            ))

        self.assertEqual(exit_code, 0)
        book.assert_not_called()

    def test_scheduler_books_query_account_first_then_other_accounts_in_parallel(self) -> None:
        first_record = self.sample()
        first_record["center"] = "北京_beijing"
        first = record_to_task(first_record, 1)
        records = []
        for task_id, username in (("16", "matched-task-16"), ("19", "third-account")):
            record = self.sample()
            record["id"] = task_id
            record["center"] = "北京_beijing"
            applicants = json.loads(record["applicationData"])
            applicants[0]["surname"] = username
            record["applicationData"] = json.dumps(applicants)
            records.append(record_to_task(record, len(records) + 2))
        second, third = records
        different_center_record = self.sample()
        different_center_record["id"] = "20"
        different_center_record["center"] = "广州_guangzhou"
        applicants = json.loads(different_center_record["applicationData"])
        applicants[0]["surname"] = "different-center-account"
        different_center_record["applicationData"] = json.dumps(applicants)
        different_center = record_to_task(different_center_record, 4)

        different_type_record = self.sample()
        different_type_record["id"] = "21"
        different_type_record["center"] = "北京_beijing"
        applicants = json.loads(different_type_record["applicationData"])
        applicants[0]["surname"] = "different-type-account"
        different_type_record["applicationData"] = json.dumps(applicants)
        different_type = replace(
            record_to_task(different_type_record, 5),
            visa_class="F1",
        )
        fetch_count = 0

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            nonlocal fetch_count
            fetch_count += 1
            return [first, second, third, different_center, different_type]

        query_result = {
            "task_id": first.task_id,
            "status": "schedule_query_success",
            "all_schedule_days": [{"Date": "2026-05-15T00:00:00Z"}],
            "unavailable_reason": None,
        }
        call_order: list[str] = []
        order_lock = threading.Lock()
        parallel_barrier = threading.Barrier(2)

        def fake_book(task: task_runner.UsVisaTask) -> dict[str, object]:
            with order_lock:
                call_order.append(task.task_id)
            if task.task_id != first.task_id:
                parallel_barrier.wait(timeout=2)
            return {"task_id": task.task_id, "status": "no_matching_time_entry"}

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", return_value=query_result
        ), patch.object(
            task_runner, "book_task_now", side_effect=fake_book
        ):
            exit_code = asyncio.run(task_runner.scheduler(once=True))

        self.assertEqual(exit_code, 0)
        self.assertEqual(fetch_count, 1)
        self.assertEqual(call_order[0], first.task_id)
        self.assertEqual(set(call_order[1:]), {second.task_id, third.task_id})
        self.assertIn("us_16", call_order)
        self.assertNotIn(different_center.task_id, call_order)
        self.assertNotIn(different_type.task_id, call_order)

    def test_scheduler_limits_shared_availability_to_three_accounts(self) -> None:
        tasks: list[task_runner.UsVisaTask] = []
        for position, (task_id, username) in enumerate((
            ("30", "release-account-30"),
            ("31", "release-account-31"),
            ("32", "release-account-32"),
            ("33", "release-account-33"),
            ("34", "release-account-34"),
        ), 1):
            record = self.sample()
            record["id"] = task_id
            record["center"] = "北京_beijing"
            applicants = json.loads(record["applicationData"])
            applicants[0]["surname"] = username
            record["applicationData"] = json.dumps(applicants)
            tasks.append(record_to_task(record, position))

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return tasks

        query_result = {
            "task_id": tasks[0].task_id,
            "status": "schedule_query_success",
            "all_schedule_days": [{"Date": "2026-05-15T00:00:00Z"}],
            "unavailable_reason": None,
        }
        booking_task_ids: list[str] = []

        def fake_book(task: task_runner.UsVisaTask) -> dict[str, object]:
            booking_task_ids.append(task.task_id)
            return {"task_id": task.task_id, "status": "no_matching_time_entry"}

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE", 3
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", return_value=query_result
        ), patch.object(
            task_runner, "book_task_now", side_effect=fake_book
        ), patch("builtins.print") as print_mock:
            exit_code = asyncio.run(task_runner.scheduler(once=True))

        emitted = []
        for print_call in print_mock.call_args_list:
            if not print_call.args or not isinstance(print_call.args[0], str):
                continue
            try:
                emitted.append(json.loads(print_call.args[0]))
            except json.JSONDecodeError:
                continue
        match_summary = next(
            item
            for item in emitted
            if item.get("status") == "shared_availability_match_summary"
        )

        self.assertEqual(exit_code, 0)
        self.assertEqual(booking_task_ids[0], tasks[0].task_id)
        self.assertEqual(set(booking_task_ids), {
            tasks[0].task_id,
            tasks[1].task_id,
            tasks[2].task_id,
        })
        self.assertEqual(len(booking_task_ids), 3)
        self.assertEqual(match_summary["selected_booking_task_ids"], [
            tasks[0].task_id,
            tasks[1].task_id,
            tasks[2].task_id,
        ])
        self.assertEqual(match_summary["deferred_matched_task_ids"], [
            tasks[3].task_id,
            tasks[4].task_id,
        ])
        self.assertEqual(match_summary["matched_booking_account_limit"], 3)

    def test_scheduler_runs_duplicate_task_id_only_once_per_batch(self) -> None:
        first = record_to_task(self.sample(), 1)
        duplicate_record = self.sample()
        applicants = json.loads(duplicate_record["applicationData"])
        applicants[0]["surname"] = "duplicate-task-other-account"
        duplicate_record["applicationData"] = json.dumps(applicants)
        duplicate = record_to_task(duplicate_record, 2)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [first, duplicate]

        query_result = {
            "task_id": first.task_id,
            "status": "schedule_query_success",
            "all_schedule_days": [],
            "unavailable_reason": None,
        }

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 2
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", return_value=query_result
        ) as process:
            exit_code = asyncio.run(task_runner.scheduler(
                once=True,
                booking_enabled=False,
            ))

        self.assertEqual(exit_code, 0)
        self.assertEqual(first.task_id, duplicate.task_id)
        process.assert_called_once_with(first)

    def test_success_update_sets_server_booking_status(self) -> None:
        task = record_to_task(self.sample())
        response = type("Response", (), {
            "status_code": 200,
            "text": '{"code":0}',
            "raise_for_status": lambda self: None,
            "json": lambda self: {"code": 0},
        })()
        with patch.object(task_runner.provider_requests, "post", return_value=response) as post:
            update_booking_success(task)
        payload = post.call_args.kwargs["data"]
        self.assertEqual(payload["id"], "17")
        self.assertEqual(payload["bookStatue"], "1")
        self.assertEqual(payload["bookStatueOpear"], "2")

    def test_server_status_requires_explicit_all_scheduled_success(self) -> None:
        self.assertTrue(appointment_submission_succeeded({
            "HasError": False,
            "AllScheduled": True,
        }))
        self.assertFalse(appointment_submission_succeeded({
            "HasError": False,
            "AllScheduled": False,
        }))
        self.assertFalse(appointment_submission_succeeded({
            "HasError": False,
        }))
        self.assertFalse(appointment_submission_succeeded({
            "HasError": True,
            "AllScheduled": True,
        }))

    def test_success_update_without_record_id_never_calls_server(self) -> None:
        task = record_to_task(self.sample())
        task = replace(task, record={
            key: value for key, value in task.record.items() if key != "id"
        })
        with patch.object(task_runner.provider_requests, "post") as post:
            with self.assertRaisesRegex(ValueError, "no record id"):
                update_booking_success(task)
        post.assert_not_called()

    def test_success_update_rejects_mismatched_task_and_record_ids(self) -> None:
        task = record_to_task(self.sample())
        task = replace(task, task_id="us_16")
        with patch.object(task_runner.provider_requests, "post") as post:
            with self.assertRaisesRegex(ValueError, "task id and record id differ"):
                update_booking_success(task)
        post.assert_not_called()

    def test_account_interval_uses_configured_value_plus_or_minus_jitter(self) -> None:
        base_interval = task_runner.ACCOUNT_QUERY_INTERVAL_SECONDS
        with patch.object(task_runner.secrets, "randbelow", return_value=0):
            self.assertEqual(query_interval_seconds(1), base_interval - 10)
        with patch.object(task_runner.secrets, "randbelow", return_value=10_000):
            self.assertEqual(query_interval_seconds(5), base_interval)
        with patch.object(task_runner.secrets, "randbelow", return_value=20_000):
            self.assertEqual(query_interval_seconds(5), base_interval + 10)

    def test_online_slots_are_evenly_staggered_inside_full_interval(self) -> None:
        with patch.object(task_runner, "ACCOUNT_QUERY_INTERVAL_SECONDS", 300):
            self.assertEqual(task_runner.aggregate_query_spacing_seconds(2), 150)
            self.assertEqual(task_runner.slot_query_stagger_seconds(1, 2), 0)
            self.assertEqual(task_runner.slot_query_stagger_seconds(2, 2), 150)
            self.assertEqual(task_runner.slot_query_stagger_seconds(1, 3), 0)
            self.assertEqual(task_runner.slot_query_stagger_seconds(2, 3), 100)
            self.assertEqual(task_runner.slot_query_stagger_seconds(3, 3), 200)
            self.assertEqual(task_runner.worker_start_delay_seconds(1, 60), 0)
            self.assertEqual(task_runner.worker_start_delay_seconds(2, 60), 60)
            self.assertEqual(task_runner.worker_start_delay_seconds(3, 60), 120)

    def test_account_lifecycle_allows_only_three_completed_queries(self) -> None:
        task = record_to_task(self.sample())
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ), patch.object(
            task_runner, "MAX_QUERIES_PER_ACCOUNT_LIFECYCLE", 3
        ):
            started_at = task_runner.ensure_account_lifecycle_started(task)
            self.assertEqual(task_runner.account_lifecycle_query_count(task), 0)
            self.assertFalse(
                task_runner.account_lifecycle_query_limit_reached(task)
            )

            self.assertEqual(
                task_runner.increment_account_lifecycle_query_count(task), 1
            )
            self.assertEqual(
                task_runner.increment_account_lifecycle_query_count(task), 2
            )
            self.assertEqual(
                task_runner.increment_account_lifecycle_query_count(task), 3
            )

            self.assertEqual(
                task_runner.account_lifecycle_started_at(task), started_at
            )
            self.assertEqual(task_runner.account_lifecycle_query_count(task), 3)
            self.assertTrue(
                task_runner.account_lifecycle_query_limit_reached(task)
            )

    def test_daily_query_counts_are_restart_safe_and_reset_next_day(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "daily.json"
            today = task_runner.datetime(
                2026, 12, 10, 8, 0, tzinfo=task_runner.CHINA_TIMEZONE
            )
            task = record_to_task(self.sample())
            counts: dict[str, int] = {}
            with patch.object(task_runner, "DAILY_QUERY_STATE_FILE", path):
                self.assertEqual(
                    task_runner.increment_daily_query_count(task, counts, now=today), 1
                )
                self.assertEqual(task_runner.load_daily_query_counts(today), counts)
                tomorrow = today + task_runner.timedelta(days=1)
                self.assertEqual(task_runner.load_daily_query_counts(tomorrow), {})

    def test_matched_booking_can_use_two_extra_daily_queries(self) -> None:
        task = record_to_task(self.sample())
        key = task_pause_key(task)
        counts = {key: 2}
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "MAX_DAILY_QUERIES_PER_ACCOUNT", 2
        ), patch.object(
            task_runner, "MATCHED_BOOKING_EXTRA_QUERIES", 2
        ):
            first = task_runner.reserve_matched_booking_query(task, counts)
            second = task_runner.reserve_matched_booking_query(task, counts)
            blocked_result = task_runner.reserve_matched_booking_query(task, counts)

        self.assertEqual(first, (True, 3, 4))
        self.assertEqual(second, (True, 4, 4))
        self.assertEqual(blocked_result, (False, 4, 4))

    def test_active_window_uses_beijing_7_to_23(self) -> None:
        at_start = task_runner.datetime(
            2026, 12, 10, 7, 0, tzinfo=task_runner.CHINA_TIMEZONE
        )
        before_start = at_start - task_runner.timedelta(seconds=1)
        at_end = at_start.replace(hour=23)
        with patch.object(task_runner, "ACTIVE_START_HOUR", 7), patch.object(
            task_runner, "ACTIVE_END_HOUR", 23
        ):
            self.assertTrue(task_runner.inside_active_window(at_start))
            self.assertFalse(task_runner.inside_active_window(before_start))
            self.assertFalse(task_runner.inside_active_window(at_end))

    def test_active_window_supports_midnight_end_hour_24(self) -> None:
        at_start = task_runner.datetime(
            2026, 12, 10, 8, 0, tzinfo=task_runner.CHINA_TIMEZONE
        )
        before_midnight = task_runner.datetime(
            2026, 12, 10, 23, 59, 59, tzinfo=task_runner.CHINA_TIMEZONE
        )
        at_next_midnight = task_runner.datetime(
            2026, 12, 11, 0, 0, tzinfo=task_runner.CHINA_TIMEZONE
        )
        with patch.object(task_runner, "ACTIVE_START_HOUR", 8), patch.object(
            task_runner, "ACTIVE_END_HOUR", 24
        ):
            self.assertTrue(task_runner.inside_active_window(at_start))
            self.assertTrue(task_runner.inside_active_window(before_midnight))
            self.assertFalse(task_runner.inside_active_window(at_next_midnight))
            self.assertEqual(
                task_runner.seconds_until_active_window_end(before_midnight), 1.0
            )

    def test_next_account_skips_daily_limit(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "second-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)
        counts = {
            task_pause_key(first): task_runner.MAX_DAILY_QUERIES_PER_ACCOUNT,
            task_pause_key(second): 0,
        }
        selected = task_runner.next_eligible_account([first, second], None, counts)
        self.assertEqual(selected.username, second.username)

    def test_next_account_skips_accounts_reserved_by_other_slots(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "second-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)
        selected = task_runner.next_eligible_account(
            [first, second],
            None,
            {},
            excluded_keys={task_pause_key(first)},
        )
        self.assertEqual(selected.username, second.username)

    def test_scheduler_once_queries_only_one_account_and_persists_count(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "second-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [first, second]

        result = {
            "task_id": first.task_id,
            "status": "schedule_query_success",
            "all_schedule_days": [],
            "unavailable_reason": None,
        }
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", return_value=result
        ) as process:
            exit_code = asyncio.run(task_runner.scheduler(once=True))
            saved = task_runner.load_daily_query_counts()

        self.assertEqual(exit_code, 0)
        process.assert_called_once_with(first)
        self.assertEqual(saved[task_pause_key(first)], 1)
        self.assertNotIn(task_pause_key(second), saved)

    def test_scheduler_online_limit_two_activates_two_accounts(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "second-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [first, second]

        def fake_process(task: task_runner.UsVisaTask) -> dict[str, object]:
            return {
                "task_id": task.task_id,
                "status": "schedule_query_success",
                "all_schedule_days": [],
                "unavailable_reason": None,
            }

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 2
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", side_effect=fake_process
        ) as process:
            exit_code = asyncio.run(task_runner.scheduler(once=True))
            saved = task_runner.load_daily_query_counts()

        self.assertEqual(exit_code, 0)
        self.assertEqual([call.args[0] for call in process.call_args_list], [first, second])
        self.assertEqual(saved[task_pause_key(first)], 1)
        self.assertEqual(saved[task_pause_key(second)], 1)

    def test_scheduler_runs_distinct_execution_group_leaves_in_parallel(self) -> None:
        beijing_record = self.sample("F1")
        beijing_record["center"] = "\u5317\u4eac_beijing"
        beijing = record_to_task(beijing_record, 1)
        shanghai_record = self.sample()
        shanghai_record["id"] = "18"
        shanghai_record["center"] = "\u4e0a\u6d77_shanghai"
        applicants = json.loads(shanghai_record["applicationData"])
        applicants[0]["surname"] = "shanghai-account"
        shanghai_record["applicationData"] = json.dumps(applicants)
        shanghai = record_to_task(shanghai_record, 2)
        group_config = json.dumps([
            {
                "name": "\u5317\u4eac",
                "center": "\u5317\u4eac",
                "children": [
                    {"name": "F1", "visa_classes": ["F1"]},
                ],
            },
            {"name": "\u4e0a\u6d77", "center": "\u4e0a\u6d77"},
        ], ensure_ascii=False)
        rendezvous = threading.Barrier(2)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [beijing, shanghai]

        def fake_process(task: task_runner.UsVisaTask) -> dict[str, object]:
            rendezvous.wait(timeout=2.0)
            return {
                "task_id": task.task_id,
                "status": "schedule_query_success",
                "all_schedule_days": [],
                "unavailable_reason": None,
            }

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "EXECUTION_GROUPS_JSON", group_config
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", side_effect=fake_process
        ) as process:
            exit_code = asyncio.run(task_runner.scheduler(once=True))

        self.assertEqual(exit_code, 0)
        self.assertCountEqual(
            [call.args[0] for call in process.call_args_list],
            [beijing, shanghai],
        )

    def test_scheduler_runs_two_slots_from_one_execution_group_in_parallel(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "second-guangzhou-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)
        group_config = json.dumps([{
            "name": "\u5e7f\u5dde",
            "center": "\u5e7f\u5dde",
            "online_account_limit": 2,
        }], ensure_ascii=False)
        rendezvous = threading.Barrier(2)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [first, second]

        def fake_process(task: task_runner.UsVisaTask) -> dict[str, object]:
            rendezvous.wait(timeout=2.0)
            return {
                "task_id": task.task_id,
                "status": "schedule_query_success",
                "all_schedule_days": [],
                "unavailable_reason": None,
            }

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "EXECUTION_GROUPS_JSON", group_config
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", side_effect=fake_process
        ) as process:
            exit_code = asyncio.run(task_runner.scheduler(once=True))

        self.assertEqual(exit_code, 0)
        self.assertCountEqual(
            [call.args[0] for call in process.call_args_list],
            [first, second],
        )

    def test_scheduler_refetches_only_after_current_batch_finishes(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "second-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)
        fetched_batches = iter(([first], [first], [second], [second]))
        fetch_count = 0
        first_processed = False

        class StopScheduler(BaseException):
            pass

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            nonlocal fetch_count
            fetch_count += 1
            return next(fetched_batches)

        def fake_process(task: task_runner.UsVisaTask) -> dict[str, object]:
            nonlocal first_processed
            if task == first:
                self.assertEqual(fetch_count, 2)
                first_processed = True
                return {
                    "task_id": task.task_id,
                    "status": "schedule_query_success",
                    "all_schedule_days": [],
                    "unavailable_reason": None,
                }
            if task == second:
                self.assertEqual(fetch_count, 4)
                raise StopScheduler()
            self.fail(f"unexpected task: {task.task_id}")

        def fake_lifecycle_remaining(task: task_runner.UsVisaTask) -> float:
            if task == first and first_processed:
                return 0.0
            return 1200.0

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner,
            "account_lifecycle_remaining_seconds",
            side_effect=fake_lifecycle_remaining,
        ), patch.object(
            task_runner, "retire_account_environment", return_value=None
        ), patch.object(
            task_runner, "process_task", side_effect=fake_process
        ) as process:
            with self.assertRaises(StopScheduler):
                asyncio.run(task_runner.scheduler(
                    poll_interval=30,
                ))

        self.assertEqual(fetch_count, 4)
        self.assertEqual([call.args[0] for call in process.call_args_list], [first, second])

    def test_replacement_account_queries_without_inheriting_old_deadline(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "prepared-next-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)
        first_processed = False

        class StopScheduler(BaseException):
            pass

        class UnexpectedWait(BaseException):
            pass

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [first, second]

        def fake_process(task: task_runner.UsVisaTask) -> dict[str, object]:
            nonlocal first_processed
            if task == first:
                first_processed = True
                return {
                    "task_id": task.task_id,
                    "status": "schedule_query_success",
                    "all_schedule_days": [],
                    "unavailable_reason": None,
                }
            if task == second:
                raise StopScheduler()
            self.fail(f"unexpected task: {task.task_id}")

        def fake_lifecycle_remaining(task: task_runner.UsVisaTask) -> float:
            if task == first and first_processed:
                return 0.0
            return 1200.0

        async def reject_wait(_seconds: float) -> None:
            raise UnexpectedWait()

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ACCOUNT_COOLDOWN_STATE_FILE", Path(directory) / "cooldowns.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner,
            "account_lifecycle_remaining_seconds",
            side_effect=fake_lifecycle_remaining,
        ), patch.object(
            task_runner, "retire_account_environment", return_value=None
        ), patch.object(
            task_runner.asyncio, "sleep", new=reject_wait
        ), patch.object(
            task_runner, "process_task", side_effect=fake_process
        ) as process:
            with self.assertRaises(StopScheduler):
                asyncio.run(task_runner.scheduler(poll_interval=30))

        self.assertEqual(
            [call.args[0] for call in process.call_args_list],
            [first, second],
        )

    def test_task_end_pause_pauses_execution_group_worker(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "next-account-with-worker-pause-configured"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)
        first_processed = False
        group_config = json.dumps([{
            "name": "广州",
            "center": "广州",
            "online_account_limit": 1,
            "task_end_pause_minutes": 120,
            "active_time_ranges": ["00:00-24:00"],
        }], ensure_ascii=False)

        class StopScheduler(BaseException):
            pass

        class UnexpectedWorkerPause(BaseException):
            pass

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [first, second]

        def fake_process(task: task_runner.UsVisaTask) -> dict[str, object]:
            nonlocal first_processed
            if task == first:
                first_processed = True
                return {
                    "task_id": task.task_id,
                    "status": "schedule_query_success",
                    "all_schedule_days": [],
                    "unavailable_reason": None,
                }
            if task == second:
                raise AssertionError("second task started before worker pause expired")
            self.fail(f"unexpected task: {task.task_id}")

        def fake_lifecycle_remaining(task: task_runner.UsVisaTask) -> float:
            if task == first and first_processed:
                return 0.0
            return 1200.0

        async def reject_worker_pause(_seconds: float) -> None:
            raise UnexpectedWorkerPause()

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ACCOUNT_COOLDOWN_STATE_FILE", Path(directory) / "cooldowns.json"
        ), patch.object(
            task_runner, "EXECUTION_GROUPS_JSON", group_config
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner,
            "account_lifecycle_remaining_seconds",
            side_effect=fake_lifecycle_remaining,
        ), patch.object(
            task_runner, "retire_account_environment", return_value=None
        ), patch.object(
            task_runner.asyncio, "sleep", new=reject_worker_pause
        ), patch.object(
            task_runner, "process_task", side_effect=fake_process
        ) as process:
            with self.assertRaises(UnexpectedWorkerPause):
                asyncio.run(task_runner.scheduler(poll_interval=30))
            cooldowns = task_runner.load_account_cooldowns()

        self.assertEqual(
            [call.args[0] for call in process.call_args_list],
            [first],
        )
        self.assertGreater(
            cooldowns[task_pause_key(first)]["deadline"] - task_runner.time.time(),
            7100,
        )

    def test_query_error_pauses_only_account_and_runs_next_task(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "next-account-after-error"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)
        group_config = json.dumps([{
            "name": "广州",
            "center": "广州",
            "active_time_ranges": ["00:00-24:00"],
        }], ensure_ascii=False)

        class StopScheduler(BaseException):
            pass

        class UnexpectedWait(BaseException):
            pass

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [first, second]

        def fake_process(task: task_runner.UsVisaTask) -> dict[str, object]:
            if task == first:
                raise RuntimeError("synthetic query failure")
            if task == second:
                raise StopScheduler()
            self.fail(f"unexpected task: {task.task_id}")

        async def reject_wait(_seconds: float) -> None:
            raise UnexpectedWait()

        first.session_file.parent.mkdir(parents=True, exist_ok=True)
        first.session_file.write_text(
            json.dumps({"created_at": task_runner.time.time(), "cookies": []}),
            encoding="utf-8",
        )

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "ACCOUNT_COOLDOWN_STATE_FILE", Path(directory) / "cooldowns.json"
        ), patch.object(
            task_runner, "EXECUTION_GROUPS_JSON", group_config
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "account_lifecycle_remaining_seconds", return_value=1200.0
        ), patch.object(
            task_runner, "retire_account_environment", return_value=None
        ), patch.object(
            task_runner.asyncio, "sleep", new=reject_wait
        ), patch.object(
            task_runner, "process_task", side_effect=fake_process
        ) as process:
            with self.assertRaises(StopScheduler):
                asyncio.run(task_runner.scheduler(poll_interval=30))
            cooldowns = task_runner.load_account_cooldowns()

        self.assertIn(task_pause_key(first), cooldowns)
        self.assertEqual(
            [call.args[0] for call in process.call_args_list],
            [first, second],
        )

    def test_unmatched_same_group_task_keeps_its_default_query(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "same-group-unmatched-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)
        first_processed = False

        class StopScheduler(BaseException):
            pass

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [first, second]

        def fake_process(task: task_runner.UsVisaTask) -> dict[str, object]:
            nonlocal first_processed
            if task == first:
                first_processed = True
                return {
                    "task_id": task.task_id,
                    "status": "schedule_query_success",
                    "all_schedule_days": [{"Date": "2027-12-30T00:00:00Z"}],
                    "unavailable_reason": None,
                }
            if task == second:
                raise StopScheduler()
            self.fail(f"unexpected task: {task.task_id}")

        def fake_lifecycle_remaining(task: task_runner.UsVisaTask) -> float:
            if task == first and first_processed:
                return 0.0
            return 1200.0

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ACCOUNT_COOLDOWN_STATE_FILE", Path(directory) / "cooldowns.json"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "account_lifecycle_remaining_seconds", side_effect=fake_lifecycle_remaining
        ), patch.object(
            task_runner, "retire_account_environment", return_value=None
        ), patch.object(
            task_runner, "process_task", side_effect=fake_process
        ) as process:
            with self.assertRaises(StopScheduler):
                asyncio.run(task_runner.scheduler(poll_interval=30))

        self.assertEqual(
            [call.args[0] for call in process.call_args_list],
            [first, second],
        )

    def test_scheduler_keeps_current_account_until_lifecycle_expires(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "next-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)

        class StopScheduler(BaseException):
            pass

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [first, second]

        async def stop_at_first_wait(seconds: float) -> None:
            self.assertGreater(seconds, 0)
            raise StopScheduler()

        result = {
            "task_id": first.task_id,
            "status": "schedule_query_success",
            "all_schedule_days": [],
            "unavailable_reason": None,
        }

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "account_lifecycle_remaining_seconds", return_value=1200.0
        ), patch.object(
            task_runner.asyncio, "sleep", new=stop_at_first_wait
        ), patch.object(
            task_runner, "process_task", return_value=result
        ) as process:
            with self.assertRaises(StopScheduler):
                asyncio.run(task_runner.scheduler(poll_interval=30))

        process.assert_called_once_with(first)

    def test_cooled_account_does_not_block_refetching_another_account(self) -> None:
        first = record_to_task(self.sample(), 1)
        second_record = self.sample()
        second_record["id"] = "18"
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "next-ready-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record, 2)
        fetched_batches = iter(([first], [first], [second], [second]))
        fetch_count = 0
        sleep_calls: list[float] = []

        class StopScheduler(BaseException):
            pass

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            nonlocal fetch_count
            fetch_count += 1
            return next(fetched_batches)

        async def fake_sleep(seconds: float) -> None:
            sleep_calls.append(seconds)

        def fake_process(task: task_runner.UsVisaTask) -> dict[str, object]:
            self.assertEqual(task, second)
            raise StopScheduler()

        cooldowns = {
            task_pause_key(first): {
                "deadline": task_runner.time.time() + 600,
                "reason": "account_lifecycle_recycle_pause",
                "task_id": first.task_id,
            }
        }
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "seconds_until_active_window_end", return_value=3600.0
        ), patch.object(
            task_runner, "load_account_cooldowns", return_value=cooldowns
        ), patch.object(
            task_runner.asyncio, "sleep", new=fake_sleep
        ), patch.object(
            task_runner, "process_task", side_effect=fake_process
        ) as process:
            with self.assertRaises(StopScheduler):
                asyncio.run(task_runner.scheduler(poll_interval=30))

        self.assertEqual(fetch_count, 4)
        process.assert_called_once_with(second)
        self.assertEqual(sleep_calls, [30])

    def test_fetch_only_summary_exposes_booking_window(self) -> None:
        task = record_to_task(self.sample())
        self.assertEqual(task.booking_windows[0].start_time, "11:11")
        self.assertEqual(task.booking_windows[0].end_time, "23:11")

    def test_all_supplied_types_share_b1_b2_flow(self) -> None:
        for value in ("\u5546\u52a1", "\u65c5\u6e38", "\u63a2\u4eb2", "B1/B2"):
            self.assertEqual(normalize_visa_type(value), "B1/B2")

    def test_missing_required_field(self) -> None:
        record = self.sample()
        applicants = json.loads(record["applicationData"])
        del applicants[0]["passport_number"]
        record["applicationData"] = json.dumps(applicants)
        with self.assertRaisesRegex(ValueError, "applicationData.passport_number"):
            record_to_task(record)

    def test_center_alias_selection(self) -> None:
        posts = [
            {"ID": "1", "Name": "BEIJING (\u5317\u4eac)"},
            {"ID": "2", "Name": "GUANGZHOU (\u5e7f\u5dde)"},
        ]
        self.assertEqual(select_consular_post(posts, "\u5e7f\u5dde")["ID"], "2")

    def test_task_environment_is_account_isolated(self) -> None:
        first = record_to_task(self.sample())
        second_record = self.sample()
        applicants = json.loads(second_record["applicationData"])
        applicants[0]["surname"] = "another-account"
        second_record["applicationData"] = json.dumps(applicants)
        second = record_to_task(second_record)
        self.assertNotEqual(first.environment_dir, second.environment_dir)

    # 代理配置、指纹浏览器、Cloudflare 会话和环境轮换。
    def test_proxy_normalization(self) -> None:
        self.assertEqual(normalize_proxy("127.0.0.1:8080"), "http://127.0.0.1:8080")
        self.assertEqual(
            normalize_proxy("http://user:pass@127.0.0.1:8080"),
            "http://user:pass@127.0.0.1:8080",
        )

    def test_proxy_log_fields_hide_credentials_and_show_subnet(self) -> None:
        fields = proxy_log_fields("http://secret_user:secret_pass@218.93.131.208:39182")
        self.assertEqual(fields["proxy_ip"], "218.93.131.208")
        self.assertEqual(fields["proxy_port"], 39182)
        self.assertEqual(fields["proxy_subnet"], "218.93.131.0/24")
        self.assertNotIn("secret_user", json.dumps(fields))
        self.assertNotIn("secret_pass", json.dumps(fields))

    def test_proxy_provider_uses_configured_sequence(self) -> None:
        original = task_runner._PROXY_PROVIDER_CURSOR
        try:
            task_runner._PROXY_PROVIDER_CURSOR = 0
            self.assertEqual(task_runner.next_proxy_provider(), task_runner.PROXY_PROVIDERS[0])
        finally:
            task_runner._PROXY_PROVIDER_CURSOR = original

    def test_ipwo_direct_json_response(self) -> None:
        response = type("Response", (), {
            "text": '{"ip":"127.0.0.1","port":8080}',
            "headers": {"content-type": "application/json"},
            "json": lambda self: {"ip": "127.0.0.1", "port": 8080},
        })()
        self.assertEqual(proxy_from_response(response), "http://127.0.0.1:8080")

    def test_ipzan_three_part_auth_response(self) -> None:
        response = type("Response", (), {
            "text": "127.0.0.1:8080 proxy_user proxy_password",
            "headers": {"content-type": "text/plain; charset=utf-8"},
        })()
        self.assertEqual(
            proxy_from_response(response),
            "http://proxy_user:proxy_password@127.0.0.1:8080",
        )

    def test_tgebrowser_proxy_payload_keeps_authentication(self) -> None:
        self.assertEqual(
            parse_proxy("http://proxy_user:proxy_password@127.0.0.1:8080"),
            {
                "protocol": "http",
                "host": "127.0.0.1",
                "port": 8080,
                "username": "proxy_user",
                "password": "proxy_password",
            },
        )

    def test_sticky_proxy_rotation_changes_only_session_id(self) -> None:
        original = (
            "http://userId-224-region-any-session-oldip123-sessTime-20:"
            "proxy_password@proxy.example:6666"
        )
        with patch(
            "fingerprint_browser.secrets.choice",
            side_effect=list("newip456"),
        ):
            rotated = rotate_sticky_proxy_session(original)

        original_proxy = parse_proxy(original)
        rotated_proxy = parse_proxy(rotated)
        self.assertEqual(rotated_proxy["host"], original_proxy["host"])
        self.assertEqual(rotated_proxy["port"], original_proxy["port"])
        self.assertEqual(rotated_proxy["password"], original_proxy["password"])
        self.assertIn("session-newip456-sessTime-20", rotated_proxy["username"])
        self.assertNotEqual(rotated_proxy["username"], original_proxy["username"])

    def test_terminal_block_page_rotates_instead_of_clicking(self) -> None:
        state = {
            "title": "Attention Required! | Cloudflare",
            "text": "Sorry, you have been blocked. You are unable to access usvisascheduling.com",
            "challengeFrame": False,
        }
        self.assertTrue(blocked(state))
        self.assertFalse(challenge_active(state))

    def test_waiting_room_is_not_treated_as_admitted(self) -> None:
        state = {
            "title": "Cloudflare Waiting Room",
            "text": "You are now in line. Your estimated wait time is 3 minutes.",
            "challengeFrame": False,
        }
        self.assertTrue(waiting_room_active(state))
        self.assertTrue(challenge_active(state))
        self.assertFalse(blocked(state))

    def test_signin_page_is_not_a_b2c_authorize_document(self) -> None:
        self.assertFalse(b2c_authorize_ready({
            "url": "https://www.usvisascheduling.com/zh-CN/SignIn",
        }))
        self.assertTrue(b2c_authorize_ready({
            "url": (
                "https://atlasauth.b2clogin.com/tenant/policy/"
                "oauth2/v2.0/authorize?client_id=test"
            ),
        }))

    def test_cf_session_requires_exported_b2c_html(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "cf_session.json"
            path.write_text(json.dumps({
                "url": "https://www.usvisascheduling.com/zh-CN/SignIn",
                "cookies": [],
            }), encoding="utf-8")
            self.assertFalse(task_runner.cf_session_is_fresh(path))

            path.write_text(json.dumps({
                "url": (
                    "https://atlasauth.b2clogin.com/tenant/policy/"
                    "oauth2/v2.0/authorize"
                ),
                "b2c_page_html": "<html><form id='localAccountForm'></form></html>",
                "cookies": [],
            }), encoding="utf-8")
            self.assertTrue(task_runner.cf_session_is_fresh(path))

    def test_chromium_timeout_page_is_a_network_environment_error(self) -> None:
        state = {
            "title": "atlasauth.b2clogin.com",
            "text": "\u65e0\u6cd5\u8bbf\u95ee\u6b64\u7f51\u7ad9\n\u54cd\u5e94\u65f6\u95f4\u8fc7\u957f\nERR_TIMED_OUT",
            "challengeFrame": False,
        }
        self.assertTrue(network_error_active(state))
        self.assertEqual(network_error_code(state), "ERR_TIMED_OUT")
        self.assertTrue(issubclass(BrowserNetworkError, OSError))
        self.assertFalse(blocked(state))

    def test_chromium_chinese_proxy_failure_page_is_a_network_environment_error(self) -> None:
        state = {
            "title": "www.usvisascheduling.com",
            "text": (
                "未连接到互联网\n代理服务器出现问题，或者地址有误。\n"
                "检查代理服务器地址\nERR_PROXY_CONNECTION_FAILED"
            ),
            "challengeFrame": False,
        }
        self.assertTrue(network_error_active(state))
        self.assertEqual(network_error_code(state), "ERR_PROXY_CONNECTION_FAILED")
        self.assertFalse(challenge_active(state))

    def test_closed_browser_target_is_a_rotatable_environment_error(self) -> None:
        error = TargetClosedError("page, context or browser has been closed")
        self.assertIsInstance(error, task_runner.ROTATABLE_ENVIRONMENT_ERRORS)

    def test_browser_identity_headers_come_from_runtime_browser(self) -> None:
        class FakePage:
            @staticmethod
            def evaluate(script: str) -> dict[str, object]:
                return {
                    "userAgent": "runtime-browser-agent",
                    "languages": ["zh-CN", "zh", "en"],
                    "language": "zh-CN",
                    "userAgentData": {
                        "brands": [
                            {"brand": "Chromium", "version": "146"},
                            {"brand": "Not_A Brand", "version": "99"},
                        ],
                        "mobile": False,
                        "platform": "Windows",
                    },
                }

        headers = browser_identity_headers(FakePage())
        self.assertEqual(headers["User-Agent"], "runtime-browser-agent")
        self.assertEqual(headers["Accept-Language"], "zh-CN,zh;q=0.9,en;q=0.8")
        self.assertEqual(
            headers["Sec-CH-UA"],
            '"Chromium";v="146", "Not_A Brand";v="99"',
        )
        self.assertEqual(headers["Sec-CH-UA-Mobile"], "?0")
        self.assertEqual(headers["Sec-CH-UA-Platform"], '"Windows"')

    def test_captured_browser_headers_override_navigator_fallback(self) -> None:
        class FakePage:
            main_frame = object()

            def on(self, event: str, callback) -> None:
                self.callback = callback

            @staticmethod
            def evaluate(script: str) -> dict[str, object]:
                return {
                    "userAgent": "navigator-agent",
                    "languages": ["zh-CN", "zh"],
                    "language": "zh-CN",
                    "userAgentData": {
                        "brands": [{"brand": "Chromium", "version": "145"}],
                        "mobile": False,
                        "platform": "Windows",
                    },
                }

        page = FakePage()
        captured = install_browser_identity_capture(page)
        request = type("Request", (), {
            "resource_type": "document",
            "frame": page.main_frame,
            "all_headers": lambda self: {
                "user-agent": "captured-agent",
                "accept-language": "en-US,en;q=0.9",
                "sec-ch-ua": '"Chromium";v="146"',
                "sec-ch-ua-full-version-list": '"Chromium";v="146.0.0.0"',
                "cookie": "not-captured",
            },
        })()
        page.callback(request)
        headers = browser_identity_headers(page, captured)

        self.assertEqual(headers["User-Agent"], "captured-agent")
        self.assertEqual(headers["Accept-Language"], "en-US,en;q=0.9")
        self.assertEqual(headers["Sec-CH-UA"], '"Chromium";v="146"')
        self.assertEqual(
            headers["Sec-CH-UA-Full-Version-List"],
            '"Chromium";v="146.0.0.0"',
        )
        self.assertNotIn("Cookie", headers)

    def test_initial_navigation_proxy_failure_rotates_environment(self) -> None:
        class FailedPage:
            def goto(self, *args, **kwargs) -> None:
                raise RuntimeError(
                    "Page.goto: net::ERR_PROXY_CONNECTION_FAILED at https://example.test"
                )

        with self.assertRaisesRegex(BrowserNetworkError, "ERR_PROXY_CONNECTION_FAILED"):
            goto_with_network_handling(FailedPage(), "https://example.test")

    def test_initial_login_network_failure_rotates_to_a_new_node(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ), patch.object(
            task_runner, "NETWORK_MODE", "clash_vpn"
        ), patch.object(
            task_runner, "BLOCK_ROTATION_ATTEMPTS", 2
        ):
            task = record_to_task(self.sample(), 1)
            subscription = task_runner.ClashSubscription(
                name="provider-a",
                config="provider-a.yaml",
                group="provider-a",
            )
            runtimes = [
                Mock(
                    assignment=Mock(
                        region="日本",
                        node=f"node-{index}",
                        exit_ip=f"192.0.2.{index}",
                        exit_city="Tokyo",
                        exit_country="JP",
                    ),
                    proxy_url=f"http://127.0.0.1:{18080 + index}",
                    controller=f"http://127.0.0.1:{19090 + index}",
                    pid=1000 + index,
                    created_at=123.0,
                )
                for index in (1, 2)
            ]
            manager = Mock()
            manager.load_runtime.return_value = None
            manager.ensure_isolated.side_effect = runtimes
            browser_client = Mock()
            browser_client.ensure_persistent.return_value = FingerprintBrowserEnvironment(
                1, "test", 9222, "ws://test"
            )

            with patch.object(
                task_runner, "TgeBrowserClient", return_value=browser_client
            ), patch.object(
                task_runner, "select_clash_subscription",
                side_effect=[(subscription, "node-1"), (subscription, "node-2")],
            ), patch.object(
                task_runner, "clash_manager_for", return_value=manager
            ), patch.object(
                task_runner, "query_task_with_recovery",
                side_effect=[
                    BrowserNetworkError("ERR_PROXY_CONNECTION_FAILED"),
                    {"task_id": task.task_id, "status": "schedule_query_success"},
                ],
            ), patch.object(
                task_runner, "_clear_clash_provider_failures", return_value=False
            ):
                result = task_runner.process_task(task)

            self.assertEqual(result["status"], "schedule_query_success")
            self.assertEqual(manager.ensure_isolated.call_count, 2)
            self.assertEqual(browser_client.ensure_persistent.call_count, 2)
            # 每次新分配代理会先清理旧浏览器；第一次网络失败还会再回收一次。
            self.assertEqual(browser_client.destroy_persistent.call_count, 3)
            manager.destroy_isolated.assert_called_once()

    def test_all_legacy_login_modes_route_to_browser_fetch(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            runtime = task_runner.TaskRuntime(
                ProxyState("http://127.0.0.1:8080", 123.0, 1),
                FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
            )
            for mode in ("fetch", "browser_fetch", "browser", "protocol"):
                with self.subTest(mode=mode), patch.object(
                    task_runner, "LOGIN_MODE", mode
                ), patch.object(
                    task_runner, "ensure_cf_session", return_value=task.cf_session_file
                ), patch.object(
                    task_runner,
                    "browser_login_session",
                    return_value=task.session_file,
                ) as browser_login:
                    result = task_runner.login_task(task, runtime)

                self.assertEqual(result, task.session_file)
                browser_login.assert_called_once()
            self.assertFalse(hasattr(task_runner, "_protocol_login"))

    def test_browser_fetch_login_automation_block_sends_one_alert(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            runtime = task_runner.TaskRuntime(
                ProxyState("http://127.0.0.1:8080", 123.0, 1),
                FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
            )
            blocked = task_runner.ProtocolError(
                "Login not allowed for your account at this moment. Your account may "
                "have been temporarily blocked due to prohibited use of automation."
            )
            with patch.object(task_runner, "LOGIN_MODE", "fetch"), patch.object(
                task_runner, "ensure_cf_session", return_value=task.cf_session_file
            ), patch.object(
                task_runner, "browser_login_session", side_effect=blocked
            ) as browser_login, patch.object(
                task_runner, "notify_account_automation_blocked", return_value=True
            ) as notify:
                with self.assertRaisesRegex(
                    task_runner.ProtocolError, "Login not allowed"
                ):
                    task_runner.login_task(task, runtime)

            browser_login.assert_called_once()
            notify.assert_called_once_with(
                task,
                error=blocked,
                exit_ip=None,
            )

    def test_browser_fetch_login_answer_mismatch_sends_login_failure_alert(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            runtime = task_runner.TaskRuntime(
                ProxyState("http://127.0.0.1:8080", 123.0, 1),
                FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
            )
            mismatch = task_runner.ProtocolError(
                "Answers did not match. New questions have been selected. Please try again."
            )
            with patch.object(task_runner, "LOGIN_MODE", "fetch"), patch.object(
                task_runner, "ensure_cf_session", return_value=task.cf_session_file
            ), patch.object(
                task_runner, "browser_login_session", side_effect=mismatch
            ) as browser_login, patch.object(
                task_runner, "notify_account_login_failed", return_value=True
            ) as notify, patch.object(
                task_runner, "notify_account_automation_blocked", return_value=True
            ) as automation_notify:
                with self.assertRaisesRegex(
                    task_runner.ProtocolError, "Answers did not match"
                ):
                    task_runner.login_task(task, runtime)

            browser_login.assert_called_once()
            notify.assert_called_once_with(
                task,
                stage="login",
                error=mismatch,
                exit_ip=None,
            )
            automation_notify.assert_not_called()

    def test_prewarm_login_success_emits_diagnostic_log(self) -> None:
        task = record_to_task(self.sample(), 1)
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(321, "warm-login", 9321, "ws://warm-login"),
        )
        task.environment_dir.mkdir(parents=True, exist_ok=True)
        task_runner.prewarm_origin_file(task).write_text(
            json.dumps({
                "pool_id": "pool-login-success",
                "origin_directory": str(task.environment_dir / "origin"),
                "adopted_at": task_runner.time.time() - 2.5,
            }),
            encoding="utf-8",
        )
        clash_runtime = Mock(
            provider_name="provider-a",
            assignment=Mock(
                region="\u9999\u6e2f",
                node="\u9999\u6e2f-01",
                exit_ip="203.0.113.8",
            ),
        )

        with patch.object(
            task_runner, "ensure_cf_session", return_value=task.cf_session_file
        ), patch.object(
            task_runner, "browser_login_session", return_value=task.session_file
        ), patch.object(
            task_runner, "ensure_account_lifecycle_started"
        ), patch.object(
            task_runner, "session_remaining_seconds", return_value=1197.0
        ), patch.object(
            task_runner.ClashVpnManager, "load_runtime", return_value=clash_runtime
        ), patch.object(
            task_runner.time, "monotonic", side_effect=[100.0, 104.25]
        ), patch("builtins.print") as output:
            result = task_runner.login_task(
                task,
                runtime,
                success_next_action="query_appointment_dates",
            )

        self.assertEqual(result, task.session_file)
        payloads = [
            json.loads(call.args[0])
            for call in output.call_args_list
            if call.args and isinstance(call.args[0], str)
        ]
        success = [
            payload for payload in payloads
            if payload.get("status") == "prewarm_environment_login_success"
        ]
        self.assertEqual(len(success), 1)
        self.assertEqual(success[0]["task_id"], task.task_id)
        self.assertEqual(success[0]["pool_id"], "pool-login-success")
        self.assertEqual(success[0]["env_id"], 321)
        self.assertEqual(success[0]["proxy_provider"], "provider-a")
        self.assertEqual(success[0]["vpn_exit_ip"], "203.0.113.8")
        self.assertEqual(success[0]["session_remaining_seconds"], 1197)
        self.assertEqual(success[0]["next_action"], "query_appointment_dates")
        explanation = status_output.explain_status(success[0])
        self.assertIn("\u7f13\u5b58\u6c60\u73af\u5883\u5df2\u7ecf\u6210\u529f\u5b8c\u6210\u8d26\u6237\u767b\u5f55", explanation)
        self.assertIn("\u8d26\u6237", explanation)
        self.assertIn("\u51fa\u53e3 IP 203.0.113.8", explanation)

        timings = [
            payload for payload in payloads
            if payload.get("status") == "account_login_success_timing"
        ]
        self.assertEqual(len(timings), 1)
        self.assertEqual(timings[0]["task_id"], task.task_id)
        self.assertEqual(timings[0]["environment_source"], "prewarm_pool")
        self.assertEqual(timings[0]["pool_id"], "pool-login-success")
        self.assertEqual(timings[0]["login_elapsed_seconds"], 4.25)
        self.assertEqual(timings[0]["session_remaining_seconds"], 1197)
        timing_explanation = status_output.explain_status(timings[0])
        self.assertIn("登录总耗时 4.25 秒", timing_explanation)
        self.assertIn("环境来源 缓存池", timing_explanation)

    def test_regular_environment_login_success_emits_timing_log(self) -> None:
        task = record_to_task(self.sample(), 1)
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(654, "regular-login", 9654, "ws://regular-login"),
        )
        task.environment_dir.mkdir(parents=True, exist_ok=True)
        clash_runtime = Mock(
            provider_name="provider-b",
            assignment=Mock(
                region="新加坡",
                node="新加坡-02",
                exit_ip="198.51.100.9",
            ),
        )

        with patch.object(
            task_runner, "ensure_cf_session", return_value=task.cf_session_file
        ), patch.object(
            task_runner, "browser_login_session", return_value=task.session_file
        ), patch.object(
            task_runner, "ensure_account_lifecycle_started"
        ), patch.object(
            task_runner, "session_remaining_seconds", return_value=1188.0
        ), patch.object(
            task_runner.ClashVpnManager, "load_runtime", return_value=clash_runtime
        ), patch.object(
            task_runner.time, "monotonic", side_effect=[200.0, 207.5]
        ), patch("builtins.print") as output:
            result = task_runner.login_task(
                task,
                runtime,
                success_next_action="query_appointment_dates",
            )

        self.assertEqual(result, task.session_file)
        payloads = [
            json.loads(call.args[0])
            for call in output.call_args_list
            if call.args and isinstance(call.args[0], str)
        ]
        timings = [
            payload for payload in payloads
            if payload.get("status") == "account_login_success_timing"
        ]
        self.assertEqual(len(timings), 1)
        self.assertEqual(timings[0]["task_id"], task.task_id)
        self.assertEqual(timings[0]["environment_source"], "task_environment")
        self.assertIsNone(timings[0]["pool_id"])
        self.assertEqual(timings[0]["login_elapsed_seconds"], 7.5)
        self.assertEqual(timings[0]["vpn_exit_ip"], "198.51.100.9")
        self.assertFalse(any(
            payload.get("status") == "prewarm_environment_login_success"
            for payload in payloads
        ))
        explanation = status_output.explain_status(timings[0])
        self.assertIn("登录总耗时 7.5 秒", explanation)
        self.assertIn("环境来源 当前任务环境", explanation)

    def test_browser_fetch_self_asserted_uses_same_page_transaction(self) -> None:
        page = Mock()
        page.url = "https://atlasauth.b2clogin.com/tenant/oauth2/v2.0/authorize"
        page.content.return_value = (
            '<script>var SETTINGS = {"csrf":"csrf-token","transId":"tx-id",'
            '"hosts":{"policy":"B2C_1A_Atlas_SUSI","tenant":"/tenant"}};'
            'var SA_FIELDS = {"AttributeFields":[]};</script>'
        )
        page.evaluate.return_value = {
            "httpStatus": 200,
            "payload": {"status": "200"},
            "responsePreview": "",
        }

        state = browser_fetch_self_asserted(
            page,
            {"signInName": "account", "password": "secret"},
            "password",
        )

        self.assertEqual(state.tx, "tx-id")
        request = page.evaluate.call_args.args[1]
        self.assertEqual(request["csrf"], "csrf-token")
        self.assertEqual(request["data"]["signInName"], "account")
        self.assertEqual(request["data"]["password"], "secret")
        self.assertIn("/tenant/SelfAsserted?", request["url"])

    def test_browser_confirm_uses_same_page_navigation_and_referer(self) -> None:
        page = Mock()
        page.goto.return_value = Mock(status=200)
        state = PageState(
            url="https://atlasauth.b2clogin.com/tenant/oauth2/v2.0/authorize",
            settings={
                "csrf": "csrf-token",
                "transId": "tx-id",
                "hosts": {"policy": "B2C_1A_Atlas_SUSI", "tenant": "/tenant"},
            },
            fields=[],
        )

        browser_confirm_self_asserted(page, state, "password_confirm")

        confirm_url = page.goto.call_args.args[0]
        self.assertIn("/tenant/api/SelfAsserted/confirmed?", confirm_url)
        self.assertIn("csrf_token=csrf-token", confirm_url)
        self.assertEqual(page.goto.call_args.kwargs["referer"], state.url)
        self.assertEqual(page.goto.call_args.kwargs["wait_until"], "domcontentloaded")

    def test_browser_confirm_fetch_keeps_visible_b2c_page_unchanged(self) -> None:
        page = Mock()
        page.evaluate.return_value = {
            "status": 200,
            "url": "https://atlasauth.b2clogin.com/tenant/confirmed",
            "text": "<html>next</html>",
        }
        state = PageState(
            url="https://atlasauth.b2clogin.com/tenant/oauth2/v2.0/authorize",
            settings={
                "csrf": "csrf-token",
                "transId": "tx-id",
                "hosts": {"policy": "B2C_1A_Atlas_SUSI", "tenant": "/tenant"},
            },
            fields=[],
        )

        result = session_bridge.browser_confirm_self_asserted_fetch(
            page, state, "password_confirm"
        )

        self.assertEqual(result["status"], 200)
        page.goto.assert_not_called()
        self.assertIn("/tenant/api/SelfAsserted/confirmed?", page.evaluate.call_args.args[1])

    def test_security_answers_can_be_built_from_fetched_b2c_document(self) -> None:
        state = PageState(
            url="https://atlasauth.b2clogin.com/tenant/confirmed",
            settings={},
            fields=[
                {"PRE": "What is your favorite food?"},
                {"ID": "kba1_response"},
                {"PRE": "What is the name of your favorite pet?"},
                {"ID": "kba2_response"},
            ],
        )

        result = session_bridge.security_answers_from_state(
            state,
            "ACCOUNT",
            {
                "What is your favorite food?": "POTATO",
                "What is the name of your favorite pet?": "RABBIT",
            },
        )

        self.assertEqual(result["signInNameReadOnly"], "ACCOUNT")
        self.assertEqual(result["kba1_response"], "POTATO")
        self.assertEqual(result["kba2_response"], "RABBIT")

    def test_cf_challenge_refreshes_clearance_and_retries_without_login(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            runtime = task_runner.TaskRuntime(
                ProxyState("http://127.0.0.1:8080", 123.0, 1),
                FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
            )
            result = {"status": "schedule_query_completed", "schedule_days": []}
            with patch.object(
                task_runner,
                "query_task",
                side_effect=[
                    task_runner.CloudflareChallenge("challenge"),
                    result,
                ],
            ) as query, patch.object(
                task_runner,
                "refresh_browser_clearance",
                return_value="https://www.usvisascheduling.com/zh-CN/schedule/",
            ) as refresh:
                actual = task_runner.query_task_with_recovery(task, runtime)

            self.assertEqual(actual, result)
            self.assertEqual([call.kwargs["force_login"] for call in query.call_args_list], [False, False])
            refresh.assert_called_once_with(
                runtime.browser.cdp_endpoint,
                "https://www.usvisascheduling.com/zh-CN/schedule/",
                timeout_seconds=task_runner.BROWSER_LOGIN_TIMEOUT_SECONDS,
                protocol_session_file=task.session_file,
            )

    def test_cached_cf_challenge_refreshes_home_without_schedule_navigation(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            runtime = task_runner.TaskRuntime(
                ProxyState("http://127.0.0.1:8080", 123.0, 1),
                FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
            )
            result = {"status": "schedule_query_completed", "schedule_days": []}
            cached_context = {
                "primary_id": "PRIMARY",
                "application_ids": ["APPLICATION"],
                "post": {"ID": "POST"},
                "is_reschedule": False,
            }
            with patch.object(
                task_runner,
                "query_task",
                side_effect=[task_runner.CloudflareChallenge("challenge"), result],
            ), patch.object(
                task_runner, "load_schedule_context", return_value=cached_context
            ), patch.object(
                task_runner,
                "refresh_browser_clearance",
                return_value=task_runner.PORTAL_HOME_URL,
            ) as refresh:
                actual = task_runner.query_task_with_recovery(task, runtime)

            self.assertEqual(actual, result)
            self.assertEqual(refresh.call_args.args[1], task_runner.PORTAL_HOME_URL)

    def test_uncached_reschedule_challenge_uses_reschedule_page(self) -> None:
        record = self.sample()
        applicants = json.loads(record["applicationData"])
        applicants[0]["phone"] = "2"
        record["applicationData"] = json.dumps(applicants)
        task = record_to_task(record, 1)

        self.assertEqual(
            task_runner.challenge_refresh_target(task),
            task_runner.SCHEDULE_URL + "?reschedule=true",
        )

    def test_cf_refresh_replaces_all_portal_cookies_in_protocol_session(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            destination = Path(directory) / "protocol_session.json"
            destination.write_text(json.dumps({
                "created_at": 123,
                "proxy": "http://127.0.0.1:8080",
                "user_agent": "browser-agent",
                "cookies": [
                    {
                        "name": ".AspNet.ApplicationCookie",
                        "value": "business-login",
                        "domain": "www.usvisascheduling.com",
                        "path": "/",
                    },
                    {
                        "name": "ppuid",
                        "value": "business-ppuid",
                        "domain": "www.usvisascheduling.com",
                        "path": "/",
                    },
                    {
                        "name": "cf_clearance",
                        "value": "stale-clearance",
                        "domain": ".usvisascheduling.com",
                        "path": "/",
                    },
                    {
                        "name": "x-ms-cpim-csrf",
                        "value": "b2c-state",
                        "domain": "atlasauth.b2clogin.com",
                        "path": "/",
                    },
                ],
            }), encoding="utf-8")
            context = Mock()
            context.cookies.return_value = [
                {
                    "name": ".AspNet.ApplicationCookie",
                    "value": "fresh-business-login",
                    "domain": "www.usvisascheduling.com",
                    "path": "/",
                },
                {
                    "name": "ppuid",
                    "value": "fresh-business-ppuid",
                    "domain": "www.usvisascheduling.com",
                    "path": "/",
                },
                {
                    "name": "cf_clearance",
                    "value": "fresh-clearance",
                    "domain": ".usvisascheduling.com",
                    "path": "/",
                },
                {
                    "name": "__cf_bm",
                    "value": "fresh-bm",
                    "domain": ".usvisascheduling.com",
                    "path": "/",
                },
                {
                    "name": "unrelated_browser_cookie",
                    "value": "not-imported",
                    "domain": "example.com",
                    "path": "/",
                },
            ]

            result = sync_browser_clearance_to_protocol_session(context, destination)
            updated = json.loads(destination.read_text(encoding="utf-8"))
            values = {cookie["name"]: cookie["value"] for cookie in updated["cookies"]}

            self.assertEqual(updated["created_at"], 123)
            self.assertEqual(updated["proxy"], "http://127.0.0.1:8080")
            self.assertEqual(updated["user_agent"], "browser-agent")
            self.assertEqual(values[".AspNet.ApplicationCookie"], "fresh-business-login")
            self.assertEqual(values["ppuid"], "fresh-business-ppuid")
            self.assertEqual(values["cf_clearance"], "fresh-clearance")
            self.assertEqual(values["__cf_bm"], "fresh-bm")
            self.assertEqual(values["x-ms-cpim-csrf"], "b2c-state")
            self.assertNotIn("business-login", values.values())
            self.assertNotIn("business-ppuid", values.values())
            self.assertNotIn("stale-clearance", values.values())
            self.assertNotIn("unrelated_browser_cookie", values)
            self.assertEqual(result["preserved_non_portal_cookie_count"], 1)
            self.assertEqual(result["portal_cookie_count"], 4)
            self.assertEqual(result["cloudflare_cookie_count"], 2)
            self.assertTrue(result["application_cookie_refreshed"])
            self.assertTrue(result["login_created_at_preserved"])

    def test_cf_refresh_never_falls_back_to_stale_login_cookie(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            destination = Path(directory) / "protocol_session.json"
            destination.write_text(json.dumps({
                "created_at": 123,
                "cookies": [{
                    "name": ".AspNet.ApplicationCookie",
                    "value": "stale-business-login",
                    "domain": "www.usvisascheduling.com",
                    "path": "/",
                }],
            }), encoding="utf-8")
            context = Mock()
            context.cookies.return_value = [{
                "name": "cf_clearance",
                "value": "fresh-clearance-without-login",
                "domain": ".usvisascheduling.com",
                "path": "/",
            }]

            with self.assertRaisesRegex(RuntimeError, "stale login cookies were not reused"):
                sync_browser_clearance_to_protocol_session(context, destination)

            unchanged = json.loads(destination.read_text(encoding="utf-8"))
            self.assertEqual(unchanged["cookies"][0]["value"], "stale-business-login")
            self.assertNotIn("cf_synced_at", unchanged)

    def test_cf_challenge_redirect_to_login_does_not_reauthenticate(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            runtime = task_runner.TaskRuntime(
                ProxyState("http://127.0.0.1:8080", 123.0, 1),
                FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
            )
            with patch.object(
                task_runner,
                "query_task",
                side_effect=task_runner.CloudflareChallenge("challenge"),
            ) as query, patch.object(
                task_runner,
                "refresh_browser_clearance",
                return_value="https://www.usvisascheduling.com/zh-CN/SignIn",
            ), patch.object(task_runner, "ensure_cf_session") as ensure_cf:
                with self.assertRaises(task_runner.ChallengeRefreshReturnedToLogin):
                    task_runner.query_task_with_recovery(task, runtime)

            self.assertEqual(query.call_count, 1)
            self.assertFalse(query.call_args.kwargs["force_login"])
            ensure_cf.assert_not_called()

    def test_login_entry_url_recognizes_b2c_self_asserted_page(self) -> None:
        self.assertTrue(task_runner.is_login_entry_url(
            "https://atlasauth.b2clogin.com/tenant/B2C_1A_Atlas_SUSI/"
            "api/SelfAsserted/confirmed?csrf_token=secret"
        ))
        self.assertTrue(task_runner.is_login_entry_url(
            "https://www.usvisascheduling.com/zh-CN/SignIn"
        ))
        self.assertFalse(task_runner.is_login_entry_url(
            "https://www.usvisascheduling.com/zh-CN/schedule/"
        ))

    def test_browser_security_questions_use_rendered_dom_fallback(self) -> None:
        page = Mock()
        page.evaluate.return_value = [
            {
                "id": "kba2_response",
                "question": "\u60a8\u6700\u559c\u6b22\u7684\u98df\u7269\u662f\u4ec0\u4e48?",
            },
            {
                "id": "kba3_response",
                "question": "\u60a8\u5728\u54ea\u91cc\u9047\u89c1\u60a8\u7684\u914d\u5076?",
            },
        ]

        self.assertEqual(
            browser_security_question_fields(page),
            [
                {
                    "id": "kba2_response",
                    "question": "\u60a8\u6700\u559c\u6b22\u7684\u98df\u7269\u662f\u4ec0\u4e48?",
                },
                {
                    "id": "kba3_response",
                    "question": "\u60a8\u5728\u54ea\u91cc\u9047\u89c1\u60a8\u7684\u914d\u5076?",
                },
            ],
        )

    def test_cf_refresh_preserves_authenticated_cookies(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            runtime = task_runner.TaskRuntime(
                ProxyState("http://127.0.0.1:8080", 123.0, 1),
                FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
            )
            task.session_file.parent.mkdir(parents=True, exist_ok=True)
            task.session_file.write_text(json.dumps({
                "created_at": 123,
                "url": "https://www.usvisascheduling.com/zh-CN/profile/",
                "user_agent": "old-agent",
                "proxy": runtime.proxy.server,
                "cookies": [
                    {"name": ".AspNet.ApplicationCookie", "value": "authenticated", "domain": ".www.usvisascheduling.com", "path": "/"},
                    {"name": "ppuid", "value": "account", "domain": "www.usvisascheduling.com", "path": "/"},
                    {"name": "cf_clearance", "value": "old", "domain": ".usvisascheduling.com", "path": "/"},
                ],
            }), encoding="utf-8")
            task.cf_session_file.write_text(json.dumps({
                "user_agent": "fresh-agent",
                "headers": {
                    "User-Agent": "fresh-agent",
                    "Accept-Language": "en-US,en;q=0.9",
                    "Sec-CH-UA": '"Chromium";v="146"',
                },
                "cookies": [
                    {"name": "cf_clearance", "value": "fresh", "domain": ".usvisascheduling.com", "path": "/"},
                    {"name": "__cf_bm", "value": "fresh-bm", "domain": ".usvisascheduling.com", "path": "/"},
                    {"name": "ASP.NET_SessionId", "value": "browser-anonymous", "domain": "www.usvisascheduling.com", "path": "/"},
                ],
            }), encoding="utf-8")

            with patch.object(
                task_runner, "ensure_cf_session", return_value=task.cf_session_file
            ) as ensure_cf:
                task_runner.refresh_protocol_cloudflare_session(task, runtime)

            payload = json.loads(task.session_file.read_text(encoding="utf-8"))
            cookies = {cookie["name"]: cookie["value"] for cookie in payload["cookies"]}
            self.assertEqual(cookies[".AspNet.ApplicationCookie"], "authenticated")
            self.assertEqual(cookies["ppuid"], "account")
            self.assertEqual(cookies["cf_clearance"], "fresh")
            self.assertEqual(cookies["__cf_bm"], "fresh-bm")
            self.assertNotIn("ASP.NET_SessionId", cookies)
            self.assertEqual(payload["user_agent"], "fresh-agent")
            self.assertEqual(payload["headers"]["User-Agent"], "fresh-agent")
            self.assertEqual(payload["headers"]["Accept-Language"], "en-US,en;q=0.9")
            ensure_cf.assert_called_once_with(task, runtime, force=True)

    def test_expired_login_still_reauthenticates(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            runtime = task_runner.TaskRuntime(
                ProxyState("http://127.0.0.1:8080", 123.0, 1),
                FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
            )
            result = {"status": "schedule_query_completed", "schedule_days": []}
            with patch.object(
                task_runner,
                "query_task",
                side_effect=[task_runner.SessionExpired("expired"), result],
            ) as query, patch.object(
                task_runner, "ensure_cf_session", return_value=task.cf_session_file
            ) as ensure_cf:
                actual = task_runner.query_task_with_recovery(task, runtime)

            self.assertEqual(actual, result)
            self.assertEqual([call.kwargs["force_login"] for call in query.call_args_list], [False, True])
            ensure_cf.assert_called_once_with(task, runtime, force=True)

    def test_automation_block_does_not_immediately_reauthenticate(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            runtime = task_runner.TaskRuntime(
                ProxyState("http://127.0.0.1:8080", 123.0, 1),
                FingerprintBrowserEnvironment(1, "test", 9222, "ws://test"),
            )
            blocked = task_runner.ProtocolError(
                "Login not allowed for your account at this moment. Your account may "
                "have been temporarily blocked due to prohibited use of automation."
            )
            with patch.object(
                task_runner, "query_task", side_effect=blocked
            ) as query, patch.object(task_runner, "ensure_cf_session") as ensure_cf:
                with self.assertRaisesRegex(
                    task_runner.ProtocolError, "Login not allowed"
                ):
                    task_runner.query_task_with_recovery(task, runtime)

            self.assertEqual(query.call_count, 1)
            ensure_cf.assert_not_called()

    def test_browser_environment_is_deleted_after_task_error(self) -> None:
        events: list[tuple[str, int]] = []

        class FakeTgeBrowserClient(TgeBrowserClient):
            def __init__(self) -> None:
                pass

            def create(self, task_id: str, proxy_url: str, start_url: str) -> tuple[int, str]:
                return 12345, "test-environment"

            def start(self, env_id: int, browser_name: str) -> FingerprintBrowserEnvironment:
                return FingerprintBrowserEnvironment(env_id, browser_name, 9222, "ws://test")

            def wait_until_ready(self, environment: FingerprintBrowserEnvironment, timeout: float = 30) -> None:
                return None

            def stop(self, env_id: int) -> None:
                events.append(("stop", env_id))

            def delete(self, env_id: int) -> None:
                events.append(("delete", env_id))

        with self.assertRaisesRegex(RuntimeError, "blocked"):
            with FakeTgeBrowserClient().task_environment("task", "http://proxy:80", "about:blank"):
                raise RuntimeError("blocked")
        self.assertEqual(events, [("stop", 12345), ("delete", 12345)])

    def test_persistent_browser_delete_failure_preserves_state_for_retry(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            state_file = Path(directory) / "browser_state.json"
            client = TgeBrowserClient("http://127.0.0.1:50326", "token")
            environment = FingerprintBrowserEnvironment(
                12345,
                "usvisa-test",
                9222,
                "ws://test",
                1000.0,
                "0123456789abcdef0123456789abcdef",
            )
            client.save_state(state_file, environment)
            with patch.object(
                client,
                "list_environments",
                return_value=[{
                    "envId": 12345,
                    "profileId": environment.profile_id,
                }],
            ), patch.object(client, "stop"), patch.object(
                client, "delete", side_effect=RuntimeError("delete failed")
            ) as delete, patch("fingerprint_browser.time.sleep"):
                with self.assertRaisesRegex(RuntimeError, "after 3 attempts"):
                    client.destroy_persistent(state_file)

            self.assertEqual(delete.call_count, 3)
            self.assertTrue(state_file.exists())

    def test_persistent_browser_delete_removes_state_and_profile_cache(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            state_file = root / "browser_state.json"
            profile_id = "0123456789abcdef0123456789abcdef"
            cache_root = root / "browser-cache"
            cache_dir = cache_root / f"chrome_{profile_id}"
            cache_dir.mkdir(parents=True)
            (cache_dir / "cache.bin").write_bytes(b"cache")
            client = TgeBrowserClient("http://127.0.0.1:50326", "token")
            client.cache_root = cache_root
            environment = FingerprintBrowserEnvironment(
                12345, "usvisa-test", 9222, "ws://test", 1000.0, profile_id
            )
            client.save_state(state_file, environment)
            with patch.object(
                client,
                "list_environments",
                side_effect=[
                    [{"envId": 12345, "profileId": profile_id}],
                    [],
                ],
            ), patch.object(client, "stop"), patch.object(client, "delete"):
                client.destroy_persistent(state_file)

            self.assertFalse(state_file.exists())
            self.assertFalse(cache_dir.exists())

    def test_orphan_cache_cleanup_preserves_api_profiles(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            active_id = "0123456789abcdef0123456789abcdef"
            orphan_id = "fedcba9876543210fedcba9876543210"
            active_dir = root / f"chrome_{active_id}"
            orphan_dir = root / f"chrome_{orphan_id}"
            active_dir.mkdir()
            orphan_dir.mkdir()
            (active_dir / "active.bin").write_bytes(b"active")
            (orphan_dir / "orphan.bin").write_bytes(b"orphan")
            client = TgeBrowserClient("http://127.0.0.1:50326", "token")
            client.cache_root = root
            with patch.object(
                client,
                "list_environments",
                return_value=[{"envId": 1, "profileId": active_id}],
            ):
                result = client.cleanup_orphaned_cache(min_age_seconds=0)

            self.assertTrue(active_dir.exists())
            self.assertFalse(orphan_dir.exists())
            self.assertEqual(result["deleted_count"], 1)

    def test_reset_network_environment_removes_browser_vpn_and_sessions(self) -> None:
        events = []

        class BrowserClient:
            def destroy_persistent(self, path: Path) -> None:
                events.append(("browser", path.name))

        class VpnManager:
            def destroy_isolated(self, runtime: object, path: Path) -> None:
                events.append(("vpn", path.name, runtime))

        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            task.environment_dir.mkdir(parents=True)
            task.cf_session_file.write_text("{}", encoding="utf-8")
            task.session_file.write_text("{}", encoding="utf-8")
            task.account_lifecycle_file.parent.mkdir(parents=True, exist_ok=True)
            task.account_lifecycle_file.write_text('{"started_at": 1000}', encoding='utf-8')
            runtime = object()

            task_runner.reset_network_environment(
                task, BrowserClient(), VpnManager(), runtime
            )

            self.assertEqual(events, [
                ("browser", "browser_state.json"),
                ("vpn", "clash_runtime.json", runtime),
            ])
            self.assertFalse(task.cf_session_file.exists())
            self.assertFalse(task.session_file.exists())
            self.assertTrue(task.account_lifecycle_file.exists())

    def test_failed_environment_reset_preserves_original_account_lifecycle(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory)
        ):
            task = record_to_task(self.sample(), 1)
            task.environment_dir.mkdir(parents=True)
            task.account_lifecycle_file.parent.mkdir(parents=True, exist_ok=True)
            task.account_lifecycle_file.write_text(
                '{"started_at": 1000}', encoding="utf-8"
            )
            task.cf_session_file.write_text("{}", encoding="utf-8")
            task.session_file.write_text("{}", encoding="utf-8")
            task.proxy_file.write_text("{}", encoding="utf-8")
            task.vpn_state_file.write_text("{}", encoding="utf-8")
            runtime = object()

            with patch.object(task_runner, "TgeBrowserClient") as browser_type, patch.object(
                task_runner.ClashVpnManager, "load_runtime", return_value=runtime
            ), patch.object(
                task_runner.ClashVpnManager, "destroy_isolated"
            ) as destroy_isolated:
                task_runner.reset_failed_account_environment(task)

            browser_type.return_value.destroy_persistent.assert_called_once_with(
                task.browser_state_file
            )
            destroy_isolated.assert_called_once_with(runtime, task.clash_runtime_file)
            self.assertTrue(task.account_lifecycle_file.exists())
            self.assertEqual(
                json.loads(task.account_lifecycle_file.read_text(encoding="utf-8"))[
                    "started_at"
                ],
                1000,
            )
            self.assertFalse(task.cf_session_file.exists())
            self.assertFalse(task.session_file.exists())
            self.assertFalse(task.proxy_file.exists())
            self.assertFalse(task.vpn_state_file.exists())

    def test_prewarm_task_is_anonymous_and_has_no_account_credentials(self) -> None:
        task = task_runner.build_prewarm_task("fixture")

        self.assertEqual(task.task_id, "_prewarm_fixture")
        self.assertEqual(task.username, "_prewarm_fixture")
        self.assertEqual(task.password, "")
        self.assertEqual(task.source_type, "prewarm")

    def test_warm_environment_is_transferred_to_real_task(self) -> None:
        warm_task = task_runner.build_prewarm_task("transfer")
        real_task = record_to_task(self.sample(), 1)
        warm_task.environment_dir.mkdir(parents=True, exist_ok=True)
        source_files = (
            warm_task.browser_state_file,
            warm_task.clash_runtime_file,
            warm_task.vpn_state_file,
            warm_task.proxy_file,
            warm_task.cf_session_file,
        )
        for index, path in enumerate(source_files, 1):
            path.write_text(json.dumps({"fixture": index}), encoding="utf-8")
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(101, "warm", 9222, "ws://warm"),
        )
        environment = task_runner.WarmEnvironment(
            pool_id="transfer",
            owner_task=warm_task,
            runtime=runtime,
            ready_at=123.0,
            provider_name="provider-a",
        )
        task_runner.add_warm_environment(environment)

        with patch.object(task_runner, "warm_environment_is_fresh", return_value=True):
            selected = task_runner.acquire_warm_environment(real_task)

        self.assertIs(selected, environment)
        self.assertEqual(task_runner.warm_environment_pool_size(), 0)
        for source in source_files:
            self.assertFalse(source.exists())
        for destination in (
            real_task.browser_state_file,
            real_task.clash_runtime_file,
            real_task.vpn_state_file,
            real_task.proxy_file,
            real_task.cf_session_file,
        ):
            self.assertTrue(destination.exists())
        marker = json.loads(
            task_runner.prewarm_origin_file(real_task).read_text(encoding="utf-8")
        )
        self.assertEqual(marker["pool_id"], "transfer")
        self.assertIsNone(task_runner.cleanup_adopted_prewarm_origin(real_task))
        self.assertFalse(warm_task.environment_dir.exists())

    def test_process_task_prefers_ready_prewarm_environment(self) -> None:
        task = record_to_task(self.sample(), 1)
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(102, "warm", 9223, "ws://warm-2"),
        )
        environment = task_runner.WarmEnvironment(
            pool_id="process",
            owner_task=task_runner.build_prewarm_task("process"),
            runtime=runtime,
            ready_at=task_runner.time.time(),
            provider_name="provider-a",
        )
        query_result = {
            "schedule_days": [],
            "posts": [],
            "post": {},
            "appointment_mode": "new",
            "appointment_mode_source": "test",
        }

        with patch.object(
            task_runner, "acquire_warm_environment", return_value=environment
        ) as acquire, patch.object(
            task_runner, "query_task_with_recovery", return_value=query_result
        ) as query, patch.object(
            task_runner, "select_clash_subscription"
        ) as select_subscription, patch.object(
            task_runner, "_clear_clash_provider_failures", return_value=False
        ):
            result = task_runner.process_task(task)

        self.assertEqual(result["status"], "schedule_query_success")
        acquire.assert_called_once_with(task)
        query.assert_called_once_with(task, runtime)
        select_subscription.assert_not_called()

    def test_take_due_warm_environment_temporarily_removes_only_due_item(self) -> None:
        task = task_runner.build_prewarm_task("due")
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(105, "warm", 9226, "ws://warm-5"),
        )
        environment = task_runner.WarmEnvironment(
            pool_id="due",
            owner_task=task,
            runtime=runtime,
            ready_at=100.0,
            last_maintained_at=100.0,
        )
        task_runner.add_warm_environment(environment)

        with patch.object(task_runner, "PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS", 60.0):
            selected = task_runner.take_due_warm_environment(now=161.0)

        self.assertIs(selected, environment)
        self.assertEqual(task_runner.warm_environment_pool_size(), 0)

    def test_prewarm_refresh_reloads_page_without_cdp_resource_probe(self) -> None:
        page = MagicMock()
        page.url = session_bridge.SITE_SIGN_IN
        page.evaluate.return_value = {
            "url": session_bridge.SITE_SIGN_IN,
            "title": "Sign In",
            "text": "",
            "readyState": "complete",
            "challengeFrame": False,
            "userAgent": "fixture",
        }
        context = MagicMock()
        context.pages = [page]
        browser = MagicMock()
        browser.contexts = [context]
        playwright = MagicMock()
        playwright.chromium.connect_over_cdp.return_value = browser
        manager = MagicMock()
        manager.__enter__.return_value = playwright

        with patch.object(session_bridge, "sync_playwright", return_value=manager):
            result = session_bridge.refresh_browser_clearance_state(
                "http://127.0.0.1:9222",
                timeout_seconds=5,
            )

        self.assertEqual(result["state"], "healthy")
        self.assertTrue(result["page_refreshed"])
        self.assertEqual(result["navigation"], "reload")
        page.reload.assert_called_once_with(
            wait_until="domcontentloaded",
            timeout=120_000,
        )
        context.new_cdp_session.assert_not_called()

    def test_prewarm_maintenance_healthy_refresh_keeps_environment(self) -> None:
        task = task_runner.build_prewarm_task("healthy")
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(106, "warm", 9227, "ws://warm-6"),
        )
        environment = task_runner.WarmEnvironment(
            pool_id="healthy",
            owner_task=task,
            runtime=runtime,
            ready_at=100.0,
            last_maintained_at=100.0,
        )

        with patch.object(
            task_runner, "warm_environment_is_fresh", return_value=True
        ), patch.object(
            task_runner,
            "refresh_browser_clearance_state",
            return_value={
                "state": "healthy",
                "page_refreshed": True,
                "navigation": "goto_sign_in",
            },
        ), patch.object(task_runner, "ensure_cf_session") as ensure, patch.object(
            task_runner.time, "time", return_value=200.0
        ):
            maintained = task_runner.maintain_prewarmed_environment(environment)

        self.assertEqual(maintained.last_maintained_at, 200.0)
        self.assertEqual(maintained.ready_at, 100.0)
        ensure.assert_not_called()

    def test_prewarm_maintenance_refreshes_same_environment_on_challenge(self) -> None:
        task = task_runner.build_prewarm_task("challenge")
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(107, "warm", 9228, "ws://warm-7"),
        )
        environment = task_runner.WarmEnvironment(
            pool_id="challenge",
            owner_task=task,
            runtime=runtime,
            ready_at=100.0,
        )

        with patch.object(
            task_runner, "warm_environment_is_fresh", return_value=True
        ), patch.object(
            task_runner,
            "refresh_browser_clearance_state",
            return_value={"state": "challenge", "page_refreshed": True},
        ), patch.object(task_runner, "ensure_cf_session") as ensure, patch.object(
            task_runner.time, "time", return_value=201.0
        ):
            maintained = task_runner.maintain_prewarmed_environment(environment)

        ensure.assert_called_once_with(task, runtime, force=True)
        self.assertEqual(maintained.last_maintained_at, 201.0)

    def test_prewarm_maintenance_retries_same_environment_on_network_error(self) -> None:
        task = task_runner.build_prewarm_task("network")
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(109, "warm", 9230, "ws://warm-9"),
        )
        environment = task_runner.WarmEnvironment(
            pool_id="network",
            owner_task=task,
            runtime=runtime,
            ready_at=100.0,
        )

        with patch.object(
            task_runner, "warm_environment_is_fresh", return_value=True
        ), patch.object(
            task_runner,
            "refresh_browser_clearance_state",
            return_value={"state": "network_error", "page_refreshed": True},
        ), patch.object(task_runner, "ensure_cf_session") as ensure, patch.object(
            task_runner.time, "time", return_value=202.0
        ):
            maintained = task_runner.maintain_prewarmed_environment(environment)

        ensure.assert_called_once_with(task, runtime, force=True)
        self.assertEqual(maintained.last_maintained_at, 202.0)

    def test_prewarm_maintenance_rejects_portal_500_for_replacement(self) -> None:
        task = task_runner.build_prewarm_task("server-error")
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(108, "warm", 9229, "ws://warm-8"),
        )
        environment = task_runner.WarmEnvironment(
            pool_id="server-error",
            owner_task=task,
            runtime=runtime,
            ready_at=100.0,
        )

        with patch.object(
            task_runner, "warm_environment_is_fresh", return_value=True
        ), patch.object(
            task_runner,
            "refresh_browser_clearance_state",
            return_value={"state": "server_error", "http_status": 500},
        ), patch.object(task_runner, "ensure_cf_session") as ensure:
            with self.assertRaisesRegex(RuntimeError, "state=server_error"):
                task_runner.maintain_prewarmed_environment(environment)

        ensure.assert_not_called()

    def test_prewarm_pool_maintainer_refills_and_cleans_on_stop(self) -> None:
        warm_task = task_runner.build_prewarm_task("maintainer")
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(103, "warm", 9224, "ws://warm-3"),
        )
        environment = task_runner.WarmEnvironment(
            pool_id="maintainer",
            owner_task=warm_task,
            runtime=runtime,
            ready_at=task_runner.time.time(),
            provider_name="provider-a",
        )

        async def scenario() -> None:
            worker = asyncio.create_task(
                task_runner.prewarm_pool_maintainer(lambda: True)
            )
            for _ in range(100):
                if task_runner.warm_environment_pool_size() == 1:
                    break
                await asyncio.sleep(0.001)
            self.assertEqual(task_runner.warm_environment_pool_size(), 1)
            worker.cancel()
            try:
                await worker
            except asyncio.CancelledError:
                pass

        with patch.object(
            task_runner, "PREWARM_ENVIRONMENT_POOL_SIZE", 1
        ), patch.object(
            task_runner, "PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS", 60.0
        ), patch.object(
            task_runner, "create_prewarmed_environment", return_value=environment
        ) as create, patch.object(
            task_runner, "warm_environment_is_fresh", return_value=True
        ), patch.object(
            task_runner, "destroy_warm_environment", return_value=None
        ) as destroy:
            asyncio.run(scenario())

        create.assert_called_once_with()
        destroy.assert_called_once_with(environment)
        self.assertEqual(task_runner.warm_environment_pool_size(), 0)

    def test_prewarm_pool_cleans_environment_completed_during_cancellation(self) -> None:
        warm_task = task_runner.build_prewarm_task("cancel")
        runtime = task_runner.TaskRuntime(
            ProxyState("http://127.0.0.1:18080", 123.0, 1),
            FingerprintBrowserEnvironment(104, "warm", 9225, "ws://warm-4"),
        )
        environment = task_runner.WarmEnvironment(
            pool_id="cancel",
            owner_task=warm_task,
            runtime=runtime,
            ready_at=task_runner.time.time(),
            provider_name="provider-a",
        )
        started = threading.Event()
        release = threading.Event()

        def slow_create() -> task_runner.WarmEnvironment:
            started.set()
            release.wait(timeout=2)
            return environment

        async def scenario() -> None:
            worker = asyncio.create_task(
                task_runner.prewarm_pool_maintainer(lambda: True)
            )
            for _ in range(200):
                if started.is_set():
                    break
                await asyncio.sleep(0.001)
            self.assertTrue(started.is_set())
            worker.cancel()
            release.set()
            try:
                await worker
            except asyncio.CancelledError:
                pass

        with patch.object(
            task_runner, "PREWARM_ENVIRONMENT_POOL_SIZE", 1
        ), patch.object(
            task_runner, "PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS", 60.0
        ), patch.object(
            task_runner, "create_prewarmed_environment", side_effect=slow_create
        ), patch.object(
            task_runner, "destroy_warm_environment", return_value=None
        ) as destroy:
            asyncio.run(scenario())

        destroy.assert_called_once_with(environment)
        self.assertEqual(task_runner.warm_environment_pool_size(), 0)

    def test_proxy_state_round_trip(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "proxy.json"
            expected = ProxyState("http://127.0.0.1:8080", 123.5, 2)
            save_proxy_state(path, expected)
            self.assertEqual(load_proxy_state(path), expected)

    def test_external_cookie_header_parsing(self) -> None:
        cookies = parse_cookie_header("cf_clearance=abc123; __cf_bm=def456")
        values = {item["name"]: item["value"] for item in cookies}
        self.assertEqual(values["cf_clearance"], "abc123")
        self.assertEqual(values["__cf_bm"], "def456")

    def test_tgebrowser_websocket_endpoint_maps_to_http_discovery(self) -> None:
        endpoint = "ws://127.0.0.1:54139/devtools/browser/browser-id"
        self.assertEqual(cdp_http_url(endpoint), "http://127.0.0.1:54139")

    def test_tgebrowser_api_autostarts_through_windows_launch_entry(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            launch_path = Path(directory) / "TgeBrowser.lnk"
            launch_path.write_text("shortcut", encoding="utf-8")
            client = TgeBrowserClient("http://127.0.0.1:50326", "token", timeout=10)
            client.launch_path = str(launch_path)
            with patch.object(
                client, "_api_listening", side_effect=[False, False, True]
            ), patch("fingerprint_browser.subprocess.Popen") as popen, patch(
                "fingerprint_browser.time.sleep"
            ):
                client.ensure_api_ready()

        popen.assert_called_once()
        self.assertEqual(popen.call_args.args[0][0], "explorer.exe")

    def test_browser_session_import_preserves_live_cloudflare_cookies(self) -> None:
        class FakePage:
            def __init__(self) -> None:
                self.cookies = []

            def set_cookies(self, cookies: list[dict]) -> None:
                self.cookies = cookies

        with tempfile.TemporaryDirectory() as directory:
            session_file = Path(directory) / "protocol_session.json"
            session_file.write_text(json.dumps({
                "cookies": [
                    {"name": ".AspNet.ApplicationCookie", "value": "auth", "domain": ".www.usvisascheduling.com", "path": "/"},
                    {"name": "ppuid", "value": "account", "domain": "www.usvisascheduling.com", "path": "/"},
                    {"name": "cf_clearance", "value": "stale", "domain": ".usvisascheduling.com", "path": "/"},
                    {"name": "__cf_bm", "value": "stale-bm", "domain": ".usvisascheduling.com", "path": "/"},
                ]
            }), encoding="utf-8")
            client = BrowserApiClient.__new__(BrowserApiClient)
            client.page = FakePage()
            client.import_session(session_file)

        names = {cookie["name"] for cookie in client.page.cookies}
        self.assertEqual(names, {".AspNet.ApplicationCookie", "ppuid"})

    # 最终提交在新预约与改约接口之间的路由规则。
    def test_submit_route_switches_between_booking_and_reschedule(self) -> None:
        client = ProtocolApiClient.__new__(ProtocolApiClient)
        calls = []
        client._schedule_action = lambda route, appd, parameters: calls.append(
            (route, appd, parameters)
        ) or {"HasError": False}
        day = {"ID": None, "Date": "2027-12-27T00:00:00Z"}
        entry = {"Num": 8, "Time": "09:00"}
        for is_reschedule, expected in (
            (False, "schedule-consular-appointments-for-family"),
            (True, "reschedule-consular-appointments-for-family"),
        ):
            client.submit_appointment(
                {"appd": "APPD", "is_reschedule": is_reschedule},
                day,
                entry,
                "ENTRY_TOKEN",
                confirm=True,
            )
            route, appd, payload = calls[-1]
            self.assertEqual(route, expected)
            self.assertEqual(appd, "APPD")
            self.assertEqual(payload["Token"], "ENTRY_TOKEN")
            self.assertEqual(payload["Num"], "8")
            self.assertNotIn("isReschedule", payload)

    def test_reschedule_without_active_application_returns_empty_result(self) -> None:
        client = ProtocolApiClient.__new__(ProtocolApiClient)
        client.manage_applications = lambda: {
            "url": "https://www.usvisascheduling.com/zh-CN/profile/",
            "applications": [],
            "unavailable_reason": "profile_required",
        }
        result = client.schedule_days("\u5e7f\u5dde", is_reschedule=True)
        self.assertEqual(result["unavailable_reason"], "profile_required")
        self.assertEqual(result["schedule_days"], [])
        self.assertEqual(
            result["member_query_route"],
            "query-family-members-consular-reschedule",
        )

    def test_reschedule_without_members_does_not_expire_login(self) -> None:
        client = ProtocolApiClient.__new__(ProtocolApiClient)
        client.manage_applications = lambda: {
            "url": "https://www.usvisascheduling.com/zh-CN/applications/",
            "applications": [{"id": "PRIMARY"}],
        }
        client._get = lambda *args, **kwargs: object()
        client._check = lambda response: response
        client.session = type("Session", (), {
            "cookies": type("Cookies", (), {
                "get": lambda self, *args, **kwargs: "APPD"
            })()
        })()
        client._schedule_action = lambda route, appd, parameters: {"Members": []}
        result = client.schedule_days("\u5e7f\u5dde", is_reschedule=True)
        self.assertEqual(result["unavailable_reason"], "no_reschedule_members")
        self.assertEqual(result["schedule_days"], [])

    def test_b2c_upstream_error_is_rotatable_without_cloudflare_block(self) -> None:
        from client import B2CUpstreamError

        self.assertIsInstance(
            B2CUpstreamError("upstream HTTP 524"), task_runner.ROTATABLE_ENVIRONMENT_ERRORS
        )
        self.assertNotIsInstance(
            B2CUpstreamError("upstream HTTP 524"),
            (session_bridge.CloudflareBlocked, task_runner.CloudflareChallenge),
        )

    def test_clash_node_cooldown_persists_and_expires_without_losing_other_health(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            health_file = Path(directory) / "clash_provider_health.json"
            health_file.write_text(json.dumps({
                "providers": {"花云": {"consecutive_failures": 1}},
                "exit_ips": {"143.47.53.87": {"consecutive_failures": 1}},
            }), encoding="utf-8")
            with patch.object(task_runner, "CLASH_PROVIDER_HEALTH_FILE", health_file):
                health = task_runner._record_clash_node_failure(
                    "西游云", "波兰", "ERR_CONNECTION_CLOSED while opening SignIn"
                )
                self.assertTrue(health["cooldown_started"])
                self.assertEqual(health["provider"], "西游云")
                self.assertEqual(health["node"], "波兰")
                active = task_runner._active_clash_node_cooldowns()
                self.assertIn(health["node_key"], active)
                self.assertEqual(
                    task_runner._active_clash_node_cooldowns(now=health["cooldown_until"] + 1),
                    {},
                )
                persisted = json.loads(health_file.read_text(encoding="utf-8"))
                self.assertIn("花云", persisted["providers"])
                self.assertIn("143.47.53.87", persisted["exit_ips"])


class CurlCffiTransportTests(unittest.TestCase):
    """验证页面维护挑战、curl_cffi 承载登录/查询/预约的传输链路。"""

    sample = TaskRunnerTests.sample

    def setUp(self) -> None:
        self._temp = tempfile.TemporaryDirectory()
        self._env_patch = patch.object(
            task_runner,
            'TASK_ENVIRONMENT_DIR',
            Path(self._temp.name) / 'task_environments',
        )
        self._env_patch.start()
        self._transport_patch = patch.object(
            task_runner,
            'BUSINESS_TRANSPORT',
            'curl_cffi',
        )
        self._transport_patch.start()

    def tearDown(self) -> None:
        self._transport_patch.stop()
        self._env_patch.stop()
        self._temp.cleanup()

    def test_merge_cf_cookies_preserves_login_state_and_mtime(self) -> None:
        directory = Path(self._temp.name)
        session_file = directory / 'protocol_session.json'
        cf_file = directory / 'cf_session.json'
        session_file.write_text(json.dumps({
            'created_at': 1000,
            'user_agent': 'old-ua',
            'proxy': 'http://127.0.0.1:7897',
            'cookies': [
                {'name': '.AspNet.ApplicationCookie', 'value': 'login', 'domain': 'www.usvisascheduling.com'},
                {'name': 'cf_clearance', 'value': 'stale', 'domain': 'www.usvisascheduling.com'},
            ],
        }), encoding='utf-8')
        cf_file.write_text(json.dumps({
            'user_agent': 'new-ua',
            'headers': {'User-Agent': 'new-ua'},
            'cookies': [
                {'name': 'cf_clearance', 'value': 'fresh', 'domain': 'www.usvisascheduling.com'},
                {'name': '__cf_bm', 'value': 'bm', 'domain': '.usvisascheduling.com'},
            ],
        }), encoding='utf-8')
        os.utime(session_file, (1500.0, 1500.0))

        merged = task_runner.merge_cf_cookies_into_session(
            session_file, cf_file, 'http://127.0.0.1:7897'
        )
        payload = json.loads(session_file.read_text(encoding='utf-8'))
        cookies = {item['name']: item['value'] for item in payload['cookies']}
        self.assertEqual(cookies['.AspNet.ApplicationCookie'], 'login')
        self.assertEqual(cookies['cf_clearance'], 'fresh')
        self.assertEqual(cookies['__cf_bm'], 'bm')
        self.assertEqual(payload['user_agent'], 'new-ua')
        self.assertEqual(payload['proxy'], 'http://127.0.0.1:7897')
        self.assertEqual(payload['created_at'], 1000)
        self.assertEqual(int(session_file.stat().st_mtime), 1500)
        self.assertEqual(set(merged['cf_cookie_names']), {'cf_clearance', '__cf_bm'})

    def test_challenge_refresh_target_uses_home_in_curl_cffi_mode(self) -> None:
        task = record_to_task(self.sample(), 1)
        self.assertEqual(
            task_runner.challenge_refresh_target(task),
            task_runner.PORTAL_HOME_URL,
        )
        self.assertEqual(
            task_runner.challenge_refresh_target(task, fetch_only=False),
            task_runner.PORTAL_HOME_URL,
        )

    def test_login_task_uses_protocol_login_session_in_curl_cffi_mode(self) -> None:
        task = record_to_task(self.sample(), 1)
        runtime = task_runner.TaskRuntime(
            task_runner.ProxyState('http://127.0.0.1:7897', 123.0, 1),
            FingerprintBrowserEnvironment(1, 'test', 9222, 'ws://test'),
        )
        with patch.object(task_runner, 'ensure_cf_session', return_value=task.cf_session_file), \
             patch.object(
                 task_runner,
                 'protocol_login_session',
                 return_value=task.session_file,
             ) as protocol_login, \
             patch.object(task_runner, 'browser_login_session') as browser_login, \
             patch.object(task_runner, 'ensure_account_lifecycle_started'):
            result = task_runner.login_task(task, runtime)
        self.assertEqual(result, task.session_file)
        protocol_login.assert_called_once_with(task, runtime)
        browser_login.assert_not_called()

    def test_query_task_uses_protocol_api_client_in_curl_cffi_mode(self) -> None:
        task = record_to_task(self.sample(), 1)
        runtime = task_runner.TaskRuntime(
            task_runner.ProxyState('http://127.0.0.1:7897', 123.0, 1),
            FingerprintBrowserEnvironment(1, 'test', 9222, 'ws://test'),
        )
        api = Mock()
        api.schedule_days_from_context.return_value = {'schedule_days': []}
        expected = {'schedule_days': []}
        with patch.object(task_runner, 'session_is_fresh', return_value=True), \
             patch.object(task_runner, 'ProtocolApiClient', return_value=api) as protocol_api, \
             patch.object(task_runner, 'BrowserApiClient') as browser_api, \
             patch.object(task_runner, 'load_schedule_context', return_value={
                 'primary_id': 'P', 'application_ids': ['A'], 'post': {'ID': 'POST'},
             }):
            result = task_runner.query_task(task, runtime)
        self.assertEqual(result['schedule_days'], expected['schedule_days'])
        self.assertEqual(result['appointment_mode'], 'schedule')
        protocol_api.assert_called_once()
        browser_api.assert_not_called()
        api.close.assert_called_once()

    def test_protocol_api_client_reload_session_updates_cf_cookie(self) -> None:
        from api_client import ProtocolApiClient

        session_file = Path(self._temp.name) / 'protocol_session.json'
        session_file.write_text(json.dumps({
            'created_at': 1000,
            'user_agent': 'test-ua',
            'proxy': 'http://127.0.0.1:7897',
            'cookies': [
                {'name': '.AspNet.ApplicationCookie', 'value': 'login', 'domain': 'www.usvisascheduling.com'},
                {'name': 'cf_clearance', 'value': 'old', 'domain': 'www.usvisascheduling.com'},
            ],
        }), encoding='utf-8')
        client = ProtocolApiClient(session_file)
        self.assertEqual(client.session.cookies.get('cf_clearance'), 'old')
        session_file.write_text(json.dumps({
            'created_at': 1000,
            'user_agent': 'test-ua',
            'proxy': 'http://127.0.0.1:7897',
            'cookies': [
                {'name': '.AspNet.ApplicationCookie', 'value': 'login', 'domain': 'www.usvisascheduling.com'},
                {'name': 'cf_clearance', 'value': 'new', 'domain': 'www.usvisascheduling.com'},
            ],
        }), encoding='utf-8')
        client.reload_session()
        self.assertEqual(client.session.cookies.get('cf_clearance'), 'new')
        self.assertEqual(
            client.session.cookies.get('.AspNet.ApplicationCookie'), 'login'
        )
        client.close()

    def test_browser_headers_and_cookies_are_mirrored_to_curl_cffi_session(self) -> None:
        from client import AtlasLoginClient

        session_file = Path(self._temp.name) / 'cf_session.json'
        browser_headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Browser/146',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'zh-CN,zh;q=0.9',
            'Sec-CH-UA': '"Chromium";v="146"',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'none',
            'Upgrade-Insecure-Requests': '1',
            'Cookie': 'must-not-be-copied',
        }
        session_file.write_text(json.dumps({
            'created_at': 1000,
            'user_agent': browser_headers['User-Agent'],
            'headers': browser_headers,
            'proxy': 'http://127.0.0.1:7897',
            'cookies': [
                {'name': 'cf_clearance', 'value': 'cf', 'domain': 'www.usvisascheduling.com'},
                {'name': 'x-ms-cpim-csrf', 'value': 'b2c-csrf', 'domain': 'atlasauth.b2clogin.com'},
            ],
        }), encoding='utf-8')
        client = AtlasLoginClient()
        client.import_browser_session(session_file)

        self.assertEqual(client.session.headers.get('User-Agent'), browser_headers['User-Agent'])
        self.assertEqual(client.session.headers.get('Accept'), browser_headers['Accept'])
        self.assertEqual(client.session.headers.get('Accept-Language'), browser_headers['Accept-Language'])
        self.assertEqual(client.session.headers.get('Sec-CH-UA'), browser_headers['Sec-CH-UA'])
        self.assertEqual(client.session.headers.get('Sec-Fetch-Mode'), 'navigate')
        self.assertEqual(client.session.headers.get('Sec-Fetch-Site'), 'none')
        self.assertEqual(client.session.headers.get('Upgrade-Insecure-Requests'), '1')
        self.assertNotIn('Cookie', client.browser_headers)
        self.assertEqual(client.session.cookies.get('cf_clearance'), 'cf')
        self.assertEqual(client.session.cookies.get('x-ms-cpim-csrf'), 'b2c-csrf')
        client.session.close()

    def test_schedule_action_headers_match_browser_fetch(self) -> None:
        api = ProtocolApiClient.__new__(ProtocolApiClient)
        api.timeout = 60
        response = Mock()
        response.status_code = 200
        response.text = '{"HasError": false}'
        response.content = b'{"HasError": false}'
        response.url = 'https://www.usvisascheduling.com/zh-CN/custom-actions/'
        response.headers = {}
        api._post = Mock(return_value=response)

        result = api._schedule_action(
            'get-family-consular-schedule-days', 'APPD', {}
        )

        self.assertFalse(result['HasError'])
        headers = api._post.call_args.kwargs['headers']
        self.assertEqual(headers['Origin'], api_client.BASE_URL)
        self.assertEqual(
            headers['Referer'], f'{api_client.BASE_URL}/zh-CN/schedule/'
        )
        self.assertEqual(headers['Accept'], 'application/json, text/javascript, */*; q=0.01')
        self.assertEqual(headers['Content-Type'], 'application/x-www-form-urlencoded; charset=UTF-8')
        self.assertEqual(headers['X-Requested-With'], 'XMLHttpRequest')
        self.assertEqual(headers['Sec-Fetch-Dest'], 'empty')
        self.assertEqual(headers['Sec-Fetch-Mode'], 'cors')
        self.assertEqual(headers['Sec-Fetch-Site'], 'same-origin')
        for name in api_client.SCHEDULE_ACTION_NAVIGATION_HEADERS:
            self.assertIsNone(headers[name])

    def test_protocol_post_logs_actual_schedule_request_headers(self) -> None:
        api = ProtocolApiClient.__new__(ProtocolApiClient)
        api.session = Mock()
        api.client = Mock()
        api.client.impersonate = "chrome146"
        response = Mock(status_code=403)
        api.session.post.return_value = response

        with patch.object(api_client, "log_http_request_headers") as log_headers:
            actual = api._post(
                "https://www.usvisascheduling.com/zh-CN/custom-actions/",
                diagnostic_stage="schedule_action:get-family-consular-schedule-days",
                headers={"Accept": "application/json"},
            )

        self.assertIs(actual, response)
        log_headers.assert_called_once_with(
            response,
            phase="schedule_query",
            stage="schedule_action:get-family-consular-schedule-days",
            impersonate="chrome146",
            session_cookies=api.session.cookies,
            curl_default_headers=api.session.default_headers,
        )
        self.assertNotIn("diagnostic_stage", api.session.post.call_args.kwargs)

    def test_check_classifies_waf_reject_without_challenge_page(self) -> None:
        api = ProtocolApiClient.__new__(ProtocolApiClient)
        url = 'https://www.usvisascheduling.com/zh-CN/custom-actions/'
        bare_403 = Mock(status_code=403, text='', url=url, headers={})
        with patch.object(ProtocolApiClient, 'log_schedule_challenge'):
            with self.assertRaises(api_client.CloudflareWafRejected) as raised:
                api._check(bare_403)
        self.assertNotIn('session expired', str(raised.exception).casefold())
        self.assertIsInstance(
            raised.exception, task_runner.ROTATABLE_ENVIRONMENT_ERRORS
        )

        verification = Mock(
            status_code=200, text='Performing security verification', url=url, headers={}
        )
        with patch.object(ProtocolApiClient, 'log_schedule_challenge'):
            with self.assertRaises(api_client.CloudflareChallenge) as raised:
                api._check(verification)
        self.assertNotIsInstance(raised.exception, api_client.CloudflareWafRejected)

    def test_explicit_temporary_block_is_not_a_bare_waf_reject(self) -> None:
        api = ProtocolApiClient.__new__(ProtocolApiClient)
        response = Mock(
            status_code=403,
            text=(
                "Sorry, you have been blocked. "
                "You are unable to access usvisascheduling.com"
            ),
            url="https://www.usvisascheduling.com/zh-CN/",
            headers={},
        )
        with patch.object(ProtocolApiClient, "log_schedule_challenge"):
            with self.assertRaises(api_client.TemporaryCloudflareBlocked) as raised:
                api._check(response)
        self.assertNotIsInstance(raised.exception, api_client.CloudflareWafRejected)

    def test_temporary_block_waits_then_retries_same_action(self) -> None:
        task = record_to_task(self.sample(), 1)
        result = {"status": "schedule_query_success"}
        action = Mock(side_effect=[
            api_client.TemporaryCloudflareBlocked("blocked once"),
            result,
        ])
        with patch.object(task_runner.random, "uniform", return_value=35.0) as jitter, \
             patch.object(task_runner.time, "sleep") as sleep, \
             patch.object(task_runner, "session_is_fresh", return_value=True):
            actual = task_runner.retry_temporary_block_once(
                task,
                "schedule_query",
                action,
                retain_authenticated_session=True,
            )
        self.assertEqual(actual, result)
        self.assertEqual(action.call_count, 2)
        jitter.assert_called_once_with(30.0, 40.0)
        sleep.assert_called_once_with(35.0)

    def test_temporary_block_before_login_success_uses_normal_failure_path(self) -> None:
        task = record_to_task(self.sample(), 1)
        error = api_client.TemporaryCloudflareBlocked("blocked during login")
        action = Mock(side_effect=error)
        with patch.object(task_runner.random, "uniform") as jitter, \
             patch.object(task_runner.time, "sleep") as sleep, \
             patch.object(task_runner, "session_is_fresh", return_value=False):
            with self.assertRaises(api_client.TemporaryCloudflareBlocked) as raised:
                task_runner.retry_temporary_block_once(
                    task,
                    "account_prelogin",
                    action,
                    retain_authenticated_session=False,
                )
        self.assertIs(raised.exception, error)
        action.assert_called_once_with()
        jitter.assert_not_called()
        sleep.assert_not_called()

    def test_second_temporary_block_defers_without_rotation_failure(self) -> None:
        task = record_to_task(self.sample(), 1)
        action = Mock(side_effect=[
            api_client.TemporaryCloudflareBlocked("blocked once"),
            session_bridge.TemporaryCloudflareBlocked("blocked twice"),
        ])
        with patch.object(task_runner.random, "uniform", return_value=37.0), \
             patch.object(task_runner.time, "sleep"), \
             patch.object(task_runner, "session_is_fresh", return_value=True):
            with self.assertRaises(task_runner.TemporaryBlockDeferred) as raised:
                task_runner.retry_temporary_block_once(
                    task,
                    "schedule_query",
                    action,
                    retain_authenticated_session=True,
                )
        self.assertEqual(action.call_count, 2)
        self.assertEqual(raised.exception.wait_seconds, 37.0)
        self.assertNotIsInstance(
            raised.exception, task_runner.ROTATABLE_ENVIRONMENT_ERRORS
        )

    def test_temporary_block_retry_does_not_defer_after_login_session_is_lost(self) -> None:
        task = record_to_task(self.sample(), 1)
        retry_error = session_bridge.TemporaryCloudflareBlocked("blocked twice")
        action = Mock(side_effect=[
            api_client.TemporaryCloudflareBlocked("blocked once"),
            retry_error,
        ])
        with patch.object(task_runner.random, "uniform", return_value=31.0), \
             patch.object(task_runner.time, "sleep"), \
             patch.object(task_runner, "session_is_fresh", side_effect=[True, False]):
            with self.assertRaises(session_bridge.TemporaryCloudflareBlocked) as raised:
                task_runner.retry_temporary_block_once(
                    task,
                    "schedule_query",
                    action,
                    retain_authenticated_session=True,
                )
        self.assertIs(raised.exception, retry_error)
        self.assertEqual(action.call_count, 2)

    def test_query_recovery_enables_post_login_temporary_block_retention(self) -> None:
        task = record_to_task(self.sample(), 1)
        runtime = Mock()
        result = {"status": "schedule_query_success"}
        with patch.object(
            task_runner,
            "retry_temporary_block_once",
            return_value=result,
        ) as retry:
            actual = task_runner.query_task_with_recovery(task, runtime)
        self.assertEqual(actual, result)
        self.assertTrue(retry.call_args.kwargs["retain_authenticated_session"])

    def test_account_prelogin_disables_temporary_block_retention(self) -> None:
        task = record_to_task(self.sample(), 1)
        runtime = Mock()
        with patch.object(
            task_runner,
            "session_remaining_seconds",
            side_effect=[0.0, 600.0],
        ), patch.object(
            task_runner,
            "retry_temporary_block_once",
        ) as retry, patch.object(
            task_runner,
            "account_lifecycle_remaining_seconds",
            return_value=600.0,
        ), patch.object(
            task_runner,
            "account_lifecycle_log_fields",
            return_value={},
        ):
            result = task_runner.prepare_account_login(task, runtime)
        self.assertEqual(result["status"], "account_prelogin_ready")
        self.assertFalse(retry.call_args.kwargs["retain_authenticated_session"])

    def test_scheduler_keeps_account_and_environment_after_temporary_block_deferral(self) -> None:
        task = record_to_task(self.sample(), 1)

        async def fake_fetch_tasks() -> list[task_runner.UsVisaTask]:
            return [task]

        deferred = task_runner.TemporaryBlockDeferred(
            "login_or_schedule_query",
            35.0,
            api_client.TemporaryCloudflareBlocked("still blocked"),
        )
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, "DAILY_QUERY_STATE_FILE", Path(directory) / "daily.json"
        ), patch.object(
            task_runner, "TASK_ENVIRONMENT_DIR", Path(directory) / "environments"
        ), patch.object(
            task_runner, "ONLINE_ACCOUNT_LIMIT", 1
        ), patch.object(
            task_runner, "fetch_tasks", new=fake_fetch_tasks
        ), patch.object(
            task_runner, "inside_active_window", return_value=True
        ), patch.object(
            task_runner, "process_task", side_effect=deferred
        ) as process, patch.object(
            task_runner, "retire_account_environment"
        ) as cleanup, patch.object(
            task_runner, "set_account_cooldown"
        ) as cooldown, patch.object(
            task_runner, "increment_daily_query_count"
        ) as daily_increment, patch.object(
            task_runner, "increment_account_lifecycle_query_count"
        ) as lifecycle_increment, patch("builtins.print") as print_mock:
            exit_code = asyncio.run(task_runner.scheduler(
                once=True,
                booking_enabled=False,
            ))

        self.assertEqual(exit_code, 0)
        process.assert_called_once_with(task)
        cleanup.assert_not_called()
        cooldown.assert_not_called()
        daily_increment.assert_not_called()
        lifecycle_increment.assert_not_called()
        emitted = "\n".join(
            call.args[0]
            for call in print_mock.call_args_list
            if call.args and isinstance(call.args[0], str)
        )
        self.assertIn('"status": "schedule_temporary_block_deferred"', emitted)
        self.assertIn('"account_failure_recorded": false', emitted)
        self.assertIn('"environment_retained": true', emitted)

    def test_waf_reject_skips_cf_refresh_and_relogin(self) -> None:
        task = record_to_task(self.sample(), 1)
        runtime = Mock()
        error = api_client.CloudflareWafRejected('WAF rejected the schedule POST')
        with patch.object(task_runner, 'query_task', side_effect=error) as query, \
             patch.object(task_runner, 'refresh_curl_cffi_clearance') as refresh, \
             patch.object(task_runner, 'ensure_cf_session') as ensure_cf:
            with self.assertRaises(api_client.CloudflareWafRejected):
                task_runner.query_task_with_recovery(task, runtime)
        query.assert_called_once()
        refresh.assert_not_called()
        ensure_cf.assert_not_called()

    def test_booking_waf_reject_skips_cf_refresh(self) -> None:
        task = record_to_task(self.sample(), 1)
        action = Mock(side_effect=api_client.CloudflareWafRejected('WAF reject'))
        with patch.object(task_runner, 'refresh_booking_browser_clearance') as refresh:
            with self.assertRaises(api_client.CloudflareWafRejected):
                task_runner.booking_fetch_with_challenge_recovery(
                    task, 'query_dates', action
                )
        action.assert_called_once()
        refresh.assert_not_called()

    def test_waf_reject_does_not_cool_provider_or_exit_ip(self) -> None:
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, 'TASK_ENVIRONMENT_DIR', Path(directory)
        ), patch.object(
            task_runner, 'NETWORK_MODE', 'clash_vpn'
        ), patch.object(
            task_runner, 'BLOCK_ROTATION_ATTEMPTS', 2
        ):
            task = record_to_task(self.sample(), 1)
            subscription = task_runner.ClashSubscription(
                name='provider-a', config='provider-a.yaml', group='provider-a'
            )
            runtimes = [
                Mock(
                    assignment=Mock(
                        region='日本', node=f'node-{i}', exit_ip=f'192.0.2.{i}',
                        exit_city='Tokyo', exit_country='JP',
                    ),
                    proxy_url=f'http://127.0.0.1:{18080 + i}',
                    controller=f'http://127.0.0.1:{19090 + i}',
                    pid=1000 + i, created_at=123.0,
                )
                for i in (1, 2)
            ]
            manager = Mock()
            manager.load_runtime.return_value = None
            manager.ensure_isolated.side_effect = runtimes
            browser_client = Mock()
            browser_client.ensure_persistent.return_value = FingerprintBrowserEnvironment(
                1, 'test', 9222, 'ws://test'
            )
            with patch.object(task_runner, 'TgeBrowserClient', return_value=browser_client), \
                 patch.object(task_runner, 'select_clash_subscription', side_effect=[
                     (subscription, 'node-1'), (subscription, 'node-2'),
                 ]), patch.object(task_runner, 'clash_manager_for', return_value=manager), \
                 patch.object(task_runner, 'query_task_with_recovery', side_effect=[
                     api_client.CloudflareWafRejected('WAF reject'),
                     {'task_id': task.task_id, 'status': 'schedule_query_success'},
                 ]), patch.object(
                     task_runner, '_clear_clash_provider_failures', return_value=False
                 ), patch.object(
                     task_runner, '_record_clash_provider_block'
                 ) as provider_block, patch.object(
                     task_runner, '_record_clash_exit_ip_block'
                 ) as exit_ip_block:
                result = task_runner.process_task(task)
            self.assertEqual(result['status'], 'schedule_query_success')
            provider_block.assert_not_called()
            exit_ip_block.assert_not_called()
            self.assertEqual(manager.ensure_isolated.call_count, 2)

    def test_cf_admission_timeout_cools_leaf_node(self) -> None:
        """CF 挑战超时的坏节点必须冷却，否则轮换后会再次选中它空转。"""
        with tempfile.TemporaryDirectory() as directory, patch.object(
            task_runner, 'TASK_ENVIRONMENT_DIR', Path(directory)
        ), patch.object(
            task_runner, 'NETWORK_MODE', 'clash_vpn'
        ), patch.object(
            task_runner, 'BLOCK_ROTATION_ATTEMPTS', 2
        ):
            task = record_to_task(self.sample(), 1)
            subscription = task_runner.ClashSubscription(
                name='provider-a', config='provider-a.yaml', group='provider-a'
            )
            runtime = Mock(
                assignment=Mock(
                    region='日本', node='node-1', exit_ip='192.0.2.1',
                    exit_city='Tokyo', exit_country='JP',
                ),
                proxy_url='http://127.0.0.1:18081',
                controller='http://127.0.0.1:19091',
                pid=1001, created_at=123.0,
            )
            manager = Mock()
            manager.load_runtime.return_value = None
            manager.ensure_isolated.return_value = runtime
            browser_client = Mock()
            browser_client.ensure_persistent.return_value = FingerprintBrowserEnvironment(
                1, 'test', 9222, 'ws://test'
            )
            timeout_exc = TimeoutError('Cloudflare admission was not completed in 180s')
            with patch.object(task_runner, 'TgeBrowserClient', return_value=browser_client), \
                 patch.object(task_runner, 'select_clash_subscription', side_effect=[
                     (subscription, 'node-1'), (subscription, 'node-2'),
                 ]), patch.object(task_runner, 'clash_manager_for', return_value=manager), \
                 patch.object(task_runner, 'query_task_with_recovery', side_effect=[
                     timeout_exc,
                     {'task_id': task.task_id, 'status': 'schedule_query_success'},
                 ]), patch.object(
                     task_runner, '_clear_clash_provider_failures', return_value=False
                 ), patch.object(
                     task_runner, '_record_clash_node_failure'
                 ) as node_failure, patch.object(
                     task_runner, '_record_clash_exit_ip_block'
                 ) as exit_ip_block:
                result = task_runner.process_task(task)
            self.assertEqual(result['status'], 'schedule_query_success')
            self.assertTrue(task_runner.is_cf_admission_timeout(timeout_exc))
            node_failure.assert_called_once()
            exit_ip_block.assert_not_called()

    def test_challenge_diagnostic_marks_waf_reject(self) -> None:
        from contextlib import redirect_stdout
        from io import StringIO

        api = ProtocolApiClient.__new__(ProtocolApiClient)
        api.session = Mock()
        api.session.proxies = {}
        api.session.cookies.jar = []
        api.session.headers = {'User-Agent': 'UA'}
        api.session_file = Path(self._temp.name) / 'protocol_session.json'
        api.client = Mock()
        api.client.impersonate = 'chrome146'
        response = Mock(status_code=403, text='', url='', headers={})
        buffer = StringIO()
        with patch.object(api_client.ProtocolApiClient, '_probe_exit_ip', return_value=None), \
             redirect_stdout(buffer):
            api.log_schedule_challenge(response)
        diagnostic = json.loads(buffer.getvalue())
        self.assertEqual(diagnostic['classification'], 'waf_reject')
        self.assertEqual(diagnostic['matched_markers'], [])
        self.assertIn('body_preview', diagnostic)
        self.assertIn('response_header_names', diagnostic)

    def test_cf_admission_timeout_is_bounded_before_rotation(self) -> None:
        """卡在挑战页的节点必须在几分钟内超时并进入轮换，而不是耗光生命周期。"""
        task = record_to_task(self.sample(), 1)
        runtime = Mock()
        runtime.proxy.server = 'http://127.0.0.1:7897'
        runtime.browser.cdp_endpoint = 'http://127.0.0.1:9222'
        with patch.object(task_runner, 'CF_MODE', 'browser'), patch.object(
            task_runner, 'bootstrap_session'
        ) as bootstrap:
            path = task_runner.ensure_cf_session(task, runtime, force=True)
        self.assertEqual(path, task.cf_session_file)
        bootstrap.assert_called_once()
        self.assertEqual(
            bootstrap.call_args.kwargs['timeout_seconds'],
            task_runner.CF_ADMISSION_TIMEOUT_SECONDS,
        )
        self.assertLessEqual(task_runner.CF_ADMISSION_TIMEOUT_SECONDS, 180.0)
        # TimeoutError 是 OSError 子类，已被纳入可轮换的环境错误
        self.assertTrue(issubclass(TimeoutError, task_runner.ROTATABLE_ENVIRONMENT_ERRORS))

    def test_local_browser_api_timeout_is_independent_and_short(self) -> None:
        """本机 API 挂起时必须快速失败，不能拿任务级 300s 超时去等。"""
        from contextlib import redirect_stdout
        from io import StringIO

        self.assertLess(
            task_runner.TGEBROWSER_API_TIMEOUT_SECONDS,
            task_runner.REQUEST_TIMEOUT_SECONDS,
        )
        with patch.object(task_runner, 'TgeBrowserClient') as client_cls, patch.object(
            task_runner.asyncio, 'run', return_value=0
        ), redirect_stdout(StringIO()):
            client_cls.return_value.cleanup_orphaned_cache.return_value = {
                'deleted_count': 0, 'freed_bytes': 0, 'active_count': 0,
            }
            self.assertEqual(task_runner.main([]), 0)
        self.assertEqual(
            client_cls.call_args.kwargs['timeout'],
            task_runner.TGEBROWSER_API_TIMEOUT_SECONDS,
        )


class QueryNotificationDedupTests(unittest.TestCase):
    """查询结果机器人：同中心/类型/人数下只有最早日期变化才推送。"""

    def setUp(self) -> None:
        self._temp = tempfile.TemporaryDirectory()
        self.addCleanup(self._temp.cleanup)
        self.state_path = Path(self._temp.name) / "query_notification_state.json"

    def _task(
        self,
        *,
        center: str = "广州_guangzhou",
        visa_type: str = "旅游",
        applicants: int = 1,
        reschedule: bool = False,
    ):
        record = {
            "id": "17",
            "center": center,
            "type": visa_type,
            "bookData": json.dumps([{
                "start_time": "2026-05-13",
                "end_time": "2026-05-21",
                "time_start": "11:11",
                "time_end": "23:11",
            }]),
            "applicationData": json.dumps([
                {
                    "role": "主申请人",
                    "full_name": f"PERSON {index}",
                    "surname": "account-name",
                    "given_name": "password-value",
                    "sex": "母亲姓名=wu",
                    "passport_number": "中学=one",
                    "id_card": "工作城市=zh",
                    "phone": "2" if reschedule else "1",
                }
                for index in range(applicants)
            ]),
        }
        return task_runner.record_to_task(record)

    def _result(self, *dates: str, **overrides):
        result = {
            "queried_at": "2026-12-10T18:30:00+08:00",
            "post": "GUANGZHOU (广州)",
            "available_posts": ["GUANGZHOU (广州)"],
            "status": "schedule_query_success",
            "appointment_mode": "schedule",
            "all_schedule_days": [{"Date": f"{day}T00:00:00Z"} for day in dates],
        }
        result.update(overrides)
        return result

    def test_unchanged_earliest_date_is_not_notified_again(self) -> None:
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            self.assertTrue(task_runner.notify_query_result(
                self._task(), self._result("2026-05-20", "2026-05-15"),
                state_path=self.state_path,
            ))
            self.assertFalse(task_runner.notify_query_result(
                self._task(), self._result("2026-05-15", "2026-05-20"),
                state_path=self.state_path,
            ))
        self.assertEqual(send.call_count, 1)
        content = send.call_args.args[1]
        self.assertIn("最早可预约日期：2026-05-15", content)
        self.assertIn("上次通知最早日期：首次查询", content)
        self.assertEqual(
            task_runner.load_query_notification_state(self.state_path),
            {task_runner.query_notification_group_key(self._task(), self._result()): "2026-05-15"},
        )

    def test_earlier_date_notifies_and_becomes_new_baseline(self) -> None:
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            self.assertTrue(task_runner.notify_query_result(
                self._task(), self._result("2026-05-20", "2026-05-15"),
                state_path=self.state_path,
            ))
            self.assertTrue(task_runner.notify_query_result(
                self._task(), self._result("2026-05-18", "2026-05-10"),
                state_path=self.state_path,
            ))
            self.assertFalse(task_runner.notify_query_result(
                self._task(), self._result("2026-05-10", "2026-05-30"),
                state_path=self.state_path,
            ))
        self.assertEqual(send.call_count, 2)
        self.assertIn("上次通知最早日期：2026-05-15", send.call_args.args[1])
        self.assertEqual(
            task_runner.load_query_notification_state(self.state_path)[
                task_runner.query_notification_group_key(self._task(), self._result())
            ],
            "2026-05-10",
        )

    def test_center_visa_type_and_headcount_are_separate_but_mode_is_shared(self) -> None:
        variants = [
            (self._task(), self._result("2026-05-15")),
            (self._task(center="上海_shanghai"), self._result("2026-05-15")),
            (self._task(visa_type="留学"), self._result("2026-05-15")),
            (self._task(applicants=2), self._result("2026-05-15")),
            (self._task(reschedule=True), self._result("2026-05-15", appointment_mode="reschedule")),
        ]
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            outcomes = [
                task_runner.notify_query_result(task, result, state_path=self.state_path)
                for task, result in variants
            ]
        self.assertEqual(outcomes, [True, True, True, True, False])
        self.assertEqual(send.call_count, 4)
        self.assertEqual(
            len({task_runner.query_notification_group_key(t, r) for t, r in variants}),
            4,
        )

    def test_only_successful_queries_with_dates_can_replace_the_baseline(self) -> None:
        no_location = self._result(
            status="schedule_query_no_data",
            unavailable_reason="no_consular_posts",
            unavailable_reason_message="当前申请没有可用领馆位置",
            all_schedule_days=[],
        )
        account_issue = self._result(
            status="schedule_query_no_data",
            unavailable_reason="profile_required",
            unavailable_reason_message="当前账户进入资料页",
            all_schedule_days=[],
        )
        successful_empty = self._result(all_schedule_days=[])
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            self.assertTrue(task_runner.notify_query_result(
                self._task(), self._result("2026-05-15"), state_path=self.state_path,
            ))
            self.assertFalse(task_runner.notify_query_result(
                self._task(), no_location, state_path=self.state_path,
            ))
            self.assertFalse(task_runner.notify_query_result(
                self._task(), no_location, state_path=self.state_path,
            ))
            self.assertFalse(task_runner.notify_query_result(
                self._task(), account_issue, state_path=self.state_path,
            ))
            self.assertFalse(task_runner.notify_query_result(
                self._task(), successful_empty, state_path=self.state_path,
            ))
            self.assertTrue(task_runner.notify_query_result(
                self._task(), self._result("2026-05-10"), state_path=self.state_path,
            ))
        self.assertEqual(send.call_count, 2)
        key = task_runner.query_notification_group_key(self._task(), self._result())
        self.assertEqual(
            task_runner.load_query_notification_state(self.state_path)[key],
            "2026-05-10",
        )

    def test_failed_delivery_keeps_previous_baseline(self) -> None:
        with patch.object(task_runner, "send_wechat_text", return_value=False) as send:
            self.assertFalse(task_runner.notify_query_result(
                self._task(), self._result("2026-05-15"), state_path=self.state_path,
            ))
        self.assertFalse(self.state_path.exists())
        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            self.assertTrue(task_runner.notify_query_result(
                self._task(), self._result("2026-05-15"), state_path=self.state_path,
            ))
        self.assertIn("上次通知最早日期：首次查询", send.call_args.args[1])

    def test_state_file_survives_reload_and_tolerates_corruption(self) -> None:
        key = task_runner.query_notification_group_key(self._task(), self._result())
        task_runner.save_query_notification_state({key: "2026-05-15"}, self.state_path)
        self.assertEqual(
            task_runner.load_query_notification_state(self.state_path),
            {key: "2026-05-15"},
        )
        self.state_path.write_text("{not json", encoding="utf-8")
        self.assertEqual(task_runner.load_query_notification_state(self.state_path), {})

    def test_legacy_mode_key_migrates_without_duplicate_notification(self) -> None:
        task = self._task()
        result = self._result("2026-05-15")
        legacy_key = task_runner.legacy_query_notification_group_key(task, result)
        new_key = task_runner.query_notification_group_key(task, result)
        task_runner.save_query_notification_state(
            {legacy_key: "2026-05-15"}, self.state_path,
        )

        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            self.assertFalse(task_runner.notify_query_result(
                task, result, state_path=self.state_path,
            ))

        self.assertEqual(send.call_count, 0)
        self.assertEqual(
            task_runner.load_query_notification_state(self.state_path),
            {new_key: "2026-05-15"},
        )

    def test_concurrent_identical_queries_notify_once(self) -> None:
        from concurrent.futures import ThreadPoolExecutor

        with patch.object(task_runner, "send_wechat_text", return_value=True) as send:
            with ThreadPoolExecutor(max_workers=8) as pool:
                results = list(pool.map(
                    lambda _: task_runner.notify_query_result(
                        self._task(), self._result("2026-05-15"),
                        state_path=self.state_path,
                    ),
                    range(8),
                ))
        self.assertEqual(sum(1 for value in results if value), 1)
        self.assertEqual(send.call_count, 1)


if __name__ == "__main__":
    unittest.main()
