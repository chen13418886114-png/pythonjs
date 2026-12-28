import time
import zmail
import re
from dateutil.relativedelta import relativedelta
from datetime import datetime

from EoMsgAPI import EoMsgAPI

from loguru import logger
import os
from yekephon import yeke
yeke = yeke()
# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)
class checkCode:
    def passCfCode(self, page):
        flageU = True
        for i in range(10):

            try:
                body_ele = page.ele('tag:body', timeout=1)
                if body_ele:
                    body_text = body_ele.text
                    if body_text and '"code": "403201"' in body_text:
                        print("🚨 致命拦截：检测到 403201 错误，IP 被封禁或请求过于频繁！")
                        logger.error(f"第 {i + 1} 次轮询时检测到 VFS 403201 封禁！")

                        page.refresh()
                        time.sleep(3)
                if page.ele('@name=cf-turnstile-response'):
                    try:
                        token = page.ele('@name=cf-turnstile-response').value
                        # print('token', token)
                        if token is not None and token != '':
                            flageU = False
                            print('通过校验')
                            break
                    except Exception as e:
                        print(e)

                if page.ele('#onetrust-consent-sdk', timeout=1):

                    try:
                        cok = page.ele('#onetrust-consent-sdk')
                        cok.ele('#onetrust-accept-btn-handler').click()
                        print('Accept All Cookies')
                    except BaseException as e:
                        print(e)
                if page.ele('tag:app-cloudflare-captcha-container', timeout=1):
                    time.sleep(3)

                    frame = page.ele('tag:app-cloudflare-captcha-container')
                    frame.click.at(offset_x=50, offset_y=35)

                    time.sleep(1)
                    if page.ele('@name=cf-turnstile-response'):
                        try:
                            token = page.ele('@name=cf-turnstile-response').value
                            # print('token', token)
                            if token is not None and token != '':
                                flageU = False
                                print('通过校验')
                                break
                        except Exception as e:
                            print(e)

            except BaseException as e:
                print(e)
        if flageU:
            page.quit()




if __name__ == '__main__':
    checkCode = checkCode()
    checkCode.getLogeCode(None, '13622382094')



