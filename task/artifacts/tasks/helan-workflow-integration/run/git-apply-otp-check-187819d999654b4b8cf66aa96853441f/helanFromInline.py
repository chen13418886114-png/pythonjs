"""Protocol-oriented NL TLScontact workflow and server bridge.

Live TLScontact calls require current route state, OTP/CAPTCHA values, and an
appointment slot observed from the current session. Those values are inputs,
not guessed defaults. The appointment PDF is supplied as a local file because
the observed confirmation flow exposes browser printing rather than a PDF API.
"""
from __future__ import annotations

import argparse
import html
import imaplib
import json
import re
import tempfile
import time
from dataclasses import dataclass
from datetime import date, datetime, timedelta, timezone
from email import message_from_bytes
from email.header import decode_header, make_header
from email.utils import parsedate_to_datetime
from pathlib import Path
from typing import Any, Iterable, Protocol
from urllib.parse import quote, urljoin, urlparse

import requests


SERVER_BASE = "http://47.113.118.10"
TLS_BASE = "https://app.visas-nl.tlscontact.com"
DEFAULT_ISSUER = "cnSZX2nl"
ACTION_ID_RE = re.compile(r"createServerReference\([\"']([0-9a-f]{40,64})[\"']", re.I)
SCRIPT_SRC_RE = re.compile(r"<script[^>]+src=[\"']([^\"']+)[\"']", re.I)
RSC_LINE_RE = re.compile(r"^\d+:(.*)$")
OTP_CONTEXT_RE = re.compile(
    r"(?:one[\s-]*time\s+password|verification\s+code|security\s+code|otp|验证码)"
    r"[^0-9]{0,100}([0-9]{6})(?!\d)",
    re.I,
)
OTP_FALLBACK_RE = re.compile(r"(?<!\d)([0-9]{6})(?!\d)")
DEFAULT_IMAP_HOSTS = {
    "easy-good.com": "mail.easy-good.com",
    "gmail.com": "imap.gmail.com",
    "googlemail.com": "imap.gmail.com",
    "outlook.com": "outlook.office365.com",
    "hotmail.com": "outlook.office365.com",
    "live.com": "outlook.office365.com",
    "163.com": "imap.163.com",
    "126.com": "imap.126.com",
    "qq.com": "imap.qq.com",
}


class WorkflowError(RuntimeError):
    pass


def idle_action_state() -> dict[str, Any]:
    return {"status": "IDLE", "body": {"errors": {"formErrors": [], "fieldErrors": {}}}}


def parse_rsc(text: str) -> list[Any]:
    values: list[Any] = []
    for line in text.splitlines():
        match = RSC_LINE_RE.match(line.strip())
        if not match:
            continue
        try:
            values.append(json.loads(match.group(1)))
        except json.JSONDecodeError:
            continue
    return values


def first_status(value: Any) -> dict[str, Any] | None:
    if isinstance(value, dict):
        if isinstance(value.get("status"), str):
            return value
        for child in value.values():
            found = first_status(child)
            if found is not None:
                return found
    elif isinstance(value, list):
        for child in value:
            found = first_status(child)
            if found is not None:
                return found
    return None


def applicant_count(record: dict[str, Any]) -> int:
    return sum(bool(record.get(f"password{i}")) for i in range(1, 6))


def applicant_names(record: dict[str, Any]) -> list[str]:
    names = []
    for index in range(1, 6):
        if not record.get(f"password{index}"):
            continue
        full_name = "_".join(
            part.strip()
            for part in (
                str(record.get(f"applicationSurname{index}") or ""),
                str(record.get(f"applicationName{index}") or ""),
            )
            if part.strip()
        )
        names.append(safe_filename(full_name or f"applicant{index}"))
    return names or [safe_filename(str(record.get("id", "applicant")))]


def safe_filename(value: str) -> str:
    cleaned = re.sub(r'[\\/:*?"<>|\s]+', "_", str(value).strip()).strip("._")
    return cleaned or "applicant"


def record_to_applicant_form(
    record: dict[str, Any], index: int, *,
    origin_departure_date: str, schengen_arrival_date: str, schengen_departure_date: str,
) -> dict[str, str]:
    """Map one server applicant to captured TLS field keys; dates stay caller-controlled."""
    if index not in range(1, 6) or not record.get(f"password{index}"):
        raise ValueError(f"applicant {index} is not present in the server record")
    sex = str(record.get(f"sex{index}") or "").strip()
    return {
        "f_cai": str(record.get(f"fra{index}") or ""),
        "f_pers_surnames": str(record.get(f"applicationSurname{index}") or ""),
        "f_pers_givennames": str(record.get(f"applicationName{index}") or ""),
        "f_pers_sex": "M" if sex in ("\u7537\u6027", "M", "male", "Male") else "F",
        "f_pers_birth_date": str(record.get(f"birthday{index}") or ""),
        "f_pers_nationality": "cn",
        "f_pers_province": str(record.get(f"province{index}") or "Guangdong"),
        "f_identity_type": "ordinary_passport",
        "f_pass_num": str(record.get(f"password{index}") or ""),
        "f_pers_occupation": str(record.get(f"occupation{index}") or "Other"),
        "f_pers_mobile_phone": str(record.get(f"phone{index}") or ""),
        "fi_trav_first_entry": str(record.get(f"firstEntry{index}") or "xs"),
        "fi_trav_main_dest": str(record.get(f"mainDestination{index}") or "nl"),
        "fi_trav_origin_departure_date": origin_departure_date,
        "f_trav_departure_date": schengen_arrival_date,
        "f_trav_arrival_date": schengen_departure_date,
        "fi_fingerprints_collected": str(record.get(f"fingerprintsCollected{index}") or "f"),
        "fi_first_schengen_trip": str(record.get(f"firstSchengenTrip{index}") or "f"),
    }


def normalize_appointment_date(value: str | date | datetime) -> tuple[str, str]:
    if isinstance(value, datetime):
        return value.strftime("%Y-%m-%d"), value.strftime("%Y-%m-%d %H:%M")
    if isinstance(value, date):
        return value.strftime("%Y-%m-%d"), value.strftime("%Y-%m-%d")
    raw = str(value).strip()
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", raw):
        return raw, raw
    for fmt in ("%Y-%m-%d %H:%M", "%Y-%m-%d", "%A, %B %d, %Y at %I:%M %p"):
        try:
            parsed = datetime.strptime(raw, fmt)
            return parsed.strftime("%Y-%m-%d"), parsed.strftime("%Y-%m-%d %H:%M")
        except ValueError:
            continue
    raise ValueError("appointment_date must be YYYY-MM-DD, YYYY-MM-DD HH:MM, or the observed summary text")


def _decoded_header(value: str | None) -> str:
    try:
        return str(make_header(decode_header(value or "")))
    except Exception:
        return value or ""


def _message_text(message: Any) -> str:
    """Decode text/plain and text/html parts without requiring BeautifulSoup."""
    chunks: list[str] = []
    parts = message.walk() if message.is_multipart() else (message,)
    for part in parts:
        if part.get_content_maintype() == "multipart":
            continue
        content_type = part.get_content_type()
        if content_type not in ("text/plain", "text/html"):
            continue
        payload = part.get_payload(decode=True) or b""
        text = payload.decode(part.get_content_charset() or "utf-8", errors="replace")
        if content_type == "text/html":
            text = html.unescape(re.sub(r"<[^>]+>", " ", text))
        chunks.append(text)
    return re.sub(r"\s+", " ", "\n".join(chunks)).strip()


def extract_tlscontact_otp(subject: str, body: str) -> str | None:
    """Extract the six-digit TLScontact OTP; subject/context matches take priority."""
    content = f"{subject}\n{body}"
    contextual = OTP_CONTEXT_RE.search(content)
    if contextual:
        return contextual.group(1)
    if "tlscontact" in content.lower():
        fallback = OTP_FALLBACK_RE.search(content)
        if fallback:
            return fallback.group(1)
    return None


@dataclass(frozen=True)
class MailboxConfig:
    """Mailbox protocol parameters; login_user may differ from recipient for catch-all mailboxes."""

    recipient: str
    password: str
    imap_host: str
    login_user: str
    imap_port: int = 993
    folders: tuple[str, ...] = ("INBOX", "Junk", "Spam")
    use_ssl: bool = True

    @classmethod
    def from_account_record(
        cls, account: dict[str, Any], *, recipient: str | None = None,
        imap_host: str | None = None, login_user: str | None = None,
    ) -> "MailboxConfig":
        target = str(recipient or account.get("account") or account.get("email") or "").strip()
        password = str(account.get("password") or account.get("mailPassword") or "")
        if not target or not password:
            raise WorkflowError("mail account record must contain account/email and password")
        domain = target.rpartition("@")[2].lower()
        host = str(
            imap_host or account.get("imapHost") or account.get("mailHost")
            or DEFAULT_IMAP_HOSTS.get(domain) or f"imap.{domain}"
        )
        raw_folders = account.get("imapFolders") or ("INBOX", "Junk", "Spam")
        if isinstance(raw_folders, str):
            raw_folders = tuple(item.strip() for item in raw_folders.split(",") if item.strip())
        return cls(
            recipient=target,
            password=password,
            imap_host=host,
            login_user=str(login_user or account.get("loginUser") or target),
            imap_port=int(account.get("imapPort") or 993),
            folders=tuple(raw_folders),
            use_ssl=str(account.get("imapSsl", "true")).lower() not in ("0", "false", "no"),
        )


@dataclass(frozen=True)
class OtpMessage:
    code: str
    subject: str
    sender: str
    folder: str
    message_id: str
    sent_at: str | None


class OtpReader(Protocol):
    def wait_for_code(self, *, not_before: datetime | None = None) -> OtpMessage: ...


class ImapOtpReader:
    """Poll IMAP directly (no browser automation) and return the newest TLScontact OTP."""

    def __init__(
        self, config: MailboxConfig, *, timeout: int = 180, interval: float = 3,
        message_limit: int = 30, sender_hint: str = "tlscontact",
        subject_hint: str = "one time password",
    ):
        self.config = config
        self.timeout = timeout
        self.interval = interval
        self.message_limit = message_limit
        self.sender_hint = sender_hint.lower()
        self.subject_hint = subject_hint.lower()

    def _connect(self) -> Any:
        mailbox_cls = imaplib.IMAP4_SSL if self.config.use_ssl else imaplib.IMAP4
        mailbox = mailbox_cls(self.config.imap_host, self.config.imap_port)
        mailbox.login(self.config.login_user, self.config.password)
        return mailbox

    @staticmethod
    def _sent_at(message: Any) -> datetime | None:
        try:
            parsed = parsedate_to_datetime(message.get("Date"))
            if parsed and parsed.tzinfo is None:
                parsed = parsed.replace(tzinfo=timezone.utc)
            return parsed
        except Exception:
            return None

    def _read_once(self, not_before: datetime | None) -> OtpMessage | None:
        mailbox = self._connect()
        try:
            for folder in self.config.folders:
                status, _ = mailbox.select(folder, readonly=True)
                if status != "OK":
                    continue
                status, data = mailbox.search(None, "ALL")
                if status != "OK" or not data or not data[0]:
                    continue
                message_ids = list(reversed(data[0].split()))[:self.message_limit]
                for message_id in message_ids:
                    status, raw = mailbox.fetch(message_id, "(BODY.PEEK[])")
                    if status != "OK" or not raw or not isinstance(raw[0], tuple):
                        continue
                    message = message_from_bytes(raw[0][1])
                    sent = self._sent_at(message)
                    boundary = not_before
                    if boundary and boundary.tzinfo is None:
                        boundary = boundary.replace(tzinfo=timezone.utc)
                    if sent and boundary and sent < boundary:
                        continue
                    recipient_headers = " ".join(
                        _decoded_header(message.get(key))
                        for key in ("To", "Delivered-To", "X-Original-To")
                    ).lower()
                    if self.config.recipient.lower() not in recipient_headers:
                        continue
                    subject = _decoded_header(message.get("Subject"))
                    sender = _decoded_header(message.get("From"))
                    body = _message_text(message)
                    searchable = f"{subject}\n{sender}\n{body}".lower()
                    if self.sender_hint and self.sender_hint not in searchable:
                        continue
                    if self.subject_hint and self.subject_hint not in subject.lower() and "otp" not in searchable:
                        continue
                    code = extract_tlscontact_otp(subject, body)
                    if code:
                        return OtpMessage(
                            code=code,
                            subject=subject,
                            sender=sender,
                            folder=folder,
                            message_id=message_id.decode(errors="replace"),
                            sent_at=sent.isoformat() if sent else None,
                        )
        finally:
            try:
                mailbox.logout()
            except Exception:
                pass
        return None

    def wait_for_code(self, *, not_before: datetime | None = None) -> OtpMessage:
        deadline = time.monotonic() + self.timeout
        last_error: Exception | None = None
        while time.monotonic() < deadline:
            try:
                result = self._read_once(not_before)
                if result:
                    return result
            except Exception as exc:
                last_error = exc
            time.sleep(self.interval)
        detail = f"; last IMAP error: {last_error}" if last_error else ""
        raise TimeoutError(f"TLScontact OTP was not received within {self.timeout} seconds{detail}")


class ServerBridge:
    """Existing queue/edit/upload protocol, with form fields kept explicit."""

    def __init__(self, base_url: str = SERVER_BASE, timeout: float = 30, session: Any = None):
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self.session = session or requests.Session()

    @staticmethod
    def _json_or_text(response: Any) -> Any:
        response.raise_for_status()
        try:
            return response.json()
        except (ValueError, AttributeError):
            return getattr(response, "text", "")

    @staticmethod
    def _unwrap_record(payload: Any) -> dict[str, Any] | None:
        if isinstance(payload, list):
            return payload[0] if payload else None
        if not isinstance(payload, dict):
            return None
        if payload.get("id") is not None:
            return payload
        for key in ("rows", "records", "data"):
            value = payload.get(key)
            if isinstance(value, list):
                return value[0] if value else None
            if isinstance(value, dict):
                return ServerBridge._unwrap_record(value)
        return None

    def fetch_pending(self) -> dict[str, Any] | None:
        response = self.session.post(
            f"{self.base_url}/auto/auto/get",
            data={"bookStatue": "2", "country": "荷兰"},
            headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
            timeout=self.timeout,
        )
        return self._unwrap_record(self._json_or_text(response))

    def fetch_mail_account(self, account: str | None = None, country: str = "荷兰") -> dict[str, Any]:
        """Use the existing account pool protocol; account=None asks for the next available mailbox."""
        response = self.session.post(
            f"{self.base_url}/account/account/getOne",
            data={"county": country, "account": account},  # backend field is intentionally named county
            headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
            timeout=self.timeout,
        )
        record = self._unwrap_record(self._json_or_text(response))
        if not record:
            raise WorkflowError("mail account pool returned no account")
        return record

    def update(self, record_id: Any, **fields: Any) -> Any:
        data = {"id": record_id}
        data.update({key: value for key, value in fields.items() if value is not None})
        response = self.session.post(
            f"{self.base_url}/auto/auto/edit",
            data=data,
            headers={"Content-Type": "application/x-www-form-urlencoded; charset=UTF-8"},
            timeout=self.timeout,
        )
        return self._json_or_text(response)

    def upload_pdf(self, pdf_path: str | Path) -> str:
        path = Path(pdf_path)
        if not path.is_file():
            raise FileNotFoundError(path)
        with path.open("rb") as stream:
            response = self.session.post(
                f"{self.base_url}/common/upload",
                files={"file": (path.name, stream, "application/pdf")},
                timeout=self.timeout,
            )
        payload = self._json_or_text(response)
        if isinstance(payload, dict):
            for key in ("url", "download"):
                if isinstance(payload.get(key), str) and payload[key]:
                    return payload[key]
            nested = payload.get("data")
            if isinstance(nested, dict):
                for key in ("url", "download"):
                    if nested.get(key):
                        return nested[key]
        raise WorkflowError(f"upload response does not contain url/download: {payload!r}")


@dataclass
class ActionResult:
    http_status: int
    action: str
    payload: dict[str, Any]
    raw_response: str
    cookies: dict[str, str]


class TLScontactProtocol:
    """Pure-HTTP Next Server Action transport; never clicks or drives a page."""

    def __init__(self, base_url: str = TLS_BASE, timeout: float = 30, session: Any = None):
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self.session = session or requests.Session()
        self.action_ids: dict[tuple[str, str], str] = {}

    def discover_action(self, route_url: str, action_name: str) -> str:
        page = self.session.get(route_url, timeout=self.timeout)
        page.raise_for_status()
        script_urls = [urljoin(route_url, src) for src in SCRIPT_SRC_RE.findall(page.text)]
        for script_url in dict.fromkeys(script_urls):
            response = self.session.get(script_url, timeout=self.timeout)
            if not response.ok:
                continue
            source = response.text
            for match in re.finditer(re.escape(action_name), source):
                before = source[max(0, match.start() - 1400):match.start()]
                ids = ACTION_ID_RE.findall(before)
                if ids:
                    action_id = ids[-1]
                    self.action_ids[(route_url, action_name)] = action_id
                    return action_id
        raise WorkflowError(f"could not discover current action id for {action_name} on {route_url}")

    def call_action(
        self,
        route_url: str,
        action_name: str,
        fields: Iterable[tuple[str, str]],
        action_args: list[Any],
        router_state: str,
    ) -> ActionResult:
        if not router_state:
            raise ValueError("router_state is a required captured route parameter")
        action_id = self.discover_action(route_url, action_name)
        router_header = router_state if router_state.startswith("%5B") else quote(router_state, safe="")
        origin = f"{urlparse(route_url).scheme}://{urlparse(route_url).netloc}"
        form_fields = [(name, (None, str(value))) for name, value in fields]
        form_fields.append(("0", (None, json.dumps(action_args, separators=(",", ":"), ensure_ascii=False))))
        response = self.session.post(
            route_url,
            headers={
                "Accept": "text/x-component",
                "Next-Action": action_id,
                "Next-Router-State-Tree": router_header,
                "Origin": origin,
                "Referer": route_url,
            },
            files=form_fields,
            timeout=self.timeout,
            allow_redirects=False,
        )
        payload = first_status(parse_rsc(response.text)) or {}
        cookies = self.session.cookies.get_dict() if hasattr(self.session.cookies, "get_dict") else {}
        return ActionResult(response.status_code, action_name, payload, response.text, cookies)

    def send_registration_otp(
        self, issuer: str, email: str, router_state: str, captcha_token: str = "", legal_consent: bool = True
    ) -> ActionResult:
        route = f"{self.base_url}/registration?issuer={quote(issuer)}"
        if not legal_consent:
            raise ValueError("legal_consent must be true")
        return self.call_action(
            route, "sendRegistrationOtp",
            [("_1_email", email), ("_1_legalConsent", "on"), ("_1_captchaToken", captcha_token)],
            [issuer, idle_action_state(), "$K1"], router_state,
        )

    def verify_registration_otp(
        self, issuer: str, email: str, code: str, router_state: str, captcha_token: str = ""
    ) -> ActionResult:
        if len(code.strip()) != 6:
            raise ValueError("registration OTP must contain 6 characters")
        route = f"{self.base_url}/registration?issuer={quote(issuer)}"
        return self.call_action(
            route, "otpRegistration",
            [("_1_code", code.strip()), ("_1_captchaToken", captcha_token)],
            [issuer, None, email, idle_action_state(), "$K1"], router_state,
        )

    def send_login_otp(self, email: str, router_state: str, captcha_token: str = "", risk_token: str = "") -> ActionResult:
        route = f"{self.base_url}/login"
        fields = [("_1_email", email), ("_1_captchaToken", captcha_token)]
        if risk_token:
            fields.append(("_1_riskRequestToken", risk_token))
        return self.call_action(route, "sendLoginOtp", fields, [idle_action_state(), "$K1"], router_state)

    def verify_login_otp(
        self, email: str, code: str, router_state: str, captcha_token: str = "", risk_token: str = ""
    ) -> ActionResult:
        if len(code.strip()) != 6:
            raise ValueError("login OTP must contain 6 characters")
        route = f"{self.base_url}/login"
        fields = [("_1_code", code.strip()), ("_1_captchaToken", captcha_token)]
        if risk_token:
            fields.append(("_1_riskRequestToken", risk_token))
        return self.call_action(route, "otpLogin", fields, [email, idle_action_state(), "$K1"], router_state)

    @staticmethod
    def _applicant_fields(fields: dict[str, Any]) -> list[tuple[str, str]]:
        return [(key if key.startswith("_1_") else f"_1_{key}", str(value))
                for key, value in fields.items() if value is not None]

    def save_applicant_draft(
        self, issuer: str, application_id: str, applicant_id: str, fields: dict[str, Any], router_state: str,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/applicants-information/{quote(issuer)}/{quote(application_id)}/edit/{quote(applicant_id)}"
        return self.call_action(
            route, "submitDraftApplicationAndGetFormStructure", self._applicant_fields(fields),
            [application_id, applicant_id, "$K1"], router_state,
        )

    def submit_applicant(
        self, issuer: str, application_id: str, applicant_id: str, fields: dict[str, Any], router_state: str,
        previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/applicants-information/{quote(issuer)}/{quote(application_id)}/edit/{quote(applicant_id)}"
        return self.call_action(
            route, "submitApplicant", self._applicant_fields(fields),
            [application_id, issuer, applicant_id, previous_state or {"status": "IDLE"}, "$K1"], router_state,
        )

    def add_applicant(
        self, issuer: str, application_id: str, current_applicant_id: str,
        current_fields: dict[str, Any], router_state: str,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/applicants-information/{quote(issuer)}/{quote(application_id)}/edit/{quote(current_applicant_id)}"
        return self.call_action(
            route, "addNewApplicant", self._applicant_fields(current_fields),
            [application_id, False, "$undefined", "$K1"], router_state,
        )

    def submit_partner_services(
        self, issuer: str, application_id: str, quotation_id: str, router_state: str,
        previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/partner-services/{quote(issuer)}/{quote(application_id)}"
        return self.call_action(
            route, "submitPartnerServices", [("_1_travelInsuranceQuotationId", quotation_id)],
            [application_id, issuer, previous_state or idle_action_state(), "$K1"], router_state,
        )

    def book_appointment(
        self, issuer: str, application_id: str, appointment_slot: str, router_state: str,
        captcha_token: str = "", previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}_\d{2}:\d{2}_.*", appointment_slot):
            raise ValueError("appointment_slot must use YYYY-MM-DD_HH:mm_labels")
        route = f"{self.base_url}/workflow/appointment-booking/{quote(issuer)}/{quote(application_id)}"
        return self.call_action(
            route, "bookAppointment",
            [("_1_appointment-slot", appointment_slot), ("_1_captchaToken", captcha_token)],
            [application_id, issuer, "APPOINTMENT", previous_state or idle_action_state(), "$K1"],
            router_state,
        )

    def proceed_pay_later(
        self, issuer: str, application_id: str, router_state: str,
        previous_state: dict[str, Any] | None = None,
    ) -> ActionResult:
        route = f"{self.base_url}/workflow/order-summary/{quote(issuer)}/{quote(application_id)}"
        return self.call_action(
            route, "proceedWithPayment", [("_1_paymentGatewayId", "2")],
            [application_id, "en-us", previous_state or idle_action_state(), "$K1"], router_state,
        )


class WorkflowCoordinator:
    def __init__(self, server: ServerBridge):
        self.server = server

    @staticmethod
    def next_step(record: dict[str, Any], protocol_state: dict[str, Any] | None = None) -> str:
        if not str(record.get("bookEmail") or "").strip():
            return "REGISTER_ACCOUNT_AND_WRITE_BACK_EMAIL"
        if protocol_state is None:
            return "READ_CURRENT_APPLICATION_PROTOCOL_STATE"
        expected = int(protocol_state.get("expectedApplicants", applicant_count(record)))
        completed = int(protocol_state.get("completedApplicants", 0))
        submitted = int(protocol_state.get("submittedApplicants", 0))
        booked = bool(protocol_state.get("appointmentBooked", False))
        if booked:
            return "RENAME_UPLOAD_APPOINTMENT_PDF_AND_SET_STATUS_3"
        if expected <= 0:
            return "CHECK_APPLICANT_COUNT_INPUT"
        if submitted >= expected:
            return "BOOK_APPOINTMENT_BY_PROTOCOL"
        if completed >= expected:
            return "SUBMIT_ALL_APPLICANTS_THEN_BOOK"
        return "FILL_ONLY_MISSING_APPLICANT_FORMS"

    def write_registration_email(self, record: dict[str, Any], email: str) -> Any:
        if not email.strip():
            raise ValueError("email is required")
        return self.server.update(record["id"], bookEmail=email.strip())

    def register_and_write_back(
        self, record: dict[str, Any], protocol: TLScontactProtocol, *, issuer: str, email: str,
        send_router_state: str, verify_router_state: str, otp_code: str | None = None,
        otp_reader: OtpReader | None = None, captcha_token: str = "",
    ) -> dict[str, Any]:
        """Send OTP, optionally read it by IMAP, verify, then write bookEmail after authentication."""
        not_before = datetime.now(timezone.utc) - timedelta(minutes=2)
        send_result = protocol.send_registration_otp(
            issuer, email, send_router_state, captcha_token=captcha_token, legal_consent=True
        )
        if send_result.http_status != 200 or send_result.payload.get("status") != "OK":
            raise WorkflowError(f"registration OTP send was not accepted: {send_result.payload}")
        otp_message: OtpMessage | None = None
        if not otp_code:
            if otp_reader is None:
                raise WorkflowError("otp_code or otp_reader is required after sending registration OTP")
            otp_message = otp_reader.wait_for_code(not_before=not_before)
            otp_code = otp_message.code
        verify_result = protocol.verify_registration_otp(
            issuer, email, otp_code, verify_router_state, captcha_token=captcha_token
        )
        if verify_result.http_status != 200 or "_auth_session" not in verify_result.cookies:
            raise WorkflowError(f"registration was not authenticated: {verify_result.payload}")
        update_result = self.write_registration_email(record, email)
        return {
            "send": send_result,
            "mail": otp_message,
            "verify": verify_result,
            "server_update": update_result,
        }

    def register_with_server_mailbox(
        self, record: dict[str, Any], protocol: TLScontactProtocol, *, issuer: str,
        send_router_state: str, verify_router_state: str, country: str = "荷兰",
        imap_host: str | None = None, login_user: str | None = None,
        otp_timeout: int = 180, otp_interval: float = 3, captcha_token: str = "",
    ) -> dict[str, Any]:
        """Full missing-email branch using /account/account/getOne plus IMAP OTP retrieval."""
        requested_email = str(record.get("bookEmail") or "").strip() or None
        account = self.server.fetch_mail_account(requested_email, country=country)
        email = str(account.get("account") or account.get("email") or requested_email or "").strip()
        config = MailboxConfig.from_account_record(
            account, recipient=email, imap_host=imap_host, login_user=login_user
        )
        result = self.register_and_write_back(
            record,
            protocol,
            issuer=issuer,
            email=email,
            send_router_state=send_router_state,
            verify_router_state=verify_router_state,
            otp_reader=ImapOtpReader(config, timeout=otp_timeout, interval=otp_interval),
            captcha_token=captcha_token,
        )
        result["mail_account"] = {"account": email, "imap_host": config.imap_host}
        return result

    def login_with_mail_otp(
        self, protocol: TLScontactProtocol, *, email: str,
        send_router_state: str, verify_router_state: str,
        otp_code: str | None = None, otp_reader: OtpReader | None = None,
        captcha_token: str = "", risk_token: str = "",
    ) -> dict[str, Any]:
        """Login protocol using the same mailbox reader; password is never sent to TLScontact."""
        not_before = datetime.now(timezone.utc) - timedelta(minutes=2)
        send_result = protocol.send_login_otp(
            email, send_router_state, captcha_token=captcha_token, risk_token=risk_token
        )
        if send_result.http_status != 200 or send_result.payload.get("status") != "OK":
            raise WorkflowError(f"login OTP send was not accepted: {send_result.payload}")
        otp_message: OtpMessage | None = None
        if not otp_code:
            if otp_reader is None:
                raise WorkflowError("otp_code or otp_reader is required after sending login OTP")
            otp_message = otp_reader.wait_for_code(not_before=not_before)
            otp_code = otp_message.code
        verify_result = protocol.verify_login_otp(
            email, otp_code, verify_router_state,
            captcha_token=captcha_token, risk_token=risk_token,
        )
        if verify_result.http_status != 200 or "_auth_session" not in verify_result.cookies:
            raise WorkflowError(f"login was not authenticated: {verify_result.payload}")
        return {"send": send_result, "mail": otp_message, "verify": verify_result}

    def finalize_booking(
        self, record: dict[str, Any], pdf_path: str | Path, appointment_date: str | date | datetime,
        *, booking_confirmed: bool,
    ) -> tuple[Path, str]:
        if not booking_confirmed:
            raise WorkflowError("status 3 requires an observed successful booking response")
        day, office_time = normalize_appointment_date(appointment_date)
        source = Path(pdf_path)
        if not source.is_file():
            raise FileNotFoundError(source)
        target = source.with_name(f"{'_'.join(applicant_names(record))}_{day}{source.suffix or '.pdf'}")
        if source.resolve() != target.resolve():
            if target.exists():
                raise FileExistsError(target)
            source.rename(target)
        download_url = self.server.upload_pdf(target)
        self.server.update(
            record["id"],
            bookEmail=record.get("bookEmail"),
            bookStatue="3",
            bookStatueOpear="3",
            officeTime=office_time,
            download=download_url,
            visaTextStatus="预约成功",
        )
        return target, download_url


class _MockResponse:
    def __init__(self, payload: Any = None, text: str = "", status_code: int = 200):
        self._payload, self.text, self.status_code = payload, text, status_code
        self.ok = 200 <= status_code < 400

    def json(self) -> Any:
        if self._payload is None:
            raise ValueError("no JSON")
        return self._payload

    def raise_for_status(self) -> None:
        if self.status_code >= 400:
            raise requests.HTTPError(str(self.status_code))


class _MockCookies(dict):
    def get_dict(self) -> dict[str, str]:
        return dict(self)


class _MockSession:
    def __init__(self):
        self.cookies = _MockCookies()
        self.posts: list[dict[str, Any]] = []

    def get(self, url: str, **kwargs: Any) -> _MockResponse:
        if url.endswith("/chunk.js"):
            actions = (
                "bookAppointment", "sendRegistrationOtp", "otpRegistration",
                "sendLoginOtp", "otpLogin",
            )
            return _MockResponse(text="".join(
                f'createServerReference("{"a" * 40}",x,"{name}");' for name in actions
            ))
        return _MockResponse(text='<script src="/chunk.js"></script>')

    def post(self, url: str, **kwargs: Any) -> _MockResponse:
        self.posts.append({"url": url, **kwargs})
        files = kwargs.get("files")
        if isinstance(files, dict) and "file" in files:
            return _MockResponse({"url": "https://files.invalid/confirmation.pdf"})
        data = kwargs.get("data", {})
        if url.endswith("/account/account/getOne"):
            return _MockResponse({"rows": [{
                "account": data.get("account") or "fixture@easy-good.com",
                "password": "fixture-mail-password",
                "imapHost": "mail.easy-good.com",
            }]})
        if data.get("bookStatue") == "2":
            return _MockResponse({"id": 7, "bookEmail": "", "password1": "P1"})
        if isinstance(files, list):
            form = {name: part[1] for name, part in files if isinstance(part, tuple) and len(part) >= 2}
            if "_1_code" in form:
                self.cookies["_auth_session"] = "fixture-session"
            return _MockResponse(text='0:{"status":"OK","body":{"result":"accepted"}}')
        return _MockResponse({"ok": True})


class _FixtureOtpReader:
    def __init__(self, code: str = "654321"):
        self.code = code
        self.calls = 0

    def wait_for_code(self, *, not_before: datetime | None = None) -> OtpMessage:
        assert not_before is not None
        self.calls += 1
        return OtpMessage(
            code=self.code,
            subject="TLScontact - One Time Password",
            sender="noreply@tlscontact.com",
            folder="INBOX",
            message_id=str(self.calls),
            sent_at="2027-01-01T00:00:00+00:00",
        )


def self_test() -> dict[str, Any]:
    mock = _MockSession()
    server = ServerBridge(session=mock)
    record = server.fetch_pending()
    assert record and record["id"] == 7
    assert mock.posts[0]["data"] == {"bookStatue": "2", "country": "\u8377\u5170"}
    coordinator = WorkflowCoordinator(server)
    assert coordinator.next_step(record) == "REGISTER_ACCOUNT_AND_WRITE_BACK_EMAIL"
    mapped = record_to_applicant_form(
        {**record, "applicationSurname1": "Lin", "applicationName1": "An", "sex1": "\u5973\u6027",
         "birthday1": "1990-01-02", "phone1": "+8613800000000", "fra1": "REF-1"},
        1, origin_departure_date="2027-03-12", schengen_arrival_date="2027-03-12",
        schengen_departure_date="2027-04-17",
    )
    assert mapped["f_pers_sex"] == "F" and mapped["f_pass_num"] == "P1"
    assert extract_tlscontact_otp(
        "TLScontact - One Time Password",
        "<html><body>Your one time password is <strong>654321</strong>.</body></html>",
    ) == "654321"
    mail_account = server.fetch_mail_account()
    mailbox = MailboxConfig.from_account_record(mail_account)
    assert mailbox.imap_host == "mail.easy-good.com" and mailbox.recipient == "fixture@easy-good.com"
    protocol = TLScontactProtocol(session=mock)
    otp_reader = _FixtureOtpReader()
    registration = coordinator.register_and_write_back(
        record, protocol, issuer="cnSZX2nl", email="fixture@example.invalid",
        send_router_state='["",{"children":["registration",{},null,null,0]},null,null,16]',
        verify_router_state='["",{"children":["registration",{},null,null,0]},null,null,16]',
        otp_reader=otp_reader,
    )
    assert registration["verify"].cookies["_auth_session"] == "fixture-session"
    assert registration["mail"].subject == "TLScontact - One Time Password"
    mock.cookies.clear()
    login = coordinator.login_with_mail_otp(
        protocol,
        email="fixture@example.invalid",
        send_router_state='["",{"children":["login",{},null,null,0]},null,null,16]',
        verify_router_state='["",{"children":["login",{},null,null,0]},null,null,16]',
        otp_reader=otp_reader,
    )
    assert login["verify"].cookies["_auth_session"] == "fixture-session"
    assert otp_reader.calls == 2

    result = protocol.call_action(
        "https://app.visas-nl.tlscontact.com/login", "bookAppointment",
        [("_1_appointment-slot", "2027-01-11_11:00_")],
        ["APP", "cnSZX2nl", "APPOINTMENT", idle_action_state(), "$K1"],
        '["",{"children":["login",{},null,null,0]},null,null,16]',
    )
    assert result.http_status == 200 and result.payload["status"] == "OK"
    assert mock.posts[-1]["headers"]["Next-Action"] == "a" * 40

    with tempfile.TemporaryDirectory() as folder:
        pdf = Path(folder) / "saved.pdf"
        pdf.write_bytes(b"%PDF-1.4 fixture")
        record.update({"bookEmail": "fixture@example.invalid", "applicationSurname1": "Lin", "applicationName1": "An", "password1": "P1"})
        path, url = coordinator.finalize_booking(
            record, pdf, "2027-01-11", booking_confirmed=True
        )
        assert path.name == "Lin_An_2027-01-11.pdf"
        assert url.endswith("confirmation.pdf")
        status_update = mock.posts[-1]["data"]
        assert status_update["bookStatue"] == "3" and status_update["bookStatueOpear"] == "3"
        assert status_update["officeTime"] == "2027-01-11" and status_update["download"] == url
    return {
        "ok": True,
        "mock_server_fetch": "POST /auto/auto/get bookStatue=2 country=荷兰",
        "protocol_action_discovery": "passed with fixture action id",
        "mailbox_account_protocol": "POST /account/account/getOne county=荷兰 account=<optional>",
        "otp_mail_protocol": "IMAP TLScontact - One Time Password -> six-digit code",
        "registration_and_login_otp": "send -> IMAP poll -> verify -> _auth_session",
        "state_branch": "missing bookEmail -> REGISTER_ACCOUNT_AND_WRITE_BACK_EMAIL",
        "pdf_name_and_upload": "Lin_An_2027-01-11.pdf -> fixture upload URL",
        "live_tlscontact_calls": 0,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("self-test", "fetch", "otp"))
    parser.add_argument("--email", help="OTP recipient; for otp command this is required")
    parser.add_argument("--mail-password", help="Mailbox password; omitted means read it from account pool")
    parser.add_argument("--imap-host", help="Override IMAP host, e.g. mail.easy-good.com")
    parser.add_argument("--imap-port", type=int, default=993, help="IMAP port (default: 993)")
    parser.add_argument("--login-user", help="Catch-all/admin IMAP login; default is recipient")
    parser.add_argument("--timeout", type=int, default=180, help="Maximum OTP wait seconds")
    parser.add_argument("--interval", type=float, default=3, help="IMAP poll interval seconds")
    parser.add_argument("--no-ssl", action="store_true", help="Use plain IMAP instead of IMAP4_SSL")
    args = parser.parse_args()
    if args.command == "self-test":
        print(json.dumps(self_test(), ensure_ascii=False, indent=2))
        return
    server = ServerBridge()
    if args.command == "fetch":
        print(json.dumps(server.fetch_pending(), ensure_ascii=False, indent=2))
        return
    if not args.email:
        parser.error("otp requires --email")
    if args.mail_password:
        account = {"account": args.email, "password": args.mail_password}
    else:
        account = server.fetch_mail_account(args.email)
    account["imapPort"] = args.imap_port
    account["imapSsl"] = not args.no_ssl
    config = MailboxConfig.from_account_record(
        account, recipient=args.email, imap_host=args.imap_host, login_user=args.login_user
    )
    message = ImapOtpReader(config, timeout=args.timeout, interval=args.interval).wait_for_code()
    print(json.dumps({
        "code": message.code,
        "subject": message.subject,
        "sender": message.sender,
        "folder": message.folder,
        "sent_at": message.sent_at,
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
