from DrissionPage import ChromiumPage, ChromiumOptions
import requests

import random
import string
import traceback
from porxClass import porxClass
from VisaTools import VisaTools
from playwright.sync_api import sync_playwright

auto = porxClass()
from getWite import getWite

getWite = getWite()
import os
import time
import base64
import json
from thirdParty import thirdParty

thirdParty = thirdParty()
import itertools

from datetime import datetime

# 1. 定义 20 个连续或指定的端口
portList = [19301, 11303, 19303, 19304, 19305, 19306, 19307, 19308, 19309, 19310,
            19311, 19312, 19313, 19314, 19315, 19316, 19317, 19318, 19319, 19320]
send_day_arr = []
send_day_time_dict = {}
# 2. 创建迭代器（一定要放在循环外面，这样它才会记住当前取到了哪个位置）
port_cycler = itertools.cycle(portList)

need_add_rule = ['深圳_shenzhen', '广州_guangzhou', '杭州_hangzhou', '南京_nanjing', '上海_shanghai', '福州_fuzhou',
                 '成都_chengdu', '长沙_changsha']
token = 'asp_1f55e11a34cad2a862a34546f594e1a1bc6b797c4a9b6818'
tagList = []

city_dict = {
    '武汉': 'Wuhan',
    '上海': 'Shanghai',
    '杭州': 'Hangzhou',
    '深圳': 'Shenzhen',
    '北京': 'Beijing',
    '广州': 'Guangzhou',
    '昆明': 'Kunming',
    '济南': 'Jinan',
    '福州': 'Fuzhou',
    '沈阳': 'Shenyang',
    '西安': 'Xian',
    '重庆': 'Chongqing',
    '南京': 'Nanjing',
    '成都': 'Chengdu',
    '长沙': 'Changsha'
}
retry_arr = []

currunt_pox = None


def created_account(page, account, email_pwd, data_dict, mobilePhone):
    # 1. 通过模糊文本定位到该提示信息

    oks = page.eles('t:button@tx():Ok')
    for ok in oks:
        try:
            ok.click()
            time.sleep(1)
            break
        except BaseException as e:
            traceback.print_exc()

    time.sleep(1)
    target_ele = page.ele('text:Please submit your visa application at least 15 days', timeout=5)
    try:
        if target_ele:
            # 2. 【修改这里】使用 parent() 向上查找到该弹窗的最外层容器（modal-content）
            modal_container = target_ele.parent('.modal-content')

            # 3. 在该容器内找关闭按钮并点击
            modal_container.ele('.btn-close').click()

            print("窗口已关闭")
        else:
            print("未找到该文本对应的窗口")
    except BaseException as e:
        print(e)

    print('进入注册逻辑')
    if page.ele('t:a@tx():Create an account'):
        print('点击了Create an account')
        page.ele('t:a@tx():Create an account').click()

    if page.ele('@href:RegisterUser'):
        try:
            page.ele('@href:RegisterUser').click()
        except BaseException as e:
            print(e)

    btn_success = page.eles('.btn btn-success btn-block', timeout=40)
    for bs in btn_success:
        try:
            bs.click()
            time.sleep(1)
            break
        except BaseException as e:
            traceback.print_exc()
    btn_success = page.eles('.btn btn-success', timeout=40)
    for bs in btn_success:
        try:
            bs.click()
            time.sleep(1)
            break
        except BaseException as e:
            traceback.print_exc()
    page.ele('@title=Please Enter SurName').input('CHEN')
    time.sleep(1)
    page.ele('@title=Please Enter First Name').input('CHEN')
    page.ele('@title=Please Enter First Name').input('CHEN')
    page.ele('#LastName').input('CHEN')
    page.ele('#DateOfBirth').input('1991-11-11')
    passport_n = data_dict['password1']
    passport_n = passport_n[:-1] + random.choice(string.ascii_uppercase)
    page.ele('#ppNo').input(passport_n)
    # 1. 定位到这个日期输入框
    issue_date_input = page.ele('#PassportIssueDate')

    # 2. 准备你要填入的日期字符串 (格式必须和网页默认格式完全一致，比如 YYYY-MM-DD)
    target_date = "2026-04-08"

    # 3. 杀招一：使用 JS 绕过只读限制，直接把值塞到底层属性里
    issue_date_input.run_js(f'this.value="{target_date}";')

    # 4. 杀招二：触发 'change' 事件 (极其重要！)
    # 因为 BLS 用的是 Kendo UI 框架，如果你只改了值而不通知框架，
    # 等你点提交按钮时，系统还会以为这个框是空的。必须用 JS 喊一句“我改好了！”
    issue_date_input.run_js('this.dispatchEvent(new Event("change", { bubbles: true }));')

    # 1. 定位到这个日期输入框
    issue_date_input = page.ele('#PassportExpiryDate')

    # 2. 准备你要填入的日期字符串 (格式必须和网页默认格式完全一致，比如 YYYY-MM-DD)
    target_date = "2036-04-07"

    # 3. 杀招一：使用 JS 绕过只读限制，直接把值塞到底层属性里
    issue_date_input.run_js(f'this.value="{target_date}";')

    # 4. 杀招二：触发 'change' 事件 (极其重要！)
    # 因为 BLS 用的是 Kendo UI 框架，如果你只改了值而不通知框架，
    # 等你点提交按钮时，系统还会以为这个框是空的。必须用 JS 喊一句“我改好了！”
    issue_date_input.run_js('this.dispatchEvent(new Event("change", { bubbles: true }));')

    time.sleep(4)
    page.ele('#PassportType').parent().click()
    time.sleep(1)
    scrollers = page.eles('.k-list-scroller')

    for scr in scrollers:

        try:
            loc = scr.rect.location
            scr.ele('text=Ordinary Passport').click()
            break
        except BaseException as e:
            traceback.print_exc()
    time.sleep(4)
    page.ele('#PassportType').parent().click()
    time.sleep(1)
    scrollers = page.eles('.k-list-scroller')

    for scr in scrollers:

        try:
            loc = scr.rect.location
            scr.ele('text=Ordinary Passport').click()
            break
        except BaseException as e:
            traceback.print_exc()

    time.sleep(1)
    page.ele('#IssuePlace').input('GUANGDONG')
    time.sleep(1)
    page.ele('#CountryOfResidence').parent().click()
    time.sleep(1)
    # # 1. 先定位这个滚动区域元素（此时不关心它是否可见）
    scrollers = page.eles('.k-list-scroller')

    for scr in scrollers:

        try:
            loc = scr.rect.location
            scr.ele('text=China').click()
            break
        except BaseException as e:
            traceback.print_exc()

    page.ele('#Mobile').input(mobilePhone)
    page.ele('#Email').input(account)
    page.ele('#btnVerify').click()
    time.sleep(1)
    res_t = VisaTools.pass_pick(page, 2)
    if res_t == '429':
        return
    page.ele('#btnGenerate').click()
    time.sleep(1)

    time.sleep(1)
    opt = None
    time.sleep(10)
    for i in range(10):
        opt = VisaTools.get_opt(account, email_pwd, 2)
        if opt:
            break
        else:
            time.sleep(10)
    if opt is None:
        thirdParty.saveFrStatusText(data_dict['id'], '无法获取验证码')
        return 'err'

    oks = page.eles('t:button@tx():Ok')
    for ok in oks:
        try:
            ok.click()
            time.sleep(1)
            break
        except BaseException as e:
            traceback.print_exc()
    page.ele('#EmailOtp').input(opt)

    page.ele('#btnSubmit').click()
    time.sleep(6)
    if page.ele('.validation-summary text-danger mb-3 validation-summary-valid'):
        err = page.ele('.validation-summary text-danger mb-3 validation-summary-valid').text
        if len(err) > 3:
            thirdParty.saveFrStatusText(data_dict['id'], err)
            print(f'注册失败，{err}')
            return 'err'

    print(1)


def get_log(page, account):
    page.ele('t:button@tx():Ok', timeout=40).click()
    time.sleep(1)
    target_ele = page.ele('text:Please submit your visa application at least 15 days', timeout=5)
    try:
        if target_ele:
            # 2. 【修改这里】使用 parent() 向上查找到该弹窗的最外层容器（modal-content）
            modal_container = target_ele.parent('.modal-content')

            # 3. 在该容器内找关闭按钮并点击
            modal_container.ele('.btn-close').click()

            print("窗口已关闭")
        else:
            print("未找到该文本对应的窗口")
    except BaseException as e:
        print(e)
    time.sleep(3)

    locLoges = page.eles('.form-control entry-disabled')
    for locLoge in locLoges:

        try:
            loc = locLoge.rect.location
            print('locLoge', locLoge)
            locLoge.clear()
            time.sleep(1)
            locLoge.input(account)
            time.sleep(1)
            page.ele('#btnVerify').click()

            break
        except BaseException as e:
            traceback.print_exc()


def fill_kendo_date(page, ele_id, target_date):
    # 1. 定位到这个日期输入框
    if page.ele(f'#{ele_id}', timeout=1):
        issue_date_input = page.ele(f'#{ele_id}')

        # 2. 准备你要填入的日期字符串 (格式必须和网页默认格式完全一致，比如 YYYY-MM-DD)

        # 3. 杀招一：使用 JS 绕过只读限制，直接把值塞到底层属性里
        issue_date_input.run_js(f'this.value="{target_date}";')

        # 4. 杀招二：触发 'change' 事件 (极其重要！)
        # 因为 BLS 用的是 Kendo UI 框架，如果你只改了值而不通知框架，
        # 等你点提交按钮时，系统还会以为这个框是空的。必须用 JS 喊一句“我改好了！”
        issue_date_input.run_js('this.dispatchEvent(new Event("change", { bubbles: true }));')


def select_kendo_dropdown(page, ele_id, target_text):
    """
    终极增强版：对付带搜索框的 Kendo 下拉列表
    """
    try:
        if page.ele(f'#{ele_id}', timeout=1):
            # 1. 强制点击该隐藏 input 的外壳，展开下拉菜单
            page.ele(f'#{ele_id}').parent().click(by_js=True)
            time.sleep(0.8)  # 等待下拉动画完全展开（带搜索框的渲染较慢）

            # 2. 🌟 核心杀招：放弃位置定位，改用可见性定位！
            # .k-list-container 是 Kendo 弹出层的专用 class，加上 :displayed 确保只抓当前弹出的那一个
            active_popups = page.eles('.k-list-scroller')
            gp = None
            for gp in active_popups:
                try:
                    loc = gp.rect.location

                    break
                except BaseException as e:
                    traceback.print_exc()

            # 3. 在当前这个可见的弹窗内部，精准寻找包含目标文字的选项并点击
            # (有些 Kendo 选项是 li 标签，我们限定在弹窗内部找文本，绝对不会找歪)
            target_item = gp.ele(f'text:{target_text}', timeout=3)
            target_item.click(by_js=True)

            print(f"✔️ 下拉框 {ele_id} 已成功选择: {target_text}")
            time.sleep(0.3)



    except Exception as e:
        print(f"❌ 下拉框 {ele_id} 选择 [{target_text}] 失败: {e}")


def pass_choose_visa_type_sec(page, data_dict):
    time.sleep(1)
    print('进入第二次预约流程 (试错排除法)')

    time.sleep(3)
    visa_type = data_dict['type']
    travel_purpose_index = {
        '商务': "Business/Professional Training",
        '旅游': "Tourism",
        '探亲': "Visiting family or friends",
        3: "Transit(for seamen)",
        '文化': "Cultural reasons",
        '学习': "Study"
    }
    visa_type = travel_purpose_index.get(visa_type, "Tourism")

    visa_center = data_dict['center']
    visa_center = str(visa_center).split('_')[0]
    visa_center = city_dict.get(visa_center, visa_center)

    isAcceptVip = data_dict.get('isAcceptVip', 0)
    if isAcceptVip == 1:
        visa_Vip = 'Prime Time'
    else:
        visa_Vip = 'Normal'

    # 这是我们要按顺序选出的 4 个终极目标
    target_selections = ["Schengen Visa", visa_type, visa_center, visa_Vip]

    # 🌟 修复 1：记忆数组必须放在所有循环的最外面！
    # 这里改用记录“索引(0,1,2,3)”的方式，比记录元素对象更稳（防元素失效）
    use_index_arr = []

    for j in range(6):
        haveArr = []
        useArr = []
        # 只要找到了 4 个，说明全部选完了，直接结束任务！
        if len(use_index_arr) >= 4:
            print("✅ 4个选项全部填写完毕！")
            break
        dropdowns = page.eles('.k-input')

        for dropdown in dropdowns:
            try:
                loc = dropdown.rect.location
                print(dropdown.text)
                if dropdown.text == '--Select--':
                    haveArr.append(dropdown)

            except BaseException as e:
                traceback.print_exc()
        print(f"🌟 找到 {len(haveArr)} 个下拉框")
        # 遍历当前屏幕上可见的下拉框
        for ha in haveArr:

            try:
                if ha in useArr:
                    continue

                ha.click()
                time.sleep(1)
                scrollers = page.eles('.k-list-scroller')
                locLoge_flag = False

                for locLoge in scrollers:

                    try:
                        loc = locLoge.rect.location
                        for target_selection in target_selections:
                            # if target_selection.text == 'Prime Time':
                            #     in_flag = False
                            if locLoge.ele(f'text={target_selection}', timeout=0.5):
                                locLoge.ele(f'text={target_selection}').click()
                                locLoge_flag = True
                                useArr.append(ha)
                                break
                        if locLoge_flag:
                            break


                    except BaseException as e:
                        traceback.print_exc()

                else:
                    ha.click()
                    time.sleep(1)
            except BaseException as e:
                traceback.print_exc()
        if len(useArr) >= 4:
            break
    time.sleep(2)
    print("⏳ 准备点击 Submit...")
    submit_btn = page.ele('@onclick=return OnSubmitVisaType();')
    if submit_btn:
        submit_btn.scroll.to_see(center=True)
        submit_btn.click()

    time.sleep(5)


def book_date_beijing(page, account, email_pwd, data_dict, mobilePhone):
    print('北京分支')
    locLoges = page.eles('.btn btn-success', timeout=10)
    for locLoge in locLoges:

        try:
            loc = locLoge.rect.location
            print('locLoge', locLoge)
            locLoge.click()
            break
        except BaseException as e:
            traceback.print_exc()
    if not page.ele('.k-dropdown-wrap k-state-default', timeout=1):
        page.get('https://spain.blscn.cn/CHN/appointment/newappointment')
        time.sleep(5)
        locLoges = page.eles('.btn btn-success')
        for locLoge in locLoges:

            try:
                loc = locLoge.rect.location
                print('locLoge', locLoge)
                locLoge.click()
                break
            except BaseException as e:
                traceback.print_exc()

    if page.ele('.alert alert-success text-center', timeout=1):
        if 'Thank you for accepting the data protection information' in page.ele(
                '.alert alert-success text-center').text:

            for i in range(10):
                url_ac = VisaTools.get_consent_link(account, email_pwd)

                if url_ac:

                    print(f"正在使用 Playwright 访问 Consent 链接: {url_ac}")

                    # 启动 playwright
                    with sync_playwright() as p:
                        # headless=True 表示后台静默运行，如果你想看它的执行过程可以改为 False
                        browser = p.chromium.launch(
                            headless=True,
                            args=['--ignore-certificate-errors']  # 核心：忽略证书错误
                        )

                        # 创建上下文，进一步忽略 HTTPS 拦截，并伪装成正常浏览器
                        context = browser.new_context(
                            ignore_https_errors=True,
                            user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
                        )

                        pw_page = context.new_page()

                        try:
                            # 访问你的 url_ac，设置合理的超时时间
                            pw_page.goto(url_ac, wait_until="commit", timeout=30000)

                            # 等待 5 秒，确保 SendGrid 追踪链接能够完全跳转并让后端登记状态
                            pw_page.wait_for_timeout(5000)
                            print("Consent 链接访问并跳转完成！")
                            break

                        except Exception as e:
                            print(f"Playwright 访问链接时出现异常: {e}")

                        finally:
                            browser.close()

                else:
                    time.sleep(10)
        page.get('https://spain.blscn.cn/CHN/appointment/newappointment')
        time.sleep(5)
        locLoges = page.eles('.btn btn-success')
        for locLoge in locLoges:

            try:
                loc = locLoge.rect.location
                print('locLoge', locLoge)
                locLoge.click()
                break
            except BaseException as e:
                traceback.print_exc()

    for i in range(1):
        pass_choose_visa_type_sec(page, data_dict)
        if data_dict['center'] in need_add_rule:
            if page.ele('.:main-div-container'):
                break
            elif page.ele('.btn btn-primary'):
                if page.ele('.btn btn-primary').text == 'Click Here To Complete Application Form':
                    page.ele('.btn btn-primary').click()
                    fill_out_form(page, account, email_pwd, data_dict, mobilePhone)
                    # 预约界面
                    time.sleep(3)
                    page.get('https://spain.blscn.cn/CHN/appointment/newappointment')
                    time.sleep(3)
                    locLoges = page.eles('.btn btn-success')
                    for locLoge in locLoges:

                        try:
                            loc = locLoge.rect.location
                            print('locLoge', locLoge)
                            locLoge.click()
                            break
                        except BaseException as e:
                            traceback.print_exc()


            else:
                time.sleep(3)
                page.refresh()
                continue
        else:
            if page.eles('.k-icon k-i-calendar'):
                break
            elif page.ele('.btn btn-primary'):
                if page.ele('.btn btn-primary').text == 'Click Here To Complete Application Form':
                    page.ele('.btn btn-primary').click()
                    fill_out_form(page, account, email_pwd, data_dict, mobilePhone)
                    # 预约界面
                    time.sleep(3)
                    page.get('https://spain.blscn.cn/CHN/appointment/newappointment')
                    time.sleep(3)
                    locLoges = page.eles('.btn btn-success')
                    for locLoge in locLoges:

                        try:
                            loc = locLoge.rect.location
                            print('locLoge', locLoge)
                            locLoge.click()
                            break
                        except BaseException as e:
                            traceback.print_exc()


            else:
                time.sleep(3)
                page.refresh()
                continue
    if data_dict['center'] in need_add_rule:
        res_t = VisaTools.pass_pick(page, 3)
        if res_t == '429':
            return
    if page.ele('.col-12 alert alert-danger', timeout=2):
        if 'Appointment slots are not available' in page.ele('.col-12 alert alert-danger').text:
            thirdParty.saveFrErr(data_dict['id'], '目前还没放位')
            if data_dict['id'] in retry_arr:
                retry_arr.remove(data_dict['id'])
            return

    time.sleep(1)
    if not page.eles('.k-icon k-i-calendar', timeout=5):
        locLoges = page.eles('.btn btn-success')
        for locLoge in locLoges:

            try:
                loc = locLoge.rect.location
                locLoge.click()
                break
            except BaseException as e:
                traceback.print_exc()
    bookDatetimeStart = data_dict['bookDatetimeStart']
    bookDatetimeEnd = data_dict['bookDatetimeEnd']
    book_date_str, book_time_str = '', ''
    date_array, time_slot_array = VisaTools.gender_date_tiem(bookDatetimeStart, bookDatetimeEnd)
    send_day_arr.clear()
    send_day_time_dict.clear()
    center_name = data_dict['center'].split('_')[0] + '-' + '西班牙'
    bookStatue = data_dict['bookStatue']
    for i in range(len(time_slot_array)):
        resp_tex = get_date_time(page, date_array, time_slot_array)
        if bookStatue == 4:
            continue
        if resp_tex == 'data_err':
            print('ip过期，稍后会自动重试')
            thirdParty.saveFrErr(data_dict['id'], 'ip过期，稍后会自动重试')

            try:
                thirdParty.sendSpainView(center_name, send_day_arr, send_day_time_dict, data_dict['createBy'])

            except BaseException as e:
                traceback.print_exc()
            return
        if resp_tex == 'date_err':
            print('对应日期没有位置')
            if data_dict['id'] in retry_arr:
                retry_arr.remove(data_dict['id'])
            thirdParty.saveFrErr(data_dict['id'], '对应日期没有位置')
            applicationName = data_dict['application1']
            userName = data_dict['createBy']
            thirdParty.sendNoticeErr(applicationName, userName, '对应日期没有位置')
            try:
                thirdParty.sendSpainView(center_name, send_day_arr, send_day_time_dict, data_dict['createBy'])

            except BaseException as e:
                traceback.print_exc()

            break
        if len(resp_tex) > 11:
            book_date_str, book_time_str = resp_tex.split(',')
            break
        else:
            if resp_tex in date_array:
                print('对应时间段没有位置')
                date_array.remove(resp_tex)
                if len(date_array) == 0:
                    print('对应时间段没有位置')
                    if data_dict['id'] in retry_arr:
                        retry_arr.remove(data_dict['id'])
                    thirdParty.saveFrErr(data_dict['id'], '对应时间段没有位置')
                    applicationName = data_dict['application1']
                    userName = data_dict['createBy']
                    thirdParty.sendNoticeErr(applicationName, userName, '对应时间段没有位置')
                    try:
                        thirdParty.sendSpainView(center_name, send_day_arr, send_day_time_dict, data_dict['createBy'])

                    except BaseException as e:
                        traceback.print_exc()
                    break
        time.sleep(1)

    if data_dict['id'] in retry_arr:
        retry_arr.remove(data_dict['id'])
    try:
        thirdParty.sendSpainView(center_name, send_day_arr, send_day_time_dict, data_dict['createBy'])

    except BaseException as e:
        traceback.print_exc()

    if data_dict['id'] in retry_arr:
        retry_arr.remove(data_dict['id'])
    if bookStatue == 4:
        return
    startTime = data_dict['startTime']
    endTime = data_dict['endTime']
    time.sleep(5)

    IntendedDateOfDepartures = page.eles('#IntendedDateOfDeparture')
    for locLoge in IntendedDateOfDepartures:

        try:
            loc = locLoge.rect.location
            # 3. 杀招一：使用 JS 绕过只读限制，直接把值塞到底层属性里
            locLoge.run_js(f'this.value="{startTime}";')

            # 4. 杀招二：触发 'change' 事件 (极其重要！)
            # 因为 BLS 用的是 Kendo UI 框架，如果你只改了值而不通知框架，
            # 等你点提交按钮时，系统还会以为这个框是空的。必须用 JS 喊一句“我改好了！”
            locLoge.run_js('this.dispatchEvent(new Event("change", { bubbles: true }));')

            break
        except BaseException as e:
            traceback.print_exc()

    IntendedDateOfArrivals = page.eles('#IntendedDateOfArrival')
    for locLoge in IntendedDateOfArrivals:

        try:
            loc = locLoge.rect.location
            # 3. 杀招一：使用 JS 绕过只读限制，直接把值塞到底层属性里
            locLoge.run_js(f'this.value="{endTime}";')

            # 4. 杀招二：触发 'change' 事件 (极其重要！)
            # 因为 BLS 用的是 Kendo UI 框架，如果你只改了值而不通知框架，
            # 等你点提交按钮时，系统还会以为这个框是空的。必须用 JS 喊一句“我改好了！”
            locLoge.run_js('this.dispatchEvent(new Event("change", { bubbles: true }));')

            break
        except BaseException as e:
            traceback.print_exc()
    calendars = page.eles('.k-icon k-i-calendar')
    for locLoge in calendars:

        try:
            loc = locLoge.rect.location
            # 3. 杀招一：使用 JS 绕过只读限制，直接把值塞到底层属性里
            locLoge.click()
            time.sleep(1)
        except BaseException as e:
            traceback.print_exc()
    time.sleep(2)
    page.ele('.rdo-applicant').click()
    time.sleep(2)
    page.ele('.rdo-applicant').click()
    time.sleep(2)
    page.ele('@onclick=return OnSubmitSlotSelection();').click()
    time.sleep(10)

    for i in range(6):
        time.sleep(2)
        try:
            scrollers = page.eles('.btn btn-default', timeout=1)
            for locLoge in scrollers:

                try:
                    loc = locLoge.rect.location
                    locLoge.click()
                    break
                except BaseException as e:
                    traceback.print_exc()
        except BaseException as e:
            traceback.print_exc()

    time.sleep(5)
    onclicks = page.eles('@onclick=OnTotalAmountConfirmation()')
    for calendar in onclicks:
        try:
            loc = calendar.rect.location
            calendar.click()
            time.sleep(3)
        except BaseException as e:
            traceback.print_exc()
    if page.ele('#payConfirm'):
        page.ele('#payConfirm').click()

    time.sleep(5)
    # 2. 只需要判断一次文件夹路径 (project_dir 必须只到文件夹级别)
    current_dir = os.path.dirname(os.path.abspath(__file__))
    project_dir = os.path.join(current_dir, 'down')

    # 💡 强壮性优化：如果这个文件夹还不存在，让代码自动建一个，防止报错
    os.makedirs(project_dir, exist_ok=True)
    download_pdf(page, data_dict, book_time_str, book_date_str, project_dir)


def get_date_time(page, date_array, time_slot_array):
    # result = check_proxy_ip(currunt_pox)
    # print(f"代理测试结果: {result}")

    # if result:
    #     print('存活中')
    # else:
    #     return 'data_err'

    css_str = 'css:span:not([aria-controls="IntendedDateOfDeparture_dateview"]):not([aria-controls="IntendedDateOfArrival_dateview"]) > span.k-icon.k-i-calendar'

    issue_date_inputs = page.eles(css_str)

    print(f"共找到符合条件的日历图标: {len(issue_date_inputs)} 个")
    current_da = ''
    hava_date_arr = []
    final_date_str = ''
    for locLoge in issue_date_inputs:
        try:
            loc = locLoge.rect.location
            # 2. 准备你要填入的日期字符串 (格式必须和网页默认格式完全一致，比如 YYYY-MM-DD)
            locLoge.click()
            time.sleep(1)
            btn = page.ele('button[data-bs-dismiss="modal"]:contains(Ok)', timeout=2)
            if btn:
                btn.click()

            time.sleep(1)

            select_flage = True
            for i in range(2):
                if select_flage:
                    if i == 1:
                        page.ele('.k-icon k-i-arrow-60-right').click()
                        time.sleep(2)

                date_texts = page.eles('.k-link')
                bad_date_arr_class = ['k-state-disabled k-weekend', 'k-other-month k-state-disabled',
                                      'k-other-month k-state-disabled k-weekend',
                                      'k-state-disabled']

                for date_text in date_texts:
                    d_t = None
                    if date_text.parent().attr('class') not in bad_date_arr_class:

                        try:
                            # 1. 解析原始字符串: %A=星期, %B=月份全拼, %d=日, %Y=年
                            dt = datetime.strptime(date_text.attr('title'), "%A, %B %d, %Y")

                            # 2. 转换成目标格式: %Y-%m-%d -> 2026-04-05
                            hava_date_arr.append(dt.strftime("%Y-%m-%d"))
                            d_t = dt.strftime("%Y-%m-%d")
                            send_day_arr.append(d_t)
                        except ValueError as e:
                            print(f"日期解析错误: {date_text.attr('title')} -> {e}")
                        if d_t in date_array:
                            current_da = d_t
                            select_flage = False
                            final_date_str = d_t
                            date_text.click()
                            time.sleep(3)
                            if page.eles('.btn btn-success', timeout=2):
                                locLoges = page.eles('.btn btn-success')
                                for locLoge in locLoges:

                                    try:
                                        loc = locLoge.rect.location
                                        print('locLoge', locLoge)
                                        locLoge.click()
                                        break
                                    except BaseException as e:
                                        traceback.print_exc()
                            break
            if select_flage:
                return 'date_err'
            break
        except BaseException as e:
            traceback.print_exc()

    print(hava_date_arr)
    time.sleep(10)
    dropdowns = page.eles('.k-input')
    haveArr = []
    for dropdown in dropdowns:
        try:
            loc = dropdown.rect.location
            print(dropdown.text)
            if dropdown.text == '--Select--':
                haveArr.append(dropdown)

        except BaseException as e:
            traceback.print_exc()

    book_time_str = ''
    state_time_flag = False
    send_time_arr = []
    get_time_ele = None
    for dropdown in haveArr:
        try:
            loc = dropdown.rect.location
            dropdown.click()
            get_time_ele = dropdown
            time.sleep(5)
            scrollers = page.eles('.k-list-scroller')
            for locLoge in scrollers:

                try:
                    loc = locLoge.rect.location
                    # 支持最晚的时间开始预约
                    # t_ts = locLoge.eles('.:slot-item')[::-1]
                    t_ts = locLoge.eles('.:slot-item')
                    random.shuffle(t_ts)

                    for t_t in t_ts:

                        print(t_t.text)
                        if t_t.attr('class') == 'slot-item bg-success':
                            send_time_arr.append(t_t.text)
                            if t_t.text in time_slot_array:
                                book_time_str = t_t.text
                                t_t.click()
                                state_time_flag = True
                                time.sleep(3)
                                if page.eles('.btn btn-success', timeout=2):
                                    locLoges = page.eles('.btn btn-success')
                                    for locLoge in locLoges:

                                        try:
                                            loc = locLoge.rect.location
                                            print('locLoge', locLoge)
                                            locLoge.click()
                                            break
                                        except BaseException as e:
                                            traceback.print_exc()
                                break
                except BaseException as e:
                    traceback.print_exc()
            break
        except BaseException as e:
            traceback.print_exc()
    send_day_time_dict[current_da] = send_time_arr
    if state_time_flag:
        return final_date_str + ',' + book_time_str

    else:
        get_time_ele.click()
        time.sleep(3)
        return final_date_str


def book_date(page, account, email_pwd, data_dict, mobilePhone):
    print('深圳分支')
    locLoges = page.eles('.btn btn-success', timeout=15)
    for locLoge in locLoges:

        try:
            loc = locLoge.rect.location
            print('locLoge', locLoge)
            locLoge.click()
            break
        except BaseException as e:
            traceback.print_exc()
    if not page.ele('.k-dropdown-wrap k-state-default', timeout=1):
        page.get('https://spain.blscn.cn/CHN/appointment/newappointment')
        time.sleep(5)
        locLoges = page.eles('.btn btn-success')
        for locLoge in locLoges:

            try:
                loc = locLoge.rect.location
                print('locLoge', locLoge)
                locLoge.click()
                break
            except BaseException as e:
                traceback.print_exc()

    if page.ele('.alert alert-success text-center', timeout=1):
        if 'Thank you for accepting the data protection information' in page.ele(
                '.alert alert-success text-center').text:
            for i in range(10):
                url_ac = VisaTools.get_consent_link(account, email_pwd)
                if url_ac:
                    print(f"正在使用 Playwright 访问 Consent 链接: {url_ac}")

                    # 启动 playwright
                    with sync_playwright() as p:
                        # headless=True 表示后台静默运行，如果你想看它的执行过程可以改为 False
                        browser = p.chromium.launch(
                            headless=True,
                            args=['--ignore-certificate-errors']  # 核心：忽略证书错误
                        )

                        # 创建上下文，进一步忽略 HTTPS 拦截，并伪装成正常浏览器
                        context = browser.new_context(
                            ignore_https_errors=True,
                            user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
                        )

                        pw_page = context.new_page()

                        try:
                            # 访问你的 url_ac，设置合理的超时时间
                            pw_page.goto(url_ac, wait_until="commit", timeout=30000)

                            # 等待 5 秒，确保 SendGrid 追踪链接能够完全跳转并让后端登记状态
                            pw_page.wait_for_timeout(5000)
                            print("Consent 链接访问并跳转完成！")
                            break

                        except Exception as e:
                            print(f"Playwright 访问链接时出现异常: {e}")

                        finally:
                            browser.close()

                else:
                    time.sleep(10)
        page.get('https://spain.blscn.cn/CHN/appointment/newappointment')
        time.sleep(5)
        locLoges = page.eles('.btn btn-success')
        for locLoge in locLoges:

            try:
                loc = locLoge.rect.location
                print('locLoge', locLoge)
                locLoge.click()
                break
            except BaseException as e:
                traceback.print_exc()
    for i in range(1):
        pass_choose_visa_type_sec(page, data_dict)
        if data_dict['center'] in need_add_rule:
            if page.ele('.:main-div-container'):
                break
            elif page.ele('.btn btn-primary'):
                if page.ele('.btn btn-primary').text == 'Click Here To Complete Application Form':
                    page.ele('.btn btn-primary').click()
                    fill_out_form(page, account, email_pwd, data_dict, mobilePhone)
                    # 预约界面
                    time.sleep(3)
                    page.get('https://spain.blscn.cn/CHN/appointment/newappointment')
                    time.sleep(3)
                    locLoges = page.eles('.btn btn-success')
                    for locLoge in locLoges:

                        try:
                            loc = locLoge.rect.location
                            print('locLoge', locLoge)
                            locLoge.click()
                            break
                        except BaseException as e:
                            traceback.print_exc()
            else:
                time.sleep(3)
                page.refresh()
                continue
        else:
            if page.eles('.k-icon k-i-calendar'):
                break
            elif page.ele('.btn btn-primary'):
                if page.ele('.btn btn-primary').text == 'Click Here To Complete Application Form':
                    page.ele('.btn btn-primary').click()
                    fill_out_form(page, account, email_pwd, data_dict, mobilePhone)
                    # 预约界面
                    time.sleep(3)
                    page.get('https://spain.blscn.cn/CHN/appointment/newappointment')
                    time.sleep(3)
                    locLoges = page.eles('.btn btn-success')
                    for locLoge in locLoges:

                        try:
                            loc = locLoge.rect.location
                            print('locLoge', locLoge)
                            locLoge.click()
                            break
                        except BaseException as e:
                            traceback.print_exc()


            else:
                time.sleep(3)
                page.refresh()
                continue

    if data_dict['center'] in need_add_rule:
        res_t = VisaTools.pass_pick(page, 3)
        if res_t == '429':
            return
        if page.ele('.col-12 alert alert-danger', timeout=1):
            if 'Appointment slots are not available' in page.ele('.col-12 alert alert-danger').text:
                thirdParty.saveFrErr(data_dict['id'], '目前还没放位')
                if data_dict['id'] in retry_arr:
                    retry_arr.remove(data_dict['id'])
                return

    container = page.ele('.:main-div-container', timeout=1)
    if container:
        print("网络卡顿了")
        return
    if not page.eles('.k-icon k-i-calendar', timeout=1):
        locLoges = page.eles('.btn btn-success')
        for locLoge in locLoges:

            try:
                loc = locLoge.rect.location
                print('locLoge', locLoge)
                locLoge.click()
                break
            except BaseException as e:
                traceback.print_exc()
    bookDatetimeStart = data_dict['bookDatetimeStart']
    bookDatetimeEnd = data_dict['bookDatetimeEnd']
    book_date_str, book_time_str = '', ''
    date_array, time_slot_array = VisaTools.gender_date_tiem(bookDatetimeStart, bookDatetimeEnd)
    send_day_arr.clear()
    send_day_time_dict.clear()
    center_name = data_dict['center'].split('_')[0] + '-' + '西班牙'
    for i in range(len(date_array)):
        resp_tex = get_date_time(page, date_array, time_slot_array)
        if resp_tex == 'data_err':
            print('ip过期，稍后会自动重试')
            thirdParty.saveFrErr(data_dict['id'], 'ip过期，稍后会自动重试')
            try:
                thirdParty.sendSpainView(center_name, send_day_arr, send_day_time_dict, data_dict['createBy'])

            except BaseException as e:
                traceback.print_exc()
            return
        if resp_tex == 'date_err':
            print('对应日期没有位置')
            if data_dict['id'] in retry_arr:
                retry_arr.remove(data_dict['id'])
            thirdParty.saveFrErr(data_dict['id'], '对应日期没有位置')
            applicationName = data_dict['application1']
            userName = data_dict['createBy']
            thirdParty.sendNoticeErr(applicationName, userName, '对应日期没有位置')
            try:
                thirdParty.sendSpainView(center_name, send_day_arr, send_day_time_dict, data_dict['createBy'])

            except BaseException as e:
                traceback.print_exc()
            return
        if len(resp_tex) > 11:
            book_date_str, book_time_str = resp_tex.split(',')
            break
        else:
            if resp_tex in date_array:
                print('对应时间段没有位置')
                date_array.remove(resp_tex)
                if len(date_array) == 0:
                    if data_dict['id'] in retry_arr:
                        retry_arr.remove(data_dict['id'])
                    print('对应日期没有位置')
                    thirdParty.saveFrErr(data_dict['id'], '对应日期没有位置')
                    applicationName = data_dict['application1']
                    userName = data_dict['createBy']
                    thirdParty.sendNoticeErr(applicationName, userName, '对应日期没有位置')
                    try:
                        thirdParty.sendSpainView(center_name, send_day_arr, send_day_time_dict, data_dict['createBy'])

                    except BaseException as e:
                        traceback.print_exc()
                    return

        time.sleep(1)

    try:
        thirdParty.sendSpainView(center_name, send_day_arr, send_day_time_dict, data_dict['createBy'])

    except BaseException as e:
        traceback.print_exc()
    if data_dict['id'] in retry_arr:
        retry_arr.remove(data_dict['id'])
    time.sleep(5)
    page.ele('@onclick=return OnSubmitSlotSelection();').click()

    time.sleep(10)
    # page.scroll.to_bottom()
    try:
        if page.ele('@onclick=return onTermsAgree();', timeout=30):
            page.ele('@onclick=return onTermsAgree();').click()


    except BaseException as e:
        traceback.print_exc()
    time.sleep(3)

    time.sleep(1)
    file_input = page.ele('#uploadfile-1')
    pickUrl1 = data_dict['pickUrl1']
    # 1. 动态获取当前所在目录
    current_dir = os.path.dirname(os.path.abspath(__file__))

    # 2. 只需要判断一次文件夹路径 (project_dir 必须只到文件夹级别)
    project_dir = os.path.join(current_dir, 'down')

    # 💡 强壮性优化：如果这个文件夹还不存在，让代码自动建一个，防止报错
    os.makedirs(project_dir, exist_ok=True)

    # 3. 拼接出原图的下载路径
    photo_path = os.path.join(project_dir, '1.jpg')

    # 🌟 核心破局点：伪装成真实的 Chrome 浏览器
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
    }

    print("⬇️ 正在伪装成浏览器下载图片...")
    # 加上 headers 参数
    response = requests.get(pickUrl1, headers=headers)

    if response.status_code == 200:
        with open(photo_path, 'wb') as f:
            f.write(response.content)

        print("✅ 图片下载完成！打开文件夹看看是不是正常的图片了！")
        # 5. 立刻对下载的图片进行“洗髓伐骨”
        # 此时传进去的 project_dir 是纯粹的文件夹路径，非常完美！

        safe_photo_path = VisaTools.generate_perfect_visa_photo(photo_path, project_dir)
        # 后面你就可以直接拿着 safe_photo_path 去执行上传了！
        file_input.input(safe_photo_path)
    else:
        print(f"❌ 图片下载失败，状态码: {response.status_code}")

    time.sleep(5)
    try:
        page.ele('@onclick=return OnPhotoAccepted();', timeout=10).click()
    except BaseException as e:
        traceback.print_exc()
        print('当前图片不符合要求，进入备选方案')
        page.refresh()
        time.sleep(5)
        safe_photo_path = VisaTools.generate_perfect_visa_photo2(photo_path, project_dir)
        file_input = page.ele('#uploadfile-1')
        # 后面你就可以直接拿着 safe_photo_path 去执行上传了！
        file_input.input(safe_photo_path)
        time.sleep(5)
        try:
            page.ele('@onclick=return OnPhotoAccepted();', timeout=10).click()
        except BaseException as e:
            traceback.print_exc()
            thirdParty.savaFranceRe_Er(data_dict['id'], '当前图片不符合要求，需重新处理图片')
            applicationName = data_dict['application1']
            userName = data_dict['createBy']
            thirdParty.sendNoticeErr(applicationName, userName, '当前图片不符合要求，需重新处理图片')

    time.sleep(10)
    opt = None
    for i in range(10):
        opt = VisaTools.get_opt(account, email_pwd, 2)
        if opt:
            break
        else:
            time.sleep(10)
    page.ele('#EmailCode').input(opt)

    startTime = data_dict['startTime']
    endTime = data_dict['endTime']
    fill_kendo_date(page, 'TravelDate', startTime)
    fill_kendo_date(page, 'IntendedDateOfArrival', startTime)
    fill_kendo_date(page, 'IntendedDateOfDeparture', endTime)  # 通常和 Arrival 同一天
    time.sleep(1)
    calendars = page.eles('.k-icon k-i-calendar')
    for calendar in calendars:
        try:
            loc = calendar.rect.location
            calendar.click()
            time.sleep(3)
        except BaseException as e:
            traceback.print_exc()

    time.sleep(2)
    page.ele('.rdo-applicant').click()
    time.sleep(2)
    page.ele('.rdo-applicant').click()
    time.sleep(2)
    page.ele('@onclick=return onApplicantSelectionSubmit();').click()
    time.sleep(10)
    # 第一个html
    if page.eles('#pay2', timeout=10):
        if page.eles('@onclick=OnTotalAmountConfirmation()', timeout=30):
            print('继续')
        onclicks = page.eles('@onclick=OnTotalAmountConfirmation()')
        for calendar in onclicks:
            try:
                loc = calendar.rect.location
                calendar.click()
                time.sleep(3)
            except BaseException as e:
                traceback.print_exc()

        page.ele('#payConfirm').click()
        time.sleep(5)
        for i in range(10):
            # 1. 第一道保险：先判断页面是否出现了“请扫码”的专属提示语
            if page.ele('text:Please scan below QR code'):
                print("👀 页面已出现扫码提示，准备提取二维码...")

                # 2. 第二道保险：精准锁定带 base64 且宽高为 150 的二维码图片
                img_ele = page.ele('xpath://img[@width="150" and @height="150" and contains(@src, "base64")]')

                if img_ele:
                    # 获取 src 数据并提取核心 base64 字符串
                    src_data = img_ele.attr('src')
                    b64_string = src_data.split(',')[1]

                    # 💡 强制保存为 .png，防止后端服务器因为文件头不匹配而报错
                    photo_path = os.path.join(project_dir, 'qrcode.png')

                    # 写入二进制数据
                    with open(photo_path, 'wb') as f:
                        f.write(base64.b64decode(b64_string))

                    print("✅ 二维码精准捕获，成功保存为 qrcode.png")
                    # ===================================================
                    # 👇 新增：将生成的二维码图片发送到企业微信群 👇

                    # ===================================================
                    # ===================================================
                    # 👇 新增：将生成的二维码图片发送到企业微信群 👇
                    time.sleep(1)
                    userName = data_dict['createBy']
                    try:
                        thirdParty.send_qr_to_wechat(photo_path, userName)
                    except BaseException as e:
                        traceback.print_exc()

                    # ===================================================

                    # 执行你的后续上传业务
                    pickUrl = thirdParty.saveFile(photo_path)
                    print(f"🔄 更新数据库状态，URL: {pickUrl}")
                    thirdParty.saveFrStatusUrl(data_dict['id'], 9, pickUrl)
                    thirdParty.sendNoticeSuccess(data_dict['center'], data_dict['application1'], userName)
                    time.sleep(45)

                    # 任务完成，跳出循环
                    break
                else:
                    print("⚠️ 提示语已出现，但二维码图片尚未渲染完成，等待重试...")
                    time.sleep(5)
            else:
                print(f"⏳ 第 {i + 1} 次尝试未进入扫码页面，等待 5 秒...")
                time.sleep(5)
    else:
        # 第二个html
        if page.eles('.btn btn-default', timeout=10):
            for i in range(20):
                time.sleep(1.5)
                if page.eles('#pay2', timeout=1):
                    time.sleep(1)
                    if page.eles('#pay2', timeout=1):
                        time.sleep(1)
                        break
                    else:
                        print("...")

                try:
                    scrollers = page.eles('.btn btn-default', timeout=1)
                    for locLoge in scrollers:

                        try:
                            loc = locLoge.rect.location
                            locLoge.click()
                            break
                        except BaseException as e:
                            traceback.print_exc()
                except BaseException as e:
                    traceback.print_exc()
        if page.eles('@onclick=OnTotalAmountConfirmation()', timeout=30):
            print('继续')
        onclicks = page.eles('@onclick=OnTotalAmountConfirmation()')
        for calendar in onclicks:
            try:
                loc = calendar.rect.location
                calendar.click()
                time.sleep(3)
            except BaseException as e:
                traceback.print_exc()

        page.ele('#payConfirm').click()

    time.sleep(5)
    for i in range(50):
        if not page.ele('text:Please scan below QR code'):
            download_pdf(page, data_dict, book_time_str, book_date_str, project_dir)
            break
        else:
            time.sleep(5)


def download_pdf(page, data_dict, book_time_str, book_date_str, project_dir):
    recored_id = data_dict['id']
    # 定义最终想要的文件名（带 ID）
    application1 = data_dict['application1']
    # 1. 过滤掉 Windows 不允许的冒号 ":" (将 09:00-09:10 变成 0900-0910)
    safe_time_str = book_time_str.replace(':', '')

    str_c = str(data_dict['center']).split('_')[0]
    # 2. 拼接文件名，并务必加上 .pdf 后缀
    final_name = f'{str_c}西班牙_{application1}_{book_date_str}_{safe_time_str}.pdf'

    final_path = os.path.join(project_dir, final_name)

    if not os.path.exists(project_dir):
        os.makedirs(project_dir)

    # 如果之前存在同名文件，先删除防止改名失败
    if os.path.exists(final_path):
        os.remove(final_path)

    # 设置浏览器下载目录
    page.set.download_path(project_dir)

    print(f"开始处理记录 ID: {recored_id}")

    # 2. 触发下载
    try:
        # 假设 OpenReport() 是触发下载的 JS 函数
        page.run_js('OpenReport()')
    except Exception as e:
        print(f"JS 执行失败，尝试强点：{e}")
        try:
            page.ele('@onclick=OpenReport()').click(by_js=True)
        except Exception as e:
            print(f"正常点击失效：{e}")
            thirdParty.savaFranceRe_Er(recored_id, '当前下载失败，请联系管理员下载')

    # 3. 核心衔接：拦截并重命名
    # 等待下载任务开始（超时 10 秒）
    mission = page.wait.download_begin(timeout=10)

    if mission:
        print("📥 下载已开始，等待文件写入硬盘...")
        mission.wait()  # 精准等待该任务下载完成

        # 🛡️ 核心防御 1：给 Windows 系统 1.5 秒的时间释放文件句柄（防 WinError 32 锁死）
        time.sleep(1.5)

        # 🐛 核心修复 2：获取完整文件路径！千万不能用 mission.path (那是文件夹路径)
        try:
            # DrissionPage 推荐获取完整路径的属性是 goal_path 或 final_path
            if hasattr(mission, 'goal_path') and mission.goal_path:
                temp_path = mission.goal_path
            else:
                temp_path = os.path.join(project_dir, mission.name)
        except:
            temp_path = os.path.join(project_dir, mission.name)

        try:
            # 执行改名
            os.rename(temp_path, final_path)
            print(f"✅ 改名成功: {final_name}")

            # ----------------------------------------------------
            # 4. 衔接上传逻辑：直接使用改名后的 final_path
            # ----------------------------------------------------
            print("📤 正在上传改名后的文件...")
            pickUrl = thirdParty.saveFile(final_path)

            print(f"🔄 更新数据库状态，URL: {pickUrl}")
            thirdParty.saveFrStatusUrl(recored_id, 3, pickUrl)
            applicationName = data_dict['application1']
            userName = data_dict['createBy']
            thirdParty.sendNoticeErr(applicationName, userName, '可以前往下载预约信')

            print("🏆 该条记录处理完成！")

        except Exception as e:
            print(f"❌ 改名或上传环节出错: {e}")

        if recored_id in retry_arr:
            retry_arr.remove(recored_id)
    else:
        print("⚠️ 未检测到下载任务，请检查页面是否弹出了下载窗口")


def check_is_invalid_login(email_addr, pwd):
    """
    测试邮箱是否报“Invalid login or password”错误。
    如果是该密码错误问题，返回 True；登录成功或其他网络错误返回 False。
    """
    error_keywords = ["Invalid login or password"]

    # 1. 163/126 邮箱测试
    if email_addr.endswith('@163.com') or email_addr.endswith('@126.com'):
        return False

    # 2. 海外邮箱 (rambler.ru 等) 测试
    else:
        imap_server = "imap.rambler.ru"
        try:
            from imap_tools import MailBox
            # 尝试登录，如果密码错误会在这里抛出异常
            with MailBox(imap_server).login(email_addr, pwd) as mailbox:
                return False  # 登录成功，没有发生问题
        except Exception as e:

            error_msg = str(e)
            print(error_msg)
            # 判断异常信息中是否包含特定的密码错误提示
            if any(keyword in error_msg for keyword in error_keywords):
                print(f"🚩 拦截到目标错误 (账号或密码失效): {error_msg}")
                return True

            print(f"⚠️ 发生了其他错误 (网络超时等): {error_msg}")
            return False


def process_one(data_dict, finalPorx):
    account = data_dict['bookEmail']
    bookStatueOpear = data_dict['bookStatueOpear']
    id = data_dict['id']
    haveAccout = False
    if account is None or account == '' or account == 'accountErr':
        for i in range(10):
            resp = thirdParty.getOneAccountRecord('西班牙', None)
            print('resp', resp)
            account = resp['rows'][0]['account']
            email_pwd = resp['rows'][0]['password']
            mobilePhone = resp['rows'][0]['mobilePhone']
            flag_d = check_is_invalid_login(account, email_pwd)
            if flag_d:
                time.sleep(1)
                continue
            else:
                break


    else:
        haveAccout = True
        for i in range(10):

            resp = thirdParty.getOneAccountRecord('西班牙', account)
            print('resp', resp)
            account = resp['rows'][0]['account']
            email_pwd = resp['rows'][0]['password']
            mobilePhone = resp['rows'][0]['mobilePhone']
            flag_d = check_is_invalid_login(account, email_pwd)
            if flag_d:
                time.sleep(1)
                continue
            else:
                break

    current_port = next(port_cycler)

    co = ChromiumOptions().set_browser_path(r'C:\Program Files\Google\Chrome\Application\chrome.exe').set_local_port(
        current_port).set_proxy(finalPorx)

    # ==========================================
    # 🌟 模拟任何屏幕的“三大究极杀招”
    # ==========================================

    # 杀招 1：强行撑开物理尺寸！
    # 无论那台电脑的显示器是 1366x768 还是完全没屏幕的服务器，强行让浏览器以为自己有一块 1920x1080 的屏幕
    co.set_argument('--window-size=1920,1080')

    # 杀招 2：强行锁死系统缩放！（最核心）
    # 很多笔记本默认 125% 缩放，会把网页撑变形。这行代码强制让 Chrome 忽略 Windows 系统设置，永远以 100% 绝对比例渲染！
    co.set_argument('--force-device-scale-factor=1')

    # 杀招 3：隐藏侧边滚动条！（防微小偏移）
    # 不同系统（比如 Win10 和 Win11）的滚动条宽度不一样，这会导致页面元素被向左挤压几个像素。把滚动条隐藏掉，保证 100% 对齐。
    co.set_argument('--hide-scrollbars')

    # ==========================================
    page = ChromiumPage(addr_or_opts=co)

    try:
        page.get('https://spain.blscn.cn/CHN/Account/LogIn?ReturnUrl=%2FCHN%2Fappointment%2Fnewappointment')

        time.sleep(3)
        page.ele('t:button@tx():Ok', timeout=40).click()
        time.sleep(3)

        # 1. 通过模糊文本定位到该提示信息
        target_ele = page.ele('text:Please submit your visa application at least 15 days')

        if target_ele:
            # 2. 【修改这里】使用 parent() 向上查找到该弹窗的最外层容器（modal-content）
            modal_container = target_ele.parent('.modal-content')

            # 3. 在该容器内找关闭按钮并点击
            modal_container.ele('.btn-close').click()

            print("窗口已关闭")
        else:
            print("未找到该文本对应的窗口")
        time.sleep(3)
        locLoges = page.eles('.form-control entry-disabled')
        for locLoge in locLoges:

            try:
                loc = locLoge.rect.location
                print('locLoge', locLoge)
                locLoge.clear()
                time.sleep(1)
                locLoge.input(account)
                time.sleep(1)
                page.ele('#btnVerify').click()

                break
            except BaseException as e:
                traceback.print_exc()

        time.sleep(1)
        # 1. 通过模糊文本定位到该提示信息
        target_ele = page.ele('text:Please submit your visa application at least 15 days', timeout=5)
        try:
            if target_ele:
                # 2. 【修改这里】使用 parent() 向上查找到该弹窗的最外层容器（modal-content）
                modal_container = target_ele.parent('.modal-content')

                # 3. 在该容器内找关闭按钮并点击
                modal_container.ele('.btn-close').click()

                print("窗口已关闭")
            else:
                print("未找到该文本对应的窗口")
        except BaseException as e:
            print(e)

        if page.ele('t:button@tx():Ok', timeout=5):
            # 账户还没注册，开始注册
            err = created_account(page, account, email_pwd, data_dict, mobilePhone)
            if err is not None and err == 'err':
                return

            time.sleep(10)
            if page.ele('#contBtn'):
                print('注册成功')
                thirdParty.saveFr(id, account)

                try:
                    if page.ele('#contBtn'):
                        page.ele('#contBtn', timeout=10).click()

                    time.sleep(5)
                    get_log(page, account)
                    time.sleep(5)
                    opt = None
                    for i in range(5):
                        if opt is None:
                            opt = VisaTools.get_opt(account, email_pwd, 1)
                            time.sleep(5)
                        else:
                            break
                    res_t = VisaTools.pass_pick(page, 1, opt)
                    if res_t == '429':
                        return
                    time.sleep(5)
                    page.ele('@name=CurrentPassword').clear()
                    time.sleep(1)
                    page.ele('@name=CurrentPassword').input(opt)

                    page.ele('@name=NewPassword').input('Visa1288@')
                    page.ele('@name=ConfirmPassword').input('Visa1288@')
                    time.sleep(5)
                    page.ele('t:button@tx():Update Password').click()

                    time.sleep(10)

                    locLoges = page.eles('.btn-close')
                    for locLoge in locLoges:

                        try:
                            loc = locLoge.rect.location
                            thirdParty.saveFrStatus(id, 8)
                            bookStatueOpear = 8

                            locLoge.click()
                            if id in retry_arr:
                                retry_arr.remove(id)
                            time.sleep(5)
                            break
                        except BaseException as e:
                            traceback.print_exc()

                except BaseException as e:

                    traceback.print_exc()
        else:
            container = page.ele('.:main-div-container', timeout=10)
            if not container:
                print("❌ 未找到验证码容器")
                return

            bookStatue = data_dict['bookStatue']
            if not haveAccout:
                print('说明账号之前注册了，还能用')
                thirdParty.saveFrAcc(id, account, 8)
                bookStatueOpear = 8
            if haveAccout and bookStatue != 3 and bookStatueOpear < 8:

                time.sleep(5)
                opt = None
                for i in range(5):
                    if opt is None:
                        opt = VisaTools.get_opt(account, email_pwd, 1)
                        time.sleep(5)
                    else:
                        break

                res_t = VisaTools.pass_pick(page, 1, opt)
                if res_t == '429':
                    return

                if res_t == '531':
                    if bookStatueOpear == 8:
                        thirdParty.saveFrAcc(id, '', 1)
                        time.sleep(1)
                        thirdParty.saveFrErr(id, f'之前的账户密码不对{account}')

                    return
                if res_t == '532':
                    if bookStatueOpear == 8:
                        thirdParty.saveFrAcc(id, '', 1)
                        time.sleep(1)
                        thirdParty.saveFrErr(id, f'账户被锁了{account}')
                    else:
                        time.sleep(1)
                        thirdParty.saveFrErr(id, f'账户被锁了{account}')

                    return
                time.sleep(5)
                page.ele('@name=CurrentPassword').clear()
                time.sleep(1)
                page.ele('@name=CurrentPassword').input(opt)
                page.ele('@name=NewPassword').input('Visa1288@')
                page.ele('@name=ConfirmPassword').input('Visa1288@')

                time.sleep(5)
                page.ele('t:button@tx():Update Password').click()
                time.sleep(10)
                locLoges = page.eles('.btn-close')
                for locLoge in locLoges:

                    try:
                        loc = locLoge.rect.location
                        thirdParty.saveFrStatus(id, 8)
                        bookStatueOpear = 8
                        locLoge.click()
                        time.sleep(5)
                        break
                    except BaseException as e:
                        traceback.print_exc()

            else:
                res_t = VisaTools.pass_pick(page, 1)
                if res_t == '429':
                    return
                if res_t == '532':
                    if bookStatueOpear == 8:
                        thirdParty.saveFrAcc(id, '', 1)
                        time.sleep(1)
                        thirdParty.saveFrErr(id, f'账户被锁了{account}')
                    else:
                        time.sleep(1)
                        thirdParty.saveFrErr(id, f'账户被锁了{account}')
                    return

                if bookStatue == 3:
                    print('进入取消流程')
                    res = VisaTools.cancle_visa(page, account, email_pwd, data_dict['fra1'])
                    if res == 1:
                        if page.ele('#message'):
                            msg_ele = page.ele('#message')
                            # 进一步确认文字内容是否匹配（防止 id 叫 message 但内容是"取消失败"）
                            if "Successfully Cancelled" in msg_ele.text:
                                thirdParty.saveFrStatus(id, 9)
                                print('取消成功')
                                applicationName = data_dict['application1']
                                userName = data_dict['createBy']
                                thirdParty.sendNoticeErr(applicationName, userName, '取消成功')
                                if id in retry_arr:
                                    retry_arr.remove(id)

                    return
                locLoges = page.eles('.btn btn-success')
                for locLoge in locLoges:

                    try:
                        loc = locLoge.rect.location
                        print('locLoge', locLoge)
                        locLoge.click()
                        break
                    except BaseException as e:
                        traceback.print_exc()

        time.sleep(5)
        locLoges = page.eles('.btn-close', timeout=5)
        for locLoge in locLoges:

            try:
                loc = locLoge.rect.location
                locLoge.click()
                time.sleep(5)
                break
            except BaseException as e:
                traceback.print_exc()

        if page.ele('@onclick=OnDpAccept();', timeout=1):
            page.ele('@onclick=OnDpAccept();').click()
            time.sleep(10)
            for i in range(10):
                url_ac = VisaTools.get_consent_link(account, email_pwd)
                if url_ac:
                    print(f"正在使用 Playwright 访问 Consent 链接: {url_ac}")

                    # 启动 playwright
                    with sync_playwright() as p:
                        # headless=True 表示后台静默运行，如果你想看它的执行过程可以改为 False
                        browser = p.chromium.launch(
                            headless=True,
                            args=['--ignore-certificate-errors']  # 核心：忽略证书错误
                        )

                        # 创建上下文，进一步忽略 HTTPS 拦截，并伪装成正常浏览器
                        context = browser.new_context(
                            ignore_https_errors=True,
                            user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
                        )

                        pw_page = context.new_page()

                        try:
                            # 访问你的 url_ac，设置合理的超时时间
                            pw_page.goto(url_ac, wait_until="commit", timeout=30000)

                            # 等待 5 秒，确保 SendGrid 追踪链接能够完全跳转并让后端登记状态
                            pw_page.wait_for_timeout(5000)
                            print("Consent 链接访问并跳转完成！")
                            break

                        except Exception as e:
                            print(f"Playwright 访问链接时出现异常: {e}")

                        finally:
                            browser.close()

                else:
                    time.sleep(10)
        if page.ele('.alert alert-success text-center', timeout=1):
            if 'Thank you for accepting the data protection information' in page.ele(
                    '.alert alert-success text-center').text:
                for i in range(10):
                    url_ac = VisaTools.get_consent_link(account, email_pwd)
                    if url_ac:
                        print(f"正在使用 Playwright 访问 Consent 链接: {url_ac}")

                        # 启动 playwright
                        with sync_playwright() as p:
                            # headless=True 表示后台静默运行，如果你想看它的执行过程可以改为 False
                            browser = p.chromium.launch(
                                headless=True,
                                args=['--ignore-certificate-errors']  # 核心：忽略证书错误
                            )

                            # 创建上下文，进一步忽略 HTTPS 拦截，并伪装成正常浏览器
                            context = browser.new_context(
                                ignore_https_errors=True,
                                user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
                            )

                            pw_page = context.new_page()

                            try:
                                # 访问你的 url_ac，设置合理的超时时间
                                pw_page.goto(url_ac, wait_until="commit", timeout=30000)

                                # 等待 5 秒，确保 SendGrid 追踪链接能够完全跳转并让后端登记状态
                                pw_page.wait_for_timeout(5000)
                                print("Consent 链接访问并跳转完成！")
                                break

                            except Exception as e:
                                print(f"Playwright 访问链接时出现异常: {e}")

                            finally:
                                browser.close()

                    else:
                        time.sleep(10)

        if bookStatueOpear == 8:
            print('进入填表阶段')
            resMes = fill_out_form(page, account, email_pwd, data_dict, mobilePhone)
            if resMes == 'accountErr':
                return
            thirdParty.saveFrStatus(id, 9)
            # 预约界面
            time.sleep(3)
            page.get('https://spain.blscn.cn/CHN/appointment/newappointment')
            time.sleep(1)
            if page.ele('@onclick=OnDpAccept();'):
                page.ele('@onclick=OnDpAccept();').click()
                time.sleep(10)
                for i in range(10):
                    url_ac = VisaTools.get_consent_link(account, email_pwd)
                    if url_ac:
                        print(f"正在使用 Playwright 访问 Consent 链接: {url_ac}")

                        # 启动 playwright
                        with sync_playwright() as p:
                            # headless=True 表示后台静默运行，如果你想看它的执行过程可以改为 False
                            browser = p.chromium.launch(
                                headless=True,
                                args=['--ignore-certificate-errors']  # 核心：忽略证书错误
                            )

                            # 创建上下文，进一步忽略 HTTPS 拦截，并伪装成正常浏览器
                            context = browser.new_context(
                                ignore_https_errors=True,
                                user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
                            )

                            pw_page = context.new_page()

                            try:
                                # 访问你的 url_ac，设置合理的超时时间
                                pw_page.goto(url_ac, wait_until="commit", timeout=30000)

                                # 等待 5 秒，确保 SendGrid 追踪链接能够完全跳转并让后端登记状态
                                pw_page.wait_for_timeout(5000)
                                print("Consent 链接访问并跳转完成！")
                                break

                            except Exception as e:
                                print(f"Playwright 访问链接时出现异常: {e}")

                            finally:
                                browser.close()
                    else:
                        time.sleep(10)
            time.sleep(3)
            if page.ele('.btn btn-success text-white', timeout=5):
                page.ele('.btn btn-success text-white').click()
                time.sleep(5)
                locLoges = page.eles('.btn btn-success')
                for locLoge in locLoges:

                    try:
                        loc = locLoge.rect.location
                        print('locLoge', locLoge)
                        locLoge.click()
                        break
                    except BaseException as e:
                        traceback.print_exc()

            time.sleep(5)
            try:
                if data_dict['center'] in need_add_rule:
                    book_date(page, account, email_pwd, data_dict, mobilePhone)
                else:
                    book_date_beijing(page, account, email_pwd, data_dict, mobilePhone)
            except BaseException as e:
                traceback.print_exc()


        else:
            try:
                if data_dict['center'] in need_add_rule:
                    book_date(page, account, email_pwd, data_dict, mobilePhone)
                else:
                    book_date_beijing(page, account, email_pwd, data_dict, mobilePhone)
            except BaseException as e:
                traceback.print_exc()


    except BaseException as e:
        traceback.print_exc()
    finally:
        try:
            page.quit()
        except BaseException as e:
            traceback.print_exc()


def fill_out_form(page, account, email_pwd, data_dict, mobilePhone):
    time.sleep(2)
    if page.ele('@onclick=OnDpAccept();', timeout=5):
        page.ele('@onclick=OnDpAccept();').click()
        time.sleep(10)
        for i in range(10):
            url_ac = VisaTools.get_consent_link(account, email_pwd)
            if url_ac:
                print(f"正在使用 Playwright 访问 Consent 链接: {url_ac}")

                # 启动 playwright
                with sync_playwright() as p:
                    # headless=True 表示后台静默运行，如果你想看它的执行过程可以改为 False
                    browser = p.chromium.launch(
                        headless=True,
                        args=['--ignore-certificate-errors']  # 核心：忽略证书错误
                    )

                    # 创建上下文，进一步忽略 HTTPS 拦截，并伪装成正常浏览器
                    context = browser.new_context(
                        ignore_https_errors=True,
                        user_agent='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
                    )

                    pw_page = context.new_page()

                    try:
                        # 访问你的 url_ac，设置合理的超时时间
                        pw_page.goto(url_ac, wait_until="commit", timeout=30000)

                        # 等待 5 秒，确保 SendGrid 追踪链接能够完全跳转并让后端登记状态
                        pw_page.wait_for_timeout(5000)
                        print("Consent 链接访问并跳转完成！")
                        break

                    except Exception as e:
                        print(f"Playwright 访问链接时出现异常: {e}")

                    finally:
                        browser.close()

            else:
                time.sleep(10)
    time.sleep(2)
    if page.ele('@title=Edit/Complete Applicant Details'):
        page.ele('@title=Edit/Complete Applicant Details', timeout=15).click()
    else:
        if page.eles('#pageMenu'):
            # 第 1 步：点击展开 Manage Appointments
            # page.ele('text=Manage Appointments').click()
            # time.sleep(1)
            # # 第 2 步：点击里面的 Manage Profile
            # page.ele('css:a[href="/CHN/appointmentdata/myappointments"]').click()
            # time.sleep(2)
            # if page.ele('@title=Edit/Complete Applicant Details', timeout=15):
            #     page.ele('@title=Edit/Complete Applicant Details').click()

            page.get('https://spain.blscn.cn/CHN/appointmentdata/myappointments')
            # page.run_js('window.location.href = "/CHN/appointmentdata/myappointments";')
            time.sleep(2)
            # page.wait.doc_loaded()
            # edit_btn = page.ele('@title=Edit/Complete Applicant Details', timeout=15)
            if page.ele('@title=Edit/Complete Applicant Details'):
                page.ele('@title=Edit/Complete Applicant Details', timeout=15).click()

    time.sleep(4)
    error_element = page.eles('text:AppointmentExistHeader', timeout=2)
    for error_ele in error_element:

        try:
            loc = error_ele.rect.location
            print('当前账号不可用')
            thirdParty.saveFrAll(id, 'accountErr', 2)
            return 'accountErr'


        except BaseException as e:
            traceback.print_exc()

    ses = page.eles('.k-dropdown-wrap k-state-default')
    ses[0].click()
    scrollers = page.eles('.k-list-scroller')

    center = data_dict['center']
    center = str(center).split('_')[0]
    city = city_dict[center]
    for locLoge in scrollers:

        try:
            loc = locLoge.rect.location
            locLoge.ele(f'text:{city}').click()

            break
        except BaseException as e:
            traceback.print_exc()
    time.sleep(1)
    ses[1].click()
    scrollers = page.eles('.k-list-scroller')
    for locLoge in scrollers:

        try:
            loc = locLoge.rect.location
            locLoge.ele('text:Schengen Visa').click()
            break
        except BaseException as e:
            traceback.print_exc()

    time.sleep(2)
    page.ele('@onclick=VisaTypeProceed();').click()
    time.sleep(10)
    page.ele('xpath://button[contains(@class, "btn-success") and contains(text(), "Accept")]').click()
    time.sleep(5)
    if page.ele('#FirstName'):
        page.ele('#FirstName').input(data_dict['applicationName1'], clear=True)
    if page.ele('#SurName', timeout=1):
        page.ele('#SurName', timeout=1).clear()

    if page.ele('#LastName', timeout=1):
        page.ele('#LastName').input(data_dict['applicationSurname1'], clear=True)

    birthPlace1 = data_dict['birthPlace1'].split('/')[1]
    fra1 = data_dict['fra1']
    if fra1 is not None and len(fra1) > 2:
        # 🌟 新增：出生国家、当前国籍、出生时国籍（默认填 China，如有动态字段可替换成 data_dict 对应的值）
        select_kendo_dropdown(page, 'CountryOfBirthId', fra1)
        select_kendo_dropdown(page, 'NationalityId', fra1)
        select_kendo_dropdown(page, 'NationalityAtBirthId', fra1)

    # 出生日期

    fill_kendo_date(page, 'DateOfBirth', data_dict['birthday1'])

    # 出生地
    if page.ele('#PlaceOfBirth', timeout=1):
        page.ele('#PlaceOfBirth').input(birthPlace1, clear=True)

    dict_sex = {'男性': 'Male', '女性': 'Female'}
    sex1 = data_dict['sex1']
    sex = dict_sex[sex1]

    passwordStarttime1 = data_dict['passwordStarttime1']
    passwordEndtime1 = data_dict['passwordEndtime1']
    # 1. 先把字符串按照 "日/月/年" 的格式解析成时间对象
    dt_obj = datetime.strptime(passwordStarttime1, "%d/%m/%Y")

    # 2. 再把时间对象格式化成 "年-月-日" 的字符串
    passwordStarttime = dt_obj.strftime("%Y-%m-%d")

    # 1. 先把字符串按照 "日/月/年" 的格式解析成时间对象
    dt_obj = datetime.strptime(passwordEndtime1, "%d/%m/%Y")

    # 2. 再把时间对象格式化成 "年-月-日" 的字符串
    passwordEndtime = dt_obj.strftime("%Y-%m-%d")

    startTime = data_dict['startTime']
    endTime = data_dict['endTime']
    marriage_dict_reverse = {
        '0': "Single",
        '1': "Married",
        '2': "Divorced",
        '3': "Widow(er)"
    }
    maritalStatus1 = data_dict['maritalStatus1']
    maritalStatus = marriage_dict_reverse[maritalStatus1]

    # 性别与婚姻状况
    select_kendo_dropdown(page, 'GenderId', sex)  # 请根据实际情况填 Male / Female
    select_kendo_dropdown(page, 'MaritalStatusId', maritalStatus)  # Single / Married 等
    # # 强行注入行程日期 (假设你的出发和到达日期)
    fill_kendo_date(page, 'IntendedDateOfArrival', startTime)
    fill_kendo_date(page, 'IntendedDateOfDeparture', endTime)
    page.get_screenshot(path='full_page1.png', full_page=True)

    fill_kendo_date(page, 'TravelDate', startTime)  # 通常和 Arrival 同一天
    #
    # # 护照号码
    if page.ele('#PassportNo', timeout=1):
        page.ele('#PassportNo').input(data_dict['password1'], clear=True)

    # 🌟 重点 1：护照签发日期与失效日期
    # 注意这里的 ID 没有 "Passport" 前缀！继续使用我们的 JS 注入神技
    fill_kendo_date(page, 'IssueDate', passwordStarttime)  # 签发日期
    fill_kendo_date(page, 'ExpiryDate', passwordEndtime)  # 失效日期
    page.get_screenshot(path='full_page2.png', full_page=True)
    purpose_index = {
        0: "Airport transit",
        '商务': "Business",
        '文化': "Cultural reasons",
        3: "Medical reasons",
        4: "Official visit",
        5: "Others",
        '体育': "Sports",
        '学习': "Study",
        '旅游': "Tourism",
        9: "Transit",
        '探亲': "Visiting family"
    }
    visa_type = data_dict['type']
    visa_type = purpose_index[visa_type]
    issuePlace1 = data_dict['issuePlace1'].split('/')[1]
    # 🌟 重点 2：护照签发地
    # 普通的输入框，先 clear 清空旧数据再输入，极其稳妥
    if page.ele('#IssuePlace', timeout=1):
        page.ele('#IssuePlace').input(issuePlace1, clear=True)

    if fra1 is not None and len(fra1) > 2:
        # 🌟 新增：护照签发国
        select_kendo_dropdown(page, 'IssueCountryId', fra1)

    time.sleep(1)
    select_kendo_dropdown(page, 'PurposeOfJourneyId', visa_type)  # 出行目的
    time.sleep(1)
    select_kendo_dropdown(page, 'PurposeOfJourneyId', visa_type)  # 出行目的
    page.get_screenshot(path='full_page3.png', full_page=True)
    time.sleep(1)

    page.ele('@type=submit').click()
    time.sleep(5)
    re_id = data_dict['id']
    if page.ele('.validation-summary mb-3 alert alert-danger validation-summary-valid'):
        err_text = page.ele('.validation-summary mb-3 alert alert-danger validation-summary-valid').text
        err_text = '运行中断，出现申请人信息无法继续的问题' + err_text

        thirdParty.savaFranceRe_Er(re_id, err_text)

        applicationName = data_dict['application1']
        userName = data_dict['createBy']
        thirdParty.sendNoticeErr(applicationName, userName, err_text)
        return 'accountErr'

    alert_text = page.handle_alert(accept=True, timeout=5)

    # 3. 🎯 成功判定逻辑
    if alert_text:
        # 只要抓到了文字，就转成小写看看里面有没有 "successfully"
        if "successfully" in alert_text.lower():
            print(f"🎉 恭喜！编辑绝对成功了！截获系统真实提示: [{alert_text}]")
            # ---> 在这里写你成功后的业务逻辑（比如存数据库、打个勾等） <---
        else:
            if data_dict['id'] in retry_arr:
                retry_arr.remove(data_dict['id'])
            err_text = page.ele('.validation-summary mb-3 alert alert-danger validation-summary-valid').text
            print(f"⚠️ 弹出了其他提示（可能是报错或遗漏信息）: [{alert_text}]")

            thirdParty.savaFranceRe_Er(re_id, err_text)
            applicationName = data_dict['application1']
            userName = data_dict['createBy']
            thirdParty.sendNoticeErr(applicationName, userName, err_text)
            return 'accountErr'
    else:
        if data_dict['id'] in retry_arr:
            retry_arr.remove(data_dict['id'])
        print("⏳ 5秒内没有抓到任何弹窗，可能是网络太卡，或者提交根本没反应。")
        thirdParty.savaFranceRe_Er(re_id, '确认账户是否有预约，但是没有前往递交')
        applicationName = data_dict['application1']
        userName = data_dict['createBy']
        thirdParty.sendNoticeErr(applicationName, userName, '确认账户是否有预约，但是没有前往递交')
        return 'accountErr'

    print("✅ 当前账号流程执行完毕！")
    time.sleep(1)


def check_proxy_ip(prox):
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


def main():
    url = 'http://47.113.118.10/auto/auto/get'
    data = {"bookStatue": '2', 'country': '西班牙', }
    headers = {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
    response = requests.post(url, data=data, headers=headers)
    print(response.text)
    data_dict = json.loads(response.text)

    try:
        if data_dict['code'] == 500:
            time.sleep(20)
            data = {"bookStatue": '3', 'country': '西班牙'}
            response = requests.post(url, data=data, headers=headers)
            data_dict = json.loads(response.text)


    except BaseException as e:
        traceback.print_exc()

    id = data_dict['id']
    bookStatueOpear = data_dict['bookStatueOpear']
    bookStatue = data_dict['bookStatue']
    if bookStatue == 2:
        if bookStatueOpear == 3:
            return

    retry_arr.append(id)
    port = next(port_cycler)
    for i in range(1):
        if id in retry_arr:
            pox = None
            if pox is None:
                for i in range(5):
                    shanchen_flag = False
                    try:
                        if port % 2 == 0:
                            service, pox = auto.getProxRequest7(None)
                        else:
                            shanchen_flag = True
                            service, pox = auto.getProxRequest25(None)

                        result = check_proxy_ip(pox)
                        print(f"代理测试结果: {result}")

                        if result:
                            break
                        else:
                            pox = None
                            time.sleep(1)
                    except:
                        if shanchen_flag:
                            getWite.sendWite()
                        pox = None
                        time.sleep(1)
            else:
                time.sleep(1)
            currunt_pox = pox
            finalPorx = pox['http']
            if i > 0:
                data = {"id": id}
                response = requests.post(url, data=data, headers=headers)
                data_dict = json.loads(response.text)

            process_one(data_dict, finalPorx)
            if id in retry_arr:
                sl = (i + 1) * 200
                time.sleep(sl)

        else:
            break

    if id in retry_arr:
        retry_arr.remove(id)


if __name__ == '__main__':

    # executor = ThreadPoolExecutor(max_workers=5)
    while True:
        try:
            main()
        except BaseException as e:
            traceback.print_exc()
        time.sleep(60)









