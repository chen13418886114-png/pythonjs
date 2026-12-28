import io
import json
import os
import unittest
from unittest.mock import patch

import status_output


class StatusOutputTests(unittest.TestCase):
    def test_explain_schedule_result_contains_counts(self) -> None:
        text = status_output.explain_status({
            "status": "schedule_dates_result",
            "task_id": "us_21",
            "center": "广州",
            "available_day_count": 5,
            "matched_day_count": 1,
        })
        self.assertIn("任务 us_21", text)
        self.assertIn("查到 5 个日期", text)
        self.assertIn("命中任务范围 1 个日期", text)

    def test_bilingual_print_keeps_json_and_adds_chinese_line(self) -> None:
        output = io.StringIO()
        payload = json.dumps({
            "status": "scheduler_waiting",
            "sleep_seconds": 30,
        }, ensure_ascii=False)
        status_output.bilingual_print(payload, file=output)
        lines = output.getvalue().splitlines()
        self.assertEqual(lines[0], payload)
        self.assertTrue(lines[1].startswith("中文说明："))
        self.assertIn("30.0 秒", lines[1])

    def test_plain_text_is_not_duplicated(self) -> None:
        output = io.StringIO()
        status_output.bilingual_print("普通文本", file=output)
        self.assertEqual(output.getvalue(), "普通文本\n")

    def test_compact_mode_keeps_only_requested_console_events(self) -> None:
        output = io.StringIO()
        with patch.dict(os.environ, {"USVISA_CONSOLE_LOG_MODE": "compact"}):
            status_output.bilingual_print(
                json.dumps({"status": "scheduler_waiting"}), file=output
            )
            status_output.bilingual_print(json.dumps({
                "status": "account_login_success_timing",
                "task_id": "us_2",
                "username": "ACCOUNT",
                "applicant": "APPLICANT",
                "center": "广州",
                "login_elapsed_seconds": 12.5,
            }, ensure_ascii=False), file=output)
            status_output.bilingual_print(json.dumps({
                "status": "schedule_query_success",
                "queried_at": "2026-12-28T10:00:00+08:00",
                "task_id": "us_2",
                "center": "广州",
                "visa_class": "B1/B2",
                "all_schedule_days": [{"Date": "2027-11-08T00:00:00"}],
            }, ensure_ascii=False), file=output)
            status_output.bilingual_print(
                json.dumps({"status": "cycle_error", "error": "boom"}),
                file=output,
            )
        lines = output.getvalue().splitlines()
        self.assertEqual(len(lines), 3)
        self.assertIn("【登录成功】", lines[0])
        self.assertIn("最早日期：2027-11-08", lines[1])
        self.assertIn('"status": "cycle_error"', lines[2])


if __name__ == "__main__":
    unittest.main()
