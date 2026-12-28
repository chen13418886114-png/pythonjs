import asyncio
from playwright.async_api import async_playwright, Page
import os
import random
import datetime
import base64
import requests
import json
from VisaTools import VisaTools
tagList = []
tagKeyNum = 0
answer_dict = {

    "What is your mother's maiden name?": '123',
    'What is the name of the road/street you grew up on?': '456',
    'Where did you meet your spouse?': '789'

}
async def __init__(self):
    tagList = VisaTools.get_browser()


async def fill_application_details(page, post_city="GUANGZHOU", target_class="B2"):
    # ==========================================
    # 1. 匹配【签证类型】 (Visa Type)
    # ==========================================
    visa_type_label = ""
    if target_type in ["非移民", "非移民签证", "Nonimmigrant", "NIV"]:
        visa_type_label = "Nonimmigrant Visa"
    elif target_type in ["移民", "移民签证", "Immigrant", "IV"]:
        visa_type_label = "Immigrant Visa"
    else:
        print(f"❌ 未知签证类型输入: {target_type}")
        return

    print(f"✅ 匹配到签证类型: {visa_type_label}")
    await page.select_option('#atlas_visatype', label=visa_type_label)
    await asyncio.sleep(1.5)  # 等待领事馆列表加载

    # (此处省略选择领事馆的代码: await page.select_option('#atlas_post', label='Beijing'))
    # await asyncio.sleep(1.5)
    post_label = ""
    if target_post in ["北京", "Beijing", "PEK", "bj"]:
        post_label = "Beijing"

    elif target_post in ["广州", "Guangzhou", "CAN", "gz"]:
        post_label = "Guangzhou"

    elif target_post in ["上海", "Shanghai", "PVG", "SHA", "sh"]:
        post_label = "Shanghai"

    elif target_post in ["沈阳", "Shenyang", "SHE", "sy"]:
        post_label = "Shenyang"

    else:
        print(f"❌ 未知的面试地点输入: {target_post}")
        return

    # ==========================================
    # 2. 匹配【签证类别】 (Visa Category) - 以非移民为例
    # ==========================================
    visa_category_label = ""
    if target_category in ["商务", "旅游", "探亲", "B1", "B2", "B1/B2", "Business", "Tourism"]:
        visa_category_label = "Business/Tourism"

    elif target_category in ["学生", "访问学者", "F", "M", "J", "F1", "J1", "Student", "Exchange"]:
        # 注意：这里的文字必须和网页下拉框里显示的英文一模一样（包括括号和空格）
        visa_category_label = "Students or Exchange Visitors (F, M, J)"

    elif target_category in ["工作", "临时工作", "H", "L", "O", "P", "Q", "R", "H1B", "L1"]:
        visa_category_label = "Temporary Workers (H, L, O, P, Q, R)"

    elif target_category in ["过境", "船员", "机组人员", "C", "D", "C1/D", "Transit", "Crew"]:
        visa_category_label = "Transit/Ship Crew (C, D)"

    elif target_category in ["记者", "传媒", "I"]:
        visa_category_label = "Journalist and Media (I)"

    else:
        print(f"❌ 未知签证类别输入: {target_category}")
        return

    print(f"✅ 匹配到签证类别: {visa_category_label}")
    await page.select_option('#atlas_visacategory', label=visa_category_label)
    await asyncio.sleep(1.5)  # 等待具体签证种类加载

    visa_category_label = ""

    if target_category in ["商务", "旅游", "探亲", "B", "Business", "Tourism"]:
        category_label = f"{post_city.upper()} All Others"
        print(f"选择签证类别: {category_label}")
        await page.select_option('#atlas_visacategory', label=category_label)

    elif target_category in ["学生", "访问学者", "F", "M", "J", "Student", "Exchange"]:
        # 严格对应源码: <option>Students and Exchange Visitors (F, M, J)</option>
        visa_category_label = "Students and Exchange Visitors (F, M, J)"

    elif target_category in ["工作", "临时工作", "H", "L", "O", "P", "Q", "R"]:
        # 严格对应源码: <option>Temporary Workers (H, L, O, P, Q, R)</option>
        visa_category_label = "Temporary Workers (H, L, O, P, Q, R)"

    elif target_category in ["船员", "过境", "C", "D", "Crew", "Transit"]:
        # 严格对应源码: <option>Crew</option> 或 <option>Crew Visas</option>
        # 这里尽量用模糊匹配或者精确匹配
        visa_category_label = "Crew"

    elif target_category in ["记者", "其他", "I", "Journalist"]:
        # 严格对应源码: <option>Journalist, petition based, and all other visas</option>
        visa_category_label = "Journalist, petition based, and all other visas"

    else:
        print(f"❌ 未知签证类别输入: {target_category}")
        return
    visa_class_label = target_class.upper()  # 确保转为大写以匹配网页

    print(f"✅ 准备选择签证种类: {visa_class_label}")
    try:
        await page.select_option('#atlas_visaclass', label=visa_class_label)
        await asyncio.sleep(1)
    except Exception as e:
        print(f"❌ 选择具体签证种类失败，可能是上一步类别选错了，或者该领馆暂不办理此签证。")


async def fill_applicant_details(page):
    # ==========================================
    # 核心逻辑：自动处理 JavaScript confirm 弹窗
    # ==========================================
    async def handle_dialog(dialog):
        print(f"检测到网页弹窗: {dialog.message}")
        # 自动点击“确认 / 确定”
        await dialog.accept()
        print("已自动点击确认。")

    # 绑定弹窗监听器
    page.on("dialog", handle_dialog)



    print("等待表单加载...")
    # 等待具体地址输入框出现
    await page.wait_for_selector('#atlas_mailing_street', state='visible')
    # 1. 填写出生国家
    print("正在选择出生国家...")
    await page.select_option('#atlas_pob_country', label='China')

    # ---------------------------------------------------------
    # 1. 填写邮寄地址 (Mailing Address)
    # ---------------------------------------------------------
    print("正在填写邮寄地址...")
    await page.fill('#atlas_mailing_street', '2430 TAIFUGUANGCHANG')  # 具体地址
    await page.fill('#atlas_mailing_city', 'SHENZHEN')  # 邮寄城市
    await page.fill('#atlas_mailing_state', 'GUANGDONG')  # 省份
    await page.fill('#atlas_mailing_postal_code', '518000')  # 邮政编码

    # ---------------------------------------------------------
    # 2. 填写护照详细信息 (Passport Details)
    # ---------------------------------------------------------
    print("正在填写护照详细信息...")
    await page.fill('#atlas_passport_number', 'EM2345678')  # 护照号码

    # 签发日 (格式通常为 YYYY/M/D 或 YYYY/MM/DD)
    await page.fill('#atlas_passport_issuance_date_datepicker_description', '2020/01/01')

    await page.fill('#atlas_passport_place_of_issue', 'Beijing')  # 签发地

    # 护照到期日
    await page.fill('#atlas_passport_expiration_date_datepicker_description', '2030/01/01')


    # 准备你的生日数据
    dob = "1991/11/26"  # 请替换为实际生日

    # 使用 JS 强制赋值，并触发 'change' 事件让网页系统识别到数据的改变
    await page.evaluate(f'''() => {{
        const dateInput = document.getElementById('atlas_birthdate_datepicker_description');
        dateInput.value = '{dob}';

        // 触发 onChange 事件，模拟用户输入完毕，这是非常关键的一步
        dateInput.dispatchEvent(new Event('change', {{ bubbles: true }}));
    }}''')

    print("生日日期已成功通过 JS 注入！")

    # ---------------------------------------------------------
    # 3. 选择国籍 (Nationality)
    # ---------------------------------------------------------
    print("正在选择国籍...")
    # 使用肉眼可见的文本(label)进行匹配选择，例如选择 "China"
    await page.select_option('#atlas_nationality', label='China')

    # （可选）如果有手机号码和身份证输入框，也需在此处填写
    await page.fill('#atlas_mobile_phone', '13800138000')
    await page.fill('#atlas_national_id', '445121199111265613')

    # ---------------------------------------------------------
    # 4. 点击提交按钮
    # ---------------------------------------------------------
    print("准备提交表单...")

    # HTML中原始的 #InsertButton 被 JS 隐藏了，JS 动态生成了一个 value="Submit" 的按钮
    # 我们定位这个动态生成并可见的 Submit 按钮进行点击
    submit_btn = page.locator('input.btn-atlas-submit').filter(has_text='Submit')
    # 如果通过文本没找到，退而求其次点击可见的那个提交按钮
    if await submit_btn.count() == 0:
        submit_btn = page.locator('.btn-atlas-submit:visible').first

    await submit_btn.click()
    await asyncio.sleep(1)
    await check_error(page)
    print("表单已提交！")






async def navigate_visa_dashboard(page):
    print("正在等待控制台主页加载...")

    # 等待侧边栏容器加载出来
    await page.wait_for_selector('#atlas-sidebar', state='visible')

    # 由于页面的 JavaScript (`getNavigationLinks` 或 `sessionStorage` 逻辑) 会在加载后动态改变菜单
    # 我们稍微等待一下网络请求完成或给个短暂的硬等待，确保 JS 渲染完毕
    await page.wait_for_load_state('networkidle')
    # 或者使用 await asyncio.sleep(2) 作为简单替代

    print("正在查找可用的主要操作入口...")

    # 尝试寻找并点击 "Schedule Appointment" (动态生成的 admin_link)
    try:
        # 缩短超时时间，因为它可能不存在
        admin_link = await page.wait_for_selector('#start_application', state='visible', timeout=3000)
        if admin_link:
            print("找到 'Schedule Appointment' 按钮，准备点击...")
            await admin_link.click()
    except BaseException as e:
        print(e)
        print("未找到 'Schedule Appointment'，尝试查找 '开始申请'...")

        # 如果找不到 admin_link，则尝试寻找默认的 "开始申请" (start_application)
        try:
            start_btn = await page.wait_for_selector('#continue_application', state='visible', timeout=3000)
            if start_btn:
                print("找到 '开始申请' 按钮，准备点击...")
                await start_btn.click()
        except TimeoutError:
            print("未能找到预期的主菜单按钮，请检查页面状态或使用其他选择器。")

    # 等待页面跳转

    print("跳转操作已触发。")

    # 停留几秒钟以便观察运行结果
    await asyncio.sleep(1)
    await check_error(page)


async def update_profile(page):
    print("等待个人资料表单加载...")
    # 等待联系邮箱输入框加载出来，证明表单已就绪
    await page.wait_for_selector('#atlas_emailaddress1', state='visible')

    # ---------------------------------------------------------
    # 1. 填写 Contact Email (联系邮箱)
    # ---------------------------------------------------------
    contact_email = "chen13418886554@163.com"  # 替换为您的实际邮箱
    print(f"正在填写联系邮箱: {contact_email}")
    await page.fill('#atlas_emailaddress1', contact_email)

    # ---------------------------------------------------------
    # 2. 选择 Preferred Language (首选语言)
    # ---------------------------------------------------------
    print("正在选择首选语言: 中文(中国)...")
    # Playwright 支持通过 label (可见文本) 或 value (内部值) 来选择下拉框
    # 在您的 HTML 中，中文的选项是 <option value="b505409c...">中文(中国)</option>
    await page.select_option('#adx_preferredlanguageid', label='中文(中国)')
    # 如果您想选英语，可以改成: label='English'

    # ---------------------------------------------------------
    # 3. 选择 Country (国家)
    # ---------------------------------------------------------
    print("正在选择国家: China...")
    # 在您的 HTML 中，中国的选项是 <option value="b1c8e4e6...">China</option>
    await page.select_option('#atlas_country', label='China')

    # ---------------------------------------------------------
    # 4. 点击 Submit (提交) 按钮
    # ---------------------------------------------------------
    print("正在点击 Submit 提交按钮...")
    await page.click('#UpdateButton')
    #
    # # 等待提交后的页面加载或状态变化 (根据实际跳转情况调整)
    # await page.wait_for_load_state('networkidle')

    print("个人资料更新操作完成！")


async def accept_privacy_policy(page):
    print("等待条款和条件页面加载...")
    # 等待复选框元素加载并可见
    # HTML 对应: <input id="terms-conditions-confirmation" type="checkbox" ...>
    await page.wait_for_selector('#terms-conditions-confirmation', state='visible')

    print("正在勾选 '我已阅读并理解...' 复选框...")
    # check() 方法会自动处理复选框的状态，确保它被勾选
    await page.check('#terms-conditions-confirmation')

    print("正在点击 'Continue' 按钮...")
    # HTML 对应: <input type="submit" id="submit-agreement" ...>
    # 注意：Playwright 的 click() 方法默认会等待元素变为可点击状态 (即 disabled 属性被移除)
    await page.click('#submit-agreement')

    # 等待页面跳转或网络请求完成
    # await page.wait_for_load_state('networkidle')

    print("条款同意操作完成！")

    # 停留几秒钟以便观察结果
    await asyncio.sleep(5)

async def fill_security_questions(page):
    # 假设您已经通过其他代码导航到了该页面，我们等待表单加载完成
    print("等待安全问题表单加载...")
    q1_element = page.locator('.attrEntry').filter(has_text="Security Question 1*").locator('p.textInParagraph')

    await q1_element.wait_for(state='visible', timeout=30000)

    # ---------------------------------------------------------
    # 根据您提供的 HTML 分析：
    # 用户名: qiangli2026052415
    # 问题 1 (kbq2aReadOnly): What is the name of the road/street you grew up on?
    # 问题 2 (kbq3ReadOnly): Where did you meet your spouse?
    # ---------------------------------------------------------

    # 填写问题 1 的答案
    # 定位器: input#kba2_response

    q1_element = page.locator('.attrEntry').filter(has_text="Security Question 1*").locator('p.textInParagraph')
    question_1 = await q1_element.inner_text()
    answer_1 = answer_dict[question_1]  # 请替换为您的实际答案
    input_1_locator = page.locator('li:has(label:has-text("Security Question 1*")) + li input')


    await input_1_locator.fill(answer_1)


    # 填写问题 2 的答案
    # 定位器: input#kba3_response
    q2_element = page.locator('.attrEntry').filter(has_text="Security Question 2*").locator('p.textInParagraph')
    question_2 = await q2_element.inner_text()
    answer_2 = answer_dict[question_2]  # 请替换为您的实际答案
    input_2_locator = page.locator('li:has(label:has-text("Security Question 2*")) + li input')

    await input_2_locator.fill(answer_2)

    # 点击 Continue (继续) 按钮
    # 定位器: button#continue
    print("点击 Continue 按钮...")
    await page.click('#continue')



    print("操作完成。")

    # 停留几秒钟以便观察结果
    await asyncio.sleep(1)
    await check_error(page)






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

    # 方案 A：通过特定文本判断（最直观）
    is_timeout_error = await page.locator('text="Error code 524"').is_visible()

    # 方案 B：通过 Cloudflare 错误页的特有外层 ID 判断
    is_cf_error = await page.locator('#cf-error-details').is_visible()

    if is_timeout_error or is_cf_error:
        print("糟糕！遇到 Cloudflare 524 服务器超时错误。")
        await page.reload()
        print("等待 10 秒后刷新页面重试...")
        await asyncio.sleep(10)

    else:
        print("页面正常加载，继续执行...")

    return False  # 页面正常，没有报错
# ==========================================
# 模块 1：注册与登录 (Registration & Login)
# ==========================================
async def module_login(page, username , password):
    refrsh_flag = False
    q1_element = page.locator('.attrEntry').filter(has_text="Security Question 1*").locator('p.textInParagraph')
    for i in range(10):
        try:
            # 2. 等待表单元素加载完成
            if i >= 2:
                try:
                    await q1_element.wait_for(state='visible', timeout=3000)
                    print("登录成功！")
                    break
                except Exception:
                    pass


            await page.wait_for_selector('#signInName', timeout=15000)

            # 3. 填写用户名和密码
            print("正在输入账号和密码...")
            await page.fill('#signInName', username)
            await page.fill('#password', password)

            login_opt = None
            captcha_element = page.locator('#captchaImage')
            refresh_btn = page.locator('#captchaRefreshImage')
            if await captcha_element.is_visible():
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
            await asyncio.sleep(1)

            await page.click('#continue')
            await asyncio.sleep(3)
            # 7. 等待页面跳转或验证登录结果
            try:
                await check_error(page)
                await q1_element.wait_for(state='visible', timeout=15000)
                print("登录成功！")
                break
            except Exception as e:
                refrsh_flag = True
                error_msg = await page.locator('#claimVerificationServerError').inner_text()
                print(f"登录失败，页面提示: {error_msg}")

        except Exception as e:
            print(e)
            refrsh_flag = True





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
            block_msg = page.locator("text='Sorry, you have been blocked'").first
            if await block_msg.is_visible():
                print("🚫 遭到 CF 终极拦截 (Block)，正在强制刷新页面自救...")
                await page.reload()
                await asyncio.sleep(2)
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
        await asyncio.sleep(10)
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


async def accept_privacy_policy_new(page):
    print("等待条款和条件页面加载...")

    # 1. 定位第一个复选框（Privacy Act Notice）并等待其可见[cite: 3]
    privacy_checkbox = page.locator('#privacy-act-visual')
    await privacy_checkbox.wait_for(state='visible', timeout=15000)

    print("正在勾选 'Privacy Act Notice' 复选框...")
    # 使用 check() 方法，它会自动触发页面的 change 事件[cite: 3]
    await privacy_checkbox.check()

    print("正在勾选 'Confidentiality Statement' 复选框...")
    # 2. 定位并勾选第二个复选框（Confidentiality Statement）[cite: 3]
    await page.locator('#confidentiality-agreement').check()

    print("正在等待 'Continue' 按钮变为可用状态并点击...")
    # 3. 点击 Continue 按钮[cite: 3]
    # Playwright 的 click() 机制会自动等待按钮的 disabled 属性被移除后再执行点击
    await page.locator('#submit-agreement').click()

    print("条款同意操作完成，等待页面跳转...")
    # 可根据实际情况替换为更严谨的等待逻辑，如 await page.wait_for_url(...)
    await asyncio.sleep(2)

# ==========================================
# 主流程调度器 (Main Orchestrator)
# ==========================================
async def main():


    url = 'http://47.113.118.10/us/us/getONe1'

    data = {"bookStatue": '6', 'country': '美国'}
    headers = {'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
    response = await asyncio.to_thread(requests.post, url, data=data, headers=headers)

    print(response.text)
    data_dict = json.loads(response.text)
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

    async with async_playwright() as p:
        # 1. 启动 Chromium 浏览器实例
        browser = await p.chromium.launch(
            headless=False,
            # proxy=proxy_config,  # 如果要用代理，取消这里的注释
            args=["--disable-blink-features=AutomationControlled", "--start-maximized"]
        )

        # 2. 创建纯净的无痕上下文 (Incognito Context)
        context = await browser.new_context(

            no_viewport=True
            # viewport={
            #     'width': random.randint(1910, 1920),
            #     'height': random.randint(1070, 1080)
            # }
        )

        # 3. 注入反检测脚本
        await context.add_init_script(
            "Object.defineProperty(navigator, 'webdriver', {get: () => undefined})"
        )

        # 4. 在无痕上下文中打开新页面
        page = await context.new_page()

        try:
            opera_state = 3

            await module_init(page)
            await check_error(page)
            if opera_state == 1:
                await module_register(page, user_data_1)
            if opera_state == 2:
                # 依序调用各个模块，将 page 对象传递进去
                await module_login(page, 'qiangli2026052415', 'Visa1288@')

                await fill_security_questions(page)
                # 同意因私
                await accept_privacy_policy(page)
                await update_profile(page)
                await navigate_visa_dashboard(page)
                await fill_applicant_details(page)
            if opera_state == 3:
                # 依序调用各个模块，将 page 对象传递进去
                await module_login(page, 'qiangli2026052415', 'Visa1288@')

                await fill_security_questions(page)



                # await accept_privacy_policy_new(page)
                await navigate_visa_dashboard(page)
                await fill_applicant_details(page)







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