from DrissionPage import ChromiumPage, ChromiumOptions

from curl_cffi import requests
from loguru import logger
import json
from porxClass import porxClass
auto = porxClass()
from playwright.sync_api import sync_playwright
from thirdParty import thirdParty

thirdParty = thirdParty()
from bs4 import BeautifulSoup
from checkTime import checkTime

ct = checkTime()
import traceback
import hashlib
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
import threading
from concurrent.futures import ThreadPoolExecutor, as_completed
from getWite import getWite
getWite = getWite()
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
# 每个新任务同时打开多少个不同的指纹浏览器进行竞速。
# 指纹环境一旦分配给某个任务，本进程内不会再分配给后续新任务。
BROWSER_RACE_COUNT = 2
BROWSER_RACE_ROUNDS = 3
BROWSER_DEBUG_PORT_START = 19210
chromHeader = {
    'sec-ch-ua': '"Not;A=Brand";v="24", "Microsoft Edge";v="140", "Chromium";v="140"',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0',
}

tokenKey = 'asp_1f55e11a34cad2a862a34546f594e1a1bc6b797c4a9b6818'
class getTokenClass:
    def __init__(self):
        self.get_browser()
        self.cT = False
        self.cTP = True
        self.c_impersonateStr = 0
        self.cTN = 0
        self.md5_hash = 'None'
        self._proxy_lock = threading.Lock()
        self._session_lock = threading.Lock()
        self._browser_pool_lock = threading.Lock()
        self._browser_pool_cursor = 0
        self._next_debug_port = BROWSER_DEBUG_PORT_START
        self._winning_browser = {}
        self._proxy_provider = {}
        self.default_sc = 'LqgQnhnWw5AVHrZY4lUivGxmZ3cmKTnzE+SXYNKzYwRMU4qnGFl7sneV0ToXAa6MY/X+s5BIUxmKBTwssHME4TLnJosaxYAEhU5GO1+bNmk116zhmE/6yesJsneyZa/9TmALu5dlnKG/SAnelrrYI6W1SJ7R8cDs9iuZAbRlnmn95hhvYUm9CjPYcUOgwMp1aQDwVRTYY0NaI5ca81Z1/MgkEQTA4LkkV5M4IbnG8fiVhSrhHhLADamaW3quc0PilxKjtarEryqcotnfZmdmOfXVJjtLlljh+V75acEkJGpA9P0axuhAc+YFZUU4TvkzPRYrY7Vmj7vbRa8jzDT9vQ=='


    def getPox(self, countryCode, preferred_provider=None):
        pox = None
        service = None
        provider = 'unknown'

        for i in range(5):
            flag_shan = False
            try:
                if pox is None:
                    if preferred_provider == 'shanchen':
                        provider = 'shanchen'
                        flag_shan = True
                        if countryCode in ['ita', 'bra']:
                            service, pox = auto.getProxRequest25(None)
                        else:
                            service, pox = auto.getProxRequest24()
                    elif preferred_provider == 'ipzan':
                        provider = 'ipzan'
                        if countryCode in ['ita', 'bra']:
                            service, pox = auto.getProxRequest7(None)
                        else:
                            service, pox = auto.getProxRequest6(None)
                    elif self.cTP:
                        self.cTP = not self.cTP
                        provider = 'shanchen'
                        flag_shan = True
                        if countryCode in ['ita', 'bra']:
                            service, pox = auto.getProxRequest25(None)
                        else:
                            service, pox = auto.getProxRequest24()
                    else:
                        self.cTP = not self.cTP
                        provider = 'ipzan'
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

        if pox and pox.get('http'):
            self._proxy_provider[pox['http']] = provider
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
        tagList.clear()
        for i in tagListInfo:
            env_id = i.get('envId')
            if env_id is not None and env_id not in tagList:
                tagList.append(env_id)
        tagList.reverse()
        print(tagList)

    def reserve_browser_slots(self, count):
        """为一个新任务永久预留未使用的指纹环境及独立调试端口。"""
        with self._browser_pool_lock:
            total = len(tagList)
            if total <= 0:
                raise RuntimeError('browser environment pool is empty')
            reserve_count = min(max(1, count), total)
            start_cursor = self._browser_pool_cursor
            slots = []
            for offset in range(reserve_count):
                env_index = (start_cursor + offset) % total
                env_id = tagList[env_index]
                debug_port = self._next_debug_port
                self._next_debug_port += 1
                slots.append((env_id, debug_port))

            self._browser_pool_cursor = (start_cursor + reserve_count) % total

            logger.info(
                'BROWSER_POOL_ROTATED requested={} reserved={} cursor={} next_cursor={} total={}',
                count, len(slots), start_cursor, self._browser_pool_cursor, total
            )
            return slots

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

    def stop_browser(self, evId):
        url = 'http://127.0.0.1:50326/api/browser/stop'
        headers = {
            'Authorization': f'Bearer {tokenKey}',
            'Content-Type': 'application/json'
        }
        try:
            result = requests.post(url, headers=headers, json={'envId': evId}).json()
            logger.info('BROWSER_STOP env_id={} success={}', evId, result.get('success'))
            return result
        except BaseException:
            logger.exception('BROWSER_STOP_FAILED env_id={}', evId)
            return None

    def wait_browser_debug_port(self, portNum, timeout=30):
        debug_url = f'http://127.0.0.1:{portNum}/json/version'
        deadline = time.time() + timeout
        while time.time() < deadline:
            try:
                response = requests.get(debug_url, timeout=1)
                if response.status_code == 200:
                    logger.info('BROWSER_DEBUG_READY port={}', portNum)
                    return True
            except BaseException:
                pass
            time.sleep(0.5)
        logger.error('BROWSER_DEBUG_TIMEOUT port={} timeout={}', portNum, timeout)
        return False

    def update_browser(self, evId, ip, port, countryCode):
        # clientsource/cookies must come from the same mission used by later APIs.
        # Randomly opening another country's login page creates cross-mission state
        # and can make /appointment/applicants return 1067 Invalid inputs.
        visa_url = f'https://visa.vfsglobal.com/chn/en/{countryCode}/login'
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

    # def getTokenInfo(self, pox, countryCode):
    #     """
    #     Playwright CDP 接管版：利用指纹浏览器的隐蔽性过 CF 盾
    #     """
    #     portList = [19210, 19301]
    #     ctNum = self.cTN % len(portList)
    #     portNum = portList[ctNum]
    #
    #     # 假设 tagList 是你的全局变量或类属性
    #
    #     cNum = self.cTN % len(tagList)
    #     self.cTN = self.cTN + 1
    #     tKey = tagList[cNum]
    #
    #     # ==========================================
    #     # 1. 代理获取与变量初始化
    #     # ==========================================
    #     service = None
    #     finalPorx = None
    #
    #     if pox is None:
    #         for i in range(5):
    #             service, pox = self.getPox(countryCode)
    #             result = self.test_proxy_ip(pox)
    #             print("测试代理结果:", result)
    #             if result:
    #                 break
    #             else:
    #                 time.sleep(1)
    #         if pox:
    #             finalPorx = pox['http']
    #     else:
    #         finalPorx = pox['http']
    #
    #     visa_url = "https://visa.vfsglobal.com/chn/zh/hun/login"
    #     if finalPorx:
    #         listipox = finalPorx.split('http://')[-1].split(':')
    #         if len(listipox) >= 2:
    #             # 调用你原有的更新浏览器接口
    #             visa_url = self.update_browser(tKey, listipox[0], listipox[1])
    #
    #     # ==========================================
    #     # 2. 启动底层指纹浏览器并准备接管
    #     # ==========================================
    #     # 这一步是你系统真正打开浏览器的核心动作
    #     result = self.create_browser(tKey, portNum)
    #     time.sleep(5)  # 稍微等待浏览器进程完全拉起
    #
    #     cdp_url = f"http://127.0.0.1:{portNum}"
    #     token = None
    #     cf_cookie = None
    #     clientsource = None
    #
    #     # ==========================================
    #     # 3. Playwright 接管与自动化操作
    #     # ==========================================
    #     # 注意：使用指纹浏览器时，通常不再需要额外引入 Stealth
    #     with sync_playwright() as p:
    #         try:
    #             print(f"🔗 正在通过 CDP 接管指纹浏览器: {cdp_url}")
    #             browser = p.chromium.connect_over_cdp(cdp_url)
    #
    #             context = browser.contexts[0]
    #             context.add_init_script(
    #                 "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
    #             page = context.pages[0] if context.pages else context.new_page()
    #
    #             # --- 监听器：抓取 header 数据 ---
    #             def handle_request(request):
    #                 nonlocal clientsource
    #                 h = request.headers
    #                 if 'clientsource' in h and h['clientsource'] != "":
    #                     clientsource = h['clientsource']
    #                     print('✅ 获取到 clientsource:', clientsource)
    #
    #                     # 更新类的 header 属性
    #                     chromHeader['sec-ch-ua'] = h.get('sec-ch-ua', '')
    #                     chromHeader['User-Agent'] = h.get('user-agent', '')
    #
    #                     # 核心防泄露：抓到后立刻卸载监听器
    #                     page.remove_listener("request", handle_request)
    #
    #             # 挂载网络监听
    #             page.on("request", handle_request)
    #
    #             print(f"🚀 正在访问目标网页: {visa_url}")
    #             page.goto(visa_url, wait_until="domcontentloaded", timeout=60000)
    #
    #             # --- 弹窗清理函数 ---
    #             def global_clean():
    #                 page.evaluate("""() => {
    #                     const selectors = [
    #                         '#onetrust-banner-sdk', '.ot-sdk-container',
    #                         '.onetrust-pc-dark-filter', '.modal-backdrop', '#accept-cookie'
    #                     ];
    #                     selectors.forEach(s => {
    #                         const el = document.querySelector(s);
    #                         if (el) el.remove();
    #                     });
    #                     document.body.style.overflow = 'auto';
    #                 }""")
    #
    #             # --- 搜寻 CF 验证码框 ---
    #             target_frame = None
    #             box = None
    #
    #             print("⏳ 正在搜寻验证码框...")
    #             for _ in range(80):
    #                 global_clean()
    #                 for frame in page.frames:
    #                     if "challenges" in frame.url:
    #                         iframe_el = frame.frame_element()
    #                         if iframe_el:
    #                             box = iframe_el.bounding_box()
    #                             if box and box['width'] > 200:
    #                                 target_frame = frame
    #                                 break
    #                 if target_frame:
    #                     break
    #                 time.sleep(1)
    #
    #             # --- 拟人化点击与提取 Token ---
    #             for i in range(80):
    #                 global_clean()
    #                 if target_frame and box:
    #                     click_x = box['x'] + (box['width'] * 0.12) + random.uniform(-2, 2)
    #                     click_y = box['y'] + (box['height'] / 2) + random.uniform(-2, 2)
    #
    #                     # 鼠标轨迹模拟
    #                     start_x, start_y = random.randint(100, 500), random.randint(100, 500)
    #                     page.mouse.move(start_x, start_y)
    #                     time.sleep(random.uniform(0.1, 0.4))
    #
    #                     page.mouse.move(click_x, click_y, steps=random.randint(20, 40))
    #                     time.sleep(random.uniform(0.2, 0.6))
    #
    #                     page.mouse.down()
    #                     time.sleep(random.uniform(0.05, 0.15))
    #                     page.mouse.up()
    #
    #                     page.mouse.move(click_x + random.randint(10, 50), click_y + random.randint(-20, 20), steps=10)
    #                 else:
    #                     print("⚠️ 未发现验证码框或被严重遮挡")
    #                     continue
    #
    #                 # 检查是否成功生成 Token
    #                 token = page.evaluate("() => document.getElementsByName('cf-turnstile-response')[0]?.value")
    #                 if token and len(token) > 50:
    #                     print("🎉 验证成功，Token 已就绪")
    #                     break
    #                 else:
    #                     time.sleep(random.uniform(3, 6))
    #             time.sleep(2)
    #             # --- 核心优化：动态等待 CF 下发终极 Cookie ---
    #             # --- 核心优化：动态等待 CF 下发终极 Cookie ---
    #             print("⏳ 正在等待 CF 服务器下发 cf_clearance 通行证...")
    #             cf_cookie = None
    #
    #             # 创建一个底层的 CDP 会话 (专门用来干高危/底层操作)
    #             client = context.new_cdp_session(page)
    #
    #             for _ in range(30):  # 最多等 15 秒（容忍网络波动）
    #                 # ❌ 抛弃 Playwright 经常失效的高层 API
    #                 # all_cookies = context.cookies()
    #
    #                 # ✅ 终极杀招：直接通过 CDP 协议向底层浏览器索要所有 Cookie
    #                 try:
    #                     cdp_response = client.send("Network.getAllCookies")
    #                     all_cookies = cdp_response.get('cookies', [])
    #                 except Exception as e:
    #                     print(f"CDP 获取 Cookie 失败: {e}")
    #                     all_cookies = []
    #
    #                 # 检查当前的所有 cookie 中，有没有 CF 的通行证
    #                 has_cf_clearance = any(c['name'] == 'cf_clearance' for c in all_cookies)
    #
    #                 if has_cf_clearance:
    #                     print("✅ 成功通过 CDP 捕获到 cf_clearance Cookie！盾已彻底破除！")
    #                     cf_cookie = dealCookies.delCf(all_cookies)
    #                     break
    #
    #                 time.sleep(3)  # 每秒查一次，没出就继续等
    #
    #             if not cf_cookie:
    #                 print("❌ 等待 15 秒超时，未能获取 cf_clearance。")
    #
    #             # 如果你的老方法处理不了字典，可以转成字符串格式备用
    #             # cf_cookie = "; ".join([f"{c['name']}={c['value']}" for c in all_cookies])
    #             # print('cf cookie 提取完毕')
    #
    #         except Exception as e:
    #             print(f"❌ 运行出错: {e}")
    #         finally:
    #             if 'browser' in locals():
    #                 try:
    #                     # 1. 创建一个底层 CDP 会话
    #                     client = context.new_cdp_session(page)
    #                     # 2. 发送强制关闭浏览器的指令（这会真正关掉窗口）
    #                     client.send("Browser.close")
    #                 except Exception as e:
    #                     pass  # 如果浏览器已经关了就不管它
    #
    #                 # 3. 最后断开 Playwright 的连接
    #                 browser.close()
    #
    #
    #
    #         return token, cf_cookie, pox, clientsource
    def _getTokenInfoSingle(self, pox, countryCode, userName, worker_index=0, stop_event=None,
                            preferred_provider=None, browser_env_id=None, browser_port=None):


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

        if browser_env_id is None or browser_port is None:
            browser_env_id, browser_port = self.reserve_browser_slots(1)[0]
        portNum = browser_port
        tKey = browser_env_id
        service = None
        co = None
        finalPorx = None
        if pox is None:
            for i in range(5):
                with self._proxy_lock:
                    service, pox = self.getPox(countryCode, preferred_provider)
                if not pox or not pox.get('http'):
                    logger.warning(
                        'PROXY_PROVIDER_EMPTY provider={} country={} attempt={}',
                        preferred_provider, countryCode, i + 1
                    )
                    time.sleep(1)
                    continue
                # 测试ip
                result = self.test_proxy_ip(pox)
                print(result)
                if result:
                    break
                else:
                    time.sleep(1)
            if not pox or not pox.get('http'):
                raise RuntimeError(f'proxy_provider_unavailable:{preferred_provider}')
            finalPorx = pox['http']
        else:
            finalPorx = pox['http']
        proxy_provider = self._proxy_provider.get(finalPorx, 'existing')
        debug_port = f'127.0.0.1:{portNum}'
        listipox = finalPorx.split('http://')[1]
        listipox = str(listipox).split(':')
        proxy_host = listipox[0]
        proxy_port = listipox[1] if len(listipox) > 1 else ''
        masked_proxy_host = '.'.join(
            [*proxy_host.split('.')[:2], '***', '***']
        ) if proxy_host.count('.') == 3 else (proxy_host[:4] + '***')
        logger.info(
            'TURNSTILE_SESSION_START worker={} provider={} user_hash={} country={} proxy={}:{} browser_tag={} debug_port={}',
            worker_index, proxy_provider, md_hash[:10], countryCode, masked_proxy_host, proxy_port, tKey, portNum
        )
        self.stop_browser(tKey)
        visa_url = self.update_browser(tKey, listipox[0], listipox[1], countryCode)
        time.sleep(1)



        result = self.create_browser(tKey, portNum)
        browser_data = result.get('data') or {}
        webdriver = browser_data.get('driver')
        portNum = browser_data.get('port') or portNum
        debug_port = f'127.0.0.1:{portNum}'
        if not self.wait_browser_debug_port(portNum):
            raise RuntimeError(f'browser_debug_port_timeout:{portNum}')
        co = ChromiumOptions()
        if webdriver:
            co.set_browser_path(webdriver)
        co.set_address(debug_port)

        page = ChromiumPage(addr_or_opts=co)
        page.listen.start()
        time.sleep(1)
        page.set.window.max()
        token = None
        cf = None
        clientsource = None
        worker_headers = {}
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

            elif health_status == 'session_error':
                # 会话过期了，还可以抢救一下，重新加载目标网址
                print("🔄 尝试重新加载目标网址恢复会话...")
                page.get(visa_url)
                page.wait.load_start()
            elif health_status == 'banned_error':
                # 403201 快速刷新并立即复检，避免随后进入 60 秒监听。
                print("🔄 检测到 403201，快速刷新一次复检...")
                page.refresh()
                time.sleep(3)
                if check.check_page_health(page) == 'banned_error':
                    raise ValueError('vfs_403201')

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
                        worker_headers['sec-ch-ua'] = sec
                        worker_headers['User-Agent'] = ua
                        break
                except BaseException as e:
                    pass
            time.sleep(10)
            cf_passed = check.passCfCode(page, visa_url, stop_event)
            if not page.ele('@formcontrolname=username', timeout=1):
                page.get(visa_url)
                time.sleep(10)
                cf_passed = check.passCfCode(page, visa_url, stop_event)
            if not cf_passed:
                check.log_turnstile_diagnostics(
                    page, 'get_token_failed', country=countryCode,
                    user_hash=md_hash[:10], proxy=masked_proxy_host
                )
                raise ValueError("turnstile_widget_error")
            token_ele = page.ele('@name=cf-turnstile-response', timeout=2)
            token = token_ele.value if token_ele else None
            if not token or len(token) < 50:
                check.log_turnstile_diagnostics(
                    page, 'invalid_token', country=countryCode,
                    user_hash=md_hash[:10], proxy=masked_proxy_host
                )
                raise ValueError("turnstile_token_missing")
            print('token', token)
            time.sleep(2)
            cok = page.cookies()
            cf = dealCookies.delCf(cok)
            print('cf', cf)

        except BaseException as e:
            if str(e) in ('turnstile_widget_error', 'turnstile_token_missing', 'vfs_403201'):
                logger.warning('TURNSTILE_PROXY_DISCARDED proxy={} reason={}', masked_proxy_host, str(e))
                pox = None
            logger.exception(
                'TURNSTILE_SESSION_ERROR user_hash={} country={} proxy={} error={}',
                md_hash[:10], countryCode, masked_proxy_host, type(e).__name__
            )
            traceback.print_exc()

        page.listen.stop()

        page.quit()
        del page

        return token, cf, pox, clientsource, worker_headers

    def getTokenInfo(self, pox, countryCode, userName, race_round=0):
        session_key = hashlib.md5(userName.encode('utf-8')).hexdigest()

        # Existing sessions must keep using the browser environment that won
        # the initial race. This keeps proxy, cookies and browser headers bound.
        if pox is not None:
            with self._session_lock:
                winning_browser = self._winning_browser.get(session_key)
            if winning_browser is None:
                winning_browser = self.reserve_browser_slots(1)[0]
                with self._session_lock:
                    self._winning_browser[session_key] = winning_browser
            browser_env_id, browser_port = winning_browser
            result = self._getTokenInfoSingle(
                pox, countryCode, userName, 0,
                browser_env_id=browser_env_id,
                browser_port=browser_port,
            )
            token, cf, result_pox, clientsource, worker_headers = result
            if worker_headers:
                chromHeader.update(worker_headers)
            return token, cf, result_pox, clientsource

        browser_slots = self.reserve_browser_slots(BROWSER_RACE_COUNT)
        worker_count = len(browser_slots)
        if worker_count < 2:
            browser_env_id, browser_port = browser_slots[0]
            result = self._getTokenInfoSingle(
                None, countryCode, userName, 0,
                preferred_provider='ipzan',
                browser_env_id=browser_env_id,
                browser_port=browser_port,
            )
            token, cf, result_pox, clientsource, worker_headers = result
            if token and len(token) >= 50 and result_pox is not None:
                with self._session_lock:
                    self._winning_browser[session_key] = (browser_env_id, browser_port)
            if worker_headers:
                chromHeader.update(worker_headers)
            return token, cf, result_pox, clientsource

        executor = ThreadPoolExecutor(max_workers=worker_count)
        race_stop = threading.Event()
        worker_providers = ['shanchen' if index % 2 == 0 else 'ipzan' for index in range(worker_count)]
        futures = {
            executor.submit(
                self._getTokenInfoSingle,
                None,
                countryCode,
                userName,
                index,
                race_stop,
                worker_providers[index],
                browser_slots[index][0],
                browser_slots[index][1],
            ): index
            for index in range(worker_count)
        }
        last_result = (None, None, None, None, {})
        try:
            for future in as_completed(futures):
                worker_index = futures[future]
                try:
                    result = future.result()
                except BaseException:
                    logger.exception('TURNSTILE_RACE_WORKER_ERROR worker={}', worker_index)
                    continue
                last_result = result
                token, cf, result_pox, clientsource, worker_headers = result
                if token and len(token) >= 50 and result_pox is not None:
                    race_stop.set()
                    with self._session_lock:
                        self._winning_browser[session_key] = browser_slots[worker_index]
                    if worker_headers:
                        chromHeader.update(worker_headers)
                    logger.info('TURNSTILE_RACE_WINNER worker={} user_hash={}', worker_index, session_key[:10])
                    for pending in futures:
                        if pending is not future:
                            pending.cancel()
                    executor.shutdown(wait=False, cancel_futures=True)
                    return token, cf, result_pox, clientsource
        finally:
            executor.shutdown(wait=False, cancel_futures=True)

        token, cf, result_pox, clientsource, worker_headers = last_result
        if race_round + 1 < BROWSER_RACE_ROUNDS:
            logger.warning(
                'TURNSTILE_RACE_RETRY round={} next_round={} user_hash={}',
                race_round + 1, race_round + 2, session_key[:10]
            )
            return self.getTokenInfo(None, countryCode, userName, race_round + 1)
        return token, cf, result_pox, clientsource


    # def getTokenInfo(self, pox, countryCode):
    #     portList = [19210, 19301]
    #     ctNum = self.cTN % len(portList)
    #
    #     portNum = portList[ctNum]
    #
    #
    #     cNum = self.cTN % len(tagList)
    #     self.cTN = self.cTN + 1
    #     tKey = tagList[cNum]
    #     service = None
    #     co = None
    #     finalPorx = None
    #     if pox is None:
    #         for i in range(5):
    #             service, pox = self.getPox(countryCode)
    #             # 测试ip
    #             result = self.test_proxy_ip(pox)
    #             print(result)
    #             if result:
    #                 break
    #             else:
    #                 time.sleep(1)
    #         finalPorx = pox['http']
    #     else:
    #         finalPorx = pox['http']
    #     debug_port = f'127.0.0.1:{portNum}'
    #     listipox = finalPorx.split('http://')[1]
    #     listipox = str(listipox).split(':')
    #     visa_url = self.update_browser(tKey, listipox[0], listipox[1])
    #     time.sleep(1)
    #
    #     result = self.create_browser(tKey, portNum)
    #     time.sleep(10)
    #     webdriver = result['data']['driver']
    #     co = ChromiumOptions()
    #     co.set_browser_path(webdriver)
    #     co.set_address(debug_port)
    #
    #     page = ChromiumPage(addr_or_opts=co)
    #     page.listen.start()
    #     time.sleep(1)
    #     page.set.window.max()
    #     token = None
    #     cf = None
    #     clientsource = None
    #     try:
    #
    #         health_status = check.check_page_health(page)
    #
    #         if health_status == 'proxy_error' or health_status == 'server_error':
    #             # 代理挂了或者服务器炸了，刷新也没用，直接跳出，让外层代码换个代理重试
    #             print("🛑 页面存在致命错误，终止当前 CF 破解循环，准备更换代理或重试...")
    #             raise ValueError("页面存在致命错误，终止当前 CF 破解循环，准备更换代理或重试")
    #
    #         elif health_status in  ['session_error', 'banned_error']:
    #             # 会话过期了，还可以抢救一下，重新加载目标网址
    #             print("🔄 尝试重新加载目标网址恢复会话...")
    #             page.get(visa_url)
    #             page.wait.load_start()
    #
    #         if check.handle_stuck_loader(page):
    #             print("🔄 刚才因 Loader 卡死执行了刷新，重新开始本轮探测...")
    #
    #         for packet in page.listen.steps(timeout=30):
    #             res_text = packet.request.headers
    #             try:
    #                 if res_text['clientsource'] is not None and res_text['clientsource'] != "":
    #                     print(packet.url)
    #                     clientsource = res_text['clientsource']
    #                     print('clientsource', clientsource)
    #                     ua = res_text['User-Agent']
    #                     sec = res_text['sec-ch-ua']
    #                     chromHeader['sec-ch-ua'] = sec
    #                     chromHeader['User-Agent'] = ua
    #                     break
    #             except BaseException as e:
    #                 print(e)
    #         time.sleep(5)
    #         check.passCfCode(page, visa_url)
    #         if not page.ele('@formcontrolname=username', timeout=1):
    #             page.get(visa_url)
    #             time.sleep(5)
    #             check.passCfCode(page, visa_url)
    #         token = page.ele('@name=cf-turnstile-response').value
    #         time.sleep(2)
    #         cok = page.cookies()
    #         cf = dealCookies.delCf(cok)
    #         print('cf', cf)
    #
    #     except BaseException as e:
    #         print(e)
    #
    #     page.listen.stop()
    #
    #     page.quit()
    #     del page
    #
    #     return token, cf, pox, clientsource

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

        if countryCode in ['deu', 'ita', 'bra']:

            if iCode in ['chn']:
                resp = dealApi.creatAccountOpt(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                               clientsource, language, languageDetail, cok)
                print(resp.text)

                try:
                    otp_response = resp.json()
                except (TypeError, ValueError):
                    print("generateuserotp returned a non-JSON response")
                    return False

                if resp.status_code != 200 or otp_response.get("isOTPSend") is not True:
                    print("generateuserotp failed", otp_response)
                    return False

                for i in range(3):
                    if opt is None:
                        opt = getOpt.getPhoneOpt(mobilePhone, False)

                opt = str(opt).strip() if opt is not None else ""
                if not (len(opt) == 6 and opt.isdigit()):
                    print("No valid six-digit registration OTP was received")
                    return False
        print('opt', opt)
        if countryCode in ['deu', 'ita', 'bra']:
            token, refreshed_cookies, pox, clientsource = self.getTokenInfo(pox, countryCode, userName)
            # Keep the registration-session marker used when the OTP was issued,
            # while refreshing the Cloudflare cookies/token for the final submit.
            cok = dealCookies.delCfS(cok) + refreshed_cookies
        print(pox)
        resp = dealApi.creatAccount(userName, token, mobilePhone, countryCode, pox, impersonateStr, headers,
                                    clientsource, language, languageDetail, cok, opt)
        print(resp.text)
        time.sleep(30)
        resp = resp.json()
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
                activation_success = self._wait_for_account_activation(page, activation_link, userName)
                registrationFlag = activation_success

                if activation_success and countryCode in ['deu', 'ita', 'bra']:
                    if change_phone_flage:
                        countryChnName = dictCountryName[countryCode]
                        thirdParty.editAccountRecord(countryChnName, userName, mobilePhone, accountId)
            else:
                logger.error('ACCOUNT_ACTIVATION_LINK_MISSING account={}', userName)
                registrationFlag = False
            page.quit()
        return registrationFlag


    def _wait_for_account_activation(self, page, activation_link, userName, max_refreshes=3, wait_seconds=20):
        """Open the activation link and retry transient 403/error pages."""
        page.get(activation_link)

        for attempt in range(max_refreshes + 1):
            deadline = time.time() + wait_seconds
            failure_detected = False

            while time.time() < deadline:
                current_url = page.url or ''
                if '/login' in current_url:
                    logger.info(
                        'ACCOUNT_ACTIVATION_SUCCESS account={} attempt={} url={}',
                        userName, attempt + 1, current_url
                    )
                    return True

                try:
                    page_text = '{} {}'.format(page.title or '', page.html or '').lower()
                except BaseException as e:
                    logger.warning(
                        'ACCOUNT_ACTIVATION_PAGE_READ_FAILED account={} attempt={} error={}',
                        userName, attempt + 1, e
                    )
                    page_text = ''

                failure_markers = (
                    '403', 'forbidden', 'access denied', 'request blocked',
                    'error 403', '无法访问此网站', 'err_tunnel_connection_failed'
                )
                if any(marker in page_text for marker in failure_markers):
                    failure_detected = True
                    logger.warning(
                        'ACCOUNT_ACTIVATION_TRANSIENT_FAILURE account={} attempt={} url={}',
                        userName, attempt + 1, current_url
                    )
                    break

                time.sleep(1)

            if attempt >= max_refreshes:
                break

            logger.info(
                'ACCOUNT_ACTIVATION_REFRESH account={} refresh={} reason={}',
                userName, attempt + 1, '403_or_error' if failure_detected else 'redirect_timeout'
            )
            time.sleep(3)
            page.refresh()

        logger.error(
            'ACCOUNT_ACTIVATION_FAILED account={} attempts={} url={}',
            userName, max_refreshes + 1, page.url or ''
        )
        return False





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



    def getCf(self, cok, countryCode, urlName, userName, proxies=None):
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

        print('cok', cok)

        return cok, proxies, chromHeader, clientsource
    def update_request_params(self, pox=None):

        random_number = random.randint(0, len(clientsourceList) - 1)
        clientsource = clientsourceList[random_number]
        if self.c_impersonateStr >= len(arrimpersonate):
            self.c_impersonateStr = 0
        impersonateStr = arrimpersonate[self.c_impersonateStr]
        self.c_impersonateStr = self.c_impersonateStr + 1

        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]

        return pox, clientsource, impersonateStr, language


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
            activation_success = self._wait_for_account_activation(page, activation_link, userName)
        else:
            logger.error('ACCOUNT_ACTIVATION_LINK_MISSING account={}', userName)
            activation_success = False
        page.quit()
        return activation_success
    def getToken(self, countyCode, opt, userName, password, mobilePhone, accountId, proxies, temp_acc):
        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]
        lanDel = languageDetailDict[language]
        random_number = random.randint(0, len(clientsourceList) - 1)
        random_number_ps = random.randint(0, len(passworkList) - 1)
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number_im]

        token, cf, proxies, clientsource = self.getTokenInfo(proxies, countyCode, userName)
        if clientsource is None or len(str(clientsource)) < 4:
            clientsource = self.default_sc
        else:
            self.default_sc = clientsource

        r = None
        forNum = 3
        errSleeptimeNum = 30
        if temp_acc  is not None and  temp_acc == 'Invalid Sender User' :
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

            registrationFlag = self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode,
                                                   impersonateStr,
                                                   chromHeader, clientsourceList[random_number], language, lanDel, cf,
                                                   'chn',
                                                   accountId)
            if registrationFlag:
                return None, None, None, None, None
            else:
                return 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User'

        for i in range(forNum):
            if token is None or len(token) < 2:
                print('当前token为Null')
                return

            try:
                r = dealApi.method_login(cf, clientsource, countyCode, 'chn', impersonateStr, lanDel, language, opt,
                                         proxies, token, userName, chromHeader, passworkList[random_number_ps])

                if "You are being rate limited" in r.text:
                    print('You are being rate limited')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    proxies, clientsource, impersonateStr, language = self.update_request_params(proxies)
                    continue

                if "Sorry, you have been blocked" in r.text:
                    print('Sorry, you have been blocked')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    proxies, clientsource, impersonateStr, language = self.update_request_params(proxies)
                    continue
                if "Just a moment" in r.text:
                    print('Just a moment')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    proxies, clientsource, impersonateStr, language = self.update_request_params(proxies)
                    continue
                parsed_data = json.loads(r.text)
                error = parsed_data['error']

                if error is not None:
                    description1 = error['description']

                    if 'Invalid Sender User' in description1 or 'Invalid Logins' in description1:
                        print('Invalid Sender User', userName)
                        break

                    time.sleep(3)
                    if i == forNum - 1:
                        continue
                    proxies, clientsource, impersonateStr, language = self.update_request_params(proxies)
                    continue

            except BaseException as e:
                print(e)
                time.sleep(errSleeptimeNum)
                if i == forNum - 1:
                    continue
                proxies, clientsource, impersonateStr, language = self.update_request_params(proxies)
                continue

            break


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



                registrationFlag = self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                    chromHeader, clientsourceList[random_number], language, lanDel, cf, 'chn',
                                    accountId)
                if registrationFlag:
                    return None, None, None, None, None
                else:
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
                                    chromHeader, clientsourceList[random_number], language, lanDel, cf, 'chn',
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



                registrationFlag = self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                    chromHeader, clientsourceList[random_number], language, lanDel, cf, 'chn',
                                    accountId)
                if registrationFlag:
                    return None, None, None, None, None
                else:
                    return 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User', 'Invalid Sender User'

            else:
                print(f'遇到其他类型的登录错误: {description}')
                return None, None, None, None, None

        else:
            if 'cf_clearance' not in cok:
                cf = dealCookies.delCfF(cf)
                cok = cok + cf
            if accessToken is None:
                if opt is None and countyCode in ['pol', 'ita', 'deu', 'bra']:
                    logger.info(f"OTP is required before accessToken is issued: user={userName}")
                    return 'OTP_REQUIRED', cok, chromHeader, proxies, clientsource
                logger.error(f"login response has no accessToken: user={userName}, response={r.text}")
                return None, None, None, proxies, clientsource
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









