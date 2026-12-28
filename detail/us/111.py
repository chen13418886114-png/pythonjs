import asyncio
from playwright.async_api import async_playwright, Page
import os
import random
import base64
from VisaTools import VisaTools
tagList = []
tagKeyNum = 0

async def __init__(self):
    tagList = VisaTools.get_browser()

async def check_error(page):
    """
    检查页面是否遭遇了 500 内部服务器错误，如果是，则自动刷新恢复。
    """
    try:
        # 使用 get_by_text 模糊匹配页面上的核心报错关键词
        error_locator = page.get_by_text("internal server error has occurred", exact=False)

        # 使用极短的超时时间快速看一眼，没有就立刻跳过，不影响正常流程
        if await error_locator.is_visible(timeout=1000):
            print("⚠️ 遭遇签证网站服务器内部崩溃 (Internal Server Error)！")
            print("🔄 正在尝试刷新页面以恢复...")

            # 强制刷新页面
            await page.reload()
            # 给服务器一点喘息和重新渲染的时间
            await asyncio.sleep(5)
            return True  # 返回 True 表示确实碰到了错误并进行了处理

    except Exception:
        pass
    # 4. CF 防御机制检测
    await asyncio.sleep(1)
    block_msg = page.locator("text='Sorry, you have been blocked'").first
    if await block_msg.is_visible():
        print("🚫 遭到 CF 终极拦截 (Block)，正在强制刷新页面自救...")
        await page.reload()
        await asyncio.sleep(2)

    # 5. Cloudflare 虚拟排队室等待逻辑
    if await page.locator("#waitTime").is_visible():
        while True:
            if not await page.locator("#waitTime").is_visible():
                await asyncio.sleep(3)
                if not await page.locator("#waitTime").is_visible():
                    print("✅ 排队结束，准备进入正式页面！")
                    break
            print("⏳ 仍在排队中...")
            await asyncio.sleep(10)
    error_waiting_locator = page.locator('img[alt="processing-image"]')
    # 判断是否出现了这个等待室页面
    if await error_waiting_locator.is_visible():
        print("⚠️ 检测到并发超载等待室 (429 Error)！")

        while True:
            # 如果元素不可见了，进行二次确认
            if not await error_waiting_locator.is_visible():
                await asyncio.sleep(3)
                if not await error_waiting_locator.is_visible():
                    print("✅ 成功脱离等待室，准备进入正式页面！")
                    break

            print("⏳ 仍在异常等待室中...")
            await asyncio.sleep(10)

    return False  # 页面正常，没有报错
# ==========================================
# 模块 1：注册与登录 (Registration & Login)
# ==========================================
async def module_login(page, username , password):
    refrsh_flag = False
    for i in range(10):
        try:
            # 2. 等待表单元素加载完成
            await page.wait_for_selector('#signInName', timeout=15000)

            # 3. 填写用户名和密码
            print("正在输入账号和密码...")
            await page.fill('#signInName', username)
            await page.fill('#password', password)

            login_opt = None
            captcha_element = page.locator('#captchaImage')
            refresh_btn = page.locator('#captchaRefreshImage')
            for i in range(10):
                if refrsh_flag:
                    refrsh_flag = False

                    # 1. 修正定位器：直接定位 button 元素


                    try:
                        await refresh_btn.wait_for(state="attached", timeout=3000)
                        # 【终极必杀技】：用 JS 强行穿透触发点击事件
                        await refresh_btn.evaluate("node => node.click()")


                        # 3. 修正等待时间：只需给新验证码图片 1.5 ~ 2 秒的下载和渲染时间即可
                        await asyncio.sleep(5)

                    except Exception as e:
                        print(f"⏩ 点击刷新验证码失败，原因: {e}")


                # 4. 处理图片验证码 (Captcha)
                await captcha_element.wait_for(state="visible", timeout=5000)

                # 2. 等待真实图像数据渲染完毕 (自然宽度 > 0)
                await page.wait_for_function(
                    "document.querySelector('#captchaImage').naturalWidth > 0",
                    timeout=5000
                )

                # 给浏览器 0.5 秒钟的缓冲时间
                await asyncio.sleep(0.5)

                # ==========================================
                # 【终极必杀技】：用 JS Canvas 直接从内存中提取图片像素，彻底抛弃 screenshot()
                # ==========================================
                img_base64 = await page.evaluate("""() => {
                                        const img = document.querySelector('#captchaImage');
                                        // 创建一个同等大小的内存画板
                                        const canvas = document.createElement('canvas');
                                        canvas.width = img.naturalWidth;
                                        canvas.height = img.naturalHeight;
                                        // 把图片画到画板上
                                        const ctx = canvas.getContext('2d');
                                        ctx.drawImage(img, 0, 0);
                                        // 导出为 base64 字符串并去掉前缀
                                        return canvas.toDataURL('image/png').split(',')[1];
                                    }""")

                # 将 base64 数据解码并保存到本地
                img_bytes = base64.b64decode(img_base64)
                captcha_path = 'captcha_temp.png'
                with open(captcha_path, 'wb') as f:
                    f.write(img_bytes)

                print(f"📸 验证码已通过内存无损提取并保存至 {captcha_path}")

                login_opt = VisaTools.pass_pick(captcha_path)
                if login_opt is None or len(login_opt) != 5:

                    try:
                        await refresh_btn.wait_for(state="attached", timeout=3000)
                        # 【终极必杀技】：用 JS 强行穿透触发点击事件
                        await refresh_btn.evaluate("node => node.click()")

                        # 3. 修正等待时间：只需给新验证码图片 1.5 ~ 2 秒的下载和渲染时间即可
                        await asyncio.sleep(5)

                    except Exception as e:
                        print(f"⏩ 点击刷新验证码失败，原因: {e}")

                else:
                    break

            # 5. 填写验证码
            await page.fill('#extension_atlasCaptchaResponse', login_opt)

            # 6. 点击 "Sign In" 登录按钮
            print("提交登录信息...")
            await page.click('#continue')

            # 7. 等待页面跳转或验证登录结果
            try:

                await page.wait_for_navigation(timeout=15000)
                print("登录成功！")
                break
            except Exception as e:
                refrsh_flag = True
                error_msg = await page.locator('#claimVerificationServerError').inner_text()
                print(f"登录失败，页面提示: {error_msg}")

        except Exception as e:
            print(e)





# ==========================================
# 模块 2：填写表单 (Form Filling)
# ==========================================
async def module_fill_form(page: Page, location: str):
    """负责处理签证类型选择、地点选择以及其他表单信息的填写"""
    print("--- [模块2: 填写表单] 开始 ---")

    # 点击进入申请流程
    await page.locator('a:has-text("安排面谈时间")').click()

    # 选择面谈地点 (处理下拉菜单)
    print(f"选择面谈地点: {location}")
    await page.wait_for_selector('select#location')
    await page.select_option('select#location', value=location)

    # 选择签证类型 (处理单选框)
    print("选择签证类型...")
    await page.locator('input#visa_type_b1b2').check()

    # 这里可以继续添加同行人信息填写、护照信息确认等逻辑
    # ...

    # 点击下一步进入日历页面
    await page.locator('button:has-text("下一步")').click()
    print("表单填写完成，准备进入日历页面。\n")


async def human_click(locator):
    """
    拟人化点击：先将鼠标滑动到元素上，稍微停顿，然后按下和松开之间加入随机延迟
    """
    await locator.wait_for(state="visible", timeout=10000)
    # 模拟鼠标移动到元素上方
    await locator.hover()
    # 模拟人类看到目标后的反应时间
    await asyncio.sleep(random.uniform(0.1, 0.4))
    # 点击，并在按下和抬起鼠标之间加入 50ms - 150ms 的随机延迟
    await locator.click(delay=random.randint(50, 150))


async def human_type(locator, text):
    """
    拟人化输入：先点击聚焦，然后逐字输入，每个字符间隔随机时间，偶尔加入思考停顿
    """
    await locator.wait_for(state="visible", timeout=10000)
    await human_click(locator)  # 先点击聚焦输入框
    await asyncio.sleep(random.uniform(0.1, 0.3))

    for char in text:
        # 每个字符输入间隔 50ms 到 200ms
        await locator.type(char, delay=random.randint(5, 6))
        # 模拟人类打字时偶尔的停顿思考 (10% 的概率停顿 0.2~0.5秒)
        if random.random() < 0.10:
            await asyncio.sleep(random.uniform(0.2, 0.5))


async def random_sleep(min_s=0.5, max_s=1.5):
    """加入随机的“呼吸”时间"""
    await asyncio.sleep(random.uniform(min_s, max_s))


async def pass_cf(page):
    print('进入cf')
    for gg in range(50):
        try:
            # 1. 判断是否已经成功进入目标页面
            if await page.locator('#signInName').is_visible():
                print("✅ 成功脱离 CF 盾，进入目标页面！")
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

        except Exception as e:
            # 【关键修复 4】不要吃掉错误！把报错打印出来，这是你能排查“为什么不点”的唯一线索
            print(f"❌ 处理 CF 盾时发生异常: {e}")

        # 每次大循环间隔，不要刷太快
        await asyncio.sleep(random.uniform(1.5, 3.0))

    print("❌ 过盾超时失败！")
    return False


# ==========================================
# 改造后的主流程模块
async def scroll_and_click(locator):
    """
    等待元素可见，将页面滚动到该元素位置，强制停留 0.5 秒后执行点击
    """
    await locator.wait_for(state="visible", timeout=10000)
    # Playwright 内置方法：自动滚动页面直到元素出现在视野中
    await locator.scroll_into_view_if_needed()
    # 强制停留 0.5 秒
    await asyncio.sleep(0.5)
    # 点击元素
    await locator.click()

async def module_init(page: Page):
    for i in range(10):
        # 1. 访问首页
        await page.goto("https://www.ustraveldocs.com/cn/en/nonimmigrant-visa", wait_until="domcontentloaded",
                        timeout=60000)

        # 2. 检测并关闭“重要通知”弹窗
        print("🔎 正在检测是否存在 'Important notices' 弹窗...")
        # 加上 .first 防报错
        close_btn = page.locator('button.usa-dialog__close').first
        try:
            await close_btn.wait_for(state="visible", timeout=8000)
            # 使用自定义的滚动点击函数
            await scroll_and_click(close_btn)
            print("✅ 已成功关闭通知弹窗！")
            # 等待黑色的遮罩层消失，防止挡住后面的按钮
            await page.locator('.usa-dialog-overlay').wait_for(state="hidden", timeout=5000)
        except Exception:
            print("⏩ 未检测到通知弹窗，继续执行下一步。")

        # 3. 点击进入签证系统登录页
        print("🖱️ 准备点击签证系统入口...")
        await scroll_and_click(page.locator('#acs-login'))

        await check_error(page)
        await asyncio.sleep(2)
        await pass_cf(page)
        await asyncio.sleep(2)
        await check_error(page)

        current_url = page.url
        if 'atlasauth.b2clogin.com/' in current_url:
            break
        else:
            print("到达登录界面")



# ==========================================
# 主流程：注册新用户
# ==========================================
async def module_register(page: Page, user_data: dict):


    # 6. 进入正式注册阶段
    print("--- [模块: 注册新用户] 开始 ---")
    await scroll_and_click(page.locator('#signup'))

    # 7. 填写账号密码信息 (全速 fill)
    print("正在填写账号和密码...")
    await page.locator('#signInName').wait_for(state="visible", timeout=10000)

    await page.locator('#signInName').fill(user_data['username'])
    await page.locator('#newPassword').fill(user_data['password'])
    await page.locator('#reenterPassword').fill(user_data['password'])

    # 8. 处理邮箱及发送验证码流程
    print("正在输入邮箱并发送验证码...")
    await page.locator('#email').fill(user_data['email'])
    await scroll_and_click(page.locator('#email_ver_but_send'))
    await asyncio.sleep(10)
    opt = None
    for i in range(10):
        opt = VisaTools.get_opt(user_data['email'], user_data['email_pwd'])
        if opt:
            break
        else:
            await asyncio.sleep(10)

    if not opt:
        raise RuntimeError("❌ 未能获取到邮箱验证码，注册流程终止")

    try:
        # 直接填入验证码
        await page.locator('#email_ver_input').fill(opt)

        # 滚动并点击“验证”按钮
        await scroll_and_click(page.locator('#email_ver_but_verify'))

        # 检查系统是否判定验证码正确
        await page.wait_for_function(
            "document.getElementById('email_success') && document.getElementById('email_success').style.display !== 'none'",
            timeout=15000
        )
        print("✅ 邮箱验证成功！继续填写后续表单...")

    except Exception:
        print("❌ 邮箱验证超时或验证码错误，请检查！")
        raise
    # =====================================================

    # 9. 填写个人姓名信息
    print("正在填写个人姓名...")
    await page.locator('#givenName').fill(user_data['first_name'])
    await page.locator('#surname').fill(user_data['last_name'])

    # 10. 填写安全问题及答案
    print("正在选择并填写安全问题...")
    # sq1 = '您母亲的姓氏是什么?'
    # sq2 = '您成长的道路/街道叫称是什么?'
    # sq3 = '您在哪里遇见您的配偶?'
    sq1 = "What is your mother's maiden name?"
    sq2 = "What is the name of the road/street you grew up on?"
    sq3 = "Where did you meet your spouse?"


    # 安全问题 1
    await page.select_option('#extension_kbq1', label=sq1)
    await page.locator('#extension_kba1').fill('123')

    # 安全问题 2
    await page.select_option('#extension_kbq2', label=sq2)
    await page.locator('#extension_kba2').fill('456')

    # 安全问题 3
    await page.select_option('#extension_kbq3', label=sq3)
    await page.locator('#extension_kba3').fill('789')

    # 11. 提交注册表单
    print("所有信息填写完毕，准备点击创建按钮...")

    # await scroll_and_click(page.locator('#continue'))  # 调试阶段建议先注释掉，确认无误后再放开

    print("👉 'Create' 按钮点击指令已准备就绪。")
    print("--- [模块: 注册新用户] 结束 ---")
# ==========================================
# 模块 3：预约时间 (Scheduling)
# ==========================================
async def module_schedule_appointment(page: Page):
    """负责监控日历、寻找可用日期并确认预约"""
    print("--- [模块3: 预约时间] 开始 ---")

    print("正在加载日历数据...")
    # 等待可用日期元素出现
    try:
        await page.wait_for_selector('.calendar-available-day', timeout=15000)

        available_days = await page.locator('.calendar-available-day').all()
        if available_days:
            print(f"发现 {len(available_days)} 个可用日期！试图点击第一个...")
            await available_days[0].click()

            # 等待并选择具体的时间段
            await page.wait_for_selector('.time-slot')
            await page.locator('.time-slot').first.click()

            # [危险操作] 提交预约。测试阶段建议注释掉最后这一步
            # await page.locator('button:has-text("确认预约")').click()
            print("已选中日期和时间！(确认按钮暂未点击)")
        else:
            print("当前月份没有可用日期。")
            # 这里可以扩展逻辑：点击“下个月”按钮继续寻找

    except Exception as e:
        print("未能在规定时间内找到可用日期，或页面结构发生变化。")
    print("预约模块执行完毕。\n")


# ==========================================
# 主流程调度器 (Main Orchestrator)
# ==========================================
async def main():
    import datetime
    # 1. 提前定义名和姓
    first_name = 'Qiang'
    last_name = 'Li'

    # 2. 获取当天的日期并格式化（例如：20260521）
    # %Y 代表四位年份，%m 代表两位月份，%d 代表两位日期
    current_time_str = datetime.datetime.now().strftime("%Y%m%d%H")

    # 3. 拼接生成 username，并使用 .lower() 转换为全小写
    generated_username = f"{first_name}{last_name}{current_time_str}".lower()

    # 4. 生成最终的数据字典
    user_data_1 = {
        'username': generated_username,  # 动态生成的登录账号: qiangli20260521
        'password': 'Visa1288@',  # 登录密码
        'email': 'chen13418886191@163.com',  # 接收验证码的邮箱
        'email_pwd': 'PHPJAGWVTDDUBQFR',
        'first_name': first_name,  # 名字
        'last_name': last_name,  # 姓氏
        'opera_state': 2,
        'book_state': 2
    }
    print(f"生成的动态账号为: {user_data_1['username']}")
    # tagList = VisaTools.get_browser()
    # portNum = 19320
    #
    #
    # tKey = tagList[0]
    #
    #
    # # ==========================================
    # # 1. 代理获取与变量初始化
    # # ==========================================
    #
    #
    # visa_url = "https://www.ustraveldocs.com/cn/en/nonimmigrant-visa"
    # visa_url = VisaTools.update_browser(tKey, None, None)
    # # ==========================================
    # # 2. 启动底层指纹浏览器并准备接管
    # # ==========================================
    # # 这一步是你系统真正打开浏览器的核心动作
    # result = VisaTools.create_browser(tKey, portNum)
    # await asyncio.sleep(5)
    #
    # cdp_url = f"http://127.0.0.1:{portNum}"
    # token = None
    # cf_cookie = None
    # clientsource = None
    #
    # # ==========================================
    # # 3. Playwright 接管与自动化操作
    # # ==========================================
    # # 注意：使用指纹浏览器时，通常不再需要额外引入 Stealth
    # async with async_playwright() as p:
    #     user_dir = os.path.join(os.getcwd(), f"us_active_profile")
    #     print(f"🔗 正在通过 CDP 接管指纹浏览器: {cdp_url}")
    #
    #     # ❌ 修改 1：连接浏览器是一个耗时网络操作，必须 await
    #     browser = await p.chromium.connect_over_cdp(cdp_url)
    #
    #     # 获取 context（这个是属性，不需要 await）
    #     context = browser.contexts[0]
    #
    #     # ❌ 修改 2：注入初始脚本是异步操作，必须 await
    #     await context.add_init_script(
    #         "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")
    #
    #     # ❌ 修改 3：新建页面也是异步操作，后面的 new_page() 必须 await
    #     page = context.pages[0] if context.pages else await context.new_page()
    #     try:
    #         opera_state = 2
    #
    #         await module_init(page)
    #         if opera_state == 1:
    #             await module_register(page, user_data_1)
    #         if opera_state == 2:
    #             # 依序调用各个模块，将 page 对象传递进去
    #             await module_login(page, 'qiangli2026052415', 'Visa1288@')
    #
    #         await module_fill_form(page, location="Beijing")
    #
    #         await module_schedule_appointment(page)
    #
    #         print("所有自动化流程执行完毕。保留浏览器窗口 5 分钟供人工检查...")
    #         await asyncio.sleep(300)
    #
    #     except Exception as e:
    #         print(f"\n[致命错误] 脚本执行中断: {e}")
    #         print("保留浏览器窗口以供排查...")
    #         await asyncio.sleep(300)
    #
    #     finally:
    #         print("正在关闭浏览器...")
    #         if context:
    #             await context.close()





    async with async_playwright() as p:
        # 必须使用有头模式
        user_dir = os.path.join(os.getcwd(), f"us_active_profile")
        context = await p.chromium.launch_persistent_context(
            user_dir,
            headless=False,
            # proxy=proxy_config,  # 🌟 将代理绑定到当前上下文生命周期
            args=[
                "--disable-blink-features=AutomationControlled",
                # "--window-position=-3000,-3000"
                # "--window-position=0,0"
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
            opera_state = 2

            await module_init(page)
            if opera_state == 1:
                await module_register(page, user_data_1)
            if opera_state == 2:
                # 依序调用各个模块，将 page 对象传递进去
                await module_login(page, 'qiangli2026052415', 'Visa1288@')


            await module_fill_form(page, location="Beijing")

            await module_schedule_appointment(page)

            print("所有自动化流程执行完毕。保留浏览器窗口 5 分钟供人工检查...")
            await asyncio.sleep(300)

        except Exception as e:
            print(f"\n[致命错误] 脚本执行中断: {e}")
            print("保留浏览器窗口以供排查...")
            await asyncio.sleep(300)

        finally:
            print("正在关闭浏览器...")
            if context:
                await context.close()


if __name__ == "__main__":
    asyncio.run(main())