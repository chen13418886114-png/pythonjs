from __future__ import annotations

import base64
import json
import re
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import parse_qs, quote, unquote, urljoin, urlparse

import requests
from bs4 import BeautifulSoup

from bls_spain_login import BASE_URL, BLSLoginClient
from captcha_ocr import solve_numeric_captcha


class PendingAppointmentError(RuntimeError):
    pass


class NoAppointmentSlotsError(RuntimeError):
    pass


LEGACY_APPOINTMENT_CENTERS = frozenset({
    'SHENZHEN',
    'GUANGZHOU',
    'FUZHOU',
    'SHANGHAI',
    'NANJING',
    'HANGZHOU',
})
BEIJING_APPOINTMENT_CENTERS = frozenset({'BEIJING'})


@dataclass
class SlotSelectionState:
    url: str
    html: str
    data: str
    token: str
    response_data: str
    appointment_for: str
    date_field: str
    slot_field: str
    dates: list[dict[str, Any]]
    center: str = ''
    flow: str = 'legacy'


@dataclass
class ApplicantSelectionState:
    url: str
    html: str
    data: str
    token: str
    response_data: str
    applicants: list[dict[str, str]]
    photo_id: str


@dataclass
class PaymentQR:
    qr_bytes: bytes
    image_type: str
    amount: str
    order_no: str
    id_data: str
    qr_url: str
    status_url: str
    response_url: str
    appointment_id: str = ''

    def save(self, path: str | Path) -> Path:
        output = Path(path)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_bytes(self.qr_bytes)
        return output


class BLSAppointmentClient:
    def __init__(self, login_client: BLSLoginClient) -> None:
        self.login_client = login_client
        self.session = login_client.session
        self.timeout = login_client.timeout
        self.proxies = login_client.proxies or None
        self._slot_response: requests.Response | None = None

    @staticmethod
    def appointment_flow(center: str) -> str:
        normalized = str(center or '').strip().upper()
        if normalized in BEIJING_APPOINTMENT_CENTERS:
            return 'beijing'
        if normalized in LEGACY_APPOINTMENT_CENTERS:
            return 'legacy'
        # Preserve the established route for centers whose specialized flow
        # has not been captured yet.
        return 'legacy'

    def _get(self, url: str) -> requests.Response:
        response = self.session.get(
            urljoin(BASE_URL, url), timeout=self.timeout, proxies=self.proxies
        )
        response.raise_for_status()
        return response

    def _post(self, url: str, **kwargs: Any) -> requests.Response:
        response = self.session.post(
            urljoin(BASE_URL, url), timeout=self.timeout,
            proxies=self.proxies, **kwargs
        )
        response.raise_for_status()
        return response

    @staticmethod
    def _dataset(script: str, variable: str) -> list[dict[str, Any]]:
        pattern = rf'\bvar\s+{re.escape(variable)}\s*=\s*(\[.*?\])\s*;'
        match = re.search(pattern, script, re.S)
        if not match:
            raise RuntimeError(f'page did not expose {variable}')
        return list(json.loads(match.group(1)))

    @staticmethod
    def _item(items: list[dict[str, Any]], value: str) -> dict[str, Any]:
        wanted = value.strip().casefold()
        for item in items:
            choices = (item.get('Id'), item.get('Name'), item.get('Code'))
            if any(str(choice or '').strip().casefold() == wanted for choice in choices):
                return item
        raise ValueError(f'option {value!r} was not present on the current page')

    @staticmethod
    def _script_text(html: str) -> str:
        soup = BeautifulSoup(html, 'html.parser')
        return '\n'.join(
            tag.get_text('\n')
            for tag in soup.find_all('script')
            if not tag.get('src')
        )

    @staticmethod
    def _json_assignment(script: str, variable: str) -> dict[str, Any]:
        pattern = rf'\bvar\s+{re.escape(variable)}\s*=\s*(\{{.*?\}})\s*;'
        match = re.search(pattern, script, re.S)
        if not match:
            raise RuntimeError(f'page did not expose {variable}')
        return json.loads(match.group(1))

    @staticmethod
    def _visible_field(html: str, field_ids: list[str]) -> str:
        soup = BeautifulSoup(html, 'html.parser')
        css = '\n'.join(re.findall(r'<style[^>]*>([\s\S]*?)</style>', html, re.I))
        hidden_classes = set()
        for name, body in re.findall(r'\.([\w-]+)\s*\{([^{}]*)\}', css):
            if re.search(r'display\s*:\s*none|visibility\s*:\s*hidden', body, re.I):
                hidden_classes.add(name)
        visible = []
        for field_id in field_ids:
            tag = soup.find(id=field_id)
            if not tag:
                continue
            hidden = False
            node = tag
            while node and getattr(node, 'name', None) != 'form':
                style = node.get('style', '')
                classes = set(node.get('class', []))
                if re.search(r'display\s*:\s*none|visibility\s*:\s*hidden', style, re.I):
                    hidden = True
                if classes & hidden_classes:
                    hidden = True
                node = node.parent
            if not hidden:
                visible.append(field_id)
        if len(visible) != 1:
            raise RuntimeError(f'expected one visible field, got {visible}')
        return visible[0]

    def start_appointment(
        self, *, location: str = 'SHENZHEN',
        visa_sub_type: str = 'Business/Professional Training',
        category: str = 'PRIME_TIME', appointment_for: str = 'Individual',
        captcha_attempts: int = 5,
        log_prefix: str = '',
    ) -> str:
        page = self._get('/CHN/appointment/newappointment')
        self.login_client._capture_response(page, 'new_appointment_page')
        if '/appointment/pendingappointment' in page.url.lower():
            pending = BLSLoginClient._hidden(page.text)
            page = self._post('/CHN/Appointment/PendingAppointment', data=pending,
                              allow_redirects=True)
            if '/appointment/visatype' not in page.url.lower():
                page = self._get('/CHN/appointment/newappointment')
        html = page.text
        script = self._script_text(html)
        soup = BeautifulSoup(html, 'html.parser')
        labels: dict[str, list[str]] = {}
        for label in soup.find_all('label'):
            field_id = label.get('for')
            if field_id:
                labels.setdefault(label.get_text(' ', strip=True), []).append(field_id)
        visa_fields = next(
            (ids for text, ids in labels.items() if text.startswith('Visa Type')),
            None,
        )
        subtype_fields = next(
            (
                ids for text, ids in labels.items()
                if text.startswith('Visa Sub Type')
            ),
            None,
        )
        if not visa_fields or not subtype_fields:
            title = soup.title.get_text(' ', strip=True) if soup.title else ''
            raise RuntimeError(
                'new appointment page did not expose visa selection fields; '
                f'returned url={page.url!r}, title={title!r}'
            )
        visa_field = self._visible_field(html, visa_fields)
        subtype_field = self._visible_field(html, subtype_fields)
        function = re.search(
            rf'function\s+{re.escape(subtype_field)}_change(.*?)(?=\n\s*function\s)',
            script, re.S,
        )
        if not function:
            raise RuntimeError('could not map the active visa subtype field')
        location_match = re.search(
            r'#([A-Za-z]\w*)[^\n]*setDataSource\(locationFilterData\)',
            function.group(1), re.S,
        )
        if not location_match:
            raise RuntimeError('could not map the active location field')
        location_field = location_match.group(1)
        location_function = re.search(
            rf'function\s+{re.escape(location_field)}_change(.*?)(?=\n\s*function\s)',
            script, re.S,
        )
        category_match = re.search(
            r'#([A-Za-z]\w*)[^\n]*setDataSource\(categoryFilterData\)',
            location_function.group(1) if location_function else '', re.S,
        )
        if not category_match:
            raise RuntimeError('could not map the active category field')
        category_field = category_match.group(1)

        location_item = self._item(self._dataset(script, 'locationData'), location)
        subtype_item = self._item(self._dataset(script, 'visasubIdData'), visa_sub_type)
        visa_item = self._item(self._dataset(script, 'visaIdData'),
                               str(subtype_item['Value']))
        categories = [item for item in self._dataset(script, 'categoryData')
                      if str(item.get('LegalEntityId')) == str(location_item['Id'])]
        category_item = self._item(categories, category)
        submitted = re.search(r'var\s+submittedData\s*=\s*\{(.*?)\}\s*;',
                              script, re.S)
        if not submitted:
            raise RuntimeError('visa page did not expose submittedData')
        dynamic = {name: '' for name in re.findall(
            r'([A-Za-z][\w]*)\s*:', submitted.group(1)
        )}
        dynamic.update({visa_field: str(visa_item['Id']),
                        subtype_field: str(subtype_item['Id']),
                        location_field: str(location_item['Id']),
                        category_field: str(category_item['Id'])})
        hidden = BLSLoginClient._hidden(html)
        payload = dict(dynamic)
        payload.update(hidden)
        payload['DataSource'] = str(subtype_item.get('Code') or 'WEB_BLS')
        payload['AppointmentFor'] = appointment_for
        payload['ResponseData'] = json.dumps(dynamic, separators=(',', ':'))
        radio_ids = [tag.get('id') for tag in soup.select(
            f'input[type=radio][value={appointment_for}]'
        )]
        active_radio = self._visible_field(html, radio_ids)
        radio = soup.find(id=active_radio)
        payload[str(radio.get('name'))] = appointment_for
        response = self._post('/CHN/Appointment/VisaType', data=payload,
                              allow_redirects=True)
        self.login_client._capture_response(response, 'visa_type_submit_response')
        response_url = response.url.lower()
        if '/appointment/slotselection' in response_url:
            print(
                f'{log_prefix}Visa selection opened slot selection directly; '
                'appointment captcha was not required'
            )
            self._slot_response = response
            return response.url
        if '/appointment/appointmentcaptcha' not in response_url:
            raise RuntimeError(f'visa selection returned {response.url}')
        result = response
        attempts_made = 0
        for attempt in range(1, captcha_attempts + 1):
            attempts_made = attempt
            print(
                f'{log_prefix}Appointment captcha attempt '
                f'{attempt}/{captcha_attempts}'
            )
            captcha = BLSLoginClient._parse_captcha(result.url, result.text)
            try:
                positions = solve_numeric_captcha(
                    captcha.targets[0], captcha.image_data_urls
                )
            except (RuntimeError, ValueError) as exc:
                if attempt >= captcha_attempts:
                    raise RuntimeError(
                        f'appointment captcha OCR failed after '
                        f'{captcha_attempts} attempts: {exc}'
                    ) from exc
                print(
                    f'{log_prefix}Appointment captcha OCR failed '
                    f'({attempt}/{captcha_attempts}): {exc}; retrying...'
                )
                continue
            selected = [captcha.image_ids[index - 1] for index in positions]
            captcha_payload = BLSLoginClient._hidden(result.text)
            captcha_payload['SelectedImages'] = ','.join(selected)
            result = self._post('/CHN/appointment/appointmentcaptcha',
                                data=captcha_payload, allow_redirects=True)
            self.login_client._capture_response(
                result, f'appointment_captcha_attempt_{attempt}_response'
            )
            if '/appointment/slotselection' in result.url.lower():
                print(
                    f'{log_prefix}Appointment captcha accepted '
                    f'on attempt {attempt}/{captcha_attempts}; '
                    'continuing to slot selection'
                )
                self._slot_response = result
                return result.url
            redirect_urls = [item.url.lower() for item in result.history]
            reached_slot_selection = any(
                '/appointment/slotselection' in url
                for url in redirect_urls
            )
            if reached_slot_selection:
                if 'appointment slots are not available' in result.text.casefold():
                    raise NoAppointmentSlotsError(
                        'appointment captcha accepted, but appointment slots '
                        f'are not available for location={location}, '
                        f'visa={visa_sub_type}, category={category}'
                    )
                raise RuntimeError(
                    'appointment captcha accepted and reached slot selection, '
                    f'but the server redirected to {result.url}'
                )
            # A rejected captcha is returned as /Appointment/NewAppointment?msg=...
            # even though the response body is a newly generated captcha page.
            # Use the form in the HTML as the source of truth so the remaining
            # attempts process the fresh images instead of stopping after one try.
            if 'id="captchaForm"' not in result.text:
                break
            print(
                f'{log_prefix}Appointment captcha rejected '
                f'({attempt}/{captcha_attempts}); '
                'requesting another captcha...'
            )
        raise RuntimeError(
            f'appointment captcha failed after {attempts_made} attempts; '
            f'last response: {result.url}'
        )

    def load_dates(
        self, slot_selection_url: str, *, center: str = '', flow: str = 'legacy'
    ) -> SlotSelectionState:
        response = self._slot_response or self._get(slot_selection_url)
        self._slot_response = None
        self.login_client._capture_response(response, 'slot_selection_before_submit')
        html = response.text
        hidden = BLSLoginClient._hidden(html)
        script = self._script_text(html)
        available = self._json_assignment(script, 'availDates')
        mapping = re.search(r'OnAppointmentdateChange\(([^)]+)\)', script)
        if not mapping:
            raise RuntimeError('slot page did not expose rotating field mapping')
        mapped_fields = re.findall(r'[A-Za-z][\w,]*', mapping.group(1))
        slot_fields = mapped_fields[0].split(',')
        date_field = mapped_fields[1]
        slot_field = self._visible_field(html, slot_fields)
        return SlotSelectionState(
            url=response.url, html=html, data=hidden['Data'],
            token=hidden['__RequestVerificationToken'],
            response_data=hidden.get('ResponseData', '{}'),
            appointment_for=hidden.get('AppointmentFor', 'Individual'),
            date_field=date_field, slot_field=slot_field,
            dates=list(available.get('ad') or []),
            center=str(center or '').strip().upper(),
            flow=flow,
        )

    def query_dates(
        self, slot_selection_url: str, *, center: str
    ) -> tuple[SlotSelectionState, list[dict[str, Any]]]:
        flow = self.appointment_flow(center)
        if flow == 'beijing':
            return self.query_beijing_dates(slot_selection_url)
        state = self.load_dates(
            slot_selection_url,
            center=center,
            flow=flow,
        )
        return state, self.available_dates(state)

    def query_beijing_dates(
        self, slot_selection_url: str
    ) -> tuple[SlotSelectionState, list[dict[str, Any]]]:
        state = self.load_dates(
            slot_selection_url,
            center='BEIJING',
            flow='beijing',
        )
        return state, self.available_dates(state)

    @staticmethod
    def available_dates(state: SlotSelectionState) -> list[dict[str, Any]]:
        return [item for item in state.dates if item.get('SingleSlotAvailable')]

    def get_slots(
        self, state: SlotSelectionState, appointment_date: str
    ) -> list[dict[str, Any]]:
        response = self._post(
            '/CHN/appointment/GetAvailableSlotsByDate',
            params={'data': state.data, 'appointmentDate': appointment_date},
            headers={
                'RequestVerificationToken': state.token,
                'X-Requested-With': 'XMLHttpRequest',
                'Referer': state.url,
            },
        )
        result = response.json()
        if not result.get('success'):
            raise RuntimeError(result.get('err') or result.get('ru') or 'slot query failed')
        return list(result.get('data') or [])

    def query_slots(
        self, state: SlotSelectionState, appointment_date: str, *, center: str
    ) -> list[dict[str, Any]]:
        expected_flow = self.appointment_flow(center)
        if state.flow != expected_flow:
            raise RuntimeError(
                f'slot state flow mismatch: state={state.flow}, '
                f'center={str(center).strip().upper()}, expected={expected_flow}'
            )
        if expected_flow == 'beijing':
            return self.query_beijing_slots(state, appointment_date)
        return self.get_slots(state, appointment_date)

    def query_beijing_slots(
        self, state: SlotSelectionState, appointment_date: str
    ) -> list[dict[str, Any]]:
        if state.center != 'BEIJING' or state.flow != 'beijing':
            raise RuntimeError(
                'Beijing slot query requires a Beijing slot-selection state'
            )
        return self.get_slots(state, appointment_date)

    def select_slot(
        self, state: SlotSelectionState, appointment_date: str, slot_id: str
    ) -> ApplicantSelectionState:
        script = self._script_text(state.html)
        submitted = re.search(r'submittedData\s*=\s*\{(.*?)\}\s*;',
                              script, re.S)
        if not submitted:
            raise RuntimeError('slot page did not expose submittedData')
        form_fields = re.findall(r'([A-Za-z][\w]*)\s*:', submitted.group(1))
        soup = BeautifulSoup(state.html, 'html.parser')
        dynamic = {
            name: str(
                (
                    soup.find(id=name)
                    or soup.find(attrs={'name': name})
                    or {}
                ).get('value', '')
            )
            for name in dict.fromkeys(form_fields)
        }
        dynamic[state.date_field] = appointment_date
        dynamic[state.slot_field] = str(slot_id)
        payload = dict(dynamic)
        payload.update({'Data': state.data,
                        'ResponseData': json.dumps(dynamic, separators=(',', ':')),
                        'AppointmentFor': state.appointment_for,
                        'SearchDate': 'false',
                        'ServerIntendedDateOfArrival': '',
                        'ServerIntendedDateOfDeparture': '',
                        '__RequestVerificationToken': state.token})
        response = self._post(
            '/CHN/Appointment/SlotSelection', data=payload, allow_redirects=True,
            headers={'Referer': state.url, 'Origin': BASE_URL},
        )
        self.login_client._capture_response(response, 'slot_selection_submit_response')
        return self._parse_applicant_page(response)

    def select_beijing_slot(
        self,
        state: SlotSelectionState,
        appointment_date: str,
        slot_id: str,
        *,
        arrival_date: str,
        departure_date: str,
    ) -> requests.Response:
        if state.flow != 'beijing':
            raise RuntimeError('Beijing slot submission requires Beijing state')
        soup = BeautifulSoup(state.html, 'html.parser')
        applicant = soup.find('input', id=re.compile(r'^rdo-'))
        if applicant is None:
            raise RuntimeError('Beijing slot page did not contain an applicant')
        applicant_id = str(applicant.get('id') or '').removeprefix('rdo-')
        if not applicant_id:
            raise RuntimeError('Beijing applicant ID was empty')

        script = self._script_text(state.html)
        submitted = re.search(
            r'submittedData\s*=\s*\{(.*?)\}\s*;', script, re.S
        )
        if not submitted:
            raise RuntimeError('slot page did not expose submittedData')
        form_fields = re.findall(r'([A-Za-z][\w]*)\s*:', submitted.group(1))
        dynamic = {
            name: str(
                (
                    soup.find(id=name)
                    or soup.find(attrs={'name': name})
                    or {}
                ).get('value', '')
            )
            for name in dict.fromkeys(form_fields)
        }
        dynamic[state.date_field] = appointment_date
        dynamic[state.slot_field] = str(slot_id)
        payload = dict(dynamic)
        payload.update({
            'Data': state.data,
            'ResponseData': json.dumps(dynamic, separators=(',', ':')),
            'AppointmentFor': state.appointment_for,
            'SearchDate': 'false',
            'IntendedDateOfArrival': arrival_date,
            'IntendedDateOfDeparture': departure_date,
            'ServerIntendedDateOfArrival': arrival_date,
            'ServerIntendedDateOfDeparture': departure_date,
            'SelectedApplicants': applicant_id,
            '__RequestVerificationToken': state.token,
        })
        response = self._post(
            '/CHN/Appointment/SlotSelection',
            data=payload,
            allow_redirects=True,
            headers={'Referer': state.url, 'Origin': BASE_URL},
        )
        self.login_client._capture_response(
            response, 'beijing_slot_selection_submit_response'
        )
        response_url = response.url.lower()
        if (
            '/appointment/payment' not in response_url
            and '/payment/paymentresponse' not in response_url
        ):
            summary = BeautifulSoup(
                response.text, 'html.parser'
            ).select_one('.validation-summary-errors')
            detail = summary.get_text(' ', strip=True) if summary else ''
            if detail:
                raise RuntimeError(f'Beijing slot submission rejected: {detail}')
            raise RuntimeError(
                f'Beijing slot submission returned {response.url}'
            )
        return response

    @staticmethod
    def _parse_applicant_page(response: requests.Response) -> ApplicantSelectionState:
        response_url = response.url.lower()
        response_text = response.text
        normalized_text = ' '.join(
            BeautifulSoup(response_text, 'html.parser').stripped_strings
        ).lower()
        pending_payment_markers = (
            'previous payment request is still pending',
            'please complete the payment',
        )
        if (
            '/appointment/pendingappointment' in response_url
            or any(marker in normalized_text for marker in pending_payment_markers)
        ):
            raise PendingAppointmentError(
                'this account already has a pending payment request. Complete '
                'or clear the previous payment before creating another '
                'appointment. No new payment QR code was generated'
            )
        if '/appointment/applicantselection' not in response_url:
            raise RuntimeError(f'slot submission returned {response.url}')
        hidden = BLSLoginClient._hidden(response_text)
        soup = BeautifulSoup(response_text, 'html.parser')
        applicants = []
        for radio in soup.find_all('input', id=re.compile(r'^rdo-')):
            applicant_id = radio.get('id', '').removeprefix('rdo-')
            container = radio.find_parent(class_=re.compile(r'bls-applicant'))
            text = ' '.join(container.stripped_strings) if container else ''
            applicants.append({'id': applicant_id, 'text': text})
        return ApplicantSelectionState(
            url=response.url, html=response_text, data=hidden['Data'],
            token=hidden['__RequestVerificationToken'],
            response_data=hidden.get('ResponseData', '{}'),
            applicants=applicants,
            photo_id=hidden.get('ApplicantPhotoId', ''),
        )

    def upload_photo(self, state: ApplicantSelectionState, path: str | Path) -> str:
        photo = Path(path)
        with photo.open('rb') as stream:
            response = self._post(
                '/CHN/appointment/UploadApplicantPhoto',
                files={'file': (photo.name, stream, 'application/octet-stream')},
                headers={'RequestVerificationToken': state.token,
                         'X-Requested-With': 'XMLHttpRequest'},
            )
        result = response.json()
        if not result.get('success'):
            raise RuntimeError(result.get('err') or 'photo upload failed')
        return str(result['fileId'])

    def submit_applicant(
        self, state: ApplicantSelectionState, *, email_code: str,
        travel_date: str, arrival_date: str, departure_date: str,
        applicant_id: str, photo_id: str | None = None,
    ) -> requests.Response:
        selected_photo = photo_id or state.photo_id
        if not selected_photo:
            raise ValueError('photo_id is required; call upload_photo first')
        payload = {
            'EmailCode': email_code,
            'TravelDate': travel_date,
            'IntendedDateOfArrival': arrival_date,
            'IntendedDateOfDeparture': departure_date,
            'ResponseData': state.response_data,
            'Data': state.data,
            'ApplicantPhotoId': selected_photo,
            'SelectedApplicants': str(applicant_id),
            'ServerFlightDate': '',
            'ServerIntendedDateOfArrival': arrival_date,
            'ServerIntendedDateOfDeparture': departure_date,
            'ServerTravelDate': travel_date,
            '__RequestVerificationToken': state.token,
        }
        response = self._post('/CHN/Appointment/ApplicantSelection',
                              data=payload, allow_redirects=True)
        self.login_client._capture_response(response, 'applicant_submit_payment_response')
        if '/appointment/payment' not in response.url.lower():
            soup = BeautifulSoup(response.text, 'html.parser')
            summary = soup.select_one('.validation-summary-errors')
            detail = summary.get_text(' ', strip=True) if summary else ''
            if detail:
                raise RuntimeError(f'applicant submission rejected: {detail}')
            raise RuntimeError(f'applicant submission returned {response.url}')
        return response

    def create_wechat_qr(self, payment: requests.Response | str) -> PaymentQR:
        page = self._get(payment) if isinstance(payment, str) else payment
        self.login_client._capture_response(page, 'payment_confirmation_page')
        success_soup = BeautifulSoup(page.text, 'html.parser')
        success_text = ' '.join(success_soup.stripped_strings).casefold()
        appointment_id_match = re.search(
            r'GetAppointmentLetterByAppointmentId\?appointmentId='
            r'([0-9a-f-]{20,})',
            page.text,
            re.I,
        )
        if (
            '/payment/paymentresponse' in page.url.lower()
            or 'appointment has been booked successfully' in success_text
        ) and appointment_id_match:
            return PaymentQR(
                qr_bytes=b'',
                image_type='png',
                amount='0',
                order_no='',
                id_data='',
                qr_url=page.url,
                status_url=page.url,
                response_url=page.url,
                appointment_id=appointment_id_match.group(1),
            )
        qr_response = page
        appointment_id = ''
        if '/payment/paymentqr' not in page.url.lower():
            soup = BeautifulSoup(page.text, 'html.parser')
            payment_form = soup.find('form', id='paymentForm')
            if payment_form:
                payload = {
                    field.get('name'): field.get('value', '')
                    for field in payment_form.select('input[name]')
                }
                appointment_id = str(payload.get('Id') or '').strip()
                payload['PaymentGatewayType'] = '2'
                action = payment_form.get('action') or '/CHN/appointment/PaymentRequest'
                response = self._post(
                    action,
                    data=payload,
                    headers={
                        'X-Requested-With': 'XMLHttpRequest',
                        'Referer': page.url,
                    },
                )
                self.login_client._capture_response(response, 'payment_request_response')
                try:
                    result = response.json()
                except requests.JSONDecodeError as exc:
                    raise RuntimeError('payment request did not return JSON') from exc
                if not result.get('success'):
                    raise RuntimeError(result.get('error') or 'payment request failed')
                id_data = unquote(str(result.get('id') or ''))
                if not id_data:
                    raise RuntimeError('payment request did not return idData')
                qr_url = (
                    f'{BASE_URL}/CHN/payment/paymentqr?idData='
                    f'{quote(id_data, safe="")}'
                )
                qr_response = self._get(qr_url)
            else:
                pattern = r'/CHN/payment/paymentqr\?idData=[^\s"<>]+'
                match = re.search(pattern, page.text, re.I)
                if not match:
                    raise RuntimeError(
                        f'payment page {page.url} did not expose a payment request'
                    )
                qr_response = self._get(urljoin(BASE_URL, match.group(0)))
        self.login_client._capture_response(qr_response, 'payment_qr_page')
        soup = BeautifulSoup(qr_response.text, 'html.parser')
        image = next((img.get('src', '') for img in soup.find_all('img')
                      if img.get('src', '').startswith('data:image')), '')
        image_match = re.fullmatch(
            r'data:image/([A-Za-z0-9.+-]+);base64,(.+)', image, re.S
        )
        if not image_match:
            raise RuntimeError('QR page did not contain an inline image')
        text = ' '.join(soup.stripped_strings)
        amount = re.search(r'CNY\s*([0-9.]+)', text)
        order = re.search(r'Order No:\s*([A-Za-z0-9]+(?:-[A-Za-z0-9]+)+)', text, re.I)
        amount_value = amount.group(1) if amount else ''
        order_value = order.group(1) if order else ''
        if not amount_value:
            raise RuntimeError(
                'BLS returned an invalid payment QR page: '
                'amount=missing'
            )
        # Beijing can return a valid paid QR page before assigning an order
        # number. The QR image and idData are sufficient to continue polling.
        id_data = parse_qs(urlparse(qr_response.url).query)['idData'][0]
        encoded = quote(id_data, safe='')
        return PaymentQR(
            qr_bytes=base64.b64decode(image_match.group(2)),
            image_type=image_match.group(1),
            amount=amount_value,
            order_no=order_value,
            id_data=id_data,
            qr_url=qr_response.url,
            status_url=f'{BASE_URL}/CHN/payment/CheckPaymentStatus?idData={encoded}',
            response_url=f'{BASE_URL}/CHN/payment/paymentresponse?idData={encoded}',
            appointment_id=appointment_id,
        )

    def check_payment(self, qr: PaymentQR) -> dict[str, Any]:
        return self._get(qr.status_url).json()

    def save_payment_state(
        self,
        qr: PaymentQR,
        path: str | Path = 'payment_state.json',
        qr_image_path: str | Path | None = None,
    ) -> Path:
        output = Path(path)
        output.parent.mkdir(parents=True, exist_ok=True)
        state = {
            'created_at': datetime.now(timezone.utc).isoformat(),
            'amount': qr.amount,
            'order_no': qr.order_no,
            'id_data': qr.id_data,
            'qr_url': qr.qr_url,
            'status_url': qr.status_url,
            'response_url': qr.response_url,
            'appointment_id': qr.appointment_id,
            'image_type': qr.image_type,
            'qr_image_path': str(qr_image_path or ''),
            'cookies': self.session.cookies.get_dict(),
            'proxies': dict(self.login_client.proxies),
        }
        output.write_text(
            json.dumps(state, ensure_ascii=False, indent=2),
            encoding='utf-8',
        )
        return output

    def load_payment_state(
        self, path: str | Path = 'payment_state.json'
    ) -> PaymentQR:
        state = json.loads(Path(path).read_text(encoding='utf-8'))
        proxies = dict(state.get('proxies') or {})
        if proxies:
            self.login_client.proxies = proxies
            self.proxies = proxies
            self.session.proxies.clear()
            self.session.proxies.update(proxies)
        self.session.cookies.update(dict(state.get('cookies') or {}))
        image_path = str(state.get('qr_image_path') or '')
        qr_bytes = Path(image_path).read_bytes() if image_path and Path(image_path).is_file() else b''
        return PaymentQR(
            qr_bytes=qr_bytes,
            image_type=str(state.get('image_type') or 'png'),
            amount=str(state.get('amount') or ''),
            order_no=str(state.get('order_no') or ''),
            id_data=str(state['id_data']),
            qr_url=str(state['qr_url']),
            status_url=str(state['status_url']),
            response_url=str(state['response_url']),
            appointment_id=str(state.get('appointment_id') or ''),
        )

    def get_appointment_number(self, qr: PaymentQR) -> str:
        response = self._get(qr.response_url)
        self.login_client._capture_response(response, 'payment_response_page')
        content_type = response.headers.get('Content-Type', '').lower()
        if 'application/json' in content_type:
            result = response.json()
            for key in ('appointmentNo', 'appointmentNumber', 'AppointmentNo'):
                value = str(result.get(key) or '').strip()
                if value:
                    return value

        soup = BeautifulSoup(response.text, 'html.parser')
        appointment_no = self._appointment_number_from_soup(soup)
        if appointment_no:
            return appointment_no

        if qr.order_no:
            appointment_no = self._appointment_number_from_saved_response(
                qr.order_no
            )
            if appointment_no:
                return appointment_no

        raise RuntimeError(
            'payment is not complete or the response did not contain an '
            f'appointment number (order={qr.order_no or "unknown"})'
        )

    @staticmethod
    def _appointment_number_from_soup(soup: BeautifulSoup) -> str:
        for field in soup.select(
            '[name*=AppointmentNo], [id*=AppointmentNo], '
            '[name*=AppointmentNumber], [id*=AppointmentNumber]'
        ):
            value = str(field.get('value') or field.get_text(' ', strip=True)).strip()
            if value:
                return value

        for item in soup.select('li, tr, .form-group'):
            text = ' '.join(item.stripped_strings)
            if not re.search(
                r'\bAppointment\s*(?:No|Number|ID)\b|预约(?:编号|号码|号)',
                text,
                re.I,
            ):
                continue
            values = [
                value.get_text(' ', strip=True)
                for value in item.select('span, td, input')
            ]
            for value in reversed(values):
                match = re.fullmatch(
                    r'[A-Za-z0-9][A-Za-z0-9/_-]{4,}', value.strip()
                )
                if match and not re.search(
                    r'Appointment|预约', value, re.I
                ):
                    return match.group(0)

        text = ' '.join(soup.stripped_strings)
        patterns = (
            r'Appointment\s*(?:No|Number|ID)\s*[:#-]?\s*([A-Za-z0-9][A-Za-z0-9/_-]{4,})',
            r'预约(?:编号|号码|号)\s*[:：#-]?\s*([A-Za-z0-9][A-Za-z0-9/_-]{4,})',
        )
        valid_patterns = (
            patterns[0],
            r'\u9884\u7ea6(?:\u7f16\u53f7|\u53f7\u7801|\u53f7)'
            r'\s*[:\uff1a#-]?\s*([A-Za-z0-9][A-Za-z0-9/_-]{4,})',
        )
        for pattern in valid_patterns:
            match = re.search(pattern, text, re.I)
            if match:
                return match.group(1)
        return ''

    def _appointment_number_from_saved_response(self, order_no: str) -> str:
        debug_dir = Path(__file__).resolve().parent / 'debug_responses'
        if not debug_dir.is_dir():
            return ''
        candidates = sorted(
            debug_dir.glob('*_payment_response_page.html'),
            key=lambda path: path.stat().st_mtime,
            reverse=True,
        )
        for path in candidates:
            try:
                html = path.read_text(encoding='utf-8')
            except (OSError, UnicodeError):
                continue
            if order_no not in html:
                continue
            appointment_no = self._appointment_number_from_soup(
                BeautifulSoup(html, 'html.parser')
            )
            if appointment_no:
                print(
                    'Recovered appointment number from saved payment response: '
                    f'{path}'
                )
                return appointment_no
        return ''

    def download_appointment_pdf(
        self,
        appointment_no: str,
        email: str,
        path: str | Path = 'appointment_letter.pdf',
    ) -> Path:
        page = self._get('/CHN/appointmentdata/BLSReprintAppointmentLetter')
        hidden = BLSLoginClient._hidden(page.text)
        payload = {
            'AppointmentNo': appointment_no.strip(),
            'Email': email.strip(),
            '__RequestVerificationToken': hidden['__RequestVerificationToken'],
        }
        response = self._post(
            '/CHN/AppointmentData/ManageBLSReprintAppointmentLetter',
            data=payload,
            headers={
                'X-Requested-With': 'XMLHttpRequest',
                'Referer': page.url,
            },
        )
        try:
            result = response.json()
        except requests.JSONDecodeError as exc:
            raise RuntimeError('appointment lookup did not return JSON') from exc
        if not result.get('success'):
            raise RuntimeError(result.get('error') or 'appointment lookup failed')
        appointment_id = str(result.get('appId') or '')
        if not appointment_id:
            raise RuntimeError('appointment lookup did not return appId')

        pdf = self._get(
            '/CHN/Payment/GetAppointmentLetterByAppointmentId'
            f'?appointmentId={quote(appointment_id, safe="")}'
        )
        content_type = pdf.headers.get('Content-Type', '').lower()
        if not pdf.content.startswith(b'%PDF-') and 'application/pdf' not in content_type:
            self.login_client._capture_response(pdf, 'appointment_letter_error')
            raise RuntimeError(
                f'appointment letter endpoint returned {content_type or "unknown content"}'
            )
        output = Path(path)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_bytes(pdf.content)
        return output

    def download_appointment_pdf_by_id(
        self,
        appointment_id: str,
        path: str | Path = 'appointment_letter.pdf',
    ) -> Path:
        pdf = self._get(
            '/CHN/Payment/GetAppointmentLetterByAppointmentId'
            f'?appointmentId={quote(appointment_id, safe="")}'
        )
        content_type = pdf.headers.get('Content-Type', '').lower()
        if not pdf.content.startswith(b'%PDF-') and 'application/pdf' not in content_type:
            self.login_client._capture_response(pdf, 'appointment_letter_error')
            raise RuntimeError(
                f'appointment letter endpoint returned {content_type or "unknown content"}'
            )
        output = Path(path)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_bytes(pdf.content)
        return output

    def download_paid_appointment_pdf(
        self,
        qr: PaymentQR,
        email: str,
        path: str | Path = 'appointment_letter.pdf',
    ) -> Path:
        appointment_no = self.get_appointment_number(qr)
        return self.download_appointment_pdf(appointment_no, email, path)
