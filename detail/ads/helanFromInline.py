from DrissionPage import ChromiumPage, ChromiumOptions

import time
import requests
import json
from datetime import datetime, timedelta
from checkCodeFr import checkCodeFr

france = checkCodeFr()
from porxClass import porxClass

porxClass = porxClass()
import zmail
from bs4 import BeautifulSoup
from loguru import logger
import os
import traceback
# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)

from thirdParty import thirdParty

thirdParty = thirdParty()
class DealWithForm:




    def longin_in(self, page, userName, centerCode):
        if page.ele('#select-country'):
            page.get('https://visas-nl.tlscontact.com/en-us/country/cn')
            time.sleep(5)
            if page.ele(
                    '.TlsButton_tls-button__syUS5 TlsButton_--outline__Gz93Y TlsButton_primary__sPypD TlsButton_--base__NfSqN undefined'):
                page.get(f'https://visas-nl.tlscontact.com/en-us/country/cn/vac/{centerCode}')
                time.sleep(5)
                if page.ele(
                        '.TlsButton_tls-button__syUS5 TlsButton_--outline__Gz93Y TlsButton_primary__sPypD TlsButton_--base__NfSqN !text-sm'):
                    page.eles(
                        '.TlsButton_tls-button__syUS5 TlsButton_--outline__Gz93Y TlsButton_primary__sPypD TlsButton_--base__NfSqN !text-sm')[
                        0].click()
        time.sleep(1)



        if page.ele('#email-input-field'):
            page.ele('#email-input-field').clear()

            page.ele('#email-input-field').input(userName)
            page.wait(20)
            page.ele('#password-input-field').clear()
            page.ele('#password-input-field').input('Visa1288@')
            page.wait(1)
            page.ele('#btn-login').click()
            time.sleep(10)
        else:
            page.ele('.w-5 fill-primary-500 lg:w-7').click()
            time.sleep(1)
            page.ele('#my-application').click()
            time.sleep(5)



    def get_url(self, userName, password):
        time.sleep(20)
        server = zmail.server(userName, password)
        mail = server.get_latest()
        i = 0
        activation_link = None
        for value in mail.values():

            if i == 1:
                html_content = value[0]

                # 解析HTML（lxml是关键，兼容邮件的表格布局）
                soup = BeautifulSoup(html_content, 'lxml')
                # 核心：通过链接文字"Activate my account"精准定位（邮件里这个文字固定）
                link = soup.find('a', text=lambda x: x and 'Activate my account' in x.strip())
                # 拿到链接的href属性，不存在则返回None
                return link['href'] if link else None
                # soup = BeautifulSoup(html_content, 'html.parser')
                # links = soup.find_all('a', href=lambda x: x and 'action-token?key=' in x)
                # if links:
                #     # 取第一个有效链接（通常是 "Activate my account" 按钮的链接）
                #     activation_link = links[0]['href']
                #     print(activation_link)
                #     break
                # i = i + 1

            else:
                i = i + 1
        return activation_link

    def regiest(self, page, logUser, centerCode):

        page.get(f'https://visas-nl.tlscontact.com/en-us/registration?issuerId={centerCode}')

        page.set.window.max()

        page.wait(10)
        page.ele('#email').clear()
        page.wait(1)
        page.ele('#email').input(logUser)
        page.wait(1)
        page.ele('#password').clear()
        page.wait(1)
        page.ele('#password').input('Visa1288@')
        page.wait(1)
        page.ele('#confirm-password').clear()
        page.wait(1)
        page.ele('#confirm-password').input('Visa1288@')
        page.wait(1)
        clicks = page.eles('@aria-label=Check icon')

        page.wait(1)
        clicks[0].click()
        page.wait(1)
        clicks[1].click()
        page.wait(1)
        clicks[2].click()
        page.wait(1)
        page.ele('#submit').click()



    def dealForm(self):
        dictCenter = {
            '北京': 'Beijing',
            '广州': 'Canton',
            '长沙': 'Changsha',
            '成都': 'Chengdu',
            '重庆': 'Chongqing',
            '福州': 'Fuzhou',
            '杭州': 'Hangzhou',
            '济南': 'Jinan',
            '昆明': 'Kunming',
            '南京': 'Nankin',
            '上海': 'Shanghai',
            '沈阳': 'Shenyang',
            '深圳': 'Shenzhen',
            '武汉': 'Wuhan',
            '伦敦': 'London',
            '爱丁堡': 'Edinburgh',
            '曼彻斯特': 'Manchester',
            '西安': 'Xian'
        }
        dictVisaType = {
            '旅游': 'Tourism',
            '商务': 'Business',
            '探亲': 'Family or private visit'
        }

        dictCenterUrl = {
            '北京': 'cnBJS2nl',
            '广州': 'cnCAN2nl',
            '长沙': 'cnCSX2nl',
            '成都': 'cnCNG2nl',
            '重庆': 'cnCKG2nl',
            '福州': 'cnFOC2nl',
            '杭州': 'cnHGH2nl',
            '济南': 'cnTNA2nl',
            '昆明': 'cnKMG2nl',
            '南京': 'cnNKG2nl',
            '上海': 'cnSHA2nl',
            '沈阳': 'cnSHE2nl',
            '深圳': 'cnSZX2nl',
            '武汉': 'cnWUH2nl',
            '伦敦': 'gbLON2nl',
            '西安': 'cnXIY2nl'
        }
        ukcenter = ['伦敦', '爱丁堡', '曼彻斯特']
        dictPassword = {
            'chen13418886130@163.com': 'Woainiccl001@',
            'chen13418886135@163.com': 'Woainiccl001@',
            'chen13418886136@163.com': 'Woainiccl001@',
            'chen13418886137@163.com': 'Woainiccl001@',
            'chen13418886138@163.com': 'Woainiccl001@',
            'chen13418886139@163.com': 'Woainiccl001@',
            'chen13418886140@163.com': 'Woainiccl001@',
            'chen13418886141@163.com': 'Woainiccl001@',
            'chen13418886142@163.com': 'Pass888888888',
            'chen13418886144@163.com': 'Woainiccl001@',
            'chen13418886145@163.com': 'Woainiccl001@',
            'chen13418886146@163.com': 'Woainiccl001@',
            'chen13418886147@163.com': 'Woainiccl001@',
            'chen13418886148@163.com': 'Woainiccl001@',
            'chen13418886114@163.com': 'Woainiccl001@',
            'chen13418886134@163.com': 'Aa123456789!',
            'chen13418886774@163.com': 'Woainiccl001@',
            '759528933@qq.com': 'Zjy15973212818',

            '13432991018@163.com': 'Visa12345678@',
            'huangvisa20240703@163.com': 'Visa12345678@',
            '2794672257@QQ.COM': 'Visa12345678@',
            'chen13418886664@163.com': 'Woainiccl001@'
        }
        while True:
            try:
                flageSuccess = True
                url = 'http://47.113.118.10/auto/auto/get'
                data = {
                    "bookStatue": '2',
                    'country': '荷兰',
                }

                # 发送POST请求
                headers = {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
                response = requests.post(url, data=data, headers=headers)

                # 检查响应
                logger.info(response.text)
                data_dict = json.loads(response.text)
                visaType = data_dict['type']
                center = data_dict['center']

                bookEmail = data_dict['bookEmail']
                bookStatueOpear = data_dict['bookStatueOpear']
                visaTextStatus = data_dict['visaTextStatus']
                id = data_dict['id']
                account = data_dict['fillForm']
                application1 = data_dict['password1']
                application2 = data_dict['password2']
                application3 = data_dict['password3']
                application4 = data_dict['password4']
                application5 = data_dict['password5']
                fra1 = data_dict['fra1']
                fra2 = data_dict['fra2']
                fra3 = data_dict['fra3']
                fra4 = data_dict['fra4']
                fra5 = data_dict['fra5']
                dictApplicationFra = {}
                applicationArr = []
                fraArr = []
                dict1 = {}
                dict2 = {}
                dict3 = {}
                dict4 = {}
                dict5 = {}
                dictArr = []
                fraOldNum = ''

                username = None
                password = ''
                userId = ''
                if application1 is not None and application1 != '':
                    applicationArr.append(application1)
                    dict1[application1] = '1'
                    dict1['application1'] = application1
                    dict1['applicationSurname'] = data_dict['applicationSurname1']
                    dict1['applicationName'] = data_dict['applicationName1']
                    dict1['birthday'] = data_dict['birthday1']
                    dict1['password'] = data_dict['password1']
                    dict1['passwordStarttime'] = data_dict['passwordStarttime1']
                    dict1['passwordEndtime'] = data_dict['passwordEndtime1']
                    dict1['phone'] = data_dict['phone1']
                    dict1['sex'] = data_dict['sex1']
                    dictArr.append(dict1)
                    if fra1 is not None and fra1 != '':
                        fraArr.append(fra1)
                        dictApplicationFra[application1] = fra1
                if application2 is not None and application2 != '':
                    applicationArr.append(application2)
                    dict2[application2] = '2'
                    dict2['application2'] = application2
                    dict2['applicationSurname'] = data_dict['applicationSurname2']
                    dict2['applicationName'] = data_dict['applicationName2']
                    dict2['birthday'] = data_dict['birthday2']
                    dict2['password'] = data_dict['password2']
                    dict2['passwordStarttime'] = data_dict['passwordStarttime2']
                    dict2['passwordEndtime'] = data_dict['passwordEndtime2']
                    dict2['phone'] = data_dict['phone2']
                    dict2['sex'] = data_dict['sex2']
                    dictArr.append(dict2)
                    if fra2 is not None and fra2 != '':
                        fraArr.append(fra2)
                        dictApplicationFra[application2] = fra2

                if application3 is not None and application3 != '':
                    applicationArr.append(application3)
                    dict3[application3] = '3'
                    dict3['application3'] = application3
                    dict3['applicationSurname'] = data_dict['applicationSurname3']
                    dict3['applicationName'] = data_dict['applicationName3']
                    dict3['birthday'] = data_dict['birthday3']
                    dict3['password'] = data_dict['password3']
                    dict3['passwordStarttime'] = data_dict['passwordStarttime3']
                    dict3['passwordEndtime'] = data_dict['passwordEndtime3']
                    dict3['phone'] = data_dict['phone3']
                    dict3['sex'] = data_dict['sex3']
                    dictArr.append(dict3)
                    if fra3 is not None and fra3 != '':
                        fraArr.append(fra3)
                        dictApplicationFra[application3] = fra3
                if application4 is not None and application4 != '':
                    applicationArr.append(application4)
                    dict4[application4] = '4'
                    dict4['application4'] = application4
                    dict4['applicationSurname'] = data_dict.get('applicationSurname4', None)
                    dict4['applicationName'] = data_dict.get('applicationName4', None)
                    dict4['birthday'] = data_dict.get('birthday4', None)
                    dict4['password'] = data_dict.get('password4', None)
                    dict4['passwordStarttime'] = data_dict.get('passwordStarttime4', None)
                    dict4['passwordEndtime'] = data_dict.get('passwordEndtime4', None)
                    dict4['phone'] = data_dict.get('phone4', None)
                    dict4['sex'] = data_dict.get('sex4', None)
                    dictArr.append(dict4)
                    if fra4 is not None and fra4 != '':
                        fraArr.append(fra4)
                        dictApplicationFra[application4] = fra4
                if application5 is not None and application5 != '':
                    applicationArr.append(application5)
                    dict5[application5] = '5'
                    dict5['application5'] = application5
                    dict5['applicationSurname'] = data_dict['applicationSurname5']
                    dict5['applicationName'] = data_dict['applicationName5']
                    dict5['birthday'] = data_dict['birthday5']
                    dict5['password'] = data_dict['password5']
                    dict5['passwordStarttime'] = data_dict['passwordStarttime5']
                    dict5['passwordEndtime'] = data_dict['passwordEndtime5']
                    dict5['phone'] = data_dict['phone5']
                    dict5['sex'] = data_dict['sex5']
                    dictArr.append(dict5)
                    if fra5 is not None and fra5 != '':
                        fraArr.append(fra5)
                        dictApplicationFra[application5] = fra5
                page = None
                # countReturn = 0
                #
                # if countReturn > 2:
                #     print('退出循环')
                #     break
                # countReturn = countReturn + 1

                try:

                    co = ChromiumOptions().set_browser_path(
                        r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe').add_extension(
                        r'.\0.5.3_0')
                    page = ChromiumPage(addr_or_opts=co)
                    page.set.window.max()

                    # 深圳
                    center = str(center).split('_')[0]
                    centerCode = dictCenterUrl[center]
                    password = None
                    logUser = None
                    if bookEmail is not None and bookEmail != '':
                        resp = thirdParty.getOneAccountRecord('荷兰', bookEmail)
                        print('resp', resp)
                        logUser = resp['rows'][0]['account']
                        password = resp['rows'][0]['password']
                        url = 'https://visas-nl.tlscontact.com/en-us'
                        page.get(url, timeout=20)
                    else:
                        c_t = True
                        for i in range(5):
                            resp = thirdParty.getOneAccountRecord('荷兰', None)
                            print('resp', resp)
                            logUser = resp['rows'][0]['account']
                            password = resp['rows'][0]['password']
                            mobilePhone = resp['rows'][0]['mobilePhone']
                            self.regiest(page, logUser, centerCode)
                            time.sleep(5)
                            heading_locator = page.ele('tag:h1@@text():Check your email inbox', timeout=30)

                            if heading_locator:
                                # 提取文本以验证定位成功
                                text_content = heading_locator.text
                                print(f"✅ 成功定位到元素！提取的文本内容为: {text_content}")
                                c_t = False
                                break

                                # 可以在这里继续执行后续的自动化操作
                                # 例如：前往邮箱获取验证码，或进行页面截图等

                            else:
                                # 如果 timeout 时间到了还没找到元素，heading_locator 会为空
                                print("❌ 定位元素失败或超时")
                                page.refresh()  # DrissionPage 对应的刷新页面方法
                                time.sleep(1)
                                continue
                        if c_t:
                            return

                        activation_link = None
                        for i in range(5):
                            if activation_link is None:
                                activation_link = self.get_url(logUser, password)

                        page.get(activation_link)
                        if page.ele('t:button@tx():激活账户'):
                            page.ele('t:button@tx():激活账户').click()
                        if page.ele('t:button@tx():Activate Account'):
                            page.ele('t:button@tx():Activate Account').click()
                        if logUser is not None:
                            bookEmail = logUser
                            try:
                                url = 'http://47.113.118.10/auto/auto/edit'
                                data = {
                                    'id': id,
                                    'bookEmail': logUser
                                }
                                print(data)

                                # 发送POST请求
                                headers = {
                                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
                                response = requests.post(url, data=data, headers=headers)

                                # 检查响应
                                print(response.status_code)
                                print(response.text)

                            except BaseException as e:
                                print(e)

                    logger.info('username:{},password:{}', logUser, password)
                    self.longin_in(page, logUser, centerCode)

                    if page.ele('.bg-surface-container-high text-sm'):
                        page.eles('t:button@tx():Select')[1].click()
                    success = page.eles(
                        '.block rounded-lg px-3 py-1 text-center text-xs font-bold bg-turquoise-500 text-on-primary')
                    if len(success) == len(applicationArr):
                        print('已经完成')
                        return

                    err_text = ''
                    for applicationO in applicationArr:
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
                                stratTime = '2026-11-12'
                                endTime = '2026-11-22'
                                passport = appplicationValueDict['password']
                                passport_issue_date = None
                                passport_expiry_date = None
                                if center in ukcenter:
                                    passport_issue_date = appplicationValueDict['passwordStarttime']
                                    date_obj = datetime.strptime(passport_issue_date, '%d/%m/%Y')

                                    # 将 datetime 对象格式化为目标字符串
                                    passport_issue_date = date_obj.strftime('%Y-%m-%d')

                                    print(passport_issue_date)
                                    passport_expiry_date = appplicationValueDict['passwordEndtime']
                                    date_obj = datetime.strptime(passport_expiry_date, '%d/%m/%Y')

                                    # 将 datetime 对象格式化为目标字符串
                                    passport_expiry_date = date_obj.strftime('%Y-%m-%d')

                                    print(passport_expiry_date)

                                if page.ele(
                                        '.block rounded-lg px-3 py-1 text-center text-xs font-bold bg-warning-500 text-on-surface-variant'):
                                    drafts = page.eles('.border-b border-gray-200 bg-surface-container')
                                    for draft in drafts:
                                        try:
                                            if draft.ele(
                                                    '.block rounded-lg px-3 py-1 text-center text-xs font-bold bg-warning-500 text-on-surface-variant').text == 'Draft':
                                                draft.ele('@aria-label=Edit icon').click()

                                        except BaseException as e:
                                            print(e)


                                elif page.ele('t:span@tx():Add a new applicant'):
                                    page.ele('t:span@tx():Add a new applicant').click()

                                page.wait(10)
                                if page.ele('t:label@tx():Select the reason for your travel'):
                                    page.ele('t:label@tx():Select the reason for your travel').next().click()
                                    page.wait(1)
                                    if visaType == '旅游':
                                        page.ele('t:span@tx():Short stay (<90 days) - Tourism').click()

                                    if visaType == '商务':
                                        page.ele(
                                            't:span@tx():Short stay (<90 days) - Business cultural and sporting events').click()
                                    if visaType == '探亲':
                                        page.ele(
                                            't:span@tx():Short stay (<90 days) - Visiting family or friends ').click()

                                    page.wait(1)
                                if page.ele('t:label@tx():Additional information on the purpose of stay'):
                                    page.ele(
                                        't:label@tx():Additional information on the purpose of stay').next().click()
                                    page.wait(1)

                                    if visaType == '旅游':
                                        page.ele('t:span@tx()=Tourism').click()
                                    if visaType == '商务':
                                        page.ele('t:span@tx()=Business and short professional training').click()
                                    if visaType == '探亲':
                                        page.ele('t:span@tx()=Visiting family/friends').click()

                                    page.wait(1)

                                page.wait(2)
                                if page.ele(
                                        '.TlsButton_tls-button__syUS5 TlsButton_--filled__1vb1H TlsButton_primary__sPypD TlsButton_--base__NfSqN undefined'):
                                    page.ele(
                                        '.TlsButton_tls-button__syUS5 TlsButton_--filled__1vb1H TlsButton_primary__sPypD TlsButton_--base__NfSqN undefined').click()

                                page.ele('@placeholder=Reference number in visa application form').input(fra)
                                page.wait(1)
                                page.ele('#f_pers_surnames').input(surName)
                                page.ele('#f_pers_givennames').input(finalName)
                                if sex == '男性':
                                    page.ele('t:label@tx():Male').click()
                                else:
                                    page.ele('t:label@tx():Female').click()

                                page.ele('#f_pers_birth_date').remove_attr('type')
                                page.wait(1)
                                page.ele('#f_pers_birth_date').input(birthday)
                                page.wait(1)

                                page.ele('#f_pers_birth_date').remove_attr('type')
                                page.ele('#f_pers_birth_date').input(birthday)
                                for i in range(5):
                                    if page.ele('#f_pers_birth_date').value == '' or page.ele(
                                            '#f_pers_birth_date').value is None:
                                        page.wait(5)
                                        page.ele('#f_pers_birth_date').remove_attr('type')
                                        page.ele('#f_pers_birth_date').input(birthday)

                                if page.ele('t:label@tx():Current province of residence*'):
                                    page.ele('t:label@tx():Current province of residence*').next().click()
                                    page.wait(1)
                                    page.ele('t:span@tx():Guangdong').click()
                                    page.wait(1)
                                page.ele('#f_pass_num').input(passport)

                                page.wait(1)
                                if page.ele('t:label@tx():Occupation*'):
                                    page.ele('t:label@tx():Occupation*').next().click()
                                    page.wait(1)
                                    page.ele('t:span@tx():Other').click()

                                if page.ele('t:label@tx():Mobile number*'):
                                    page.ele('t:label@tx():Mobile number*').next().ele('@type=tel').input(phone)
                                    page.wait(1)

                                page.wait(1)
                                if page.ele('t:label@tx():Member state of first entry*'):
                                    page.ele('t:label@tx():Member state of first entry*').next().click()
                                    page.wait(1)
                                    page.ele('t:span@tx():Schengen States').click()

                                page.ele('#fi_trav_origin_departure_date').remove_attr('type')
                                page.ele('#fi_trav_origin_departure_date').input(stratTime)
                                for i in range(5):
                                    if page.ele('#fi_trav_origin_departure_date').value == '' or page.ele(
                                            '#fi_trav_origin_departure_date').value is None:
                                        page.wait(5)
                                        page.ele('#fi_trav_origin_departure_date').remove_attr('type')
                                        page.ele('#fi_trav_origin_departure_date').input(stratTime)
                                page.wait(5)

                                page.ele('#f_trav_departure_date').remove_attr('type')
                                page.ele('#f_trav_departure_date').input(stratTime)
                                for i in range(5):
                                    if page.ele('#f_trav_departure_date').value == '' or page.ele(
                                            '#f_trav_departure_date').value is None:
                                        page.wait(5)
                                        page.ele('#f_trav_departure_date').remove_attr('type')
                                        page.ele('#f_trav_departure_date').input(stratTime)

                                page.wait(5)
                                page.ele('#f_trav_arrival_date').remove_attr('type')
                                page.ele('#f_trav_arrival_date').input(endTime)
                                for i in range(5):
                                    if page.ele('#f_trav_arrival_date').value == '' or page.ele(
                                            '#f_trav_arrival_date').value is None:
                                        page.wait(5)
                                        page.ele('#f_trav_arrival_date').remove_attr('type')
                                        page.ele('#f_trav_arrival_date').input(endTime)
                                page.wait(1)
                                page.ele('t:span@tx():Submit application').click()

                                page.wait(15)
                                if page.ele('t:span@tx():Submit application'):
                                    err_text = err_text + page.ele('.mt-2 text-sm text-red-500').text
                                    print('冲突了', err_text)
                                    page.ele('t:button@tx():Save as draft').click()

                    success = page.eles(
                        '.block rounded-lg px-3 py-1 text-center text-xs font-bold bg-turquoise-500 text-on-primary')
                    if len(success) == len(applicationArr):
                        print('已经完成')
                        # france.saveInfo(center, userId, id)
                        france.saveInfoRecored(id, username)
                        flageSuccess = False
                    if err_text != '':
                        thirdParty.savaFranceRe(id, logUser, err_text)






                except BaseException as e:
                    traceback.print_exc()
                finally:

                    try:
                        if page.ele('@aria-label=User icon'):
                            page.ele('@aria-label=User icon').click()
                            time.sleep(1)
                            page.ele('#logout').click()
                            time.sleep(5)
                    except BaseException as e:
                        traceback.print_exc()

                    time.sleep(5)
                    try:
                        page.quit()
                    except BaseException as e:
                        traceback.print_exc()


            except BaseException as e:
                traceback.print_exc()
                # try:
                #     page.get_screenshot(path=r'./err7.png', full_page=True)
                # except BaseException as e:
                #     print(e)

                time.sleep(180)
            time.sleep(180)


if __name__ == '__main__':
    dealwithForm = DealWithForm()
    dealwithForm.dealForm()




























































































