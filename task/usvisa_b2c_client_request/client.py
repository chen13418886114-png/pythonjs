"""Azure AD B2C 协议登录客户端。

该模块不操作页面控件，而是复现 usvisascheduling 登录所需的 B2C 请求链：
读取登录页动态状态、提交账号密码、提交安全问题、确认阶段结果，并将最终
form_post 回调提交给业务站点。Cloudflare 会话由调用方预先导入。
"""

from __future__ import annotations

import json
import re
import time
from html import unescape
from dataclasses import dataclass
from pathlib import Path
from typing import Any
from html.parser import HTMLParser
from urllib.parse import urlparse

from curl_cffi import requests


class ProtocolError(RuntimeError):
    """协议页面结构、服务端状态或登录结果不符合预期。"""

    pass


@dataclass
class PageState:
    """从 B2C HTML 页面中提取出的动态事务状态。"""

    url: str
    settings: dict[str, Any]
    fields: list[dict[str, Any]]

    @property
    def csrf(self) -> str:
        """Return the CSRF token bound to this B2C page."""
        return self.settings["csrf"]

    @property
    def tx(self) -> str:
        """Return the transaction ID used by SelfAsserted endpoints."""
        return self.settings["transId"]

    @property
    def policy(self) -> str:
        """Return the active Azure AD B2C policy name."""
        return self.settings["hosts"]["policy"]

    def endpoint(self, path: str) -> str:
        """根据当前租户配置拼出同一 B2C 事务的接口地址。"""
        parsed = urlparse(self.url)
        tenant = self.settings["hosts"]["tenant"].rstrip("/")
        return f"{parsed.scheme}://{parsed.netloc}{tenant}/{path}"


@dataclass
class LoginOutcome:
    """登录流程的最终状态以及业务站点回调地址。"""

    status: str
    callback_url: str | None = None
    message: str | None = None


class FormPostParser(HTMLParser):
    """解析 B2C 最终返回的自动提交 form_post 表单。"""

    def __init__(self) -> None:
        """Initialize storage for the first form and its input values."""
        super().__init__()
        self.action: str | None = None
        self.inputs: dict[str, str] = {}

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        """Collect the form action and named input values while parsing HTML."""
        values = dict(attrs)
        if tag == "form" and self.action is None:
            self.action = values.get("action")
        elif tag == "input" and values.get("name"):
            self.inputs[values["name"]] = values.get("value") or ""


def parse_form_post(html: str) -> tuple[str, dict[str, str]]:
    """返回 form_post 的提交地址与全部隐藏字段。"""
    parser = FormPostParser()
    parser.feed(html)
    if not parser.action or not parser.inputs:
        raise ProtocolError("B2C final page did not contain a form_post response")
    return unescape(parser.action), parser.inputs


def _extract_json_variable(html: str, name: str) -> Any:
    """从 B2C 页面内联脚本中读取指定 JavaScript JSON 变量。"""
    marker = f"var {name} = "
    start = html.find(marker)
    if start < 0:
        raise ProtocolError(f"Page does not contain {name}")
    try:
        value, _ = json.JSONDecoder().raw_decode(html[start + len(marker):].lstrip())
    except json.JSONDecodeError as exc:
        raise ProtocolError(f"Invalid {name} JSON in B2C page") from exc
    return value


def parse_page(response: requests.Response) -> PageState:
    """把 B2C HTML 响应转换成后续请求所需的 :class:`PageState`。"""
    response.raise_for_status()
    html_text = response.content.decode("utf-8", errors="replace")
    return parse_page_html(html_text, response.url)


def parse_page_html(html_text: str, url: str) -> PageState:
    """Build B2C state directly from HTML already rendered by the browser."""
    settings = _extract_json_variable(html_text, "SETTINGS")
    fields = _extract_json_variable(html_text, "SA_FIELDS").get("AttributeFields", [])
    return PageState(url, settings, fields)


def question_text(field: dict[str, Any]) -> str | None:
    """从一个 SA_FIELDS 字段中提取可读的安全问题文本。"""
    for key in ("PRE", "DN", "U_HELP", "TEXT", "VALUE"):
        value = field.get(key)
        if isinstance(value, str) and value.strip().endswith(("?", "\uff1f")):
            return unescape(value.strip())
    return None


def normalize_security_question(value: str) -> str:
    """Normalize punctuation, apostrophes, spacing, and case in a B2C question."""
    text = unescape(value).casefold().replace("\uff1f", "?")
    return " ".join(re.sub(r"[^\w]+", " ", text, flags=re.UNICODE).split())


POSITIONAL_SECURITY_ANSWER_PREFIX = "__security_answer_position__"


def positional_security_answer_key(position: int) -> str:
    """Return the internal key used by the three-answer positional format."""
    return f"{POSITIONAL_SECURITY_ANSWER_PREFIX}{position}"


def security_question_kind(value: str) -> str | None:
    """Classify supported security questions independently of exact wording."""
    normalized = normalize_security_question(value)
    compact = normalized.replace(" ", "")
    if "first school" in normalized or any(marker in compact for marker in (
        "第一所学校", "第一所就读学校", "最早就读学校",
    )):
        return "first_school"
    if (
        "mother" in normalized
        and any(marker in normalized for marker in (
            "name", "maiden", "surname", "last name", "family name",
        ))
    ) or (
        any(marker in compact for marker in ("\u6bcd\u4eb2", "\u5988\u5988"))
        and any(marker in compact for marker in (
            "\u540d\u5b57", "\u59d3\u540d", "\u5a5a\u524d", "\u5a18\u5bb6", "\u59d3\u6c0f", "\u59d3",
        ))
    ):
        return "mother_maiden_name"
    if (
        "middle name" in normalized
        and any(word in normalized.split() for word in (
            "sister", "sisters", "sibling", "siblings",
        ))
    ) or (
        any(marker in compact for marker in (
            "\u5144\u5f1f\u59d0\u59b9", "\u59d0\u59b9", "\u59ca\u59b9",
        ))
        and any(marker in compact for marker in (
            "\u4e2d\u95f4\u540d\u5b57", "\u4e2d\u95f4\u540d",
        ))
    ):
        return "sister_middle_name"
    if "first car" in normalized or any(marker in compact for marker in (
        "第一辆车", "第一辆汽车", "第一辆车品牌", "第一辆汽车品牌", "第一辆车的品牌",
    )):
        return "first_car_make"
    if any(marker in normalized for marker in (
        "favorite pet", "favourite pet",
    )) or any(marker in compact for marker in (
        "最喜欢宠物", "最喜欢的宠物", "最爱的宠物",
    )):
        return "favorite_pet"
    if "childhood nickname" in normalized or any(marker in compact for marker in (
        "儿时小名", "童年小名", "小时候的小名",
    )):
        return "childhood_nickname"
    if (
        "father" in normalized
        and "born" in normalized
        and any(marker in normalized for marker in ("town", "city", "place"))
    ) or any(marker in compact for marker in (
        "父亲出生的城镇", "父亲出生城市", "父亲出生地",
    )):
        return "father_birth_town"
    if (
        "hospital" in normalized and "born" in normalized
    ) or any(marker in compact for marker in (
        "出生的医院", "出生医院",
    )):
        return "birth_hospital"
    if (
        "born" in normalized and "city" in normalized and "father" not in normalized
    ) or any(marker in compact for marker in (
        "出生的城市", "出生城市", "出生地城市",
    )):
        return "birth_city"
    if "high school" in normalized or any(marker in compact for marker in (
        "就读的高中", "高中名称", "哪所高中", "高中求学",
    )):
        return "high_school"
    if "first employer" in normalized or any(marker in compact for marker in (
        "第一家雇主", "第一个雇主", "首个雇主",
    )):
        return "first_employer"
    if any(marker in normalized for marker in (
        "favorite movie", "favourite movie",
    )) or any(marker in compact for marker in (
        "最喜欢的电影", "最爱的电影",
    )):
        return "favorite_movie"
    if (
        "best friend" in normalized and "childhood" in normalized
    ) or any(marker in compact for marker in (
        "儿时最好朋友", "童年最好朋友", "小时候最好的朋友",
    )):
        return "childhood_best_friend"
    if (
        "first" in normalized
        and any(marker in normalized for marker in ("stuffed animal", "toy"))
    ) or any(marker in compact for marker in (
        "第一个毛绒玩具", "第一个玩具",
    )):
        return "first_toy"
    if any(marker in normalized for marker in (
        "favorite book", "favourite book",
    )) or any(marker in compact for marker in (
        "最喜欢的书", "最喜欢的书籍", "最爱的书",
    )):
        return "favorite_book"
    if (
        any(marker in normalized for marker in ("road", "street"))
        and any(marker in normalized for marker in ("grew up", "grow up", "childhood"))
    ) or (
        any(marker in compact for marker in ("\u9053\u8def", "\u8857\u9053"))
        and any(marker in compact for marker in ("\u957f\u5927", "\u6210\u957f", "\u7ae5\u5e74"))
    ):
        return "childhood_street"
    if any(marker in normalized for marker in (
        "middle school", "secondary school",
    )) or any(marker in compact for marker in ("\u4e2d\u5b66", "\u521d\u4e2d")):
        return "middle_school_name"
    if (
        "first job" in normalized
        and any(marker in normalized for marker in ("city", "place", "where"))
    ) or (
        "\u7b2c\u4e00\u4efd\u5de5\u4f5c" in compact
        and any(marker in compact for marker in ("\u57ce\u5e02", "\u5730\u65b9", "\u54ea\u91cc", "\u4f55\u5904"))
    ):
        return "first_job_place"
    if (
        "spouse" in normalized
        and any(marker in normalized for marker in ("meet", "met", "where"))
    ) or (
        any(marker in compact for marker in ("配偶", "丈夫", "妻子"))
        and any(marker in compact for marker in ("遇见", "相遇", "认识", "哪里", "何处"))
    ):
        return "spouse_meeting"
    if (
        "spouse" in normalized
        and any(marker in normalized for marker in (
            "name", "surname", "first name", "last name", "full name",
        ))
    ) or (
        any(marker in compact for marker in ("\u914d\u5076", "\u4e08\u592b", "\u59bb\u5b50"))
        and any(marker in compact for marker in ("\u540d\u5b57", "\u59d3\u540d", "\u59d3\u6c0f", "\u59d3"))
    ):
        return "spouse_name"
    if any(marker in normalized for marker in (
        "favorite food", "favourite food", "least favorite food",
        "least favourite food", "food do you dislike",
    )) or any(marker in compact for marker in (
        "\u6700\u559c\u6b22\u7684\u98df\u7269", "\u6700\u7231\u7684\u98df\u7269",
        "\u6700\u4e0d\u559c\u6b22\u7684\u98df\u7269", "\u4e0d\u559c\u6b22\u7684\u98df\u7269",
    )):
        return "favorite_food"
    if any(marker in normalized for marker in (
        "favorite hero", "favourite hero", "childhood hero", "hero as a child",
    )) or any(marker in compact for marker in (
        "\u6700\u559c\u6b22\u7684\u82f1\u96c4", "\u6700\u7231\u7684\u82f1\u96c4",
        "\u513f\u65f6\u7684\u82f1\u96c4", "\u7ae5\u5e74\u82f1\u96c4",
    )):
        return "favorite_hero"
    return None


def resolve_security_answer(
    question: str,
    answers: dict[str, str],
    field_id: str = "",
) -> str | None:
    """Resolve by question text first, then by the dynamic ``kbaN`` position."""
    if question in answers:
        return answers[question]
    normalized = normalize_security_question(question)
    for configured_question, answer in answers.items():
        if normalize_security_question(configured_question) == normalized:
            return answer
    kind = security_question_kind(question)
    if kind is not None:
        for configured_question, answer in answers.items():
            if security_question_kind(configured_question) == kind:
                return answer
    position_match = re.fullmatch(r"kba(\d+)_response", field_id.strip())
    if position_match:
        return answers.get(positional_security_answer_key(int(position_match.group(1))))
    return None


class AtlasLoginClient:
    """保持 Cookie 与 B2C 事务连续性的 HTTP 登录客户端。"""

    def __init__(self, timeout: float = 60, impersonate: str = "chrome142") -> None:
        """Create a browser-shaped session and let the active proxy resolve DNS."""
        self.timeout = timeout
        self.session = requests.Session(impersonate=impersonate)
        self.browser_headers: dict[str, str] = {}

    def import_browser_session(
        self,
        path: str | Path,
        cookie_names: set[str] | None = None,
    ) -> None:
        """从浏览器导出的 JSON 中恢复 UA 和指定 Cookie。"""
        payload = json.loads(Path(path).read_text(encoding="utf-8"))
        proxy = str(payload.get("proxy") or "").strip()
        if proxy:
            self.session.proxies = {"http": proxy, "https": proxy}
        exported_headers = payload.get("headers")
        if isinstance(exported_headers, dict):
            self.browser_headers = {
                str(name): str(value)
                for name, value in exported_headers.items()
                if (
                    str(name).casefold() in {"user-agent", "accept-language", "dnt"}
                    or str(name).casefold().startswith("sec-ch-ua")
                )
                and str(value).strip()
            }
        user_agent = str(payload.get("user_agent") or "").strip()
        if user_agent and not any(
            name.casefold() == "user-agent" for name in self.browser_headers
        ):
            self.browser_headers["User-Agent"] = user_agent
        if self.browser_headers:
            self.session.headers.update(self.browser_headers)
        for cookie in payload.get("cookies", []):
            if cookie_names is not None and cookie["name"] not in cookie_names:
                continue
            self.session.cookies.set(
                cookie["name"],
                cookie["value"],
                domain=cookie.get("domain"),
                path=cookie.get("path", "/"),
            )

    def open_sign_in(self, sign_in_url: str) -> PageState:
        """打开业务站登录入口，并确认请求未重新落入 Cloudflare。"""
        response = self.session.get(sign_in_url, timeout=self.timeout)
        if response.status_code == 403 or "cf-chl-" in response.text:
            raise ProtocolError("Cloudflare session is missing or expired; run cf_bootstrap.py")
        return parse_page(response)

    def open_authorize(self, authorize_url: str) -> PageState:
        """直接打开已经生成的 B2C authorize 地址。"""
        response = self.session.get(authorize_url, timeout=self.timeout)
        if "SA_FIELDS" not in response.text:
            raise ProtocolError(
                "The browser B2C transaction expired or was not restored; refresh Cloudflare in the same task"
            )
        return parse_page(response)

    def _submit(self, page: PageState, data: dict[str, str]) -> dict[str, Any]:
        """向当前 SelfAsserted 阶段提交表单，并检查 B2C JSON 状态。"""
        parsed = urlparse(page.url)
        stage = "password" if "password" in data else "security_answers"
        started = time.monotonic()
        print(json.dumps({"status": "b2c_request_started", "stage": stage}, ensure_ascii=False))
        response = self.session.post(
            page.endpoint("SelfAsserted"),
            params={"tx": page.tx, "p": page.policy},
            data={"request_type": "RESPONSE", **data},
            headers={
                "Accept": "application/json, text/javascript, */*; q=0.01",
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                "Origin": f"{parsed.scheme}://{parsed.netloc}",
                "Referer": page.url,
                "X-CSRF-TOKEN": page.csrf,
                "X-Requested-With": "XMLHttpRequest",
            },
            timeout=self.timeout,
        )
        print(json.dumps({"status": "b2c_request_completed", "stage": stage, "http_status": response.status_code, "elapsed": round(time.monotonic() - started, 2)}, ensure_ascii=False))
        try:
            payload = response.json()
        except requests.JSONDecodeError as exc:
            raise ProtocolError(
                f"SelfAsserted returned HTTP {response.status_code}: {response.text[:300]}"
            ) from exc
        if str(payload.get("status")) != "200":
            message = payload.get("message") or payload.get("userMessage") or str(payload)
            raise ProtocolError(message)
        return payload

    def _confirm(self, page: PageState) -> requests.Response:
        """确认当前 SelfAsserted 阶段，让 B2C 返回下一页或最终回调。"""
        started = time.monotonic()
        print(json.dumps({"status": "b2c_request_started", "stage": "confirm"}, ensure_ascii=False))
        response = self.session.get(
            page.endpoint("api/SelfAsserted/confirmed"),
            params={"csrf_token": page.csrf, "tx": page.tx, "p": page.policy},
            headers={"Referer": page.url},
            timeout=self.timeout,
        )
        print(json.dumps({"status": "b2c_request_completed", "stage": "confirm", "http_status": response.status_code, "elapsed": round(time.monotonic() - started, 2)}, ensure_ascii=False))
        return response

    def login(
        self,
        authorize_url: str,
        username: str,
        password: str,
        answers: dict[str, str],
    ) -> LoginOutcome:
        """从外部提供的 authorize URL 完成密码和安全问题登录。"""
        login_page = self.open_authorize(authorize_url)
        self._submit(login_page, {"signInName": username, "password": password})
        security_page = parse_page(self._confirm(login_page))
        security_data = self._build_security_answers(security_page, answers)
        security_data["signInNameReadOnly"] = username
        self._submit(security_page, security_data)
        callback = self._confirm(security_page)

        if "b2clogin.com" in urlparse(callback.url).netloc.lower():
            action, form_data = parse_form_post(callback.text)
            callback = self.session.post(
                action,
                data=form_data,
                headers={"Referer": callback.url},
                timeout=self.timeout,
            )

        if "usvisascheduling.com" not in urlparse(callback.url).netloc.lower():
            raise ProtocolError(f"Unexpected final redirect: {callback.url}")
        if callback.status_code == 403 or "cf-chl-" in callback.text or "Cloudflare" in callback.text:
            return LoginOutcome(
                status="cloudflare_required",
                callback_url=callback.url,
                message="B2C authentication succeeded; callback requires Cloudflare verification.",
            )
        return LoginOutcome(status="authenticated", callback_url=callback.url)

    def login_from_entry(
        self,
        sign_in_url: str,
        username: str,
        password: str,
        answers: dict[str, str],
    ) -> LoginOutcome:
        """从业务站 SignIn 入口创建新事务并完成协议登录。"""
        login_page = self.open_sign_in(sign_in_url)
        return self._login_page(login_page, username, password, answers)

    def login_from_authorize(
        self,
        authorize_url: str,
        username: str,
        password: str,
        answers: dict[str, str],
    ) -> LoginOutcome:
        """Continue the exact B2C transaction already opened by the browser."""
        if "b2clogin.com" not in urlparse(authorize_url).netloc.casefold():
            raise ProtocolError(f"Browser session is not on a B2C authorize URL: {authorize_url}")
        login_page = self.open_authorize(authorize_url)
        return self._login_page(login_page, username, password, answers)

    def login_from_browser_page(
        self,
        authorize_url: str,
        browser_html: str,
        username: str,
        password: str,
        answers: dict[str, str],
    ) -> LoginOutcome:
        """Continue the exact authorize document already loaded by the browser."""
        if "b2clogin.com" not in urlparse(authorize_url).netloc.casefold():
            raise ProtocolError(f"Browser session is not on a B2C authorize URL: {authorize_url}")
        login_page = parse_page_html(browser_html, authorize_url)
        return self._login_page(login_page, username, password, answers)

    def _login_page(
        self,
        login_page: PageState,
        username: str,
        password: str,
        answers: dict[str, str],
    ) -> LoginOutcome:
        """在已经解析好的首个 B2C 页面上执行完整登录状态机。"""
        self._submit(login_page, {"signInName": username, "password": password})
        security_page = parse_page(self._confirm(login_page))
        security_data = self._build_security_answers(security_page, answers)
        security_data["signInNameReadOnly"] = username
        self._submit(security_page, security_data)
        callback = self._confirm(security_page)

        if "b2clogin.com" in urlparse(callback.url).netloc.lower():
            action, form_data = parse_form_post(callback.text)
            callback = self.session.post(
                action,
                data=form_data,
                headers={"Referer": callback.url},
                timeout=self.timeout,
            )

        if "usvisascheduling.com" not in urlparse(callback.url).netloc.lower():
            raise ProtocolError(f"Unexpected final redirect: {callback.url}")
        if callback.status_code == 403 or "cf-chl-" in callback.text or "Cloudflare" in callback.text:
            return LoginOutcome(
                status="cloudflare_required",
                callback_url=callback.url,
                message="B2C authentication succeeded; callback requires Cloudflare verification.",
            )
        return LoginOutcome(status="authenticated", callback_url=callback.url)

    @staticmethod
    def _build_security_answers(page: PageState, answers: dict[str, str]) -> dict[str, str]:
        """按照页面实际问题顺序，将问题文本映射到动态 kba 响应字段。"""
        result: dict[str, str] = {}
        pending_question: str | None = None
        for field in page.fields:
            field_id = field.get("ID", "")
            text = question_text(field)
            if text:
                pending_question = text
                continue
            if re.fullmatch(r"kba\d+_response", field_id):
                answer = (
                    resolve_security_answer(pending_question or "", answers, field_id)
                )
                if answer is None:
                    raise ProtocolError(f"No answer configured for question: {pending_question!r}")
                result[field_id] = answer
                pending_question = None
        if not result:
            raise ProtocolError("No security-answer fields found")
        return result

    def export_cookies(self) -> dict[str, str]:
        """以简单字典形式导出当前会话 Cookie。"""
        return requests.utils.dict_from_cookiejar(self.session.cookies)
