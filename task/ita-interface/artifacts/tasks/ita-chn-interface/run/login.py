import getpass
import os
import sys

from pure_ita_client import ItaClient, ItaError, ddddocr_resolver


def main() -> int:
    email = os.environ.get('ITA_EMAIL') or input('Email: ').strip()
    password = os.environ.get('ITA_LOGIN_PASSWORD') or getpass.getpass('Login password: ')

    try:
        client = ItaClient()
        session = client.customer_login_with_retry(
            email=email,
            password=password,
            resolver=ddddocr_resolver,
            attempts=12,
        )
        progress = client.get_customer_progress(session)
    except ItaError as exc:
        print(f'Login failed: {exc}', file=sys.stderr)
        return 1

    print('Login successful')
    print(f'Email: {email}')
    print(f'Request ID: {session.request_id}')
    print(f'Customer: {session.customer_name}')
    print(f'Session ID: {session.session_id}')
    print(f'Session token: {session.session_token}')
    print('')
    print('Application progress')
    print(f'Applicant count: {progress.applicant_count}')
    print(f'Submitted on: {progress.submitted_on}')
    print(f'Current status: {progress.current_status}')
    print(f'Payment: {progress.payment_status}')
    print(f'Payment URL: {progress.payment_url or "Not available"}')
    print(f'VAC: {progress.vac}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
