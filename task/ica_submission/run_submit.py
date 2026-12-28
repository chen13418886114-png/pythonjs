"""直接运行此文件，读取 request.json 并发送；缺少令牌时提示输入。"""
import json
from pathlib import Path
from submit_ica import submit_generated_request

ROOT = Path(__file__).resolve().parent


def submit_request(body, token=None, cookie=None):
    """body 为生成的 {'jwe': '...'}；返回服务器 JSON。"""
    if token is None:
        token_file = ROOT / 'altcha_token.txt'
        token = token_file.read_text(encoding='utf-8-sig').strip() if token_file.exists() else ''
    if not token:
        token = input('请粘贴最新 x-altcha-token 的值，再按回车：').strip()
    if not token:
        raise ValueError('需要网页验证返回的最新令牌；当前输入为空')
    if cookie is None:
        cookie_file = ROOT / 'cookies.txt'
        cookie = cookie_file.read_text(encoding='utf-8-sig').strip() if cookie_file.exists() else ''
    response = submit_generated_request(body, token, cookie)
    (ROOT / 'response.txt').write_text(response.text, encoding='utf-8')
    print('HTTP:', response.status_code)
    response.raise_for_status()
    return response.json()


def main():
    request_file = ROOT / 'request.json'
    if not request_file.exists():
        print('请先生成 request.json，放到本脚本同目录。')
        return
    body = json.loads(request_file.read_text(encoding='utf-8-sig'))
    result = submit_request(body)
    business = result.get('data') or result
    print('success:', result.get('success'))
    print('resultCode:', (business.get('edeWSResult') or {}).get('resultCode'))
    print('完整响应已保存至 response.txt')


if __name__ == '__main__':
    main()
