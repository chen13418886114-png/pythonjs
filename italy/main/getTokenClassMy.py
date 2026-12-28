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

manager = ClashProxyManager()


class getTokenClass:
    def __init__(self):
        self.cT = True
        self.cTP = True
        self.cTN = 0
        self.md5_hash = 'None'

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

    # def getTokenInfo(self, pox, countryCode):
    #     """同步版：解决弹窗遮挡和复选框点击问题"""
    #
    #     # 自动判断当前系统
    #     current_os = platform.system()
    #
    #     # 根据系统配置不同的启动参数
    #     if current_os == 'Windows':
    #         browser_args = [
    #             '--disable-blink-features=AutomationControlled',
    #             # '--window-position=-32000,-32000'  # 💡 核心魔法：真实有头浏览器，但藏在屏幕外面！
    #         ]
    #     else:  # Linux 系统
    #         browser_args = [
    #             '--disable-blink-features=AutomationControlled',
    #             '--no-sandbox',  # Linux root 必备
    #             '--disable-setuid-sandbox'  # Linux root 必备
    #         ]
    #     # with Stealth().use_sync(sync_playwright()) as p:
    #     with sync_playwright() as p:
    #         # 1. 启动浏览器
    #
    #         browser = p.chromium.launch(
    #             headless=False,
    #             args=browser_args
    #
    #
    #         )
    #         context = browser.new_context(
    #             # proxy={"server": proxy_url},
    #             viewport={'width': 1920, 'height': 1080}
    #         )
    #
    #         # 注入隐藏指纹脚本
    #         context.add_init_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
    #         page = context.new_page()
    #
    #
    #         # 监听 clientsource
    #         clientsource = None
    #
    #
    #         def handle_request(request):
    #             nonlocal clientsource
    #             h = request.headers
    #             if 'clientsource' in h and h['clientsource'] != "":
    #                 clientsource = h['clientsource']
    #                 chromHeader['sec-ch-ua'] = h.get('sec-ch-ua', '')
    #                 chromHeader['User-Agent'] = h.get('user-agent', '')
    #
    #         page.on("request", handle_request)
    #
    #         try:
    #             # print(f"🚀 正在访问登录页 (代理: {final_proxy})...")
    #             page.goto("https://visa.vfsglobal.com/chn/zh/hun/login", wait_until="domcontentloaded", timeout=60000)
    #
    #             # 使用 try...except 来处理 1秒超时 的情况
    #             try:
    #                 # 获取 body 的文本内容，设置 1000 毫秒（1秒）超时
    #                 body_text = page.locator('body').inner_text(timeout=5000)
    #
    #                 if body_text and '"code": "403201"' in body_text:
    #                     print("🚨 致命拦截：检测到 403201 错误，IP 被封禁或请求过于频繁！")
    #                     page.reload()  # 对应 DrissionPage 的 page.refresh()
    #                     page.wait_for_timeout(3000)  # 对应 time.sleep(3)，这是 Playwright 的官方推荐写法
    #
    #             except TimeoutError:
    #                 # 如果 1 秒内没有找到 body 标签（页面未加载或空白），会静默跳过，符合原逻辑
    #                 pass
    #
    #             # --- 核心改进 1：强制清理遮挡弹窗 (对应 getToken.py 逻辑) ---
    #             def global_clean():
    #                 page.evaluate("""() => {
    #                     // 移除 Cookie 同意弹窗、遮罩层和各种 Banner
    #                     const selectors = [
    #                         '#onetrust-banner-sdk',
    #                         '.ot-sdk-container',
    #                         '.onetrust-pc-dark-filter',
    #                         '.modal-backdrop',
    #                         '#accept-cookie'
    #                     ];
    #                     selectors.forEach(s => {
    #                         const el = document.querySelector(s);
    #                         if (el) {
    #                             el.remove();
    #                             console.log('已清理遮挡元素:', s);
    #                         }
    #                     });
    #                     // 强制恢复滚动（防止因弹窗导致的页面锁定）
    #                     document.body.style.overflow = 'auto';
    #                 }""")
    #
    #             # --- 核心改进 2：定位并点击验证码 ---
    #             target_frame = None
    #             box = None
    #
    #             print("⏳ 正在搜寻验证码框...")
    #             for _ in range(80):
    #                 global_clean()  # 循环清理，防止弹窗动态弹出
    #                 for frame in page.frames:
    #                     if "challenges" in frame.url:
    #                         # 找到 frame 对应的页面元素
    #                         iframe_el = frame.frame_element()
    #                         if iframe_el:
    #                             box = iframe_el.bounding_box()
    #                             # 确保框体已经渲染（宽度大于200通常是加载完成了）
    #                             if box and box['width'] > 200:
    #                                 target_frame = frame
    #                                 break
    #                 if target_frame: break
    #                 time.sleep(1)
    #
    #
    #
    #             # --- 3. 提取验证生成的 Token ---
    #             token = None
    #             for i in range(80):
    #                 global_clean()
    #                 if target_frame and box:
    #                     # 计算精准点击位置 (左侧 12% 处是复选框中心)，加入极小随机偏移防止坐标写死
    #                     click_x = box['x'] + (box['width'] * 0.12) + random.uniform(-2, 2)
    #                     click_y = box['y'] + (box['height'] / 2) + random.uniform(-2, 2)
    #
    #                     print(f"🖱️ 弹窗已清理，准备拟人化点击坐标: ({click_x:.2f}, {click_y:.2f})")
    #                     # screenshot_name = f"debug_click_{i}.png"
    #                     # page.screenshot(path=screenshot_name, full_page=True)
    #                     # print(f"📸 已保存点击前截图: {screenshot_name}")
    #                     # 1. 鼠标先随机出现在屏幕某个位置
    #                     start_x, start_y = random.randint(100, 500), random.randint(100, 500)
    #                     page.mouse.move(start_x, start_y)
    #                     time.sleep(random.uniform(0.1, 0.4))  # 假装人在看屏幕
    #
    #                     # 2. 带有轨迹的平滑移动 (利用 steps 参数模拟滑动)
    #                     # steps=30 表示将移动拆分成 30 步完成，看起来就像鼠标滑过去
    #                     page.mouse.move(click_x, click_y, steps=random.randint(20, 40))
    #
    #                     # 3. 鼠标悬停犹豫一下
    #                     time.sleep(random.uniform(0.2, 0.6))
    #
    #                     # 4. 拆解点击动作：按下 -> 保持一小会儿 -> 抬起
    #                     page.mouse.down()
    #                     time.sleep(random.uniform(0.05, 0.15))  # 真人按鼠标的物理延迟
    #                     page.mouse.up()
    #
    #                     # 5. 点击完后，鼠标稍微挪开一点点 (真人本能反应)
    #                     page.mouse.move(click_x + random.randint(10, 50), click_y + random.randint(-20, 20), steps=10)
    #                 else:
    #                     print("⚠️ 未发现验证码框或被严重遮挡")
    #                     continue
    #                 # 同步获取隐藏 input 的值
    #                 token = page.evaluate("() => document.getElementsByName('cf-turnstile-response')[0]?.value")
    #                 if token and len(token) > 50:
    #                     print("🎉 验证成功，Token 已就绪")
    #                     break
    #                 else:
    #                     time.sleep(random.uniform(3, 6))
    #
    #
    #
    #             # 获取 Cookies
    #             all_cookies = context.cookies()
    #             cf_cookie = "; ".join([f"{c['name']}={c['value']}" for c in all_cookies])
    #
    #             return token, cf_cookie, pox, clientsource
    #
    #         except Exception as e:
    #             print(f"❌ 同步过程出错: {e}")
    #             return None, None, pox, None
    #         finally:
    #             browser.close()
    def getTokenInfo(self, pox1, countryCode, userName, created_flag=None):
        user_data_root = r'C:\data'
        portList = ['19100', '19101', '19102', '19103', '19104', '19105', '19106']
        service = None
        co = None
        pox = None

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
        if self.cT:

            if rN == 0:

                co = ChromiumOptions().set_paths(local_port=f'{filenameFirst}',
                                                                      user_data_path=f"{user_data_root}{filenameFirst}").set_browser_path(
                    r'C:\Program Files\Google\Chrome\Application\chrome.exe')
                co.incognito()

            else:

                co = ChromiumOptions().set_paths(local_port=f'{filenameFirst}',
                                                                      user_data_path=f"{user_data_root}{filenameFirst}").set_browser_path(
                    r'C:\Program Files\Google\Chrome\Application\chrome.exe')
                co.incognito()


        else:

            if rN == 0:
                print('无代理edge')
                co = ChromiumOptions().set_paths(local_port=f'{filenameFirst}',
                                                                      user_data_path=f"{user_data_root}{filenameFirst}").set_browser_path(
                    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe')

                co.set_argument('--inprivate')
            else:
                print('代理edge')
                co = ChromiumOptions().set_paths(local_port=f'{filenameFirst}',
                                                                      user_data_path=f"{user_data_root}{filenameFirst}").set_browser_path(
                    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe')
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
            for packet in page.listen.steps(timeout=100):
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
                    print(e)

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
        co = ChromiumOptions().set_browser_path(
            r'C:\Program Files\Google\Chrome\Application\chrome.exe')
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
                            api = EoMsgAPI(user="13692282825", password="vISA1288@")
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
        print(pox)
        resp = dealApi.creatAccount(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                    clientsource, language, languageDetail, cok, opt, iCode)
        print(resp.text)
        time.sleep(30)
        if resp.get("code") == "200" and resp.get("error") is None:
            print("注册成功，已发送激活邮件")
            registrationFlag = True
        else:
            print("注册失败", resp.get("message"))
            registrationFlag = False
        if registrationFlag:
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
            co = ChromiumOptions().set_browser_path(r'C:\Program Files\Google\Chrome\Application\chrome.exe')
            co.incognito()
            page = ChromiumPage(addr_or_opts=co)
            if activation_link is not None:
                page.get(activation_link)

                if countryCode in ['ita', 'deu']:
                    if change_phone_flage:
                        countryChnName = dictCountryName[countryCode]
                        thirdParty.editAccountRecord(countryChnName, userName, mobilePhone, accountId)

                check.passCfCode(page, activation_link)
                time.sleep(10)
                page.quit()
        return registrationFlag


    def getCfP(self, cok, countryCode, listIp, proxies, urlName, userName):

        token, cf, proxies, clientsource = self.getTokenInfo(proxies, countryCode, userName)

        if 'cf_clearance' in cok:
            cok = dealCookies.delCfS(cok)
            cok = cok + cf

        else:
            cok = cok + cf

        return cok, proxies, chromHeader, clientsource

    def getCf(self, cok, countryCode, urlName, logUser):
        token, cf, proxies, clientsource = self.getTokenInfo(None, countryCode, logUser)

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

        token, cf, proxies, clientsource = self.getTokenInfo(None, countyCode, userName)
        print('proxies', proxies)
        r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt, proxies,
                                 token, userName, chromHeader, passworkList[random_number_ps])

        print(r.text)
        print(r.text)
        if '429' in r.text:
            print('请求太快了：', r.text)
            time.sleep(2000)
            return None, None, None, None, None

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
            description = error['description']

            if 'Invalid Sender User' in description:
                print('Invalid Sender User', userName)

                token, cf, proxies, clientsource = self.getTokenInfo(None, countyCode, userName)

                self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                    chromHeader, clientsourceList[random_number], language, lanDel, cf, iCode,
                                    accountId)
                return 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User'
            elif 'Account is inactive' in description:
                print('Account is inactive', userName)
                token, cf, proxies, clientsource = self.getTokenInfo(None, countyCode, userName)
                self.re_createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                       chromHeader, clientsourceList[random_number], language, lanDel, cf, iCode,
                                       accountId)
                return None, None, None, None, None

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









