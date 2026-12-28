import asyncio
import random
import os
import re
import time
from datetime import datetime
from playwright.async_api import async_playwright
from robbt import Robbit
from thirdParty import thirdParty

thirdParty = thirdParty()
from porxClass import porxClass

porxClass = porxClass()
center = 'SH'
if center == 'NJ' :
    dictAccount = {

        # '南京A': ['701268@rambler.ru', 'Visa1288@', 'cnNKG2fr'],
        # '南京B': ['chen13418886228@163.com', 'Visa1288@', 'cnNKG2fr'],
        # '南京C': ['alexsand9@rambler.ru', 'Visa1288@', 'cnNKG2fr'],
        # '南京D': ['lin13418886127@163.com', 'Visa1288@', 'cnNKG2fr'],
        # '南京E': ['efqjgxnoqr@rambler.ru', 'Visa1288@', 'cnNKG2fr'],
        # '南京F': ['dvnimfpfyi@rambler.ru', 'Visa1288@', 'cnNKG2fr'],
        '南京G': ['petrovaa86ho@rambler.ru', 'Visa1288@', 'cnNKG2fr'],
        '南京H': ['qzumtarodr@rambler.ru', 'Visa1288@', 'cnNKG2fr'],
        '南京I': ['rqqlnbxsxv@rambler.ru', 'Visa1288@', 'cnNKG2fr'],
        '南京J': ['tuqrguhawp@rambler.ru', 'Visa1288@', 'cnNKG2fr'],
        '南京K': ['utmawajydc@rambler.ru', 'Visa1288@', 'cnNKG2fr'],
        '南京L': ['uvhpuiklgv@rambler.ru', 'Visa1288@', 'cnNKG2fr'],

    }
    # --- 1. 配置信息 ---
    get_account = {
        '广州法国0': ['643192517@qq.com', 'Yeneyaabc0624@', 'cnNKG2fr', 54, '改约'],

    }

    need_search_mon = ['May']
    # 如果需要vip就要加再这里
    vip_arr = ['广州法国0']
    dictNeedDateKey = {
        '广州法国0': ['2026-05-26', '2026-05-25', '2026-05-24', '2026-05-23', '2026-05-22', '2026-05-21', '2026-05-20',
                      '2026-05-19', '2026-05-18', '2026-05-17', '2026-05-16', '2026-05-15', '2026-05-14', '2026-05-13',
                      '2026-05-12', '2026-05-11', '2026-05-10', '2026-05-09', '2026-05-08'],

    }
elif center == 'SH' :
    # --- 1. 配置信息 ---
    dictAccount = {
        '上海A': ['rusb2008@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        '上海B': ['chen13418886228@163.com', 'Visa1288@', 'cnSHA2fr'],
        '上海E': ['efrbfnggix@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        '上海F': ['frlnmzcmpb@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        '上海I': ['moxajefhgy@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        '上海J': ['hjsyicnfjv@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        '上海G': ['gurlrbobme@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        '上海H': ['gzigzpeziu@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        '上海C': ['chen13418886172@163.com', 'Visa1288@', 'cnSHA2fr'],
        '上海D': ['chen13418886144@163.com', 'Visa1288@', 'cnSHA2fr'],

        # '上海K': ['chen13418886223@163.com', 'Visa1288@', 'cnSHA2fr'],
        # '上海L': ['eqofpuveui@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        # '上海M': ['hcfkvxznmw@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
    }

    get_account = {
        '上海法国1': ['PAN-XI@OUTLOOK.COM', 'Aa12345@', 'cnSHA2fr', 56, '非改约'],
        # '上海法国0': ['Frederic8@163.com', 'Jan8@tlscontact', 'cnSHA2fr', 45, '非改约'],
    }

    need_search_mon = ['May', 'June']
    vip_arr = ['上海法国1', '上海法国0']
    dictNeedDateKey = {
        # '上海法国0': ['2026-05-16', '2026-05-15', '2026-05-14', '2026-05-13', '2026-05-12', '2026-05-11', '2026-05-10',
        #               '2026-05-09', '2026-05-08', '2026-05-07', '2026-05-06', '2026-05-05'],
        '上海法国1': ['2026-06-03', '2026-06-02', '2026-06-01', '2026-05-31', '2026-05-30', '2026-05-29', '2026-05-28',
                      '2026-05-27', '2026-05-26', '2026-05-25', '2026-05-24', '2026-05-23', '2026-05-22', '2026-05-21',
                      '2026-05-20'],
    }





dictHaveDateKey = {}

month_ch_en = {'January': '01', 'February': '02', 'March': '03', 'April': '04', 'May': '05', 'June': '06',
               'July': '07', 'August': '08', 'September': '09', 'October': '10', 'November': '11', 'December': '12'}

robbit = Robbit()
tex_flag = True
from pynocaptcha import ReCaptchaUniversalCracker
import requests


class StartFrFinal:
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
        for _ in range(50):
            if await page.locator("#email-input-field").is_visible() or \
                    await page.locator('[data-testid="email"]').is_visible() or \
                    await page.locator("text=Application manager").is_visible() or \
                    await page.locator("span:has-text('LOG IN')").is_visible() or \
                    await page.locator('#select-country').is_visible() or \
                    await page.get_by_label("User icon").is_visible():
                return True
            await asyncio.sleep(random.uniform(4, 6))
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

    async def execute_login_flow(self, page, user, pwd, center, book_status):
        url = f"https://visas-fr.tlscontact.com/en-us/country/cn/vac/{center}"
        print(f"🌐 访问中心: {url}")

        try:
            await page.goto(url, wait_until="domcontentloaded", timeout=60000)
        except Exception as e:
            print(f"❌ 访问登录页失败，可能是代理不通畅: {e}")
            return False

        await asyncio.sleep(3)
        block_msg = page.locator("text='Sorry, you have been blocked'").first
        if await block_msg.is_visible():
            print("🚫 遭到 CF 终极拦截 (Block)，正在强制刷新页面自救...")
            await page.reload()
            await asyncio.sleep(3)

        await self.pass_cf_logic(page)

        await asyncio.sleep(2)
        block_msg = page.locator("text='Sorry, you have been blocked'").first
        if await block_msg.is_visible():
            print("🚫 遭到 CF 终极拦截 (Block)，正在强制刷新页面自救...")
            await page.reload()
            await asyncio.sleep(3)
        # 正常登录逻辑
        if await page.locator("#waitTime").is_visible():
            while await page.locator("#waitTime").is_visible():
                await asyncio.sleep(10)

        user_icon = page.get_by_label("User icon")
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

        if await page.locator("#waitTime").is_visible():
            while await page.locator("#waitTime").is_visible():
                await asyncio.sleep(10)

        await self.global_clean(page)
        if await page.locator("span:has-text('LOG IN')").is_visible(timeout=20000):
            await page.locator("span:has-text('LOG IN')").click(force=True)
            await asyncio.sleep(3)
            await self.pass_cf_logic(page)

        if await page.locator('#select-country').is_visible(timeout=1000):
            await page.goto(f'https://visas-fr.tlscontact.com/en-us/country/cn/vac/{center}')
            await asyncio.sleep(3)
            block_msg = page.locator("text='Sorry, you have been blocked'").first
            if await block_msg.is_visible():
                await page.reload()
                await asyncio.sleep(5)

        await asyncio.sleep(3)
        if await page.locator('#email-input-field').is_visible(timeout=20000):
            await page.fill('#email-input-field', user)
            await page.fill('#password-input-field', pwd)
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
            await page.fill('[data-testid="password"]', pwd)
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
                page.wait_for_selector("#book-appointment-btn", timeout=15000)
                await page.locator("#book-appointment-btn").evaluate("node => node.click()")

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
                    print(e)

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
                print(e)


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

        for i in range(3):
            await asyncio.sleep(20)
            in_flag = False
            try:
                # 状态与时长检查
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
                                                try:
                                                    await self.second_final(page, s, get_key)
                                                    return

                                                except BaseException as e:
                                                    print(e)
                                                await self.login_out(page)
                                                await asyncio.sleep(1)
                                                await page.goto("https://www.baidu.com")
                                                return

                                        else:
                                            try:
                                                await self.second_final(page, s, get_key)
                                                return
                                            except BaseException as e:
                                                print(e)
                                            await self.login_out(page)
                                            await asyncio.sleep(1)
                                            await page.goto("https://www.baidu.com")
                                            return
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
                                                    await self.execute_login_flow(page, logger, password,
                                                                                      center_code,
                                                                                      '预约')
                                                    await self.enter_calendar_final(page, book_status)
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
                                                    #         print(e)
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
                                                    print(e)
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
                                                await self.execute_login_flow(page, logger, password,
                                                                              center_code,
                                                                              '预约')
                                                await self.enter_calendar_final(page, book_status)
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
                                                #         print(e)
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
                                                print(e)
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
                        await asyncio.sleep(random.randint(10, 20))
                    else:
                        await asyncio.sleep(random.randint(5, 10))

                    if len(need_search_mon) == 1 and in_flag:
                        await page.reload()
                    else:
                        await btn.click()
                    await asyncio.sleep(random.randint(8, 10))
                else:
                    if tex_flag:
                        await asyncio.sleep(random.randint(10, 20))
                    else:
                        await asyncio.sleep(random.randint(5, 10))

                    if len(need_search_mon) == 1 and in_flag:
                        await page.reload()
                    else:
                        forward = not forward
                    await asyncio.sleep(random.randint(8, 18))

            except BaseException as e:
                print(f"❌ 扫描翻页/刷新异常: {e}")
                if tex_flag:
                    await asyncio.sleep(random.randint(10, 20))
                else:
                    await asyncio.sleep(random.randint(5, 10))
                # 异常恢复：刷新页面
                await page.reload()
                await asyncio.sleep(random.randint(8, 18))

    # ==========================================
    # 🌟 核心修改重构的 Main 函数
    # ==========================================
    async def main(self):
        START_HOUR = 7
        END_HOUR = 23
        consecutive_failures = 0

        # 将账号字典转换为列表方便轮询
        accounts_list = list(dictAccount.items())
        current_acc_index = 0

        while True:
            now = datetime.now()
            if not (START_HOUR <= now.hour < END_HOUR):
                print(f'[{now.strftime("%H:%M:%S")}] 休息时间，休眠 5 分钟...')
                await asyncio.sleep(300)
                continue

            if len(get_account) == 0:
                print("🏁 全部任务已完成。")
                return

            # 获取当前需要处理的账号
            acc_id, info = accounts_list[current_acc_index]

            # ==========================================
            # 获取新代理配置
            # 根据原注释推断格式：porxClass 返回数据后组装 Playwright 格式
            # ==========================================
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
                        print(e)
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
                    current_acc_index = (current_acc_index + 1) % len(accounts_list)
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

                    print(f"\n>>>> 正在处理账号: {acc_id} <<<<")

                    if await self.execute_login_flow(page, info[0], info[1], info[2], '改约'):
                        print("✅ 登录成功，进入日历页...")

                        if await self.enter_calendar_final(page, '改约'):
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
            current_acc_index = (current_acc_index + 1) % len(accounts_list)
            print("⏳ 准备清理环境，切换至下一个账号及全新代理...\n")


if __name__ == '__main__':
    asyncio.run(StartFrFinal().main())