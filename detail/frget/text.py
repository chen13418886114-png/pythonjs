import time
from DrissionPage import ChromiumPage, ChromiumOptions

from robbt import Robbit
robbit = Robbit()
import zmail
import re
from bs4 import BeautifulSoup

def extract_otp_from_html(html_content):
    """带详细日志的OTP提取函数"""
    print(f"\n=== 开始解析HTML内容 ===")
    print(f"原始内容类型：{type(html_content)}")
    print(f"原始内容片段：{str(html_content)[:500]}")  # 只打印前500字符，避免刷屏

    # 统一格式
    if isinstance(html_content, list):
        html_text = ' '.join([str(part) for part in html_content])
    elif isinstance(html_content, str):
        html_text = html_content
    else:
        print(f"不支持的类型：{type(html_content)}")
        return None

    # 解析HTML
    try:
        soup = BeautifulSoup(html_text, 'html.parser')
        plain_text = soup.get_text(strip=True)  # 去除多余空格/换行
        print(f"解析后的纯文本：{plain_text[:500]}")  # 打印纯文本片段
    except Exception as e:
        print(f"HTML解析失败：{str(e)}")
        return None

    # 修复正则：兼容 yourOTP / your OTP 两种格式
    # 匹配规则：数字 + is your + 无空格/有空格 + OTP
    pattern = r'(\d+) is your\s*OTP'  # \s* 匹配0个或多个空格
    match = re.search(pattern, plain_text)
    if match:
        otp = match.group(1)
        print(f"✅ 提取到OTP：{otp}")
        return otp
    else:
        print(f"❌ 未匹配到OTP，纯文本全量：{plain_text}")  # 打印完整纯文本
        return None

def getEmailOpt():
    """带详细日志的邮箱获取函数"""
    print("\n=== 开始获取邮箱邮件 ===")
    try:
        # 1. 连接邮箱（关键：检查授权码/服务器）
        server = zmail.server('yshanma@163.com', 'BPtiRTeQQ88xARjd')
        print("✅ 邮箱服务器连接成功")

        # 2. 获取最新邮件
        latest_mail = server.get_latest()
        if not latest_mail:
            print("❌ 未获取到任何邮件（可能是没有新邮件/邮箱为空）")
            return None
        print(f"✅ 获取到最新邮件，邮件字段：{list(latest_mail.keys())}")

        # 3. 只提取HTML内容（避免混入headers/raw等无关字段，减少干扰）
        mail_html = latest_mail.get('content_html', '') or latest_mail.get('html_content', '')
        if not mail_html:
            print("❌ 未获取到邮件HTML内容")
            return None

        # 4. 提取OTP（只传HTML内容，不传所有字段拼接）
        otp = extract_otp_from_html(mail_html)
        return otp

    except Exception as e:
        print(f"❌ 邮箱操作失败：{str(e)}")
        return None



if __name__ == '__main__':
    # opt = getEmailOpt()

    flag10 = True
    co = ChromiumOptions().set_browser_path(
        r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe').add_extension(
        r'.\0.5.3_0')
    page = ChromiumPage(co)
    page.set.window.max()
    page.get('https://seonline.vfsevisa.com/se/en/login')
    time.sleep(20)
    page.ele('@type=email').clear()
    time.sleep(1)
    page.ele('@type=email').input('yshanma@163.com')
    page.ele('t:span@tx():Send OTP').click()
    opt = None
    for i in range(5):
        if opt is None:
            time.sleep(10)
            opt = getEmailOpt()
        else:
            break
    time.sleep(1)
    page.ele('@type=password').input(opt)
    time.sleep(5)
    for i in range(5):
        if page.ele('t:span@tx():Sign In'):
            time.sleep(100)
        else:
            break
    if page.ele('t:span@tx():Sign In'):
        page.ele('t:span@tx():Sign In').click()
        time.sleep(100)


    while flag10:
        try:
            if page.ele('t:span@tx():Sign In'):
                page.ele('@type=email').clear()
                time.sleep(1)
                page.ele('@type=email').input('yshanma@163.com')

                if page.ele('t:span@tx():Send OTP'):
                    page.ele('t:span@tx():Send OTP').click()
                if page.ele('t:span@tx():Resend OTP'):
                    page.ele('t:span@tx():Resend OTP').click()
                opt = None
                for i in range(5):
                    if opt is None:
                        time.sleep(10)
                        opt = getEmailOpt()
                    else:
                        break
                page.ele('@type=password').input(opt)
                time.sleep(1)
                if page.ele('t:span@tx():Sign In'):
                    page.ele('t:span@tx():Sign In').click()
                    time.sleep(100)

            page.ele('t:span@tx():Book Appointment').click()
            if page.ele('@data-date=2026-03-10').attr('class') != 'fc-daygrid-day fc-day fc-day-tue fc-day-future':
                content_text = '英国瑞典放位'
                try:
                    robbit.send_wechat_work_message(content_text)
                except BaseException as e:
                    print(e)

                try:
                    mail_content = {
                        'subject': '英国瑞典放位提醒',
                        'content_text': content_text
                    }
                    server = zmail.server('chen13418886173@163.com',
                                          'VOTVZPXYTZXRXDFF')
                    server.send_mail('chen13418886994@163.com', mail_content)
                except BaseException as e:
                    print(e)
                flag10 = False
                break
            time.sleep(300)
            if page.ele('#navbarDropdown'):
                page.ele('#navbarDropdown').click()
                time.sleep(10)
                page.ele('t:a@tx():Dashboard').click()






        except BaseException as e:
            print(e)

