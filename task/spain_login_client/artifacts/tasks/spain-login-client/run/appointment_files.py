from __future__ import annotations

import re


def _safe_filename_part(value: str, default: str) -> str:
    text = str(value or '').strip() or default
    text = re.sub(r'[<>:"/\\|?*\x00-\x1f]', '', text)
    text = re.sub(r'\s+', ' ', text).strip(' .')
    return text or default


def appointment_letter_filename(
    *,
    center: str,
    visa_type: str,
    applicant_name: str,
    appointment_date: str,
    appointment_time: str,
) -> str:
    center_name = str(center or '').split('_', 1)[0]
    safe_center = _safe_filename_part(center_name, 'UNKNOWN_CENTER')
    safe_type = _safe_filename_part(visa_type, 'UNKNOWN_TYPE')
    safe_applicant = _safe_filename_part(applicant_name, 'UNKNOWN_APPLICANT')
    safe_date = _safe_filename_part(appointment_date, 'UNKNOWN_DATE')
    safe_time = _safe_filename_part(appointment_time, 'UNKNOWN_TIME').replace(':', '')
    return (
        f'{safe_center}西班牙_{safe_type}_{safe_applicant}_'
        f'{safe_date}_{safe_time}.pdf'
    )
