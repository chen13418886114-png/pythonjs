from __future__ import annotations

import getpass
import json
import re
import sys
from datetime import date, datetime
from functools import partial
from pathlib import Path
from typing import Any

from pure_ita_client import (
    ItaClient,
    ItaError,
    CustomerProgress,
    ddddocr_resolver,
    encrypt_passport_number,
    latest_mail_id,
    parse_login_password_mail,
    parse_otp_mail,
    wait_for_mail_value,
)


ROOT = Path(__file__).resolve().parent
INPUT_ROOT = ROOT / 'input'
CONFIG_PATH = INPUT_ROOT / 'application.json'
DOCUMENT_ROOT = INPUT_ROOT / 'documents'

RELATIONSHIPS = {1: 'Main Applicant', 2: 'Spouse / In-law', 3: 'Child1', 4: 'Child2', 5: 'Child3'}
CITIES = {1: 'Hangzhou', 2: 'Nanjing', 3: 'Shanghai'}
CATEGORIES = {1: 'Tourism', 2: 'Business', 3: 'Visit family and friends'}
PREVIOUS_VISAS = {0: 'No Previous Visa', 1: 'Japan', 2: 'UK', 3: 'USA', 4: 'Canada', 5: 'Schengen'}
YES_NO = {1: 'Yes', 2: 'No'}
NATIONALITIES = {1: 'Chinese', 2: 'Others'}

DOCUMENTS = {
    'passport': (1, '护照资料页'),
    'taxation': (2, '过去12个月纳税证明'),
    'previous_visa': (3, '旧签证证明'),
    'green_card': (4, '中国绿卡'),
    'business_license': (5, '公司营业执照'),
    'residence_hukou': (6, '户口本或居住证'),
}
ALLOWED_SUFFIXES = {'.pdf', '.jpg', '.jpeg'}


def choose(label: str, options: dict[int, str], default: int | None = None) -> int:
    print(f'\n{label}')
    for key, value in options.items():
        print(f'  {key}. {value}')
    suffix = f' [{default}]' if default is not None else ''
    while True:
        raw = input(f'请选择{suffix}: ').strip()
        if not raw and default is not None:
            return default
        if raw.isdigit() and int(raw) in options:
            return int(raw)
        print('输入不在可选范围内。')


def prompt_text(label: str, default: str = '') -> str:
    suffix = f' [{default}]' if default else ''
    while True:
        value = input(f'{label}{suffix}: ').strip() or default
        if value:
            return value
        print('此项必填。')


def prepare_document_directories(applicant_count: int) -> None:
    INPUT_ROOT.mkdir(parents=True, exist_ok=True)
    for index in range(1, applicant_count + 1):
        for key in DOCUMENTS:
            (DOCUMENT_ROOT / f'applicant_{index}' / key).mkdir(parents=True, exist_ok=True)


def collect_application() -> dict[str, Any]:
    print('\n请按证件原文填写。姓名只填护照上的英文字母，不填写中文。')
    email = prompt_text('注册邮箱')
    city_id = choose('签证中心', CITIES, 3)
    count = int(prompt_text('申请人数（1-5）', '1'))
    if count not in range(1, 6):
        raise ItaError('申请人数必须为 1-5。')

    applicants = []
    used_relations: set[int] = set()
    for index in range(1, count + 1):
        print(f'\n--- 申请人 {index} ---')
        available = {key: value for key, value in RELATIONSHIPS.items() if key not in used_relations}
        relation = 1 if index == 1 else choose('与主申请人关系', available)
        used_relations.add(relation)
        applicant = {
            'relationship': relation,
            'first_name': prompt_text('名 First Name（护照英文）').upper(),
            'last_name': prompt_text('姓 Last Name（护照英文）').upper(),
            'dob': prompt_text('出生日期 YYYY-MM-DD'),
            'mobile_number': prompt_text('手机号码'),
            'category_id': choose('签证类别', CATEGORIES, 1),
            'previous_visa': choose('以前持有的签证', PREVIOUS_VISAS, 0),
            'previous_visa_issue_date': '',
            'legal_representative': choose('是否为公司法定代表人', YES_NO, 2),
            'tax_applicable': choose('过去12个月是否有纳税', YES_NO, 2),
            'tax_amount': 0,
            'nationality_id': choose('国籍', NATIONALITIES, 1),
            'passport_number': prompt_text('护照号码').upper(),
            'departure_date': '',
            'passport_expiry_date': prompt_text('护照有效期 YYYY-MM-DD'),
            'order_details': [],
        }
        if applicant['previous_visa'] > 0:
            applicant['previous_visa_issue_date'] = prompt_text('旧签证签发日期 YYYY-MM-DD')
        if applicant['tax_applicable'] == 1:
            applicant['tax_amount'] = int(prompt_text('过去12个月纳税总额（人民币整数）'))
        if index == 1:
            applicant['departure_date'] = prompt_text('预计出发日期 YYYY-MM-DD')
        applicants.append(applicant)

    config = {'email': email, 'region_id': 1, 'city_id': city_id, 'applicants': applicants}
    prepare_document_directories(count)
    CONFIG_PATH.write_text(json.dumps(config, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'\n资料配置已保存：{CONFIG_PATH}')
    print_document_checklist(config)
    return config


def required_documents(applicant: dict[str, Any]) -> list[str]:
    required = ['passport']
    if int(applicant['previous_visa']) > 0:
        required.append('previous_visa')
    if int(applicant['legal_representative']) == 1:
        required.append('business_license')
    if int(applicant['tax_applicable']) == 1:
        required.append('taxation')
    else:
        required.append('residence_hukou')
    if int(applicant['nationality_id']) == 2:
        required.append('green_card')
    return required


def print_document_checklist(config: dict[str, Any]) -> None:
    print('\n需要放入的资料（每个目录放 1 个 PDF/JPG，单文件不超过 10MB）：')
    for index, applicant in enumerate(config['applicants'], 1):
        name = f"{applicant['last_name']} {applicant['first_name']}"
        print(f'\n申请人 {index}: {name}')
        for key in required_documents(applicant):
            print(f"  - {DOCUMENTS[key][1]} -> {DOCUMENT_ROOT / f'applicant_{index}' / key}")


def load_config() -> dict[str, Any]:
    if not CONFIG_PATH.exists():
        print('尚未建立申请资料，先进入字段录入。')
        return collect_application()
    return json.loads(CONFIG_PATH.read_text(encoding='utf-8'))


def parse_date(value: str, field: str) -> date:
    try:
        return datetime.strptime(value, '%Y-%m-%d').date()
    except ValueError as exc:
        raise ItaError(f'{field} 必须使用 YYYY-MM-DD 格式：{value!r}') from exc


def find_document(index: int, key: str) -> Path:
    directory = DOCUMENT_ROOT / f'applicant_{index}' / key
    candidates = [path for path in directory.iterdir() if path.is_file() and path.suffix.lower() in ALLOWED_SUFFIXES]
    if len(candidates) != 1:
        raise ItaError(f'{DOCUMENTS[key][1]}目录必须正好有 1 个 PDF/JPG：{directory}（当前 {len(candidates)} 个）')
    path = candidates[0]
    if path.stat().st_size > 10 * 1024 * 1024:
        raise ItaError(f'文件超过 10MB：{path}')
    return path


def validate_application(config: dict[str, Any]) -> dict[tuple[int, str], Path]:
    email = str(config.get('email', '')).strip()
    if not re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', email):
        raise ItaError('application.json 中的 email 格式不正确。')
    if int(config.get('city_id', 0)) not in CITIES:
        raise ItaError('city_id 必须是 1、2 或 3。')
    applicants = config.get('applicants')
    if not isinstance(applicants, list) or not 1 <= len(applicants) <= 5:
        raise ItaError('applicants 必须包含 1-5 位申请人。')

    files: dict[tuple[int, str], Path] = {}
    passports: set[str] = set()
    for index, applicant in enumerate(applicants, 1):
        for field in ('first_name', 'last_name', 'dob', 'mobile_number', 'passport_number', 'passport_expiry_date'):
            if not str(applicant.get(field, '')).strip():
                raise ItaError(f'申请人 {index} 缺少字段：{field}')
        if not re.fullmatch(r"[A-Za-z][A-Za-z .'-]*", applicant['first_name']) or not re.fullmatch(r"[A-Za-z][A-Za-z .'-]*", applicant['last_name']):
            raise ItaError(f'申请人 {index} 姓名必须与护照一致并使用英文字母。')
        dob = parse_date(applicant['dob'], f'申请人 {index} 出生日期')
        if int(applicant['relationship']) == 1 and (date.today() - dob).days < 18 * 365:
            raise ItaError('主申请人必须年满18周岁。')
        parse_date(applicant['passport_expiry_date'], f'申请人 {index} 护照有效期')
        if index == 1:
            parse_date(applicant.get('departure_date', ''), '主申请人预计出发日期')
        if int(applicant['previous_visa']) > 0:
            parse_date(applicant.get('previous_visa_issue_date', ''), f'申请人 {index} 旧签证签发日期')
        passport = str(applicant['passport_number']).upper()
        if passport in passports:
            raise ItaError(f'护照号码重复：{passport}')
        passports.add(passport)
        for key in required_documents(applicant):
            files[(index, key)] = find_document(index, key)
    return files


def upload_and_build_form(
    client: ItaClient,
    visitor: Any,
    config: dict[str, Any],
    files: dict[tuple[int, str], Path],
) -> dict[str, Any]:
    applicants = []
    for index, source in enumerate(config['applicants'], 1):
        uploaded: dict[str, str] = {}
        for key in required_documents(source):
            result = client.upload_document(visitor, files[(index, key)], DOCUMENTS[key][0])
            server_name = result.get('fileName') or result.get('file_name') or result.get('filename')
            if not server_name:
                raise ItaError(f'上传 {files[(index, key)]} 后接口未返回文件名：{result}')
            uploaded[key] = str(server_name)
        applicants.append({
            'sponsor': str(source['relationship']),
            'first_name': source['first_name'].upper(),
            'last_name': source['last_name'].upper(),
            'dob': source['dob'],
            'is_tax_applicable': int(source['tax_applicable']),
            'category_id': int(source['category_id']),
            'previous_visa': int(source['previous_visa']),
            'prv_visa_issue_date': source.get('previous_visa_issue_date', ''),
            'is_legal_representative': int(source['legal_representative']),
            'total_amt_prv_12month': int(source.get('tax_amount') or 0),
            'nationality_id': int(source['nationality_id']),
            'passport_number': encrypt_passport_number(source['passport_number']),
            'mobile_number': source['mobile_number'],
            'departure_date': config['applicants'][0]['departure_date'],
            'green_card_file_name': uploaded.get('green_card', ''),
            'passport_file_name': uploaded['passport'],
            'business_license': uploaded.get('business_license', ''),
            'taxation_file_name': uploaded.get('taxation', ''),
            'previous_visa_file_name': uploaded.get('previous_visa', ''),
            'residence_file_name': uploaded.get('residence_hukou', ''),
            'passport_expiry_date': source['passport_expiry_date'],
            'order_details': source.get('order_details', []),
        })
    return {
        'no_of_applicant': len(applicants),
        'region_id': int(config.get('region_id', 1)),
        'city_id': int(config['city_id']),
        'priority': 0,
        'applicant_details': applicants,
    }


def show_progress(progress: CustomerProgress) -> None:
    print('\n账户进度')
    print(f'  Request ID: {progress.request_id}')
    print(f'  申请人数: {progress.applicant_count}')
    print(f'  提交时间: {progress.submitted_on}')
    print(f'  当前状态: {progress.current_status}')
    print(f'  付款状态: {progress.payment_status}')
    print(f'  付款URL: {progress.payment_url or "当前页面尚未提供"}')
    print(f'  签证中心: {progress.vac}')


def execute_creation(config: dict[str, Any], mail_password: str) -> CustomerProgress:
    prepare_document_directories(len(config['applicants']))
    files = validate_application(config)
    email = config['email']
    client = ItaClient()
    client.verify_email(email)
    visitor = client.create_visitor_session()
    otp_mail_id = latest_mail_id(email, mail_password)
    captcha = client.send_otp_with_retry(email, visitor, ddddocr_resolver, attempts=12)
    otp = wait_for_mail_value(
        email,
        mail_password,
        partial(parse_otp_mail, email=email),
        timeout=300,
        min_mail_id=otp_mail_id,
    )
    validation = client.validate_otp(visitor, otp, captcha)
    receipt_id = str(validation.get('receiptId') or validation.get('receipt_id') or '')
    client.open_submission(visitor, receipt_id)
    client.check_slots(visitor)
    password_mail_id = latest_mail_id(email, mail_password)
    form = upload_and_build_form(client, visitor, config, files)
    submitted = client.submit_form(visitor, form)
    reference_no = str(submitted.get('request_id') or submitted.get('requestId') or visitor.session_id)
    print(f'\n提交成功，Request ID: {reference_no}')
    login_password = wait_for_mail_value(
        email,
        mail_password,
        partial(parse_login_password_mail, email=email, reference_no=reference_no),
        timeout=600,
        min_mail_id=password_mail_id,
    )
    print('登录密码邮件已准确匹配。')
    customer = client.customer_login_with_retry(email, login_password, ddddocr_resolver, attempts=12)
    return client.get_customer_progress(customer)


def create_account() -> None:
    config = load_config()
    prepare_document_directories(len(config['applicants']))
    print_document_checklist(config)
    validate_application(config)
    print('\n字段和资料校验通过。')
    if input('确认按以上真实资料创建并提交？输入 YES 继续: ').strip() != 'YES':
        print('已取消，未调用提交接口。')
        return
    mail_password = getpass.getpass('邮箱 POP3/IMAP 授权码（不是网页登录密码）: ')
    show_progress(execute_creation(config, mail_password))


def query_account() -> None:
    email = prompt_text('账户邮箱')
    password = getpass.getpass('邮件中收到的登录密码: ')
    client = ItaClient()
    customer = client.customer_login_with_retry(email, password, ddddocr_resolver, attempts=12)
    show_progress(client.get_customer_progress(customer))


def main() -> int:
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    print('ITACHN 接口工具')
    print('  1. 创建账户并提交申请')
    print('  2. 已有账户：登录、查询进度和付款URL')
    branch = input('请选择 [1/2]: ').strip()
    try:
        if branch == '1':
            from web_portal import run_portal

            run_portal(open_browser=True)
        elif branch == '2':
            query_account()
        else:
            raise ItaError('请选择 1 或 2。')
    except (ItaError, OSError, ValueError, KeyError) as exc:
        print(f'\n执行失败：{exc}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
