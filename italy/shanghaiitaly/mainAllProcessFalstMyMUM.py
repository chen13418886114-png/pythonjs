from loguru import logger
import os
from concurrent.futures import ThreadPoolExecutor
import traceback

# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)

from openpyxl import load_workbook
import random
from getOpt import getOpt

getOpt = getOpt()
import json

API_KEY = "pP0QkMJJnDMBomWD"
API_SECRET = "Oxh0bu5ci49ahXC1zd3e43k48V7h1PVF"
from FeihuAPI import FeihuAPI

# 实例化 API 类
HHapi = FeihuAPI(api_key=API_KEY, api_secret=API_SECRET)
from checkTime import checkTime

ct = checkTime()

from thirdParty import thirdParty

thirdParty = thirdParty()

from dealApi import dealApi

dealApi = dealApi()
from porxClass import porxClass

porxClass = porxClass()

from getTokenClassMyMUM import getTokenClass

getTokenClass = getTokenClass()
import time
from dateutil.relativedelta import relativedelta
from datetime import datetime, timedelta

from collections import defaultdict

languageDetailList = ct.getLanguageDetailList()
dictPayTime = {}
dictCount = ct.getCountryDict()
visaDictArr = ct.getVacArr()
needEmailArr = ct.getNeedEmailArr()
yekeList = ct.getYekeList()
notOptArrVac = []
import platform

hostname = platform.node()
set_flag = False
arrimpersonate = ct.getArrimpersonate()
clientsourceList = ct.getClientsourceList()

languageList = ['en', 'zh']
languageDetailDict = {
    'en': 'en-US',
    'zh': 'zh-CN',

}
slowFlag = True
bookfirstArr = {}
failDictAccount = {}
noFastArr = []

forNum = 3  # 请求重试次数
errSleeptimeNum = 30  # 错误时睡眠时长
workTime = 1.1  # 业务逻辑间隔睡眠时长
account_time = 40
mul_time = 10
from ClashProxyManager import ClashProxyManager

manager = ClashProxyManager()
duan_time = 8

class mainProcessFast:
    def mainProcess(self):

        while True:
            # if True:
            if ct.checkTime():
                try:
                    self.process()
                except BaseException:
                    traceback.print_exc()
                time.sleep(10)
            else:
                time.sleep(180)

    def getTokenC(self, countPs, country, value, recored, strCenter, urn, dictVisaTypeKey, pox=None):
        for i in range(2):
            current_time = datetime.now()
            proxies = None

            deguo_flag = False
            if country == '德国':
                deguo_flag = True
                if slowFlag:
                    country = '德国'
                else:
                    country = '德国次急'


            resp = thirdParty.getOneAccountRecord(country, None)
            if deguo_flag:
                country = '德国'

            time.sleep(2)

            accountId = resp['rows'][0]['id']
            logUser = resp['rows'][0]['account']
            password = resp['rows'][0]['password']
            mobilePhone = resp['rows'][0]['mobilePhone']
            resp = thirdParty.getalreadyRecoreds(country, logUser, strCenter)
            dictkey = country + logUser
            keyBF = logUser + country
            listVisaType = visaDictArr[dictVisaTypeKey]
            iCode, countryCode, vacCode, categoryCode = listVisaType
            try:

                print(failDictAccount)

                earthDayStr = failDictAccount[dictkey]
                if earthDayStr is not None:
                    datetime_obj = datetime.strptime(earthDayStr, '%Y-%m-%d %H:%M:%S')
                    if current_time > datetime_obj:
                        failDictAccount.pop(dictkey)
                        print('账户解锁' + dictkey)
                    else:
                        print('账户被锁中' + dictkey)
                        return

            except BaseException:
                traceback.print_exc()

            numTotal = 0
            for record in resp['rows']:
                num = record['applicationNum']
                numTotal = numTotal + num
            lessNum = 5 - numTotal
            if lessNum - 1 >= 0:
                opt = None
                acc = None
                cok = None
                hd = None
                isYeke = False
                if mobilePhone in yekeList:
                    isYeke = True
                str_remark = iCode + countryCode + vacCode + categoryCode
                emailFlag = False

                order_id = None

                for i in range(3):
                    try:

                        if i >= 1:
                            if acc is not None:
                                # if acc == 'Invalid Sender User':
                                #     continue
                                if acc == 'success':
                                    emailFlag = True
                            if emailFlag and  opt is None:
                                if dictCount[country] in ['deu']:
                                    if set_flag:
                                        opt = getOpt.getPhoneOpt(mobilePhone, isYeke, proxies, order_id)
                                    else:
                                        opt = getOpt.getPhoneOpt(mobilePhone, isYeke, None, order_id)

                                    print('opt', opt)
                                if dictCount[country] in ['ita', 'bra']:
                                    # 【修复】将这里的变量改为 j，防止覆盖外层的循环变量
                                    for j in range(5):
                                        if opt is None:
                                            time.sleep(10)

                                            if dictCount[country] in ['ita']:

                                                opt = getOpt.get_italy(logUser, password, 'cf')

                                            else:
                                                opt = dealApi.getEmailOpt(logUser, password)
                                            # 开启代理

                                        print('opt', opt)

                                # '曼彻斯特匈牙利旅游''伦敦匈牙利旅游 爱丁堡奥地利探亲  尼科西亚匈牙利旅游'
                                if str_remark in ['cyphunNICOTA', 'gbrautACEFNF', 'gbrhunNCMTA', 'gbrhunHUN-LONTA']:
                                    opt = dealApi.getEmailOpt(logUser, password)
                                    print('opt', opt)

                        if opt is None:
                            if not emailFlag:
                                acc, cok, hd, proxies, clientsource, order_id, mobilePhone = getTokenClass.getToken(dictCount[country], None,
                                                                                             logUser, password,
                                                                                             mobilePhone, iCode,
                                                                                             accountId, proxies, order_id)
                                if clientsource is not None:
                                    clientsourceList.clear()
                                    clientsourceList.append(clientsource)
                                if acc is not None:
                                    if acc == 'Invalid Sender User':
                                        continue
                                    if acc == 'success':
                                        emailFlag = True

                            if emailFlag:
                                if dictCount[country] in ['ita', 'bra']:

                                    for j in range(5):  # 【修复】改为 j
                                        if opt is None:
                                            time.sleep(10)
                                            if dictCount[country] in ['ita']:
                                                # 关闭代理
                                                try:
                                                    manager.disable_proxy()
                                                except Exception as e:
                                                    print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                                                opt = getOpt.get_italy(logUser, password, 'cf')
                                                try:
                                                    manager.enable_proxy()
                                                    time.sleep(1)
                                                except Exception as e:
                                                    print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")



                                            else:
                                                opt = dealApi.getEmailOpt(logUser, password)
                                            print('opt', opt)
                                    if opt is not None:
                                        acc, cok, hd, proxies, clientsource, order_id, mobilePhone = getTokenClass.getToken(dictCount[country],
                                                                                                     opt, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId,
                                                                                                     proxies, order_id)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)

                                if str_remark in ['cyphunNICOTA', 'gbrautACEFNF', 'gbrhunNCMTA', 'gbrhunHUN-LONTA']:

                                    for i in range(5):
                                        if opt is None:
                                            time.sleep(8)
                                            opt = dealApi.getEmailOpt(logUser, password)
                                    if opt is not None:
                                        acc, cok, hd, proxies, clientsource, order_id, mobilePhone = getTokenClass.getToken(dictCount[country],
                                                                                                     opt, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId,
                                                                                                     proxies, order_id)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)

                                if dictCount[country] in ['deu']:
                                    if acc is not None:
                                        if acc == 'Invalid Sender User':
                                            continue
                                    if set_flag:
                                        opt = getOpt.getPhoneOpt(mobilePhone, isYeke, proxies, order_id)
                                    else:
                                        opt = getOpt.getPhoneOpt(mobilePhone, isYeke, None, order_id)
                                    print('opt', opt)
                                    if opt is not None:
                                        acc, cok, hd, proxies, clientsource, order_id, mobilePhone = getTokenClass.getToken(dictCount[country],
                                                                                                     opt, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId,
                                                                                                     proxies, order_id)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)



                        else:
                            if emailFlag:
                                if acc is not None:
                                    # if acc == 'Invalid Sender User':
                                    #     continue
                                    if acc == 'success':
                                        emailFlag = True
                                if emailFlag:
                                    if str_remark in ['cyphunNICOTA', 'gbrautACEFNF', 'gbrhunNCMTA', 'gbrhunHUN-LONTA']:
                                        for i in range(5):
                                            if opt is None:
                                                time.sleep(8)
                                                opt = dealApi.getEmailOpt(logUser, password)
                                        if opt is not None:
                                            acc, cok, hd, proxies, clientsource, order_id, mobilePhone = getTokenClass.getToken(
                                                dictCount[country],
                                                opt, logUser,
                                                password,
                                                mobilePhone,
                                                iCode, accountId,
                                                proxies, order_id)
                                            if clientsource is not None:
                                                clientsourceList.clear()
                                                clientsourceList.append(clientsource)

                                    elif dictCount[country] in ['deu']:
                                        if opt is None:
                                            if set_flag:
                                                opt = getOpt.getPhoneOpt(mobilePhone, isYeke, proxies, order_id)
                                            else:
                                                opt = getOpt.getPhoneOpt(mobilePhone, isYeke, None, order_id)
                                        if opt is not None:
                                            print('opt', opt)

                                            acc, cok, hd, proxies, clientsource, order_id, mobilePhone = getTokenClass.getToken(
                                                dictCount[country],
                                                opt, logUser,
                                                password,
                                                mobilePhone,
                                                iCode, accountId,
                                                proxies, order_id)
                                            if clientsource is not None:
                                                clientsourceList.clear()
                                                clientsourceList.append(clientsource)

                                    elif dictCount[country] in ['ita', 'bra']:
                                        for j in range(5):  # 【修复】改为 j
                                            if opt is None:
                                                time.sleep(10)
                                                if dictCount[country] in ['ita']:
                                                    # 关闭代理
                                                    opt = getOpt.get_italy(logUser, password, 'cf')
                                                else:
                                                    opt = dealApi.getEmailOpt(logUser, password)
                                                print('opt', opt)
                                        if opt is not None:
                                            acc, cok, hd, proxies, clientsource, order_id, mobilePhone = getTokenClass.getToken(
                                                dictCount[country],
                                                opt, logUser,
                                                password,
                                                mobilePhone,
                                                iCode, accountId,
                                                proxies, order_id)
                                            if clientsource is not None:
                                                clientsourceList.clear()
                                                clientsourceList.append(clientsource)



                                    else:
                                        if acc is not None:
                                            if acc == 'Invalid Sender User':
                                                continue
                                        acc, cok, hd, proxies, clientsource, order_id, mobilePhone = getTokenClass.getToken(dictCount[country],
                                                                                                     None, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId,
                                                                                                     proxies, order_id)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)
                            # else:
                            #     opt = None


                    except Exception:
                        traceback.print_exc()

                        time.sleep(10)
                        print('第二次尝试token')

                    if acc is not None and acc != 'Invalid Sender User' and acc != 'success':
                        break

                opt = None
                if acc == 'Invalid Sender User':
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=300)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    if slowFlag:
                        time.sleep(1200)
                    else:
                        time.sleep(200)

                    return

                if acc == 'success':
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=300)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    if slowFlag:
                        time.sleep(1200)
                    else:
                        time.sleep(200)
                    return
                if acc is None:
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=300)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    if slowFlag:
                        time.sleep(1200)
                    else:
                        time.sleep(200)
                    return
                if cok is None:
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=300)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    if slowFlag:
                        time.sleep(1200)
                    else:
                        time.sleep(200)

                    return

                listV = []

                after_time = current_time + timedelta(minutes=duan_time)
                italy_time = current_time + timedelta(minutes=account_time)
                formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")
                italy_time = italy_time.strftime("%Y-%m-%d %H:%M:%S")
                listV.append(hd)
                listV.append(formatted_time)
                listV.append(cok)
                listV.append(proxies)
                listV.append(italy_time)
                bookfirstArr[keyBF] = listV

                try:
                    thirdParty.sendToken(acc, logUser, cok, country, password, mobilePhone)
                except Exception as e:
                    traceback.print_exc()

                self.dealMainPress(logUser, acc, cok, mobilePhone, password, value, dictVisaTypeKey, pox)
                break

    def __init__(self):
        noneedvaccat = None

        try:
            noneedvaccat = load_workbook(filename='noneedvaccat.xlsx')
            noneedvaccats = noneedvaccat['Sheet1']  # 通过工作表名称选择工作表
            for g in range(1, 300):
                line = 'A' + str(g)
                noNeedVacCatV = noneedvaccats[line].value
                if noNeedVacCatV is not None and noNeedVacCatV != '':
                    if len(noNeedVacCatV) == 0:
                        notOptArrVac.append(noNeedVacCatV)
                    else:
                        if noNeedVacCatV not in notOptArrVac:
                            notOptArrVac.append(noNeedVacCatV)
                else:
                    break
            noneedvaccat.close()

        except BaseException as e:
            traceback.print_exc()
            noneedvaccat.close()
        self.recoredId = None
        self.noFastCount = 0
        self.gFlag = False
        self.executor = ThreadPoolExecutor(max_workers=5)

    def update_request_params_new(self, countryCode, urlName, cok, keyBF, pox, logUser):

        hd = None
        clientsource = None
        for i in range(5):
            if hd is None:
                try:
                    current_time = datetime.now()
                    if countryCode == 'ita':
                        cok, pox, hd, clientsource = getTokenClass.getCfP(cok, countryCode, None, pox, urlName, logUser)
                    else:
                        cok, pox, hd, clientsource = getTokenClass.getCf(cok, countryCode, urlName, logUser)
                    italy_time = None
                    if len(bookfirstArr) > 0:
                        listV = bookfirstArr[keyBF]
                        italy_time = listV[4]
                    else:
                        italy_time = current_time + timedelta(minutes=15)

                    listV = []
                    listV.append(hd)
                    after_time = current_time + timedelta(minutes=duan_time)

                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")
                    listV.append(formatted_time)
                    listV.append(cok)
                    listV.append(pox)
                    listV.append(italy_time)
                    bookfirstArr[keyBF] = listV
                except BaseException as e:
                    traceback.print_exc()
        if clientsource is not None:
            clientsourceList.clear()
            clientsourceList.append(clientsource)
        # random_number = random.randint(0, len(clientsourceList) - 1)
        # clientsource = clientsourceList[random_number]

        random_number = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number]

        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]

        return pox, clientsource, impersonateStr, language, cok, hd

    def update_request_params(self, pox=None):

        random_number = random.randint(0, len(clientsourceList) - 1)
        clientsource = clientsourceList[random_number]

        random_number = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number]

        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]

        return pox, clientsource, impersonateStr, language

    def process(self):

        try:

            resp = thirdParty.getListRecord()

            grouped_records = defaultdict(list)

            for record in resp['rows']:
                # 获取 country 和 center 的组合作为键
                country = record['country']
                center = record['center']
                type = record['type']

                isVip = None
                flagName = str(center).split('_')[0] + country + type

                if flagName in noFastArr:
                    if self.noFastCount % 10 == 0:
                        print('sta no noFastCount')
                    else:
                        print('skip', flagName)
                        continue

                try:
                    isVip = json.loads(record['bookInfoNormal'])['isVip']
                except BaseException as e:
                    pass
                dictVisaTypeKey = str(center).split('_')[0] + country + type
                if isVip is None:

                    if country == '德国':
                        if type in ['研究']:
                            dictVisaTypeKey = str(center).split('_')[0] + country + type
                        else:
                            dictVisaTypeKey = str(center).split('_')[0] + country

                    if country == '意大利':
                        if str(center).split('_')[0] not in ['上海', '杭州', '南京', '深圳', '广州']:
                            dictVisaTypeKey = str(center).split('_')[0] + country
                        else:
                            dictVisaTypeKey = str(center).split('_')[0] + country + type
                else:
                    if isVip == 'Vip':
                        if country == '德国':
                            if type in ['研究']:
                                dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country + type
                            else:
                                dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country

                        if country == '意大利':
                            if str(center).split('_')[0] not in ['上海', '杭州', '南京', '深圳', '广州']:
                                dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country
                            else:
                                dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country + type
                        if country not in ['德国', '意大利']:
                            dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country + type

                # 将记录添加到对应键的列表中
                grouped_records[dictVisaTypeKey].append(record)

            # 如果你想要一个普通的字典而不是 defaultdict

            result_dict = dict(grouped_records)

            self.noFastCount = self.noFastCount + 1

            pox = None

            for key, value in result_dict.items():

                if '德国' in key:
                    pass
                else:
                    continue

                print(f"Key: {key}")
                try:
                    recored = value[0]
                    country = recored['country']
                    center = recored['center']
                    strCenter = str(center).split('_')[0]
                    # ---------------------------------------------------------------

                    # resp = thirdParty.getOneTokenRecord(country, None)
                    # print(resp)
                    # token = resp['rows'][0]
                    # logUser = token['account']
                    # acc = token['token']
                    # cok = token['cockies']
                    # mobilePhone = token['center']
                    # password = token['password']
                    #
                    # self.dealMainPress(logUser, acc, cok, mobilePhone, password, value, key,
                    #                    None)
                    # return

                    # ---------------------------------------------------------------
                    if len(bookfirstArr) > 0:
                        for bkey, bValue in bookfirstArr.items():

                            listV = bookfirstArr[bkey]
                            earthDayStr = listV[4]
                            pox = listV[3]

                            if earthDayStr is not None:
                                current_time = datetime.now()
                                datetime_obj = datetime.strptime(earthDayStr, '%Y-%m-%d %H:%M:%S')
                                if current_time > datetime_obj:
                                    bookfirstArr.pop(bkey)
                                    print('账户过期' + bkey)
                                    if slowFlag:
                                        time.sleep(600)
                                    else:
                                        time.sleep(10)
                        if len(bookfirstArr) == 0:
                            time.sleep(750)
                            self.getTokenC(1, country, value, recored, strCenter, None, key, pox)


                        else:
                            for bkey, bValue in bookfirstArr.items():
                                SlogUser = str(bkey).split(country)[0]
                                resp = thirdParty.getOneTokenRecord(country, SlogUser)
                                # print(resp)
                                token = resp['rows'][0]
                                logUser = token['account']
                                acc = token['token']
                                cok = token['cockies']
                                mobilePhone = token['center']
                                password = token['password']

                                listV = bookfirstArr[bkey]

                                pox = listV[3]
                                self.dealMainPress(logUser, acc, cok, mobilePhone, password, value, key,
                                                   pox)

                    else:
                        self.getTokenC(1, country, value, recored, strCenter, None, key, pox)

                except Exception as e:
                    traceback.print_exc()
                if '意大利' in key:
                    wait_time = random.gauss(110, 10)
                else:
                    wait_time = random.gauss(40, 10)

                time.sleep(wait_time)
            time.sleep(10)


        except BaseException as e:

            traceback.print_exc()
            time.sleep(60)
            # 这里把运行状态改为异常

    def dealMainPress(self, logUser, acc, cok, mobilePhone, password, valueList, dictVisaTypeKey, pox=None):
        urn = None
        resp = None

        countPs = []
        payFullUrl = ''

        recored = valueList[0]
        country = recored['country']
        center = recored['center']

        listVisaType = visaDictArr[dictVisaTypeKey]
        iCode, countryCode, vacCode, categoryCode = listVisaType
        print(f"Country Code: {countryCode}, Vaccine Code: {vacCode}, Category Code: {categoryCode}")

        random_number = random.randint(0, len(clientsourceList) - 1)
        clientsource = clientsourceList[random_number]
        random_number = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number]
        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]
        hd = None
        flagBF = True
        keyBF = logUser + country
        print('bookfirstArr', len(bookfirstArr))
        firLoadTime = None
        if len(bookfirstArr) > 0:
            try:
                listV = bookfirstArr[keyBF]
                if listV is not None:
                    da = listV[1]
                    if da is not None:
                        datetime_obj = datetime.strptime(da, '%Y-%m-%d %H:%M:%S')
                        current_time = datetime.now()
                        if current_time < datetime_obj:
                            flagBF = False
                            hd = listV[0]
                            cok = listV[2]
                            pox = listV[3]
                            firLoadTime = listV[4]
                    if da is not None:
                        datetime_obj = datetime.strptime(da, '%Y-%m-%d %H:%M:%S')
                        after_time = datetime_obj + timedelta(minutes=2)
                        current_time = datetime.now()
                        if current_time < after_time:
                            payStartTime = None
                            if len(dictPayTime) > 0:
                                da1 = dictPayTime[keyBF]
                                if da1 is not None:
                                    payStartTime = datetime.strptime(da1, '%Y-%m-%d %H:%M:%S')

                                else:
                                    payStartTime = datetime.now()
                                    formatted_time = payStartTime.strftime("%Y-%m-%d %H:%M:%S")
                                    dictPayTime[keyBF] = formatted_time
                            else:
                                payStartTime = datetime.now()

                            current_time_pay = datetime.now()

                            elapsed_minutes = (current_time_pay - payStartTime).total_seconds() / 60
                            if elapsed_minutes >= 3:
                                self.executor.submit(self.update_request_params_new, countryCode, 'application-detail',
                                                     cok,
                                                     keyBF, pox, logUser)



            except BaseException as e:
                traceback.print_exc()

        if flagBF:
            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(countryCode,
                                                                                                  'application-detail',
                                                                                                  cok, keyBF, pox,
                                                                                                  logUser)

        if hd is None:
            return

        if urn is None:
            for i in range(2):

                try:
                    resp = dealApi.getFirstBook(logUser, acc, vacCode, countryCode, categoryCode,
                                                pox, impersonateStr, cok, clientsource, language, hd, iCode)

                    if "You are being rate limited" in resp.text:
                        print('You are being rate limited')
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(
                            pox)
                        continue

                    if "Sorry, you have been blocked" in resp.text:
                        print('Sorry, you have been blocked')
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(
                            pox)
                        continue
                    if "Just a moment" in resp.text:
                        print('Just a moment')
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                            countryCode, 'application-detail', cok, keyBF, pox, logUser)
                        continue

                    parsed_data = json.loads(resp.text)
                    error = parsed_data['error']

                    if error is not None:
                        print('error', error)
                        if '4001' in resp.text:
                            return
                        if 'No slots available' in resp.text:
                            return
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                        continue
                except BaseException as e:
                    traceback.print_exc()
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                    continue

                break
            current_time = datetime.now()
            formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")
            print('time:' + formatted_time)
            print(resp.text)

            parsed_data = json.loads(resp.text)
            earliestDate = parsed_data['earliestDate']



            if earliestDate is None:

                print('目前没有位置')
                return

            else:
                random.shuffle(valueList)
                print('valueList', len(valueList))
                time.sleep(workTime)
                # 建立一个 ID -> 状态 的映射关系
                status_mapping = {}

                try:
                    resp_new = thirdParty.getListRecord()


                    for record_new in resp_new['rows']:
                        record__new_id = record_new['id']
                        visa_status = record_new['visaTextStatus']

                        status_mapping[record__new_id] = visa_status

                except BaseException as e:
                    print(e)

                for re in valueList:
                    remarkTicket = False
                    earDate = json.loads(re['bookInfoNormal'])['earDate']

                    sendEmail = json.loads(re['bookInfoNormal'])['email']
                    earliestDateObj = datetime.strptime(earliestDate, "%m/%d/%Y %H:%M:%S")
                    targetTimeObj = datetime.strptime(earDate, "%m/%d/%Y %H:%M:%S")
                    haveMonthArr = []

                    if earliestDateObj < targetTimeObj:
                        remarkTicket = True
                        if True:
                            try:
                                record_id = re['id']
                                # 检查这个 id 是否不在映射字典中
                                if record_id not in status_mapping:
                                    print(f"发现新的记录 ID 说明这个记录已经预约成功了: {record_id}")
                                    continue

                                visaTextStatus = status_mapping[record_id]
                                # 增加安全校验：确保 visaTextStatus 不是 None，且包含目标字符串
                                if visaTextStatus and '该申请人已经有申请' in visaTextStatus:
                                    continue
                            except BaseException as e:
                                print(e)
                    if remarkTicket:
                        if iCode == 'chn':
                            try:
                                thirdParty.sendNotice(None, sendEmail,
                                                      str(center).split('_')[0] + country + hostname + earliestDate)
                            except BaseException as e:
                                traceback.print_exc()
                        else:
                            if iCode in ['are', 'phl', 'usa']:
                                try:
                                    thirdParty.sendNotice(None, sendEmail,
                                                          str(center).split('_')[0] + country + hostname + earliestDate)
                                except BaseException as e:
                                    traceback.print_exc()
                            else:
                                self.executor.submit(thirdParty.sendNoticeMul, sendEmail,
                                                     str(center).split('_')[0] + country)

                        if 'fraFRSNSix' == countryCode + vacCode + categoryCode:
                            return
                        if firLoadTime is not None:
                            try:
                                datetime_obj = datetime.strptime(firLoadTime, '%Y-%m-%d %H:%M:%S')

                                current_time = datetime.now()
                                current_time = current_time + timedelta(minutes=account_time)
                                after_time = datetime_obj + timedelta(minutes=2)
                                if after_time > current_time:
                                    print('运行时间不足')
                                    time.sleep(errSleeptimeNum)
                            except BaseException as e:
                                traceback.print_exc()

                        recored = re

                        password1 = re['password1']
                        if password1 is not None and password1 != '':
                            countPs.append(password1)

                        password2 = re['password2']
                        if password2 is not None and password2 != '':
                            countPs.append(password2)

                        password3 = re['password3']
                        if password3 is not None and password3 != '':
                            countPs.append(password3)
                        password4 = re['password4']
                        if password4 is not None and password4 != '':
                            countPs.append(password4)
                        password5 = re['password5']
                        if password5 is not None and password5 != '':
                            countPs.append(password5)

                        time.sleep(workTime)

                        if urn is None:
                            sucessNumber = 0
                            for psNum in range(1, len(countPs) + 1):
                                if psNum == 1:
                                    print(1)
                                    # time.sleep(62)
                                else:
                                    time.sleep(errSleeptimeNum)
                                    time.sleep(errSleeptimeNum)

                                applicationKey = 'application' + str(psNum)
                                application = re[applicationKey]
                                applicationSurnameKey = 'applicationSurname' + str(psNum)
                                firstName = re[applicationSurnameKey]
                                applicationNameKey = 'applicationName' + str(psNum)
                                lastName = re[applicationNameKey]
                                birthdayKey = 'birthday' + str(psNum)
                                birthday = re[birthdayKey]
                                passwordKey = 'password' + str(psNum)
                                passportNumber = re[passwordKey]
                                passwordStarttimeKey = 'passwordStarttime' + str(psNum)
                                passwordStarttime = re[passwordStarttimeKey]
                                passwordEndtimeKey = 'passwordEndtime' + str(psNum)
                                passportExpirtyDate = re[passwordEndtimeKey]
                                phoneKey = 'phone' + str(psNum)
                                phone = re[phoneKey]
                                sexKey = 'sex' + str(psNum)
                                sex = re[sexKey]
                                urnKey = 'urn' + str(psNum)
                                referenceNumber = re[urnKey]
                                add1 = None
                                dialCode = None
                                mobilePhone1 = None
                                if vacCode in ['HUN-LON', 'QUEZON', 'MAK', 'PNQ', 'ATUSNY']:
                                    mobilePhone1 = phone
                                if vacCode in ['PONY', 'ATUSNY']:
                                    add1 = '1249 E SPENCE AVE TEMPE AZ 85281'
                                    mobilePhone1 = phone
                                if iCode == 'usa':
                                    dialCode = '1'
                                if iCode == 'chn':
                                    dialCode = '86'
                                if iCode == 'gbr':
                                    dialCode = '44'
                                if iCode == 'are':
                                    dialCode = '56'
                                if iCode == 'phl':
                                    dialCode = '63'
                                if sex == '男性':
                                    gender = 0
                                else:
                                    gender = 1
                                if mobilePhone1 is None:
                                    mobilePhone1 = mobilePhone
                                # 解析日期字符串为 datetime 对象
                                date_obj = datetime.strptime(birthday, "%Y-%m-%d")

                                # 格式化 datetime 对象为目标格式
                                dateOfBirth = date_obj.strftime("%d/%m/%Y")

                                pickName = '1.png'
                                strBase64 = None
                                GUID = None

                                if countryCode in ['ita']:
                                    for i in range(forNum):

                                        try:
                                            detailLu = languageDetailDict[language]
                                            strBase64 = dealApi.image_to_base64(pickName)

                                            resp = dealApi.sendPick(logUser, acc, vacCode, countryCode, categoryCode,
                                                                    pox,
                                                                    impersonateStr, cok, clientsource, language,
                                                                    strBase64,
                                                                    detailLu, hd, iCode)
                                            if "You are being rate limited" in resp.text:
                                                print('You are being rate limited')
                                                time.sleep(errSleeptimeNum)
                                                if i == forNum - 1:
                                                    continue
                                                pox, clientsource, impersonateStr, language = self.update_request_params(
                                                    pox)
                                                continue

                                            if "Sorry, you have been blocked" in resp.text:
                                                print('Sorry, you have been blocked')
                                                time.sleep(errSleeptimeNum)
                                                if i == forNum - 1:
                                                    continue
                                                pox, clientsource, impersonateStr, language = self.update_request_params(
                                                    pox)
                                                continue
                                            if "Just a moment" in resp.text:
                                                print('Just a moment')
                                                time.sleep(errSleeptimeNum)
                                                if i == forNum - 1:
                                                    continue
                                                pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                    countryCode, 'your-details', cok, keyBF, pox, logUser)
                                                continue

                                            parsed_data = json.loads(resp.text)
                                            error = parsed_data['error']

                                            if error is not None:

                                                print('error', resp.text)

                                                time.sleep(errSleeptimeNum)
                                                if i == forNum - 1:
                                                    continue
                                                pox, clientsource, impersonateStr, language = self.update_request_params(
                                                    pox)
                                                continue

                                        except BaseException as e:
                                            logger.info(e)
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue

                                        break

                                if countryCode in ['ita', 'pol']:
                                    print(resp.text)
                                    parsed_data = json.loads(resp.text)
                                    GUID = parsed_data['uploadDocumentGUID']
                                    time.sleep(3)

                                for i in range(forNum):

                                    try:

                                        resp = dealApi.creatData(logUser, acc, vacCode, countryCode,
                                                                 categoryCode, firstName, lastName, mobilePhone1,
                                                                 passportNumber,
                                                                 passportExpirtyDate, dateOfBirth, gender, pox,
                                                                 impersonateStr,
                                                                 cok,
                                                                 clientsource, urn, language, referenceNumber, pickName,
                                                                 strBase64, GUID, hd, iCode, add1, dialCode)
                                        if "You are being rate limited" in resp.text:
                                            print('You are being rate limited')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue

                                        if "Sorry, you have been blocked" in resp.text:
                                            print('Sorry, you have been blocked')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue
                                        if "Just a moment" in resp.text:
                                            print('Just a moment')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'your-details', cok, keyBF, pox, logUser)
                                            continue

                                        parsed_data = json.loads(resp.text)
                                        error = parsed_data['error']

                                        if error is not None:
                                            print('error', error)
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue

                                        sucessNumber = sucessNumber + 1
                                    except BaseException as e:
                                        traceback.print_exc()
                                        time.sleep(errSleeptimeNum)
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                        continue

                                    break

                                print(resp.text)

                                parsed_data = json.loads(resp.text)
                                urn = parsed_data['urn']
                                if urn is None or urn == '':
                                    description = parsed_data['error']['description']
                                    if 'You have already booked an appointment' in description:
                                        # 如果已经有预约就删掉这个wsNum重新来
                                        strDescription = application + '该申请人已经有申请'
                                        thirdParty.saveRecoredByVfs(recored['id'], strDescription, 5, None, None,
                                                                    None)

                                    time.sleep(workTime)
                                    return

                            if sucessNumber == len(countPs):
                                if countryCode in needEmailArr:
                                    if country + vacCode + categoryCode not in notOptArrVac:
                                        for i in range(forNum):

                                            try:
                                                resp = dealApi.getOpt(logUser, acc, vacCode, urn, countryCode, pox,
                                                                      impersonateStr, cok, clientsource, language, hd,
                                                                      iCode)
                                                if "You are being rate limited" in resp.text:
                                                    print('You are being rate limited')
                                                    time.sleep(errSleeptimeNum)
                                                    if i == forNum - 1:
                                                        continue
                                                    pox, clientsource, impersonateStr, language = self.update_request_params(
                                                        pox)
                                                    continue

                                                if "Sorry, you have been blocked" in resp.text:
                                                    print('Sorry, you have been blocked')
                                                    time.sleep(errSleeptimeNum)
                                                    if i == forNum - 1:
                                                        continue
                                                    pox, clientsource, impersonateStr, language = self.update_request_params(
                                                        pox)
                                                    continue
                                                if "Just a moment" in resp.text:
                                                    print('Just a moment')
                                                    time.sleep(errSleeptimeNum)
                                                    if i == forNum - 1:
                                                        continue
                                                    pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                        countryCode, 'your-details', cok, keyBF, pox, logUser)
                                                    continue

                                                parsed_data = json.loads(resp.text)
                                                error = parsed_data['error']

                                                if error is not None:
                                                    print('error', error)
                                                    try:

                                                        error = parsed_data['error']
                                                        description = error['description']
                                                        print(description)
                                                        if description == 'OTP delivery method not configured':
                                                            print('不需要opt' + country + vacCode + categoryCode)

                                                            break
                                                    except BaseException as e:
                                                        traceback.print_exc()
                                                    time.sleep(errSleeptimeNum)
                                                    if i == forNum - 1:
                                                        continue
                                                    pox, clientsource, impersonateStr, language = self.update_request_params(
                                                        pox)
                                                    continue


                                            except BaseException as e:
                                                traceback.print_exc()
                                                if i == forNum - 1:
                                                    continue
                                                time.sleep(errSleeptimeNum)
                                                pox, clientsource, impersonateStr, language = self.update_request_params(
                                                    pox)
                                                continue

                                            break

                                        description = ''

                                        parsed_data = json.loads(resp.text)
                                        try:

                                            error = parsed_data['error']
                                            description = error['description']
                                            print(description)
                                        except BaseException as e:
                                            traceback.print_exc()
                                        if description == 'OTP delivery method not configured':
                                            print('不需要opt' + country + vacCode + categoryCode)
                                            lineANum = len(notOptArrVac) + 1
                                            lineANum = 'A' + str(lineANum)

                                            try:
                                                noneedvaccat = load_workbook(filename='noneedvaccat.xlsx')
                                                noneedvaccats = noneedvaccat['Sheet1']  # 通过工作表名称选择工作表
                                                noneedvaccats[lineANum] = country + vacCode + categoryCode
                                                noneedvaccat.save('noneedvaccat.xlsx')

                                            except BaseException as e:
                                                traceback.print_exc()

                                            self.secondDeal(acc, categoryCode, center,
                                                            clientsource, cok, country, countryCode, earliestDate,
                                                            errSleeptimeNum,
                                                            forNum, impersonateStr, language, logUser,
                                                            pox, resp, urn, vacCode, workTime,
                                                            recored, valueList, countPs, mobilePhone, password,
                                                            haveMonthArr, dictVisaTypeKey, hd, keyBF, iCode)

                                        else:
                                            print(resp.text)

                                            for i in range(forNum):
                                                opt = None
                                                for i in range(5):
                                                    if opt is None:
                                                        time.sleep(7)
                                                        if countryCode == 'ita':

                                                            # 关闭代理
                                                            try:
                                                                manager.disable_proxy()
                                                            except Exception as e:
                                                                print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                                                            opt = getOpt.get_italy(logUser, password, 'cf')
                                                            try:
                                                                manager.enable_proxy()
                                                                time.sleep(1)
                                                            except Exception as e:
                                                                print(f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")


                                                        else:
                                                            opt = dealApi.getEmailOpt(logUser, password)

                                                try:
                                                    resp = dealApi.configOpt(logUser, acc, vacCode, urn, opt,
                                                                             countryCode,
                                                                             pox,
                                                                             impersonateStr, cok, clientsource,
                                                                             language, hd, iCode)
                                                    if "You are being rate limited" in resp.text:
                                                        print('You are being rate limited')
                                                        time.sleep(errSleeptimeNum)
                                                        if i == forNum - 1:
                                                            continue
                                                        pox, clientsource, impersonateStr, language = self.update_request_params(
                                                            pox)
                                                        continue

                                                    if "Sorry, you have been blocked" in resp.text:
                                                        print('Sorry, you have been blocked')
                                                        time.sleep(errSleeptimeNum)
                                                        if i == forNum - 1:
                                                            continue
                                                        pox, clientsource, impersonateStr, language = self.update_request_params(
                                                            pox)
                                                        continue
                                                    if "Just a moment" in resp.text:
                                                        print('Just a moment')
                                                        time.sleep(errSleeptimeNum)
                                                        if i == forNum - 1:
                                                            continue
                                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                            countryCode, 'your-details', cok, keyBF, pox, logUser)
                                                        continue
                                                    parsed_data = json.loads(resp.text)
                                                    error = parsed_data['error']

                                                    if error is not None:
                                                        print('error')
                                                        if i == forNum - 1:
                                                            continue
                                                        time.sleep(errSleeptimeNum)
                                                        pox, clientsource, impersonateStr, language = self.update_request_params(
                                                            pox)
                                                        continue

                                                except BaseException as e:
                                                    traceback.print_exc()
                                                    if i == forNum - 1:
                                                        continue
                                                    time.sleep(errSleeptimeNum)
                                                    pox, clientsource, impersonateStr, language = self.update_request_params(
                                                        pox)
                                                    continue
                                                break

                                            print(resp.text)

                                            parsed_data = json.loads(resp.text)
                                            isBlag = parsed_data['isOTPValidated']
                                            print(isBlag)

                                            if isBlag == False:
                                                time.sleep(30)
                                                for i in range(forNum):

                                                    try:
                                                        resp = dealApi.getOpt(logUser, acc, vacCode, urn,
                                                                              countryCode,
                                                                              pox,
                                                                              impersonateStr, cok, clientsource,
                                                                              language, hd, iCode)
                                                        if "Just a moment" in resp.text:
                                                            print('Just a moment')
                                                            time.sleep(errSleeptimeNum)
                                                            if i == forNum - 1:
                                                                continue
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox, logUser)
                                                            continue

                                                    except BaseException as e:
                                                        traceback.print_exc()
                                                        if i == forNum - 1:
                                                            continue
                                                        time.sleep(errSleeptimeNum)
                                                        pox, clientsource, impersonateStr, language = self.update_request_params(
                                                            pox)
                                                        continue

                                                    break

                                                print(resp.text)

                                                for i in range(forNum):
                                                    opt = None
                                                    for i in range(5):
                                                        if opt is None:
                                                            time.sleep(15)
                                                            if countryCode == 'ita':

                                                                # 关闭代理
                                                                try:
                                                                    manager.disable_proxy()
                                                                except Exception as e:
                                                                    print(
                                                                        f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")
                                                                opt = getOpt.get_italy(logUser, password, 'cf')
                                                                try:
                                                                    manager.enable_proxy()
                                                                    time.sleep(1)
                                                                except Exception as e:
                                                                    print(
                                                                        f"⚠️ 获取代理失败，等待 10 秒后重试... 错误: {e}")



                                                            else:
                                                                opt = dealApi.getEmailOpt(logUser, password)

                                                    try:
                                                        resp = dealApi.configOpt(logUser, acc, vacCode, urn, opt,
                                                                                 countryCode,
                                                                                 pox, impersonateStr, cok,
                                                                                 clientsource,
                                                                                 language, hd, iCode)
                                                        if "Just a moment" in resp.text:
                                                            print('Just a moment')
                                                            time.sleep(errSleeptimeNum)
                                                            if i == forNum - 1:
                                                                continue
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox, logUser)
                                                            continue

                                                    except BaseException as e:
                                                        traceback.print_exc()
                                                        if i == forNum - 1:
                                                            continue
                                                        time.sleep(errSleeptimeNum)
                                                        pox, clientsource, impersonateStr, language = self.update_request_params(
                                                            pox)
                                                        continue

                                                    break

                                                print(resp.text)

                                                parsed_data = json.loads(resp.text)
                                                isBlag = parsed_data['isOTPValidated']
                                                print('optResult', isBlag)

                                                if isBlag == False:
                                                    print('emailOpt Fail')
                                                    thirdParty.saveRecoredByVfs(recored['id'], '邮箱验证码接收不到',
                                                                                5,
                                                                                None,
                                                                                None,
                                                                                None)
                                                    continue
                                            else:

                                                self.secondDeal(acc, categoryCode, center,
                                                                clientsource, cok, country, countryCode,
                                                                earliestDate, errSleeptimeNum,
                                                                forNum, impersonateStr, language, logUser, pox, resp,
                                                                urn, vacCode, workTime,
                                                                recored, valueList, countPs, mobilePhone, password,
                                                                haveMonthArr, dictVisaTypeKey, hd, keyBF, iCode)
                                    else:
                                        self.secondDeal(acc, categoryCode, center,
                                                        clientsource, cok, country, countryCode, earliestDate,
                                                        errSleeptimeNum,
                                                        forNum, impersonateStr, language, logUser, pox, resp, urn,
                                                        vacCode, workTime,
                                                        recored, valueList, countPs, mobilePhone, password,
                                                        haveMonthArr,
                                                        dictVisaTypeKey, hd, keyBF, iCode)
                                else:

                                    self.secondDeal(acc, categoryCode, center,
                                                    clientsource, cok, country, countryCode, earliestDate,
                                                    errSleeptimeNum,
                                                    forNum, impersonateStr, language, logUser, pox, resp, urn, vacCode,
                                                    workTime,
                                                    recored, valueList, countPs, mobilePhone, password, haveMonthArr,
                                                    dictVisaTypeKey, hd, keyBF, iCode)
                            else:

                                thirdParty.saveRecoredByVfs(recored['id'], '生成的表格人数匹配不上', 5, None, None,
                                                            None)

                        else:
                            self.secondDeal(acc, categoryCode, center,
                                            clientsource, cok, country, countryCode, earliestDate, errSleeptimeNum,
                                            forNum, impersonateStr, language, logUser, pox, resp, urn, vacCode,
                                            workTime,
                                            recored, valueList, countPs, mobilePhone, password, haveMonthArr,
                                            dictVisaTypeKey,
                                            hd, keyBF, iCode)
                    else:
                        print('位置不合适')

        else:
            self.secondDeal(acc, categoryCode, center,
                            clientsource, cok, country, countryCode, None, errSleeptimeNum,
                            forNum, impersonateStr, language, logUser, pox, resp, urn, vacCode, workTime,
                            recored, valueList, countPs, mobilePhone, password, [], dictVisaTypeKey, None, keyBF, iCode)

    def secondDeal(self, acc, categoryCode, center,
                   clientsource, cok, country, countryCode, earliestDate, errSleeptimeNum,
                   forNum, impersonateStr, language, logUser, pox, resp, urn, vacCode, workTime,
                   recored, valueList, countPs, mobilePhone, password, haveMonthArr, dictVisaTypeKey, hd, keyBF, iCode):
        bookDate = ''
        checkNoticeDateArr = []
        notPaysuccessFlag = False
        payFullUrl = None
        paysuccessFlag = False

        for i987 in range(2):
            if notPaysuccessFlag:
                continue
            if paysuccessFlag:
                continue
            ownDate = None
            if len(haveMonthArr) > 0:
                if len(haveMonthArr) > i987:
                    ownDate = '01' + '/' + haveMonthArr[i987] + '/' + '2025'
                else:
                    continue

            else:
                ownDate = '01' + '/' + str(earliestDate).split('/')[0] + '/' + \
                          str(earliestDate).split('/')[2].split(' ')[0]
                if i987 == 1:
                    date_format = "%d/%m/%Y"
                    date_obj = datetime.strptime(ownDate, date_format).date()

                    # 加上一个月
                    next_month = date_obj + relativedelta(months=1)
                    ownDate = next_month.strftime(date_format)

            time.sleep(workTime)

            for i in range(forNum):

                try:
                    resp = dealApi.getDetail(logUser, acc, vacCode, urn,
                                             ownDate,
                                             countryCode,
                                             categoryCode, pox, impersonateStr,
                                             cok,
                                             clientsource, language, hd, iCode)
                    if "You are being rate limited" in resp.text:
                        print('You are being rate limited')
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(
                            pox)
                        continue

                    if "Sorry, you have been blocked" in resp.text:
                        print('Sorry, you have been blocked')
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(
                            pox)
                        continue
                    if "Just a moment" in resp.text:
                        print('Just a moment')
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                            countryCode, 'book-appointment', cok, keyBF, pox, logUser)
                        continue

                    parsed_data = json.loads(resp.text)
                    error = parsed_data['error']

                    if error is not None:
                        print(error)
                        if i == forNum - 1:
                            continue
                        time.sleep(errSleeptimeNum)
                        pox, clientsource, impersonateStr, language = self.update_request_params(
                            pox)
                        continue

                except BaseException as e:
                    traceback.print_exc()
                    if i == forNum - 1:
                        continue
                    time.sleep(errSleeptimeNum)
                    pox, clientsource, impersonateStr, language = self.update_request_params(
                        pox)
                    continue

                break

            print(resp.text)

            parsed_data = json.loads(resp.text)

            calendars = parsed_data['calendars']
            calendars = {item["date"] for item in calendars}

            # 转换为列表（如果需要）
            calendars = list(calendars)
            random.shuffle(calendars)
            if calendars is not None:

                getDate = json.loads(recored['bookInfoNormal'])['getDate']
                try:
                    delay = json.loads(recored['bookInfoNormal'])['delay']

                    # 获取当前日期
                    today = datetime.now()
                    for delayNum in range(1, delay + 1):
                        print(delayNum)
                        # 加1天得到明天的日期
                        tomorrow = today + timedelta(days=delayNum)

                        # 格式化明天的日期为MM/DD/YYYY格式
                        formatted_tomorrow = tomorrow.strftime('%m/%d/%Y')

                        # 检查明天的日期是否在数组中
                        if formatted_tomorrow in getDate:
                            getDate.remove(formatted_tomorrow)
                            print(f"已删除日期: {formatted_tomorrow}")
                            print('更新后的数组:', getDate)



                except BaseException as e:
                    traceback.print_exc()

                count1 = 0
                ticketFlagH = False
                for dateFirst1 in calendars:
                    if dateFirst1 in getDate:
                        ticketFlagH = True
                        count1 = 1
                        break
                if not ticketFlagH:
                    for re in valueList:
                        getDate1 = json.loads(re['bookInfoNormal'])['getDate']
                        for dateFirst2 in calendars:
                            if dateFirst2 in getDate1:
                                listNew = []
                                listNew.append(re)
                                self.dealMainPress(logUser, acc, cok, mobilePhone, password, listNew, dictVisaTypeKey,
                                                   None)

                if not ticketFlagH:
                    continue

                for dateFirst in calendars:

                    for dateStr in getDate:
                        if dateFirst == dateStr:
                            if countryCode in ['prt']:
                                try:
                                    thirdParty.sendNotice(None, 'chen13418886994@163.com',
                                                          str(center).split('_')[
                                                              0] + '具体日期：' + country + hostname + earliestDate)
                                except BaseException as e:
                                    traceback.print_exc()

                            print(dateFirst)
                            dateFirstList = str(dateFirst).split('/')
                            finalDate = dateFirstList[1] + '/' + \
                                        dateFirstList[0] + '/' + \
                                        dateFirstList[2]
                            print(finalDate)
                            if notPaysuccessFlag:
                                continue

                            time.sleep(workTime)
                            for i in range(mul_time):

                                try:
                                    resp = dealApi.getTime(logUser, acc,
                                                           vacCode, urn,
                                                           finalDate,
                                                           countryCode,
                                                           categoryCode,
                                                           pox,
                                                           impersonateStr,
                                                           cok,
                                                           clientsource,
                                                           language, hd, iCode)
                                    if "You are being rate limited" in resp.text:
                                        print('You are being rate limited')
                                        time.sleep(errSleeptimeNum)
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language = self.update_request_params(
                                            pox)
                                        continue

                                    if "Sorry, you have been blocked" in resp.text:
                                        print('Sorry, you have been blocked')
                                        time.sleep(errSleeptimeNum)
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language = self.update_request_params(
                                            pox)
                                        continue
                                    if "Just a moment" in resp.text:
                                        print('Just a moment')
                                        time.sleep(errSleeptimeNum)
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                            countryCode, 'book-appointment', cok, keyBF, pox, logUser)
                                        continue

                                    parsed_data = json.loads(resp.text)
                                    error = parsed_data['error']

                                    if error is not None:
                                        print(error)
                                        if i == forNum - 1:
                                            continue
                                        time.sleep(errSleeptimeNum)

                                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                        continue

                                except BaseException as e:
                                    traceback.print_exc()

                                    if i == forNum - 1:
                                        continue
                                    time.sleep(errSleeptimeNum)

                                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                    continue

                                break

                            print(resp.text)

                            parsed_data = json.loads(resp.text)
                            dateListSlots = parsed_data['slots']
                            if dateListSlots is not None:
                                # random_number = random.randint(0, len(dateListSlots) - 1)
                                random.shuffle(dateListSlots)
                                time.sleep(workTime)
                                for i in range(len(dateListSlots)):
                                    timeslot = dateListSlots[i]

                                    allocationId = timeslot['allocationId']
                                    try:
                                        resp = dealApi.configOrder(
                                            logUser,
                                            acc,
                                            vacCode,
                                            urn,
                                            allocationId,
                                            pox,
                                            impersonateStr,
                                            cok,
                                            clientsource, countryCode,
                                            language, hd, iCode)
                                        if "You are being rate limited" in resp.text:
                                            print('You are being rate limited')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue

                                        if "Sorry, you have been blocked" in resp.text:
                                            print('Sorry, you have been blocked')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue
                                        if "Just a moment" in resp.text:
                                            print('Just a moment')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'review-pay', cok, keyBF, pox, logUser)
                                            continue

                                        parsed_data = json.loads(resp.text)
                                        error = parsed_data['error']

                                        if error is not None:

                                            logger.info(error)
                                            if i == forNum - 1:
                                                continue
                                            time.sleep(
                                                errSleeptimeNum)
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue
                                        notPaysuccessFlag = True



                                    except BaseException as e:
                                        logger.info(e)

                                        if i == forNum - 1:
                                            continue
                                        time.sleep(errSleeptimeNum)
                                        pox, clientsource, impersonateStr, language = self.update_request_params(
                                            pox)

                                        continue
                                    break
                                logger.info(resp.text)

                                parsed_data = json.loads(resp.text)
                                try:
                                    payUrl = parsed_data['URL']
                                    payLoad = parsed_data['payLoad']
                                    payFullUrl = payUrl + '?' + f'payLoad={payLoad}'
                                    logger.info(payFullUrl)
                                    time.sleep(workTime)
                                    paysuccessFlag = True
                                    try:
                                        applicationName = recored['application1']
                                        thirdParty.sendNoticeSuccess(center, applicationName)
                                    except (KeyError, TypeError):
                                        logger.info("无法获取申请人的姓名或记录为空")

                                except BaseException as e:
                                    traceback.print_exc()

        if payFullUrl != '':
            try:
                thirdParty.saveRecoredByVfs(recored['id'], None, 3, logUser, bookDate, None,
                                            urn, None,
                                            None, payFullUrl, 1)
            except BaseException as e:
                traceback.print_exc()
            payFullUrl = ''
        else:
            if notPaysuccessFlag:
                if countryCode in ['ita']:
                    try:
                        thirdParty.saveRecoredByVfs(recored['id'],
                                                    '预约完成,请过5分钟后下载预约信', 3,
                                                    logUser,
                                                    bookDate,
                                                    None,
                                                    urn, None, None)
                    except BaseException as e:
                        traceback.print_exc()

        try:
            thirdParty.sendNotice(None, checkNoticeDateArr, str(center).split('_')[0] + country)
        except BaseException as e:
            traceback.print_exc()

        try:
            if countryCode in ['ita']:
                if notPaysuccessFlag:
                    thirdParty.saveAlreadyRecord(country, logUser, len(countPs),
                                                 str(center).split('_')[0],
                                                 bookDate)
            else:
                if paysuccessFlag:
                    thirdParty.saveAlreadyRecord(country, logUser, len(countPs),
                                                 str(center).split('_')[0],
                                                 bookDate)


        except BaseException as e:
            traceback.print_exc()


if __name__ == '__main__':
    mainProcess = mainProcessFast()
    while True:
        try:
            mainProcess.mainProcess()
        except BaseException as e:
            traceback.print_exc()

        time.sleep(60)
