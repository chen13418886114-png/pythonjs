from DrissionPage import ChromiumPage, ChromiumOptions
import requests

import random
import string
from porxClass import porxClass
from VisaTools import VisaTools

auto = porxClass()

import os
import time

import json
from thirdParty import thirdParty

thirdParty = thirdParty()
import itertools

from datetime import datetime

send_day_arr = []
send_day_time_dict = {}

need_add_rule = ['深圳_shenzhen', '广州_guangzhou', '杭州_hangzhou', '南京_nanjing', '上海_shanghai']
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
dictAccount = [

    ['lin13418886119@126.com', 'Visa1288@', 'CLre57BuHKT4bAWY'],
    ['lin13418886122@163.com', 'Visa1288@', 'URBDSJJOBPYYVKQX'],
    ['lin13418886123@163.com', 'Visa1288@', 'CLre57BuHKT4bAWY'],
  ['lin13418886124@163.com', 'Visa1288@', 'CLre57BuHKT4bAWY'],
    ['ky2010ky10@rambler.ru', 'Visa1288@', 'URBDSJJOBPYYVKQX'],
    ['lin13418886127@163.com', 'Visa1288@', 'CLre57BuHKT4bAWY'],
]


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
                    print(e)

            # 3. 在当前这个可见的弹窗内部，精准寻找包含目标文字的选项并点击
            # (有些 Kendo 选项是 li 标签，我们限定在弹窗内部找文本，绝对不会找歪)
            target_item = gp.ele(f'text:{target_text}', timeout=3)
            target_item.click(by_js=True)

            print(f"✔️ 下拉框 {ele_id} 已成功选择: {target_text}")
            time.sleep(0.3)



    except Exception as e:
        print(f"❌ 下拉框 {ele_id} 选择 [{target_text}] 失败: {e}")


def pass_choose_visa_type_sec(page, center, visa_type, isAcceptVip):
    time.sleep(1)
    print('进入第二次预约流程 (试错排除法)')

    time.sleep(3)

    travel_purpose_index = {
        '商务': "Business/Professional Training",
        '旅游': "Tourism",
        '探亲': "Visiting family or friends",
        3: "Transit(for seamen)",
        '文化': "Cultural reasons",
        '学习': "Study"
    }
    visa_type = travel_purpose_index.get(visa_type, "Tourism")

    visa_center = center
    visa_center = str(visa_center).split('_')[0]
    visa_center = city_dict.get(visa_center, visa_center)

    if isAcceptVip == 1:
        visa_Vip = 'Prime Time'
    else:
        visa_Vip = 'Normal'

    # 这是我们要按顺序选出的 4 个终极目标
    target_selections = ["Schengen Visa", visa_type, visa_center, visa_Vip]
    print('target_selections=', target_selections)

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
                print(e)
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


                            if locLoge.ele(f'text={target_selection}', timeout=0.5):
                                locLoge.ele(f'text={target_selection}').click()
                                locLoge_flag = True
                                useArr.append(ha)
                                if isAcceptVip == 1:
                                    if target_selection == 'Prime Time':
                                    # if target_selection == 'Normal':

                                        # 注意：如果你在這裡直接 return，這一步的下拉框就不會被點擊了
                                        # 請確認你的業務邏輯是否真的要在此刻直接中斷函數
                                        return 'Prime'
                                break
                        if locLoge_flag:
                            break


                    except BaseException as e:
                        print(e)

                else:
                    ha.click()
                    time.sleep(1)
            except BaseException as e:
                print(e)
        if len(useArr) >= 4:
            break
    time.sleep(2)
    print("⏳ 准备点击 Submit...")
    submit_btn = page.ele('@onclick=return OnSubmitVisaType();')
    if submit_btn:
        submit_btn.scroll.to_see(center=True)
        submit_btn.click()

    time.sleep(5)


def book_date_beijing(page, center, visa_type, isAcceptVip):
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
            print(e)

    for i in range(1):
        rspp = pass_choose_visa_type_sec(page, center, visa_type, isAcceptVip)
        if rspp == 'Prime':
            return '放位了'
        if center in need_add_rule:
            if page.ele('.:main-div-container'):
                break
            elif page.ele('.btn btn-primary'):
                if page.ele('.btn btn-primary').text == 'Click Here To Complete Application Form':
                    page.ele('.btn btn-primary').click()
                    fill_out_form(page, center, visa_type)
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
                            print(e)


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
                    fill_out_form(page, center, visa_type)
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
                            print(e)


            else:
                time.sleep(3)
                page.refresh()
                continue
    if center in ['深圳_shenzhen', '广州_guangzhou', '杭州_hangzhou', '南京_nanjing', '上海_shanghai']:
        res_t = VisaTools.pass_pick(page, 3)
        if res_t == '429':
            return
    if page.ele('.col-12 alert alert-danger', timeout=2):
        if 'Appointment slots are not available' in page.ele('.col-12 alert alert-danger').text:
            return '目前还没放位'
        else:
            return '放位了'

    return '放位了'


def book_date(page, center, visa_type, isAcceptVip):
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
            print(e)

    for i in range(1):
        rspp = pass_choose_visa_type_sec(page, center, visa_type, isAcceptVip)
        if rspp == 'Prime':
            return '放位了'
        if center in need_add_rule:
            if page.ele('.:main-div-container'):
                break
            elif page.ele('.btn btn-primary'):
                if page.ele('.btn btn-primary').text == 'Click Here To Complete Application Form':
                    page.ele('.btn btn-primary').click()
                    fill_out_form(page, center, visa_type)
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
                            print(e)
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
                    fill_out_form(page, center, visa_type)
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
                            print(e)


            else:
                time.sleep(3)
                page.refresh()
                continue

    if center in need_add_rule:
        res_t = VisaTools.pass_pick(page, 3)
        if res_t == '429':
            return '目前还没放位'
        if page.ele('.col-12 alert alert-danger'):
            if 'Appointment slots are not available' in page.ele('.col-12 alert alert-danger').text:
                print('目前还没放位')
                return '目前还没放位'
            else:
                return '放位了'
    container = page.ele('.:main-div-container', timeout=20)
    if container:
        print("网络卡顿了")
        return
    time.sleep(5)
    if page.eles('.k-icon k-i-calendar'):
        return '放位了'
    else:
        return '没放位'


def process_one(finalPorx, center, visa_type, isAcceptVip, account, pwd):
    if finalPorx is None:
        co = ChromiumOptions().set_browser_path(r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    else:
        co = ChromiumOptions().set_browser_path(r'C:\Program Files\Google\Chrome\Application\chrome.exe').set_proxy(
            finalPorx)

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
    co.set_local_port(9333)

    # ==========================================
    page = ChromiumPage(addr_or_opts=co)

    try:
        page.get('https://spain.blscn.cn/CHN/Account/LogIn?ReturnUrl=%2FCHN%2Fappointment%2Fnewappointment')

        time.sleep(3)
        page.ele('t:button@tx():Ok', timeout=40).click()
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
                print(e)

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
        res_t = VisaTools.pass_pick(page, 1, pwd)
        if res_t == '429':
            return

        time.sleep(5)
        locLoges = page.eles('.btn-close', timeout=5)
        for locLoge in locLoges:

            try:
                loc = locLoge.rect.location
                locLoge.click()
                time.sleep(5)
                break
            except BaseException as e:
                print(e)
        for i in range(10):
            try:
                if center in need_add_rule:
                    res = book_date(page, center, visa_type, isAcceptVip)
                    if res == '放位了':
                        center_s = '西班牙' + center + '放位'
                        thirdParty.sendNotice(None, 'chen13418886994@163.com', center_s)
                        return '放位了'

                else:
                    res = book_date_beijing(page, center, visa_type, isAcceptVip)
                    if res == '放位了':
                        center_s = '西班牙' + center + '放位'
                        thirdParty.sendNotice(None, 'chen13418886994@163.com', center_s)
                        return '放位了'
            except BaseException as e:
                print(e)
            time.sleep(30)



    except BaseException as e:
        print(e)
        page.get_screenshot(path=r'./err0.png', full_page=True)
    finally:
        try:
            page.get_screenshot(path=r'./finally.png', full_page=True)
            page.quit()
        except BaseException as e:
            print(e)


def fill_out_form(page, center, visa_type):
    time.sleep(2)
    if page.ele('@title=Edit/Complete Applicant Details'):
        page.ele('@title=Edit/Complete Applicant Details', timeout=15).click()
    else:
        if page.eles('#pageMenu'):
            page.get('https://spain.blscn.cn/CHN/appointmentdata/myappointments')
            time.sleep(2)
            if page.ele('@title=Edit/Complete Applicant Details'):
                page.ele('@title=Edit/Complete Applicant Details', timeout=15).click()

    time.sleep(4)

    ses = page.eles('.k-dropdown-wrap k-state-default')
    ses[0].click()
    scrollers = page.eles('.k-list-scroller')

    center = center.split('_')[0]
    city = city_dict[center]
    for locLoge in scrollers:

        try:
            loc = locLoge.rect.location
            locLoge.ele(f'text:{city}').click()

            break
        except BaseException as e:
            print(e)
    time.sleep(1)
    ses[1].click()
    scrollers = page.eles('.k-list-scroller')
    for locLoge in scrollers:

        try:
            loc = locLoge.rect.location
            locLoge.ele('text:Schengen Visa').click()

            break
        except BaseException as e:
            print(e)

    time.sleep(2)
    page.ele('@onclick=VisaTypeProceed();').click()
    time.sleep(10)
    page.ele('xpath://button[contains(@class, "btn-success") and contains(text(), "Accept")]').click()
    time.sleep(5)
    if page.ele('#FirstName'):
        page.ele('#FirstName').input('CHEN', clear=True)
    if page.ele('#SurName', timeout=1):
        page.ele('#SurName', timeout=1).clear()

    if page.ele('#LastName', timeout=1):
        page.ele('#LastName').input('CHEN', clear=True)

    # 出生日期

    fill_kendo_date(page, 'DateOfBirth', '1991-11-11')

    # 出生地
    if page.ele('#PlaceOfBirth', timeout=1):
        page.ele('#PlaceOfBirth').input('GUANGDONG', clear=True)

    # 性别与婚姻状况
    select_kendo_dropdown(page, 'GenderId', 'Male')  # 请根据实际情况填 Male / Female
    select_kendo_dropdown(page, 'MaritalStatusId', "Single")  # Single / Married 等
    # # 强行注入行程日期 (假设你的出发和到达日期)
    fill_kendo_date(page, 'IntendedDateOfArrival', '2026-10-11')
    fill_kendo_date(page, 'IntendedDateOfDeparture', '2026-10-21')

    fill_kendo_date(page, 'TravelDate', '2026-10-11')  # 通常和 Arrival 同一天
    # 1. 从所有大写字母中随机选择 2 个
    letters = ''.join(random.choices(string.ascii_uppercase, k=2))

    # 2. 从所有数字 (0-9) 中随机选择 8 个
    digits = ''.join(random.choices(string.digits, k=8))

    # 3. 拼接在一起
    passport_number = letters + digits
    # # 护照号码
    if page.ele('#PassportNo', timeout=1):
        page.ele('#PassportNo').input(passport_number, clear=True)

    # 🌟 重点 1：护照签发日期与失效日期
    # 注意这里的 ID 没有 "Passport" 前缀！继续使用我们的 JS 注入神技
    fill_kendo_date(page, 'IssueDate', '2026-04-11')  # 签发日期
    fill_kendo_date(page, 'ExpiryDate', '2036-04-10')  # 失效日期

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

    visa_type = purpose_index[visa_type]

    # 🌟 重点 2：护照签发地
    # 普通的输入框，先 clear 清空旧数据再输入，极其稳妥
    if page.ele('#IssuePlace', timeout=1):
        page.ele('#IssuePlace').input('GUANGDONG', clear=True)

    time.sleep(1)
    select_kendo_dropdown(page, 'PurposeOfJourneyId', visa_type)  # 出行目的
    time.sleep(1)
    select_kendo_dropdown(page, 'PurposeOfJourneyId', visa_type)  # 出行目的

    time.sleep(1)

    page.ele('@type=submit').click()
    time.sleep(5)

    if page.ele('.validation-summary mb-3 alert alert-danger validation-summary-valid'):
        err_text = page.ele('.validation-summary mb-3 alert alert-danger validation-summary-valid').text
        err_text = '运行中断，出现申请人信息无法继续的问题' + err_text
        print(err_text)

    alert_text = page.handle_alert(accept=True, timeout=5)

    # 3. 🎯 成功判定逻辑
    if alert_text:
        # 只要抓到了文字，就转成小写看看里面有没有 "successfully"
        if "successfully" in alert_text.lower():
            print(f"🎉 恭喜！编辑绝对成功了！截获系统真实提示: [{alert_text}]")
            # ---> 在这里写你成功后的业务逻辑（比如存数据库、打个勾等） <---
        else:
            err_text = page.ele('.validation-summary mb-3 alert alert-danger validation-summary-valid').text
            print(f"⚠️ 弹出了其他提示（可能是报错或遗漏信息）: [{alert_text}]")
    else:
        print("⏳ 5秒内没有抓到任何弹窗，可能是网络太卡，或者提交根本没反应。")

    print("✅ 当前账号流程执行完毕！")
    time.sleep(1)


def main():
    for a_r in dictAccount:
        try:
            service, pox = auto.getProxRequest7(None)
            finalPorx = pox['http']
            # finalPorx = None
            res = process_one(finalPorx, '杭州_hangzhou', '旅游', 1, a_r[0], a_r[1])
            if res == '放位了':
                return '放位了'
            else:
                print(f"账号 {a_r[0]} 没刷到，切换下一个账号...")
                continue  # ✅ 只是跳过本次循环，继续下一个账号
        except BaseException as e:
            print(e)

    return '没位了'


if __name__ == '__main__':
    # executor = ThreadPoolExecutor(max_workers=5)
    START_HOUR = 16  # 早上 8 点开始
    END_HOUR = 21  # 晚上 9 点 (21点) 停止

    consecutive_failures = 0
    while True:
        now = datetime.now()

        # 🚨 核心修复：必须用 and ！（大于等于8点 且 小于21点）
        # 这样只有在 08:00:00 到 20:59:59 之间才会执行
        if now.hour >= START_HOUR and now.hour < END_HOUR:
            try:
                res = main()
                if res == '放位了':
                    break
            except BaseException as e:
                print(e)
            time.sleep(300)

        else:
            time.sleep(1200)










