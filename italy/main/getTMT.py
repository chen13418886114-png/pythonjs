from DrissionPage import ChromiumPage, ChromiumOptions

from pynocaptcha import CloudFlareCracker, TlsV1Cracker
from curl_cffi import requests
import json
from porxClass import porxClass
import time
from EoMsgAPI import EoMsgAPI
auto = porxClass()
import random
from bs4 import BeautifulSoup
from checkTime import checkTime

ct = checkTime()
from checkCodeR import checkCode

check = checkCode()
from dealCookiesR import dealCookies

dealCookies = dealCookies()
from dealApi import dealApi

dealApi = dealApi()
import zmail
from getOpt_beiyong import getOpt

getOpt = getOpt()
from thirdParty import thirdParty

thirdParty = thirdParty()
languageList = ['en', 'zh']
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
    'k6jrSbaGwzUm1QX81UB4e+9V2/qwqyTzkaLXA/xk3bm/vb1PvIpkOXxekKdFe+jflijUMAw2oeCwstFDSNsL9gMpHh6F9hexWbFRjCB//7fUahQcBC+VAaQFPf4Xrv164IbS2LkHS/8SC2BMdJ2jKipbl/iJ5jUoFvsXdoH+H9udPh3EU6LA0Oh86ySuv7c9NSLvAg9G02dT++iwnf2n9I07Bdx2loz3CC1+Pc7ZfmXt72+cpB6kgX0mlWtbcyuPkuNZXZCzymDm9Il16NuPxi7NRRqQPpsy6+XXWbtxqnt0GsolKezIOFVmWonNGXR1VTsLLS415exkv8YhShIYVA==',
    'EySJp4QZnUKRJwBkv4h8k/4HtWOtYP7cFix1uNw5z1D4fSUESo+Zo7Upd687oJe3iCKZVlI98/juj4WMIfV/qx3dRO7SjlIX2LFuki+Y8wma9uEiRXM5/JyVsKF+bfUi0SQ5iQ4fNkgpXsZkDweS6RfXX9Wr8amtToofgfbkqH5BiAfFM5j+tHQ4O5IILUScLNeuHx+oS6vN1+uT4tRioMLSMSxoC51xOnASNt1/RGKuW25pGSrepAnE5feZLjM/A3H4s+djA+1GvEqRAxc8a5QHwyYH9paDKFcxFuFrU/jFk3+ziCqskjeWFoWhwWzas78aRoPmul1NUIG2PW1JrQ=='
]

chromHeader = {
    'sec-ch-ua': '"Not;A=Brand";v="24", "Microsoft Edge";v="140", "Chromium";v="140"',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0',
}


tokenKey = 'asp_1f55e11a34cad2a862a34546f594e1a1bc6b797c4a9b6818'
tagList = []

class getTokenClass:
    def __init__(self):


        self.get_browser()
        self.cT = True
        self.cTN = 0
        self.cTIP = 0
        self.cTP = False


    def get_browser(self):
        url = "http://127.0.0.1:50326/api/browser/list?pageSize=60"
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

            # "args": ["--incognito"],
            # "args": ["--headless"],
            "port": portNum,
        }

        return requests.post(url, headers=headers, json=data).json()



    def update_browser(self, evId, ip, port, userN, passP ):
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
                "username": userN,
                "password": passP,
                # "proxyId": 90219
            },

        }

        response = requests.post(url, headers=headers, json=data)
        print(response.text)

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


            except BaseException as e:
                print(e)

        return service, pox
    def getTokenInfo(self, pox, countryCode):

        portList = [19210, 19301, 19302, 19303, 19304, 19305, 19306, 19307, 19308, 19309, 19310]
        ctNum = self.cTN % len(portList)
        portNum = portList[ctNum]

        cNum = self.cTN % len(tagList)
        self.cTN = self.cTN + 1
        tKey = tagList[cNum]


        if pox is None:
            service, pox = self.getPox(countryCode)
            listI = service.split(':')
            self.update_browser(tKey, listI[0], listI[1], '', '')
        else:
            finalPorx = pox['http']
            listipox = finalPorx.split('http://')[1]
            listipox = str(listipox).split(':')
            self.update_browser(tKey, listipox[0], listipox[1], '', '')



        debug_port = f'127.0.0.1:{portNum}'

        time.sleep(1)
        result = self.create_browser(tKey, portNum)
        webdriver = result['data']['driver']
        co = ChromiumOptions()
        co.set_browser_path(webdriver)
        co.set_address(debug_port)


        page = ChromiumPage(addr_or_opts=co)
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
            page.get(f'https://visa.vfsglobal.com/{ilCode}/{cLl}/{clCode}/login')
            time.sleep(10)
            for packet in page.listen.steps(timeout=100):
                res_text = packet.request.headers
                # print(res_text)
                try:
                    # if res_text['sec-ch-ua'] is not None and res_text['sec-ch-ua'] != "":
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
                    print(e)

            # print('chromHeader', chromHeader)
            # time.sleep(10)
            check.passCfCode(page)
            if not page.ele('@formcontrolname=username', timeout=1):
                page.refresh()
                time.sleep(10)
                check.passCfCode(page)

            token = page.ele('@name=cf-turnstile-response').value
            time.sleep(1)
            cok = page.cookies()
            cf = dealCookies.delCf(cok)
            # print('cf', cf)

        except BaseException as e:
            print(e)
        finally:
            page.listen.stop()
            page.quit()
            del page




        return token, cf, pox, clientsource

    def createdAccount(self, userName, password, mobilePhone, token, pox, countryCode, impersonateStr, headers,
                       clientsource, language, languageDetail, cok, iCode, accountId):
        opt = None
        change_phone_flage = False
        if countryCode in ['deu', 'ita', 'bra']:
            if mobilePhone not in my_phone:
                change_phone_flage = True
                mobile_phone = None
                api = EoMsgAPI(user="13692282825", password="vISA1288@")
                for i in range(5):
                    if mobile_phone is None:
                        try:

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
        portList = [19210, 19301, 19302, 19303, 19304, 19305, 19306, 19307, 19308, 19309, 19310]
        ctNum = self.cTN % len(portList)
        portNum = portList[ctNum]

        cNum = self.cTN % len(tagList)
        self.cTN = self.cTN + 1
        tKey = tagList[cNum]

        if pox is None:
            service, pox = self.getPox(countryCode)
            listI = service.split(':')
            pox = auto.getProxRequest42(listI[0], listI[1], '', '')
            self.update_browser(tKey, listI[0], listI[1], '', '')
        else:
            finalPorx = pox['http']
            listipox = finalPorx.split('http://')[1]
            listipox = str(listipox).split(':')
            self.update_browser(tKey, listipox[0], listipox[1], '', '')

        debug_port = f'127.0.0.1:{portNum}'

        time.sleep(1)
        result = self.create_browser(tKey, portNum)
        webdriver = result['data']['driver']
        co = ChromiumOptions()
        co.set_browser_path(webdriver)
        co.set_address(debug_port)

        page = ChromiumPage(addr_or_opts=co)

        if activation_link is not None:
            page.get(activation_link)
            if countryCode in ['ita', 'deu']:
                if iCode in ['chn']:
                    if change_phone_flage:
                        countryChnName = dictCountryName[countryCode]
                        thirdParty.editAccountRecord(countryChnName, userName, mobilePhone, accountId)
        time.sleep(80)
        page.quit()

    def getCfP1(self, cok, countryCode, listIp, proxies, urlName):
        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]

        USER_TOKEN = "d87b179b-6477-4b2a-a1f6-aeddc7cbf7ad"

        proxy = f"{listIp[1]}:{listIp[2]}@{listIp[0]}"

        href = f"https://visa.vfsglobal.com/chn/{language}/{countryCode}/{urlName}"
        sitekey = '0x4AAAAAABhlz7Ei4byodYjs'
        cracker = CloudFlareCracker(
            user_token=USER_TOKEN,
            href=href,
            user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',

            sitekey=sitekey,
            proxy=proxy,
            debug=True,
            timeout=120
        )
        ret = cracker.crack()
        extra = cracker.extra()
        token = ret["token"]
        cookies = ret['cookies']

        if 'cf_clearance' in cok:
            cok = str(cok).split('cf_clearance=')[0]
            cok = cok + cookies

        else:
            cok = cok + cookies

        return cok, proxies, extra

    def getCfP(self, cok, countryCode, listIp, proxies, urlName):

        token, cf, proxies, clientsource = self.getTokenInfo(proxies, countryCode)

        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cf

        else:
            cok = cok + cf

        return cok, proxies, chromHeader, clientsource

    def getCf1(self, cok, countryCode, urlName):

        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]

        USER_TOKEN = "d87b179b-6477-4b2a-a1f6-aeddc7cbf7ad"
        listIp, proxies = auto.getProxRequest(None)
        proxy = f"{listIp[1]}:{listIp[2]}@{listIp[0]}"

        href = f"https://visa.vfsglobal.com/chn/{language}/{countryCode}/{urlName}"
        sitekey = '0x4AAAAAABhlz7Ei4byodYjs'
        cracker = CloudFlareCracker(
            user_token=USER_TOKEN,
            href=href,
            sitekey=sitekey,
            proxy=proxy,
            debug=True,
            timeout=120
        )
        ret = cracker.crack()
        extra = cracker.extra()
        token = ret["token"]
        cookies = ret['cookies']

        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cookies

        else:
            cok = cok + cookies

        return cok, proxies, extra

    def getCf(self, cok, countryCode, urlName):
        token, cf, proxies, clientsource = self.getTokenInfo(None, countryCode)

        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cf

        else:
            cok = cok + cf

        print('cok', cok)

        return cok, proxies, chromHeader, clientsource

    def getToken(self, countyCode, opt, userName, password, mobilePhone, iCode, accountId):
        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]
        lanDel = languageDetailDict[language]
        random_number = random.randint(0, len(clientsourceList) - 1)
        random_number_ps = random.randint(0, len(passworkList) - 1)
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number_im]
        print(impersonateStr)



        token, cf, proxies, clientsource = self.getTokenInfo(None, countyCode)
        headers = {

            "accept": "application/json, text/plain, */*",
            'accept-Encoding': "gzip, deflate, br, zstd",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            "clientsource": clientsource,
            "origin": "https://visa.vfsglobal.com",
            "priority": "u=1, i",
            "referer": "https://visa.vfsglobal.com/",
            "route": f"{iCode}/{language}/{countyCode}"
        }
        headers.update(chromHeader)
        url = None
        if iCode == 'chn':
            url = "https://lift-apicn.vfsglobal.com/user/login"

        else:
            url = "https://lift-api.vfsglobal.com/user/login"
        if opt is not None:

            data = {
                "username": userName,
                "password": passworkList[random_number_ps],
                "missioncode": countyCode,
                "countrycode": iCode,
                "languageCode": lanDel,
                "captcha_version": "cloudflare-v1",
                "otp": opt,
                "captcha_api_key": token
            }



        else:

            data = {
                "username": userName,
                "password": passworkList[random_number_ps],
                "missioncode": countyCode,
                "countrycode": iCode,
                "languageCode": lanDel,
                "captcha_version": "cloudflare-v1",
                "captcha_api_key": token
            }

        r = requests.post(url, headers=headers, data=data, impersonate=impersonateStr, proxies=proxies)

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
                                        chromHeader, clientsourceList[random_number], language, lanDel, cf, iCode, accountId)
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
            cf =  dealCookies.delCfF(cf)
            cok = cok + cf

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









