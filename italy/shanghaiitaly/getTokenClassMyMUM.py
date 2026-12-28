from DrissionPage import ChromiumPage, ChromiumOptions

from curl_cffi import requests
import json
from porxClass import porxClass
from thirdParty import thirdParty
thirdParty = thirdParty()
import traceback
from geiTX import My531ApiClient
myc = My531ApiClient()
auto = porxClass()
import hashlib
from bs4 import BeautifulSoup
from checkTime import checkTime

ct = checkTime()
from checkCode import checkCode
from EoMsgAPI import EoMsgAPI
check = checkCode()
from dealCookies import dealCookies

dealCookies = dealCookies()
from dealApi import dealApi

dealApi = dealApi()
import zmail
from getOpt import getOpt
import time
import random
from getWite import getWite
getWite = getWite()
getOpt = getOpt()
from FeihuAPI import FeihuAPI

API_KEY = "pP0QkMJJnDMBomWD"
API_SECRET = "Oxh0bu5ci49ahXC1zd3e43k48V7h1PVF"

# 实例化 API 类
HHapi = FeihuAPI(api_key=API_KEY, api_secret=API_SECRET)
languageList = ['en', 'zh']
languageDetailDict = {
    'en': 'en-US',
    'zh': 'zh-CN',

}
dictCountryName = {
    'deu': '德国',
    'ita': '意大利',
    'bra': '巴西',
            }
my_phone = ct.get_my_phone()
arrimpersonate = ct.getArrimpersonate()
clientsourceList = ct.getClientsourceList()
passworkList = [
    'k6jrSbaGwzUm1QX81UB4e+9V2/qwqyTzkaLXA/xk3bm/vb1PvIpkOXxekKdFe+jflijUMAw2oeCwstFDSNsL9gMpHh6F9hexWbFRjCB//7fUahQcBC+VAaQFPf4Xrv164IbS2LkHS/8SC2BMdJ2jKipbl/iJ5jUoFvsXdoH+H9udPh3EU6LA0Oh86ySuv7c9NSLvAg9G02dT++iwnf2n9I07Bdx2loz3CC1+Pc7ZfmXt72+cpB6kgX0mlWtbcyuPkuNZXZCzymDm9Il16NuPxi7NRRqQPpsy6+XXWbtxqnt0GsolKezIOFVmWonNGXR1VTsLLS415exkv8YhShIYVA==',
    'EySJp4QZnUKRJwBkv4h8k/4HtWOtYP7cFix1uNw5z1D4fSUESo+Zo7Upd687oJe3iCKZVlI98/juj4WMIfV/qx3dRO7SjlIX2LFuki+Y8wma9uEiRXM5/JyVsKF+bfUi0SQ5iQ4fNkgpXsZkDweS6RfXX9Wr8amtToofgfbkqH5BiAfFM5j+tHQ4O5IILUScLNeuHx+oS6vN1+uT4tRioMLSMSxoC51xOnASNt1/RGKuW25pGSrepAnE5feZLjM/A3H4s+djA+1GvEqRAxc8a5QHwyYH9paDKFcxFuFrU/jFk3+ziCqskjeWFoWhwWzas78aRoPmul1NUIG2PW1JrQ=='
]
tagList = []
chromHeader = {
    'sec-ch-ua': '"Not;A=Brand";v="24", "Microsoft Edge";v="140", "Chromium";v="140"',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0',
}

tokenKey = 'asp_1f55e11a34cad2a862a34546f594e1a1bc6b797c4a9b6818'
set_flag = True
class getTokenClass:
    def __init__(self):
        self.get_browser()
        self.cT = False
        self.cTP = True
        self.cTN = 0
        self.md5_hash = 'None'
        self.default_sc = 'LqgQnhnWw5AVHrZY4lUivGxmZ3cmKTnzE+SXYNKzYwRMU4qnGFl7sneV0ToXAa6MY/X+s5BIUxmKBTwssHME4TLnJosaxYAEhU5GO1+bNmk116zhmE/6yesJsneyZa/9TmALu5dlnKG/SAnelrrYI6W1SJ7R8cDs9iuZAbRlnmn95hhvYUm9CjPYcUOgwMp1aQDwVRTYY0NaI5ca81Z1/MgkEQTA4LkkV5M4IbnG8fiVhSrhHhLADamaW3quc0PilxKjtarEryqcotnfZmdmOfXVJjtLlljh+V75acEkJGpA9P0axuhAc+YFZUU4TvkzPRYrY7Vmj7vbRa8jzDT9vQ=='


    def getPox(self, countryCode):
        pox = None
        service = None

        for i in range(5):
            flag_shan = False
            try:
                if pox is None:
                    # if False:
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
                            # service, pox = auto.getProxRequest33(None)
                            # service, pox = auto.getProxRequest24()
                else:
                    time.sleep(1)


            except BaseException as e:
                traceback.print_exc()
                if flag_shan:
                    getWite.sendWite()

                time.sleep(1)

        return service, pox

    def get_browser(self):
        url = "http://127.0.0.1:50326/api/browser/list?pageSize=200"
        headers = {
            "Authorization": f"Bearer {tokenKey}",
            "Content-Type": "application/json"
        }


        response = requests.get(url, headers=headers).json()
        # print(response)
        tagListInfo = response['data']['list']
        for i in tagListInfo:
            envId = tagList.append(i['envId'])
            if envId is not None:
                tagList.append(envId)
        tagList.reverse()
        print(tagList)

    def create_browser(self, evId, portNum):
        url = "http://127.0.0.1:50326/api/browser/start"
        headers = {
            "Authorization": f"Bearer {tokenKey}",
            "Content-Type": "application/json"
        }
        data = {
            "envId": evId,
            "args": ["--incognito"],
            # "args": ["--headless", "--incognito"],
            "port": portNum,
        }

        return requests.post(url, headers=headers, json=data).json()

    def update_browser(self, evId, ip, port ):
        cL = ['che', 'aut', 'cze', 'nor', 'isl', 'prt', 'hrv', 'swe', 'hun', 'dnk', 'fin']
        iCodeList = ['sgp', 'cyp', 'can', 'chn']
        clCode = random.choice(cL)
        ilCode = random.choice(iCodeList)
        cLl = random.choice(languageList)
        visa_url = f'https://visa.vfsglobal.com/{ilCode}/{cLl}/{clCode}/login'
        url = "http://127.0.0.1:50326/api/browser/update"
        headers = {
            "Authorization": f"Bearer {tokenKey}",
            "Content-Type": "application/json"
        }
        data = {
            "browserName": "可用2",
            "envId": evId,
            "proxy": {
                "protocol": "http",
                "host": ip,
                "port": int(port),
                # "proxyId": 2054182
            },
            "startInfo": {
                "startPage": {
                    "mode": "custom",
                    "value": [
                        visa_url
                    ]
                },
                "otherConfig": {
                    "openConfigPage": False,
                    "checkPage": False,
                    "extensionTab": False
                }
            }


        }

        response = requests.post(url, headers=headers, json=data)
        print(response.text)
        return visa_url

    def test_proxy_ip(self, prox):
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

    def getTokenInfo(self, pox, countryCode, userName):


        byte_data = userName.encode("utf-8")

        # MD5哈希
        md_hash = hashlib.md5(byte_data).hexdigest()
        print("MD5:", md_hash)
        # 2. 判断 Hash 是否相同，决定是否轮替浏览器
        if self.md5_hash != md_hash:
            # 不同的 Hash（新用户）：更新 hash 记录，并让端口计数器 +1 实现轮替
            self.md5_hash = md_hash
            self.cTN = self.cTN + 1

            print("检测到新用户，轮替至下一个浏览器端口...")
        else:
            # 相同的 Hash（老用户）：不增加 cTN，保持当前浏览器端口
            print("检测到相同用户，使用当前浏览器...")

        portList = [19210, 19301]
        ctNum = self.cTN % len(portList)

        portNum = portList[ctNum]


        cNum = self.cTN % len(tagList)
        # self.cTN = self.cTN + 1
        tKey = tagList[cNum]
        service = None
        co = None
        finalPorx = None
        if pox is None:
            for i in range(5):
                service, pox = self.getPox(countryCode)
                # 测试ip
                result = self.test_proxy_ip(pox)
                print(result)
                if result:
                    break
                else:
                    time.sleep(1)
            finalPorx = pox['http']
        else:
            finalPorx = pox['http']
        debug_port = f'127.0.0.1:{portNum}'
        listipox = finalPorx.split('http://')[1]
        listipox = str(listipox).split(':')
        visa_url = self.update_browser(tKey, listipox[0], listipox[1])
        time.sleep(1)



        result = self.create_browser(tKey, portNum)
        webdriver = result['data']['driver']
        co = ChromiumOptions()
        co.set_browser_path(webdriver)
        co.set_address(debug_port)

        page = ChromiumPage(addr_or_opts=co)
        page.listen.start()
        time.sleep(1)
        page.set.window.max()
        token = None
        cf = None
        clientsource = None
        try:
            time.sleep(5)


            # 获取当前url
            current_url = page.url

            # 校验：url为空 或者 字符串长度小于5
            if 'chrome://newtab/' in current_url :
                print("路径异常")
                page.get(visa_url)
            else:
                print("路径正常")

            health_status = check.check_page_health(page)

            if health_status == 'proxy_error' or health_status == 'server_error':
                # 代理挂了或者服务器炸了，刷新也没用，直接跳出，让外层代码换个代理重试
                print("🛑 页面存在致命错误，终止当前 CF 破解循环，准备更换代理或重试...")
                raise ValueError("页面存在致命错误，终止当前 CF 破解循环，准备更换代理或重试")

            elif health_status in  ['session_error', 'banned_error']:
                # 会话过期了，还可以抢救一下，重新加载目标网址
                print("🔄 尝试重新加载目标网址恢复会话...")
                page.get(visa_url)
                page.wait.load_start()

            if check.handle_stuck_loader(page):
                print("🔄 刚才因 Loader 卡死执行了刷新，重新开始本轮探测...")

            for packet in page.listen.steps(timeout=60):
                res_text = packet.request.headers
                try:
                    if res_text['clientsource'] is not None and res_text['clientsource'] != "":
                        print(packet.url)
                        clientsource = res_text['clientsource']
                        print('clientsource', clientsource)
                        ua = res_text['User-Agent']
                        sec = res_text['sec-ch-ua']
                        chromHeader['sec-ch-ua'] = sec
                        chromHeader['User-Agent'] = ua
                        break
                except BaseException as e:
                    pass
            time.sleep(10)
            check.passCfCode(page, visa_url)
            if not page.ele('@formcontrolname=username', timeout=1):
                page.get(visa_url)
                time.sleep(10)
                check.passCfCode(page, visa_url)
            token = page.ele('@name=cf-turnstile-response').value
            print('token', token)
            time.sleep(2)
            cok = page.cookies()
            cf = dealCookies.delCf(cok)
            print('cf', cf)

        except BaseException as e:
            traceback.print_exc()

        page.listen.stop()

        page.quit()
        del page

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
        finalPorx = pox['http']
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
        if set_flag:
            co = ChromiumOptions().set_browser_path(
                r'C:\Program Files\Google\Chrome\Application\chrome.exe').set_proxy(finalPorx)
        else:
            co = ChromiumOptions().set_browser_path(
                r'C:\Program Files\Google\Chrome\Application\chrome.exe')
        page = ChromiumPage(addr_or_opts=co)
        if activation_link is not None:
            page.get(activation_link)
            check.passCfCode(page, activation_link)
            page.close()
    def createdAccount(self, userName, password, mobilePhone, token, pox, countryCode, impersonateStr, headers,
                       clientsource, language, languageDetail, cok, accountId, iCode):
        print('createdAccount userName', userName)

        opt = None
        change_phone_flage = False
        huhu_flag = False
        if countryCode in ['deu', 'ita', 'bra']:
            if mobilePhone not in my_phone:
                change_phone_flage = True
                mobile_phone = None
                for i in range(3):
                    if mobile_phone is None:

                        # if False:
                        if self.cT:
                            self.cT = not self.cT
                            try:
                                if set_flag:
                                    api = EoMsgAPI(poxrix=None, timeout=15)
                                    mobile_phone = api.get_phone()
                                    print('获取的mobile_phone', mobile_phone)
                                    if len(mobile_phone) == 11:
                                        mobilePhone = mobile_phone
                                else:
                                    api = EoMsgAPI()
                                    mobile_phone = api.get_phone()
                                    print('获取的mobile_phone', mobile_phone)
                                    if len(mobile_phone) == 11:
                                        mobilePhone = mobile_phone


                            except BaseException as e:
                                traceback.print_exc()
                        else:
                            self.cT = not self.cT
                            try:
                                if set_flag:
                                    api = EoMsgAPI(poxrix=None, timeout=15)
                                    mobile_phone = api.get_phone()
                                    print('获取的mobile_phone', mobile_phone)
                                    if len(mobile_phone) == 11:
                                        mobilePhone = mobile_phone
                                else:
                                    api = EoMsgAPI()
                                    mobile_phone = api.get_phone()
                                    print('获取的mobile_phone', mobile_phone)
                                    if len(mobile_phone) == 11:
                                        mobilePhone = mobile_phone
                            except BaseException as e:
                                traceback.print_exc()
                            # try:
                            #     huhu_flag = True
                            #
                            #     PROJECT_ID = 10503  # 替换为您要测试的具体项目ID (1382仅为示例)
                            #     phone_data = HHapi.get_phone(pid=PROJECT_ID)
                            #     order_id = phone_data.get("order_id")
                            #     mobile_phone = phone_data.get("phone")
                            #     HHapi.cancel_recv(order_id)
                            #     print(f"✅ 取号成功！手机号: {mobile_phone} (订单号: {order_id})\n")
                            #
                            #     if len(mobile_phone) == 11:
                            #         mobilePhone = mobile_phone
                            # except BaseException as e:
                            #     traceback.print_exc()


                    else:
                        time.sleep(2)

        if countryCode in ['ita', 'bra']:
            order_id = None
            if huhu_flag:
                try:
                    PROJECT_ID = 10503  # 替换为您要测试的具体项目ID (1382仅为示例)

                    time.sleep(2)
                    phone = None
                    if not isinstance(mobilePhone, str):
                        phone = str(mobilePhone)
                    phone_data = HHapi.get_phone(pid=PROJECT_ID, phone=phone)
                    order_id = phone_data.get("order_id")

                    print(f"✅ 取号成功！手机号: (订单号: {order_id})\n")

                except BaseException as e:
                    print(e)


            if True:
                resp = dealApi.creatAccountOpt(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                               clientsource, language, languageDetail, cok, iCode)
                print(resp.text)

                for i in range(3):
                    if opt is None:
                        if set_flag:
                            opt = getOpt.getPhoneOpt(mobilePhone, False, pox, order_id)
                        else:
                            opt = getOpt.getPhoneOpt(mobilePhone, False, None, order_id)



        resp = dealApi.creatAccount(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                    clientsource, language, languageDetail, cok, opt, iCode)
        print(resp.text)
        time.sleep(15)
        server = zmail.server(userName, password)
        mail = server.get_latest()
        i = 0
        activation_link = None
        finalPorx = pox['http']
        for value in mail.values():

            if i == 1:
                html_content = value[0]
                soup = BeautifulSoup(html_content, 'html.parser')
                activation_link = soup.find('a', string='ActivateAccount')['href']
                print(activation_link)
                i = i + 1

            else:
                i = i + 1
        # service = pox['http']
        if set_flag:
            co = ChromiumOptions().set_browser_path(
                r'C:\Program Files\Google\Chrome\Application\chrome.exe').set_proxy(finalPorx)
        else:
            co = ChromiumOptions().set_browser_path(
                r'C:\Program Files\Google\Chrome\Application\chrome.exe')


        page = ChromiumPage(addr_or_opts=co)
        if activation_link is not None:
            page.get(activation_link)
            if countryCode in ['ita', 'deu']:
                if True:
                    if change_phone_flage:
                        countryChnName = dictCountryName[countryCode]
                        thirdParty.editAccountRecord(countryChnName, userName, mobilePhone, accountId)
            check.passCfCode(page, activation_link)


        time.sleep(10)
        page.quit()
        return mobilePhone



    def getCfP(self, cok, countryCode, listIp, proxies, urlName, logUser):

        token, cf, proxies, clientsource = self.getTokenInfo(proxies, countryCode, logUser)

        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cf

        else:
            cok = cok + cf

        return cok, proxies, chromHeader, clientsource



    def getCf(self, cok, countryCode, urlName, userName):
        token, cf, proxies, clientsource = self.getTokenInfo(None, countryCode, userName)

        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cf

        else:
            cok = cok + cf

        print('cok', cok)

        return cok, proxies, chromHeader, clientsource

    def update_request_params(self, pox=None):

        random_number = random.randint(0, len(clientsourceList) - 1)
        clientsource = clientsourceList[random_number]

        random_number = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number]

        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]

        return pox, clientsource, impersonateStr, language

    def getToken(self, countyCode, opt, userName, password, mobilePhone, iCode, accountId, proxies, order_id):
        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]
        lanDel = languageDetailDict[language]
        random_number = random.randint(0, len(clientsourceList) - 1)
        random_number_ps = random.randint(0, len(passworkList) - 1)
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number_im]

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
        if order_id is None:
            try:
                # 校验order_id的状态

                PROJECT_ID = 10503  # 替换为您要测试的具体项目ID (1382仅为示例)

                time.sleep(2)
                phone = None
                if not isinstance(mobilePhone, str):
                    phone = str(mobilePhone)
                phone_data = HHapi.get_phone(pid=PROJECT_ID, phone=phone)
                order_id = phone_data.get("order_id")

                print(f"✅ 取号成功！手机号: (订单号: {order_id})\n")

            except BaseException as e:
                print(e)
        r = None
        errSleeptimeNum = 30
        forNum = 3
        for i in range(forNum):

            try:
                r = dealApi.method_login(cf, clientsource, countyCode, 'chn', impersonateStr, lanDel, language, opt,
                                         proxies, token, userName, chromHeader, passworkList[random_number_ps])

                if "You are being rate limited" in r.text:
                    print('You are being rate limited')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    proxies, clientsource, impersonateStr, language = self.update_request_params(
                        proxies)
                    continue

                if "Sorry, you have been blocked" in r.text:
                    print('Sorry, you have been blocked')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    proxies, clientsource, impersonateStr, language = self.update_request_params(
                        proxies)
                    continue

            except BaseException as e:
                traceback.print_exc()
                time.sleep(errSleeptimeNum)
                if i == forNum - 1:
                    continue
                proxies, clientsource, impersonateStr, language = self.update_request_params(
                    proxies)
                continue

            break

        print(r.text)
        if 'Invalid request' in r.text:
            print('请求出错了Invalid request：', r.text)
            time.sleep(200)
            return None, None, None, None, None, order_id, mobilePhone
        if '429' in r.text:
            print('请求太快了：', r.text)
            time.sleep(200)
            return None, None, None, None, None, order_id, mobilePhone

        if 'Just a moment' in r.text:
            print('token获取有问题：', r.text)
            time.sleep(2)
            return None, None, None, None, None, order_id, mobilePhone

        cok = ''
        cookie_dict = r.cookies.get_dict()
        for name, value in cookie_dict.items():
            cok = cok + name + "=" + value + "; "
        accessToken = json.loads(r.text)['accessToken']
        error = json.loads(r.text)['error']
        if error is not None:
            description = error['description']

            if 'Invalid Sender User' in description:
                print('Invalid Sender User', userName)
                token = ''

                # 最多尝试3次获取token
                for retry_times in range(1, 4):
                    if token and len(token) > 10:
                        print(f"第{retry_times}次校验token有效，退出重试")
                        break
                    print(f"开始第{retry_times}次获取token")
                    # token无效，重新获取
                    token, cf, proxies, clientsource = self.getTokenInfo(None, countyCode, userName)
                    if clientsource is None or len(str(clientsource)) < 4:
                        clientsource = self.default_sc
                    else:
                        self.default_sc = clientsource
                if len(token) < 10:
                    # for循环正常遍历完3次都没break，说明3次全部失败
                    raise Exception("获取token连续3次失败，终止程序")
                mobilePhone = self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                    chromHeader, clientsourceList[random_number], language, lanDel, cf, accountId,
                                    iCode)
                return 'Invalid Sender User',None, None, None, None, order_id, mobilePhone


            elif 'Account is inactive' in description:
                print('Account is inactive', userName)
                token = ''
                # 最多尝试3次获取token
                for retry_times in range(1, 4):
                    if token and len(token) > 10:
                        print(f"第{retry_times}次校验token有效，退出重试")
                        break
                    print(f"开始第{retry_times}次获取token")
                    # token无效，重新获取
                    token, cf, proxies, clientsource = self.getTokenInfo(None, countyCode, userName)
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
                return None, None, None, None, None, order_id, mobilePhone

            else:
                print(f'遇到其他类型的登录错误: {description}')
                return None, None, None, None, None, order_id, mobilePhone

        else:
            if 'cf_clearance' not in cok:
                cf = dealCookies.delCfF(cf)
                cok = cok + cf
            if accessToken is None:
                return 'success', cok, chromHeader, proxies, clientsource, order_id, mobilePhone
            return accessToken, cok, chromHeader, proxies, clientsource, order_id, mobilePhone

if __name__ == '__main__':
    from thirdParty import thirdParty

    thirdParty = thirdParty()

    getTokenClass = getTokenClass()
    getTokenClass.get_browser()
    # getTokenClass.get_browser()
    # res = getTokenClass.create_browser(184842, 15842)
    # print(res)
    # driver = res['data']['driver']
    # print(driver)
    # service, pox = auto.getProxRequest6(None)
    # finalPorx = pox['http']
    # listipox = finalPorx.split('http://')[1]
    # listipox = str(listipox).split(':')
    # getTokenClass.update_browser(184569, listipox[0], listipox[1])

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
    #             traceback.print_exc()









