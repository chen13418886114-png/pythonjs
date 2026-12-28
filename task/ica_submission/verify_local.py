"""Offline verification only: no network calls and no real submissions."""
import base64
import json
from pathlib import Path
from uuid import UUID
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding, rsa
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from submit_ica import encrypt

ROOT = Path(__file__).resolve().parent


def decode(value):
    return base64.urlsafe_b64decode(value + '=' * (-len(value) % 4))


def main():
    data = json.loads((ROOT / 'payload.json').read_text(encoding='utf-8-sig'))
    # A temporary local key permits independent decryption of the generated JWE.
    private = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    compact = encrypt(data, private.public_key())
    header, wrapped, iv, ciphertext, tag = compact.split('.')
    assert json.loads(decode(header)) == {'alg': 'RSA-OAEP-256', 'enc': 'A256GCM', 'kid': 'test'}
    cek = private.decrypt(decode(wrapped), padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None))
    plain = AESGCM(cek).decrypt(decode(iv), decode(ciphertext) + decode(tag), header.encode('ascii'))
    wrapped_data = json.loads(plain)
    assert wrapped_data['data'] == data
    assert wrapped_data['exp'] - wrapped_data['iat'] == 900
    assert wrapped_data['sub'] == 'WEB'
    assert UUID(wrapped_data['jti']).version == 4
    missing = []
    for scope, obj, fields in [
        ('', data, ['ipAddr']),
        ('submission.particulars.', data['submission']['particulars'], ['name','tdno','tdExpDt','sex','dob','emailAddr','natcd','contactNoCtry','contactNo','countryBirth','residenceCtry']),
        ('submission.trip.', data['submission']['trip'], ['edaOn','eddOn','transportTyp']),
    ]:
        missing.extend(scope + field for field in fields if not obj.get(field))
    result = {'offline_jwe_roundtrip': 'passed', 'real_submission_attempted': False, 'server_acceptance_verified': False, 'missing_fields': missing}
    (ROOT / 'local_validation.json').write_text(json.dumps(result, indent=2), encoding='utf-8')
    print(json.dumps(result, indent=2))


if __name__ == '__main__':
    main()
