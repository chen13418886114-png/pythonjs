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
# --- 1. 配置信息 ---
center_ttt = 'SZ'
if center_ttt == 'SZ':
    dictAccount = {
        # '深圳4人A': ['chen13418886142@163.com', 'Visa1288@', 'cnSZX2fr'],
        # '深圳4人B': ['ylzcybqwwd@rambler.ru', 'Visa1288@', 'cnSZX2fr'],
        # '深圳A': ['chen13418886169@163.com', 'Visa1288@', 'cnSZX2fr'],
        # '深圳B': ['bpyxsxoyty@rambler.ru', 'Visa1288@', 'cnSZX2fr'],
        # '深圳C': ['djvini2010@rambler.ru', 'Visa1288@', 'cnSZX2fr'],
        # '深圳D': ['grishinauk2so@rambler.ru', 'Visa1288@', 'cnSZX2fr'],
        # '深圳E': ['chen13418886145@163.com', 'Visa1288@', 'cnSZX2fr'],
        # '深圳F': ['chen13418886139@163.com', 'Visa1288@', 'cnSZX2fr'],
        # '深圳G': ['chen13418886176@163.com', 'Visa1288@', 'cnSZX2fr'],
        # '深圳H': ['chen13418886173@163.com', 'Visa1288@', 'cnSZX2fr'],

        '深圳G': ['chen13418886222@163.com', 'Visa1288@', 'cnSZX2fr'],
        '深圳H': ['chen13418886224@163.com', 'Visa1288@', 'cnSZX2fr'],

    }
    # --- 1. 配置信息 ---
    get_account = {
        '深圳法国1': ['lin134188861125@163.com', 'Visa1288@', 'cnSZX2fr', 55, '非改约'],

    }

    need_search_mon = ['May']
    # 如果需要vip就要加再这里
    vip_arr = ['深圳法国1']
    dictNeedDateKey = {
        '深圳法国1': ['2026-06-16','2026-06-15','2026-06-14','2026-06-13','2026-06-12', '2026-06-11', '2026-06-10', '2026-06-09', '2026-06-08', '2026-06-07', '2026-06-06'],
    }

if center_ttt == 'SH':
    # --- 1. 配置信息 ---
    dictAccount = {
        # '上海A': ['rusb2008@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        # '上海B': ['chen13418886228@163.com', 'Visa1288@', 'cnSHA2fr'],
        # '上海E': ['efrbfnggix@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        # '上海F': ['frlnmzcmpb@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        # '上海I': ['moxajefhgy@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        # '上海J': ['hjsyicnfjv@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        # '上海G': ['gurlrbobme@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        # '上海H': ['gzigzpeziu@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        # '上海C': ['chen13418886172@163.com', 'Visa1288@', 'cnSHA2fr'],
        # '上海D': ['chen13418886144@163.com', 'Visa1288@', 'cnSHA2fr'],

        '上海K': ['chen13418886223@163.com', 'Visa1288@', 'cnSHA2fr'],
        '上海L': ['eqofpuveui@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
        '上海M': ['hcfkvxznmw@rambler.ru', 'Visa1288@', 'cnSHA2fr'],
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
tex_flag =True
# from pynocaptcha import ReCaptchaUniversalCracker
# import requests
class StartFrFinal:
    # async def get_recaptcha2_token(self, max_retries=20, sleep_time=3):
    #
    #     sitekey = "6LcDpXcfAAAAAM7wOEsF_38DNsL20tTvPTKxpyn0"
    #     page_url = "https://i2-auth.visas-fr.tlscontact.com/auth/realms/atlas/protocol/openid-connect/auth"
    #     """
    #     获取 reCAPTCHA v2 的 Token (包含提交任务与轮询结果的完整闭环)
    #
    #     :param sitekey: 网页上的 data-sitekey (例如: 6LcDpXcfAAAAAM7wOEsF_38DNsL20tTvPTKxpyn0)
    #     :param page_url: 触发验证码的当前网页完整 URL
    #     :param max_retries: 最大轮询次数 (默认20次)
    #     :param sleep_time: 每次轮询的间隔时间 (默认3秒)
    #     :return: 成功返回 token 字符串，失败返回 None
    #     """
    #     print(f"🚀 [NopeCHA] 准备解决 reCAPTCHA v2 | URL: {page_url}")
    #     api_key = 'sub_1TTWduCRwBwvt6ptwVVHMx5F'
    #     base_url = 'https://api.nopecha.com/v1/token/recaptcha2'
    #
    #     # ==========================================
    #     # 第一步：向 NopeCHA 提交打码任务，获取 JOB ID
    #     # ==========================================
    #     payload = {
    #         "sitekey": sitekey,
    #         "url": page_url
    #     }
    #     headers = {
    #         "Authorization": f"Basic {api_key}",
    #         "Content-Type": "application/json"
    #     }
    #     try:
    #         post_resp = requests.post(base_url, headers=headers, json=payload, timeout=10)
    #         post_data = post_resp.json()
    #
    #         job_id = post_data.get("data")
    #         if not job_id:
    #             print(f"❌ [NopeCHA] 任务提交失败，API 返回: {post_data}")
    #             return None
    #
    #         print(f"⏳ [NopeCHA] 任务提交成功，获取到 JOB_ID: {job_id}，开始等待破解...")
    #
    #     except Exception as e:
    #         print(f"❌ [NopeCHA] 提交任务时发生网络异常: {e}")
    #         return None
    #
    #     # ==========================================
    #     # 第二步：使用 JOB ID 轮询获取最终的 Token
    #     # ==========================================
    #     get_params = {"id": job_id}
    #
    #     for i in range(max_retries):
    #         time.sleep(sleep_time)
    #         try:
    #             get_resp = requests.get(base_url, headers=headers, params=get_params, timeout=10)
    #             result_data = get_resp.json()
    #
    #             # NopeCHA 返回的结构中，如果 data 字段有值，说明破解完成
    #             token = result_data.get("data")
    #             error_code = result_data.get("error")
    #
    #             if token:
    #                 print(f"✅ [NopeCHA] 验证码破解成功！耗时约 {(i + 1) * sleep_time} 秒")
    #                 return token
    #             elif error_code:
    #                 # error 存在时，通常 14 或类似状态码表示 Incomplete (还在解)
    #                 print(f"🔄 [NopeCHA] 第 {i + 1}/{max_retries} 次查询：仍在处理中...")
    #             else:
    #                 print(f"⚠️ [NopeCHA] 未知响应状态: {result_data}")
    #
    #         except Exception as e:
    #             print(f"⚠️ [NopeCHA] 查询结果时发生网络异常，跳过本次查询: {e}")
    #
    #     print("❌ [NopeCHA] 轮询超时，未能获取到 Token。")
    #     return None
    # async def getToken(self, proxy):
    #
    #     USER_TOKEN = "d87b179b-6477-4b2a-a1f6-aeddc7cbf7ad"
    #     cracker = ReCaptchaUniversalCracker(
    #         user_token=USER_TOKEN,
    #         sitekey="6LcDpXcfAAAAAM7wOEsF_38DNsL20tTvPTKxpyn0",
    #         referer="https://i2-auth.visas-fr.tlscontact.com/auth/realms/atlas/protocol/openid-connect/auth",
    #         size="invisible",
    #         proxy=proxy,
    #         action="login_form",
    #         title="Login",
    #         debug=True,
    #     )
    #     ret = cracker.crack()
    #     return ret["token"]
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
        """物理点击过盾逻辑"""
        for _ in range(50):
            # 注意：这里的 is_visible 绝对不能加超时，否则会因为 or 逻辑串联导致每次循环卡死 80 秒！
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
                            # 1. 增加坐标的随机偏移量（不要每次都点绝对的死坐标）
                            target_x = box['x'] + random.uniform(25, 40)
                            target_y = box['y'] + box['height'] / 2 + random.uniform(-10, 10)

                            # 2. 鼠标分多段滑动，模拟人类犹豫和找位置的过程
                            # 先快速滑到附近
                            await page.mouse.move(target_x - random.randint(10, 20), target_y + random.randint(5, 15),
                                                  steps=random.randint(5, 8))
                            await asyncio.sleep(random.uniform(0.1, 0.3))
                            # 再慢速精准滑到目标点
                            await page.mouse.move(target_x, target_y, steps=random.randint(10, 20))

                            # 3. 停顿，人类看准目标后的反应时间
                            await asyncio.sleep(random.uniform(0.3, 0.7))

                            # 4. 模拟按下和抬起鼠标的真实间隔 (人类点鼠标通常有 50-150ms 间隔)
                            await page.mouse.down()
                            await asyncio.sleep(random.uniform(0.05, 0.15))
                            await page.mouse.up()

                            # 5. 点击完立刻把鼠标移开，防止遮挡或被检测悬停时间过长
                            await page.mouse.move(target_x + random.randint(100, 200),
                                                  target_y + random.randint(50, 100), steps=10)

                            print("🛡️ 已使用高级拟人轨迹点击 CF 盾...")
                            # 点完后多等一会儿，给它验证人机的时间
                            await asyncio.sleep(random.uniform(4, 6))
                    except:
                        continue
            await asyncio.sleep(1)
        return False

    async def execute_login_flow(self, page, user, pwd, center, book_status):
        """带Session判断的登录闭环"""
        url = f"https://visas-fr.tlscontact.com/en-us/country/cn/vac/{center}"
        print(f"🌐 访问中心: {url}")
        await page.goto(url, wait_until="domcontentloaded", timeout=60000)
        await asyncio.sleep(3)
        block_msg = page.locator("text='Sorry, you have been blocked'").first
        if await block_msg.is_visible():
            print("🚫 遭到 CF 终极拦截 (Block)，正在强制刷新页面自救...")
            await page.reload()
            await asyncio.sleep(3)
            # await page.screenshot(path="debug_cf_shield.png", full_page=True)

        await self.pass_cf_logic(page)

        # 检查是否已登录 (精准定位头像)

        user_icon = page.get_by_label("User icon")
        if await user_icon.is_visible():
            print("👤 检测到登录状态，检查账号一致性...")
            await user_icon.click()
            await asyncio.sleep(2)
            if  await page.locator("#logout").is_visible():
                if book_status in  ['预约', '第二次登录']:
                    await page.locator("#logout").click()
                    await asyncio.sleep(3)
                    await self.pass_cf_logic(page)
                    if book_status == '第二次登录':
                        return False
                    await self.execute_login_flow(page, user, pwd, center, '第二次登录')
                else:
                    print("👤 检测到登录状态，成功")
                    return True


        # 正常登录逻辑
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
                print("🚫 遭到 CF 终极拦截 (Block)，正在强制刷新页面自救...")
                await page.reload()
                await asyncio.sleep(5)

        await asyncio.sleep(3)
        # 兼容两种不同 UI 的登录框
        if await page.locator('#email-input-field').is_visible(timeout=20000):
            await page.fill('#email-input-field', user)
            await page.fill('#password-input-field', pwd)
            await asyncio.sleep(1)

            for i in range(5):
                if await page.locator('#btn-login').is_visible(timeout=20000):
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

                            # await asyncio.sleep(2)  # 还没打上勾，继续等2秒
                    else:
                        print("⏩ 6秒内没有出现任何验证码，大概率是免验，直接进行下一步。")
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
                                # final_token = await self.get_recaptcha2_token()
                                final_token = None
                                # listIp, pox = porxClass.getProxRequest(None)
                                # proxy = f"{listIp[1]}:{listIp[2]}@{listIp[0]}"
                                # final_token = await self.getToken(proxy)
                                await page.evaluate(
                                    f"document.getElementById('g-recaptcha-response').innerHTML = '{final_token}';")
                                break

                            # await asyncio.sleep(2)  # 还没打上勾，继续等2秒
                    else:
                        print("⏩ 6秒内没有出现任何验证码，大概率是免验，直接进行下一步。")

                    if await page.locator('[data-testid="btn-login"]').is_visible():
                        await page.locator('[data-testid="btn-login"]').evaluate("node => node.click()")

                else:
                     break

        # 登录点击后增加硬等待，防止由于重定向导致的下步判断失效
        await asyncio.sleep(5)
        user_icon = page.get_by_label("User icon")
        await user_icon.wait_for(state="visible", timeout=15000)
        return True


    async def login_out(self, page):
        """从管理页进入日历 (含 Yes 弹窗闭环)"""
        user_icon = page.get_by_label("User icon")
        if await user_icon.is_visible():
            await user_icon.click()
            await asyncio.sleep(1)
            await page.locator("#logout").click()
            await asyncio.sleep(1)
            await self.pass_cf_logic(page)
    async def enter_calendar_final(self, page, book_status):
        """从管理页进入日历 (含 Yes 弹窗闭环)"""
        try:
            # print("🖱️ 正在点击 Select...")
            await self.global_clean(page)
            try:
                if await page.locator("#my-application").is_visible():
                    await page.locator("#my-application").click()
                    await asyncio.sleep(10)
                    await page.evaluate("""() => {
                                                   const b = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('Select'));
                                                   if (b) b.click();
                                               }""")


            except BaseException as e:
                print(e)
            if await page.locator('.bg-surface-container-high.text-sm').is_visible(timeout=10000):
                await page.locator("button:has-text('Select')").nth(1).evaluate("node => node.click()")

            if book_status == '改约':
                # 等待“修改预约”按钮出现
                await page.wait_for_selector("#btn-change-appointment", timeout=15000)
                await page.locator("#btn-change-appointment").evaluate("node => node.click()")

                # 处理 Yes 弹窗
                print("⏳ 等待确认弹窗...")
                yes_btn = page.locator("button:has-text('Yes')")
                await yes_btn.wait_for(state="visible", timeout=10000)
                await asyncio.sleep(2)  # 留出弹窗动画时间
                await yes_btn.evaluate("node => node.click()")
            else:
                page.wait_for_selector("#book-appointment-btn", timeout=15000)
                await page.locator("#book-appointment-btn").evaluate("node => node.click()")



            # 关键：等待日历页面的特征元素出现，确保完全进入后再返回
            print("📅 正在加载日历数据...")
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
        """闭环诊断：日历元素监测"""
        # 给予日历元素一定的“容错等待时间”，不要一闪而过就判断失败
        try:
            await page.wait_for_selector("[data-testid='btn-current-month-available']", timeout=10000, state="visible")
            return "SCAN"
        except:
            print("⚠️ 未发现日历元素，诊断中...")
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

        while True:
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

                                                    # 第一步，先退出登录
                                                    await self.login_out(page)
                                                    await self.execute_login_flow(page, logger, password, center_code, '预约')
                                                    await self.enter_calendar_final(page, book_status)
                                                    await self.scan_loop_final(page, getKey, book_status)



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

                                                # 第一步，先退出登录
                                                await self.login_out(page)
                                                await self.execute_login_flow(page, logger, password, center_code, '预约')
                                                await self.enter_calendar_final(page, book_status)
                                                await self.scan_loop_final(page, getKey, book_status)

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
                # --- 翻页逻辑：根据标志位执行单次点击 ---
                if forward:
                    btn = page.locator("[data-testid='btn-next-month-available']")
                    action = "前进 -> 下一月"
                else:
                    btn = page.locator("[data-testid='btn-prev-month-available']")
                    action = "回退 <- 上一个月"

                if await btn.is_visible():
                    print(f"🔄 钟摆动作: {action}")
                    if tex_flag:
                        await asyncio.sleep(random.randint(250, 300))
                    else:
                        await asyncio.sleep(random.randint(10, 30))
                    if len(need_search_mon) == 1 and in_flag:
                        await page.reload()
                    else:
                        await btn.click()

                    await asyncio.sleep(random.randint(8, 18))  # 模拟真人等待加载
                else:
                    # 如果按钮不可见（比如到头了），强制掉头
                    if tex_flag:
                        await asyncio.sleep(random.randint(250, 300))
                    else:
                        await asyncio.sleep(random.randint(10, 30))

                    if len(need_search_mon) == 1 and in_flag:
                        await page.reload()
                    else:
                        forward = not forward
                    await asyncio.sleep(random.randint(8, 18))  # 模拟真人等待加载

            except BaseException as e:
                print(f"❌ 扫描异常: {e}")
                if tex_flag:
                    await asyncio.sleep(random.randint(250, 300))
                else:
                    await asyncio.sleep(random.randint(10, 30))



                await page.reload()
                await asyncio.sleep(random.randint(8, 18))


    async def main(self):
        START_HOUR = 7  # 早上 7 点开始
        END_HOUR = 23  # 8 点前结束
        consecutive_failures = 0
        while True:
            now = datetime.now()
            if now.hour >= START_HOUR and now.hour < END_HOUR:
                print(f'[{now.strftime("%H:%M:%S")}] 目前是营业时间，正在执行任务...')
            else:
                print(f'[{now.strftime("%H:%M:%S")}] 休息时间，休眠 5 分钟...')
                await asyncio.sleep(300)
                continue  # 休息时间直接 continue，不开浏览器
            async with async_playwright() as p:
                # ext_path = os.path.abspath(r'0.5.3_0')
                # ext_path = os.path.abspath(r'CapSolver')
                # from playwright_stealth import Stealth
                # async with Stealth().use_async(async_playwright()) as p:

                user_dir = os.path.join(os.getcwd(), "tls_active_profile")

                context = await p.chromium.launch_persistent_context(
                    user_dir, headless=False,
                    args=[
                        "--disable-blink-features=AutomationControlled",
                        "--window-position=0,0"  # 💡 核心魔法：把浏览器窗口扔到屏幕外面去
                        # "--window-position=-3000,-3000"  # 💡 核心魔法：把浏览器窗口扔到屏幕外面去
                    ],
                    # args=[f"--disable-extensions-except={ext_path}", f"--load-extension={ext_path}",
                    #       "--disable-blink-features=AutomationControlled"],
                    viewport={
                        'width': random.randint(1910, 1920),  # 不要超过 1920
                        'height': random.randint(1070, 1080)  # 不要超过 1080
                    }
                )

                # page = context.pages[0] if context.pages else await context.new_page()
                await context.add_init_script(
                    "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
                page = await context.new_page()
                for acc_id, info in dictAccount.items():
                    if len(get_account) == 0:
                        return
                    print(f"\n>>>> 正在处理账号: {acc_id} <<<<")
                    try:
                        # 闭环：只有成功进入日历后才开始 scan_loop
                        if await self.execute_login_flow(page, info[0], info[1], info[2], '改约'):
                            print("✅ 登录成功，进入日历页...")

                            if await self.enter_calendar_final(page, '改约'):
                                res = await self.scan_loop(page, info[2])
                                print(f"🔄 账号状态切换原因: {res}")
                                if len(get_account) == 0:
                                    return
                                    # return
                            else:
                                print("❌ 进入日历页失败，切换账号...")
                        else:
                            consecutive_failures = consecutive_failures + 1
                            if consecutive_failures >= 3:
                                print("⚠️ 连续失败，可能被封 IP，去百度休息 20 分钟...")
                                await page.goto("https://www.baidu.com")
                                await asyncio.sleep(1200)
                                consecutive_failures = 0

                            print("❌ 登录失败，切换账号...")
                    except Exception as e:
                        # await page.screenshot(path="debug_cf_shield.png", full_page=True)
                        print(f"🔥 严重异常: {e}")
                        await asyncio.sleep(10)
                    # finally:
                    #     # 【关键】无论成功还是报错，必须关闭当前上下文
                    #     if context:
                    #         await context.close()
                    #         print("🧹 已关闭当前 Context，释放内存资源")
                    #
                    #     # 按照你原逻辑的等待时间
                    #     await asyncio.sleep(60)


if __name__ == '__main__':
    asyncio.run(StartFrFinal().main())