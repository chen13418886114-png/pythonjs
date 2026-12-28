import io
import json
import unittest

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


if __name__ == "__main__":
    unittest.main()
