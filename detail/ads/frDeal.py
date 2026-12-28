import asyncio

import requests
import json
import zmail
import base64
import os

from loguru import logger
from playwright.async_api import TimeoutError as PlaywrightTimeoutError
from playwright.async_api import async_playwright
# 导入 timezone (同时也导入了你在同一行使用的 datetime 和 timedelta)
from datetime import datetime, timedelta, timezone

from dateutil.relativedelta import relativedelta
import random
from ClashProxyManager import ClashProxyManager

manager = ClashProxyManager()

# 导入 MailBox
from imap_tools import MailBox

# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))
# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")
logger.add(log_file_path)
import time
from thirdParty import thirdParty
from porxClass import porxClass
import re

retry_arr = []
porxClass = porxClass()
thirdParty = thirdParty()
month_ch_en = {'January': '01', 'February': '02', 'March': '03', 'April': '04', 'May': '05', 'June': '06',
               'July': '07', 'August': '08', 'September': '09', 'October': '10', 'November': '11', 'December': '12'}

current_dir = os.path.dirname(os.path.abspath(__file__))

# 2. 只需要判断一次文件夹路径 (project_dir 必须只到文件夹级别)
project_dir = os.path.join(current_dir, 'down')

# 💡 强壮性优化：如果这个文件夹还不存在，让代码自动建一个，防止报错
os.makedirs(project_dir, exist_ok=True)

save_folder = project_dir
download_dir = project_dir
profile_num = 0
prox_flag = True

class DealWithForm:
    async def check_is_invalid_login(self, email_addr, pwd):
        """
        网页模拟登录测试邮箱是否报“Invalid login or password”错误。
        如果是该密码错误问题，返回 True；登录成功或其他网络错误返回 False。
        """
        error_keywords = ["Invalid login or password"]

        # 1. 163/126 邮箱直接返回False（原逻辑跳过）
        if email_addr.endswith('@163.com') or email_addr.endswith('@126.com'):
            return False

        # 2. rambler.ru 网页登录校验
        try:
            async with async_playwright() as p:
                browser = await p.chromium.launch(
                    headless=True,
                    args=["--disable-blink-features=AutomationControlled"]
                )
                context = await browser.new_context(
                    viewport={"width": 1280, "height": 720},
                    user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
                )
                page = await context.new_page()
                # rambler 登录页
                await page.goto("https://mail.rambler.ru/login")

                # 输入账号密码，rambler登录表单
                await page.locator('input[name="login"]').fill(email_addr)
                await page.locator('input[name="password"]').fill(pwd)
                # 点击登录按钮
                await page.locator('button[type="submit"]').click()

                # 等待页面出现错误提示，最多等待3秒
                try:
                    # 等待错误文本出现
                    await page.wait_for_timeout(2000)
                    page_text = await page.content()
                except Exception:
                    page_text = await page.content()

                await browser.close()

                # 判断页面源码是否包含密码错误关键字
                if any(k in page_text for k in error_keywords):
                    print(f"🚩 拦截到目标错误 (账号或密码失效): {error_keywords[0]}")
                    return True
                else:
                    # 没找到错误，登录成功 / 验证码 / 其他弹窗
                    print("✅ 未检测到密码错误提示（登录成功或触发验证码）")
                    return False

        except Exception as e:
            error_msg = str(e)
            print(f"⚠️ 发生了其他错误 (网络超时/页面加载失败): {error_msg}")
            return False
    async def login_out(self, page):
        """从管理页进入日历 (含 Yes 弹窗闭环)"""
        user_icon = page.get_by_label("User icon")
        if await user_icon.is_visible():
            await user_icon.click()
            await asyncio.sleep(1)
            await page.locator("#logout").click()
            await asyncio.sleep(1)

    async def checkState(self, page):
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
        crash_locator_er = page.locator(
            "p.font-bold.text-on-surface-variant:has-text('Something went wrong')")

        # 只等 1.5 秒，因为如果它出现了，通常是瞬间渲染出来的
        if await crash_locator_er.is_visible(timeout=5000):
            print("🚨 糟糕！检测到网站系统级崩溃或 Session 失效页面！")

            # 应对策略 1：尝试刷新页面挽救
            print("🔄 尝试刷新页面...")
            await page.reload(wait_until="domcontentloaded")
            await asyncio.sleep(5)
        crash_locator = page.locator(
            "p.font-bold.text-on-surface-variant:has-text('It looks like something went wrong')")

        # 只等 1.5 秒，因为如果它出现了，通常是瞬间渲染出来的
        if await crash_locator.is_visible(timeout=5000):
            print("🚨 糟糕！检测到网站系统级崩溃或 Session 失效页面！")

            # 应对策略 1：尝试刷新页面挽救
            print("🔄 尝试刷新页面...")
            await page.reload(wait_until="domcontentloaded")
            await asyncio.sleep(5)
        error_locator = page.get_by_text("Application error: a client-side exception")

        # 只等 1.5 秒，因为如果它出现了，通常是瞬间渲染出来的
        if await error_locator.is_visible(timeout=5000):
            print("🚨 糟糕！检测到网站系统级崩溃或 Session 失效页面！")

            # 应对策略 1：尝试刷新页面挽救
            print("🔄 尝试刷新页面...")
            await page.reload(wait_until="domcontentloaded")
            await asyncio.sleep(5)

    def gender_date_tiem(self, start_datetime_str, end_datetime_str):

        # 1. 解析传入的时间字符串
        start_dt = datetime.strptime(start_datetime_str, "%Y-%m-%d %H:%M:%S")
        end_dt = datetime.strptime(end_datetime_str, "%Y-%m-%d %H:%M:%S")

        # ==========================================
        # 2. 生成【日期数组】(保持不变)
        # ==========================================
        date_array = []
        current_date = start_dt.date()
        end_date = end_dt.date()

        while current_date <= end_date:
            date_array.append(current_date.strftime("%Y-%m-%d"))
            current_date += timedelta(days=1)

        # ==========================================
        # 3. 生成【时间段数组】(匹配截图的30分钟单点格式)
        # ==========================================
        time_slot_array = []

        # 获取初始时间
        current_time_dt = start_dt

        # 如果分钟不是 30 的倍数，或者秒数不为 0，就需要向上取整到下一个整点或半点
        if current_time_dt.minute % 5 != 0 or current_time_dt.second != 0:
            # 抹去秒数和微秒
            current_time_dt = current_time_dt.replace(second=0, microsecond=0)
            # 计算距离下一个 30 分钟差几分钟
            remainder = current_time_dt.minute % 5
            current_time_dt += timedelta(minutes=(5 - remainder))

        # 为了方便单纯计算时间段，我们将时间映射到随意同一天（剥离日期）
        base_date = datetime(2000, 1, 1)
        slot_start = datetime.combine(base_date, current_time_dt.time())
        slot_end = datetime.combine(base_date, end_dt.time())

        # 循环生成 30 分钟间隔的时间点
        while slot_start <= slot_end:
            # 💡 核心修改：直接输出单时间点，例如 "13:30"
            time_str = slot_start.strftime("%H:%M")
            time_slot_array.append(time_str)

            # 每次递增 5 分钟
            slot_start += timedelta(minutes=5)

        return date_array, time_slot_array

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

    async def second_final(self, page, s, data_dict, lenNum, firstNor, firstVip, normalStr, vipStr, formatted_time):

        for i in range(3):
            insurance_btn = page.locator('#btn-confirm-order-summary-TLS_SERVICES:visible').first

            # 方案 A：等它几秒钟，如果出现了就 break (推荐)
            try:
                # 最多等 3 秒，如果 3 秒内出现了，不会报错，继续往下走执行 break
                await insurance_btn.wait_for(state="visible", timeout=5000)
                print(f"✅ 第 {i + 1} 次尝试：已进入保险页")
                break
            except:
                # 3 秒内没出现，说明真的还没到这一步，继续执行后面的重试代码
                pass

            if i > 0:
                await page.reload()
                await page.wait_for_load_state(
                    'networkidle')  # 建议加上这句，等页面加载完毕再找按钮
                await asyncio.sleep(3)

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

        await self.down_pdf(page, data_dict, 1)

        str_center = str(data_dict['center']).split('_')[0]
        visaType_1 = data_dict['type']
        # 扫描完当前页，输出本月最快
        centerName = str(lenNum) + '人' + str_center + visaType_1 + '法国'
        print(
            centerName + ':' + firstNor if firstNor else "最快普通: 无")
        print(
            centerName + ':' + firstVip if firstVip else "最快优选: 无")

        # 5. 推送
        if firstNor or firstVip:
            thirdParty.sendFrRobbitView(centerName,
                                        f"{firstNor}\n{firstVip}",
                                        normalStr, vipStr,
                                        formatted_time)
            thirdParty.sendFFRobbitView(centerName,
                                        f"{firstNor}\n{firstVip}",
                                        normalStr, vipStr,
                                        formatted_time)

    async def down_pdf(self, page, data_dict, flow_type):
        # 注意：文本太长时，必须保证引号里的空格和标点和网页源码里一模一样
        insurance_btn = page.locator(
            "button:text-is('No. I already have my insurance certificate')")
        # if flow_type in [1]:
        if await insurance_btn.is_visible(timeout=1000):
            # 确保它在屏幕可视范围内
            await insurance_btn.scroll_into_view_if_needed()
            await asyncio.sleep(0.5)

            try:
                # 首选：Playwright 的强制点击
                await insurance_btn.click(force=True)
                await self.checkState(page)
                print("✅ 已点击‘已有保险’按钮！")
            except Exception as e:
                # 兜底绝招：如果 Playwright 点击因为 <a> 标签包裹失效，直接用 JS 触发最底层的 click
                print(f"⚠️ 常规点击受阻，启用 JS 强制点击...")
                await insurance_btn.evaluate("node => node.click()")
        else:
            print("⚠️ 5秒内未找到‘已有保险’按钮，请检查页面流转状态。")


        if flow_type in [1, 2]:
            for i in range(5):
                await asyncio.sleep(10)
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
                    await self.checkState(page)
                else:
                    break

            # 1. 加上 .first 防止页面有多个支付选项导致报错

            await asyncio.sleep(10)
            h3_locator = page.get_by_role("heading", name="Fliggy")
            for i in range(5):
                # 找到所有这个 ID 的按钮，但只操作“看得见”的那一个
                payment_option = page.locator('.payment-option-header:visible').first

                # 2. 检查这个可见的按钮是否在 20 秒内出现
                if await payment_option.is_visible(timeout=20000):

                    if await h3_locator.is_visible():
                        print("✅ 发现可见的支付按钮，正在点击...")
                    else:
                        # 稳妥起见，防遮挡滚动一下
                        await payment_option.scroll_into_view_if_needed()
                        await asyncio.sleep(0.5)

                        # 3. 直接使用定义好的 pay_button 进行 JS 强点（不需要再写 .first 了）
                        await payment_option.click(delay=random.randint(100, 300))
                        await asyncio.sleep(5)
                        await self.checkState(page)
                else:
                    break

            await asyncio.sleep(10)

            for i in range(5):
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
                    await asyncio.sleep(0.5)
                    await self.checkState(page)

                else:
                    break



            for i in range(5):
                payment_option = page.locator('.payment-option-header:visible').first

                # 2. 检查这个可见的按钮是否在 20 秒内出现
                if await payment_option.is_visible(timeout=1000):
                    print("✅ 发现可见的支付按钮，正在点击...")

                    # 稳妥起见，防遮挡滚动一下
                    await payment_option.scroll_into_view_if_needed()
                    await asyncio.sleep(0.5)

                    # 3. 直接使用定义好的 pay_button 进行 JS 强点（不需要再写 .first 了）
                    await payment_option.click(delay=random.randint(100, 300))

                    await asyncio.sleep(5)

                    checkbox_selector = page.locator(".checkbox-custom")
                    await checkbox_selector.scroll_into_view_if_needed()
                    await checkbox_selector.click()
                    await asyncio.sleep(1)
                    print("2. 已滚动并勾选免责声明")
                    confirm_button_selector = '#confirm_submit'
                    confirm_button = page.locator(confirm_button_selector)
                    await confirm_button.scroll_into_view_if_needed()
                    await asyncio.sleep(5)
                    await confirm_button.click()
                    print("3. 已滚动并点击确认付款按钮")
                    await self.checkState(page)
                    break
                else:
                    # await asyncio.sleep(8)
                    break

            photo_path = "fliggy_qrcode.png"

            for i in range(15):

                try:
                    print(f"⏳ 正在第 {i + 1}/15 次尝试获取二维码...")

                    # 1. 等待二维码/支付链接元素出现

                    qr_code_selector = page.locator('a[href*="dm.feizhu.com/vfs/pay.html"]')
                    if await qr_code_selector.is_visible(timeout=1000):
                        await qr_code_selector.scroll_into_view_if_needed()
                        print("✅ 成功加载并滚动到二维码元素可视区域！")

                        # 3. 将二维码区域精准截图并保存为图片 (这步就是保存二维码图片的核心)
                        # 注意这里使用了上面定义的 photo_path 变量
                        await qr_code_selector.screenshot(path=photo_path)
                        print(f"✅ 二维码精准捕获，成功保存为: {photo_path}")

                        # 4. 执行你的后续上传业务
                        pickUrl = thirdParty.saveFile(photo_path)
                        print(f"🔄 更新数据库状态，URL: {pickUrl}")
                        thirdParty.saveFrStatusUrlFr(data_dict['id'], 4, pickUrl)
                        thirdParty.sendNoticeSuccess(data_dict['center'], data_dict['application1'])

                        # ⭐️ 关键：成功获取并处理完后，立刻跳出循环，不再继续无意义的重试
                        break
                    else:
                        await asyncio.sleep(5)

                except PlaywrightTimeoutError:
                    # 如果在 5 秒内没找到元素，就会捕获超时异常，等待 5 秒后进入下一次循环
                    print(f"⚠️ 第 {i + 1} 次暂未刷出二维码，等待 5 秒后重试...")
                    await asyncio.sleep(5)
                except Exception as e:
                    # 捕获其他未知错误
                    print(f"❌ 第 {i + 1} 次发生未知错误: {e}")
                    await asyncio.sleep(5)
            else:
                # 只有当 for 循环完整执行 15 次且没有被 break 打断时，才会执行到这里
                print("❌ 已达到最大重试次数 (15次)，最终未能获取到二维码。")

            await asyncio.sleep(30)
            for i in range(25):
                # 1. 核心定位：加上 :visible 和 .first，确保只抓取屏幕上真正弹出来的那一个！
                upload_btn = page.locator('[data-testid="btn-upload-documents"]:visible').first

                print("⏳ 正在等待 [See application] 弹窗渲染...")

                try:
                    # 2. 强制死等：一直扫描 DOM 树，直到有符合条件的元素变为 visible 状态 (最多等 25 秒)
                    if await upload_btn.is_visible(timeout=1000):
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
                        break
                    else:
                        await asyncio.sleep(5)




                except Exception as e:
                    # 如果等了 25 秒还没抛出异常外的结果，才真正说明不需要点
                    print("⏩ 25秒内未检测到可见的 [See application] 按钮，跳过此步。")
        insurance_btn = page.locator(
            "button:text-is('No. I already have my insurance certificate')")
        # if flow_type in [1]:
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

        await asyncio.sleep(10)
        # print_btn = page.locator('[data-testid="btn-print"]', has_text="Print appointment confirmation")
        print_btn = page.locator('[data-testid="btn-print"]')
        if await print_btn.is_visible(timeout=10000):
            str_center = str(data_dict['center']).split('_')[0]
            # 扫描完当前页，输出本月最快
            centerName = str_center + '法国'
            # 2. 解析原始字符串
            raw_time_text = await page.locator(
                '[data-testid="appointment-date-and-time"]').inner_text()
            # %B 代表月份全称, %d 代表日期, %Y 代表年份, %I 代表12小时制小时, %M 代表分钟, %p 代表 AM/PM
            dt = datetime.strptime(raw_time_text,
                                   "%B %d, %Y at %I:%M %p")

            # 3. 转换成你需要的格式: 2026-05-12 0330PM
            # 注意：如果你需要像你描述的那样把分钟“归零”变成 0300PM，可以加上 .replace(minute=0)
            # 如果只是想去掉冒号保留原始分钟（即 0330PM），直接使用下面的 strftime 即可
            formatted_time = dt.strftime("%Y-%m-%d %I%M%p")

            print(f"原始时间: {raw_time_text}")
            print(f"转换后时间: {formatted_time}")

            # 1. 偷天换日：用 JS 拦截并干掉系统原生的打印弹窗，防止脚本被卡死
            await page.evaluate(
                "window.print = function(){ console.log('已拦截原生打印呼出'); }")

            # 2. 依然去点击那个打印按钮 (因为有的网站点击按钮后会向服务器发送“已打印”的记录，我们要保证业务流完整)
            # print_btn = page.locator('[data-testid="btn-print"]', has_text="Print appointment confirmation")

            print_btn = page.locator('[data-testid="btn-print"]')
            await asyncio.sleep(3)
            if await print_btn.is_visible(timeout=5000):
                await print_btn.scroll_into_view_if_needed()
                # await print_btn.click(force=True)
                await print_btn.evaluate("node => node.click()")
                print("⏳ 已点击打印按钮，正在拦截原生弹窗并生成 PDF...")
                await asyncio.sleep(2)  # 给页面一点渲染时间（比如条形码的加载）

            # 3. 降维打击：使用 CDP (Chrome 底层控制协议) 直接获取当前页面的 PDF 数据
            client = await page.context.new_cdp_session(page)
            pdf_info = await client.send("Page.printToPDF", {
                "landscape": False,  # 纵向打印
                "printBackground": True,
                # 🌟 必须为 True，否则条形码、背景色和 Logo 可能会丢失
                "paperWidth": 8.27,  # A4 纸宽度 (英寸)
                "paperHeight": 11.69,  # A4 纸高度
                "marginTop": 0.4,  # 边距微调
                "marginBottom": 0.4
            })

            # 4. 准备保存目录 (复用你之前的下载目录)

            if not os.path.exists(download_dir):
                os.makedirs(download_dir)

            # 建议用护照号或者流水号命名文件，防止多个申请人文件互相覆盖
            # 这里假设你外层循环里有护照号变量 passport
            application1 = data_dict['application1']
            file_name = f"{centerName}_{application1}_{formatted_time}.pdf"
            save_path = os.path.join(download_dir, file_name)

            # 5. 将获取到的 Base64 格式的 PDF 数据解码，并以二进制写入本地文件
            with open(save_path, "wb") as f:
                f.write(base64.b64decode(pdf_info["data"]))

            print(f"✅ 完美绕过弹窗，PDF 确认单已静默保存至: {save_path}")
            final_path = os.path.join(save_folder, file_name)
            print("📤 正在上传改名后的文件...")
            pickUrl = thirdParty.saveFile(final_path)

            print(f"🔄 更新数据库状态，URL: {pickUrl}")
            recored_id = data_dict['id']
            thirdParty.saveFrStatusUrl(recored_id, 3, pickUrl, formatted_time)

            if recored_id in retry_arr:
                retry_arr.remove(recored_id)

    async def scan_loop_final(self, page, data_dict, lenNum):
        get_true_flag = True
        # 1. 月份数字映射
        month_map = {
            'January': 1, 'February': 2, 'March': 3, 'April': 4, 'May': 5, 'June': 6,
            'July': 7, 'August': 8, 'September': 9, 'October': 10, 'November': 11, 'December': 12
        }
        bookDatetimeStart = data_dict['bookDatetimeStart']
        bookDatetimeEnd = data_dict['bookDatetimeEnd']
        isAcceptVip = data_dict['isAcceptVip']
        re_id = data_dict['id']
        date_array, time_slot_array = self.gender_date_tiem(bookDatetimeStart, bookDatetimeEnd)
        if len(time_slot_array) == 0:
            if re_id in retry_arr:
                retry_arr.remove(re_id)

        # --- 数据抓取：仅当当前月在目标列表内时才扫描 ---
        firstNor, firstVip, normalStr, vipStr = None, None, '', ''
        formatted_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        for i in range(4):
            await asyncio.sleep(30)
            if i != 0:
                await page.locator("[data-testid='btn-next-month-available']").click()
                # await asyncio.sleep(15)
                await asyncio.sleep(5)

            # 状态与时长检查
            await self.checkState(page)
            status = await self.check_page_status(page)

            if status == "RELOGIN": return "RELOGIN"

            try:
                # --- 核心逻辑：获取当前月份并调整方向标志 ---
                month_el = page.locator("[data-testid='btn-current-month-available']")
                await month_el.wait_for(state="visible", timeout=20000)
                curr_mon_text = (await month_el.inner_text()).split(' ')[0]
                curr_mon_val = month_map.get(curr_mon_text, 0)
                year = (await month_el.inner_text()).split(' ')[1]

                # 2. 确认存活/可见后，再获取所有日期
                # 4. 双月查询：累加全天时间段

                days = await page.locator("div.group[class*='AppointmentDay_appointment-day']").all()
                for day_node in days:
                    timeStr, vipTimeStr = '', ''
                    if await day_node.locator(".font-bold").count() > 0:
                        dayText = await day_node.locator(".font-bold").inner_text()
                        dayText_str = f"{year}-{month_ch_en.get(curr_mon_text)}-{dayText.zfill(2)}"
                        slots = await day_node.locator("button[data-testid^='btn-available-slot-']").all()

                        slots.reverse()
                        if i in [0, 1, 2]:
                            try:
                                for s in slots:
                                    if "unavailable" in (
                                            await s.locator(".sr-only").inner_text()).lower(): continue

                                    raw_text = await s.inner_text()
                                    time_match = re.search(r'\d{2}:\d{2}', raw_text)
                                    st_time = time_match.group() if time_match else raw_text[-5:]

                                    # is_prime = await s.locator(
                                    #     "[data-testid='btn-available-slot-prime']").count() > 0
                                    # 判断是否包含特定关键词
                                    # 获取当前元素 s 的 data-testid 属性值
                                    data_testid = await s.get_attribute("data-testid")

                                    # 判断属性值中是否包含特征关键词
                                    is_prime = data_testid and "prime" in data_testid.lower()
                                    is_normal = data_testid and "default" in data_testid.lower()
                                    if is_prime:
                                        if not firstVip: firstVip = f'最快优选:{dayText_str} {st_time}、'
                                        vipTimeStr += st_time + ','
                                    elif is_normal:
                                        if not firstNor: firstNor = f'最快普通:{dayText_str} {st_time}、'
                                        timeStr += st_time + ','

                                if timeStr: normalStr += f"{dayText_str}: \n{timeStr}、\n"
                                if vipTimeStr: vipStr += f"{dayText_str}: \n{vipTimeStr}、\n"

                            except BaseException as e:
                                print(e)
                        if dayText_str in date_array:

                            for s in slots:
                                sr_text = await s.locator(".sr-only").inner_text()
                                if "unavailable" in sr_text.lower(): continue

                                time_match = re.search(r'\d{2}:\d{2}', await s.inner_text())
                                if not time_match: continue
                                st_time = time_match.group()

                                # 获取当前元素 s 的 data-testid 属性值
                                data_testid = await s.get_attribute("data-testid")

                                # 判断属性值中是否包含特征关键词
                                is_prime = data_testid and "prime" in data_testid.lower()
                                is_normal = data_testid and "default" in data_testid.lower()

                                if is_prime:
                                    if firstVip == '': firstVip = f"最快优选: {dayText_str} {st_time}、"

                                    if isAcceptVip == 1:
                                        try:

                                            # 假设 s 就是你获取到的那个长定位器
                                            if st_time in time_slot_array:
                                                get_true_flag = False
                                                await self.second_final(page, s, data_dict, lenNum, firstNor, firstVip,
                                                                        normalStr, vipStr, formatted_time)
                                                return

                                            else:
                                                continue

                                        except BaseException as e:
                                            print(e)
                                            # await self.login_out(page)
                                            await asyncio.sleep(1)
                                            # await page.goto("https://www.baidu.com")
                                            return



                                elif is_normal:
                                    try:
                                        if st_time in time_slot_array:

                                            get_true_flag = False
                                            await self.second_final(page, s, data_dict, lenNum, firstNor, firstVip,
                                                                    normalStr, vipStr, formatted_time)
                                            return

                                        else:
                                            continue

                                    except BaseException as e:
                                        print(e)
                                        # await self.login_out(page)
                                        await asyncio.sleep(1)
                                        # await page.goto("https://www.baidu.com")
                                        return



            except BaseException as e:
                print(e)
        if get_true_flag:
            if re_id in retry_arr:
                retry_arr.remove(re_id)

        str_center = str(data_dict['center']).split('_')[0]
        visaType = data_dict['type']
        # 扫描完当前页，输出本月最快
        centerName = str(lenNum) + '人' + str_center + visaType + '法国'
        print(centerName + ':' + firstNor if firstNor else "最快普通: 无")
        print(centerName + ':' + firstVip if firstVip else "最快优选: 无")

        # 5. 推送
        if firstNor or firstVip:
            thirdParty.sendFrRobbitView(centerName, f"{firstNor}\n{firstVip}", normalStr, vipStr,
                                        formatted_time)
            thirdParty.sendFFRobbitView(centerName, f"{firstNor}\n{firstVip}", normalStr, vipStr,
                                        formatted_time)

        await self.login_out(page)
        await asyncio.sleep(1)
        await page.goto("https://www.baidu.com")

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
            # 注意：这里的 is_visible 绝对不能加超时，否则会因为 or 逻辑串联导致每次循环卡死 80 秒！
            if await page.locator("#email-input-field").is_visible() or \
                    await page.locator('[data-testid="email"]').is_visible() or \
                    await page.locator("text=Application manager").is_visible() or \
                    await page.locator("span:has-text('LOG IN')").is_visible():
                return True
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

    async def get_email_otp(self, userName, password):
        """异步获取邮箱 6 位验证码"""
        print(f"正在异步连接邮箱，等待15秒接收验证码邮件: {userName}")
        await asyncio.sleep(15)

        # ---------------- 分支 1：处理 163 和 126 邮箱 (使用 zmail) ----------------
        if userName.endswith('@163.com') or userName.endswith('@126.com'):
            print("⚙️ 探测到网易邮箱，使用 zmail 协议获取验证码")

            # 异步调用 zmail 阻塞方法
            server = await asyncio.to_thread(zmail.server, userName, password)
            mail = await asyncio.to_thread(server.get_latest)

            if not mail:
                print("❌ 邮箱为空，未获取到任何邮件")
                return None

            # 优先获取邮件的纯文本正文，如果没有再退而求其次获取 HTML 正文
            content_text_list = mail.get('content_text', [])
            content_html_list = mail.get('content_html', [])

            if content_text_list:
                mail_content = "\n".join(content_text_list)
            else:
                mail_content = "\n".join(content_html_list) if content_html_list else ""

            # 💡 核心杀招：使用正则提取 6 位纯数字验证码
            match = re.search(r'\b\d{6}\b', mail_content)

            if match:
                otp_code = match.group(0)
                print(f"✅ 成功截获验证码: {otp_code}")
                return otp_code
            else:
                print("❌ 在最新邮件中未找到 6 位数字验证码")
                return None

        # ---------------- 分支 2：处理海外/其他邮箱 (使用 imap-tools) ----------------
        else:
            print("⚙️ 探测到海外/其他邮箱，使用 imap-tools 协议获取验证码")

            # 内部同步闭包函数，用于在后台线程执行阻塞的 IMAP 操作
            def fetch_imap_otp_sync():
                imap_server = "imap.rambler.ru"  # 默认 rambler，可按需动态判断
                # 验证码时效性强，只查最近 2 小时内的邮件
                time_limit = datetime.now(timezone.utc) - timedelta(hours=2)
                folders_to_check = ['INBOX', 'Spam', '&BCEEPwQwBDw-']

                try:
                    with MailBox(imap_server).login(userName, password) as mailbox:
                        for folder in folders_to_check:
                            try:
                                mailbox.folder.set(folder)
                            except Exception:
                                continue  # 文件夹不存在则跳过

                            # 倒序遍历最新 5 封邮件即可
                            for msg in mailbox.fetch(reverse=True, limit=5):
                                if msg.date >= time_limit:
                                    # 优先使用纯文本正文过滤
                                    mail_content = msg.text or msg.html

                                    # 正则提取 6 位连续数字
                                    match = re.search(r'\b\d{6}\b', mail_content)
                                    if match:
                                        otp_code = match.group(0)
                                        print(f"✅ 成功在 [{folder}] 文件夹截获验证码: {otp_code}")
                                        return otp_code
                                else:
                                    break  # 邮件时间太久，跳出当前文件夹遍历

                    print("❌ 未在收件箱和垃圾箱的最新邮件中找到验证码。")
                    return None

                except Exception as e:
                    print(f"❌ 邮箱登录或读取失败，错误信息: {e}")
                    return None

            # 丢入异步线程池执行，防止阻塞主线程
            otp_code = await asyncio.to_thread(fetch_imap_otp_sync)
            return otp_code
    async def longin_in(self, page, userName, centerCode, password, recored_id):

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

            for i in range(10):
                try:
                    await page.goto(f'https://visas-fr.tlscontact.com/en-us/country/cn/vac/{centerCode}')
                    break
                except BaseException as e:
                    try:
                        manager.switch_to_next_node()
                    except Exception as e:
                        print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                    await asyncio.sleep(10)
                    page.reload()
                    await asyncio.sleep(10)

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
                            "#verify-email-button, button:has-text('Verify email'), button:has-text('Activate Account'), button:has-text('激活账户')"
                        ).first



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
                                    await asyncio.sleep(2)
                                else:
                                    await asyncio.sleep(2)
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
                                thirdParty.saveInfoRecoredStatus(recored_id, 1, 1, '', error_text)
                                if recored_id in retry_arr:
                                    retry_arr.remove(recored_id)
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
                            "#verify-email-button, button:has-text('Verify email'), button:has-text('Activate Account'), button:has-text('激活账户')"
                        ).first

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
                                    await asyncio.sleep(2)
                                else:
                                    await asyncio.sleep(2)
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
                            "#verify-email-button, button:has-text('Verify email'), button:has-text('Activate Account'), button:has-text('激活账户')"
                        ).first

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
                                thirdParty.saveInfoRecoredStatus(recored_id, 1, 1, '', error_text)
                                if recored_id in retry_arr:
                                    retry_arr.remove(recored_id)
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
                            "#verify-email-button, button:has-text('Verify email'), button:has-text('Activate Account'), button:has-text('激活账户')"
                        ).first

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

        for i in range(10):
            try:
                await page.goto(f'https://visas-fr.tlscontact.com/en-us/registration?issuerId={centerCode}')
                await self.checkState(page)
                await self.pass_cf_logic(page)
                break
            except BaseException as e:
                try:
                    manager.switch_to_next_node()
                except Exception as e:
                    print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                await asyncio.sleep(10)
                page.reload()
                await asyncio.sleep(10)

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

        cookie_btn = page.locator('.osano-cm-accept-all')
        if await cookie_btn.is_visible(timeout=3000):
            try:
                await cookie_btn.click()
                await asyncio.sleep(0.5)  # 给弹窗消失的动画一点时间
            except Exception:
                pass

        legal_consent_checkbox = page.locator('#legal-consent')

        # 滚动到附近防止不在可视区
        await legal_consent_checkbox.scroll_into_view_if_needed()
        await asyncio.sleep(0.5)

        # 直接强行 check 这个底层的 input，绝对不会触发 a 标签跳转
        await legal_consent_checkbox.check(force=True)


        # 如果你还需要勾选下面的附加条款，可以用同样的方式：
        # ==========================================
        # 3.5 勾选“邮件营销同意”复选框
        # ==========================================
        marketing_email_checkbox = page.locator('#marketing-by-email')

        # 防御性滚动，确保元素在可视区域内
        await marketing_email_checkbox.scroll_into_view_if_needed()
        await asyncio.sleep(0.5)

        # 使用 force=True 强制勾选底层的隐藏 input
        await marketing_email_checkbox.check(force=True)
        print("✅ 已勾选接收邮件营销信息")

        # ==========================================
        # 4. 点击最终的 Register 注册按钮
        # ==========================================
        # 使用源码里专属的 data-testid 定位，最稳定
        register_btn = page.locator('[data-testid="btn-register"]')
        await register_btn.scroll_into_view_if_needed()

        try:
            # 常规点击
            await register_btn.click()
        except Exception:
            # 兜底：如果依然被不知道什么东西遮挡，强行点击
            await register_btn.click(force=True)

        print("✅ 注册表单填写并提交完毕！")

    async def config_llq(self, p):
        # 1. 启动浏览器
        browser = await p.chromium.launch(
            channel="chrome",  # 👈 关键1：调用你电脑上真正安装的 Chrome，它的窗口控制比 Playwright 自带的更听话
            headless=False,
            ignore_default_args=["--enable-automation", "--disable-extensions"],
            args=[
                "--disable-blink-features=AutomationControlled",
                "--start-maximized"  # 👈 关键2：告诉 Chrome 启动时最大化
            ]
        )

        # 2. 创建独立无痕上下文
        context = await browser.new_context(
            no_viewport=True  # 👈 关键3：必须加上！否则即使窗口放大了，网页内容依然会缩成一团
        )

        # 注入反检测 JS
        await context.add_init_script(
            "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})"
        )

        # 创建新页面
        page = await context.new_page()

        # ==========================================
        # 关键4：底层协议强制触发“最大化”按钮
        # 这段代码的作用，完全等同于人类用鼠标去点击你截图里的那个方块
        # ==========================================
        try:
            client = await page.context.new_cdp_session(page)
            window_info = await client.send("Browser.getWindowForTarget")
            await client.send("Browser.setWindowBounds", {
                "windowId": window_info["windowId"],
                "bounds": {"windowState": "maximized"}  # 这句话就是执行“最大化”动作
            })
            await asyncio.sleep(0.5)  # 给窗口弹开的动画半秒钟时间
        except Exception:
            pass

        return page, context, browser

    async def main(self, data_dict):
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
            'chen13418886117@163.com': 'Woainiccl001@',
        }
        dictEmailPassword = {
            'chen13418886115@163.com': 'UZdy2ezA695u2s9R', 'chen13418886116@163.com': 'SLhwWNeTfiAKJzHb',
            'chen13418886130@163.com': 'LMXGTYQCRRWJKJXT', 'chen13418886135@163.com': 'Woainiccl001@',
            'chen13418886136@163.com': 'Woainiccl001@', 'chen13418886137@163.com': 'Woainiccl001@',
            'chen13418886138@163.com': 'WTjEWHBPiJjVtpfv', 'chen13418886139@163.com': 'Woainiccl001@',
            'chen13418886140@163.com': 'Woainiccl001@', 'chen13418886141@163.com': 'Woainiccl001@',
            'chen13418886142@163.com': 'Pass888888888', 'chen13418886144@163.com': 'Woainiccl001@',
            'chen13418886145@163.com': 'Woainiccl001@', 'chen13418886146@163.com': 'Woainiccl001@',
            'chen13418886147@163.com': 'Woainiccl001@', 'chen13418886148@163.com': 'Woainiccl001@',
            'chen13418886114@163.com': 'Woainiccl001@', 'chen13418886134@163.com': 'QRMvzqwdxv3r7jNL',
            'chen13418886774@163.com': 'DTZXCTTFQAEEHWGM', '759528933@qq.com': 'Zjy15973212818',
            '13432991018@163.com': 'Visa12345678@', 'huangvisa20240703@163.com': 'Visa12345678@',
            '2794672257@QQ.COM': 'Visa12345678@', 'chen13418886664@163.com': 'GYTCQTBQPADRCFLF',
            'chen13418886117@163.com': 'Woainiccl001@',
        }

        visaType = data_dict['type']
        center = str(data_dict['center']).split('_')[0]

        bookEmail = data_dict['bookEmail']
        bookStatueOpear = data_dict['bookStatueOpear']
        bookStatue = data_dict['bookStatue']
        id = data_dict['id']
        account = data_dict['fillForm']

        applicationArr = []
        fraArr = []
        dictArr = []
        dictApplicationFra = {}

        for i in range(1, 6):
            app_key = f'password{i}'
            fra_key = f'fra{i}'
            if data_dict.get(app_key):
                app_val = data_dict[app_key]
                applicationArr.append(app_val)
                temp_dict = {
                    app_val: str(i),
                    f'application{i}': app_val,
                    'applicationSurname': data_dict.get(f'applicationSurname{i}'),
                    'applicationName': data_dict.get(f'applicationName{i}'),
                    'birthday': data_dict.get(f'birthday{i}'),
                    'password': app_val,
                    'passwordStarttime': data_dict.get(f'passwordStarttime{i}'),
                    'passwordEndtime': data_dict.get(f'passwordEndtime{i}'),
                    'phone': data_dict.get(f'phone{i}'),
                    'sex': data_dict.get(f'sex{i}')
                }
                dictArr.append(temp_dict)
                if data_dict.get(fra_key):
                    fraArr.append(data_dict[fra_key])
                    dictApplicationFra[app_val] = data_dict[fra_key]

        fraOldNum = ''

        async with async_playwright() as p:

            for i in range(1):

                context = None
                page = None
                browser = None
                try:
                    if prox_flag:
                        try:
                            manager.switch_to_next_node()
                        except Exception as e:
                            print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                            await asyncio.sleep(10)
                            continue

                    page, context, browser = await self.config_llq(p)
                    count = 0
                    fraIsDoneFlag = len(applicationArr) != len(fraArr)

                    # 内部辅助函数：专治 PrimeFaces DatePicker 填年份跳变/被重置问题
                    async def set_pf_date(widget_id, input_id, date_str):
                        date_str = str(date_str).strip()
                        dt = None
                        for fmt in ('%d/%m/%Y', '%Y-%m-%d'):
                            try:
                                dt = datetime.strptime(date_str, fmt)
                                break
                            except ValueError:
                                continue

                        formatted_str = dt.strftime('%d/%m/%Y') if dt else date_str

                        # 优先通过 PrimeFaces Widget API 直接设置日期对象
                        if dt:
                            await page.evaluate(
                                """({widgetId, inputId, y, m, d}) => {
                                    if (window.PrimeFaces && typeof PrimeFaces.getWidgetById === 'function') {
                                        const w = PrimeFaces.getWidgetById(widgetId);
                                        if (w && typeof w.setDate === 'function') {
                                            w.setDate(new Date(y, m - 1, d));
                                        }
                                    }
                                    const el = document.getElementById(inputId);
                                    if (el) {
                                        el.dispatchEvent(new Event('input', { bubbles: true }));
                                        el.dispatchEvent(new Event('change', { bubbles: true }));
                                        el.dispatchEvent(new Event('blur', { bubbles: true }));
                                    }
                                }""",
                                {"widgetId": widget_id, "inputId": input_id, "y": dt.year, "m": dt.month, "d": dt.day}
                            )
                            await asyncio.sleep(0.8)

                        # 校验是否写入准确，否则使用输入框全选覆写兜底
                        inp = page.locator(f'[id="{input_id}"]').first
                        cur_val = (await inp.input_value()).strip()
                        if cur_val != formatted_str:
                            await page.evaluate(
                                """(inputId) => {
                                    const el = document.getElementById(inputId);
                                    if (el) el.removeAttribute('onkeypress');
                                }""",
                                input_id
                            )
                            await inp.click(force=True)
                            await page.keyboard.press("Control+A")
                            await page.keyboard.press("Backspace")
                            await inp.fill(formatted_str)
                            await inp.dispatch_event('input')
                            await inp.dispatch_event('change')
                            await inp.dispatch_event('blur')
                            await inp.press('Escape')
                            await inp.press('Tab')
                            await asyncio.sleep(1)

                    await asyncio.sleep(2)
                    if fraIsDoneFlag:
                        for i in range(10):
                            try:
                                await page.goto('https://application-form.france-visas.gouv.fr/fv-fo-dde/accueil.xhtml')
                                break
                            except BaseException as e:
                                try:
                                    manager.switch_to_next_node()
                                except Exception as e:
                                    print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                                await asyncio.sleep(10)
                                page.reload()
                                await asyncio.sleep(10)

                        await asyncio.sleep(2)
                        await self.checkState(page)

                        try:
                            await page.fill('input[name="username"]', account)
                            await page.fill('input[name="password"]', dictPassword[account])
                            await asyncio.sleep(1)
                            await page.click('button[type="submit"]')
                            await asyncio.sleep(3)

                            http2_error = page.locator(".error-code", has_text="ERR_HTTP2_PROTOCOL_ERROR")
                            if await http2_error.is_visible(timeout=1000):
                                print("🚨 遭遇底层 ERR_HTTP2_PROTOCOL_ERROR 拦截！正在强制刷新自救...")
                                await page.reload()
                                await asyncio.sleep(3)
                            else:
                                print("✅ 网络连接正常，未检测到 HTTP2 错误。")

                            if await page.locator('input[name="emailCode"]').is_visible(timeout=8000):
                                print("👀 检测到 France-Visas 的双重验证 (OTP) 页面，正在获取验证码...")
                                otp_code = await self.get_email_otp(account, dictEmailPassword[account])
                                print('otp_code', otp_code)
                                await page.fill('input[name="emailCode"]', otp_code)
                                await page.click('button[type="submit"]')
                                await asyncio.sleep(3)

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
                            print(e)

                        if len(applicationArr) > 0:
                            for application in applicationArr:
                                if application not in dictApplicationFra:
                                    appplicationValueDict = {}
                                    for apDict in dictArr:
                                        if application in apDict:
                                            appplicationValueDict = apDict

                                    if count > 0:
                                        fraNewNum = await page.locator(
                                            '.cell.value.showIfTabletteOrDesktop.forceWidth15').first.inner_text()
                                        fraNewNum = fraNewNum.strip()
                                        if fraNewNum == fraOldNum:
                                            await page.locator("span:text-is('Add an application')").click(force=True)
                                            await asyncio.sleep(5)

                                    if count == 0:
                                        await page.locator(
                                            '[label="Create a new application in a new group of applications"]').click(
                                            force=True)
                                        await asyncio.sleep(4)

                                    # ==========================================
                                    # 🔥 核心修复：调整填表顺序，先处理会触发级联刷新的下拉框
                                    # ==========================================

                                    # 1. 国籍
                                    await page.locator('[id="formStep1:visas-selected-nationality_label"]').click(
                                        force=True)
                                    await asyncio.sleep(1.5)
                                    await page.locator(".ui-selectonemenu-panel:visible").locator(
                                        '[data-label="Chinese"]').click(force=True)
                                    await asyncio.sleep(3)

                                    # 2. 递交国家
                                    if count == 0:
                                        deposit_target = "United Kingdom" if center in ukcenter else "China"
                                        await page.locator(
                                            '[id="formStep1:Visas-selected-deposit-country_label"]').click(force=True)
                                        await asyncio.sleep(1.5)
                                        await page.locator(".ui-selectonemenu-panel:visible").locator(
                                            f'[data-label="{deposit_target}"]').click(force=True)
                                        await asyncio.sleep(3)

                                    # 3. 停留时间
                                    await page.locator('[id="formStep1:Visas-selected-stayDuration_label"]').click(
                                        force=True)
                                    await asyncio.sleep(1.5)
                                    await page.locator(".ui-selectonemenu-panel:visible").locator(
                                        '[data-label="Short-stay (≤ 90 days)"]').click(force=True)
                                    await asyncio.sleep(3)

                                    # 4. 主目的地
                                    await page.locator('[id="formStep1:Visas-selected-destination_label"]').click(
                                        force=True)
                                    await asyncio.sleep(1.5)
                                    await page.locator(".ui-selectonemenu-panel:visible").locator(
                                        '[data-label="France"]').click(force=True)
                                    await asyncio.sleep(3)

                                    # 5. 递签城市
                                    if count == 0:
                                        centerValue = dictCenter[center]
                                        await page.locator('[id="formStep1:Visas-selected-deposit-town_label"]').click(
                                            force=True)
                                        await asyncio.sleep(1.5)
                                        await page.locator(".ui-selectonemenu-panel:visible").locator(
                                            f'[data-label="{centerValue}"]').click(force=True)
                                        await asyncio.sleep(3)

                                    # 6. 旅行证件类型
                                    await page.locator('[id="formStep1:Visas-dde-travel-document_label"]').click(
                                        force=True)
                                    await asyncio.sleep(1.5)
                                    await page.locator(".ui-selectonemenu-panel:visible").locator(
                                        '[data-label="Ordinary passport"]').click(force=True)
                                    await asyncio.sleep(3)

                                    # 7. 填写目的 (这步触发大面积局部重绘，必须提前执行)
                                    visaTypeValue = dictVisaType.get(visaType, '')
                                    if visaTypeValue:
                                        await page.locator(
                                            '[id="formStep1:Visas-selected-purposeCategory_label"]').click(force=True)
                                        await asyncio.sleep(1.5)
                                        await page.locator(".ui-selectonemenu-panel:visible").locator(
                                            f'[data-label="{visaTypeValue}"]').click(force=True)
                                        await asyncio.sleep(3)

                                        purpose_label = "Tourism / Private visit" if visaType == '旅游' else "Business trip" if visaType == '商务' else "Family visit"
                                        try:
                                            await page.locator('[id="formStep1:Visas-selected-purpose_label"]').click(
                                                force=True)
                                            await asyncio.sleep(1.5)
                                            target_option = page.locator(".ui-selectonemenu-panel:visible").locator(
                                                f'[data-label="{purpose_label}"]')
                                            await target_option.evaluate("node => node.click()")
                                            await asyncio.sleep(3)  # 留出充分的时间让 Ajax 渲染完成
                                        except BaseException as e:
                                            print(e)

                                    # ==========================================
                                    # 🔥 核心修复：最后填写输入框，使用 PrimeFaces Widget API 设日期
                                    # ==========================================

                                    # 填写护照号
                                    doc_num = page.locator('[id="formStep1:Visas-dde-travel-document-number"]')
                                    await doc_num.fill(appplicationValueDict['password'])
                                    await doc_num.dispatch_event('change')
                                    await asyncio.sleep(1)

                                    # 填写签发日期 & 到期日期（优先 Widget setDate，失败自动兜底）
                                    await set_pf_date(
                                        'formStep1:Visas-dde-release_date_real',
                                        'formStep1:Visas-dde-release_date_real_input',
                                        appplicationValueDict['passwordStarttime']
                                    )
                                    await set_pf_date(
                                        'formStep1:Visas-dde-expiration_date',
                                        'formStep1:Visas-dde-expiration_date_input',
                                        appplicationValueDict['passwordEndtime']
                                    )

                                    # 兜底检验：如果日期被偶发 AJAX 重置，自动重试
                                    for _ in range(3):
                                        val1 = (await page.input_value(
                                            '[id="formStep1:Visas-dde-release_date_real_input"]')).strip()
                                        val2 = (await page.input_value(
                                            '[id="formStep1:Visas-dde-expiration_date_input"]')).strip()
                                        if not val1 or not val2:
                                            print("⚠️ 发现日期框被 AJAX 重置，正在执行兜底重新填入...")
                                            if not val1:
                                                await set_pf_date(
                                                    'formStep1:Visas-dde-release_date_real',
                                                    'formStep1:Visas-dde-release_date_real_input',
                                                    appplicationValueDict['passwordStarttime']
                                                )
                                            if not val2:
                                                await set_pf_date(
                                                    'formStep1:Visas-dde-expiration_date',
                                                    'formStep1:Visas-dde-expiration_date_input',
                                                    appplicationValueDict['passwordEndtime']
                                                )
                                            await asyncio.sleep(1.5)
                                        else:
                                            break

                                    # 点击验证按钮
                                    await asyncio.sleep(2)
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
                                            print(e)

                                    await asyncio.sleep(5)
                                    await page.locator('#headerContent_content').click(force=True)
                                    await asyncio.sleep(2)

                                    fraOldNum = await page.locator(
                                        '.cell.value.showIfTabletteOrDesktop.forceWidth15').first.inner_text()
                                    fraOldNum = fraOldNum.strip()
                                    logger.info(f"申请人：{application}, {fraOldNum}")

                                    num = appplicationValueDict[application]
                                    stringFra = 'fra' + num
                                    dictApplicationFra[application] = fraOldNum
                                    try:
                                        url_edit = 'http://47.113.118.10/auto/auto/edit'
                                        data_edit = {'id': id, stringFra: fraOldNum}
                                        headers_edit = {
                                            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
                                        response = await asyncio.to_thread(requests.post, url_edit, data=data_edit,
                                                                           headers=headers_edit)
                                        print(response.status_code, response.text)
                                    except BaseException as e:
                                        print(e)

                                    count += 1

                    # ==========================================
                    # 进入 TLS 注册与登录阶段 (此后逻辑未变)
                    # ==========================================
                    centerCode = dictCenterUrl[center]
                    password = None

                    if bookEmail is not None and bookEmail != '':
                        resp = thirdParty.getOneAccountRecord('法国', bookEmail)
                        if resp['code'] == 500:
                            print("❌ 登录失败：检测到账号或密码错误的提示。")
                            error_text = f'检测到账号或密码错误的提示:{bookEmail}'
                            thirdParty.saveInfoRecoredStatus(id, 1, 1, '', error_text)
                            if id in retry_arr:
                                retry_arr.remove(id)

                        bookEmail = resp['rows'][0]['account']
                        password = resp['rows'][0]['password']

                        url = f'https://visas-fr.tlscontact.com/en-us/country/cn/vac/{centerCode}'
                        for i in range(10):
                            try:
                                await page.goto(url, timeout=20000)
                                break
                            except BaseException as e:
                                if prox_flag:
                                    try:
                                        manager.switch_to_next_node()
                                    except Exception as e:
                                        print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                                        await asyncio.sleep(10)
                                        continue
                                await asyncio.sleep(10)
                                page.reload()
                                await asyncio.sleep(10)

                        await asyncio.sleep(2)
                        await self.checkState(page)
                    else:
                        c_t = True
                        for _ in range(5):
                            for i in range(15):
                                resp = thirdParty.getOneAccountRecord('法国', bookEmail)
                                bookEmail = resp['rows'][0]['account']
                                password = resp['rows'][0]['password']
                                flag_d = await self.check_is_invalid_login(bookEmail, password)
                                if flag_d:
                                    time.sleep(1)
                                    continue
                                else:
                                    break
                            await self.regiest(page, bookEmail, centerCode)
                            await asyncio.sleep(5)

                            heading_locator = page.get_by_role("heading", name="Check your email inbox")
                            try:
                                await heading_locator.wait_for(state="visible")
                                text_content = await heading_locator.inner_text()
                                print(f"✅ 成功定位到元素！提取的文本内容为: {text_content}")
                                c_t = False
                                break
                            except Exception as e:
                                print(f"❌ 定位元素失败或超时: {e}")
                                await page.reload()
                                await asyncio.sleep(1)
                                continue
                        if c_t:
                            return
                        activation_link = None
                        for _ in range(5):
                            if activation_link is None:
                                activation_link = await self.get_url(bookEmail, password)

                        if activation_link is None:
                            return
                        if context:
                            await context.close()
                        if browser:
                            await browser.close()
                        page, context, browser = await self.config_llq(p)

                        for i in range(10):
                            try:
                                await page.goto(activation_link)
                                await self.checkState(page)
                                await self.pass_cf_logic(page)
                                break
                            except BaseException as e:
                                try:
                                    manager.switch_to_next_node()
                                except Exception as e:
                                    print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                                await asyncio.sleep(10)
                                page.reload()
                                await asyncio.sleep(10)

                        await asyncio.sleep(3)
                        await self.checkState(page)
                        await self.pass_cf_logic(page)
                        await self.checkState(page)

                        activate_btn = page.locator(
                            "#verify-email-button, button:has-text('Verify email'), button:has-text('Activate Account'), button:has-text('激活账户')"
                        ).first
                        await self.checkState(page)
                        if await activate_btn.is_visible(timeout=20000):
                            await activate_btn.click(force=True)
                        else:
                            print("⚠️ 20秒过去了，中英文的激活按钮都没出现。")

                        if bookEmail:
                            try:
                                url_edit = 'http://47.113.118.10/auto/auto/edit'
                                data_edit = {'id': id, 'bookEmail': bookEmail}
                                headers_edit = {'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
                                await asyncio.to_thread(requests.post, url_edit, data=data_edit, headers=headers_edit)
                            except BaseException as e:
                                print(e)

                    logger.info(f'username:{bookEmail}, password:{password}')
                    await self.longin_in(page, bookEmail, centerCode, password, id)
                    await self.checkState(page)
                    cookie_accept_btn = page.locator('.osano-cm-accept-all')

                    print("⏳ 正在检查是否有 Cookie 弹窗拦截...")
                    if await cookie_accept_btn.is_visible(timeout=3000):
                        try:
                            try:
                                await cookie_accept_btn.click()
                                print("✅ 已成功点击 [全部接受] Cookie 按钮！")
                                await asyncio.sleep(1)
                            except BaseException as e:
                                print(e)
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

                    if bookStatue == 5:
                        print('download')
                        payment_btn = page.locator("#btn-complete-payment")
                        if await payment_btn.is_visible(timeout=10000):
                            print("👀 发现 [Accept and proceed to payment] 按钮！")
                            await payment_btn.scroll_into_view_if_needed()
                            await asyncio.sleep(0.5)
                            try:
                                await payment_btn.click(force=True)
                                print("✅ 已成功点击进入支付流程！")
                            except Exception as e:
                                print("⚠️ 常规点击受阻，启用 JS 强点...")
                                await payment_btn.evaluate("node => node.click()")
                            await asyncio.sleep(5)
                            await self.down_pdf(page, data_dict, 2)
                            return
                        else:
                            await self.down_pdf(page, data_dict, 3)
                            return

                    if bookStatue == 8:
                        print('改约')
                        await page.wait_for_selector("#btn-change-appointment", timeout=15000)
                        await page.locator("#btn-change-appointment").evaluate("node => node.click()")
                        print("⏳ 等待确认弹窗...")
                        yes_btn = page.locator("button:has-text('Yes')")
                        await yes_btn.wait_for(state="visible", timeout=10000)
                        await asyncio.sleep(2)
                        await yes_btn.evaluate("node => node.click()")
                        await asyncio.sleep(5)
                        await self.scan_loop_final(page, data_dict, len(dictArr))
                        return

                    if bookStatueOpear == 4:
                        confirm_btn = page.locator("button:text-is('Confirm')")
                        no_app_locator = page.locator("p:has-text('No application created.')")
                        add_applicant_btn = page.locator('[data-testid="btn-add-applicant"]')

                        if await confirm_btn.is_visible(timeout=6000):
                            print("✅ 发现 Confirm 按钮，调整到填表！")
                        elif await add_applicant_btn.is_visible(timeout=10):
                            print("✅ 发现 btn-add-applicant 按钮，调整到填表！")
                        elif await no_app_locator.is_visible(timeout=10):
                            create_btn = page.locator('[data-testid="btn-create-new-travel-group"]')
                            if await create_btn.is_visible(timeout=5000):
                                await create_btn.scroll_into_view_if_needed()
                                await asyncio.sleep(0.5)
                                await create_btn.click(force=True)
                                print("✅ 已点击 Create a new application 按钮")
                            else:
                                print("⚠️ 未找到 Create a new application 按钮")

                            await asyncio.sleep(3)
                            country_dropdown = page.locator("#countryId")
                            await country_dropdown.wait_for(state="visible", timeout=10000)
                            await page.locator("#countryId").select_option(value="cn")

                            confirm_btn = page.locator('[data-testid="btn-confirm"]')
                            if await confirm_btn.is_visible(timeout=5000):
                                await asyncio.sleep(0.5)
                                try:
                                    await confirm_btn.click()
                                    print("✅ 成功点击弹窗内的 Confirm 按钮！")
                                except Exception as e:
                                    print("⚠️ 常规点击被拦截，启用强制点击...")
                                    await confirm_btn.click(force=True)
                            else:
                                print("❌ 5秒内未找到 Confirm 按钮，请检查弹窗是否正常弹出。")

                            en_city = dictCenter.get(center)
                            print(f"🔍 准备选择中心：{center} ({en_city})")
                            try:
                                city_card = page.locator("li").filter(has_text=en_city)
                                continue_btn = city_card.locator('[data-testid="btn-select-vac"]')
                                await continue_btn.wait_for(state="visible", timeout=10000)
                                await continue_btn.scroll_into_view_if_needed()
                                await continue_btn.click()
                                print(f"✅ 成功点击 {center} ({en_city}) 的 Continue 按钮！")
                            except Exception as e:
                                print(f"⚠️ 点击 {center} 失败，可能页面未加载或未找到该城市卡片。报错: {e}")
                                return False

                            await asyncio.sleep(3)
                            if await page.locator('.bg-surface-container-high.text-sm').is_visible(timeout=15000):
                                await page.locator("button:has-text('Select')").nth(1).evaluate("node => node.click()")
                                await asyncio.sleep(3)
                        else:
                            print('进入预约流程')
                            pay_button = page.locator('#btn-confirm-order-summary-TLS_SERVICES:visible').first
                            if await pay_button.is_visible(timeout=20000):
                                await self.down_pdf(page, data_dict, 2)

                            await asyncio.sleep(5)
                            button = page.locator("#btn-confirm-appointment")
                            book_appointment = page.locator("#book-appointment-btn")
                            available = page.locator("[data-testid='btn-next-month-available']")
                            if await available.is_visible(timeout=20000):
                                # await button.evaluate("node => node.click()")
                                await asyncio.sleep(5)
                                await self.scan_loop_final(page, data_dict, len(dictArr))
                                return
                            if await button.is_visible(timeout=20000):
                                await button.evaluate("node => node.click()")
                                await asyncio.sleep(5)
                                await self.scan_loop_final(page, data_dict, len(dictArr))
                                return
                            elif await book_appointment.is_visible(timeout=20):
                                await book_appointment.evaluate("node => node.click()")
                                await asyncio.sleep(5)
                                await self.scan_loop_final(page, data_dict, len(dictArr))
                                return
                            else:
                                payment_btn = page.locator("#btn-complete-payment")
                                if await payment_btn.is_visible(timeout=10000):
                                    print("👀 发现 [Accept and proceed to payment] 按钮！")
                                    await payment_btn.scroll_into_view_if_needed()
                                    await asyncio.sleep(0.5)
                                    try:
                                        await payment_btn.click(force=True)
                                        print("✅ 已成功点击进入支付流程！")
                                    except Exception as e:
                                        print("⚠️ 常规点击受阻，启用 JS 强点...")
                                        await payment_btn.evaluate("node => node.click()")
                                    await asyncio.sleep(5)
                                    await self.down_pdf(page, data_dict, 2)
                                    return
                                else:
                                    await self.down_pdf(page, data_dict, 3)
                                    return

                    await asyncio.sleep(5)
                    await self.del_drof(page)

                    valid_badges = page.locator(".bg-turquoise-500:visible", has_text="Valid")
                    try:
                        await valid_badges.first.wait_for(state="visible", timeout=20000)
                    except Exception:
                        pass

                    success_count = await valid_badges.count()
                    print(f"📊 当前已验证 (Valid) 人数: {success_count} / 目标人数: {len(applicationArr)}")

                    if await valid_badges.first.is_visible(timeout=20000):
                        if success_count > 0 and success_count == len(applicationArr):
                            if bookStatue == 7:
                                thirdParty.saveInfoRecored(id)
                                return

                            thirdParty.saveInfoRecored(id)
                            print('已经完成，进入预约流程')
                            confirm_btn = page.locator("button:text-is('Confirm')")
                            if await confirm_btn.is_visible(timeout=5000):
                                await confirm_btn.scroll_into_view_if_needed()
                                await asyncio.sleep(0.5)
                                await confirm_btn.evaluate("node => node.click()")
                                print("✅ 已点击 Confirm 按钮！")

                            await asyncio.sleep(5)
                            await self.checkState(page)
                            await asyncio.sleep(5)

                            button = page.locator("#btn-confirm-appointment")
                            book_appointment = page.locator("#book-appointment-btn")
                            if await button.is_visible(timeout=20000):
                                await button.evaluate("node => node.click()")
                                await asyncio.sleep(5)
                            elif await book_appointment.is_visible(timeout=20):
                                await book_appointment.evaluate("node => node.click()")
                                await asyncio.sleep(5)

                            await self.scan_loop_final(page, data_dict, len(dictArr))

                    cute_num = success_count if success_count > 0 else 0
                    err_text = ''

                    for applicationO in applicationArr:
                        cute_num -= 1
                        if cute_num >= 0:
                            continue
                        appplicationValueDict = {}
                        for apDict in dictArr:
                            if applicationO in apDict:
                                appplicationValueDict = apDict
                                fra = dictApplicationFra[applicationO]
                                surName = appplicationValueDict['applicationSurname']
                                finalName = appplicationValueDict['applicationName']
                                sex = appplicationValueDict['sex']
                                birthday = appplicationValueDict['birthday']
                                phone = appplicationValueDict['phone']

                                now = datetime.now()
                                end_time = now + relativedelta(months=5)
                                start_time = end_time + relativedelta(days=-10)
                                stratTime = start_time.strftime("%Y-%m-%d")
                                endTime = end_time.strftime("%Y-%m-%d")

                                print(f"startTime = '{stratTime}'")
                                print(f"endTime = '{endTime}'")
                                passport = appplicationValueDict['password']

                                if center in ukcenter:
                                    passport_issue_date = datetime.strptime(appplicationValueDict['passwordStarttime'],
                                                                            '%d/%m/%Y').strftime('%Y-%m-%d')
                                    passport_expiry_date = datetime.strptime(appplicationValueDict['passwordEndtime'],
                                                                             '%d/%m/%Y').strftime('%Y-%m-%d')

                                await self.checkState(page)

                                for i in range(5):
                                    add_btn = page.locator(
                                        "button:has-text('Add a new applicant'), span:has-text('Add a new applicant')").first
                                    if i == 1:
                                        await add_btn.evaluate("node => node.click()")
                                    elif i == 2:
                                        await add_btn.click()
                                    else:
                                        if await add_btn.is_visible(timeout=5000):
                                            print("👀 找到按钮，准备执行最终点击...")
                                            await add_btn.evaluate(
                                                "node => node.scrollIntoView({behavior: 'smooth', block: 'center'})")
                                            await asyncio.sleep(1)
                                            await add_btn.hover()
                                            await asyncio.sleep(random.uniform(0.5, 1.0))
                                            box = await add_btn.bounding_box()
                                            if box:
                                                click_x = box['x'] + box['width'] * random.uniform(0.4, 0.8)
                                                click_y = box['y'] + box['height'] * random.uniform(0.4, 0.8)
                                                await page.mouse.move(click_x, click_y, steps=random.randint(20, 30))
                                                await asyncio.sleep(0.2)
                                                await page.mouse.down()
                                                await asyncio.sleep(random.uniform(0.05, 0.15))
                                                await page.mouse.up()
                                                await page.mouse.move(click_x + 50, click_y + 50, steps=10)
                                                print("✅ 点击指令已发送！")

                                    await asyncio.sleep(5)
                                    await self.checkState(page)
                                    reason_label = page.locator("label:has-text('Select the reason for your travel')")
                                    await self.checkState(page)
                                    if await reason_label.is_visible(timeout=5000):
                                        break

                                await asyncio.sleep(5)
                                await self.checkState(page)
                                reason_label = page.locator("label:has-text('Select the reason for your travel')")
                                if await reason_label.is_visible(timeout=20000):
                                    await reason_label.locator("xpath=following-sibling::*[1]").click(force=True)
                                    await asyncio.sleep(1)
                                    if visaType == '旅游':
                                        await page.get_by_text("Short stay (<90 days) - Tourism", exact=True).evaluate(
                                            "node => node.click()")
                                    elif visaType == '商务':
                                        await page.get_by_text("Short stay (<90 days) - Business", exact=True).evaluate(
                                            "node => node.click()")
                                    elif visaType == '探亲':
                                        await page.get_by_text("Short stay (<90 days) - Family or Private visit",
                                                               exact=True).evaluate("node => node.click()")
                                    await asyncio.sleep(1)

                                additional_label = page.locator(
                                    "label:has-text('Additional information on the purpose of stay')")
                                if await additional_label.is_visible(timeout=20000):
                                    await additional_label.locator("xpath=following-sibling::*[1]").click(force=True)
                                    await asyncio.sleep(1)
                                    if visaType == '旅游':
                                        await page.get_by_text("Tourism / Private visit", exact=True).evaluate(
                                            "node => node.click()")
                                    elif visaType == '商务':
                                        await page.get_by_text("Business trip", exact=True).evaluate(
                                            "node => node.click()")
                                    elif visaType == '探亲':
                                        await page.get_by_text("Family visit", exact=True).evaluate(
                                            "node => node.click()")
                                    await asyncio.sleep(1)

                                await page.fill('[placeholder="France-Visas reference number"]', fra)
                                await asyncio.sleep(1)
                                await page.fill('#f_pers_surnames', surName)
                                await page.fill('#f_pers_givennames', finalName)

                                if sex == '男性':
                                    await page.locator("label:text-is('Male')").evaluate("node => node.click()")
                                else:
                                    await page.locator("label:text-is('Female')").evaluate("node => node.click()")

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
                                    dropdown_btn = province_label.locator("xpath=following-sibling::*[1]")
                                    await dropdown_btn.evaluate(
                                        "node => node.scrollIntoView({behavior: 'smooth', block: 'center'})")
                                    await asyncio.sleep(0.5)
                                    await dropdown_btn.click()
                                    await asyncio.sleep(1)

                                    option_span = page.locator("text=/Guangdong/i").last
                                    if await option_span.is_visible(timeout=3000):
                                        await option_span.evaluate(
                                            "node => node.scrollIntoView({behavior: 'smooth', block: 'center'})")
                                        await asyncio.sleep(0.5)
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
                                submit_btn = page.locator("span:has-text('Submit application')")
                                await submit_btn.scroll_into_view_if_needed()
                                await asyncio.sleep(1)
                                await submit_btn.click(force=True)
                                await asyncio.sleep(5)
                                await self.checkState(page)
                                await asyncio.sleep(10)
                                await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")

                                if await page.locator("span:has-text('Submit application')").is_visible(timeout=20000):
                                    error_locators = page.locator('div[id^="input-"][id$="-error"]')
                                    await asyncio.sleep(2)
                                    error_count = await error_locators.count()
                                    err_text = ""
                                    for i in range(error_count):
                                        text = await error_locators.nth(i).inner_text()
                                        text = text.strip()
                                        if text:
                                            err_text += f"{text} | "

                                    if id in retry_arr:
                                        retry_arr.remove(id)
                                    thirdParty.savaFranceRe(id, bookEmail, err_text)
                                    if bookStatue == 7:
                                        await page.locator("button:has-text('Save as draft')").evaluate(
                                            "node => node.click()")
                                    return

                                await asyncio.sleep(10)

                    await asyncio.sleep(3)
                    await self.checkState(page)

                    if err_text != '':
                        if id in retry_arr:
                            retry_arr.remove(id)
                        thirdParty.savaFranceRe(id, bookEmail, err_text)

                    valid_badges = page.locator(".bg-turquoise-500:visible", has_text="Valid")
                    try:
                        await valid_badges.first.wait_for(state="visible", timeout=2000)
                    except Exception:
                        pass

                    success_count = await valid_badges.count()
                    print(f"📊 当前已验证 (Valid) 人数: {success_count} / 目标人数: {len(applicationArr)}")

                    if await valid_badges.first.is_visible(timeout=20000):
                        if success_count > 0 and success_count == len(applicationArr):
                            thirdParty.saveInfoRecored(id)
                            print('已经完成')
                            if bookStatue == 7:
                                return

                            await self.del_drof(page)
                            await self.checkState(page)

                            confirm_btn = page.locator("button:text-is('Confirm')")
                            await page.screenshot(path="Confirm.png", full_page=True)

                            if await confirm_btn.is_visible(timeout=5000):
                                await confirm_btn.scroll_into_view_if_needed()
                                await asyncio.sleep(0.5)
                                await confirm_btn.click(force=True)
                                print("✅ 已点击 Confirm 按钮！")

                            await asyncio.sleep(5)
                            await self.checkState(page)
                            await asyncio.sleep(5)

                            button = page.locator("#btn-confirm-appointment")
                            book_appointment = page.locator("#book-appointment-btn")
                            if await button.is_visible(timeout=20000):
                                await button.evaluate("node => node.click()")
                                await asyncio.sleep(5)
                            elif await book_appointment.is_visible(timeout=20):
                                await book_appointment.evaluate("node => node.click()")
                                await asyncio.sleep(5)

                            print('已经完成，进入预约流程')
                            await self.scan_loop_final(page, data_dict, len(dictArr))

                except BaseException as e:
                    await page.screenshot(path="debug_cf_shield.png", full_page=True)
                    print(e)
                finally:
                    try:
                        if page and await page.locator('[aria-label="User icon"]').is_visible(timeout=20000):
                            await page.locator('[aria-label="User icon"]').click(force=True)
                            await asyncio.sleep(1)
                            await page.locator('#logout').click(force=True)
                            await asyncio.sleep(5)
                    except BaseException as e:
                        print(f'退出登录异常: {e}')

                    await asyncio.sleep(5)
                    try:
                        if context:
                            await context.close()
                        if browser:
                            await browser.close()
                    except BaseException as e:
                        print(e)

    async def dealForm(self):
        gg_search = 0

        while True:
            bookStatue = None
            gg_search = gg_search + 1
            try:

                url = 'http://47.113.118.10/auto/auto/get'

                data = {"bookStatue": '2', 'country': '法国'}
                headers = {'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
                response = await asyncio.to_thread(requests.post, url, data=data, headers=headers)

                logger.info(response.text)
                data_dict = json.loads(response.text)
                try:
                    if data_dict['code'] == 500:
                        await asyncio.sleep(20)
                        if gg_search % 3 == 0:
                            # //仅改约
                            data = {"bookStatue": '8', 'country': '法国'}

                            response = await asyncio.to_thread(requests.post, url, data=data, headers=headers)
                            data_dict = json.loads(response.text)
                        if gg_search % 3 == 2:
                            # //仅下载
                            data = {"bookStatue": '5', 'country': '法国'}

                            response = await asyncio.to_thread(requests.post, url, data=data, headers=headers)
                            data_dict = json.loads(response.text)
                        if gg_search % 3 == 1:
                            # //仅填表
                            data = {"bookStatue": '7', 'country': '法国'}

                            response = await asyncio.to_thread(requests.post, url, data=data, headers=headers)
                            data_dict = json.loads(response.text)

                except BaseException as e:
                    print(e)

                id = data_dict['id']
                retry_arr.append(id)
                bookStatue = data_dict['bookStatue']
                if bookStatue == 7:
                    forNum = 1
                else:
                    forNum = 3
                for i in range(forNum):
                    if id in retry_arr:
                        print(f'正在处理id: {id} 第: {i} 次执行')
                        if i > 0:
                            data = {"id": id}
                            response = await asyncio.to_thread(requests.post, url, data=data, headers=headers)
                            data_dict = json.loads(response.text)

                        await self.main(data_dict)
                        if id in retry_arr:
                            # sl = (i + 1) * 200
                            sl = 5
                            time.sleep(sl)

                    else:
                        break
                if id in retry_arr:
                    retry_arr.remove(id)
            except BaseException as e:
                print(e)
                # await asyncio.sleep(180)
            await asyncio.sleep(60)


if __name__ == '__main__':
    dealwithForm = DealWithForm()
    asyncio.run(dealwithForm.dealForm())