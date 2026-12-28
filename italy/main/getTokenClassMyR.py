

from playwright.sync_api import sync_playwright
import json
from porxClass import porxClass
import time
from EoMsgAPI import EoMsgAPI
auto = porxClass()
import random
from bs4 import BeautifulSoup
from checkTime import checkTime
import traceback
ct = checkTime()
from ruyipage import FirefoxPage, FirefoxOptions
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
    'Wtoufx/1CY9bPViBt1OL2sjIXpXdV2To58Lpecnam+8bZ4BVmZEMLQItgrZ1wDH0712oW4G/XkedsQ5+DGg4d2eZvC/Cvvv/qhlVb1ILrXPJuVR9CSGWx6SjtxgNSOD0Q2W6BW3x/1pElvZ3l5/NnO0wL+1R0wbVWv71dAs11p8EavPK4Dit3+b0WRSYAK/SXCz+RabmzXZGjHKhG7xmjHN3xhx1X3wimwEUk4hKbU51s4jj79l2uDSWYnfjfzii3DAtuABYcVtsDO90DBsv/zh6I6Z8TI1weViSQKtD7ywEGb9qIZ70u0Rt95HitVES5bUd3m5J84h1ZOxgqlrZTg==',
    'k6jrSbaGwzUm1QX81UB4e+9V2/qwqyTzkaLXA/xk3bm/vb1PvIpkOXxekKdFe+jflijUMAw2oeCwstFDSNsL9gMpHh6F9hexWbFRjCB//7fUahQcBC+VAaQFPf4Xrv164IbS2LkHS/8SC2BMdJ2jKipbl/iJ5jUoFvsXdoH+H9udPh3EU6LA0Oh86ySuv7c9NSLvAg9G02dT++iwnf2n9I07Bdx2loz3CC1+Pc7ZfmXt72+cpB6kgX0mlWtbcyuPkuNZXZCzymDm9Il16NuPxi7NRRqQPpsy6+XXWbtxqnt0GsolKezIOFVmWonNGXR1VTsLLS415exkv8YhShIYVA==',
    'EySJp4QZnUKRJwBkv4h8k/4HtWOtYP7cFix1uNw5z1D4fSUESo+Zo7Upd687oJe3iCKZVlI98/juj4WMIfV/qx3dRO7SjlIX2LFuki+Y8wma9uEiRXM5/JyVsKF+bfUi0SQ5iQ4fNkgpXsZkDweS6RfXX9Wr8amtToofgfbkqH5BiAfFM5j+tHQ4O5IILUScLNeuHx+oS6vN1+uT4tRioMLSMSxoC51xOnASNt1/RGKuW25pGSrepAnE5feZLjM/A3H4s+djA+1GvEqRAxc8a5QHwyYH9paDKFcxFuFrU/jFk3+ziCqskjeWFoWhwWzas78aRoPmul1NUIG2PW1JrQ==',
]

chromHeader = {
    'sec-ch-ua': '"Not;A=Brand";v="24", "Microsoft Edge";v="140", "Chromium";v="140"',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0',
}
import platform

class getTokenClass:
    def __init__(self):
        self.cT = True
        self.cTN = 0

    def getPox(self, countryCode):
        pox = None
        service = None
        for i in range(5):
            try:
                if pox is None:
                    if countryCode == 'ita':
                        service, pox = auto.getProxRequest25(None)
                    else:
                        service, pox = auto.getProxRequest24()

            except BaseException as e:
                print(e)

        return service, pox
    # def getTokenInfo(self, pox, countryCode):
    #     """同步版：解决弹窗遮挡和复选框点击问题"""
    #     # if pox is None:
    #     #     se, pox = self.getPox(countryCode)
    #     #
    #     # final_proxy = pox['http']
    #     # proxy_url = f"http://{se}"
    #     pox = None
    #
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
    # def getTokenInfo(self, pox, countryCode):
    #     user_data_root = r'C:\data'
    #     portList = ['19100', '19101', '19102', '19103', '19104', '19105', '19106']
    #     ctNum = self.cTN % len(portList)
    #     self.cTN = self.cTN + 1
    #     filenameFirst = portList[ctNum]
    #     service = None
    #     co = None
    #     pox = None
    #     rN = random.randint(0, 1)
    #     if self.cT:
    #         self.cT = not self.cT
    #         if rN == 0:
    #
    #             co = ChromiumOptions().set_paths(local_port=f'{filenameFirst}',
    #                                              user_data_path=f"{user_data_root}{filenameFirst}").set_browser_path(
    #                 r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    #             co.incognito()
    #
    #         else:
    #
    #             co = ChromiumOptions().set_paths(local_port=f'{filenameFirst}',
    #                                              user_data_path=f"{user_data_root}{filenameFirst}").set_browser_path(
    #                 r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    #             co.incognito()
    #
    #
    #     else:
    #         self.cT = not self.cT
    #         if rN == 0:
    #             print('无代理edge')
    #             co = ChromiumOptions().set_paths(local_port=f'{filenameFirst}',
    #                                              user_data_path=f"{user_data_root}{filenameFirst}").set_browser_path(
    #                 r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe')
    #
    #             co.set_argument('--inprivate')
    #         else:
    #             print('代理edge')
    #             co = ChromiumOptions().set_paths(local_port=f'{filenameFirst}',
    #                                              user_data_path=f"{user_data_root}{filenameFirst}").set_browser_path(
    #                 r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe')
    #             co.set_argument('--inprivate')
    #
    #     page = ChromiumPage(addr_or_opts=co)
    #     page.set.cookies.clear()
    #     page.listen.start()
    #
    #     page.set.window.max()
    #     token = None
    #     cf = None
    #     clientsource = None
    #     try:
    #         cL = ['che', 'aut', 'cze', 'nor', 'isl', 'prt', 'hrv', 'swe', 'hun', 'dnk', 'fin']
    #         iCodeList = ['sgp', 'cyp', 'can', 'chn', 'usa']
    #         clCode = random.choice(cL)
    #         ilCode = random.choice(iCodeList)
    #         cLl = random.choice(languageList)
    #         page.get(f'https://visa.vfsglobal.com/{ilCode}/{cLl}/{clCode}/login')
    #
    #         time.sleep(10)
    #         for packet in page.listen.steps(timeout=100):
    #             res_text = packet.request.headers
    #             # print(res_text)
    #             try:
    #                 # if res_text['sec-ch-ua'] is not None and res_text['sec-ch-ua'] != "":
    #                 if res_text['clientsource'] is not None and res_text['clientsource'] != "":
    #                     print(packet.url)
    #                     clientsource = res_text['clientsource']
    #                     print('clientsource', clientsource)
    #                     ua = res_text['User-Agent']
    #                     sec = res_text['sec-ch-ua']
    #                     chromHeader['sec-ch-ua'] = sec
    #                     chromHeader['User-Agent'] = ua
    #                     break
    #
    #             except BaseException as e:
    #                 print(e)
    #
    #
    #         check.passCfCode(page)
    #         if not page.ele('@formcontrolname=username', timeout=1):
    #             page.refresh()
    #             time.sleep(10)
    #             check.passCfCode(page)
    #
    #         token = page.ele('@name=cf-turnstile-response').value
    #         time.sleep(2)
    #         cok = page.cookies()
    #         cf = dealCookies.delCf(cok)
    #         # print('cf', cf)
    #
    #     except BaseException as e:
    #         print(e)
    #
    #     page.listen.stop()
    #     page.quit()
    #     del page  # 删除对象引用
    #
    #
    #     return token, cf, pox, clientsource

    def getTokenInfo(self, pox, countryCode):
        user_data_root = r'D:\data'
        portList = ['9302', '9300', '9301', '9303', '9304', '9305', '9306', '9307', '9308', '9309', '9310']
        ctNum = self.cTN % len(portList)
        self.cTN = self.cTN + 1
        filenameFirst = portList[ctNum]


        # ---------------- 1. RuyiPage 配置选项 ----------------
        # ⚠️ 请确保这里的路径是你解压后的“定制版火狐指纹浏览器”的真实路径
        firefox_path = r'D:\pythonPj\italy\main\firefox-151.0a1.en-US.win64\firefox\firefox.exe'

        fo = FirefoxOptions()
        fo.set_port(filenameFirst) \
            .set_user_dir(f"{user_data_root}{filenameFirst}") \
            .set_browser_path(firefox_path)



        # ---------------- 2. 初始化页面与监听 ----------------
        page = FirefoxPage(addr_or_opts=fo)

        # 【修正】去掉了原版的 page.set.cookies.clear() 和 page.set.window.max()，避免报错
        page.listen.start()
        time.sleep(1)

        token = None
        cf = None
        clientsource = None

        try:
            cL = ['che', 'aut', 'cze', 'nor', 'isl', 'prt', 'hrv', 'swe', 'hun', 'dnk', 'fin']
            iCodeList = ['sgp', 'cyp', 'can', 'chn']
            clCode = random.choice(cL)
            ilCode = random.choice(iCodeList)
            cLl = random.choice(languageList)
            visaUrl = f'https://visa.vfsglobal.com/{ilCode}/{cLl}/{clCode}/login'

            page.get(visaUrl)
            time.sleep(10)
            page.listen.wait(timeout=100)
            # ---------------- 3. 拦截请求头 ----------------
            # ---------------- 4. 拦截请求头 ----------------
            for packet in page.listen.steps:
                try:
                    # 安全获取 headers (兼容对象或字典的写法)
                    req_headers = packet.request.headers if hasattr(packet.request, 'headers') else packet.request.get(
                        'headers', [])

                    if not req_headers:
                        continue

                    headers_lower = {}

                    # ⚠️ 关键修复：处理 Firefox 底层 Headers 为列表的情况
                    if isinstance(req_headers, list):
                        for item in req_headers:
                            if isinstance(item, dict):
                                k = item.get('name', '')
                                v = item.get('value', '')
                                # 有些内核返回的 value 里可能又嵌套了字典 {"type": "string", "value": "..."}
                                if isinstance(v, dict):
                                    v = v.get('value', '')
                                headers_lower[str(k).lower()] = v

                    # 兼容如果未来内核又变回字典的情况
                    elif isinstance(req_headers, dict):
                        headers_lower = {str(k).lower(): v for k, v in req_headers.items()}

                    # 开始安全提取我们需要的字段
                    client_src = headers_lower.get('clientsource')

                    if client_src:
                        print(f"✅ 成功拦截目标请求: {packet.url}")
                        clientsource = client_src
                        print('clientsource', clientsource)

                        ua = headers_lower.get('user-agent', '')
                        sec = headers_lower.get('sec-ch-ua', '')

                        chromHeader['sec-ch-ua'] = sec
                        chromHeader['User-Agent'] = ua
                        break  # 抓到就立刻退出循环

                except Exception as e:
                    print(f"解析 Headers 异常: {e}")

            # ---------------- 4. 处理验证码与提取数据 ----------------
            check.passCfCode(page, visaUrl)
            if not page.ele('@formcontrolname=username', timeout=1):
                page.refresh()
                time.sleep(10)
                check.passCfCode(page, visaUrl)

            token_ele = page.ele('@name=cf-turnstile-response')
            if token_ele:
                token = token_ele.value

            time.sleep(2)

            # 【修正】RuyiPage 中 cookies 是属性，不是方法，去掉了结尾的 ()
            cok = page.cookies
            cf = dealCookies.delCf(cok)
            print('cf', cf)

        except Exception as e:  # 将 BaseException 改为 Exception，更符合 Python 规范
            print(f"主逻辑运行异常: {e}")
            traceback.print_exc()

        print('chromHeader', chromHeader)

        # ---------------- 5. 资源清理 ----------------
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
        if current_os == 'Windows':
            browser_args = [
                '--disable-blink-features=AutomationControlled',
                # '--window-position=-32000,-32000'  # 💡 核心魔法：真实有头浏览器，但藏在屏幕外面！
            ]
        else:  # Linux 系统
            browser_args = [
                '--disable-blink-features=AutomationControlled',
                '--no-sandbox',  # Linux root 必备
                '--disable-setuid-sandbox'  # Linux root 必备
            ]
        with sync_playwright() as p:
            # 1. 启动浏览器

            browser = p.chromium.launch(
                headless=False,
                args=browser_args


            )
            context = browser.new_context(
                # proxy={"server": proxy_url},
                viewport={'width': 1920, 'height': 1080}
            )

            # 注入隐藏指纹脚本
            context.add_init_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
            page = context.new_page()
            if activation_link is not None:
                page.goto(activation_link, wait_until="domcontentloaded", timeout=60000)

                if countryCode in ['ita', 'deu']:
                    if iCode in ['chn']:
                        if change_phone_flage:
                            countryChnName = dictCountryName[countryCode]
                            thirdParty.editAccountRecord(countryChnName, userName, mobilePhone, accountId)
                time.sleep(80)
                browser.close()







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
        r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt, proxies, token, userName, chromHeader, passworkList[random_number_ps])

        print(r.text)
        if '429' in r.text:
            print('请求太快了：', r.text)
            time.sleep(1200)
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









