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
from checkCode import checkCode, VfsBannedError, ProxyUnreachableError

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
from account_environment import (
    acquire_account_environment,
    discard_account_environment,
    get_account_browser_headers,
    mark_account_exit_bad,
    mark_account_exit_banned,
    update_account_browser_identity,
)
from main_config import get_config


def _page_is_proxy_error(page) -> bool:
    """检测浏览器是否因 Mihomo 出口断连出现 ERR_CONNECTION_CLOSED 等错误页。"""
    return check.is_proxy_error_page(page)


def _page_is_vfs_banned(page) -> bool:
    """检测页面是否返回 VFS 403201 出口限流。"""
    try:
        body_ele = page.ele('tag:body', timeout=0.5)
        if body_ele:
            body_text = body_ele.text
            return bool(body_text and '"code": "403201"' in body_text)
    except Exception:
        pass
    return False


def _account_key(country_code, user_name):
    # 账户邮箱全局唯一，直接用账号作为环境 owner_key，
    # 使主流程可用同一 key 取得该账户当前有效的 Mihomo 代理。
    return str(user_name).strip()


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
        """获取单个账户的 CF token / cookie；遇 VFS 403201 或代理出口断连自动拉黑节点并换 IP 重试。"""
        owner_key = _account_key(countryCode, userName)
        config = get_config()
        max_rotations = max(0, config.banned_rotation_attempts)
        max_proxy_rotations = max(0, config.network_rotation_attempts)
        proxy_rotations = 0
        token = None
        cf = None
        clientsource = None
        env = None
        pox = {}

        def _on_banned():
            mark_account_exit_banned(owner_key, "vfs_403201", config)

        def _rotate_if_allowed(rotation):
            if rotation < max_rotations:
                _on_banned()
                print(f"🔄 VFS 403201 出口限流，拉黑节点并自动换 IP 重试 "
                      f"({rotation + 1}/{max_rotations})...", flush=True)
                return True
            print("🚨 VFS 403201 出口限流，已达换 IP 上限，本轮停止重试", flush=True)
            return False

        def _rotate_proxy():
            nonlocal proxy_rotations
            if proxy_rotations >= max_proxy_rotations:
                print("🚨 代理出口连续断连，已达换 IP 上限，本轮停止重试", flush=True)
                return False
            proxy_rotations += 1
            mark_account_exit_bad(
                owner_key, "proxy_connection_closed", config, ttl_seconds=180
            )
            print(f"🔄 代理出口连接被关闭（ERR_CONNECTION_CLOSED），拉黑节点并换 IP 重试 "
                  f"({proxy_rotations}/{max_proxy_rotations})...", flush=True)
            return True

        class _ProxyRotated(Exception):
            """当前出口已拉黑并允许重建，外层应进入下一轮。"""

        class _ProxyDeadStop(Exception):
            """代理出口连续断连且已达轮换上限。"""

        def _assert_proxy_alive(page):
            """检测到代理出口断连时拉黑节点，并中断当前环境重建。"""
            if _page_is_proxy_error(page):
                print("🚨 代理出口连接被关闭（ERR_CONNECTION_CLOSED），当前环境不可用", flush=True)
                if _rotate_proxy():
                    raise _ProxyRotated()
                raise _ProxyDeadStop()

        for rotation in range(max_rotations + 1):
            env = acquire_account_environment(
                owner_key, force_new=(rotation > 0 or proxy_rotations > 0), config=config
            )
            pox = dict(env.proxies)
            page = None
            try:
                page = ChromiumPage(addr_or_opts=f"127.0.0.1:{env.debug_port}")
                page.set.cookies.clear()
                page.listen.start()
                page.set.window.max()
                cL = ['che', 'aut', 'cze', 'nor', 'isl', 'prt', 'hrv', 'swe', 'hun', 'dnk', 'fin']
                iCodeList = ['sgp', 'cyp', 'can', 'chn', 'usa']
                clCode = random.choice(cL)
                ilCode = random.choice(iCodeList)
                cLl = random.choice(languageList)
                visaUrl = f'https://visa.vfsglobal.com/{ilCode}/{cLl}/{clCode}/login'
                page.get(visaUrl)

                _assert_proxy_alive(page)
                time.sleep(3)
                _assert_proxy_alive(page)
                if _page_is_vfs_banned(page):
                    print("🚨 致命拦截：检测到 403201 错误，IP 被封禁或请求过于频繁！", flush=True)
                    if _rotate_if_allowed(rotation):
                        continue
                time.sleep(7)
                _assert_proxy_alive(page)
                if _page_is_vfs_banned(page):
                    print("🚨 致命拦截：检测到 403201 错误，IP 被封禁或请求过于频繁！", flush=True)
                    if _rotate_if_allowed(rotation):
                        continue

                listen_start_time = time.time()
                listen_action = None
                while time.time() - listen_start_time < 100:
                    try:
                        packets = page.listen.steps(timeout=3)
                    except Exception:
                        packets = ()
                    for packet in packets:
                        try:
                            res_text = packet.request.headers
                            # 使用 .get() 安全地获取键值，避免抛出 KeyError
                            clientsource = res_text.get('clientsource')

                            # 检查 clientsource 是否不为 None 且不是空字符串
                            if clientsource:
                                print(packet.url)
                                print('clientsource', clientsource)
                                ua = res_text.get('User-Agent', '')
                                sec = res_text.get('sec-ch-ua', '')
                                identity = {}
                                if ua:
                                    identity['User-Agent'] = ua
                                if sec:
                                    identity['sec-ch-ua'] = sec
                                update_account_browser_identity(owner_key, identity)
                                break
                        except Exception as e:
                            print(f"处理数据包时出错: {e}")
                    if clientsource:
                        break
                    _assert_proxy_alive(page)
                    if _page_is_vfs_banned(page):
                        print("🚨 致命拦截：检测到 403201 错误，IP 被封禁或请求过于频繁！", flush=True)
                        listen_action = 'banned' if _rotate_if_allowed(rotation) else 'stop'
                        break
                    time.sleep(0.2)
                if listen_action == 'proxy_rotated':
                    continue
                if listen_action == 'stop':
                    break
                if listen_action == 'banned':
                    continue

                _assert_proxy_alive(page)
                if _page_is_vfs_banned(page):
                    print("🚨 致命拦截：检测到 403201 错误，IP 被封禁或请求过于频繁！", flush=True)
                    if _rotate_if_allowed(rotation):
                        continue

                banned_callback = _on_banned if rotation < max_rotations else None
                on_proxy_error = lambda: None
                cf_passed = check.passCfCode(
                    page, visaUrl, on_banned=banned_callback, on_proxy_error=on_proxy_error
                )
                if not cf_passed:
                    print('🛑 CF 验证未通过（无 token），拉黑当前出口并换节点重试', flush=True)
                    if rotation < max_rotations:
                        mark_account_exit_bad(
                            owner_key, "cf_turnstile_failed", config, ttl_seconds=180
                        )
                        continue
                    break
                if _page_is_vfs_banned(page):
                    if _rotate_if_allowed(rotation):
                        continue
                if not page.ele('@formcontrolname=username', timeout=1):
                    _assert_proxy_alive(page)
                    page.refresh()
                    time.sleep(10)
                    _assert_proxy_alive(page)
                    if not check.passCfCode(
                        page, visaUrl, on_banned=banned_callback, on_proxy_error=on_proxy_error
                    ):
                        print('🛑 刷新后 CF 验证仍未通过，换节点重试', flush=True)
                        if rotation < max_rotations:
                            mark_account_exit_bad(
                                owner_key, "cf_turnstile_failed", config, ttl_seconds=180
                            )
                            continue
                        break
                    if _page_is_vfs_banned(page):
                        if _rotate_if_allowed(rotation):
                            continue

                token_ele = page.ele('@name=cf-turnstile-response', timeout=1)
                token = (token_ele.value if token_ele else '') or ''
                if not token:
                    print('🛑 cf-turnstile-response 为空，跳过本轮换节点', flush=True)
                    if rotation < max_rotations:
                        continue
                    break
                time.sleep(2)
                cok = page.cookies()
                cf = dealCookies.delCf(cok)
                break

            except _ProxyRotated:
                continue
            except _ProxyDeadStop:
                discard_account_environment(
                    owner_key, "proxy_unreachable_final", config=config, cooldown=False
                )
                break
            except ProxyUnreachableError as e:
                print(f"🚨 {e}", flush=True)
                if _rotate_proxy():
                    continue
                discard_account_environment(
                    owner_key, "proxy_unreachable_final", config=config, cooldown=False
                )
                break
            except VfsBannedError:
                if not _rotate_if_allowed(rotation):
                    break
                continue
            except BaseException as e:
                print(e)
                if _page_is_proxy_error(page):
                    if _rotate_proxy():
                        continue
                    discard_account_environment(
                        owner_key, "proxy_unreachable_final", config=config, cooldown=False
                    )
                    break
                discard_account_environment(owner_key, "get_token_info_failed", config=config)
                break
            finally:
                if page is not None:
                    try:
                        page.listen.stop()
                    except Exception:
                        pass
                # TgeBrowser 环境在 TTL 内复用，不调用 page.quit()，由账户环境管理器统一回收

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
        # 复用该账户的 TgeBrowser 指纹环境打开激活链接
        page = ChromiumPage(addr_or_opts=f"127.0.0.1:{acquire_account_environment(_account_key(countryCode, userName)).debug_port}")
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

        page = ChromiumPage(addr_or_opts=f"127.0.0.1:{acquire_account_environment(_account_key(countryCode, userName)).debug_port}")
        if activation_link is not None:
            page.get(activation_link)

            if countryCode in ['ita', 'deu']:
                if iCode in ['chn']:
                    if change_phone_flage:
                        countryChnName = dictCountryName[countryCode]
                        thirdParty.editAccountRecord(countryChnName, userName, mobilePhone, accountId)
            check.passCfCode(page, activation_link)
            time.sleep(10)
            # 不调用 page.quit()：TgeBrowser 环境需保留供后续任务复用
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

        headers = dict(chromHeader)
        headers.update(get_account_browser_headers(_account_key(countryCode, userName)))
        return cok, proxies, headers, clientsource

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

        headers = dict(chromHeader)
        headers.update(get_account_browser_headers(_account_key(countryCode, logUser)))
        return cok, proxies, headers, clientsource

    def getToken(self, countyCode, opt, userName, password, mobilePhone, iCode, accountId, proxies):
        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]
        lanDel = languageDetailDict[language]
        random_number = random.randint(0, len(clientsourceList) - 1)
        random_number_ps = random.randint(0, len(passworkList) - 1)
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        owner_key = _account_key(countyCode, userName)
        # TLS 指纹与 TgeBrowser 浏览器主版本对齐，避免 curl_cffi 与浏览器身份冲突
        impersonateStr = get_config().business_impersonate or arrimpersonate[random_number_im]
        account_headers = dict(chromHeader)
        account_headers.update(get_account_browser_headers(owner_key))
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
        if not token or len(token) < 10:
            # for循环正常遍历完3次都没break，说明3次全部失败
            raise Exception("获取token连续3次失败，终止程序")
        print('proxies', proxies)
        r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt, proxies,
                                 token, userName, account_headers, passworkList[random_number_ps])
        print(r.text)
        if "Sorry, you have been blocked" in r.text:
            print('Sorry, you have been blocked')
            time.sleep(40)
            r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt,
                                     proxies,
                                     token, userName, account_headers, passworkList[random_number_ps])
            print(r.text)
            if "Sorry, you have been blocked" in r.text:
                print('Sorry, you have been blocked')
                time.sleep(40)
                r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt,
                                         proxies,
                                         token, userName, account_headers, passworkList[random_number_ps])
                print(r.text)
                if "Sorry, you have been blocked" in r.text:
                    print('Sorry, you have been blocked')
                    time.sleep(40)
                    r = dealApi.method_login(cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt,
                                             proxies,
                                             token, userName, account_headers, passworkList[random_number_ps])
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

                if not token or len(token) < 10:
                    # for循环正常遍历完3次都没break，说明3次全部失败
                    raise Exception("获取token连续3次失败，终止程序")

                self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                    account_headers, clientsourceList[random_number], language, lanDel, cf, iCode,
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

                if not token or len(token) < 10:
                    # for循环正常遍历完3次都没break，说明3次全部失败
                    raise Exception("获取token连续3次失败，终止程序")
                self.re_createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                       account_headers, clientsourceList[random_number], language, lanDel, cf, iCode,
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

                if not token or len(token) < 10:
                    # for循环正常遍历完3次都没break，说明3次全部失败
                    raise Exception("获取token连续3次失败，终止程序")

                self.createdAccount(userName, password, mobilePhone, token, proxies, countyCode, impersonateStr,
                                    account_headers, clientsourceList[random_number], language, lanDel, cf, iCode,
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
                return 'success', cok, account_headers, proxies, clientsource
            return accessToken, cok, account_headers, proxies, clientsource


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









