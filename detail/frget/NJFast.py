import asyncio
import traceback
import os
import re
import time
from datetime import datetime, timedelta, timezone
from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeoutError
from robbt import Robbit
from thirdParty import thirdParty
from ClashProxyManager import ClashProxyManager
import random
import string
manager = ClashProxyManager()
thirdParty = thirdParty()
from porxClass import porxClass

porxClass = porxClass()
from dateutil.relativedelta import relativedelta
from imap_tools import MailBox
import zmail
swich_flag = True
main_name = '广州旅游'
# main_name = '上海旅游'
# main_name = '成都旅游'
dictAccount, get_account, need_search_mon, dictNeedDateKey, vip_arr, dictNeedTimeKey = manager.getConfig(main_name)
import openpyxl
dictHaveDateKey = {}

month_ch_en = {'January': '01', 'February': '02', 'March': '03', 'April': '04', 'May': '05', 'June': '06',
               'July': '07', 'August': '08', 'September': '09', 'October': '10', 'November': '11', 'December': '12'}

robbit = Robbit()
tex_flag = True
from pynocaptcha import ReCaptchaUniversalCracker
import requests

dictCenter = {
    '北京': 'Beijing', '广州': 'Canton', '长沙': 'Changsha', '成都': 'Chengdu',
    '重庆': 'Chongqing', '福州': 'Fuzhou', '杭州': 'Hangzhou', '济南': 'Jinan',
    '昆明': 'Kunming', '南京': 'Nankin', '上海': 'Shanghai', '沈阳': 'Shenyang',
    '深圳': 'Shenzhen', '武汉': 'Wuhan', '伦敦': 'London', '爱丁堡': 'Edinburgh',
    '曼彻斯特': 'Manchester', '西安': 'Xian'
}
dictVisaType = {'旅游': 'Tourism', '商务': 'Business', '探亲': 'Family or private visit'}
dictCenterUrl = {
    '北京': 'cnBJS2fr', '广州': 'cnCAN2fr', '长沙': 'cnCSX2fr', '成都': 'cnCNG2fr',
    '重庆': 'cnCKG2fr', '福州': 'cnFOC2fr', '杭州': 'cnHGH2fr', '济南': 'cnTNA2fr',
    '昆明': 'cnKMG2fr', '南京': 'cnNKG2fr', '上海': 'cnSHA2fr', '沈阳': 'cnSHE2fr',
    '深圳': 'cnSZX2fr', '武汉': 'cnWUH2fr', '伦敦': 'gbLON2fr', '西安': 'cnXIY2fr'
}
ukcenter = ['伦敦', '爱丁堡', '曼彻斯特']
dictPassword = {
    'chen13418886115@163.com': 'Woainiccl001@', 'chen13418886116@163.com': 'Woainiccl001@',
    'chen13418886117@163.com': 'Woainiccl001@', 'chen13418886118@163.com': 'Woainiccl001@',
    'chen13418886119@163.com': 'Woainiccl001@', 'chen13418886120@163.com': 'Woainiccl001@',
    'chen13418886130@163.com': 'Woainiccl001@', 'chen13418886135@163.com': 'Woainiccl001@',
    'chen13418886136@163.com': 'Woainiccl001@', 'chen13418886137@163.com': 'Woainiccl001@',
    'chen13418886138@163.com': 'Woainiccl001@', 'chen13418886139@163.com': 'Woainiccl001@',
    'chen13418886140@163.com': 'Woainiccl001@', 'chen13418886141@163.com': 'Woainiccl001@',
    'chen13418886142@163.com': 'Pass888888888', 'chen13418886144@163.com': 'Woainiccl001@',
    'chen13418886145@163.com': 'Woainiccl001@', 'chen13418886146@163.com': 'Woainiccl001@',
    'chen13418886147@163.com': 'Woainiccl001@', 'chen13418886148@163.com': 'Woainiccl001@',
    'chen13418886114@163.com': 'Woainiccl001@', 'chen13418886134@163.com': 'Aa123456789!',
    'chen13418886774@163.com': 'Woainiccl001@', '759528933@qq.com': 'Zjy15973212818',
    '13432991018@163.com': 'Visa12345678@', 'huangvisa20240703@163.com': 'Visa12345678@',
    '2794672257@QQ.COM': 'Visa12345678@', 'chen13418886664@163.com': 'Woainiccl001@',
}
swich_pox = False
class StartFrFinal:
    async def checkState(self, page):
        html_content = await page.content()

        if "Error 1005" in html_content:
            print("遭到封鎖：IP 網段被網站拒絕 (Error 1005)")
            try:
                if swich_pox:
                    manager.switch_to_next_node()

            except Exception as e:
                print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                await asyncio.sleep(2)
                await page.reload()
                await asyncio.sleep(5)



        block_msg = page.locator("text='Sorry, you have been blocked'").first
        if await block_msg.is_visible():
            # 最多循环 20 次
            for _ in range(20):
                # 如果还在显示，就等待10秒
                if await block_msg.is_visible():
                    await page.reload()
                    await asyncio.sleep(2)
                else:
                    await asyncio.sleep(2)
                    if await block_msg.is_visible():
                        await page.reload()
                        await asyncio.sleep(2)
                    else:
                        # 元素消失了，提前跳出
                        break
        if await page.locator("#waitTime").is_visible():
            while True:
                # 如果当前没看到排队文本
                if not await page.locator("#waitTime").is_visible():
                    # 不要立刻跳出！等 3 秒钟（给页面刷新的时间）
                    await asyncio.sleep(3)
                    # 再次确认，如果还是没有，说明真正离开了排队室
                    if not await page.locator("#waitTime").is_visible():
                        print("✅ 排队结束，准备进入正式页面！")
                        break

                print("⏳ 仍在排队中...")
                await asyncio.sleep(10)


    async def test_proxy_ip(self, prox):
        """
        精简版：循环调用地址判断，任意一个成功即返回 True
        """
        test_urls = [
            "https://www.baidu.com",
            "http://ip.cn/api/index?ip=&type=0"
        ]

        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }

        # 包装为同步内部函数，用 to_thread 丢给线程池跑，防止阻塞 async
        def _do_req(url):
            return requests.get(
                url,
                proxies=prox,
                timeout=8,  # 超时稍微缩短点，测得快
                verify=False,
                headers=headers,
                allow_redirects=True
            )

        for url in test_urls:
            try:
                resp = await asyncio.to_thread(_do_req, url)
                if 200 <= resp.status_code < 400:
                    print(f"✅ 代理有效: {url}")
                    return True
            except Exception as e:
                print(f"⚠️ 尝试 {url} 失败: 请求超时或断开")
                continue

        return False

    # ==========================================
    # 🌟 新增：代理存活检测机制
    # ==========================================
    async def check_ip_alive(self, page):
        """
        在刷新页面或翻页前，快速探针检测代理IP是否仍然有效。
        利用极轻量的无状态地址测试，超时设为极短(5秒)。
        """
        try:
            # 使用 http://cp.cloudflare.com/ 或者 Google 的 204 端点，响应极快且只占用几字节
            resp = await page.request.get("http://cp.cloudflare.com/", timeout=5000)
            if resp.status == 204 or resp.ok:
                return True
            return False
        except Exception as e:
            print(f"⚠️ 代理IP健康检测未通过 (请求异常或超时): {e}")
            return False

    async def get_recaptcha2_token(self, max_retries=20, sleep_time=3):
        sitekey = "6LcDpXcfAAAAAM7wOEsF_38DNsL20tTvPTKxpyn0"
        page_url = "https://i2-auth.visas-fr.tlscontact.com/auth/realms/atlas/protocol/openid-connect/auth"
        print(f"🚀 [NopeCHA] 准备解决 reCAPTCHA v2 | URL: {page_url}")
        api_key = 'sub_1TTWduCRwBwvt6ptwVVHMx5F'
        base_url = 'https://api.nopecha.com/v1/token/recaptcha2'

        payload = {
            "sitekey": sitekey,
            "url": page_url
        }
        headers = {
            "Authorization": f"Basic {api_key}",
            "Content-Type": "application/json"
        }
        try:
            post_resp = requests.post(base_url, headers=headers, json=payload, timeout=10)
            post_data = post_resp.json()
            job_id = post_data.get("data")
            if not job_id:
                return None
        except Exception as e:
            return None

        get_params = {"id": job_id}
        for i in range(max_retries):
            time.sleep(sleep_time)
            try:
                get_resp = requests.get(base_url, headers=headers, params=get_params, timeout=10)
                result_data = get_resp.json()
                token = result_data.get("data")
                if token:
                    return token
            except Exception as e:
                pass
        return None

    async def global_clean(self, page):
        try:
            await page.evaluate("""() => {
                const bad = ['.onetrust-pc-dark-filter', '#onetrust-banner-sdk', '.ot-sdk-container', '.modal-backdrop', '.TlsOverlay'];
                bad.forEach(s => document.querySelector(s)?.remove());
                document.body.style.setProperty('overflow', 'auto', 'important');
            }""")
        except:
            pass

    async def pass_cf_logic(self, page):
        for gg in range(50):

            # 1. 业务成功条件：页面正常加载出来了
            if await page.locator("#email-input-field").is_visible() or \
                    await page.locator('[data-testid="email"]').is_visible() or \
                    await page.locator("text=Application manager").is_visible() or \
                    await page.locator("span:has-text('LOG IN')").is_visible() or \
                    await page.locator('#select-country').is_visible() or \
                    await page.get_by_label("User icon").is_visible():
                print("✅ 成功进入目标页面！")
                return True
            if gg > 4:
                cf_frame_found = True
                for frame in page.frames:
                    if "challenges.cloudflare.com" in frame.url:
                        cf_frame_found = False
                        break
                if cf_frame_found:
                    print('通过cf盾')
                    return True
            await asyncio.sleep(random.uniform(3, 6))
            for frame in page.frames:
                if "challenges.cloudflare.com" in frame.url:
                    try:
                        box = await (await frame.frame_element()).bounding_box()
                        if box:
                            target_x = box['x'] + random.uniform(25, 40)
                            target_y = box['y'] + box['height'] / 2 + random.uniform(-10, 10)
                            await page.mouse.move(target_x - random.randint(10, 20), target_y + random.randint(5, 15),
                                                  steps=random.randint(5, 8))
                            await asyncio.sleep(random.uniform(0.1, 0.3))
                            await page.mouse.move(target_x, target_y, steps=random.randint(10, 20))
                            await asyncio.sleep(random.uniform(0.3, 0.7))
                            await page.mouse.down()
                            await asyncio.sleep(random.uniform(0.05, 0.15))
                            await page.mouse.up()
                            await page.mouse.move(target_x + random.randint(100, 200),
                                                  target_y + random.randint(50, 100), steps=10)
                            print("🛡️ 已使用高级拟人轨迹点击 CF 盾...")
                            await asyncio.sleep(random.uniform(4, 6))
                    except:
                        continue
            await asyncio.sleep(1)
        return False

    async def execute_login_flow(self, page, user, pwd, center, book_status, row=None):
        url = f"https://visas-fr.tlscontact.com/en-us/country/cn/vac/{center}"
        print(f"🌐 访问中心: {url}")

        try:
            await page.goto(url, wait_until="domcontentloaded", timeout=60000)
        except Exception as e:
            print(f"❌ 访问登录页失败，可能是代理不通畅: {e}")
            return False

        await asyncio.sleep(1)
        await self.checkState(page)


        await self.pass_cf_logic(page)

        await asyncio.sleep(1)
        await self.checkState(page)
        await asyncio.sleep(1)
        await self.checkState(page)

        user_icon = page.get_by_label("User icon")
        await self.checkState(page)
        if await user_icon.is_visible():
            print("👤 检测到登录状态，检查账号一致性...")
            await user_icon.click()
            await asyncio.sleep(2)
            if await page.locator("#logout").is_visible():
                if book_status in ['预约', '第二次登录']:
                    await page.locator("#logout").click()
                    await asyncio.sleep(3)
                    await self.pass_cf_logic(page)
                    if book_status == '第二次登录':
                        return False
                    return await self.execute_login_flow(page, user, pwd, center, '第二次登录')
                else:
                    print("👤 检测到登录状态，成功")
                    return True

        await self.checkState(page)

        await self.global_clean(page)
        if await page.locator("span:has-text('LOG IN')").is_visible(timeout=20000):
            await page.locator("span:has-text('LOG IN')").click(force=True)
            await asyncio.sleep(1)
            await self.checkState(page)
            await self.pass_cf_logic(page)

        if await page.locator('#select-country').is_visible(timeout=1000):
            await page.goto(f'https://visas-fr.tlscontact.com/en-us/country/cn/vac/{center}')
            await asyncio.sleep(3)
            await self.checkState(page)

        await asyncio.sleep(3)
        if await page.locator('#email-input-field').is_visible(timeout=20000):
            await page.fill('#email-input-field', user)
            if book_status in ['预约', '第二次登录']:
                await page.fill('#password-input-field', pwd)
            else:
                await page.fill('#password-input-field', 'Visa1288@')

            await asyncio.sleep(1)

            for i in range(5):
                if await page.locator('#btn-login').is_visible(timeout=20000):
                    captcha_box = page.locator('.cf-turnstile, .g-recaptcha, iframe[title*="reCAPTCHA"]')
                    if await captcha_box.first.is_visible(timeout=6000):
                        for _ in range(30):
                            token_length = await page.evaluate("""() => {
                                let cf = document.querySelector('[name="cf-turnstile-response"]')?.value || '';
                                let rc = Array.from(document.querySelectorAll('textarea[name^="g-recaptcha-response"]')).map(el => el.value).join('');
                                return (cf + rc).length;
                            }""")
                            if token_length > 0:
                                await asyncio.sleep(1)
                                break
                            else:
                                final_token = None
                                await page.evaluate(
                                    f"document.getElementById('g-recaptcha-response').innerHTML = '{final_token}';")
                                break
                    if await page.locator("#btn-login").is_visible():
                        await page.locator("#btn-login").evaluate("node => node.click()")
                        await asyncio.sleep(3)
                else:
                    break

        elif await page.locator('[data-testid="email"]').is_visible(timeout=20000):

            await page.fill('[data-testid="email"]', user)
            if book_status in ['预约', '第二次登录']:
                await page.fill('[data-testid="password"]', pwd)
            else:
                await page.fill('[data-testid="password"]', 'Visa1288@')


            await asyncio.sleep(1)

            for i in range(5):
                if await page.locator('[data-testid="btn-login"]').is_visible(timeout=20000):
                    captcha_box = page.locator('.cf-turnstile, .g-recaptcha, iframe[title*="reCAPTCHA"]')
                    if await captcha_box.first.is_visible(timeout=6000):
                        for _ in range(30):
                            token_length = await page.evaluate("""() => {
                                let cf = document.querySelector('[name="cf-turnstile-response"]')?.value || '';
                                let rc = Array.from(document.querySelectorAll('textarea[name^="g-recaptcha-response"]')).map(el => el.value).join('');
                                return (cf + rc).length;
                            }""")
                            if token_length > 0:
                                await asyncio.sleep(1)
                                break
                            else:
                                final_token = None
                                await page.evaluate(
                                    f"document.getElementById('g-recaptcha-response').innerHTML = '{final_token}';")
                                break
                    if await page.locator('[data-testid="btn-login"]').is_visible():
                        await page.locator('[data-testid="btn-login"]').evaluate("node => node.click()")
                else:
                    break

        await asyncio.sleep(5)
        try:
            await user_icon.wait_for(state="visible", timeout=15000)
            return True
        except:
            return False

    async def login_out(self, page):
        user_icon = page.get_by_label("User icon")
        if await user_icon.is_visible():
            await user_icon.click()
            await asyncio.sleep(1)
            await page.locator("#logout").click()
            await asyncio.sleep(1)
            await self.pass_cf_logic(page)

    async def enter_calendar_final(self, page, book_status):
        try:
            await self.checkState(page)
            await self.global_clean(page)
            if await page.locator("#my-application").is_visible():
                await page.locator("#my-application").click()
                await asyncio.sleep(10)
                await page.evaluate("""() => {
                    const b = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('Select'));
                    if (b) b.click();
                }""")

            if await page.locator('.bg-surface-container-high.text-sm').is_visible(timeout=10000):
                await page.locator("button:has-text('Select')").nth(1).evaluate("node => node.click()")

            if book_status == '改约':
                await page.wait_for_selector("#btn-change-appointment", timeout=15000)
                await page.locator("#btn-change-appointment").evaluate("node => node.click()")
                yes_btn = page.locator("button:has-text('Yes')")
                await yes_btn.wait_for(state="visible", timeout=10000)
                await asyncio.sleep(2)
                await yes_btn.evaluate("node => node.click()")
            else:
                # 分别定义两个按钮的 Locator
                btn_confirm = page.locator("#btn-confirm-appointment")
                btn_book = page.locator("#book-appointment-btn")

                try:
                    # 组合两个 Locator，同时等待其中任意一个变为可见 (统一给15秒超时)
                    await btn_confirm.or_(btn_book).wait_for(state="visible", timeout=15000)

                    # 走到这里说明至少有一个按钮出现了，判断具体是哪一个并执行对应的点击
                    if await btn_confirm.is_visible():
                        await btn_confirm.click()
                        print("点击成功1：找到了确认按钮！")
                    else:
                        # 否则就是预定按钮出现了，保留你原来的 evaluate 强制点击逻辑
                        await btn_book.evaluate("node => node.click()")
                        print("点击成功2：找到了预定按钮！")
                        # 【新增这一行】：等待网络闲置或DOM加载完毕，再执行后面的代码
                        await page.wait_for_load_state("domcontentloaded")

                except PlaywrightTimeoutError:
                    print("15秒超时：两个按钮都没有出现或均不可点击。")

            await self.checkState(page)
            await page.wait_for_selector("[data-testid='btn-current-month-available']", timeout=20000)
            return True
        except Exception as e:
            print(f"❌ 进入日历失败: {e}")
            return False

    async def second_final(self, page, s, get_key):

        for i in range(3):
            try:
                insurance_btn = page.locator(
                    "span:text-is('No. I already have my insurance certificate')")

                # 方案 A：等它几秒钟，如果出现了就 break (推荐)
                try:
                    # 最多等 3 秒，如果 3 秒内出现了，不会报错，继续往下走执行 break
                    await insurance_btn.wait_for(state="visible", timeout=5000)
                    print(f"✅ 第 {i + 1} 次尝试：已进入保险页")
                    break
                except BaseException as e:
                    # 3 秒内没出现，说明真的还没到这一步，继续执行后面的重试代码
                    traceback.print_exc()

                if i > 0:
                    await page.reload()
                    await page.wait_for_load_state(
                        'networkidle')  # 建议加上这句，等页面加载完毕再找按钮
                    await asyncio.sleep(3)
                    await self.scan_loop_final(page, get_key, None)
                    await asyncio.sleep(1)
                    await self.pass_cf_logic(page)
                    await asyncio.sleep(1)

                # 1. 先让元素强行滚动到屏幕可视区域内
                await s.scroll_into_view_if_needed()
                await asyncio.sleep(0.5)  # 🌟 必须加一点小延迟，给浏览器的滚动动画一点时间

                # 2. 强力点击（无视一般的遮挡）
                await s.click(force=True)
                await asyncio.sleep(0.5)
                await s.click()
                await asyncio.sleep(0.5)
                # 或者如果被遮挡，用 evaluate
                # await s.evaluate("node => node.click()")
                await asyncio.sleep(1)
                # 登录点击后增加硬等待，防止由于重定向导致的下步判断失效
                button = page.locator('button[type="submit"]')
                if i == 0:
                    # 1. 💡 核心新增：滚动页面，确保按钮在视野内
                    await button.scroll_into_view_if_needed()

                    # （可选）人眼确认时间
                    await page.wait_for_timeout(random.randint(100, 300))

                    # 2. 鼠标真实移动并悬停在按钮上
                    await button.hover()

                    # 3. 鼠标在按钮上停留一个随机时间 (例如 200ms - 600ms，假装在看按钮上的字)
                    await page.wait_for_timeout(random.randint(200, 600))

                    # 4. 执行带延迟的物理点击
                    await button.click(delay=random.randint(50, 200))
                    # 直接定位包含这段文字的 span
                    await asyncio.sleep(5)
                elif i == 1:
                    # 1. 💡 核心新增：先滚动页面，直到该按钮出现在可视区域内
                    await button.scroll_into_view_if_needed()

                    # 可以稍微停顿一下，假装人类刚滚完屏幕在确认目标
                    await page.wait_for_timeout(random.randint(100, 300))

                    # 2. 模拟人手点击，按压时间随机在 50ms 到 200ms 之间
                    delay_time = random.randint(50, 200)
                    await button.click(delay=delay_time)
                else:

                    # 1. 💡 核心新增：滚动页面，确保按钮在视野内
                    await button.scroll_into_view_if_needed()

                    # （可选）人眼确认时间
                    await page.wait_for_timeout(random.randint(100, 300))

                    # 2. 鼠标真实移动并悬停在按钮上
                    await button.hover()

                    # 3. 鼠标在按钮上停留一个随机时间 (例如 200ms - 600ms，假装在看按钮上的字)
                    await page.wait_for_timeout(random.randint(200, 600))

                    # 4. 执行带延迟的物理点击
                    await button.click(delay=random.randint(50, 200))

            except BaseException as e:
                traceback.print_exc()


        await self.down_pdf(page, 1)

    async def down_pdf(self, page, flow_type):
        # 注意：文本太长时，必须保证引号里的空格和标点和网页源码里一模一样
        insurance_btn = page.locator(
            "span:text-is('No. I already have my insurance certificate')")
        if flow_type in [1]:
            # 2. 稳健的点击逻辑
            if await insurance_btn.is_visible(timeout=20000):
                # 确保它在屏幕可视范围内
                await insurance_btn.scroll_into_view_if_needed()
                await asyncio.sleep(0.5)

                try:
                    # 首选：Playwright 的强制点击
                    await insurance_btn.click(force=True)
                    print("✅ 已点击‘已有保险’按钮！")
                except Exception as e:
                    # 兜底绝招：如果 Playwright 点击因为 <a> 标签包裹失效，直接用 JS 触发最底层的 click
                    print(f"⚠️ 常规点击受阻，启用 JS 强制点击...")
                    await insurance_btn.evaluate("node => node.click()")
            else:
                print("⚠️ 5秒内未找到‘已有保险’按钮，请检查页面流转状态。")

        if flow_type in [1, 2]:
            await asyncio.sleep(5)
            # 找到所有这个 ID 的按钮，但只操作“看得见”的那一个
            pay_button = page.locator('#btn-confirm-order-summary-TLS_SERVICES:visible').first

            # 2. 检查这个可见的按钮是否在 20 秒内出现
            if await pay_button.is_visible(timeout=20000):
                print("✅ 发现可见的支付按钮，正在点击...")

                # 稳妥起见，防遮挡滚动一下
                await pay_button.scroll_into_view_if_needed()
                await asyncio.sleep(0.5)

                # 3. 直接使用定义好的 pay_button 进行 JS 强点（不需要再写 .first 了）
                await pay_button.evaluate("node => node.click()")

                await asyncio.sleep(5)
            else:
                print("⏩ 20秒内未找到可见的支付按钮")
            # 1. 加上 .first 防止页面有多个支付选项导致报错

            await asyncio.sleep(5)
            # 找到所有这个 ID 的按钮，但只操作“看得见”的那一个
            payment_option = page.locator('.payment-option-header:visible').first

            # 2. 检查这个可见的按钮是否在 20 秒内出现
            if await payment_option.is_visible(timeout=20000):
                print("✅ 发现可见的支付按钮，正在点击...")

                # 稳妥起见，防遮挡滚动一下
                await payment_option.scroll_into_view_if_needed()
                await asyncio.sleep(0.5)

                # 3. 直接使用定义好的 pay_button 进行 JS 强点（不需要再写 .first 了）
                await payment_option.evaluate("node => node.click()")

                await asyncio.sleep(5)
            else:
                print("⏩ 20秒内未找到可见的支付按钮")

            # 1. 精准定位：通过唯一的 ID 锁定最终的确认提交按钮
            confirm_submit_btn = page.locator("#confirm_submit")
            # 2. 智能等待：最多等 10 秒。如果网站响应快，零点几秒就会执行下一步
            if await confirm_submit_btn.is_visible(timeout=10000):
                # 3. 防御动作：滚到按钮脸上，防止在屏幕外被拦截
                await confirm_submit_btn.scroll_into_view_if_needed()
                await asyncio.sleep(0.5)  # 给页面的滚动动画一点缓冲时间

                # 4. 强力点击
                await confirm_submit_btn.click(force=True)
                print("✅ 已成功点击最终的 Confirm Submit 按钮！")

            else:
                print(
                    "⚠️ 10秒内未找到最终确认按钮，请检查页面加载状态。")
            await asyncio.sleep(5)
            # 1. 优先使用 data-testid 定位，这是目前最标准且不易变的定位方式
            # =================================================================
            # 🌟 终极绝杀方案：只要肉眼可见的那个，其他的幽灵代码统统无视！
            # =================================================================

            # 1. 核心定位：加上 :visible 和 .first，确保只抓取屏幕上真正弹出来的那一个！
            upload_btn = page.locator('[data-testid="btn-upload-documents"]:visible').first

            print("⏳ 正在等待 [See application] 弹窗渲染...")

            try:
                # 2. 强制死等：一直扫描 DOM 树，直到有符合条件的元素变为 visible 状态 (最多等 25 秒)
                await upload_btn.wait_for(state="visible", timeout=25000)

                print("👀 发现可见的 [See application] 按钮！")

                # 3. 稳妥起见，防遮挡滚动
                await upload_btn.scroll_into_view_if_needed()
                await asyncio.sleep(0.5)

                try:
                    # 4. 尝试常规强力点击
                    await upload_btn.click(force=True)
                    print("✅ 已成功点击 See application 按钮")
                except Exception as e:
                    # 5. 兜底方案：如果被前端框架拦截，直接 JS 穿透
                    print("⚠️ 常规点击受阻，启用 JS 强点...")
                    await upload_btn.evaluate("node => node.click()")

                await asyncio.sleep(5)

            except Exception as e:
                # 如果等了 25 秒还没抛出异常外的结果，才真正说明不需要点
                print("⏩ 25秒内未检测到可见的 [See application] 按钮，跳过此步。")

        time.sleep(5)

    async def check_page_status(self, page):
        try:
            await page.wait_for_selector("[data-testid='btn-current-month-available']", timeout=10000, state="visible")
            return "SCAN"
        except:
            if await page.locator("iframe[src*='challenges']").is_visible():
                await self.pass_cf_logic(page)
                return "SCAN"
            if await page.locator("text=LOG IN").is_visible() or "login" in page.url:
                return "RELOGIN"
            return "RELOGIN"

    async def scan_loop_final(self, page, get_key, book_status):

        # 1. 月份数字映射
        month_map = {
            'January': 1, 'February': 2, 'March': 3, 'April': 4, 'May': 5, 'June': 6,
            'July': 7, 'August': 8, 'September': 9, 'October': 10, 'November': 11, 'December': 12
        }

        # 目标区间的边界 (例如 need_search_mon = ['March', 'April'])
        min_target_val = month_map.get(need_search_mon[0], 0)
        max_target_val = month_map.get(need_search_mon[-1], 0)

        # 方向标志位：True 代表向后翻(Next)，False 代表向前翻(Prev)
        forward = True

        print(f"🔍 启动钟摆式监控: {need_search_mon[0]} <-> {need_search_mon[-1]}")
        start_time = datetime.now()
        time_slot_array = dictNeedTimeKey[get_key]
        for i in range(3):
            await asyncio.sleep(5)
            in_flag = False
            try:
                # 状态与时长检查
                await self.checkState(page)
                status = await self.check_page_status(page)
                if status == "RELOGIN": return "RELOGIN"
                if (datetime.now() - start_time).seconds > 1800: return "SWITCH_ACCOUNT"

                # --- 核心逻辑：获取当前月份并调整方向标志 ---
                month_el = page.locator("[data-testid='btn-current-month-available']")
                await month_el.wait_for(state="visible", timeout=10000)
                curr_mon_text = (await month_el.inner_text()).split(' ')[0]
                curr_mon_val = month_map.get(curr_mon_text, 0)
                year = (await month_el.inner_text()).split(' ')[1]

                # 触碰边界时切换方向
                if curr_mon_val >= max_target_val:
                    forward = False  # 到达或超过最大月，开始往回走
                elif curr_mon_val <= min_target_val:
                    forward = True  # 到达或低于最小月，开始往后走

                # --- 数据抓取：仅当当前月在目标列表内时才扫描 ---
                firstNor = ''
                firstVip = ''
                in_flag = False
                if curr_mon_text in need_search_mon:
                    in_flag = True
                    print(f"📊 正在扫描月份: {curr_mon_text}")
                    # 2. 确认存活/可见后，再获取所有日期
                    days = await page.locator(".mb-2.text-center.text-on-surface-variant").all()
                    for day_node in days:
                        if await day_node.locator(".font-bold").count() > 0:
                            dayText = await day_node.locator(".font-bold").inner_text()
                            dayText_str = f"{year}-{month_ch_en.get(curr_mon_text)}-{dayText.zfill(2)}"
                            # 命中字典判断
                            for getKey, getValue in dictHaveDateKey.items():
                                if getKey != get_key:
                                    continue

                                if dayText_str in getValue:
                                    # 时间片锁定最早时间
                                    slots = await day_node.locator("xpath=./following-sibling::div").locator(
                                        ".group\\/item").all()
                                    for s in slots:
                                        sr_text = await s.locator(".sr-only").inner_text()
                                        if "unavailable" in sr_text.lower(): continue

                                        time_match = re.search(r'\d{2}:\d{2}', await s.inner_text())
                                        if not time_match: continue
                                        st_time = time_match.group()

                                        is_prime = await s.locator(
                                            "[data-testid='btn-available-slot-prime']").count() > 0

                                        if is_prime:
                                            if firstVip == '': firstVip = f"最快优选: {dayText_str} {st_time}、"

                                            if getKey in vip_arr:
                                                if st_time in time_slot_array:
                                                    try:
                                                        await self.second_final(page, s, get_key)
                                                        return

                                                    except BaseException as e:
                                                        traceback.print_exc()
                                                    await self.login_out(page)
                                                    await asyncio.sleep(1)
                                                    await page.goto("https://www.baidu.com")
                                                    return
                                                else:
                                                    continue


                                        else:
                                            if st_time in time_slot_array:
                                                try:
                                                    await self.second_final(page, s, get_key)
                                                    return
                                                except BaseException as e:
                                                    traceback.print_exc()
                                                await self.login_out(page)
                                                await asyncio.sleep(1)
                                                await page.goto("https://www.baidu.com")
                                                return
                                            else:
                                                continue

                                        break  # 锁定当天最早



                    # 扫描完当前页，输出本月最快
                    print(f"--- {curr_mon_text} 汇总 ---")
                    print(firstNor if firstNor else "最快普通: 无")
                    print(firstVip if firstVip else "最快优选: 无")

                # 每一轮动作后的随机小休，避免频率过高被封


            except Exception as e:
                print(f"❌ 扫描异常: {e}")

            try:
                # --- 翻页逻辑：根据标志位执行单次点击 ---
                if forward:
                    btn = page.locator("[data-testid='btn-next-month-available']")
                    action = "前进 -> 下一月"
                else:
                    btn = page.locator("[data-testid='btn-prev-month-available']")
                    action = "回退 <- 上一个月"

                if await btn.is_visible():
                    print(f"🔄 钟摆动作: {action}")
                    await asyncio.sleep(3)
                    if len(need_search_mon) == 1 and in_flag:
                        await page.reload()
                    else:
                        await btn.click()

                    await asyncio.sleep(3)  # 模拟真人等待加载
                else:
                    # 如果按钮不可见（比如到头了），强制掉头
                    await asyncio.sleep(3)
                    if len(need_search_mon) == 1 and in_flag:
                        await page.reload()
                    else:
                        forward = not forward
                    await asyncio.sleep(3)  # 模拟真人等待加载

            except BaseException as e:
                print(f"❌ 扫描异常: {e}")
                await asyncio.sleep(3)

        await self.login_out(page)
        await asyncio.sleep(60)
        await page.goto("https://www.baidu.com")

    async def scan_loop(self, page, center):
        month_map = {'January': 1, 'February': 2, 'March': 3, 'April': 4, 'May': 5, 'June': 6, 'July': 7, 'August': 8,
                     'September': 9, 'October': 10, 'November': 11, 'December': 12}
        min_target_val = month_map.get(need_search_mon[0], 0)
        max_target_val = month_map.get(need_search_mon[-1], 0)
        forward = True
        start_time = datetime.now()

        while True:
            in_flag = False
            try:
                await self.checkState(page)
                status = await self.check_page_status(page)
                if status == "RELOGIN": return "RELOGIN"

                # 🌟 核心修改：判断时长大于 15分钟 (900秒) 立即切换账号/IP
                if (datetime.now() - start_time).seconds > 700:
                    print("⏳ 代理和账号生命周期(15分钟)已到，准备切换...")
                    return "SWITCH_ACCOUNT"

                month_el = page.locator("[data-testid='btn-current-month-available']")
                await month_el.wait_for(state="visible", timeout=10000)
                curr_mon_text = (await month_el.inner_text()).split(' ')[0]
                curr_mon_val = month_map.get(curr_mon_text, 0)
                year = (await month_el.inner_text()).split(' ')[1]

                if curr_mon_val >= max_target_val:
                    forward = False
                elif curr_mon_val <= min_target_val:
                    forward = True

                firstNor = ''
                firstVip = ''
                if curr_mon_text in need_search_mon:
                    in_flag = True
                    # 获取当前时间
                    now = datetime.now()
                    print("当前时间:", now)
                    print(f"📊 正在扫描月份: {curr_mon_text}")
                    days = await page.locator(".mb-2.text-center.text-on-surface-variant").all()

                    for day_node in days:
                        if await day_node.locator(".font-bold").count() > 0:
                            dayText = await day_node.locator(".font-bold").inner_text()
                            dayText_str = f"{year}-{month_ch_en.get(curr_mon_text)}-{dayText.zfill(2)}"

                            for getKey, getValue in dictNeedDateKey.items():
                                if firstVip == '': firstVip = f"最快优选: {dayText_str}"

                                if dayText_str in getValue:
                                    # 时间片锁定最早时间
                                    slots = await day_node.locator("xpath=./following-sibling::div").locator(
                                        ".group\\/item").all()
                                    for s in slots:
                                        sr_text = await s.locator(".sr-only").inner_text()
                                        if "unavailable" in sr_text.lower(): continue

                                        time_match = re.search(r'\d{2}:\d{2}', await s.inner_text())
                                        if not time_match: continue
                                        st_time = time_match.group()

                                        is_prime = await s.locator(
                                            "[data-testid='btn-available-slot-prime']").count() > 0

                                        if is_prime:

                                            if getKey in vip_arr:
                                                msg = f"法国放位置，最快的日期是： {dayText_str} 签证中心： {dayText_str} [VIP {st_time}]"
                                                robbit.send_wechat_work_message(msg)
                                                logger, password, center_code, reword_id, book_status = get_account[
                                                    getKey]
                                                print(
                                                    f"ID: {getKey} | User: {logger} | PWD: {password} | Center: {center_code} | Reword: {reword_id} | Status: {book_status}")
                                                get_account.pop(getKey)
                                                dictHaveDateKey.clear()
                                                dictHaveDateKey[getKey] = dictNeedDateKey[getKey]
                                                dictNeedDateKey.pop(getKey)
                                                try:
                                                    # 进入预约流程
                                                    # 查询当前key 是否已经预约好， 如果没有就把状态修改了， 然后进入预约， 如果修改好了就直接跳过，
                                                    resp = thirdParty.checkNoticeResp(getKey)
                                                    print(resp)
                                                    # 1.先查询token表 ，看看对应国家有没有有效的登录账号用，如果没有的话就
                                                    if len(resp['rows']) == 0:
                                                        print('已经有其他机器执行了')
                                                        await asyncio.sleep(1)
                                                        break

                                                    thirdParty.change_noice(reword_id)
                                                    await self.login_out(page)
                                                    for i in range(5):
                                                        login_flag = await self.execute_login_flow(page, logger,
                                                                                                   password,
                                                                                                   center_code,
                                                                                                   '预约')
                                                        if login_flag:
                                                            break

                                                    for i in range(5):
                                                        login_flag = await self.enter_calendar_final(page, book_status)
                                                        if login_flag:
                                                            break

                                                    await self.scan_loop_final(page, getKey, book_status)
                                                    # proxies = None
                                                    # server = None
                                                    # for i in range(5):
                                                    #     try:
                                                    #         if proxies is None:
                                                    #             server, proxies = porxClass.getProxRequest25(None)
                                                    #             result = await self.test_proxy_ip(proxies)
                                                    #             print("测试代理结果:", result)
                                                    #             if result:
                                                    #                 break
                                                    #             else:
                                                    #                 proxies = None
                                                    #                 server = None
                                                    #                 await asyncio.sleep(3)
                                                    #
                                                    #     except BaseException as e:
                                                    #         traceback.print_exc()
                                                    #         proxies = None
                                                    #         server = None
                                                    #         await asyncio.sleep(3)
                                                    #
                                                    # # 如果 listIp 长度不够包含账号密码，只需组装 server 即可
                                                    # proxy_config = {
                                                    #     "server": f"http://{server}"
                                                    # }
                                                    # # 如果连续 5 次都没拿到活的代理，直接跳过这个账号
                                                    # if not server:
                                                    #
                                                    #     await asyncio.sleep(10)
                                                    #     continue
                                                    #
                                                    # print(
                                                    #     f"挂载新代理 IP: {proxy_config['server']}")
                                                    # async with async_playwright() as p:
                                                    #     user_dir = os.path.join(os.getcwd(),
                                                    #                             f"tls_active_profile")
                                                    #     context = await p.chromium.launch_persistent_context(
                                                    #         user_dir,
                                                    #         headless=False,
                                                    #         proxy=proxy_config,  # 🌟 将代理绑定到当前上下文生命周期
                                                    #         args=[
                                                    #             "--disable-blink-features=AutomationControlled",
                                                    #             "--window-position=-3000,-3000"
                                                    #             # "--window-position=0,0"
                                                    #         ],
                                                    #         viewport={
                                                    #             'width': random.randint(1910, 1920),
                                                    #             'height': random.randint(1070, 1080)
                                                    #         }
                                                    #     )
                                                    #
                                                    #     await context.add_init_script(
                                                    #         "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
                                                    #     page = await context.new_page()
                                                    #     await self.execute_login_flow(page, logger, password,
                                                    #                                   center_code,
                                                    #                                   '预约')
                                                    #     await self.enter_calendar_final(page, book_status)
                                                    #     await self.scan_loop_final(page, getKey, book_status)




                                                except BaseException as e:
                                                    traceback.print_exc()
                                                return "TASK_FINISHED"

                                        else:
                                            if firstNor == '': firstNor = f"最快普通: {dayText_str} {st_time}、"
                                            msg = f"法国放位置，最快的日期是： {dayText_str} 签证中心： {dayText_str} [普通 {st_time}]"
                                            robbit.send_wechat_work_message(msg)
                                            logger, password, center_code, reword_id, book_status = get_account[getKey]
                                            print(
                                                f"ID: {getKey} | User: {logger} | PWD: {password} | Center: {center_code} | Reword: {reword_id} | Status: {book_status}")
                                            get_account.pop(getKey)
                                            dictHaveDateKey.clear()
                                            dictHaveDateKey[getKey] = dictNeedDateKey[getKey]
                                            dictNeedDateKey.pop(getKey)
                                            try:
                                                # 进入预约流程
                                                # 查询当前key 是否已经预约好， 如果没有就把状态修改了， 然后进入预约， 如果修改好了就直接跳过，
                                                resp = thirdParty.checkNoticeResp(getKey)
                                                print(resp)
                                                # 1.先查询token表 ，看看对应国家有没有有效的登录账号用，如果没有的话就
                                                if len(resp['rows']) == 0:
                                                    print('已经有其他机器执行了')
                                                    await asyncio.sleep(1)
                                                    break

                                                thirdParty.change_noice(reword_id)
                                                await self.login_out(page)
                                                for i in range(5):
                                                    login_flag = await self.execute_login_flow(page, logger,
                                                                                               password,
                                                                                               center_code,
                                                                                               '预约')
                                                    if login_flag:
                                                        break

                                                for i in range(5):
                                                    login_flag = await self.enter_calendar_final(page, book_status)
                                                    if login_flag:
                                                        break

                                                await self.scan_loop_final(page, getKey, book_status)

                                                # proxies = None
                                                # server = None
                                                # for i in range(5):
                                                #     try:
                                                #         if proxies is None:
                                                #             server, proxies = porxClass.getProxRequest25(None)
                                                #             result = await self.test_proxy_ip(proxies)
                                                #             print("测试代理结果:", result)
                                                #             if result:
                                                #                 break
                                                #             else:
                                                #                 proxies = None
                                                #                 server = None
                                                #                 await asyncio.sleep(3)
                                                #
                                                #     except BaseException as e:
                                                #         traceback.print_exc()
                                                #         proxies = None
                                                #         server = None
                                                #         await asyncio.sleep(3)
                                                #
                                                # # 如果 listIp 长度不够包含账号密码，只需组装 server 即可
                                                # proxy_config = {
                                                #     "server": f"http://{server}"
                                                # }
                                                # # 如果连续 5 次都没拿到活的代理，直接跳过这个账号
                                                # if not server:
                                                #     await asyncio.sleep(10)
                                                #     continue
                                                #
                                                # print(
                                                #     f"挂载新代理 IP: {proxy_config['server']}")
                                                # async with async_playwright() as p:
                                                #     user_dir = os.path.join(os.getcwd(),
                                                #                             f"tls_active_profile")
                                                #     context = await p.chromium.launch_persistent_context(
                                                #         user_dir,
                                                #         headless=False,
                                                #         proxy=proxy_config,  # 🌟 将代理绑定到当前上下文生命周期
                                                #         args=[
                                                #             "--disable-blink-features=AutomationControlled",
                                                #             "--window-position=-3000,-3000"
                                                #             # "--window-position=0,0"
                                                #         ],
                                                #         viewport={
                                                #             'width': random.randint(1910, 1920),
                                                #             'height': random.randint(1070, 1080)
                                                #         }
                                                #     )
                                                #
                                                #     await context.add_init_script(
                                                #         "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
                                                #     page = await context.new_page()
                                                #     await self.execute_login_flow(page, logger, password,
                                                #                                   center_code,
                                                #                                   '预约')
                                                #     await self.enter_calendar_final(page, book_status)
                                                #     await self.scan_loop_final(page, getKey, book_status)

                                            except BaseException as e:
                                                traceback.print_exc()
                                            return "TASK_FINISHED"
                                        break  # 锁定当天最早

                    # 扫描完当前页，输出本月最快
                    print(f"--- {curr_mon_text} 汇总 ---")
                    print(firstNor if firstNor else "最快普通: 无")
                    print(firstVip if firstVip else "最快优选: 无")
            except Exception as e:
                print(f"❌ 扫描异常: {e}")

            try:
                # 🌟 每次准备做导致网络变动的动作前，探测 IP
                if not await self.check_ip_alive(page):
                    print("❌ 检测到代理 IP 失去连接，即将进行外层重载...")
                    return "PROXY_DEAD"

                if forward:
                    btn = page.locator("[data-testid='btn-next-month-available']")
                else:
                    btn = page.locator("[data-testid='btn-prev-month-available']")

                if await btn.is_visible():
                    if tex_flag:
                        await asyncio.sleep(random.randint(10, 15))
                    else:
                        await asyncio.sleep(random.randint(10, 20))

                    if len(need_search_mon) == 1 and in_flag:
                        await page.reload()
                    else:
                        await btn.click()
                    await asyncio.sleep(random.randint(8, 10))
                else:
                    if tex_flag:
                        await asyncio.sleep(random.randint(10, 15))
                    else:
                        await asyncio.sleep(random.randint(10, 20))

                    if len(need_search_mon) == 1 and in_flag:
                        await page.reload()
                    else:
                        forward = not forward
                    await asyncio.sleep(random.randint(8, 13))

            except BaseException as e:
                print(f"❌ 扫描翻页/刷新异常: {e}")
                if tex_flag:
                    await asyncio.sleep(random.randint(10, 15))
                else:
                    await asyncio.sleep(random.randint(10, 20))
                # 异常恢复：刷新页面
                await page.reload()
                await asyncio.sleep(random.randint(8, 13))

    async def check_need_create(self, created_time):
        """
        判断时间是否为 None 或是否超过 10 天
        返回 True  -> 需要走创建流程
        返回 False -> 时间正常，跳过创建
        """
        # 1. 如果 Excel 里该单元格为空，或者读出来是空字符串
        if created_time is None or str(created_time).strip() == '':
            return True

        try:
            # 2. 统一将读取到的值转为 datetime 对象
            if isinstance(created_time, str):
                # 兼容只有日期 (如 2026-07-06) 和带时间 (如 2026-07-06 08:00:00) 的格式
                if len(created_time.strip()) <= 10:
                    time_obj = datetime.strptime(created_time.strip(), '%Y-%m-%d')
                else:
                    time_obj = datetime.strptime(created_time.strip(), '%Y-%m-%d %H:%M:%S')
            elif isinstance(created_time, datetime):
                # openpyxl 自动识别的日期对象
                time_obj = created_time
            else:
                # 无法识别的其他类型，安全起见直接走创建流程
                return True

                # 3. 计算 10 天前的时间标尺
            ten_days_ago = datetime.now() - timedelta(days=10)

            # 4. 核心对比：如果创建时间早于 10 天前
            if time_obj < ten_days_ago:
                return True

        except Exception as e:
            print(f"⚠️ 时间解析异常 [{created_time}]，默认走入创建流程: {e}")
            return True

        return False
    async def generate_test_code(self):
        # 2位大写字母
        letters = ''.join(random.choices(string.ascii_uppercase, k = 2))
        # 7位数字
        nums = ''.join(random.choices(string.digits, k=7))
        return letters + nums


    async def created_fra(self, page, center, visaType, row,account):



        await page.goto('https://application-form.france-visas.gouv.fr/fv-fo-dde/accueil.xhtml')

        await asyncio.sleep(2)
        await self.checkState(page)

        try:
            await page.fill('input[name="username"]', account)
            await page.fill('input[name="password"]', dictPassword[account])
            await asyncio.sleep(1)
            await page.click('button[type="submit"]')
            await asyncio.sleep(3)
            # 1. 精准定位：寻找 class 为 error-code，且内部包含特定错误码的元素
            http2_error = page.locator(".error-code", has_text="ERR_HTTP2_PROTOCOL_ERROR")

            # 2. 判断是否中招 (设置较短的超时时间，没报错就不耽误正常流程)
            if await http2_error.is_visible(timeout=1000):
                print("🚨 遭遇底层 ERR_HTTP2_PROTOCOL_ERROR 拦截！正在强制刷新自救...")

                # 3. 执行强制刷新
                await page.reload()

                # 4. 给页面重新加载留出缓冲时间
                await asyncio.sleep(3)
            else:
                print("✅ 网络连接正常，未检测到 HTTP2 错误。")
        except Exception as e:
            if await page.locator(
                    '[label="Create a new application in a new group of applications"]').is_visible(
                timeout=20000):
                await page.click('.iconeDDEIdPanel', force=True)
                await asyncio.sleep(3)
                await page.locator("a:has-text('Sign Out')").click(force=True)
                await asyncio.sleep(10)
                await page.fill('input[name="username"]', account)
                await page.fill('input[name="password"]', dictPassword[account])
                await asyncio.sleep(1)
                await page.click('button[type="submit"]')
            else:
                raise ValueError("自定义异常")
            traceback.print_exc()


        await page.locator(
            '[label="Create a new application in a new group of applications"]').click(
            force=True)
        await asyncio.sleep(4)

        # 【修复核心：绑定可见面板进行精准点击】
        await page.locator(
            '[id="formStep1:visas-selected-nationality_label"]').click(force=True)
        await asyncio.sleep(1.5)
        await page.locator(".ui-selectonemenu-panel:visible").locator(
            '[data-label="Chinese"]').click(force=True)
        await asyncio.sleep(1.5)
        await page.locator(
            '[id="formStep1:visas-selected-nationality_label"]').click(force=True)
        await asyncio.sleep(1.5)
        await page.locator(".ui-selectonemenu-panel:visible").locator(
            '[data-label="Chinese"]').click(force=True)

        if True:
            await asyncio.sleep(3)
            if center in ukcenter:
                await page.locator(
                    '[id="formStep1:Visas-selected-deposit-country_label"]').click(
                    force=True)
                await asyncio.sleep(1.5)
                await page.locator(".ui-selectonemenu-panel:visible").locator(
                    '[data-label="United Kingdom"]').click(force=True)
                await asyncio.sleep(3)
                await page.locator(
                    '[id="formStep1:Visas-selected-deposit-country_label"]').click(
                    force=True)
                await asyncio.sleep(1.5)
                await page.locator(".ui-selectonemenu-panel:visible").locator(
                    '[data-label="United Kingdom"]').click(force=True)
            else:
                await page.locator(
                    '[id="formStep1:Visas-selected-deposit-country_label"]').click(
                    force=True)
                await asyncio.sleep(1.5)
                await page.locator(".ui-selectonemenu-panel:visible").locator(
                    '[data-label="China"]').click(force=True)
                await asyncio.sleep(3)
                await page.locator(
                    '[id="formStep1:Visas-selected-deposit-country_label"]').click(
                    force=True)
                await asyncio.sleep(1.5)
                await page.locator(".ui-selectonemenu-panel:visible").locator(
                    '[data-label="China"]').click(force=True)

        await asyncio.sleep(3)
        await page.locator(
            '[id="formStep1:Visas-selected-stayDuration_label"]').click(force=True)
        await asyncio.sleep(1.5)
        await page.locator(".ui-selectonemenu-panel:visible").locator(
            '[data-label="Short-stay (≤ 90 days)"]').click(force=True)
        await asyncio.sleep(3)
        await page.locator(
            '[id="formStep1:Visas-selected-stayDuration_label"]').click(force=True)
        await asyncio.sleep(1.5)
        await page.locator(".ui-selectonemenu-panel:visible").locator(
            '[data-label="Short-stay (≤ 90 days)"]').click(force=True)
        await asyncio.sleep(3)

        await page.locator(
            '[id="formStep1:Visas-selected-destination_label"]').click(force=True)
        await asyncio.sleep(1.5)
        await page.locator(".ui-selectonemenu-panel:visible").locator(
            '[data-label="France"]').click(force=True)
        await asyncio.sleep(3)
        await page.locator(
            '[id="formStep1:Visas-selected-destination_label"]').click(force=True)
        await asyncio.sleep(1.5)
        await page.locator(".ui-selectonemenu-panel:visible").locator(
            '[data-label="France"]').click(force=True)

        if True:
            centerValue = dictCenter[center]
            await asyncio.sleep(3)
            await page.locator(
                '[id="formStep1:Visas-selected-deposit-town_label"]').click(
                force=True)
            await asyncio.sleep(1.5)
            await page.locator(".ui-selectonemenu-panel:visible").locator(
                f'[data-label="{centerValue}"]').click(force=True)
            await asyncio.sleep(3)
            await page.locator(
                '[id="formStep1:Visas-selected-deposit-town_label"]').click(
                force=True)
            await asyncio.sleep(1.5)
            await page.locator(".ui-selectonemenu-panel:visible").locator(
                f'[data-label="{centerValue}"]').click(force=True)

        await asyncio.sleep(3)
        await page.locator(
            '[id="formStep1:Visas-dde-travel-document_label"]').click(force=True)
        await asyncio.sleep(1.5)
        await page.locator(".ui-selectonemenu-panel:visible").locator(
            '[data-label="Ordinary passport"]').click(force=True)
        await asyncio.sleep(3)
        await page.locator(
            '[id="formStep1:Visas-dde-travel-document_label"]').click(force=True)
        await asyncio.sleep(1.5)
        await page.locator(".ui-selectonemenu-panel:visible").locator(
            '[data-label="Ordinary passport"]').click(force=True)
        await asyncio.sleep(3)

        await page.fill('[id="formStep1:Visas-dde-travel-document-number"]', await self.generate_test_code())
        await asyncio.sleep(1)

        await page.evaluate(
            "document.querySelectorAll('[id=\"formStep1:Visas-dde-release_date_real_input\"]')[0].removeAttribute('onkeypress')")
        await page.locator(
            '[id="formStep1:Visas-dde-release_date_real_input"]').first.fill('22/06/2026')
        await asyncio.sleep(3)

        await page.evaluate(
            "document.querySelectorAll('[id=\"formStep1:Visas-dde-expiration_date_input\"]')[0].removeAttribute('onkeypress')")
        await page.locator(
            '[id="formStep1:Visas-dde-expiration_date_input"]').first.fill('21/06/2036')
        await asyncio.sleep(3)
        available_dates = await page.locator(
            "td:not(.ui-datepicker-unselectable) a.ui-state-default").all()
        # 遍历列表中的每一个日期元素
        await asyncio.sleep(1.5)
        await available_dates[0].click(force=True)

        await asyncio.sleep(1)
        visaTypeValue = dictVisaType.get(visaType, '')
        if visaTypeValue:
            await asyncio.sleep(1.5)
            await page.locator(
                '[id="formStep1:Visas-selected-purposeCategory_label"]').click(
                force=True)
            await page.locator(".ui-selectonemenu-panel:visible").locator(
                f'[data-label="{visaTypeValue}"]').click(force=True)
            await asyncio.sleep(3)
            await page.locator(
                '[id="formStep1:Visas-selected-purposeCategory_label"]').click(
                force=True)
            await asyncio.sleep(1.5)
            await page.locator(".ui-selectonemenu-panel:visible").locator(
                f'[data-label="{visaTypeValue}"]').click(force=True)
            await asyncio.sleep(3)

            purpose_label = "Tourism / Private visit" if visaType == '旅游' else "Business trip" if visaType == '商务' else "Family visit"
            try:
                # 1. 点开下拉框
                await page.locator(
                    '[id="formStep1:Visas-selected-purpose_label"]').click(
                    force=True)
                await asyncio.sleep(1.5)

                # 2. 定位到里面的那个选项（不管它在不在当前屏幕内）
                target_option = page.locator(
                    ".ui-selectonemenu-panel:visible").locator(
                    f'[data-label="{purpose_label}"]')

                # 3. 【核心修复】强制把下拉框里的滚动条滚动到这个选项的位置
                await target_option.evaluate("node => node.click()")
                await asyncio.sleep(0.5)  # 留0.5秒给滚动条缓冲时间

                # 1. 点开下拉框
                await page.locator(
                    '[id="formStep1:Visas-selected-purpose_label"]').click(
                    force=True)
                await asyncio.sleep(1.5)

                # 2. 定位到里面的那个选项（不管它在不在当前屏幕内）
                target_option = page.locator(
                    ".ui-selectonemenu-panel:visible").locator(
                    f'[data-label="{purpose_label}"]')

                # 3. 【核心修复】强制把下拉框里的滚动条滚动到这个选项的位置
                await target_option.evaluate("node => node.click()")
                await asyncio.sleep(0.5)  # 留0.5秒给滚动条缓冲时间
            except BaseException as e:
                traceback.print_exc()

        await asyncio.sleep(4)
        await page.locator('text="Verify"').click(force=True)
        await asyncio.sleep(5)
        await page.locator('[id="formStep1:btnSuivant"]').click(force=True)
        await asyncio.sleep(2)

        yesele = await page.locator('text="Yes"').all()
        for ye in yesele:
            try:
                await asyncio.sleep(1)
                await ye.click(force=True)
            except BaseException as e:
                traceback.print_exc()

        await asyncio.sleep(5)
        await page.locator('#headerContent_content').click(force=True)
        await asyncio.sleep(2)

        fraOldNum = await page.locator(
            '.cell.value.showIfTabletteOrDesktop.forceWidth15').first.inner_text()
        fraOldNum = fraOldNum.strip()
        excel_path = 'account_config.xlsx'  # 你的 Excel 文件路径
        sheet_name = '账号配置'

        try:
            # 加载已有的工作簿
            wb = openpyxl.load_workbook(excel_path)
            sheet = wb[sheet_name]

            # 赋值到对应行的 F 列
            # 假设这里的 row 变量是你从之前 getConfig 字典里拿到的 account_info[4]
            sheet[f'F{row}'] = fraOldNum

            # 保存并关闭文件
            wb.save(excel_path)
            wb.close()

            print(f"✅ 成功将编号 {fraOldNum} 保存到 Excel 的 F{row} 单元格。")
            return fraOldNum
        except PermissionError:
            print(f"❌ 保存失败：Excel 文件可能正在被其他程序（如 WPS 或 Excel）打开，请先关闭该文件！")
        except Exception as e:
            print(f"❌ 保存 Excel 时发生异常: {e}")

    async def config_llq(self, p):
        # ext_path = os.path.abspath(r'0.5.3_0')
        global profile_num
        pxn = profile_num % 2
        france_profile = f'france_profile{pxn}'
        profile_num = profile_num + 1

        context = await p.chromium.launch_persistent_context(
            user_data_dir=os.path.join(os.getcwd(), france_profile),
            headless=False,
            # 🌟 核心救命代码：强行删掉底层的“我是机器人”特征，并且允许插件运行！
            ignore_default_args=["--enable-automation", "--disable-extensions"],
            args=[
                # f"--disable-extensions-except={ext_path}",
                # f"--load-extension={ext_path}",
                "--disable-blink-features=AutomationControlled",
                # "--window-position=-3000,-3000"  # 💡 核心魔法：把浏览器窗口扔到屏幕外面去
                "--window-position=0,0"  # 💡 核心魔法：把浏览器窗口扔到屏幕外面去
                # "--start-maximized"
            ],
            # no_viewport=True
            viewport={'width': 1920, 'height': 1080}
        )
        await context.add_init_script(
            "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
        # await context.clear_cookies()
        # page = context.pages[0] if context.pages else await context.new_page()
        page = await context.new_page()
        return page, context
    async def get_url(self, userName, password):
        """异步获取邮箱验证链接"""
        print(f"正在异步连接邮箱，等待15秒接收邮件: {userName}")
        await asyncio.sleep(15)

        # ---------------- 分支 1：处理 163 和 126 邮箱 (使用 zmail) ----------------
        if userName.endswith('@163.com') or userName.endswith('@126.com'):
            print("⚙️ 探测到网易邮箱，使用 zmail 协议")

            # 异步调用 zmail 阻塞方法
            server = await asyncio.to_thread(zmail.server, userName, password)
            mail = await asyncio.to_thread(server.get_latest)

            if not mail:
                print("❌ 邮箱为空，未获取到任何邮件")
                return None

            # 获取邮件的 HTML 正文 (替代原版不稳定、硬编码的遍历逻辑)
            content_html_list = mail.get('content_html', [])
            html_content = "\n".join(content_html_list) if content_html_list else ""

            # 💡 核心杀招：使用正则提取目标验证链接
            match = re.search(r'href=[\'"]([^\'"]*action-token\?key=[^\'"]*)[\'"]', html_content, re.IGNORECASE)

            if match:
                activation_link = match.group(1)
                print(f"✅ 成功截获验证链接: \n{activation_link}")
                return activation_link
            else:
                print("❌ 在最新邮件中未找到包含 action-token 的链接")
                return None

        # ---------------- 分支 2：处理海外/其他邮箱 (使用 imap-tools) ----------------
        else:
            print("⚙️ 探测到海外/其他邮箱，使用 imap-tools 协议")

            # 内部同步闭包函数，用于在后台线程执行阻塞的 IMAP 操作
            def fetch_imap_link_sync():
                imap_server = "imap.rambler.ru"  # 默认 rambler，可按需动态判断
                time_limit = datetime.now(timezone.utc) - timedelta(hours=50)
                folders_to_check = ['INBOX', 'Spam', '&BCEEPwQwBDw-']

                try:
                    with MailBox(imap_server).login(userName, password) as mailbox:
                        for folder in folders_to_check:
                            try:
                                mailbox.folder.set(folder)
                            except Exception:
                                continue  # 文件夹不存在则跳过

                            # 倒序遍历最新 10 封邮件
                            for msg in mailbox.fetch(reverse=True, limit=10):
                                if msg.date >= time_limit:
                                    html_content = msg.html

                                    # 正则提取目标链接
                                    match = re.search(r'href=[\'"]([^\'"]*action-token\?key=[^\'"]*)[\'"]',
                                                      html_content, re.IGNORECASE)
                                    if match:
                                        target_url = match.group(1)
                                        print(f"✅ 成功在 [{folder}] 文件夹截获验证链接: \n{target_url}")
                                        return target_url
                                else:
                                    break  # 邮件时间太久，跳出当前文件夹遍历

                    print("❌ 未在收件箱和垃圾箱的最新邮件中找到验证链接。")
                    return None

                except Exception as e:
                    print(f"❌ 邮箱登录或读取失败，错误信息: {e}")
                    return None

            # 丢入异步线程池执行，防止阻塞主线程
            activation_link = await asyncio.to_thread(fetch_imap_link_sync)
            return activation_link

    async def del_drof(self, page):
        while True:
            # 1. 按照你提供的 class 定位所有的“数据行”
            # ⚠️ 注意：Playwright 里多个 class 连写，中间的空格必须换成点(.)！
            all_rows = page.locator("tr.border-b.border-gray-200.bg-surface-container")

            # 2. 核心翻译：过滤出内部包含“Draft”样式和文本的那一行
            # 这就相当于你代码里的 if draft.ele('...').text == 'Draft'
            draft_row = all_rows.filter(
                has=page.locator(".bg-warning-500.text-on-surface-variant",
                                 has_text="Draft")
            ).first  # 永远只拿筛选出来的第一个

            # 3. 如果连第一个都找不到了，说明草稿被删光了，跳出循环
            if not await draft_row.is_visible(timeout=2000):
                break

            print("👀 发现一条 Draft 草稿记录，准备清理...")

            # 4. 在这一个特定的行里面，找到删除按钮
            delete_btn = draft_row.locator("button[aria-label='Delete']")

            await delete_btn.scroll_into_view_if_needed()
            await asyncio.sleep(0.5)
            await delete_btn.click(force=True)
            print("🗑️ 已点击该行的删除按钮...")
            await asyncio.sleep(5)
            # 5. 处理弹出的二次确认框
            confirm_btn = page.locator("div[role='alertdialog'] button:has-text('Delete')")
            if await confirm_btn.is_visible(timeout=5000):
                await confirm_btn.click(force=True)
                print("✅ 已确认删除！")

            # 给网页 3 秒钟时间发送请求并刷新列表
            await asyncio.sleep(5)
            await self.checkState(page)

    async def regiest(self, page, bookEmail, centerCode):


        await page.goto(f'https://visas-fr.tlscontact.com/en-us/registration?issuerId={centerCode}')

        await asyncio.sleep(3)
        block_msg = page.locator("text='Sorry, you have been blocked'").first
        if await block_msg.is_visible():
            print("🚫 遭到 CF 终极拦截 (Block)，正在强制刷新页面自救...")
            await page.reload()
            await asyncio.sleep(5)

        await self.pass_cf_logic(page)
        # 正常登录逻辑
        if await page.locator("#waitTime").is_visible():
            while await page.locator("#waitTime").is_visible():
                await asyncio.sleep(10)

        if await page.locator('#waitTime').is_visible(timeout=20000):
            print('#waitTime')
            for i in range(20):
                if await page.locator('#waitTime').is_visible(timeout=20000):
                    await asyncio.sleep(10)
                else:
                    break

        await asyncio.sleep(5)
        await page.fill('#email', bookEmail)
        await page.fill('#password', 'Visa1288@')
        await page.fill('#confirm-password', 'Visa1288@')
        await asyncio.sleep(1)

        clicks = await page.locator('[aria-label="Check icon"]').all()
        for click in clicks[:3]:
            await click.click(force=True)
            await asyncio.sleep(0.5)
        await asyncio.sleep(1)
        # 1. 先精准定位到这个按钮
        # ==========================================
        # 1. 强行居中滚动：躲开底部的 Cookie 弹窗！
        # ==========================================
        # 优先使用 data-testid 定位，最稳妥
        submit_btn = page.locator('[data-testid="btn-register"]')

        # 使用 JS 原生能力，强制把按钮滚到屏幕的【正中心】(block: 'center')，绝对不会被底部弹窗遮挡！
        await submit_btn.evaluate("node => node.scrollIntoView({behavior: 'smooth', block: 'center'})")

        # 给网页的平滑滚动动画留足时间
        await asyncio.sleep(5)

        # ==========================================
        # 2. 终极 JS 强点：无视一切遮挡和拦截
        # ==========================================
        try:
            # 先试着用 Playwright 强点
            await submit_btn.click()
            # await asyncio.sleep(5)
            # if await submit_btn.is_visible():
            #     await submit_btn.evaluate("node => node.click()")


            print("✅ 已尝试常规强力点击 Register")
        except Exception as e:
            # 兜底绝招：直接把点击指令打入浏览器底层
            print("⚠️ 常规点击受阻，启动 JS 底层穿透点击...")
            await submit_btn.click(force=True)

        await asyncio.sleep(2)
    async def longin_in(self, page, userName, centerCode, password, row):
        await page.goto(f'https://visas-fr.tlscontact.com/en-us/country/cn/vac/{centerCode}')

        await asyncio.sleep(5)
        user_icon = page.get_by_label("User icon")

        if await user_icon.is_visible():
            await self.login_out(page)

            await asyncio.sleep(5)
        await self.pass_cf_logic(page)
        # 正常登录逻辑
        await self.checkState(page)

        if await page.locator("span:has-text('LOG IN')").is_visible(timeout=20000):
            await page.locator("span:has-text('LOG IN')").click(force=True)
            await asyncio.sleep(3)
            await self.checkState(page)
            await self.pass_cf_logic(page)
            await self.checkState(page)

        if await page.locator('#select-country').is_visible(timeout=1000):
            await page.goto(f'https://visas-fr.tlscontact.com/en-us/country/cn/vac/{centerCode}')

            await asyncio.sleep(3)
            await self.checkState(page)

        await asyncio.sleep(3)
        await self.checkState(page)
        # 兼容两种不同 UI 的登录框
        if await page.locator('#email-input-field').is_visible(timeout=20000):
            await page.fill('#email-input-field', userName)
            await page.fill('#password-input-field', 'Visa1288@')
            await asyncio.sleep(1)

            for i in range(5):
                if await page.locator('#btn-login').is_visible(timeout=20000):
                    if i == 4:
                        activation_link = None
                        for _ in range(5):

                            if activation_link is None:
                                await asyncio.sleep(5)
                                activation_link = await self.get_url(userName, password)
                            else:
                                break

                        await page.goto(activation_link)
                        activate_btn = page.locator(
                            "button:has-text('Activate Account'), button:has-text('激活账户')")

                        # 同时监听这两个按钮，最多等 20 秒
                        if await activate_btn.is_visible(timeout=20000):
                            # 无论是中文还是英文，只要弹出来一个，就立刻点击，0 延迟！
                            await activate_btn.click(force=True)
                        else:
                            print("⚠️ 20秒过去了，中英文的激活按钮都没出现。")
                        await asyncio.sleep(2)

                        if await page.locator('input[autocomplete="email"]').is_visible(timeout=20000):
                            await page.fill('#email-input-field', userName)
                            await page.fill('#password-input-field', 'Visa1288@')
                            # 验证码插件等待
                            for i in range(30):
                                if await page.locator('.cf-turnstile').is_visible():
                                    if await page.evaluate(
                                            "() => document.querySelector('#g-recaptcha-response')?.value.length || 0") > 0:
                                        break
                                    await asyncio.sleep(5)
                                else:
                                    await asyncio.sleep(5)
                                    if i == 2:
                                        break
                            if await page.locator("#btn-login").is_visible():
                                await page.locator("#btn-login").evaluate("node => node.click()")
                                await asyncio.sleep(2)

                    else:
                        # 第一步：不管它是 CF 还是 Google，只要出现任意一个，就给我盯死它！
                        captcha_box = page.locator('.cf-turnstile, .g-recaptcha, iframe[title*="reCAPTCHA"]')

                        # 🌟 核心修复：加上 .first 破解严格模式报错！
                        if await captcha_box.first.is_visible(timeout=6000):
                            print("👀 发现了验证码框，正在等待插件解决...")

                            # 第二步：等插件发力，最多等 60 秒
                            for _ in range(30):
                                # 终极 JS 提取法：把页面上所有可能藏 Token 的暗盒都翻一遍
                                token_length = await page.evaluate("""() => {
                                                             // 找 CF 的 Token
                                                             let cf = document.querySelector('[name="cf-turnstile-response"]')?.value || '';
                                                             // 找 Google reCAPTCHA 的 Token
                                                             let rc = Array.from(document.querySelectorAll('textarea[name^="g-recaptcha-response"]'))
                                                                           .map(el => el.value).join('');
                                                             return (cf + rc).length;
                                                         }""")

                                if token_length > 0:

                                    print("✅ 验证码插件已成功破解并获取 Token！")
                                    await asyncio.sleep(1)  # 拿到 Token 后给页面1秒缓冲时间
                                    break
                                else:

                                    # final_token =  await self.get_recaptcha2_token()
                                    final_token = None
                                    # listIp, pox = porxClass.getProxRequest(None)
                                    # proxy = f"{listIp[1]}:{listIp[2]}@{listIp[0]}"
                                    # final_token =  await self.getToken(proxy)
                                    await page.evaluate(
                                        f"document.getElementById('g-recaptcha-response').innerHTML = '{final_token}';")
                                    break
                        else:
                            print("⏩ 6秒内没有出现任何验证码，大概率是免验，直接进行下一步。")
                        if await page.locator("#btn-login").is_visible():
                            await page.locator("#btn-login").evaluate("node => node.click()")
                            await asyncio.sleep(3)
                            # 结合 class 和内部文本进行精准定位
                            error_locator = page.locator('p.tls-input_error-label',
                                                         has_text="Invalid username or password.")

                            # 判断该元素是否在页面上可见
                            # 注意：这里建议加一个短暂的 timeout（比如 3000 毫秒 = 3 秒）。
                            # 因为如果登录成功，这个错误提示就不会出现，我们不能在这里死等。
                            is_error = await error_locator.is_visible(timeout=3000)

                            if is_error:
                                print("❌ 登录失败：检测到账号或密码错误的提示。")
                                error_text = f'检测到账号或密码错误的提示:{userName}'
                                excel_path = 'account_config.xlsx'  # 你的 Excel 文件路径
                                sheet_name = '账号配置'

                                try:
                                    # 加载已有的工作簿
                                    wb = openpyxl.load_workbook(excel_path)
                                    sheet = wb[sheet_name]
                                    sheet[f'B{row}'] = ''
                                    sheet[f'C{row}'] = ''
                                    sheet[f'D{row}'] = ''
                                    sheet[f'E{row}'] = ''
                                    # 保存并关闭文件
                                    wb.save(excel_path)
                                    wb.close()
                                except PermissionError:
                                    print(
                                        f"❌ 保存失败：Excel 文件可能正在被其他程序（如 WPS 或 Excel）打开，请先关闭该文件！")
                                except Exception as e:
                                    print(f"❌ 保存 Excel 时发生异常: {e}")


                                raise Exception("这是一个通用的错误提示！程序在此终止。")
                                # 这里可以加上你的处理逻辑：比如切换到下一个账号、记录日志、或者 return 退出当前函数
                            else:
                                print("✅ 未检测到错误提示，登录大概率成功，继续下一步...")
                                # 继续执行后续的预约流程



                else:
                    if await page.locator('text="Activate your account"').is_visible(timeout=20000):

                        activation_link = None
                        for _ in range(5):

                            if activation_link is None:
                                await asyncio.sleep(5)
                                activation_link = await self.get_url(userName, password)
                            else:
                                break

                        await page.goto(activation_link)
                        await asyncio.sleep(5)
                        activate_btn = page.locator(
                            "button:has-text('Activate Account'), button:has-text('激活账户')")

                        # 同时监听这两个按钮，最多等 20 秒
                        if await activate_btn.is_visible(timeout=20000):
                            # 无论是中文还是英文，只要弹出来一个，就立刻点击，0 延迟！
                            await activate_btn.click(force=True)
                        else:
                            print("⚠️ 20秒过去了，中英文的激活按钮都没出现。")

                        await asyncio.sleep(2)

                        if await page.locator('input[autocomplete="email"]').is_visible(timeout=20000):
                            await page.fill('#email-input-field', userName)
                            await page.fill('#password-input-field', 'Visa1288@')
                            # 验证码插件等待
                            for i in range(30):
                                if await page.locator('.cf-turnstile').is_visible():
                                    if await page.evaluate(
                                            "() => document.querySelector('#g-recaptcha-response')?.value.length || 0") > 0:
                                        break
                                    await asyncio.sleep(5)
                                else:
                                    await asyncio.sleep(5)
                                    if i == 2:
                                        break
                            if await page.locator("#btn-login").is_visible():
                                await page.locator("#btn-login").evaluate("node => node.click()")
                                await asyncio.sleep(1)

                    else:
                        break

        elif await page.locator('[data-testid="email"]').is_visible(timeout=20000):
            await page.fill('[data-testid="email"]', userName)
            await page.fill('[data-testid="password"]', 'Visa1288@')
            await asyncio.sleep(1)

            for i in range(5):
                if await page.locator('[data-testid="btn-login"]').is_visible(timeout=20000):
                    if i == 4:
                        activation_link = None
                        for _ in range(5):

                            if activation_link is None:
                                await asyncio.sleep(5)
                                activation_link = await self.get_url(userName, password)
                            else:
                                break

                        await page.goto(activation_link)
                        await asyncio.sleep(5)
                        activate_btn = page.locator(
                            "button:has-text('Activate Account'), button:has-text('激活账户')")

                        # 同时监听这两个按钮，最多等 20 秒
                        if await activate_btn.is_visible(timeout=20000):
                            # 无论是中文还是英文，只要弹出来一个，就立刻点击，0 延迟！
                            await activate_btn.click(force=True)
                        else:
                            print("⚠️ 20秒过去了，中英文的激活按钮都没出现。")

                        await asyncio.sleep(2)

                        if await page.locator('[data-testid="email"]').is_visible(timeout=20000):
                            await page.fill('[data-testid="email"]', userName)
                            await page.fill('[data-testid="password"]', 'Visa1288@')
                            # 验证码插件等待
                            for i in range(30):
                                if await page.locator('.cf-turnstile').is_visible():
                                    if await page.evaluate(
                                            "() => document.querySelector('#g-recaptcha-response')?.value.length || 0") > 0:
                                        break
                                    await asyncio.sleep(2)
                                else:
                                    await asyncio.sleep(2)
                                    if i == 2:
                                        break
                            if await page.locator('[data-testid="btn-login"]').is_visible():
                                await page.locator('[data-testid="btn-login"]').evaluate("node => node.click()")

                    else:
                        # 验证码插件等待
                        # 第一步：不管它是 CF 还是 Google，只要出现任意一个，就给我盯死它！
                        captcha_box = page.locator('.cf-turnstile, .g-recaptcha, iframe[title*="reCAPTCHA"]')

                        # 🌟 核心修复：加上 .first 破解严格模式报错！
                        if await captcha_box.first.is_visible(timeout=6000):
                            print("👀 发现了验证码框，正在等待插件解决...")

                            # 第二步：等插件发力，最多等 60 秒
                            for _ in range(30):
                                # 终极 JS 提取法：把页面上所有可能藏 Token 的暗盒都翻一遍
                                token_length = await page.evaluate("""() => {
                                                                                     // 找 CF 的 Token
                                                                                     let cf = document.querySelector('[name="cf-turnstile-response"]')?.value || '';
                                                                                     // 找 Google reCAPTCHA 的 Token
                                                                                     let rc = Array.from(document.querySelectorAll('textarea[name^="g-recaptcha-response"]'))
                                                                                                   .map(el => el.value).join('');
                                                                                     return (cf + rc).length;
                                                                                 }""")

                                if token_length > 0:

                                    print("✅ 验证码插件已成功破解并获取 Token！")
                                    await asyncio.sleep(1)  # 拿到 Token 后给页面1秒缓冲时间
                                    break
                                else:

                                    # final_token =  await self.get_recaptcha2_token()
                                    final_token = None
                                    # listIp, pox = porxClass.getProxRequest(None)
                                    # proxy = f"{listIp[1]}:{listIp[2]}@{listIp[0]}"
                                    # final_token =  await self.getToken(proxy)
                                    await page.evaluate(
                                        f"document.getElementById('g-recaptcha-response').innerHTML = '{final_token}';")
                                    break
                        else:
                            print("⏩ 6秒内没有出现任何验证码，大概率是免验，直接进行下一步。")
                        if await page.locator('[data-testid="btn-login"]').is_visible():
                            await page.locator('[data-testid="btn-login"]').evaluate("node => node.click()")
                            await asyncio.sleep(3)
                            # 结合 class 和内部文本进行精准定位
                            error_locator = page.locator('p.tls-input_error-label',
                                                         has_text="Invalid username or password.")

                            # 判断该元素是否在页面上可见
                            # 注意：这里建议加一个短暂的 timeout（比如 3000 毫秒 = 3 秒）。
                            # 因为如果登录成功，这个错误提示就不会出现，我们不能在这里死等。
                            is_error = await error_locator.is_visible(timeout=3000)

                            if is_error:
                                print("❌ 登录失败：检测到账号或密码错误的提示。")
                                error_text = f'检测到账号或密码错误的提示:{userName}'
                                excel_path = 'account_config.xlsx'  # 你的 Excel 文件路径
                                sheet_name = '账号配置'

                                try:
                                    # 加载已有的工作簿
                                    wb = openpyxl.load_workbook(excel_path)
                                    sheet = wb[sheet_name]
                                    sheet[f'B{row}'] = ''
                                    sheet[f'C{row}'] = ''
                                    sheet[f'D{row}'] = ''
                                    sheet[f'E{row}'] = ''
                                    # 保存并关闭文件
                                    wb.save(excel_path)
                                    wb.close()
                                except PermissionError:
                                    print(
                                        f"❌ 保存失败：Excel 文件可能正在被其他程序（如 WPS 或 Excel）打开，请先关闭该文件！")
                                except Exception as e:
                                    print(f"❌ 保存 Excel 时发生异常: {e}")

                                raise Exception("这是一个通用的错误提示！程序在此终止。")
                                # 这里可以加上你的处理逻辑：比如切换到下一个账号、记录日志、或者 return 退出当前函数
                            else:
                                print("✅ 未检测到错误提示，登录大概率成功，继续下一步...")
                                # 继续执行后续的预约流程


                else:
                    if await page.locator('text="Activate your account"').is_visible(timeout=20000):
                        activation_link = None
                        for _ in range(5):

                            if activation_link is None:
                                await asyncio.sleep(5)
                                activation_link = await self.get_url(userName, password)
                            else:
                                break

                        await page.goto(activation_link)
                        await asyncio.sleep(5)
                        activate_btn = page.locator(
                            "button:has-text('Activate Account'), button:has-text('激活账户')")

                        # 同时监听这两个按钮，最多等 20 秒
                        if await activate_btn.is_visible(timeout=20000):
                            # 无论是中文还是英文，只要弹出来一个，就立刻点击，0 延迟！
                            await activate_btn.click(force=True)
                        else:
                            print("⚠️ 20秒过去了，中英文的激活按钮都没出现。")
                        await asyncio.sleep(2)

                        if await page.locator('[data-testid="email"]').is_visible(timeout=20000):
                            await page.fill('[data-testid="email"]', userName)
                            await page.fill('[data-testid="password"]', 'Visa1288@')
                            # 验证码插件等待
                            for i in range(30):
                                if await page.locator('.cf-turnstile').is_visible():
                                    if await page.evaluate(
                                            "() => document.querySelector('#g-recaptcha-response')?.value.length || 0") > 0:
                                        break
                                    await asyncio.sleep(2)
                                else:
                                    await asyncio.sleep(2)
                                    if i == 2:
                                        break
                            await self.checkState(page)
                            if await page.locator('[data-testid="btn-login"]').is_visible():
                                await page.locator('[data-testid="btn-login"]').evaluate("node => node.click()")

                    else:
                        break

        await asyncio.sleep(5)
    async def created_user(self, page, center, visaType, fra, row, user):
        centerCode = dictCenterUrl[center]
        password = None
        bookEmail = None
        chec_flage = True
        if user is None or user == '':
            for _ in range(5):
                resp = thirdParty.getOneAccountRecord('法国', None)
                bookEmail = resp['rows'][0]['account']
                password = resp['rows'][0]['password']
                await self.regiest(page, bookEmail, centerCode)
                await asyncio.sleep(5)
                heading_locator = page.get_by_role("heading", name="Check your email inbox")

                try:
                    # 等待弹窗中的 h1 元素加载并变为可见状态 (默认超时 30000 毫秒)
                    await heading_locator.wait_for(state="visible")

                    # 提取文本以验证定位成功
                    text_content = await heading_locator.inner_text()
                    print(f"✅ 成功定位到元素！提取的文本内容为: {text_content}")
                    chec_flage = False
                    break

                    # 可以在这里继续执行后续的自动化操作
                    # 例如：前往邮箱获取验证码，或进行页面截图等

                except Exception as e:
                    print(f"❌ 定位元素失败或超时: {e}")
                    await page.reload()
                    await asyncio.sleep(1)
                    continue

            if chec_flage:
                return
            activation_link = None
            for _ in range(5):
                if activation_link is None:
                    activation_link = await self.get_url(bookEmail, password)

            await page.goto(activation_link)
            await asyncio.sleep(3)
            await self.checkState(page)
            await self.pass_cf_logic(page)
            # 正常登录逻辑
            await self.checkState(page)

            # 将中英文按钮写在一个定位器里，用逗号隔开 (相当于 OR)
            activate_btn = page.locator(
                "button:has-text('Activate Account'), button:has-text('激活账户')")
            await self.checkState(page)
            # 同时监听这两个按钮，最多等 20 秒
            if await activate_btn.is_visible(timeout=20000):
                # 无论是中文还是英文，只要弹出来一个，就立刻点击，0 延迟！
                await activate_btn.click(force=True)
            else:
                print("⚠️ 20秒过去了，中英文的激活按钮都没出现。")
            await asyncio.sleep(10)
            if bookEmail:
                for i in range(10):

                    if await page.locator('#email-input-field, [data-testid="email"]').is_visible(timeout=20000):
                        excel_path = 'account_config.xlsx'  # 你的 Excel 文件路径
                        sheet_name = '账号配置'

                        try:
                            # 加载已有的工作簿
                            wb = openpyxl.load_workbook(excel_path)
                            sheet = wb[sheet_name]

                            # 赋值到对应行的 F 列
                            # 假设这里的 row 变量是你从之前 getConfig 字典里拿到的 account_info[4]
                            sheet[f'B{row}'] = bookEmail
                            user = bookEmail
                            sheet[f'C{row}'] = password
                            sheet[f'D{row}'] = centerCode
                            # 保存并关闭文件
                            wb.save(excel_path)
                            wb.close()


                            break

                        except PermissionError:
                            print(f"❌ 保存失败：Excel 文件可能正在被其他程序（如 WPS 或 Excel）打开，请先关闭该文件！")
                        except Exception as e:
                            print(f"❌ 保存 Excel 时发生异常: {e}")
                    else:
                        activation_link = None
                        for _ in range(5):
                            if activation_link is None:
                                activation_link = await self.get_url(bookEmail, password)

                        await page.goto(activation_link)
                        await asyncio.sleep(3)
                        await self.checkState(page)
                        await self.pass_cf_logic(page)
                        # 正常登录逻辑
                        await self.checkState(page)

                        # 将中英文按钮写在一个定位器里，用逗号隔开 (相当于 OR)
                        activate_btn = page.locator(
                            "button:has-text('Activate Account'), button:has-text('激活账户')")
                        await self.checkState(page)
                        # 同时监听这两个按钮，最多等 20 秒
                        if await activate_btn.is_visible(timeout=20000):
                            # 无论是中文还是英文，只要弹出来一个，就立刻点击，0 延迟！
                            # 1. 先强制将按钮滚动到屏幕可视范围内
                            await activate_btn.scroll_into_view_if_needed()

                            # 2. 稍微停顿 0.5 秒，给浏览器的滚动动画一点时间缓冲，防止点击瞬间元素位置偏移
                            await asyncio.sleep(5)

                            # 3. 强力点击
                            await activate_btn.click()
                        else:
                            print("⚠️ 20秒过去了，中英文的激活按钮都没出现。")


        await self.longin_in(page, user, centerCode, password, row)
        await self.checkState(page)
        await asyncio.sleep(5)
        if await page.locator('.bg-surface-container-high.text-sm').is_visible(timeout=5000):
            await page.locator("button:has-text('Select')").nth(1).evaluate("node => node.click()")
            await asyncio.sleep(5)
            # 1. 精准定位：寻找文本绝对等于 "Confirm" 的按钮
            confirm_btn = page.locator("button:text-is('Confirm')")
            await asyncio.sleep(3)
            # 2. 防御性点击逻辑
            if await confirm_btn.is_visible(timeout=5000):
                # 怕它在屏幕外面被遮挡，先滚过去
                await confirm_btn.scroll_into_view_if_needed()
                await asyncio.sleep(10)

                # 强力点击，穿透 React 的表单拦截
                await confirm_btn.evaluate("node => node.click()")
        await asyncio.sleep(5)
        print("✅ 已点击 Confirm 按钮！")
        book_appointment = page.locator("#book-appointment-btn")
        if await book_appointment.is_visible(timeout=20000):
            # 获取当前 年-月-日 字符串
            today_str = datetime.now().strftime("%Y-%m-%d")
            excel_path = 'account_config.xlsx'  # 你的 Excel 文件路径
            sheet_name = '账号配置'

            try:
                # 加载已有的工作簿
                wb = openpyxl.load_workbook(excel_path)
                sheet = wb[sheet_name]

                # 赋值到对应行的 F 列
                # 假设这里的 row 变量是你从之前 getConfig 字典里拿到的 account_info[4]

                sheet[f'E{row}'] = today_str
                # 保存并关闭文件
                wb.save(excel_path)
                wb.close()


                return

            except PermissionError:
                print(f"❌ 保存失败：Excel 文件可能正在被其他程序（如 WPS 或 Excel）打开，请先关闭该文件！")
            except Exception as e:
                print(f"❌ 保存 Excel 时发生异常: {e}")
        # 使用它独有的 class 类名定位，这是最精准的
        cookie_accept_btn = page.locator('.osano-cm-accept-all')

        # 加上 try-except 或者 is_visible 判断
        # 因为 Cookie 弹窗不是每次都会出现（如果之前已经点过或者有本地缓存的话）
        print("⏳ 正在检查是否有 Cookie 弹窗拦截...")
        if await cookie_accept_btn.is_visible(timeout=3000):  # 只等 3 秒，没有就算了
            try:
                # 这个按钮通常浮在最上层，不需要复杂的拟人滑动，直接物理点掉即可
                try:
                    await cookie_accept_btn.click()
                    print("✅ 已成功点击 [全部接受] Cookie 按钮！")
                    # 点完等 1 秒，让弹窗动画彻底消失，防止挡住后面的操作
                    await asyncio.sleep(1)
                except BaseException as e:
                    traceback.print_exc()


            except Exception as e:
                print(f"⚠️ 点击 Cookie 按钮失败: {e}")
        await asyncio.sleep(5)
        if await page.locator('.bg-surface-container-high.text-sm').is_visible(timeout=5000):
            await page.locator("button:has-text('Select')").nth(1).evaluate("node => node.click()")
        if await page.locator("span:has-text('Add a new applicant')").is_visible(timeout=5000):
            print('直接进入填表界面')
        else:
            if await page.locator('.bg-surface-container-high.text-sm').is_visible(timeout=15000):
                await page.locator("button:has-text('Select')").nth(1).evaluate("node => node.click()")

        await asyncio.sleep(5)
        await self.checkState(page)


        success = []
        await asyncio.sleep(5)
        await self.del_drof(page)

        # 1. 先定位电脑端表格里所有的数据行 (tr)
        table_rows = page.locator("tr.border-b.border-gray-200.bg-surface-container")

        # 2. 过滤出内部包含了绿色 Valid 标签的那几行
        valid_rows = table_rows.filter(
            has=page.locator('.bg-turquoise-500', has_text="Valid")
        )
        if await valid_rows.first.is_visible(timeout=20000):
            # 此时拿到的 success 就是实打实、只有电脑端表格里 Valid 的数量了！
            success = await valid_rows.all()
            if len(success) == 1:


                thirdParty.saveInfoRecored(id)
                print('已经完成，进入预约流程')
                # 1. 精准定位：寻找文本绝对等于 "Confirm" 的按钮
                confirm_btn = page.locator("button:text-is('Confirm')")
                await asyncio.sleep(10)
                # 2. 防御性点击逻辑
                if await confirm_btn.is_visible(timeout=5000):
                    # 怕它在屏幕外面被遮挡，先滚过去
                    await confirm_btn.scroll_into_view_if_needed()
                    await asyncio.sleep(5)

                    # 强力点击，穿透 React 的表单拦截
                    await confirm_btn.evaluate("node => node.click()")
                    await asyncio.sleep(5)
                    print("✅ 已点击 Confirm 按钮！")
                    book_appointment = page.locator("#book-appointment-btn")
                    if await book_appointment.is_visible(timeout=20000):
                        # 获取当前 年-月-日 字符串
                        today_str = datetime.now().strftime("%Y-%m-%d")
                        excel_path = 'account_config.xlsx'  # 你的 Excel 文件路径
                        sheet_name = '账号配置'

                        try:
                            # 加载已有的工作簿
                            wb = openpyxl.load_workbook(excel_path)
                            sheet = wb[sheet_name]

                            # 赋值到对应行的 F 列
                            # 假设这里的 row 变量是你从之前 getConfig 字典里拿到的 account_info[4]

                            sheet[f'E{row}'] = today_str
                            # 保存并关闭文件
                            wb.save(excel_path)
                            wb.close()


                            return

                        except PermissionError:
                            print(f"❌ 保存失败：Excel 文件可能正在被其他程序（如 WPS 或 Excel）打开，请先关闭该文件！")
                        except Exception as e:
                            print(f"❌ 保存 Excel 时发生异常: {e}")


                await asyncio.sleep(5)



        surName = 'CHEN'
        finalName = 'CHEN'
        sex = '男性'
        birthday = '1991-11-26'
        first = random.randint(1, 9)
        rest = ''.join(str(random.randint(0, 9)) for _ in range(10))
        phone = str(first) + rest

        # 1. 获取当前日期
        now = datetime.now()

        # 2. 当前时间 +5个月 = 结束时间
        end_time = now + relativedelta(months=5)

        # 3. 开始时间 = 结束时间 -10天
        start_time = end_time + relativedelta(days=-10)

        # 格式化字符串 YYYY-MM-DD
        stratTime = start_time.strftime("%Y-%m-%d")
        endTime = end_time.strftime("%Y-%m-%d")

        print(f"startTime = '{stratTime}'")
        print(f"endTime = '{endTime}'")
        passport = await self.generate_test_code()

        if center in ukcenter:
            passport_issue_date = datetime.strptime(
                '25/06/2026', '%d/%m/%Y').strftime(
                '%Y-%m-%d')
            passport_expiry_date = datetime.strptime(
                '24/06/2036', '%d/%m/%Y').strftime(
                '%Y-%m-%d')

        await self.checkState(page)

        for i in range(5):
            # 定位包含核心错误词汇的元素
            add_btn = page.locator(
                "button:has-text('Add a new applicant'), span:has-text('Add a new applicant')").first
            if i == 1:
                await add_btn.evaluate("node => node.click()")

            elif i == 2:
                await add_btn.click()
            else:
                if await add_btn.is_visible(timeout=5000):
                    print("👀 找到按钮，准备执行最终点击...")

                    # 柔和滚动
                    await add_btn.evaluate(
                        "node => node.scrollIntoView({behavior: 'smooth', block: 'center'})")
                    await asyncio.sleep(1)

                    # 4. 真实 Hover，唤醒事件监听器
                    await add_btn.hover()
                    await asyncio.sleep(random.uniform(0.5, 1.0))

                    box = await add_btn.bounding_box()
                    if box:
                        # 在按钮中心偏右下的安全区域点击
                        click_x = box['x'] + box['width'] * random.uniform(0.4, 0.8)
                        click_y = box['y'] + box['height'] * random.uniform(0.4, 0.8)

                        # 拟人移动
                        await page.mouse.move(click_x, click_y, steps=random.randint(20, 30))
                        await asyncio.sleep(0.2)

                        # 拟人点击
                        await page.mouse.down()
                        await asyncio.sleep(random.uniform(0.05, 0.15))
                        await page.mouse.up()

                        # 移开鼠标
                        await page.mouse.move(click_x + 50, click_y + 50, steps=10)
                        print("✅ 点击指令已发送！")

                    # 针对你提供的 HTML 结构，精确定位那个包含粗体字的 p 标签
            await asyncio.sleep(5)
            await self.checkState(page)

            reason_label = page.locator(
                "label:has-text('Select the reason for your travel')")
            await self.checkState(page)
            if await reason_label.is_visible(timeout=5000):
                break

        await asyncio.sleep(5)
        await self.checkState(page)
        reason_label = page.locator(
            "label:has-text('Select the reason for your travel')")
        if await reason_label.is_visible(timeout=20000):

            await reason_label.locator("xpath=following-sibling::*[1]").click(
                force=True)
            await asyncio.sleep(1)
            if visaType == '旅游':
                await page.get_by_text("Short stay (<90 days) - Tourism", exact=True).evaluate(
                    "node => node.click()")
                # await page.locator(
                #     "span:has-text('Short stay (<90 days) - Tourism')").evaluate(
                #     "node => node.click()")
            elif visaType == '商务':
                await page.get_by_text("Short stay (<90 days) - Business", exact=True).evaluate(
                    "node => node.click()")
                # await page.locator(
                #     "span:has-text('Short stay (<90 days) - Business')").evaluate(
                #     "node => node.click()")
            elif visaType == '探亲':
                await page.get_by_text("Short stay (<90 days) - Family or Private visit",
                                       exact=True).evaluate(
                    "node => node.click()")
                # await page.locator(
                #     "span:has-text('Short stay (<90 days) - Family or Private visit')").evaluate(
                #     "node => node.click()")
            await asyncio.sleep(1)

        additional_label = page.locator(
            "label:has-text('Additional information on the purpose of stay')")
        if await additional_label.is_visible(timeout=20000):
            await additional_label.locator("xpath=following-sibling::*[1]").click(
                force=True)
            await asyncio.sleep(1)
            if visaType == '旅游':
                await page.get_by_text("Tourism / Private visit", exact=True).evaluate(
                    "node => node.click()")
                # await page.locator("span:has-text('Tourism / Private visit')").evaluate(
                #     "node => node.click()")
            elif visaType == '商务':
                await page.get_by_text("Business trip", exact=True).evaluate(
                    "node => node.click()")
                # await page.locator("span:has-text('Business trip')").evaluate(
                #     "node => node.click()")
            elif visaType == '探亲':
                await page.get_by_text("Family visit", exact=True).evaluate(
                    "node => node.click()")
                # await page.locator("span:has-text('Family visit')").evaluate(
                #     "node => node.click()")
            await asyncio.sleep(1)

        await page.fill('[placeholder="France-Visas reference number"]', fra)
        await asyncio.sleep(1)
        await page.fill('#f_pers_surnames', surName)
        await page.fill('#f_pers_givennames', finalName)

        if sex == '男性':
            # 使用 text-is 进行完全精确匹配！
            await page.locator("label:text-is('Male')").evaluate("node => node.click()")
        else:
            # 为了统一和稳妥，Female 也换成 text-is
            await page.locator("label:text-is('Female')").evaluate(
                "node => node.click()")

        await page.evaluate(
            "document.getElementById('f_pers_birth_date').removeAttribute('type')")
        await asyncio.sleep(1)
        await page.fill('#f_pers_birth_date', birthday)
        await asyncio.sleep(1)

        for _ in range(5):
            val = await page.input_value('#f_pers_birth_date')
            if not val:
                await asyncio.sleep(3)
                await page.evaluate(
                    "document.getElementById('f_pers_birth_date').removeAttribute('type')")
                await page.fill('#f_pers_birth_date', birthday)

        province_label = page.locator("label:has-text('Current province of residence*')")

        if await province_label.is_visible(timeout=20000):
            # --- 第 1 步：操作下拉框的点击按钮 ---
            dropdown_btn = province_label.locator("xpath=following-sibling::*[1]")

            # 🌟 修改点 1：平滑滚动，把下拉框按钮居中对齐
            await dropdown_btn.evaluate(
                "node => node.scrollIntoView({behavior: 'smooth', block: 'center'})")
            await asyncio.sleep(0.5)  # 必须等待半秒，让滚动动画飞一会儿

            # 用纯物理点击打开下拉框（去掉了 force=True）
            await dropdown_btn.click()
            await asyncio.sleep(1)  # 等待下拉列表的动画展开

            # --- 第 2 步：操作弹出来的“Guangdong”选项 ---
            # 建议用正则表达式忽略大小写，并加上 .last，防止匹配到标签等其他无关元素
            option_span = page.locator("text=/Guangdong/i").last

            if await option_span.is_visible(timeout=3000):
                # 🌟 修改点 2：把下拉列表里的目标选项滚动到可视区域内
                await option_span.evaluate(
                    "node => node.scrollIntoView({behavior: 'smooth', block: 'center'})")
                await asyncio.sleep(0.5)  # 同样等待滚动完成

                # 用纯物理点击选中它（去掉了 evaluate 强制触发）
                await option_span.click()
                print("✅ 成功滚动并点击选择广东省！")
            else:
                print("⚠️ 下拉框已打开，但在列表中没找到 Guangdong 选项")

            await asyncio.sleep(1)
        await page.fill('#f_pass_num', passport)

        mobile_label = page.locator("label:has-text('Mobile number*')")
        if await mobile_label.is_visible(timeout=20000):
            await mobile_label.locator("xpath=following-sibling::*[1]").locator(
                '[type="tel"]').fill(phone)
            await asyncio.sleep(1)

        await page.evaluate(
            "document.getElementById('fi_trav_origin_departure_date').removeAttribute('type')")
        await page.fill('#fi_trav_origin_departure_date', stratTime)
        for _ in range(5):
            if not await page.input_value('#fi_trav_origin_departure_date'):
                await asyncio.sleep(3)
                await page.evaluate(
                    "document.getElementById('fi_trav_origin_departure_date').removeAttribute('type')")
                await page.fill('#fi_trav_origin_departure_date', stratTime)
        await asyncio.sleep(2)

        await page.evaluate(
            "document.getElementById('f_trav_departure_date').removeAttribute('type')")
        await page.fill('#f_trav_departure_date', stratTime)
        for _ in range(5):
            if not await page.input_value('#f_trav_departure_date'):
                await asyncio.sleep(3)
                await page.evaluate(
                    "document.getElementById('f_trav_departure_date').removeAttribute('type')")
                await page.fill('#f_trav_departure_date', stratTime)
        await asyncio.sleep(2)

        await page.evaluate(
            "document.getElementById('f_trav_arrival_date').removeAttribute('type')")
        await page.fill('#f_trav_arrival_date', endTime)
        for _ in range(5):
            if not await page.input_value('#f_trav_arrival_date'):
                await asyncio.sleep(3)
                await page.evaluate(
                    "document.getElementById('f_trav_arrival_date').removeAttribute('type')")
                await page.fill('#f_trav_arrival_date', endTime)

        await asyncio.sleep(2)
        # 1. 先定位到“提交”按钮
        submit_btn = page.locator("span:has-text('Submit application')")

        # 2. 强制将按钮滚动到屏幕可视范围内
        await submit_btn.scroll_into_view_if_needed()

        # 3. 停顿一下，等浏览器的滚动动画滑完 (代替你原来的 sleep 2)
        await asyncio.sleep(1)

        # 4. 稳稳地执行点击
        await submit_btn.click(force=True)
        await asyncio.sleep(5)
        await self.checkState(page)
        # 瞬间将整个页面滚动到最底部
        await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        if await page.locator("span:has-text('Submit application')").is_visible(
                timeout=20000):
            return
        await asyncio.sleep(10)


        await asyncio.sleep(3)
        await self.checkState(page)

        # 1. 先定位电脑端表格里所有的数据行 (tr)
        table_rows = page.locator("tr.border-b.border-gray-200.bg-surface-container")

        # 2. 过滤出内部包含了绿色 Valid 标签的那几行
        valid_rows = table_rows.filter(
            has=page.locator('.bg-turquoise-500', has_text="Valid")
        )
        if await valid_rows.first.is_visible(timeout=20000):
            # 此时拿到的 success 就是实打实、只有电脑端表格里 Valid 的数量了！
            success = await valid_rows.all()
            if len(success) == 1:
                await self.del_drof(page)
                await self.checkState(page)

                # 1. 精准定位：寻找文本绝对等于 "Confirm" 的按钮
                confirm_btn = page.locator("button:text-is('Confirm')")
                await page.screenshot(path="Confirm.png", full_page=True)
                # 2. 防御性点击逻辑
                if await confirm_btn.is_visible(timeout=5000):
                    # 怕它在屏幕外面被遮挡，先滚过去
                    await confirm_btn.scroll_into_view_if_needed()
                    await asyncio.sleep(5)

                    # 强力点击，穿透 React 的表单拦截
                    await confirm_btn.click(force=True)


                    print("✅ 已点击 Confirm 按钮！")
                    # 获取当前 年-月-日 字符串
                    await asyncio.sleep(10)

                    book_appointment = page.locator("#book-appointment-btn")
                    if await book_appointment.is_visible(timeout=20000):
                        # 获取当前 年-月-日 字符串
                        today_str = datetime.now().strftime("%Y-%m-%d")
                        excel_path = 'account_config.xlsx'  # 你的 Excel 文件路径
                        sheet_name = '账号配置'

                        try:
                            # 加载已有的工作簿
                            wb = openpyxl.load_workbook(excel_path)
                            sheet = wb[sheet_name]

                            # 赋值到对应行的 F 列
                            # 假设这里的 row 变量是你从之前 getConfig 字典里拿到的 account_info[4]

                            sheet[f'E{row}'] = today_str
                            # 保存并关闭文件
                            wb.save(excel_path)
                            wb.close()

                            print(f"✅ 成功将编号 {bookEmail} 保存到 Excel 的 F{row} 单元格。")
                            return

                        except PermissionError:
                            print(f"❌ 保存失败：Excel 文件可能正在被其他程序（如 WPS 或 Excel）打开，请先关闭该文件！")
                        except Exception as e:
                            print(f"❌ 保存 Excel 时发生异常: {e}")



    async def created_account(self, page, user, pwd, center, created_time, fra, row, p):
        # 1. 截取除了最后 2 个字符之外的所有字符
        city = main_name[:-2]

        # 2. 仅截取最后 2 个字符
        biz_type = main_name[-2:]
        result_flag = await self.check_need_create(created_time)
        if result_flag:
            if created_time is None or str(created_time).strip() == '':
                pass
            else:
                user = None
                excel_path = 'account_config.xlsx'  # 你的 Excel 文件路径
                sheet_name = '账号配置'

                try:
                    # 加载已有的工作簿
                    wb = openpyxl.load_workbook(excel_path)
                    sheet = wb[sheet_name]
                    sheet[f'B{row}'] = ''
                    sheet[f'C{row}'] = ''
                    sheet[f'D{row}'] = ''
                    sheet[f'E{row}'] = ''
                    sheet[f'F{row}'] = ''
                    # 保存并关闭文件
                    wb.save(excel_path)
                    wb.close()
                except PermissionError:
                    print(f"❌ 保存失败：Excel 文件可能正在被其他程序（如 WPS 或 Excel）打开，请先关闭该文件！")
                except Exception as e:
                    print(f"❌ 保存 Excel 时发生异常: {e}")

            if fra is None or str(fra).strip() == '':
                if city == '深圳':
                    fra = await self.created_fra(page, city, biz_type, row, 'chen13418886136@163.com')
                elif city == '成都':
                    fra = await self.created_fra(page, city, biz_type, row, 'chen13418886118@163.com')
                elif city == '上海':
                    fra = await self.created_fra(page, city, biz_type, row, 'chen13418886774@163.com')
                elif city == '广州':
                    fra = await self.created_fra(page, city, biz_type, row, 'chen13418886147@163.com')
                else:
                    fra = await self.created_fra(page, city, biz_type, row, 'chen13418886148@163.com')



            await self.created_user(page, city, biz_type, fra, row, user)


    # ==========================================
    # 🌟 核心修改重构的 Main 函数
    # ==========================================
    async def main(self):

        # 校验账户,完善账户阶段
        START_HOUR = 6
        END_HOUR = 24
        consecutive_failures = 0



        while True:
            dictAccount, get_account, need_search_mon, dictNeedDateKey, vip_arr, dictNeedTimeKey = manager.getConfig(
                main_name)

            now = datetime.now()
            if not (START_HOUR <= now.hour < END_HOUR):
                print(f'[{now.strftime("%H:%M:%S")}] 休息时间，休眠 5 分钟...')
                await asyncio.sleep(1200)
                continue

            if len(get_account) == 0:
                print("🏁 全部任务已完成。")
                return

            # 将账号字典转换为列表方便轮询
            # 获取当前需要处理的账号
            for acc_id, info  in dictAccount.items():
                print("账号ID：", acc_id)
                print("账号信息：", info)
                # ==========================================
                # 获取新代理配置
                # 根据原注释推断格式：porxClass 返回数据后组装 Playwright 格式
                # ==========================================
                if swich_flag:
                    try:
                        if swich_pox:
                            manager.switch_to_next_node()
                    except Exception as e:
                        print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                        await asyncio.sleep(10)
                        continue
                else:
                    try:
                        # 假设返回的是: listIp = ['ip:port', 'username', 'password'], pox = ...
                        proxies = None
                        server = None
                        for i in range(5):
                            try:
                                if server is None:
                                    # server, proxies = porxClass.getProxRequest25(None)
                                    server, proxies = porxClass.getProxRequest41(None)
                                    result = await self.test_proxy_ip(proxies)
                                    print("测试代理结果:", result)
                                    if result:
                                        break
                                    else:
                                        proxies = None
                                        server = None
                                        await asyncio.sleep(3)

                            except BaseException as e:
                                traceback.print_exc()
                                proxies = None
                                server = None
                                await asyncio.sleep(3)

                        # 如果 listIp 长度不够包含账号密码，只需组装 server 即可
                        proxy_config = {
                            "server": f"http://{server}"
                        }
                        # 如果连续 5 次都没拿到活的代理，直接跳过这个账号
                        if not server:
                            print(f"❌ 连续 5 次获取/测试代理失败，跳过账号 [{acc_id}]")
                            # current_acc_index = (current_acc_index + 1) % len(accounts_list)
                            await asyncio.sleep(10)
                            continue

                        print(f"🔄 为账号 [{acc_id}] 挂载新代理 IP: {proxy_config['server']}")
                    except Exception as e:
                        print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                        await asyncio.sleep(10)
                        continue

                # 开始启动带有特定代理 IP 的 Playwright 上下文
                async with async_playwright() as p:
                    user_dir = os.path.join(os.getcwd(), f"tls_active_profile_{acc_id}")

                    try:
                        if swich_flag:
                            if swich_pox:
                                context = await p.chromium.launch_persistent_context(
                                    user_dir,
                                    headless=False,
                                    # proxy=proxy_config,  # 🌟 将代理绑定到当前上下文生命周期
                                    args=[
                                        "--disable-blink-features=AutomationControlled",
                                        # "--window-position=-3000,-3000"
                                        "--window-position=0,0"
                                    ],
                                    viewport={
                                        'width': random.randint(1910, 1920),
                                        'height': random.randint(1070, 1080)
                                    }
                                )
                            else:
                                context = await p.chromium.launch_persistent_context(
                                    user_dir,
                                    headless=False,
                                    # proxy=proxy_config,  # 🌟 将代理绑定到当前上下文生命周期
                                    args=[
                                        "--disable-blink-features=AutomationControlled",
                                        # "--window-position=-3000,-3000"
                                        "--window-position=0,0",
                                        "--no-proxy-server"
                                    ],
                                    viewport={
                                        'width': random.randint(1910, 1920),
                                        'height': random.randint(1070, 1080)
                                    }
                                )

                        else:
                            context = await p.chromium.launch_persistent_context(
                                user_dir,
                                headless=False,
                                proxy=proxy_config,  # 🌟 将代理绑定到当前上下文生命周期
                                args=[
                                    "--disable-blink-features=AutomationControlled",
                                    # "--window-position=-3000,-3000"
                                    "--window-position=0,0"
                                ],
                                viewport={
                                    'width': random.randint(1910, 1920),
                                    'height': random.randint(1070, 1080)
                                }
                            )

                        await context.add_init_script(
                            "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
                        page = await context.new_page()

                        try:

                            await self.created_account(page, info[0], info[1], info[2], info[3], info[4], info[5], p)
                        except Exception as e:
                            traceback.print_exc()

                        print(f"\n>>>> 正在处理账号: {acc_id} <<<<")
                        html_content = await page.content()

                        if "Error 1005" in html_content:
                            print("遭到封鎖：IP 網段被網站拒絕 (Error 1005)")
                            try:
                                if swich_pox:
                                    manager.switch_to_next_node()
                            except Exception as e:
                                print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                                await asyncio.sleep(2)
                                await page.reload()
                                await asyncio.sleep(5)

                        if await self.execute_login_flow(page, info[0], info[1], info[2], '改约'):
                            print("✅ 登录成功，进入日历页...")

                            if await self.enter_calendar_final(page, '非改约'):
                                res = await self.scan_loop(page, info[2])
                                print(f"🛑 当前循环终止，原因: {res}")

                                # 无论是超时还是IP失活，在此打断，由外层 while 重新获取 IP
                                if res in ["SWITCH_ACCOUNT", "PROXY_DEAD", "RELOGIN"]:
                                    pass
                            else:
                                print("❌ 进入日历页失败。")
                        else:
                            consecutive_failures += 1
                            if consecutive_failures >= 3:
                                print("⚠️ 连续失败三次，可能代理/设备被封锁，强制休眠 2 分钟...")
                                await asyncio.sleep(120)
                                consecutive_failures = 0
                            print("❌ 登录失败。")
                    except Exception as e:
                        print(f"🔥 Playwright 严重异常，即将销毁当前环境: {e}")
                        await asyncio.sleep(5)
                    finally:
                        # 无论成功失败，只要脱离了这个上下文块，就会被强制关闭
                        pass

                # 轮换到下一个账号，并进入下一次 while 循环获取全新代理 IP
                # current_acc_index = (current_acc_index + 1) % len(accounts_list)
                print("⏳ 准备清理环境，切换至下一个账号及全新代理...\n")






if __name__ == '__main__':
    asyncio.run(StartFrFinal().main())