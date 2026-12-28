from __future__ import annotations

import json
import socket
import threading
import webbrowser
from pathlib import Path
from typing import Any

from flask import Flask, render_template, request
from werkzeug.utils import secure_filename

from ita_app import (
    ALLOWED_SUFFIXES, CONFIG_PATH, DOCUMENT_ROOT, DOCUMENTS, ItaClient, ItaError,
    ddddocr_resolver, execute_creation, prepare_document_directories,
    validate_application,
)

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 70 * 1024 * 1024


def as_int(name: str, default: int = 0) -> int:
    return int(request.form.get(name, default))


def build_config() -> dict[str, Any]:
    count = as_int('applicant_count', 1)
    if count not in range(1, 6):
        raise ItaError('申请人数必须为 1-5。')
    applicants = []
    for index in range(1, count + 1):
        prefix = f'applicant_{index}_'
        applicants.append({
            'relationship': as_int(prefix + 'relationship'),
            'first_name': request.form.get(prefix + 'first_name', '').strip().upper(),
            'last_name': request.form.get(prefix + 'last_name', '').strip().upper(),
            'dob': request.form.get(prefix + 'dob', '').strip(),
            'mobile_number': request.form.get(prefix + 'mobile_number', '').strip(),
            'category_id': as_int(prefix + 'category_id'),
            'previous_visa': as_int(prefix + 'previous_visa'),
            'previous_visa_issue_date': request.form.get(prefix + 'previous_visa_issue_date', '').strip(),
            'legal_representative': as_int(prefix + 'legal_representative'),
            'tax_applicable': as_int(prefix + 'tax_applicable'),
            'tax_amount': as_int(prefix + 'tax_amount'),
            'nationality_id': as_int(prefix + 'nationality_id'),
            'passport_number': request.form.get(prefix + 'passport_number', '').strip().upper(),
            'departure_date': request.form.get(prefix + 'departure_date', '').strip(),
            'passport_expiry_date': request.form.get(prefix + 'passport_expiry_date', '').strip(),
            'order_details': [],
        })
    return {'email': request.form.get('email', '').strip(), 'region_id': 1,
            'city_id': as_int('city_id', 3), 'applicants': applicants}


def save_uploads(applicant_count: int) -> None:
    prepare_document_directories(applicant_count)
    for index in range(1, applicant_count + 1):
        for key in DOCUMENTS:
            upload = request.files.get(f'applicant_{index}_{key}')
            if not upload or not upload.filename:
                continue
            suffix = Path(upload.filename).suffix.lower()
            if suffix not in ALLOWED_SUFFIXES:
                raise ItaError(f'申请人 {index} 的{DOCUMENTS[key][1]}只接受 PDF/JPG/JPEG。')
            directory = DOCUMENT_ROOT / f'applicant_{index}' / key
            for old in directory.glob('document.*'):
                if old.is_file():
                    old.unlink()
            secure_filename(upload.filename)
            upload.save(directory / f'document{suffix}')


def progress_data(progress: Any) -> dict[str, str]:
    return {
        'request_id': progress.request_id, 'applicant_count': progress.applicant_count,
        'submitted_on': progress.submitted_on, 'current_status': progress.current_status,
        'payment_status': progress.payment_status,
        'payment_url': progress.payment_url or '当前页面尚未提供', 'vac': progress.vac,
    }


@app.get('/')
def index():
    return render_template('portal.html', active='create')


@app.post('/create')
def create():
    try:
        config = build_config()
        save_uploads(len(config['applicants']))
        CONFIG_PATH.parent.mkdir(parents=True, exist_ok=True)
        CONFIG_PATH.write_text(json.dumps(config, ensure_ascii=False, indent=2), encoding='utf-8')
        validate_application(config)
        if request.form.get('confirm') != 'yes':
            raise ItaError('请勾选资料真实且已核对。')
        mail_password = request.form.get('mail_password', '')
        if not mail_password:
            raise ItaError('邮箱 POP3/IMAP 授权码必填。')
        progress = execute_creation(config, mail_password)
        return render_template('portal.html', active='create', success='账户创建和申请提交成功。', progress=progress_data(progress))
    except Exception as exc:
        return render_template('portal.html', active='create', error=str(exc)), 400


@app.post('/query')
def query():
    try:
        email = request.form.get('query_email', '').strip()
        password = request.form.get('query_password', '')
        if not email or not password:
            raise ItaError('账户邮箱和登录密码均为必填。')
        client = ItaClient()
        customer = client.customer_login_with_retry(email, password, ddddocr_resolver, attempts=12)
        progress = client.get_customer_progress(customer)
        return render_template('portal.html', active='query', success='登录和进度查询成功。', progress=progress_data(progress))
    except Exception as exc:
        return render_template('portal.html', active='query', error=str(exc)), 400


def available_port(start: int = 8765) -> int:
    for port in range(start, start + 30):
        with socket.socket() as sock:
            if sock.connect_ex(('127.0.0.1', port)) != 0:
                return port
    raise ItaError('本地端口 8765-8794 均被占用。')


def run_portal(open_browser: bool = False) -> None:
    port = available_port()
    url = f'http://127.0.0.1:{port}'
    print(f'资料填写页面已启动：{url}')
    print('完成后在终端按 Ctrl+C 停止。')
    if open_browser:
        threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    app.run(host='127.0.0.1', port=port, debug=False, use_reloader=False)


if __name__ == '__main__':
    run_portal(open_browser=True)
