import tempfile  # 用于创建临时随机目录
import shutil
from ruyipage import FirefoxPage, FirefoxOptions
from curl_cffi import requests
import json
from porxClass import porxClass
import traceback

auto = porxClass()

from bs4 import BeautifulSoup
from checkTime import checkTime

ct = checkTime()
from checkCodeR import checkCode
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
from DrissionPage import ChromiumPage, ChromiumOptions
getOpt = getOpt()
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
class getTokenClass:
    def __init__(self):
        self.get_browser()
        self.cT = True
        self.cTP = True
        self.cTN = 0

    def getPox(self, countryCode):
        pox = None
        service = None
        for i in range(5):
            try:
                if pox is None:
                    if self.cTP:
                        self.cTP = not self.cTP
                        if countryCode in ['ita', 'bra']:
                            service, pox = auto.getProxRequest25(None)
                        else:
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
                time.sleep(1)

        return service, pox

    def get_browser(self):
        url = "http://127.0.0.1:50326/api/browser/list?pageSize=100"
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
        # tagList.reverse()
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
            # "args": ["--headless"],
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
                # "proxyId": 90219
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

    def getTokenInfo(self, pox, countryCode):
        # ---------------- 1. 随机端口与阅后即焚目录 ----------------
        # 不再使用固定的 11 个目录！每次都生成随机端口 (避开常用端口)
        random_port = str(random.randint(20000, 50000))

        # 创建一个绝对干净的系统级临时目录作为本次的 user_dir
        temp_user_dir = tempfile.mkdtemp(prefix="ruyi_profile_")
        print(f"📁 建立一次性隔离环境: {temp_user_dir}")

        finalPorx = None
        if pox is None:
            service, pox = self.getPox(countryCode)
            print('获取新IP了')
            finalPorx = pox['http']
        else:
            finalPorx = pox['http']

        print('🌐 当前使用代理:', finalPorx)

        # ---------------- 2. 浏览器配置 ----------------
        firefox_path = r'D:\workspace\pythonProject\search\firefox\firefox.exe'

        fo = FirefoxOptions()
        fo.set_port(random_port) \
            .set_user_dir(temp_user_dir) \
            .set_browser_path(firefox_path)

        if finalPorx:
            fo.set_proxy(finalPorx)

        # ---------------- 3. 初始化与监听 ----------------
        page = FirefoxPage(addr_or_opts=fo)
        page.listen.start('visa.vfsglobal.com')
        time.sleep(1)

        token, cf, clientsource = None, None, None

        try:
            cL = ['che', 'aut', 'cze', 'nor', 'isl', 'prt', 'hrv', 'swe', 'hun', 'dnk', 'fin']
            iCodeList = ['sgp', 'cyp', 'can', 'chn']

            target_url = f'https://visa.vfsglobal.com/{random.choice(iCodeList)}/{random.choice(languageList)}/{random.choice(cL)}/login'
            page.get(target_url)
            time.sleep(2)
            page.listen.wait(timeout=100)


            # ---------------- 4. 提取信息 ----------------
            for packet in page.listen.steps:
                try:
                    req_headers = packet.request.headers if hasattr(packet.request, 'headers') else packet.request.get(
                        'headers', [])
                    if not req_headers:
                        continue

                    headers_lower = {}
                    if isinstance(req_headers, list):
                        for item in req_headers:
                            if isinstance(item, dict):
                                k = item.get('name', '')
                                v = item.get('value', '')
                                if isinstance(v, dict): v = v.get('value', '')
                                headers_lower[str(k).lower()] = v
                    elif isinstance(req_headers, dict):
                        headers_lower = {str(k).lower(): v for k, v in req_headers.items()}

                    client_src = headers_lower.get('clientsource')
                    if client_src:
                        clientsource = client_src
                        chromHeader['sec-ch-ua'] = headers_lower.get('sec-ch-ua', '')
                        chromHeader['User-Agent'] = headers_lower.get('user-agent', '')
                        break
                except Exception as e:
                    # 静默处理单个包的解析错误
                    traceback.print_exc()

            # ---------------- 5. CF 验证 ----------------
            check.passCfCode(page, target_url)
            if not page.ele('@formcontrolname=username', timeout=3):
                page.refresh()
                time.sleep(5)
                check.passCfCode(page, target_url)

            token_ele = page.ele('@name=cf-turnstile-response')
            if token_ele:
                token = token_ele.value

            time.sleep(2)
            cf = dealCookies.delCf(page.cookies)

        except Exception as e:
            print(f"❌ 主逻辑异常: {e}")
            traceback.print_exc()

        finally:
            # ---------------- 6. 销毁罪证 (最重要的一步) ----------------
            page.listen.stop()
            page.quit()

            # 等待 1 秒，确保火狐进程完全释放文件占用
            time.sleep(1)
            try:
                # 强制删除刚才创建的临时目录，做到“雁过无痕”
                shutil.rmtree(temp_user_dir, ignore_errors=True)
                print("🔥 已销毁一次性环境，确保无历史关联")
            except Exception as e:
                print(f"⚠️ 清理临时目录失败: {e}")

        return token, cf, pox, clientsource

    def createdAccount(self, userName, password, mobilePhone, token, pox, countryCode, impersonateStr, headers,
                       clientsource, language, languageDetail, cok, accountId):

        opt = None
        change_phone_flage = False
        if countryCode in ['deu', 'ita', 'bra']:
            if mobilePhone not in my_phone:
                change_phone_flage = True
                mobile_phone = None
                for i in range(5):
                    if mobile_phone is None:
                        try:
                            api = EoMsgAPI(user="13692282825", password="vISA1288@")
                            mobile_phone = api.get_phone()
                            print('获取的mobile_phone', mobile_phone)
                            if len(mobile_phone) == 11:
                                mobilePhone = mobile_phone
                        except BaseException as e:
                            print(e)

        if countryCode in ['ita', 'bra']:

            if True:
                resp = dealApi.creatAccountOpt(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                               clientsource, language, languageDetail, cok)
                print(resp.text)

                for i in range(3):
                    if opt is None:
                        opt = getOpt.getPhoneOpt(mobilePhone, False)

        resp = dealApi.creatAccount(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                    clientsource, language, languageDetail, cok, opt)
        print(resp.text)
        time.sleep(15)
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
        # service = pox['http']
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

        time.sleep(80)
        page.quit()



    def getCfP(self, cok, countryCode, listIp, proxies, urlName):

        token, cf, proxies, clientsource = self.getTokenInfo(proxies, countryCode)

        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cf

        else:
            cok = cok + cf

        return cok, proxies, chromHeader, clientsource



    def getCf(self, cok, countryCode, urlName):
        token, cf, proxies, clientsource = self.getTokenInfo(None, countryCode)

        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cf

        else:
            cok = cok + cf

        print('cok', cok)

        return cok, proxies, chromHeader, clientsource

    def getToken(self, countyCode, opt, userName, password, mobilePhone, accountId, proxies):
        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]
        lanDel = languageDetailDict[language]
        random_number = random.randint(0, len(clientsourceList) - 1)
        random_number_ps = random.randint(0, len(passworkList) - 1)
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number_im]

        token, cf, proxies, clientsource = self.getTokenInfo(proxies, countyCode)
        r = dealApi.method_login(cf, clientsource, countyCode, 'chn', impersonateStr, lanDel, language, opt, proxies, token, userName, chromHeader, passworkList[random_number_ps])


        print(r.text)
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

                if 'Invalid Sender User' in description:
                    print('Invalid Sender User', userName)
                    token, cf, proxies, clientsource = self.getTokenInfo(None, countyCode)

                    self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                        chromHeader, clientsourceList[random_number], language, lanDel, cf, accountId)
                    return 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User'

        # ---------------------------------------------------
        # cracker = TlsV1Cracker(
        #     user_token=USER_TOKEN,
        #     debug=True,
        #     url=url,
        #     method="POST",
        #     headers=headers,
        #     data=data,
        #     proxy=proxy,
        #     http2=True,
        # )
        # ret = cracker.crack()
        # data_data_str = ret['data']
        # data_dict = json.loads(data_data_str)
        # accessToken = data_dict['accessToken']
        # cok = ret['cookies']
        if 'cf_clearance' not in cok:
            cf = dealCookies.delCfF(cf)
            cok = cok + cf

        return accessToken, cok, chromHeader, proxies, clientsource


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
    #             print(e)









