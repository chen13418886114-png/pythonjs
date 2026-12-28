from loguru import logger
import os
from concurrent.futures import ThreadPoolExecutor

# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)

from checkTime import checkTime
import platform
from openpyxl import load_workbook
import random
from getOpt import getOpt

getOpt = getOpt()
import json

ct = checkTime()

from thirdParty import thirdParty

thirdParty = thirdParty()

from dealApi import dealApi

dealApi = dealApi()
from porxClass import porxClass

porxClass = porxClass()

from getTokenClassMyFast import getTokenClass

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

hostname = platform.node()

arrimpersonate = ct.getArrimpersonate()
clientsourceList = ct.getClientsourceList()

languageList = ['en', 'zh']
languageDetailDict = {
    'en': 'en-US',
    'zh': 'zh-CN',

}

proxArr = [1]
bookfirstArr = {}

oneDictAccountUrnCount = {}
twoDictAccountUrnCount = {}
threeDictAccountUrnCount = {}
fourDictAccountUrnCount = {}
fiveDictAccountUrnCount = {}
earthdayDictArr = {}
failDictAccount = {}
failDictimpersonate = {}
noFastArr = []


class mainProcessFast:
    def mainProcess(self):
        # getTokenClass.saveSec()
        while True:
            # if True:
            if ct.checkTime():
                try:
                    self.process()
                except BaseException as e:
                    print(e)

    def getTokenC(self, countPs, country, value, recored, strCenter, urn, dictVisaTypeKey, pox=None):
        for i in range(2):
            current_time = datetime.now()
            proxies = None
            resp = thirdParty.getOneAccountRecord(country, None)
            print(resp)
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
                        print('账户解锁' + dictkey)
                    else:
                        print('账户被锁中' + dictkey)
                        return

            except BaseException as e:
                print(e)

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

                for i in range(3):
                    try:
                        # continue
                        if i == 1:
                            if acc is not None:
                                if acc == 'Invalid Sender User':
                                    continue
                            if dictCount[country] in ['ita', 'deu']:
                                opt = getOpt.getPhoneOpt(mobilePhone, isYeke)
                                print('opt', opt)
                            if strCenter in ['尼科西亚']:
                                opt = dealApi.getEmailOpt(logUser, password)

                        if opt is None:

                            acc, cok, hd, proxies = getTokenClass.getToken(dictCount[country], None, logUser, password,
                                                                           mobilePhone, iCode, accountId)
                            if strCenter in ['尼科西亚']:
                                for i in range(5):
                                    if opt is None:
                                        time.sleep(8)
                                        opt = dealApi.getEmailOpt(logUser, password)
                                acc, cok, hd, proxies = getTokenClass.getToken(dictCount[country], opt, logUser,
                                                                               password, mobilePhone, iCode, accountId)

                            if dictCount[country] in ['ita', 'deu']:
                                if acc is not None:
                                    if acc == 'Invalid Sender User':
                                        continue
                                opt = getOpt.getPhoneOpt(mobilePhone, isYeke)
                                print('opt', opt)

                                acc, cok, hd, proxies = getTokenClass.getToken(dictCount[country], opt, logUser,
                                                                               password, mobilePhone, iCode, accountId)
                        else:
                            if strCenter in ['尼科西亚']:
                                for i in range(5):
                                    if opt is None:
                                        time.sleep(8)
                                        opt = dealApi.getEmailOpt(logUser, password)
                                acc, cok, hd, proxies = getTokenClass.getToken(dictCount[country], opt, logUser,
                                                                               password, mobilePhone, iCode, accountId)
                            elif dictCount[country] in ['ita', 'deu']:
                                if acc is not None:
                                    if acc == 'Invalid Sender User':
                                        continue
                                opt = getOpt.getPhoneOpt(mobilePhone, isYeke)
                                print('opt', opt)

                                acc, cok, hd, proxies = getTokenClass.getToken(dictCount[country], opt, logUser,
                                                                               password, mobilePhone, iCode, accountId)
                            else:
                                if acc is not None:
                                    if acc == 'Invalid Sender User':
                                        continue
                                acc, cok, hd, proxies = getTokenClass.getToken(dictCount[country], None, logUser,
                                                                               password, mobilePhone, iCode, accountId)

                    except Exception as e:
                        print(e)
                        time.sleep(10)
                        print('第二次尝试token')
                        continue
                    break

                opt = None
                if acc == 'Invalid Sender User':
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=600)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    time.sleep(120)
                    return
                if acc is None:
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=600)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    time.sleep(120)
                    return
                if cok is None:
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=600)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    time.sleep(120)

                    return

                listV = []
                listV.append(hd)
                after_time = current_time + timedelta(minutes=8)
                italy_time = current_time + timedelta(minutes=28)
                formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")
                italy_time = italy_time.strftime("%Y-%m-%d %H:%M:%S")
                listV.append(formatted_time)
                listV.append(cok)
                listV.append(proxies)
                listV.append(italy_time)
                bookfirstArr[keyBF] = listV

                try:
                    thirdParty.sendToken(acc, logUser, cok, country, password, mobilePhone)
                except Exception as e:
                    print(e)

                self.dealMainPress(logUser, acc, cok, mobilePhone, password, value, dictVisaTypeKey, pox)
                break

    def __init__(self):
        self.recoredId = None
        self.noFastCount = 0
        self.gFlag = False
        self.loginStartTime = datetime.now()
        self.executor = ThreadPoolExecutor(max_workers=5)

    def update_request_params_new(self, countryCode, urlName, cok, keyBF, pox):
        hd = None
        for i in range(5):
            if hd is None:
                try:
                    current_time = datetime.now()
                    if countryCode == 'ita':
                        cok, pox, hd = getTokenClass.getCfP(cok, countryCode, None, pox, urlName)
                    else:
                        cok, pox, hd = getTokenClass.getCf(cok, countryCode, urlName)
                    italy_time = None
                    if len(bookfirstArr) > 0:
                        listV = bookfirstArr[keyBF]
                        italy_time = listV[4]
                    else:
                        italy_time = current_time + timedelta(minutes=15)

                    listV = []
                    listV.append(hd)
                    after_time = current_time + timedelta(minutes=8)

                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")
                    listV.append(formatted_time)
                    listV.append(cok)
                    listV.append(pox)
                    listV.append(italy_time)
                    bookfirstArr[keyBF] = listV
                except BaseException as e:
                    print(e)

        random_number = random.randint(0, len(clientsourceList) - 1)
        clientsource = clientsourceList[random_number]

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
                if country != '意大利':
                    continue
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
                    print(e)
                dictVisaTypeKey = str(center).split('_')[0] + country + type
                if isVip is None:

                    if country == '德国':
                        if type in ['研究']:
                            dictVisaTypeKey = str(center).split('_')[0] + country + type
                        else:
                            dictVisaTypeKey = str(center).split('_')[0] + country

                    if country == '意大利':
                        if str(center).split('_')[0] not in ['上海', '杭州', '南京']:
                            dictVisaTypeKey = str(center).split('_')[0] + country
                else:
                    if isVip == 'Vip':
                        if country == '德国':
                            if type in ['研究']:
                                dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country + type
                            else:
                                dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country

                        if country == '意大利':
                            if str(center).split('_')[0] not in ['上海', '杭州', '南京']:
                                dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country
                            else:
                                dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country + type

                            #


                # 将记录添加到对应键的列表中
                grouped_records[dictVisaTypeKey].append(record)

            # 如果你想要一个普通的字典而不是 defaultdict

            result_dict = dict(grouped_records)

            self.noFastCount = self.noFastCount + 1

            pox = None

            for key, value in result_dict.items():

                print(f"Key: {key}")
                try:
                    recored = value[0]
                    country = recored['country']
                    center = recored['center']
                    strCenter = str(center).split('_')[0]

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
                        if len(bookfirstArr) == 0:

                            self.getTokenC(1, country, value, recored, strCenter, None, key, pox)
                            time.sleep(150)

                        else:
                            if len(bookfirstArr) < 2:

                                if len(bookfirstArr) != 0:
                                    current_time_login = datetime.now()
                                    elapsed_minutes = (current_time_login - self.loginStartTime).total_seconds() / 60
                                    if elapsed_minutes >= 3:
                                        self.loginStartTime = current_time_login

                                        self.executor.submit(self.getTokenC, 1, country, value, recored, strCenter, None,
                                                        key,
                                                        pox)

                            for bkey, bValue in bookfirstArr.items():
                                SlogUser = str(bkey).split(country)[0]
                                resp = thirdParty.getOneTokenRecord(country, SlogUser)
                                print(resp)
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
                                slTIme = 80 / len(bookfirstArr)
                                print('当前的睡眠时间：', slTIme)
                                time.sleep(slTIme)

                    else:
                        self.getTokenC(1, country, value, recored, strCenter, None, key, pox)

                except Exception as e:
                    print(e)
                time.sleep(5)
            time.sleep(5)


        except BaseException as e:

            print(e)
            time.sleep(60)
            # 这里把运行状态改为异常

    def dealMainPress(self, logUser, acc, cok, mobilePhone, password, valueList, dictVisaTypeKey, pox=None):
        urn = None
        # print(failDictimpersonate)
        notPaysuccessFlag = False
        paysuccessFlag = False

        noneedvaccat = load_workbook(filename='noneedvaccat.xlsx')
        noneedvaccats = noneedvaccat['Sheet1']  # 通过工作表名称选择工作表
        for g in range(1, 300):
            line = 'A' + str(g)
            noNeedVacCat = noneedvaccats[line].value
            if noNeedVacCat is not None and noNeedVacCat != '':
                notOptArrVac.append(noNeedVacCat)
            else:
                break

        resp = None
        errSleeptimeNum = 15
        forNum = 3
        workTime = 5
        chooseDetailTimesStr = ''
        bookData = None
        countPs = []
        payFullUrl = ''
        isContinue = False

        firstMoth = []
        lastMoth = []
        recored = valueList[0]
        type = recored['type']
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
        # print('bookfirstArr', bookfirstArr)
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
                                executor = ThreadPoolExecutor(max_workers=5)
                                executor.submit(self.update_request_params_new, countryCode, 'application-detail',
                                                cok,
                                                keyBF, pox)

            except BaseException as e:
                print(e)

        if flagBF:
            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(countryCode,
                                                                                                  'application-detail',
                                                                                                  cok, keyBF, pox)

        if hd is None:
            return

        if urn is None:
            for i in range(forNum):

                try:
                    resp = dealApi.getFirstBook(logUser, acc, vacCode, countryCode, categoryCode,
                                                pox, impersonateStr, cok, clientsource, language, hd, iCode)

                    if "You are being rate limited" in resp.text:
                        print('You are being rate limited')
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                        continue

                    if "Sorry, you have been blocked" in resp.text:
                        print('Sorry, you have been blocked')
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                        continue

                    parsed_data = json.loads(resp.text)
                    error = parsed_data['error']

                    if error is not None:
                        print('error', error)
                        if 'No slots available' in resp.text:
                            return
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                        continue
                except BaseException as e:
                    print(e)
                    if 'Failed to perform' in str(e):
                        failDictimpersonate[impersonateStr] = failDictimpersonate.get(impersonateStr, 0) + 1
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                    continue

                break

            print(resp.text)
            language = languageList[0]
            parsed_data = json.loads(resp.text)
            earliestDate = parsed_data['earliestDate']

            current_time = datetime.now()
            formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")
            print('time:' + formatted_time)

            if earliestDate is None:

                print('目前没有位置')
                return

            else:

                time.sleep(workTime)
                for re in valueList:
                    if notPaysuccessFlag:
                        return
                    if paysuccessFlag:
                        return
                    remarkTicket = False
                    getDate = json.loads(recored['bookInfoNormal'])['getDate']
                    earDate = json.loads(recored['bookInfoNormal'])['earDate']
                    speed = json.loads(recored['bookInfoNormal'])['speed']
                    sendEmail = json.loads(recored['bookInfoNormal'])['email']
                    earliestDateObj = datetime.strptime(earliestDate, "%m/%d/%Y %H:%M:%S")
                    targetTimeObj = datetime.strptime(earDate, "%m/%d/%Y %H:%M:%S")
                    haveMonthArr = []
                    if isContinue:
                        count1 = 0
                        count2 = 0
                        for dataStr in getDate:
                            if count1 == 0:
                                if dataStr in firstMoth:
                                    count1 = 1
                                    first_two_chars = dataStr[:2]
                                    haveMonthArr.append(first_two_chars)
                                    remarkTicket = True

                            if count2 == 0:
                                if dataStr in lastMoth:
                                    count2 = 1
                                    first_two_chars = dataStr[:2]
                                    haveMonthArr.append(first_two_chars)
                                    remarkTicket = True

                        if not remarkTicket:
                            continue
                    if earliestDateObj < targetTimeObj:
                        remarkTicket = True

                    if remarkTicket:
                        try:
                            thirdParty.sendNotice(None, sendEmail, str(center).split('_')[0] + country)
                        except BaseException as e:
                            print(e)
                        # return
                        recored = re

                        password1 = recored['password1']
                        if password1 is not None and password1 != '':
                            countPs.append(password1)

                        password2 = recored['password2']
                        if password2 is not None and password2 != '':
                            countPs.append(password2)

                        password3 = recored['password3']
                        if password3 is not None and password3 != '':
                            countPs.append(password3)
                        password4 = recored['password4']
                        if password4 is not None and password4 != '':
                            countPs.append(password4)
                        password5 = recored['password5']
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
                                application = recored[applicationKey]
                                applicationSurnameKey = 'applicationSurname' + str(psNum)
                                firstName = recored[applicationSurnameKey]
                                applicationNameKey = 'applicationName' + str(psNum)
                                lastName = recored[applicationNameKey]
                                birthdayKey = 'birthday' + str(psNum)
                                birthday = recored[birthdayKey]
                                passwordKey = 'password' + str(psNum)
                                passportNumber = recored[passwordKey]
                                passwordStarttimeKey = 'passwordStarttime' + str(psNum)
                                passwordStarttime = recored[passwordStarttimeKey]
                                passwordEndtimeKey = 'passwordEndtime' + str(psNum)
                                passportExpirtyDate = recored[passwordEndtimeKey]
                                phoneKey = 'phone' + str(psNum)
                                phone = recored[phoneKey]
                                sexKey = 'sex' + str(psNum)
                                sex = recored[sexKey]
                                urnKey = 'urn' + str(psNum)
                                referenceNumber = recored[urnKey]
                                add1 = None
                                dialCode = None
                                mobilePhone1 = None
                                if vacCode == 'PONY':
                                    add1 = '11 Dixwell Ave, New Haven, CT, USA'
                                    mobilePhone1 = phone
                                if iCode == 'usa':
                                    dialCode = '1'
                                if iCode == 'chn':
                                    dialCode = '86'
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
                                    strBase64 = dealApi.image_to_base64(pickName)
                                    GUID = "6d90ef32-2793-4fdd-a614-09cbae0b8b15"

                                time.sleep(1)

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
                                            logger.info('You are being rate limited')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'your-details', cok, keyBF, pox)
                                            continue

                                        if "Sorry, you have been blocked" in resp.text:
                                            logger.info('Sorry, you have been blocked')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'your-details', cok, keyBF, pox)
                                            continue
                                        if "Failed to perform, curl" in resp.text:
                                            logger.info('Failed to perform, curl')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'your-details', cok, keyBF, pox)
                                            continue

                                        parsed_data = json.loads(resp.text)
                                        error = parsed_data['error']

                                        if error is not None:
                                            logger.info('error', error)
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'your-details', cok, keyBF, pox)
                                            continue

                                        sucessNumber = sucessNumber + 1
                                    except BaseException as e:
                                        logger.info(e)
                                        time.sleep(errSleeptimeNum)
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                            countryCode, 'your-details', cok, keyBF, pox)
                                        continue

                                    break

                                print(resp.text)
                                language = languageList[0]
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
                                                    pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                        countryCode, 'your-details', cok, keyBF, pox)
                                                    continue

                                                if "Sorry, you have been blocked" in resp.text:
                                                    print('Sorry, you have been blocked')
                                                    time.sleep(errSleeptimeNum)
                                                    if i == forNum - 1:
                                                        continue
                                                    pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                        countryCode, 'your-details', cok, keyBF, pox)
                                                    continue
                                                if "Failed to perform, curl" in resp.text:
                                                    print('Failed to perform, curl')
                                                    time.sleep(errSleeptimeNum)
                                                    if i == forNum - 1:
                                                        continue
                                                    pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                        countryCode, 'your-details', cok, keyBF, pox)
                                                    continue

                                                parsed_data = json.loads(resp.text)
                                                error = parsed_data['error']

                                                if error is not None:
                                                    print('error')
                                                    time.sleep(errSleeptimeNum)
                                                    if i == forNum - 1:
                                                        continue
                                                    pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                        countryCode, 'your-details', cok, keyBF, pox)
                                                    continue


                                            except BaseException as e:
                                                print(e)
                                                if i == forNum - 1:
                                                    continue
                                                time.sleep(errSleeptimeNum)
                                                pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                    countryCode, 'your-details', cok, keyBF, pox)
                                                continue

                                            break

                                        description = ''
                                        language = languageList[0]
                                        parsed_data = json.loads(resp.text)
                                        try:

                                            error = parsed_data['error']
                                            description = error['description']
                                            print(description)
                                        except BaseException as e:
                                            print(e)
                                        if description == 'OTP delivery method not configured':
                                            print('不需要opt' + country + vacCode + categoryCode)
                                            lineANum = len(notOptArrVac) + 1
                                            lineANum = 'A' + str(lineANum)
                                            noneedvaccats[lineANum] = country + vacCode + categoryCode
                                            noneedvaccat.save('noneedvaccat.xlsx')
                                            self.secondDeal(acc, categoryCode, center,
                                                            clientsource, cok, country, countryCode, earliestDate,
                                                            errSleeptimeNum,
                                                            forNum, impersonateStr, language, logUser,
                                                            notPaysuccessFlag,
                                                            payFullUrl,
                                                            paysuccessFlag, pox, resp, urn, vacCode, workTime,
                                                            recored, valueList, countPs, firstMoth, lastMoth,
                                                            haveMonthArr, isContinue, hd, keyBF, iCode)

                                        else:
                                            print(resp.text)
                                            opt = None
                                            for i in range(5):

                                                if opt is None:
                                                    time.sleep(3)
                                                    opt = dealApi.getEmailOpt(logUser, password)

                                            for i in range(forNum):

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
                                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                            countryCode, 'your-details', cok, keyBF, pox)
                                                        continue

                                                    if "Sorry, you have been blocked" in resp.text:
                                                        print('Sorry, you have been blocked')
                                                        if i == forNum - 1:
                                                            continue
                                                        time.sleep(errSleeptimeNum)
                                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                            countryCode, 'your-details', cok, keyBF, pox)
                                                        continue
                                                    if "Failed to perform, curl" in resp.text:
                                                        print('Failed to perform, curl')
                                                        time.sleep(errSleeptimeNum)
                                                        if i == forNum - 1:
                                                            continue
                                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                            countryCode, 'your-details', cok, keyBF, pox)
                                                        continue
                                                    parsed_data = json.loads(resp.text)
                                                    error = parsed_data['error']

                                                    if error is not None:
                                                        print('error')
                                                        if i == forNum - 1:
                                                            continue
                                                        time.sleep(errSleeptimeNum)
                                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                            countryCode, 'your-details', cok, keyBF, pox)
                                                        continue

                                                except BaseException as e:
                                                    print(e)
                                                    if i == forNum - 1:
                                                        continue
                                                    time.sleep(errSleeptimeNum)
                                                    pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                        countryCode, 'your-details', cok, keyBF, pox)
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
                                                        if "You are being rate limited" in resp.text:
                                                            print('You are being rate limited')
                                                            if i == forNum - 1:
                                                                continue
                                                            time.sleep(errSleeptimeNum)
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox)
                                                            continue

                                                        if "Sorry, you have been blocked" in resp.text:
                                                            print('Sorry, you have been blocked')
                                                            if i == forNum - 1:
                                                                continue
                                                            time.sleep(errSleeptimeNum)
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox)
                                                            continue
                                                        if "Failed to perform, curl" in resp.text:
                                                            print('Failed to perform, curl')
                                                            time.sleep(errSleeptimeNum)
                                                            if i == forNum - 1:
                                                                continue
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox)
                                                            continue

                                                        parsed_data = json.loads(resp.text)
                                                        error = parsed_data['error']

                                                        if error is not None:
                                                            print('error')
                                                            if i == forNum - 1:
                                                                continue
                                                            time.sleep(errSleeptimeNum)
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox)
                                                            continue

                                                    except BaseException as e:
                                                        print(e)
                                                        if i == forNum - 1:
                                                            continue
                                                        time.sleep(errSleeptimeNum)
                                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                            countryCode, 'your-details', cok, keyBF, pox)
                                                        continue

                                                    break

                                                print(resp.text)

                                                opt = None
                                                for i in range(5):
                                                    if opt is None:
                                                        time.sleep(10)
                                                        opt = dealApi.getEmailOpt(logUser, password)

                                                for i in range(forNum):

                                                    try:
                                                        resp = dealApi.configOpt(logUser, acc, vacCode, urn, opt,
                                                                                 countryCode,
                                                                                 pox, impersonateStr, cok,
                                                                                 clientsource,
                                                                                 language, hd, iCode)
                                                        if "You are being rate limited" in resp.text:
                                                            print('You are being rate limited')
                                                            if i == forNum - 1:
                                                                continue
                                                            time.sleep(errSleeptimeNum)
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox)
                                                            continue

                                                        if "Sorry, you have been blocked" in resp.text:
                                                            print('Sorry, you have been blocked')
                                                            if i == forNum - 1:
                                                                continue
                                                            time.sleep(errSleeptimeNum)
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox)
                                                            continue
                                                        if "Failed to perform, curl" in resp.text:
                                                            print('Failed to perform, curl')
                                                            time.sleep(errSleeptimeNum)
                                                            if i == forNum - 1:
                                                                continue
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox)
                                                            continue

                                                        parsed_data = json.loads(resp.text)
                                                        error = parsed_data['error']

                                                        if error is not None:
                                                            print(error)
                                                            if i == forNum - 1:
                                                                continue
                                                            time.sleep(errSleeptimeNum)
                                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                                countryCode, 'your-details', cok, keyBF, pox)
                                                            continue

                                                    except BaseException as e:
                                                        print(e)
                                                        if i == forNum - 1:
                                                            continue
                                                        time.sleep(errSleeptimeNum)
                                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                            countryCode, 'your-details', cok, keyBF, pox)
                                                        continue

                                                    break

                                                print(resp.text)
                                                language = languageList[0]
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
                                                                forNum, impersonateStr, language, logUser,
                                                                notPaysuccessFlag,
                                                                payFullUrl,
                                                                paysuccessFlag, pox, resp, urn, vacCode, workTime,
                                                                recored, valueList, countPs, firstMoth, lastMoth,
                                                                haveMonthArr, isContinue, hd, keyBF, iCode)
                                    else:
                                        self.secondDeal(acc, categoryCode, center,
                                                        clientsource, cok, country, countryCode, earliestDate,
                                                        errSleeptimeNum,
                                                        forNum, impersonateStr, language, logUser, notPaysuccessFlag,
                                                        payFullUrl,
                                                        paysuccessFlag, pox, resp, urn, vacCode, workTime,
                                                        recored, valueList, countPs, firstMoth, lastMoth, haveMonthArr,
                                                        isContinue, hd, keyBF, iCode)
                                else:

                                    self.secondDeal(acc, categoryCode, center,
                                                    clientsource, cok, country, countryCode, earliestDate,
                                                    errSleeptimeNum,
                                                    forNum, impersonateStr, language, logUser, notPaysuccessFlag,
                                                    payFullUrl,
                                                    paysuccessFlag, pox, resp, urn, vacCode, workTime,
                                                    recored, valueList, countPs, firstMoth, lastMoth, haveMonthArr,
                                                    isContinue, hd, keyBF, iCode)
                            else:

                                thirdParty.saveRecoredByVfs(recored['id'], '生成的表格人数匹配不上', 5, None, None,
                                                            None)

                        else:
                            self.secondDeal(acc, categoryCode, center,
                                            clientsource, cok, country, countryCode, earliestDate, errSleeptimeNum,
                                            forNum, impersonateStr, language, logUser, notPaysuccessFlag,
                                            payFullUrl,
                                            paysuccessFlag, pox, resp, urn, vacCode, workTime,
                                            recored, valueList, countPs, firstMoth, lastMoth, haveMonthArr, isContinue,
                                            hd, keyBF, iCode)
                    else:
                        print('位置不合适')

        else:
            self.secondDeal(acc, categoryCode, center,
                            clientsource, cok, country, countryCode, None, errSleeptimeNum,
                            forNum, impersonateStr, language, logUser, notPaysuccessFlag,
                            payFullUrl,
                            paysuccessFlag, pox, resp, urn, vacCode, workTime,
                            recored, valueList, countPs, firstMoth, lastMoth, [], isContinue, None, keyBF, iCode)

    def secondDeal(self, acc, categoryCode, center,
                   clientsource, cok, country, countryCode, earliestDate, errSleeptimeNum,
                   forNum, impersonateStr, language, logUser, notPaysuccessFlag,
                   payFullUrl,
                   paysuccessFlag, pox, resp, urn, vacCode, workTime,
                   recored, valueList, countPs, firstMoth, lastMoth, haveMonthArr, isContinue, hd, keyBF, iCode):
        bookDate = ''
        checkNoticeDateArr = []
        getTimeERR = None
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
                        if i == forNum - 1:
                            continue
                        time.sleep(errSleeptimeNum)
                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                            countryCode, 'book-appointment', cok, keyBF, pox)
                        continue

                    if "Sorry, you have been blocked" in resp.text:
                        print('Sorry, you have been blocked')
                        if i == forNum - 1:
                            continue
                        time.sleep(errSleeptimeNum)
                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                            countryCode, 'book-appointment', cok, keyBF, pox)
                        continue
                    if "Failed to perform, curl" in resp.text:
                        print('Failed to perform, curl')
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                            countryCode, 'book-appointment', cok, keyBF, pox)
                        continue

                    parsed_data = json.loads(resp.text)
                    error = parsed_data['error']

                    if error is not None:
                        print(error)
                        if i == forNum - 1:
                            continue
                        time.sleep(errSleeptimeNum)
                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                            countryCode, 'book-appointment', cok, keyBF, pox)
                        continue

                except BaseException as e:
                    print(e)
                    if i == forNum - 1:
                        continue
                    time.sleep(errSleeptimeNum)
                    pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                        countryCode, 'book-appointment', cok, keyBF, pox)
                    continue

                break

            print(resp.text)

            parsed_data = json.loads(resp.text)

            calendars = parsed_data['calendars']
            calendars = {item["date"] for item in calendars}

            # 转换为列表（如果需要）
            calendars = list(calendars)

            if calendars is not None:
                if i987 == 0:
                    firstMoth = calendars
                else:
                    lastMoth = calendars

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
                    print(e)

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
                                isContinue = True

                if not ticketFlagH:
                    continue

                for dateFirst in calendars:

                    for dateStr in getDate:
                        if dateFirst == dateStr:
                            print(dateFirst)
                            dateFirstList = str(dateFirst).split('/')
                            finalDate = dateFirstList[1] + '/' + \
                                        dateFirstList[0] + '/' + \
                                        dateFirstList[2]
                            print(finalDate)
                            if notPaysuccessFlag:
                                continue

                            time.sleep(workTime)
                            for i in range(forNum):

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
                                        if i == forNum - 1:
                                            continue
                                        time.sleep(errSleeptimeNum)

                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                            countryCode, 'book-appointment', cok, keyBF, pox)
                                        continue

                                    if "Sorry, you have been blocked" in resp.text:
                                        print('Sorry, you have been blocked')
                                        if i == forNum - 1:
                                            continue
                                        time.sleep(errSleeptimeNum)

                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                            countryCode, 'book-appointment', cok, keyBF, pox)
                                        continue
                                    if "Failed to perform, curl" in resp.text:
                                        print('Failed to perform, curl')
                                        time.sleep(errSleeptimeNum)
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                            countryCode, 'book-appointment', cok, keyBF, pox)
                                        continue

                                    parsed_data = json.loads(resp.text)
                                    error = parsed_data['error']

                                    if error is not None:
                                        print(error)
                                        if i == forNum - 1:
                                            continue
                                        time.sleep(errSleeptimeNum)

                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                            countryCode, 'book-appointment', cok, keyBF, pox)
                                        continue

                                except BaseException as e:
                                    print(e)
                                    getTimeERR = '查询具体日期段出错了'

                                    if i == forNum - 1:
                                        continue
                                    time.sleep(errSleeptimeNum)

                                    pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                        countryCode, 'book-appointment', cok, keyBF, pox)
                                    continue

                                break

                            print(resp.text)
                            language = languageList[0]
                            parsed_data = json.loads(resp.text)
                            dateListSlots = parsed_data['slots']
                            if dateListSlots is not None:
                                random_number = random.randint(0, len(dateListSlots) - 1)
                                timeslot = dateListSlots[random_number]

                                allocationId = timeslot['allocationId']
                                time.sleep(workTime)
                                for i in range(forNum):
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
                                            print(
                                                'You are being rate limited')
                                            if i == forNum - 1:
                                                continue
                                            time.sleep(
                                                errSleeptimeNum)
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'review-pay', cok, keyBF, pox)
                                            continue

                                        if "Sorry, you have been blocked" in resp.text:
                                            print(
                                                'Sorry, you have been blocked')
                                            if i == forNum - 1:
                                                continue
                                            time.sleep(
                                                errSleeptimeNum)
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'review-pay', cok, keyBF, pox)
                                            continue
                                        if "Failed to perform, curl" in resp.text:
                                            print('Failed to perform, curl')
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'review-pay', cok, keyBF, pox)
                                            continue

                                        parsed_data = json.loads(resp.text)
                                        error = parsed_data['error']

                                        if error is not None:

                                            print(error)
                                            if i == forNum - 1:
                                                continue
                                            time.sleep(
                                                errSleeptimeNum)
                                            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                                countryCode, 'review-pay', cok, keyBF, pox)
                                            continue
                                        notPaysuccessFlag = True
                                        print()


                                    except BaseException as e:
                                        print(e)
                                        print(resp.text)
                                        if i == forNum - 1:
                                            continue
                                        time.sleep(errSleeptimeNum)
                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                            countryCode, 'review-pay', cok, keyBF, pox)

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

                                except BaseException as e:
                                    print(e)

        if payFullUrl != '':
            try:
                thirdParty.saveRecoredByVfs(recored['id'], None, 3, logUser, bookDate, None,
                                            urn, None,
                                            None, payFullUrl, 1)
            except BaseException as e:
                print(e)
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
                        print(e)

        try:
            thirdParty.sendNotice(None, checkNoticeDateArr, str(center).split('_')[0] + country)
        except BaseException as e:
            print(e)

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
            print(e)


if __name__ == '__main__':
    mainProcess = mainProcessFast()
    while True:
        try:
            mainProcess.mainProcess()
        except BaseException as e:
            print(e)

        time.sleep(60)



