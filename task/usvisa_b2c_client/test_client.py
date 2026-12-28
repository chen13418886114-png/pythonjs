"""B2C 页面解析和安全问题映射的核心单元测试。"""

import json
import tempfile
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from unittest.mock import patch

from client import (
    AtlasLoginClient,
    ProtocolError,
    classify_callback_response,
    log_http_request_headers,
    parse_form_post,
    question_text,
    resolve_security_answer,
)


class ClientTests(unittest.TestCase):
    """验证纯协议登录中不依赖网络的确定性逻辑。"""

    def test_form_post(self) -> None:
        action, data = parse_form_post(
            '<form action="https://example.test/cb"><input name="code" value="abc"></form>'
        )
        self.assertEqual(action, "https://example.test/cb")
        self.assertEqual(data, {"code": "abc"})

    def test_actual_request_header_log_keeps_shape_and_redacts_secrets(self) -> None:
        request = type("Request", (), {
            "method": "POST",
            "url": "https://example.test/action?tx=secret&route=query",
            "headers": {
                "User-Agent": "Chrome/146",
                "Sec-CH-UA": '"Chromium";v="146"',
                "Referer": "https://example.test/page?csrf=secret",
                "Cookie": "cf_clearance=clearance; session=login",
                "X-CSRF-TOKEN": "csrf-secret",
            },
        })()
        response = type("Response", (), {"request": request, "status_code": 403})()
        output = StringIO()

        with patch("client.request_header_logging_enabled", return_value=True), redirect_stdout(output):
            log_http_request_headers(
                response,
                phase="schedule_query",
                stage="schedule_action:test",
                impersonate="chrome146",
            )

        diagnostic = json.loads(output.getvalue())
        self.assertEqual(diagnostic["status"], "http_request_headers")
        self.assertEqual(diagnostic["phase"], "schedule_query")
        self.assertEqual(diagnostic["headers"]["User-Agent"], "Chrome/146")
        self.assertEqual(diagnostic["headers"]["Sec-CH-UA"], '"Chromium";v="146"')
        self.assertEqual(
            diagnostic["headers"]["Cookie"]["cookie_names"],
            ["cf_clearance", "session"],
        )
        self.assertTrue(diagnostic["headers"]["Cookie"]["redacted"])
        self.assertTrue(diagnostic["headers"]["X-CSRF-TOKEN"]["redacted"])
        self.assertEqual(diagnostic["query_names"], ["route", "tx"])
        self.assertEqual(
            diagnostic["headers"]["Referer"]["query_names"], ["csrf"]
        )
        self.assertNotIn("cf_clearance=clearance", output.getvalue())
        self.assertNotIn("session=login", output.getvalue())
        self.assertNotIn("csrf-secret", output.getvalue())

    def test_import_browser_session_uses_exported_browser_headers(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "session.json"
            path.write_text(json.dumps({
                "proxy": "http://127.0.0.1:8080",
                "user_agent": "browser-agent",
                "headers": {
                    "User-Agent": "browser-agent",
                    "Accept-Language": "zh-CN,zh;q=0.9",
                    "Sec-CH-UA": '"Chromium";v="146"',
                    "Sec-CH-UA-Mobile": "?0",
                    "Sec-CH-UA-Platform": '"Windows"',
                    "Sec-CH-UA-Full-Version-List": '"Chromium";v="146.0.0.0"',
                    "Extra-Header": "browser-mirrored",
                },
                "cookies": [],
            }), encoding="utf-8")
            client = AtlasLoginClient()
            client.import_browser_session(path)

        self.assertEqual(client.session.headers["User-Agent"], "browser-agent")
        self.assertEqual(client.session.headers["Accept-Language"], "zh-CN,zh;q=0.9")
        self.assertEqual(client.session.headers["Sec-CH-UA"], '"Chromium";v="146"')
        self.assertEqual(
            client.session.headers["Sec-CH-UA-Full-Version-List"],
            '"Chromium";v="146.0.0.0"',
        )
        # B2C 事务依赖浏览器全量请求头与事务 Cookie，必须按浏览器原样镜像。
        self.assertEqual(client.session.headers["Extra-Header"], "browser-mirrored")
        self.assertEqual(client.browser_headers["Sec-CH-UA-Platform"], '"Windows"')

    def test_question_text(self) -> None:
        self.assertEqual(question_text({"PRE": "Question?"}), "Question?")
        self.assertEqual(question_text({"PRE": "\u6bcd\u4eb2\u7684\u5a5a\u524d\u59d3\u6c0f\uff1f"}), "\u6bcd\u4eb2\u7684\u5a5a\u524d\u59d3\u6c0f\uff1f")

    def test_security_answer_matches_question_wording_variants(self) -> None:
        answers = {
            "What is your mother's name?": "WU",
            "What is the name of the road/street you grew up on?": "ONE",
            "What is the name of the middle school you attended?": "ONE",
            "In what city or place was your first job?": "ONE",
            "What is your spouse's name?": "ZH",
            "What is the name of your favorite pet?": "RABBIT",
            "What is your favorite food?": "222",
            "Who is your favorite hero?": "333",
        }
        self.assertEqual(
            resolve_security_answer("What is your mother\u2019s surname?", answers),
            "WU",
        )
        self.assertEqual(
            resolve_security_answer("\u60a8\u6bcd\u4eb2\u7684\u5a5a\u524d\u59d3\u6c0f\uff1f", answers),
            "WU",
        )
        self.assertEqual(
            resolve_security_answer("What street did you grow up on?", answers),
            "ONE",
        )
        self.assertEqual(
            resolve_security_answer("\u60a8\u5c31\u8bfb\u7684\u4e2d\u5b66\u53eb\u4ec0\u4e48\u540d\u5b57?", answers),
            "ONE",
        )
        self.assertEqual(
            resolve_security_answer(
                "\u60a8\u5728\u54ea\u6240\u9ad8\u4e2d\u6c42\u5b66?",
                {"What high school did you attend?": "SCHOOL"},
            ),
            "SCHOOL",
        )
        self.assertEqual(
            resolve_security_answer(
                "\u60a8\u7684\u7b2c\u4e00\u4efd\u5de5\u4f5c\u5728\u54ea\u4e2a\u57ce\u5e02\u6216\u5730\u65b9?",
                answers,
            ),
            "ONE",
        )
        self.assertEqual(
            resolve_security_answer("\u60a8\u7684\u914d\u5076\u53eb\u4ec0\u4e48\u540d\u5b57?", answers),
            "ZH",
        )
        self.assertEqual(
            resolve_security_answer(
                "\u60a8\u7684\u7b2c\u4e00\u4e2a/\u76ee\u524d/\u6700\u559c\u6b22\u7684\u5ba0\u7269\u540d\u79f0\u662f\u4ec0\u4e48?",
                answers,
            ),
            "RABBIT",
        )
        self.assertEqual(
            resolve_security_answer("\u4f60\u6700\u559c\u6b22\u7684\u98df\u7269\uff1f", answers),
            "222",
        )
        self.assertEqual(
            resolve_security_answer("\u4f60\u6700\u559c\u6b22\u7684\u82f1\u96c4\uff1f", answers),
            "333",
        )
        self.assertEqual(
            resolve_security_answer("\u60a8\u6700\u4e0d\u559c\u6b22\u7684\u98df\u7269\u662f\u4ec0\u4e48?", answers),
            "222",
        )
        self.assertEqual(
            resolve_security_answer("\u8c01\u662f\u60a8\u513f\u65f6\u7684\u82f1\u96c4?", answers),
            "333",
        )
        self.assertEqual(
            resolve_security_answer(
                "What was your first car?",
                {"What was the make of your first car?": "CAR"},
            ),
            "CAR",
        )
        self.assertEqual(
            resolve_security_answer(
                "Where did you meet your spouse?",
                {"Where did you meet your spouse?": "PLACE"},
            ),
            "PLACE",
        )

    def test_build_answers(self) -> None:
        page = type("Page", (), {"fields": [
            {"ID": "q1", "PRE": "Question one?"},
            {"ID": "kba2_response"},
            {"ID": "q2", "DN": "Question two?"},
            {"ID": "kba3_response"},
        ]})()
        actual = AtlasLoginClient._build_security_answers(
            page, {"Question one?": "a", "Question two?": "b"}
        )
        self.assertEqual(actual, {"kba2_response": "a", "kba3_response": "b"})

    def test_build_answers_uses_semantic_question_matching(self) -> None:
        page = type("Page", (), {"fields": [
            {"ID": "q1", "PRE": "What is your mother\u2019s surname?"},
            {"ID": "kba2_response"},
        ]})()
        actual = AtlasLoginClient._build_security_answers(
            page, {"What is your mother's name?": "WU"}
        )
        self.assertEqual(actual, {"kba2_response": "WU"})

    def test_exact_question_text_wins_before_semantic_fallback(self) -> None:
        question = "\u60a8\u6bcd\u4eb2\u7684\u59d3\u6c0f\u662f\u4ec0\u4e48?"
        answers = {
            "What is your mother's maiden name?": "FALLBACK",
            question: "EXACT",
        }

        self.assertEqual(resolve_security_answer(question, answers), "EXACT")

    def test_security_answer_matches_sister_middle_name_localization(self) -> None:
        question = "\u60a8\u7684\u5144\u5f1f\u59d0\u59b9\u7684\u4e2d\u95f4\u540d\u5b57\u662f\u4ec0\u4e48?"
        answers = {"What is your sister's middle name?": "MAY"}

        self.assertEqual(resolve_security_answer(question, answers), "MAY")

        page = type("Page", (), {"fields": [
            {"ID": "q1", "PRE": question},
            {"ID": "kba2_response"},
        ]})()
        actual = AtlasLoginClient._build_security_answers(page, answers)
        self.assertEqual(actual, {"kba2_response": "MAY"})

    def test_build_answers_supports_first_job_place_question(self) -> None:
        page = type("Page", (), {"fields": [
            {
                "ID": "q1",
                "PRE": "\u60a8\u7684\u7b2c\u4e00\u4efd\u5de5\u4f5c\u5728\u54ea\u4e2a\u57ce\u5e02\u6216\u5730\u65b9?",
            },
            {"ID": "kba2_response"},
        ]})()
        actual = AtlasLoginClient._build_security_answers(
            page, {"In what city or place was your first job?": "one"}
        )
        self.assertEqual(actual, {"kba2_response": "one"})

    def test_missing_answer_fails(self) -> None:
        page = type("Page", (), {"fields": [
            {"ID": "q", "PRE": "Unknown?"}, {"ID": "kba2_response"}
        ]})()
        with self.assertRaises(ProtocolError):
            AtlasLoginClient._build_security_answers(page, {})

    def test_callback_524_is_upstream_error_not_cloudflare_challenge(self) -> None:
        response = type("Response", (), {
            "status_code": 524,
            "url": "https://www.usvisascheduling.com/zh-CN/profile/?ReturnUrl=%2Fzh-CN%2F",
            "text": "<html><h1>Error 524</h1><p>A timeout occurred. Cloudflare</p></html>",
            "headers": {"cf-ray": "abc-LAX", "server": "cloudflare"},
        })()
        self.assertEqual(classify_callback_response(response), "upstream_error")

    def test_callback_403_and_challenge_markers_are_cloudflare_required(self) -> None:
        forbidden = type("Response", (), {
            "status_code": 403,
            "url": "https://www.usvisascheduling.com/zh-CN/profile/",
            "text": "<html>blocked</html>",
        })()
        self.assertEqual(classify_callback_response(forbidden), "cloudflare_required")

        challenge = type("Response", (), {
            "status_code": 200,
            "url": "https://www.usvisascheduling.com/zh-CN/profile/",
            "text": "<html>Just a moment... cf-chl-abc</html>",
        })()
        self.assertEqual(classify_callback_response(challenge), "cloudflare_required")

        ok = type("Response", (), {
            "status_code": 200,
            "url": "https://www.usvisascheduling.com/zh-CN/profile/",
            "text": "<html>Welcome</html>",
        })()
        self.assertEqual(classify_callback_response(ok), "authenticated")


if __name__ == "__main__":
    unittest.main()
