import json
from pathlib import Path
import re
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[4]))

from dealApi import dealApi
from eform_test_data import build_form_steps
from getTokenClassMyT import getTokenClass
from thirdParty import thirdParty


def main():
    arn = sys.argv[1]
    store = thirdParty()
    account_result = store.getOneTokenRecord('瑞士', None, '占用')
    if account_result.get('rows'):
        account = account_result['rows'][0]
    else:
        attachment = Path(sys.argv[2])
        text = attachment.read_text(encoding='utf-8', errors='replace')

        def captured(name):
            quote = chr(39)
            pattern = quote + name + quote + r': ' + quote + r'([^' + quote + r']*)' + quote
            match = re.search(pattern, text)
            if not match:
                raise RuntimeError('missing ' + name + ' in debug log')
            return match.group(1)

        account = {
            'account': captured('account'),
            'token': captured('token'),
            'cockies': captured('cockies'),
        }
    email = account['account']

    token_helper = getTokenClass()
    _, cf_cookie, proxy, clientsource = token_helper.getTokenInfo(None, 'che', email)
    cookies = (account.get('cockies') or '') + '; ' + (cf_cookie or '')

    api = dealApi()
    handshake = api.getHandshakePayload(
        email, account['token'], 'SHN', 'che', arn,
        pox=proxy, impersonateStr='chrome124', cok=cookies,
        clientsource=clientsource, language='zh', languageCode='zh-CN',
        landingPage='your-details',
    )
    authorization = api.getEFormAuthorization(
        email, handshake['handshakePayload'], proxy, 'chrome124'
    )
    headers = {
        'Accept': 'application/json, text/plain, */*',
        'authorization': authorization,
        'client': 'che',
        'language': 'zh-CN',
        'origin': 'https://eforms.vfsglobal.com',
        'referer': 'https://eforms.vfsglobal.com/',
    }
    session = api.get_user_session(email)
    base = 'https://eu-api-app.vfsevisa.com/v1/api'
    response = session.get(
        base + '/dashboard/get-applications',
        params={'requestType': 'INPROGRESS'},
        headers=headers, proxies=proxy, impersonate='chrome124'
    )
    response.raise_for_status()
    groups = response.json().get('data') or []
    selected = None
    for group in groups:
        for applicant in group.get('applicantsList') or []:
            if applicant.get('webRefNo') == arn:
                selected = applicant
                break
        if selected:
            break
    if not selected:
        raise RuntimeError('in-progress application not found for ' + arn)

    form_steps = build_form_steps()
    master_values = {}
    for master_name in ('financeSupport', 'costOfTravelling', 'schengen'):
        master_response = session.get(
            base + '/master/mdm/' + master_name,
            headers=headers, proxies=proxy, impersonate='chrome124'
        )
        print(json.dumps({
            'master': master_name,
            'status': master_response.status_code,
            'body': master_response.text[:10000],
        }, ensure_ascii=False))
        if 200 <= master_response.status_code < 300:
            master_values[master_name] = master_response.json().get('data') or []

    def choose_code(master_name, preferred_words):
        values = master_values.get(master_name) or []
        for value in values:
            searchable = ' '.join(str(item) for item in value.values()).lower()
            if any(word.lower() in searchable for word in preferred_words):
                return value.get('masterCode') or value.get('id')
        if values:
            return values[0].get('masterCode') or values[0].get('id')
        raise RuntimeError('no master values for ' + master_name)

    che_additional = {
        'finalDestination': 2,
        'IssuedBy': None,
        'ValidFrom': None,
        'ValidUntil': None,
        'hostId': None,
        'hostName': None,
        'hostCompanyName': None,
        'hostAddress': None,
        'hostMobileNumber': None,
        'hostFax': None,
        'hostEmail': None,
        'arrivalDate': {'day': 10, 'month': 12, 'year': 2026},
        'departureDate': {'day': 30, 'month': 12, 'year': 2026},
        'durationOfStay': '21',
        'costOfTravellingCoveredBy': [choose_code(
            'financeSupport', ('applicant', 'self'))],
        'costOfTravellingCoveredByOthers': None,
        'meansOfSupportId': [choose_code(
            'costOfTravelling', ('cash', 'credit card'))],
        'meansOfSupportOthers': None,
        'schengenStateFirstEntry': choose_code(
            'schengen', ('switzerland', 'swiss')),
        'countryOfDestination': [choose_code(
            'schengen', ('switzerland', 'swiss'))],
        'invitingPersonCoveredCosts': 1,
        'costsCoveredBy': None,
    }
    form_steps['additional'] = che_additional
    next_stage = {
        'ApplicantInformation': 'applicant',
        'TravelInformation': 'travel',
        'AccommodationInformation': 'accommodation',
        'VafInformation': 'additional',
    }.get(selected.get('statusName'), 'applicant')
    order = ('applicant', 'travel', 'accommodation', 'additional')
    defaults = {
        'applicant': 'travelInformation',
        'travel': 'accommodationInformation',
        'accommodation': 'vafInformation',
    }
    start = order.index(next_stage)
    for stage in order[start:]:
        if stage == 'additional':
            current_response = session.get(
                base + '/additional-details/get-additional-details',
                params={'applicationAlphId': selected['applicationAlphId']},
                headers=headers, proxies=proxy, impersonate='chrome124'
            )
            print(json.dumps({
                'currentAdditional': current_response.status_code,
                'body': current_response.text[:10000],
            }, ensure_ascii=False))
        payload = dict(form_steps[stage])
        payload['applicationAlphId'] = selected['applicationAlphId']
        if stage == 'applicant':
            payload['applicantGroupAlphId'] = selected['applicantGroupAlphId']
        payload['isDraft'] = False
        if stage in defaults:
            payload['stage'] = defaults[stage]
        elif stage == 'additional':
            payload['stage'] = 'ReceivedAtAC'
        response = api.submitEFormStage(
            email, authorization, stage, payload, proxy, 'chrome124'
        )
        print(json.dumps({
            'stage': stage,
            'status': response.status_code,
            'body': response.text[:10000],
        }, ensure_ascii=False))
        if not 200 <= response.status_code < 300:
            break


if __name__ == '__main__':
    main()
