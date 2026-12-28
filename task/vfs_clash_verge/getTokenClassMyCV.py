from DrissionPage import ChromiumPage, ChromiumOptions

from playwright.sync_api import sync_playwright
import json

import hashlib
from porxClass import porxClass
import time
from EoMsgAPI import EoMsgAPI

auto = porxClass()
import random
from bs4 import BeautifulSoup
from checkTime import checkTime

ct = checkTime()
from checkCode import checkCode

check = checkCode()
from dealCookies import dealCookies

dealCookies = dealCookies()
from dealApi import dealApi

dealApi = dealApi()
import zmail
from getOpt import getOpt

getOpt = getOpt()
from thirdParty import thirdParty
from getWite import getWite

getWite = getWite()
thirdParty = thirdParty()
languageList = ['en']
languageDetailDict = {
    'en': 'en-US',
    'zh': 'zh-CN',

}
dictCountryName = {
    'deu': '德国',
    'ita': '意大利',
}
my_phone = ct.get_my_phone()
arrimpersonate = ct.getArrimpersonate()
clientsourceList = ct.getClientsourceList()
passworkList = [
    'Wtoufx/1CY9bPViBt1OL2sjIXpXdV2To58Lpecnam+8bZ4BVmZEMLQItgrZ1wDH0712oW4G/XkedsQ5+DGg4d2eZvC/Cvvv/qhlVb1ILrXPJuVR9CSGWx6SjtxgNSOD0Q2W6BW3x/1pElvZ3l5/NnO0wL+1R0wbVWv71dAs11p8EavPK4Dit3+b0WRSYAK/SXCz+RabmzXZGjHKhG7xmjHN3xhx1X3wimwEUk4hKbU51s4jj79l2uDSWYnfjfzii3DAtuABYcVtsDO90DBsv/zh6I6Z8TI1weViSQKtD7ywEGb9qIZ70u0Rt95HitVES5bUd3m5J84h1ZOxgqlrZTg==',
    'k6jrSbaGwzUm1QX81UB4e+9V2/qwqyTzkaLXA/xk3bm/vb1PvIpkOXxekKdFe+jflijUMAw2oeCwstFDSNsL9gMpHh6F9hexWbFRjCB//7fUahQcBC+VAaQFPf4Xrv164IbS2LkHS/8SC2BMdJ2jKipbl/iJ5jUoFvsXdoH+H9udPh3EU6LA0Oh86ySuv7c9NSLvAg9G02dT++iwnf2n9I07Bdx2loz3CC1+Pc7ZfmXt72+cpB6kgX0mlWtbcyuPkuNZXZCzymDm9Il16NuPxi7NRRqQPpsy6+XXWbtxqnt0GsolKezIOFVmWonNGXR1VTsLLS415exkv8YhShIYVA==',
    'EySJp4QZnUKRJwBkv4h8k/4HtWOtYP7cFix1uNw5z1D4fSUESo+Zo7Upd687oJe3iCKZVlI98/juj4WMIfV/qx3dRO7SjlIX2LFuki+Y8wma9uEiRXM5/JyVsKF+bfUi0SQ5iQ4fNkgpXsZkDweS6RfXX9Wr8amtToofgfbkqH5BiAfFM5j+tHQ4O5IILUScLNeuHx+oS6vN1+uT4tRioMLSMSxoC51xOnASNt1/RGKuW25pGSrepAnE5feZLjM/A3H4s+djA+1GvEqRAxc8a5QHwyYH9paDKFcxFuFrU/jFk3+ziCqskjeWFoWhwWzas78aRoPmul1NUIG2PW1JrQ==',
]

chromHeader = {
    'sec-ch-ua': '"Not;A=Brand";v="24", "Microsoft Edge";v="140", "Chromium";v="140"',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0',
}
import platform
from ClashProxyManager import ClashProxyManager
from platform_config import configure_chromium_options, get_browser_path, get_user_data_dir

manager = ClashProxyManager()


class getTokenClass:
    def __init__(self):
        self.cT = True
        self.cTP = True
        self.cTN = 0
        self.md5_hash = 'None'
        self.default_sc = 'LqgQnhnWw5AVHrZY4lUivGxmZ3cmKTnzE+SXYNKzYwRMU4qnGFl7sneV0ToXAa6MY/X+s5BIUxmKBTwssHME4TLnJosaxYAEhU5GO1+bNmk116zhmE/6yesJsneyZa/9TmALu5dlnKG/SAnelrrYI6W1SJ7R8cDs9iuZAbRlnmn95hhvYUm9CjPYcUOgwMp1aQDwVRTYY0NaI5ca81Z1/MgkEQTA4LkkV5M4IbnG8fiVhSrhHhLADamaW3quc0PilxKjtarEryqcotnfZmdmOfXVJjtLlljh+V75acEkJGpA9P0axuhAc+YFZUU4TvkzPRYrY7Vmj7vbRa8jzDT9vQ=='

    def test_proxy_ip(self, prox):
        import requests
        """
        精简版：循环调用地址判断，任意一个成功即返回 True
        :param proxy_str: 代理字符串 "http://ip:port"
        """
        # 1. 测试地址列表
        test_urls = [
            "https://www.baidu.com",
            "http://ip.cn/api/index?ip=&type=0"
        ]

        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }

        # 2. 循环判断逻辑
        for url in test_urls:
            try:
                # 只要能请求通，不论是 200 还是 302 跳转都算成功
                resp = requests.get(
                    url,
                    proxies=prox,
                    timeout=10,
                    verify=False,
                    headers=headers,
                    allow_redirects=True  # 允许跳转，提高通过率
                )

                if 200 <= resp.status_code < 400:
                    print(f"✅ 代理有效: {url}")
                    return True  # 只要有一个成功，立即退出函数并返回 True
            except:
                # 当前地址失败，打印一下然后继续尝试下一个
                print(f"⚠️ 尝试 {url} 失败，准备测试下一个...")
                continue

        # 3. 如果循环结束都没有 return，说明全失败了
        return False

    def getPox(self, countryCode):
        pox = None
        service = None

        for i in range(5):
            flag_shan = False
            try:
                if pox is None:
                    if self.cTP:
                        self.cTP = not self.cTP
                        if countryCode in ['ita', 'bra']:
                            flag_shan = True
                            service, pox = auto.getProxRequest25(None)
                        else:
                            flag_shan = True
                            service, pox = auto.getProxRequest24()
                    else:
                        self.cTP = not self.cTP
                        if countryCode in ['ita', 'bra']:
                            service, pox = auto.getProxRequest7(None)
                        else:
                            service, pox = auto.getProxRequest6(None)
                else:
                    time.sleep(1)


            except BaseException as e:
                print(e)
                if flag_shan:
                    getWite.sendWite()

                time.sleep(1)

        return service, pox

    def getTokenInfo(self, pox1, countryCode, userName, created_flag=None):
        portList = ['17100', '17101', '17102', '17103', '17104', '17105', '17106']

        if countryCode not in ['ita', 'bra']:
            try:
                manager.switch_to_next_node()
            except Exception as e:
                print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
            time.sleep(2)

        service = None
        co = None
        pox = {
            "http": "http://127.0.0.1:7897",
            "https": "http://127.0.0.1:7897"
        }
        finalPorx = "http://127.0.0.1:7897"
        # if True:
        if created_flag is not None:

            if pox1 is None:
                for i in range(5):
                    service, pox = self.getPox(countryCode)
                    # 测试ip
                    result = self.test_proxy_ip(pox)
                    print(result)
                    if result:
                        break
                    else:
                        time.sleep(1)
                pox.pop('ftp', None)
                finalPorx = pox['http']
            else:
                pox = pox1
                pox.pop('ftp', None)
                finalPorx = pox['http']

        rN = 0
        byte_data = userName.encode("utf-8")

        # MD5哈希
        md_hash = hashlib.md5(byte_data).hexdigest()
        print("MD5:", md_hash)
        # 2. 判断 Hash 是否相同，决定是否轮替浏览器
        if self.md5_hash != md_hash:
            # 不同的 Hash（新用户）：更新 hash 记录，并让端口计数器 +1 实现轮替
            self.md5_hash = md_hash
            self.cTN = self.cTN + 1
            self.cT = not self.cT  # 可以根据你的业务需求设置，比如新用户默认用某种状态
            print("检测到新用户，轮替至下一个浏览器端口...")
        else:
            # 相同的 Hash（老用户）：不增加 cTN，保持当前浏览器端口
            print("检测到相同用户，使用当前浏览器...")

        ctNum = self.cTN % len(portList)
        filenameFirst = portList[ctNum]
        user_data_path = get_user_data_dir(filenameFirst)
        if self.cT:

            if rN == 0:

                co = ChromiumOptions().set_proxy(finalPorx).set_paths(local_port=f'{filenameFirst}',
                                                                      user_data_path=user_data_path).set_browser_path(
                    get_browser_path())
                configure_chromium_options(co)
                co.incognito()

            else:

                co = ChromiumOptions().set_proxy(finalPorx).set_paths(local_port=f'{filenameFirst}',
                                                                      user_data_path=user_data_path).set_browser_path(get_browser_path())
                configure_chromium_options(co)
                co.incognito()


        else:

            if rN == 0:
                print('无代理edge')
                co = ChromiumOptions().set_proxy(finalPorx).set_paths(local_port=f'{filenameFirst}',
                                                                      user_data_path=user_data_path).set_browser_path(get_browser_path(prefer_edge=True))
                configure_chromium_options(co)

                co.set_argument('--inprivate')
            else:
                print('代理edge')
                co = ChromiumOptions().set_proxy(finalPorx).set_paths(local_port=f'{filenameFirst}',
                                                                      user_data_path=user_data_path).set_browser_path(get_browser_path(prefer_edge=True))
                configure_chromium_options(co)
                co.set_argument('--inprivate')

        page = ChromiumPage(addr_or_opts=co)
        page.set.cookies.clear()
        page.listen.start()

        page.set.window.max()
        token = None
        cf = None
        clientsource = None
        try:
            cL = ['che', 'aut', 'cze', 'nor', 'isl', 'prt', 'hrv', 'swe', 'hun', 'dnk', 'fin']
            iCodeList = ['sgp', 'cyp', 'can', 'chn', 'usa']
            clCode = random.choice(cL)
            ilCode = random.choice(iCodeList)
            cLl = random.choice(languageList)
            visaUrl = f'https://visa.vfsglobal.com/{ilCode}/{cLl}/{clCode}/login'
            page.get(visaUrl)

            time.sleep(10)
            body_ele = page.ele('tag:body', timeout=1)
            if body_ele:
                body_text = body_ele.text
                if body_text and '"code": "403201"' in body_text:
                    print("🚨 致命拦截：检测到 403201 错误，IP 被封禁或请求过于频繁！")
                    page.refresh()
                    time.sleep(3)
            listen_start_time = time.time()
            for packet in page.listen.steps(timeout=100):
                if time.time() - listen_start_time > 100:
                    print("🚨 监听总时长已超过 20 秒，触发全局强制阻断，跳出循环！")
                    break
                res_text = packet.request.headers

                try:
                    # 使用 .get() 安全地获取键值，避免抛出 KeyError
                    clientsource = res_text.get('clientsource')

                    # 检查 clientsource 是否不为 None 且不是空字符串
                    if clientsource:
                        print(packet.url)
                        print('clientsource', clientsource)

                        # 为了安全起见，这里也建议使用 .get()
                        ua = res_text.get('User-Agent', '')
                        sec = res_text.get('sec-ch-ua', '')

                        chromHeader['sec-ch-ua'] = sec
                        chromHeader['User-Agent'] = ua
                        break

                except Exception as e:
                    # 强烈建议把错误打印或记录下来，而不是用 pass 静默忽略
                    print(f"处理数据包时出错: {e}")

            check.passCfCode(page, visaUrl)
            if not page.ele('@formcontrolname=username', timeout=1):
                page.refresh()
                time.sleep(10)
                check.passCfCode(page, visaUrl)

            token = page.ele('@name=cf-turnstile-response').value
            time.sleep(2)
            cok = page.cookies()
            cf = dealCookies.delCf(cok)


        except BaseException as e:
            print(e)

        page.listen.stop()
        page.quit()
        del page  # 删除对象引用

        return token, cf, pox, clientsource

    def re_createdAccount(self, userName, password, mobilePhone, token, pox, countryCode, impersonateStr, headers,
                          clientsource, language, languageDetail, cok, iCode, accountId):
        print('createdAccount pox', pox)

        resp = dealApi.re_creatAccount(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                       clientsource, language, languageDetail, cok, None, iCode)
        print(resp.text)
        time.sleep(30)
        server = zmail.server(userName, password)
        mail = server.get_latest()
        i = 0
        activation_link = None
        for value in mail.values():

            if i == 1:
                html_content = value[0]
                soup = BeautifulSoup(html_content, 'html.parser')
                activation_link = soup.find('a', string='ActivateAccount')['href']
                print(activation_link)
                i = i + 1

            else:
                i = i + 1
        # 自动判断当前系统
        co = configure_chromium_options(
            ChromiumOptions().set_browser_path(get_browser_path())
        )
        page = ChromiumPage(addr_or_opts=co)
        if activation_link is not None:
            page.get(activation_link)
            time.sleep(80)
            page.close()

    def createdAccount(self, userName, password, mobilePhone, token, pox, countryCode, impersonateStr, headers,
                       clientsource, language, languageDetail, cok, iCode, accountId):
        print('createdAccount pox', pox)
        opt = None
        change_phone_flage = False
        if countryCode in ['deu', 'ita', 'bra']:
            if mobilePhone not in my_phone:
                change_phone_flage = True
                mobile_phone = None
                for i in range(5):
                    if mobile_phone is None:
                        try:
                            api = EoMsgAPI()
                            mobile_phone = api.get_phone()
                            print('获取的mobile_phone', mobile_phone)
                            if len(mobile_phone) == 11:
                                mobilePhone = mobile_phone
                        except BaseException as e:
                            print(e)

        if countryCode in ['ita', 'bra']:

            if iCode in ['chn']:
                resp = dealApi.creatAccountOpt(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                               clientsource, language, languageDetail, cok, iCode)
                print(resp.text)

                for i in range(3):
                    if opt is None:
                        opt = getOpt.getPhoneOpt(mobilePhone, False)

        if countryCode in ['ita', 'bra']:
            token, cok, pox, clientsource = self.getTokenInfo(pox, countryCode, userName)
            if clientsource is None or len(str(clientsource)) < 4:
                clientsource = self.default_sc
            else:
                self.default_sc = clientsource
        print(pox)
        resp = dealApi.creatAccount(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                    clientsource, language, languageDetail, cok, opt, iCode)
        print(resp.text)
        time.sleep(30)
        server = zmail.server(userName, password)
        mail = server.get_latest()
        i = 0
        activation_link = None
        for value in mail.values():

            if i == 1:
                html_content = value[0]
                soup = BeautifulSoup(html_content, 'html.parser')
                activation_link = soup.find('a', string='ActivateAccount')['href']
                print(activation_link)
                i = i + 1

            else:
                i = i + 1
        # 自动判断当前系统
        current_os = platform.system()

        # 根据系统配置不同的启动参数

        co = configure_chromium_options(
            ChromiumOptions().set_browser_path(get_browser_path())
        )
        co.incognito()
        page = ChromiumPage(addr_or_opts=co)
        if activation_link is not None:
            page.get(activation_link)

            if countryCode in ['ita', 'deu']:
                if iCode in ['chn']:
                    if change_phone_flage:
                        countryChnName = dictCountryName[countryCode]
                        thirdParty.editAccountRecord(countryChnName, userName, mobilePhone, accountId)
            check.passCfCode(page, activation_link)
            time.sleep(10)
            page.quit()
        # if current_os == 'Windows':
        #     browser_args = [
        #         '--disable-blink-features=AutomationControlled',
        #         # '--window-position=-32000,-32000'  # 💡 核心魔法：真实有头浏览器，但藏在屏幕外面！
        #     ]
        # else:  # Linux 系统
        #     browser_args = [
        #         '--disable-blink-features=AutomationControlled',
        #         '--no-sandbox',  # Linux root 必备
        #         '--disable-setuid-sandbox'  # Linux root 必备
        #     ]
        # with sync_playwright() as p:
        #     # 1. 启动浏览器
        #
        #     browser = p.chromium.launch(
        #         headless=False,
        #         args=browser_args
        #
        #     )
        #     context = browser.new_context(
        #         # proxy={"server": proxy_url},
        #         viewport={'width': 1920, 'height': 1080}
        #     )
        #
        #     # 注入隐藏指纹脚本
        #     context.add_init_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
        #     page = context.new_page()
        #     if activation_link is not None:
        #         page.goto(activation_link, wait_until="domcontentloaded", timeout=60000)
        #
        #         if countryCode in ['ita', 'deu']:
        #             if iCode in ['chn']:
        #                 if change_phone_flage:
        #                     countryChnName = dictCountryName[countryCode]
        #                     thirdParty.editAccountRecord(countryChnName, userName, mobilePhone, accountId)
        #         time.sleep(80)
        #         browser.close()

    def getCfP(self, cok, countryCode, listIp, proxies, urlName, userName):

        token, cf, proxies, clientsource = self.getTokenInfo(proxies, countryCode, userName)
        if clientsource is None or len(str(clientsource)) < 4:
            clientsource = self.default_sc
        else:
            self.default_sc = clientsource

        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cf

        else:
            cok = cok + cf

        return cok, proxies, chromHeader, clientsource

    def getCf(self, cok, countryCode, urlName, logUser):
        token, cf, proxies, clientsource = self.getTokenInfo(None, countryCode, logUser)
        if clientsource is None or len(str(clientsource)) < 4:
            clientsource = self.default_sc
        else:
            self.default_sc = clientsource
        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cf

        else:
            cok = cok + cf

        print('cok', cok)

        return cok, proxies, chromHeader, clientsource

    def getToken(self, countyCode, opt, userName, password, mobilePhone, iCode, accountId, proxies):
        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]
        lanDel = languageDetailDict[language]
        random_number = random.randint(0, len(clientsourceList) - 1)
        random_number_ps = random.randint(0, len(passworkList) - 1)
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number_im]
        print(impersonateStr)

        token = ''
        cf = None
        clientsource = None
        # 最多尝试3次获取token
        for retry_times in range(1, 4):
            if token and len(token) > 10:
                print(f"第{retry_times}次校验token有效，退出重试")
                break
            print(f"开始第{retry_times}次获取token")
            # token无效，重新获取
            token, cf, proxies, clientsource = self.getTokenInfo(proxies, countyCode, userName)
            if clientsource is None or len(str(clientsource)) < 4:
                clientsource = self.default_sc
            else:
                self.default_sc = clientsource
        if len(token) < 10:
            # for循环正常遍历完3次都没break，说明3次全部失败
            raise Exception("获取token连续3次失败，终止程序")
        print('proxies', proxies)
        r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt, proxies,
                                 token, userName, chromHeader, passworkList[random_number_ps])
        print(r.text)
        if "Sorry, you have been blocked" in r.text:
            print('Sorry, you have been blocked')
            time.sleep(40)
            r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt,
                                     proxies,
                                     token, userName, chromHeader, passworkList[random_number_ps])
            print(r.text)
            if "Sorry, you have been blocked" in r.text:
                print('Sorry, you have been blocked')
                time.sleep(40)
                r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt,
                                         proxies,
                                         token, userName, chromHeader, passworkList[random_number_ps])
                print(r.text)
                if "Sorry, you have been blocked" in r.text:
                    print('Sorry, you have been blocked')
                    time.sleep(40)
                    r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt,
                                             proxies,
                                             token, userName, chromHeader, passworkList[random_number_ps])
                    print(r.text)
        token = ''

        if 'Just a moment' in r.text:
            print('token获取有问题：', r.text)
            time.sleep(2)
            return None, None, None, None, None

        cok = ''
        cookie_dict = r.cookies.get_dict()
        for name, value in cookie_dict.items():
            cok = cok + name + "=" + value + "; "
        accessToken = json.loads(r.text)['accessToken']
        error = json.loads(r.text)['error']
        if error is not None:
            if '429' in r.text:
                print('请求太快了：', r.text)
                time.sleep(200)
                return None, None, None, None, None
            description = error['description']

            if 'Invalid Sender User' in description:
                print('Invalid Sender User', userName)
                token = ''
                for retry_times in range(1, 4):
                    if token and len(token) > 10:
                        print(f"第{retry_times}次校验token有效，退出重试")
                        break
                    print(f"开始第{retry_times}次获取token")
                    # token无效，重新获取
                    token, cf, proxies, clientsource = self.getTokenInfo(proxies, countyCode, userName)
                    if clientsource is None or len(str(clientsource)) < 4:
                        clientsource = self.default_sc
                    else:
                        self.default_sc = clientsource

                if len(token) < 10:
                    # for循环正常遍历完3次都没break，说明3次全部失败
                    raise Exception("获取token连续3次失败，终止程序")

                self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                    chromHeader, clientsourceList[random_number], language, lanDel, cf, iCode,
                                    accountId)
                return 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User'
            elif 'Account is inactive' in description:
                print('Account is inactive', userName)
                token = ''
                for retry_times in range(1, 4):
                    if token and len(token) > 10:
                        print(f"第{retry_times}次校验token有效，退出重试")
                        break
                    print(f"开始第{retry_times}次获取token")
                    # token无效，重新获取
                    token, cf, proxies, clientsource = self.getTokenInfo(proxies, countyCode, userName)
                    if clientsource is None or len(str(clientsource)) < 4:
                        clientsource = self.default_sc
                    else:
                        self.default_sc = clientsource

                if len(token) < 10:
                    # for循环正常遍历完3次都没break，说明3次全部失败
                    raise Exception("获取token连续3次失败，终止程序")
                self.re_createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                       chromHeader, clientsourceList[random_number], language, lanDel, cf, iCode,
                                       accountId)
                return None, None, None, None, None
            elif 'Invalid Logins' in description:
                print('Invalid Sender User', userName)
                token = ''
                for retry_times in range(1, 4):
                    if token and len(token) > 10:
                        print(f"第{retry_times}次校验token有效，退出重试")
                        break
                    print(f"开始第{retry_times}次获取token")
                    # token无效，重新获取
                    token, cf, proxies, clientsource = self.getTokenInfo(proxies, countyCode, userName)
                    if clientsource is None or len(str(clientsource)) < 4:
                        clientsource = self.default_sc
                    else:
                        self.default_sc = clientsource

                if len(token) < 10:
                    # for循环正常遍历完3次都没break，说明3次全部失败
                    raise Exception("获取token连续3次失败，终止程序")

                self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                    chromHeader, clientsourceList[random_number], language, lanDel, cf, iCode,
                                    accountId)
                return 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User'

            else:
                print(f'遇到其他类型的登录错误: {description}')
                return None, None, None, None, None

        else:
            if 'cf_clearance' not in cok:
                cf = dealCookies.delCfF(cf)
                cok = cok + cf
            if accessToken is None:
                return 'success', cok, chromHeader, proxies, clientsource
            return accessToken, cok, chromHeader, proxies, clientsource


if __name__ == '__main__':
    getTokenClass = getTokenClass()
    getTokenClass.getCf(None)

    # getTokenClass = getTokenClass()
    # opt = None
    # # opt = '254584'
    # logUser = 'chen13418886169@163.com'
    # password = 'URBDSJJOBPYYVKQX'
    # mobilePhone = '19166329116'
    # accessToken, cok = getTokenClass.getToken('aut', opt, logUser)
    # if accessToken is not None:
    #     if cok is not None:
    #         try:
    #             thirdParty.sendToken(accessToken, logUser, cok, '奥地利', password, mobilePhone)
    #         except Exception as e:
    #             print(e)









