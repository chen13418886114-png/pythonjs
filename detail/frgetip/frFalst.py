from DrissionPage import ChromiumPage, ChromiumOptions

import time
from robbt import Robbit

robbit = Robbit()
from datetime import datetime, timedelta
from checkCodeFr import checkCodeFr

france = checkCodeFr()
import zmail
from frfinnal import startFrfinnal

startFrfinnal = startFrfinnal()
from autoClass import autoClass

auto = autoClass()
from swichip import swichip

swich = swichip()
import random

# time.sleep(1000)
class startFr:
    def getTicket(self):
        flag1 = True
        flag2 = True

        page = None

        countYS = 1
        flushCount = 0
        countGetWait = 0

        while flag1:
            now = datetime.now()
            hour = now.hour

            if 4 <= hour < 24:
                try:
                    fianalCount = random.randint(0, 6)
                    user_data_root = r'C:\data'
                    folder_name = f'{fianalCount}'
                    port = [9312, 9313, 9314, 9315, 9316, 9317, 9318][fianalCount]

                    # co = ChromiumOptions().set_paths(local_port=f'{port}',
                    #                                  user_data_path=f"{user_data_root}{folder_name}").set_user_agent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36 Edg/121.0.0.0').headless()
                    co = ChromiumOptions().set_paths(local_port=f'{port}',
                                                     user_data_path=f"{user_data_root}{folder_name}").set_browser_path(
                        r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe')
                    page = ChromiumPage(addr_or_opts=co)
                    page.set.window.location(0, 0)
                    page.set.window.size(1200, 898)
                    dateArr = ['五月. 12', '五月. 13', '五月. 14', '五月. 15', '五月. 16', '五月. 17', '五月. 18', '五月. 19', '五月. 20', '五月. 21', '五月. 22', '五月. 23', '五月. 24', '五月. 25', '五月. 26', '五月. 27', '五月. 28', '五月. 29', '五月. 30']

                    timeArr = ['08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00',
                               '13:30', '14:00',
                               '14:30',
                               '15:00', '15:30', '16:30', '16:00', '16:30', '17:30']
                    # 杭州
                    # page.get('https://visas-fr.tlscontact.com/visa/cn/cnHGH2fr/home')
                    # 深圳
                    # visaCenterName = '深圳'
                    # url = 'https://visas-fr.tlscontact.com/visa/cn/cnSZX2fr/home'
                    visaCenterName = '广州'
                    url = 'https://visas-fr.tlscontact.com/visa/cn/cnCAN2fr/home'

                    # visaCenterName = '北京法国'
                    # url = 'https://visas-fr.tlscontact.com/visa/cn/cnBJS2fr/home'

                    # 上海
                    # visaCenterName = '上海'
                    # url = 'https://visas-fr.tlscontact.com/visa/cn/cnSHA2fr/home'
                    try:
                        swich.switch_ip(page, None)
                    except BaseException as e:
                        print(e)
                    page.get(url)
                    time.sleep(10)
                    if page.eles('.tls-link-dropdown--icon'):
                        icons = page.eles('.tls-link-dropdown--icon')
                        for icon in icons:
                            try:
                                icon.click()
                                time.sleep(1)
                                page('中文').click()
                            except BaseException as e:
                                print(e)
                    time.sleep(3)

                    france.passCfCode(page)

                    if page.ele('.tls-button-link tls-navbar-slot--myapplication'):
                        page.ele('.tls-button-link tls-navbar-slot--myapplication').click()
                        france.passCfCode(page)
                    else:
                        page.ele('.tls-button-link', timeout=50).click()
                        time.sleep(1)
                        france.passCfCode(page)
                        time.sleep(1)
                        page.ele('#username', timeout=40).clear()

                        page.ele('#username', timeout=40).input('chen13418886227@163.com')
                        time.sleep(1)
                        page.ele('#password', timeout=40).clear()
                        page.ele('#password', timeout=40).input('Visa1288@')
                        time.sleep(1)
                        page.ele('#kc-login').click()
                        france.passCfCode(page)

                    time.sleep(20)
                    if page.ele('.tls-button-primary button-neo-inside'):
                        page.ele('.tls-button-primary button-neo-inside').click()
                    else:
                        page.get(url)
                        time.sleep(20)
                        page.ele('.tls-button-link tls-navbar-slot--myapplication').click()
                        time.sleep(20)
                        page.ele('.tls-button-primary button-neo-inside').click()

                    time.sleep(20)
                    if page.ele('t:button@tx():预约'):
                        page.ele('t:button@tx():预约').click()
                        time.sleep(5)
                        if page.ele('t:button@tx():预约', timeout=1):
                            page.ele('t:button@tx():预约').click()

                    if page.ele('t:button@tx():变更预约', timeout=1):
                        page.ele('t:button@tx():变更预约', timeout=1).click()
                        time.sleep(5)
                        page.ele('@data-tls-value=confirm').click()
                        time.sleep(5)
                        if page.ele('t:button@tx():变更预约', timeout=1):
                            page.ele('t:button@tx():变更预约', timeout=1).click()
                            time.sleep(5)
                            page.ele('@data-tls-value=confirm').click()
                    time.sleep(10)
                    ipcount = 0
                    noEleNum = 0
                    while flag2:
                        if page.ele('#username', timeout=1):
                            raise ValueError("需重新登录")

                        if page.ele('.tls-popup--body-slot'):
                            page.refresh()

                        france.passCfCode(page)

                        countBig = 0
                        countBigVip = 0
                        current_time = datetime.now()
                        formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")
                        print('time:' + formatted_time)

                        for i in range(3):

                            els = page.eles('.tls-time-group--slot', timeout=20)
                            for v in els:
                                ele1 = v.ele('.tls-time-group--header-title', timeout=1)
                                times = v.eles('.tls-time-unit  -available', timeout=1)
                                if ele1.text in dateArr:
                                    for ts in times:
                                        print('普通:' + ele1.text + ': ' + ts.text)

                                        # if ts.text in timeArr:
                                        #     print('ts.text', ts.text)
                                        #     ts.click()
                                        #     time.sleep(10)
                                        #     page.ele('@data-tls-value=confirm').click()
                                        #     time.sleep(20)
                                        #     if page.eles('.tls-time-group--slot'):
                                        #             ts.click()
                                        #             time.sleep(10)
                                        #             page.ele('@data-tls-value=confirm').click()
                                        #             time.sleep(10)

                                        content_text = '法国放位置，最快的日期是： ' + ele1.text + '签证中心： ' + visaCenterName
                                        try:
                                            robbit.send_wechat_work_message(content_text)
                                        except BaseException as e:
                                            print(e)

                                        try:
                                            mail_content = {
                                                'subject': '法国放位提醒',
                                                'content_text': content_text
                                            }
                                            server = zmail.server('chen13418886173@163.com', 'VOTVZPXYTZXRXDFF')
                                            server.send_mail('chen13418886994@163.com', mail_content)
                                        except BaseException as e:
                                            print(e)
                                        page.quit()
                                        # startFrfinnal.getTicket()
                                        flag1 = False
                                        flag2 = False
                                        break

                                if countBig == 0:
                                    countp = 0
                                    for ts in times:
                                        if countp == 0:
                                            print('普通:' + ele1.text + ': ' + ts.text)
                                            countp = countp + 1
                                            countBig = countBig + 1

                                times1 = v.eles('.tls-time-unit  -available -prime', timeout=1)
                                if ele1.text in dateArr:
                                    for ts in times1:
                                        # if ts.text in timeArr:
                                        #     print('ts.text', ts.text)
                                        #     ts.click()
                                        #     time.sleep(10)
                                        #     page.ele('@data-tls-value=confirm').click()
                                        #     time.sleep(20)
                                        #     if page.eles('.tls-time-group--slot'):
                                        #         ts.click()
                                        #         time.sleep(10)
                                        #         page.ele('@data-tls-value=confirm').click()
                                        #         time.sleep(10)

                                        content_text = '法国放位置，最快的日期是： ' + ele1.text + '签证中心： ' + visaCenterName
                                        try:
                                            robbit.send_wechat_work_message(content_text)
                                        except BaseException as e:
                                            print(e)

                                        try:
                                            mail_content = {
                                                'subject': '法国Vip放位提醒',
                                                'content_text': content_text
                                            }
                                            server = zmail.server('chen13418886173@163.com', 'VOTVZPXYTZXRXDFF')
                                            server.send_mail('chen13418886994@163.com', mail_content)
                                        except BaseException as e:
                                            print(e)
                                        page.quit()
                                        # startFrfinnal.getTicket()
                                        flag1 = False
                                        flag2 = False
                                        break

                                if countBigVip == 0:
                                    countp1 = 0
                                    for ts1 in times1:
                                        if countp1 == 0:
                                            print('Vip:' + ele1.text + ': ' + ts1.text)
                                            countBigVip = countBigVip + 1
                                            countp1 = countp1 + 1

                            time.sleep(1)
                            try:
                                if page.eles('@data-icon=chevron-right'):
                                    page.eles('@data-icon=chevron-right')[1].click()
                                if page.eles('@data-icon=chevron-right', timeout=1):
                                    page.eles('@data-icon=chevron-right')[1].click()
                                else:
                                    if noEleNum > 1:
                                        raise ValueError("no ele")
                                    noEleNum = noEleNum + 1
                                    # try:
                                    #     # 切换IP
                                    #     ip_port = auto.getProxRequest(None)
                                    #     swich.switch_ip(page, ip_port)
                                    #
                                    # except BaseException as e:
                                    #     print(e)
                                    #     swich.switch_ip(page, None)


                            except BaseException as e:
                                print(e)



                        time.sleep(570)
                        # if ipcount % 2 ==0:
                        #     try:
                        #         # 切换IP
                        #         ip_port = auto.getProxRequest(None)
                        #         swich.switch_ip(page, ip_port)
                        #
                        #     except BaseException as e:
                        #         print(e)
                        #         swich.switch_ip(page, None)
                        #
                        # else:
                        #     try:
                        #         swich.switch_ip(page, None)
                        #     except BaseException as e:
                        #         print(e)

                        ipcount = ipcount + 1


                        page.refresh()
                        time.sleep(10)


                except BaseException as e:
                    page.get_screenshot(path=r'./err0.png', full_page=True)
                    print(f'err:{e}')


                finally:
                    time.sleep(20)
                    page.quit()
                    time.sleep(4000)

            else:
                print('休息')
                time.sleep(3600)


if __name__ == '__main__':
    startFr = startFr()
    startFr.getTicket()


























