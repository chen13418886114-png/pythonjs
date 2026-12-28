"""ICA JWE 生成与提交。默认只生成文件，--send 才实际提交。"""
import argparse
import base64
import json
import secrets
import time
import uuid
from datetime import datetime, timezone, timedelta
from pathlib import Path
import requests
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding, rsa
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ROOT = Path(__file__).resolve().parent
BASE = 'https://eservices.ica.gov.sg/arrivalcard'
API = BASE + '/common/api/v1/common'

def b64(data):
    return base64.urlsafe_b64encode(data).rstrip(b'=').decode('ascii')

def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':'), allow_nan=False).encode('utf-8')

def encrypt(data, key):
    now = int(time.time())
    plain = {'iat': now, 'exp': now + 900, 'jti': str(uuid.uuid4()), 'sub': 'WEB', 'data': data}
    header = b64(encode({'alg': 'RSA-OAEP-256', 'enc': 'A256GCM', 'kid': 'test'}))
    cek, iv = secrets.token_bytes(32), secrets.token_bytes(12)
    wrapped_key = key.encrypt(cek, padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None))
    encrypted = AESGCM(cek).encrypt(iv, encode(plain), header.encode('ascii'))
    return '.'.join([header, b64(wrapped_key), b64(iv), b64(encrypted[:-16]), b64(encrypted[-16:])])

def submit_generated_request(body, altcha_token, cookie="", *, session=None, timeout=60):
    """?????? {"jwe": "..."}??? requests.Response?

    body ?? json.load(request.json) ????? session ????????????
    ??????????HTTP 200 ??????? success/resultCode?
    """
    if not isinstance(body, dict) or not isinstance(body.get("jwe"), str) or not body["jwe"].strip():
        raise ValueError('body ????????? jwe')
    if not isinstance(altcha_token, str) or not altcha_token.strip():
        raise ValueError('altcha_token ??')
    owned = session is None
    client = requests.Session() if owned else session
    try:
        for item in cookie.split(';'):
            name, sep, value = item.strip().partition('=')
            if sep:
                client.cookies.set(name, value, domain='eservices.ica.gov.sg', path='/')
        response = client.post(
            API + '/travellersubmission/submission/foreigner/individual',
            headers={
                'Accept': 'application/json, text/plain, */*',
                'Origin': 'https://eservices.ica.gov.sg',
                'Referer': BASE + '/sgac/fvipa/submit',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
                'x-altcha-token': altcha_token.strip(),
            },
            json={'jwe': body['jwe']},
            timeout=timeout,
        )
        return response
    finally:
        if owned:
            client.close()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--payload', type=Path, default=ROOT / 'payload.json')
    parser.add_argument('--send', action='store_true')
    args = parser.parse_args()
    data = json.loads(args.payload.read_text(encoding='utf-8-sig'))
    # 网页使用新加坡时区 yyyyMMddHHmmss；每次生成时更新。
    stamp = datetime.now(timezone(timedelta(hours=8))).strftime('%Y%m%d%H%M%S')
    data.update(requestOn=stamp, submitDt=stamp)
    if not data.get('ipAddr'):
        raise ValueError('请填写 payload.json 的 ipAddr，使用当前连接的公网 IP')
    if args.send:
        part = data['submission']['particulars']
        trip = data['submission']['trip']
        for obj, keys in [(part, ['name','tdno','tdExpDt','sex','dob','emailAddr','natcd','contactNoCtry','contactNo','countryBirth','residenceCtry']), (trip, ['edaOn','eddOn','transportTyp'])]:
            missing = [k for k in keys if not obj.get(k)]
            if missing: raise ValueError('请先填写字段：' + ', '.join(missing))
    with requests.Session() as session:
        session.headers.update({'Accept':'application/json, text/plain, */*', 'Origin':'https://eservices.ica.gov.sg', 'Referer':BASE+'/sgac/fvipa/submit', 'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36'})
        cookie = (ROOT/'cookies.txt').read_text(encoding='utf-8-sig').strip()
        for item in cookie.split(';'):
            name, sep, value = item.strip().partition('=')
            if sep: session.cookies.set(name, value, domain='eservices.ica.gov.sg', path='/')
        response = session.get(API+'/retrievePublicKey', timeout=30)
        response.raise_for_status()
        text = response.text.strip()
        if text.startswith('"'): text = json.loads(text)
        key = serialization.load_pem_public_key(text.encode()) if 'BEGIN PUBLIC KEY' in text else serialization.load_der_public_key(base64.b64decode(''.join(text.split()), validate=True))
        if not isinstance(key, rsa.RSAPublicKey): raise ValueError('服务器公钥类型不是 RSA')
        body = {'jwe': encrypt(data, key)}
        (ROOT/'request.json').write_text(json.dumps(body, indent=2), encoding='utf-8')
        print('已生成 request.json（有效期 900 秒）')
        if not args.send: return
        token = (ROOT/'altcha_token.txt').read_text(encoding='utf-8-sig').strip()
        if not token: raise ValueError('请先填写最新网页验证令牌 altcha_token.txt')
        response = submit_generated_request(body, token, session=session)
        (ROOT/'response.txt').write_text(response.text, encoding='utf-8')
        print('HTTP:', response.status_code, '响应保存至 response.txt')
        response.raise_for_status()
        result = response.json()
        business = result.get('data') or result
        print('success:', result.get('success'), 'resultCode:', (business.get('edeWSResult') or {}).get('resultCode'))

if __name__ == '__main__':
    main()
