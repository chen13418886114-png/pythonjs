"""调用示例：python send_generated.py --send，发送现有 request.json。"""
import argparse
import json
from submit_ica import ROOT, submit_generated_request


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('send', action='store_true', help='实际发送已生成的入参')
    args = parser.parse_args()
    if not args.send:
        print('调用方法：python send_generated.py --send（会真实提交 request.json）')
        return
    body = json.loads((ROOT / 'request.json').read_text(encoding='utf-8-sig'))
    # token = (ROOT / 'altcha_token.txt').read_text(encoding='utf-8-sig').strip()
    token = 'eyJhbGdvcml0aG0iOiJTSEEtMjU2IiwiYXBpS2V5Ijoia2V5XzFrMGdxN3NzMjAwMjFyZGkxZ2wiLCJjaGFsbGVuZ2VBbGdvcml0aG0iOiJQQktERjIvU0hBLTI1NiIsImlkIjoiMWs3cmNjb2hhNnFzMXZyZWRlOCIsInNpZ25hdHVyZSI6IjVmZDAwOGY3ZmJkN2UyNjlhYzhhODYzM2JjMzdkNDUxMzUxYmZiZmM2ODFhZWM3YTJmZDdlMGQ3ZGU2OTM1MWIiLCJ2ZXJpZmljYXRpb25EYXRhIjoiaWQ9MWs3cmNjb2hhNnFzMXZyZWRlOCZjbGFzc2lmaWNhdGlvbj1HT09EJmNoYWxsZW5nZUFsZ29yaXRobT1QQktERjIlMkZTSEEtMjU2JmRldmljZS5icm93c2VyPSZkZXZpY2UuZWRrPWRiNzE0NWViNGFjYjMyOGU5NzBlODNlOGI0ZTQxODM1JmRldmljZS50eXBlPW51bGwmZXhwaXJlPTE3OTUxNDI3NTgmaXBBZGRyZXNzPTEyNy4wLjAuMSZwZW5hbHR5PTEwJm9yaWdpbj0mcmVhc29ucz0mc2NvcmU9MCZ0aW1lPTE3OTUxNDE1NjAmdmVyaWZpZWQ9dHJ1ZSIsInZlcmlmaWVkIjp0cnVlfQ=='
    cookie = (ROOT / 'cookies.txt').read_text(encoding='utf-8-sig').strip()
    response = submit_generated_request(body, token, cookie)
    (ROOT / 'response.txt').write_text(response.text, encoding='utf-8')
    print('HTTP:', response.status_code, '响应已保存至 response.txt')
    response.raise_for_status()
    result = response.json()
    business = result.get('data') or result
    print('success:', result.get('success'))
    print('resultCode:', (business.get('edeWSResult') or {}).get('resultCode'))


if __name__ == '__main__':
    main()
