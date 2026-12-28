from loguru import logger
import os

from downClass import downClass

downClass = downClass()
from concurrent.futures import ThreadPoolExecutor
import threading
from types import SimpleNamespace

# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)

from checkTime import checkTime

ct = checkTime()
import platform
from openpyxl import load_workbook
import random
from getOpt import getOpt

getOpt = getOpt()
import json

from thirdParty import thirdParty

thirdParty = thirdParty()

from dealApi import dealApi
from eform_test_data import build_form_steps

dealApi = dealApi()
from porxClass import porxClass

porxClass = porxClass()

from getTokenClassMyT import getTokenClass

getTokenClass = getTokenClass()
import time
from dateutil.relativedelta import relativedelta
from datetime import datetime, timedelta

languageDetailList = ct.getLanguageDetailList()

dictCount = ct.getCountryDict()
visaDictArr = ct.getVacArr()
needEmailArr = ct.getNeedEmailArr()

notOptArrVac = []

hostname = platform.node()

arrimpersonate = ct.getArrimpersonate()
clientsourceList = ct.getClientsourceList()

languageList = ['en']
# languageList = ['en', 'zh']
languageDetailDict = {
    'en': 'en-US',
    'zh': 'zh-CN',

}
proxArr = [1]
oneDictAccountUrnCount = {}
twoDictAccountUrnCount = {}
threeDictAccountUrnCount = {}
fourDictAccountUrnCount = {}
fiveDictAccountUrnCount = {}
earthdayDictArr = {}
yekeList = ct.getYekeList()
bookfirstArr = {}
mul_time = 15
errSleeptimeNum = 30
forNum = 3
workTime = 3

chooseDetailTimesStr = ''
retry_arr = []
running_countries = []
payment_confirming_ids = set()
payment_confirming_lock = threading.Lock()
needEmailLoginArr = [ 'bra', 'ita','deu']


def is_valid_access_token(value):
    if not isinstance(value, str):
        return False
    token_value = value.strip()
    if token_value.lower() in {'', 'success', 'true', 'false', 'none', 'null', 'invalid sender user'}:
        return False
    return len(token_value) >= 40
needMSMLoginArr = ['pol']

class mainProcess:
    def mainProcess(self):
        while True:  # 💡 必须有这个死循环，让工人永远不下班！
            try:
                # self.executor.submit(self.process)
                self.process_first()
            except BaseException as e:
                logger.info(e)
            finally:
                # try:
                #     self.changeToken()
                # except BaseException as e:
                #     print(e)

                self.__init__()

            time.sleep(60)

    def changeToken(self):
        if self.account is not None:
            thirdParty.sendToken(None, self.account, None, self.country, None, None, '可用', self.tokenTime)

    def __init__(self):
        self.recoredId = None
        self.account = None
        self.tokenTime = None
        self.country = None
        self.c_impersonateStr = 0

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
            date_array.append(current_date.strftime("%m/%d/%Y"))
            # date_array.append(current_date.strftime("%Y-%m-%d"))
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

            # 每次递增 10 分钟
            slot_start += timedelta(minutes=5)

        return date_array, time_slot_array

    def update_request_params_new(self, countryCode, urlName, cok, keyBF, pox, logUser):
        hd = None
        clientsource = None
        for i in range(5):
            if hd is None:
                try:
                    current_time = datetime.now()
                    if countryCode in ['ita', 'bra']:
                        cok, pox, hd, clientsource = getTokenClass.getCfP(cok, countryCode, None, pox, urlName, logUser)
                    else:
                        cok, pox, hd, clientsource = getTokenClass.getCf(
                            cok, countryCode, urlName, logUser, pox
                        )

                    listV = bookfirstArr[keyBF]

                    italy_time = listV[4]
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

        # random_number = random.randint(0, len(clientsourceList) - 1)
        # clientsource = clientsourceList[random_number]

        # random_number = random.randint(0, len(arrimpersonate) - 1)
        if self.c_impersonateStr >= len(arrimpersonate):
            self.c_impersonateStr = 0
        impersonateStr = arrimpersonate[self.c_impersonateStr]
        self.c_impersonateStr = self.c_impersonateStr + 1

        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]

        return pox, clientsource, impersonateStr, language, cok, hd

    def update_request_params(self, pox=None):

        random_number = random.randint(0, len(clientsourceList) - 1)
        clientsource = clientsourceList[random_number]
        if self.c_impersonateStr >= len(arrimpersonate):
            self.c_impersonateStr = 0
        impersonateStr = arrimpersonate[self.c_impersonateStr]
        self.c_impersonateStr = self.c_impersonateStr + 1

        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]

        return pox, clientsource, impersonateStr, language

    def process_one(self, resp, newAccount):
        try:

            recored = resp['rows'][0]
            country = resp['rows'][0]['country']
            center = recored['center']
            bookStatue = recored['bookStatue']

            recoredId = recored['id']
            self.recoredId = recoredId
            type = resp['rows'][0]['type']
            urn = recored['urn1']

            countPs = []
            password1 = resp['rows'][0]['password1']
            if password1 is not None and password1 != '':
                countPs.append(password1)

            password2 = resp['rows'][0]['password2']
            if password2 is not None and password2 != '':
                countPs.append(password2)

            password3 = resp['rows'][0]['password3']
            if password3 is not None and password3 != '':
                countPs.append(password3)
            password4 = resp['rows'][0]['password4']
            if password4 is not None and password4 != '':
                countPs.append(password4)
            password5 = resp['rows'][0]['password5']
            if password5 is not None and password5 != '':
                countPs.append(password5)
            bookInfoNormalArr = []
            bookInfoNormal1 = recored['bookInfoNormal1']
            if bookInfoNormal1 is not None and bookInfoNormal1 != '':
                bookInfoNormalArr.append(bookInfoNormal1)
            bookInfoNormal2 = recored['bookInfoNormal2']
            if bookInfoNormal2 is not None and bookInfoNormal2 != '':
                bookInfoNormalArr.append(bookInfoNormal2)
            bookInfoNormal3 = recored['bookInfoNormal3']
            if bookInfoNormal3 is not None and bookInfoNormal3 != '':
                bookInfoNormalArr.append(bookInfoNormal3)

            bookInfoVipArr = []
            bookInfoVip1 = recored['bookInfoVip1']
            if bookInfoVip1 is not None and bookInfoVip1 != '':
                bookInfoVipArr.append(bookInfoVip1)
            bookInfoVip2 = recored['bookInfoVip2']
            if bookInfoVip2 is not None and bookInfoVip2 != '':
                bookInfoVipArr.append(bookInfoVip2)
            bookInfoVip3 = recored['bookInfoVip3']
            if bookInfoVip3 is not None and bookInfoVip3 != '':
                bookInfoVipArr.append(bookInfoVip3)
            bookEmail = recored['bookEmail']
            dictVisaTypeKey = str(center).split('_')[0] + country + type
            if country == '德国':
                dictVisaTypeKey = str(center).split('_')[0] + country

            if country == '意大利':
                if str(center).split('_')[0] not in ['上海', '杭州', '南京', '广州', '深圳', '福州', '长沙']:
                    dictVisaTypeKey = str(center).split('_')[0] + country
                else:
                    dictVisaTypeKey = str(center).split('_')[0] + country + type

            haveDict = {}
            if len(bookInfoNormalArr) > 0:
                haveDict[dictVisaTypeKey] = bookInfoNormalArr
            if len(bookInfoVipArr) > 0:
                dictVisaTypeKey = 'VIP' + dictVisaTypeKey
                haveDict[dictVisaTypeKey] = bookInfoVipArr

            if len(haveDict) == 0:
                bookInfoNormalArr.append('2025-01-20 09:20:00')
                haveDict[dictVisaTypeKey] = bookInfoNormalArr


            print(haveDict)
            strCenter = str(center).split('_')[0]
            # listVisaType = visaDictArr[key]
            # countryCode, vacCode, categoryCode = listVisaType
            # or vacCode + categoryCode in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']
            # 2.如有有就再根据对应的账号看看账号表是否这个账号还有足够的位置,够的话直接用,不够的话就重新取账号表获取
            longinEmail = None
            if bookEmail is not None and bookEmail != '':
                longinEmail = bookEmail
            # if bookStatue in [3, 5, 10] :
            #     longinEmail = bookEmail
            if newAccount == 0:
                resp = {'total': 0, 'rows': []}
                logger.info("newAccount为0，使用空的模拟数据")
            else:
                resp = thirdParty.getOneTokenRecord(country, longinEmail, '占用')
                logger.info(resp)

            # 过滤历史上误保存的 success/空值，避免未登录却继续执行预约流程。
            if resp.get('rows'):
                resp['rows'] = [row for row in resp['rows'] if is_valid_access_token(row.get('token'))]
                resp['total'] = len(resp['rows'])

            if resp['total'] > 0:
                token = random.choice(resp['rows'])
                account = token['account']
                acc = token['token']
                cok = token['cockies']
                mobilePhone = token['center']
                password = token['password']
                tokenTime = token['sendTime']
                self.tokenTime = tokenTime
                self.country = country
                self.account = account

                resp = thirdParty.getalreadyRecoreds(country, account, strCenter)
                logger.info(resp)
                numTotal = 0
                for record in resp['rows']:
                    num = record['applicationNum']
                    numTotal = numTotal + num

                if len(countPs) - numTotal >= 0:
                    # if True:
                    if country in ['意大利', '巴西']:
                        if len(bookfirstArr) > 0:
                            keyBF = account + country

                            italyPox = None
                            italyCok = None
                            if keyBF in bookfirstArr:
                                listV = bookfirstArr[keyBF]
                                earthDayStr = listV[4]
                                italyPox = listV[3]
                                italyCok = listV[2]
                            else:
                                earthDayStr = None

                            if earthDayStr is not None:
                                current_time = datetime.now()
                                datetime_obj = datetime.strptime(earthDayStr, '%Y-%m-%d %H:%M:%S')
                                if current_time > datetime_obj:
                                    print('账户过期' + keyBF)
                                    logUser, acc, cok, mobilePhone, password = self.getTokenC(countPs, country,
                                                                                              strCenter, longinEmail)

                                    for key in haveDict:
                                        time.sleep(3)
                                        self.dealMainPress(haveDict, visaDictArr, key, logUser, acc, cok,
                                                           recored, country, mobilePhone, password, urn,
                                                           countPs, None, None)
                                    return
                                else:
                                    for key in haveDict:
                                        time.sleep(3)
                                        self.dealMainPress(haveDict, visaDictArr, key, account, acc, cok,
                                                           recored, country, mobilePhone, password, urn,
                                                           countPs, italyPox, italyCok)
                                    return
                            else:
                                logUser, acc, cok, mobilePhone, password = self.getTokenC(countPs, country, strCenter,
                                                                                          longinEmail)

                                for key in haveDict:
                                    time.sleep(3)
                                    self.dealMainPress(haveDict, visaDictArr, key, logUser, acc, cok,
                                                       recored, country, mobilePhone, password, urn,
                                                       countPs, None, None)

                        else:
                            logUser, acc, cok, mobilePhone, password = self.getTokenC(countPs, country, strCenter,
                                                                                      longinEmail)

                            for key in haveDict:
                                time.sleep(3)
                                self.dealMainPress(haveDict, visaDictArr, key, logUser, acc, cok,
                                                   recored, country, mobilePhone, password, urn,
                                                   countPs, None, None)
                            return
                    # 开始执行预约代码
                    for key in haveDict:
                        time.sleep(3)
                        self.dealMainPress(haveDict, visaDictArr, key, account, acc, cok,
                                           recored, country, mobilePhone, password, urn,
                                           countPs, None, None)

                else:
                    # 先查询账号表，获取足够位置的账号

                    logUser, acc, cok, mobilePhone, password = self.getTokenC(countPs, country, strCenter, longinEmail)

                    for key in haveDict:
                        time.sleep(3)
                        self.dealMainPress(haveDict, visaDictArr, key, logUser, acc, cok,
                                           recored, country, mobilePhone, password, urn,
                                           countPs, None, None)
                    self.recoredId = None
                    return




            else:
                logUser, acc, cok, mobilePhone, password = self.getTokenC(countPs, country, strCenter, longinEmail)

                for key in haveDict:
                    time.sleep(3)
                    self.dealMainPress(haveDict, visaDictArr, key, logUser, acc, cok,
                                       recored, country, mobilePhone, password, urn,
                                       countPs, None, None)
                self.recoredId = None
                return

        except BaseException as e:
            logger.info(e)
            # 这里把运行状态改为异常
            if self.recoredId is not None:
                thirdParty.saveRecoredByVfs(self.recoredId, str(e), 5, None, None, None)
                self.recoredId = None

    def process_first(self):
        resp = thirdParty.getOneRecord()
        print(resp)
        if resp['rows'] is None or len(resp['rows']) == 0:
            print('没有数据了')
            return
        # 1.先查询token表 ，看看对应国家有没有有效的登录账号用，如果没有的话就
        # recored = resp['rows'][0]
        # recoredId = recored['id']
        # retry_arr.append(recoredId)
        # bookStatue = recored['bookStatue']
        country = resp['rows'][0]['country']

        # 👇 --- 你的状态判断逻辑开始 --- 👇
        if country in running_countries:
            print(f"👀 发现【{country}】已经有其他线程在跑了，我准备使用新账号填表...")
            newAccount = 0
            # 【在这里写你换新账号、新代理的逻辑】

        else:
            print(f"✅ 目前没有人在跑【{country}】，正常执行...")
            newAccount = 1
            # 【在这里写常规的逻辑】

        # ⚠️ 极其重要的一步：不管你是走的老账号还是新账号，
        # 既然你这个线程要开始跑这个国家了，就必须把这个国家的名字登记到公告板上！
        running_countries.append(country)
        # 👆 --- 你的状态判断逻辑结束 --- 👆

        try:
            # 开始执行你底下那一长串的核心业务逻辑 (比如 self.process_one)
            self.process_one(resp, newAccount)

        finally:
            # 🧹 擦黑板：不管业务跑成功还是报错，线程结束前一定要把国家从公告板上划掉
            if country in running_countries:
                running_countries.remove(country)

    def cancle(self, acc, account, cok, countryCode, resp, urn1, forNum, errSleeptimeNum, pox, keyBF, hd):

        for i in range(forNum):

            try:
                pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                resp = dealApi.cancleBook(account, acc, urn1, countryCode, pox, impersonateStr, cok, clientsource,
                                          language, hd)

                if "You are being rate limited" in resp.text:
                    logger.info('You are being rate limited')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)

                    continue

                if "Sorry, you have been blocked" in resp.text:
                    logger.info('Sorry, you have been blocked')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                    continue
                if "Failed to perform, curl" in resp.text:
                    logger.info('Failed to perform, curl')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                    continue
                parsed_data = json.loads(resp.text)
                error = parsed_data['error']

                if error is not None:
                    logger.info(error)
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                    continue

            except BaseException as e:
                print(e)
                time.sleep(errSleeptimeNum)
                if i == forNum - 1:
                    continue
                pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                continue

            break
        print(resp.text)
        thirdParty.sendNoticeSuccess('取消', f'取消{urn1}： {resp.text}')
        return resp.text

    def saveFile(self, acc, account, center, cok, countPs, country, recored, recoredId, resp, urn1, forNum,
                 errSleeptimeNum, pox, countryCode, keyBF, hd):

        for i in range(forNum):

            try:
                pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                resp = dealApi.downVisa(account, acc, urn1, dictCount[country], pox, impersonateStr, cok,
                                        clientsource, language, hd)
                if "You are being rate limited" in resp.text:
                    logger.info('You are being rate limited')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                    continue

                if "Sorry, you have been blocked" in resp.text:
                    logger.info('Sorry, you have been blocked')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                    continue
                if "Failed to perform, curl" in resp.text:
                    logger.info('Failed to perform, curl')
                    time.sleep(errSleeptimeNum)
                    if i == forNum - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                    continue



            except BaseException as e:
                logger.info(e)
                time.sleep(errSleeptimeNum)
                if i == forNum - 1:
                    continue
                pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                continue

            break

        logger.info(resp.text)
        if len(resp.text) < 2000:
            thirdParty.sendNoticeSuccess(center, '预约信还没完成，请过30分钟后重试')
            raise ValueError("请过30分钟后重试")
        allName = ''
        try:
            for aNameNum in range(1, len(countPs) + 1):
                keyName = 'application' + str(aNameNum)
                applicationAllName = recored[keyName].split(',')[0]
                allName = allName + applicationAllName

        except BaseException as e:
            logger.info(e)
        pfdName = str(center).split('_')[0] + country + allName + '.pdf'

        base64_string = downClass.clean_base64_string(resp.text)
        downClass.base64_to_pdf(base64_string, pfdName)
        pickUrl = thirdParty.saveFile(pfdName)
        thirdParty.saveRecoredByVfs(recoredId, '签证页已准备好，点击下载即可下载', None, None, None, pickUrl)
        thirdParty.sendNoticeSuccess(center, '签证页已准备好，点击下载即可下载')

    def startPaymentConfirmThread(self, payFullUrl, requestRefNo, acc, logUser, center, cok, countPs,
                                  country, recored, recoredId, urn, forNum, errSleeptimeNum, pox,
                                  countryCode, keyBF, hd, initial_delay=240, timeout=1800,
                                  poll_interval=15):
        """Confirm a real Allinpay payment in background, then upload the appointment letter."""
        with payment_confirming_lock:
            if recoredId in payment_confirming_ids:
                logger.info(f"Allinpay payment confirmation thread already exists: recoredId={recoredId}")
                return None
            payment_confirming_ids.add(recoredId)

        worker_args = {
            "payFullUrl": str(payFullUrl),
            "requestRefNo": None if requestRefNo is None else str(requestRefNo),
            "acc": acc,
            "logUser": logUser,
            "center": center,
            "cok": cok,
            "countPs": list(countPs),
            "country": country,
            "recored": dict(recored),
            "recoredId": recoredId,
            "urn": urn,
            "forNum": forNum,
            "errSleeptimeNum": errSleeptimeNum,
            "pox": pox,
            "countryCode": countryCode,
            "keyBF": keyBF,
            "hd": None if hd is None else dict(hd),
        }

        def payment_worker():
            def finish_thread():
                with payment_confirming_lock:
                    payment_confirming_ids.discard(worker_args["recoredId"])

            time.sleep(initial_delay)
            deadline = time.time() + timeout
            confirmed = False
            while time.time() < deadline:
                try:
                    result = dealApi.confirmAllinpayPayment(
                        worker_args["payFullUrl"],
                        worker_args["requestRefNo"],
                        worker_args["pox"],
                    )
                    logger.info(f"Allinpay payment confirmation: {result}")
                    if result["success"]:
                        confirmed = True
                        break
                except BaseException as e:
                    logger.info(f"Allinpay payment confirmation failed: {e}")
                time.sleep(poll_interval)

            if not confirmed:
                logger.info(f"Allinpay payment confirmation timed out: recoredId={worker_args['recoredId']}")
                finish_thread()
                thirdParty.sendNoticeSuccess(worker_args["center"], "付款确认超时，请检查付款状态")
                return

            while time.time() < deadline:
                try:
                    current_pox, clientsource, impersonateStr, language = self.update_request_params(
                        worker_args["pox"]
                    )
                    check_resp = dealApi.downVisa(
                        worker_args["logUser"], worker_args["acc"], worker_args["urn"],
                        dictCount[worker_args["country"]], current_pox, impersonateStr,
                        worker_args["cok"], clientsource, language, worker_args["hd"],
                    )
                    if len(check_resp.text) < 2000:
                        time.sleep(poll_interval)
                        continue

                    self.saveFile(
                        worker_args["acc"], worker_args["logUser"], worker_args["center"],
                        worker_args["cok"], worker_args["countPs"], worker_args["country"],
                        worker_args["recored"], worker_args["recoredId"], check_resp, worker_args["urn"],
                        worker_args["forNum"], worker_args["errSleeptimeNum"], current_pox,
                        worker_args["countryCode"], worker_args["keyBF"], worker_args["hd"],
                    )
                    finish_thread()
                    return
                except BaseException as e:
                    logger.info(f"appointment letter download failed: {e}")
                    time.sleep(poll_interval)

            finish_thread()
            thirdParty.sendNoticeSuccess(worker_args["center"], "付款已确认，但预约信生成超时，请稍后重试")

        try:
            thread = threading.Thread(
                target=payment_worker,
                name=f"allinpay-confirm-{recoredId}",
                daemon=True,
            )
            thread.start()
            logger.info(f"Allinpay payment confirmation thread started: recoredId={recoredId}")
            return thread
        except BaseException as e:
            with payment_confirming_lock:
                payment_confirming_ids.discard(recoredId)
            logger.exception(f"Allinpay payment confirmation thread start failed: {e}")
            return None

    def getTokenC(self, countPs, country, strCenter, longinEmail):

        for i in range(2):
            listIp = None  # 修复：去掉了末尾多余的逗号
            proxies = None
            resp = thirdParty.getOneAccountRecord(country, longinEmail)
            logger.info('resp', resp)
            accountId = resp['rows'][0]['id']
            logUser = resp['rows'][0]['account']
            password = resp['rows'][0]['password']
            mobilePhone = resp['rows'][0]['mobilePhone']
            keyBF = logUser + country
            resp = thirdParty.getalreadyRecoreds(country, logUser, strCenter)
            numTotal = 0
            for record in resp['rows']:
                num = record['applicationNum']
                numTotal = numTotal + num
            lessNum = 5 - numTotal

            if lessNum - len(countPs) >= 0:
                opt = None
                acc = None
                cok = None
                hd = None
                temp_acc = None
                isYeke = False
                if mobilePhone in yekeList:
                    isYeke = True

                # 【修复】将重试的变量改为 k，防止覆盖最外层的 i
                for k in range(3):
                    try:
                        if k == 1:
                            if acc is not None:
                                if dictCount[country] in needMSMLoginArr:
                                    opt = getOpt.getPhoneOpt(mobilePhone, isYeke)
                                    print('opt', opt)

                                if dictCount[country] in needEmailLoginArr:
                                    # 【修复】将这里的变量改为 j，防止覆盖外层的循环变量
                                    for j in range(5):
                                        if opt is None:
                                            time.sleep(10)
                                            if dictCount[country] in ['ita']:
                                                opt = getOpt.get_italy(logUser, password)
                                            else:
                                                opt = dealApi.getEmailOpt(logUser, password)
                                        print('opt', opt)



                        if opt is None:
                            # ============ 第 1 次调用 getToken ============

                            temp_acc, temp_cok, temp_hd, temp_proxies, temp_clientsource = getTokenClass.getToken(
                                dictCount[country], None, logUser, password, mobilePhone, accountId, proxies, temp_acc)

                            if temp_clientsource is not None:
                                clientsourceList.clear()
                                clientsourceList.append(temp_clientsource)

                            # 失败直接重试，不污染外部的 proxies
                            otp_required = temp_acc == 'OTP_REQUIRED'
                            if not is_valid_access_token(temp_acc) and not (
                                    otp_required and dictCount[country] in ['pol', 'ita', 'deu', 'bra']):
                                continue



                            if dictCount[country] in ['pol', 'ita', 'deu', 'bra']:
                                # 成功，赋值给真实变量
                                acc, cok, hd, proxies = temp_acc, temp_cok, temp_hd, temp_proxies
                                if dictCount[country] in needMSMLoginArr:
                                    opt = getOpt.getPhoneOpt(mobilePhone, isYeke)
                                    print('opt', opt)
                                if dictCount[country] in needEmailLoginArr:
                                    for j in range(5):  # 【修复】改为 j
                                        if opt is None:
                                            time.sleep(10)
                                            if dictCount[country] in ['ita']:
                                                opt = getOpt.get_italy(logUser, password)
                                            else:
                                                opt = dealApi.getEmailOpt(logUser, password)
                                            print('opt', opt)

                                # ============ 第 2 次调用 getToken ============
                                temp_acc, temp_cok, temp_hd, temp_proxies, temp_clientsource = getTokenClass.getToken(
                                    dictCount[country], opt, logUser, password, mobilePhone, accountId, proxies, temp_acc)

                                if temp_clientsource is not None:
                                    clientsourceList.clear()
                                    clientsourceList.append(temp_clientsource)

                                if not is_valid_access_token(temp_acc):
                                    continue
                                acc, cok, hd, proxies = temp_acc, temp_cok, temp_hd, temp_proxies
                            else:
                                if not is_valid_access_token(temp_acc):
                                    continue
                                acc, cok, hd, proxies = temp_acc, temp_cok, temp_hd, temp_proxies

                        else:

                            # ============ 第 3 次调用 getToken ============
                            temp_acc, temp_cok, temp_hd, temp_proxies, temp_clientsource = getTokenClass.getToken(
                                dictCount[country], opt, logUser, password, mobilePhone, accountId, proxies, temp_acc)

                            if temp_clientsource is not None:
                                clientsourceList.clear()
                                clientsourceList.append(temp_clientsource)

                            if not is_valid_access_token(temp_acc):
                                continue
                            acc, cok, hd, proxies = temp_acc, temp_cok, temp_hd, temp_proxies

                        # 顺利执行完毕，跳出获取 token 的循环
                        break

                    except Exception as e:
                        if 'proxy_error' in str(e):
                            acc =  None
                            break
                        import traceback
                        print("====== 捕获到致命错误 ======")
                        print(f"错误类型: {type(e).__name__}")
                        print(f"错误具体信息: {e}")
                        print("报错追踪栈：")
                        traceback.print_exc()
                        print("============================")

                        time.sleep(10)
                        print(f'第 {k + 2} 次尝试token')
                        continue

                # ===================== Token 验证与后续处理 =====================
                opt = None

                if acc == 'Invalid Sender User':
                    thirdParty.sendNoticeSuccess(f'{strCenter}登录失败', f'当前账户未注册')
                    print('登录失败')
                    return None
                if acc is None:
                    thirdParty.sendNoticeSuccess(f'{strCenter}登录失败', f'因为官网或ip代理不理想，可稍后点击重新执行')
                    print('登录失败')
                    return None
                if not is_valid_access_token(acc):
                    logger.error(f"login rejected invalid access token: account={logUser}, token={acc!r}")
                    thirdParty.sendNoticeSuccess(f'{strCenter}登录失败', '登录响应中没有有效accessToken，请重新执行')
                    return None
                if cok is None:
                    thirdParty.sendNoticeSuccess(f'{strCenter}登录失败', f'因为官网或ip代理不理想，可稍后点击重新执行')
                    print('登录失败')
                    return None

                listV = []
                listV.append(hd)
                current_time = datetime.now()
                after_time = current_time + timedelta(minutes=8)
                account_time = 35
                if country in ['意大利', '巴西']:
                    account_time = 15
                italy_time = current_time + timedelta(minutes=account_time)
                formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")
                italy_time = italy_time.strftime("%Y-%m-%d %H:%M:%S")
                listV.append(formatted_time)
                listV.append(cok)
                listV.append(proxies)
                listV.append(italy_time)
                bookfirstArr[keyBF] = listV

                try:
                    thirdParty.sendToken(acc, logUser, cok, country, password, mobilePhone, '占用')
                    self.account = logUser
                except Exception as e:
                    logger.info(e)

                return logUser, acc, cok, mobilePhone, password

            else:
                return None

        return None

    def checkEarthDay(self, key, earthDay, strDateList=None):
        try:
            current_time = datetime.now()
            current_formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")
            after_time = current_time + timedelta(minutes=8)
            formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")
            if earthDay is None:
                earthDayStr = earthdayDictArr[key]
                if earthDayStr is not None:
                    datetime_obj = datetime.strptime(str(earthDayStr).split('_')[1], '%Y-%m-%d %H:%M:%S')
                    if current_time > datetime_obj:
                        return None, None, None
                    else:
                        return str(earthDayStr).split('_')[0], current_formatted_time, str(earthDayStr).split('_')[2]


            else:
                earthdayDictArr[key] = earthDay + '_' + formatted_time + '_' + strDateList

        except BaseException as e:

            print(e)
            return None, None, None

    def checkUrn(self, logUser, country, countPs, urn, bookStatue=None, center=None, recoredId=None):
        if bookStatue != 4:
            return None
        try:
            keyName = country + logUser
            current_time = datetime.now()
            after_time = current_time + timedelta(hours=2)
            formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")
            if urn is None:
                if len(countPs) == 1:
                    valueUrn = oneDictAccountUrnCount[keyName]
                    if valueUrn is not None:
                        datetime_obj = datetime.strptime(str(valueUrn).split(',')[1], '%Y-%m-%d %H:%M:%S')
                        if bookStatue == 2:
                            strCenterId = center + str(recoredId)
                            if str(valueUrn).split(',')[2] != strCenterId:
                                return None

                        if current_time > datetime_obj:
                            return None
                        else:
                            return str(valueUrn).split(',')[0]

                    else:
                        return None
                if len(countPs) == 2:
                    valueUrn = twoDictAccountUrnCount[keyName]
                    if valueUrn is not None:

                        datetime_obj = datetime.strptime(str(valueUrn).split(',')[1], '%Y-%m-%d %H:%M:%S')
                        if bookStatue == 2:
                            strCenterId = center + str(recoredId)
                            if str(valueUrn).split(',')[2] != strCenterId:
                                return None
                        if current_time > datetime_obj:
                            return None
                        else:
                            return str(valueUrn).split(',')[0]
                    else:
                        return None
                if len(countPs) == 3:
                    valueUrn = threeDictAccountUrnCount[keyName]
                    if valueUrn is not None:
                        datetime_obj = datetime.strptime(str(valueUrn).split(',')[1], '%Y-%m-%d %H:%M:%S')
                        if bookStatue == 2:
                            strCenterId = center + str(recoredId)
                            if str(valueUrn).split(',')[2] != strCenterId:
                                return None
                        if current_time > datetime_obj:
                            return None
                        else:
                            return str(valueUrn).split(',')[0]
                    else:
                        return None
                if len(countPs) == 4:
                    valueUrn = fourDictAccountUrnCount[keyName]
                    if valueUrn is not None:
                        datetime_obj = datetime.strptime(str(valueUrn).split(',')[1], '%Y-%m-%d %H:%M:%S')
                        if bookStatue == 2:
                            strCenterId = center + str(recoredId)
                            if str(valueUrn).split(',')[2] != strCenterId:
                                return None
                        if current_time > datetime_obj:
                            return None
                        else:
                            return str(valueUrn).split(',')[0]
                    else:
                        return None
                if len(countPs) == 5:
                    valueUrn = fiveDictAccountUrnCount[keyName]
                    if valueUrn is not None:
                        datetime_obj = datetime.strptime(str(valueUrn).split(',')[1], '%Y-%m-%d %H:%M:%S')
                        if bookStatue == 2:
                            strCenterId = center + str(recoredId)
                            if str(valueUrn).split(',')[2] != strCenterId:
                                return None
                        if current_time > datetime_obj:
                            return None
                        else:
                            return str(valueUrn).split(',')[0]
                    else:
                        return None
                return None

            else:
                if len(countPs) == 1:
                    oneDictAccountUrnCount[keyName] = urn + ',' + formatted_time + ',' + center + str(recoredId)
                if len(countPs) == 2:
                    twoDictAccountUrnCount[keyName] = urn + ',' + formatted_time + ',' + center + str(recoredId)
                if len(countPs) == 3:
                    threeDictAccountUrnCount[keyName] = urn + ',' + formatted_time + ',' + center + str(recoredId)
                if len(countPs) == 4:
                    fourDictAccountUrnCount[keyName] = urn + ',' + formatted_time + ',' + center + str(recoredId)
                if len(countPs) == 5:
                    fiveDictAccountUrnCount[keyName] = urn + ',' + formatted_time + ',' + center + str(recoredId)
                    return None
                return None


        except BaseException as e:
            print(e)
            return None

    def dealMainPress(self, haveDict, visaDictArr, key, logUser, acc, cok, recored,
                      country, mobilePhone, password, urn, countPs, italyPox, italyCok):
        if len(urn) < 2:
            urn = None
        createBy = recored['createBy']
        thirdParty.getUserNameCount(createBy, 2)

        paysuccessFlag = False
        pox = None
        noneedvaccat = None
        noneedvaccats = None
        try:
            noneedvaccat = load_workbook(filename='noneedvaccat.xlsx')
            noneedvaccats = noneedvaccat['Sheet1']  # 通过工作表名称选择工作表
            for g in range(1, 300):
                line = 'A' + str(g)
                noNeedVacCat = noneedvaccats[line].value
                if noNeedVacCat is not None and noNeedVacCat != '':
                    if len(noNeedVacCat) == 0:
                        notOptArrVac.append(noNeedVacCat)
                    else:
                        if noNeedVacCat not in notOptArrVac:
                            notOptArrVac.append(noNeedVacCat)
                else:
                    break

        except BaseException as e:
            print(e)

        resp = None

        bookFirst = ''
        bookSecond = ''
        center = recored['center']
        strCenter = str(center).split('_')[1] + 'Center'
        visaCenterName = None
        if 'VIP' in key:
            visaCenterName = str(len(countPs)) + '人' + str(center).split('_')[0] + country
            visaCenterName = 'VIP' + visaCenterName
        else:
            visaCenterName = str(len(countPs)) + '人' + str(center).split('_')[0] + country
        bookData = None
        bookStatue = recored['bookStatue']

        recoredId = recored['id']

        bookStatue = recored['bookStatue']
        keyBF = logUser + country

        listVisaType = visaDictArr[key]
        countryCode, vacCode, categoryCode = listVisaType
        getDate = haveDict[key]

        random_number = random.randint(0, len(clientsourceList) - 1)
        clientsource = clientsourceList[random_number]
        random_number = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number]
        random_number = random.randint(0, len(languageList) - 1)
        language = languageList[random_number]
        print(f'Language: {language}, Impersonate: {impersonateStr}')
        if vacCode + categoryCode not in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']:
            urn = self.checkUrn(logUser, country, countPs, None, bookStatue, center, recoredId)
            if urn is not None:
                print('urn:', urn)
                if len(urn) < 5:
                    urn = None

        earDateStr, formateDateStr, earDateStr = self.checkEarthDay(key, None)

        if earDateStr is None:
            if vacCode + categoryCode not in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']:
                urn = None


        hd = None
        flagBF = True


        firLoadTime = None
        print('keyBF', keyBF)
        print('bookfirstArr', bookfirstArr)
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


            except BaseException as e:
                print(e)

        if flagBF:
            pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(countryCode,
                                                                                                  'application-detail',
                                                                                                  cok, keyBF, pox, logUser)

        if bookStatue == 5:
            urn1 = recored['urn1']
            self.saveFile(acc, logUser, center, cok, countPs, country, recored, recoredId, resp, urn1, forNum,
                          errSleeptimeNum, pox, countryCode, keyBF, hd)
            thirdParty.saveRecoredByVfs(recoredId, '预约信已准备好，可以下载', 6, None, None, None)
            self.recoredId = None
            return
        if bookStatue == 3:
            urn1 = recored['urn1']
            # 取消预约
            resp = self.cancle(acc, logUser, cok, countryCode, resp, urn1, forNum, errSleeptimeNum, pox, keyBF, hd)
            thirdParty.saveRecoredByVfs(recoredId, resp, 6, None, None, None)
            self.recoredId = None
            return

        if hd is None:
            return

        current_time = datetime.now()
        formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")
        if urn is not None and vacCode + categoryCode in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']:
            try:
                resp = dealApi.getFirstBook(logUser, acc, vacCode, countryCode, categoryCode,
                                            pox, impersonateStr, cok, clientsource, language, hd)
                print('resp', resp.text)
            except BaseException as e:
                print(e)
        resume_swiss_forms = False
        # 瑞士只要已有 URN，并且全部 fraN 表格均完成，就继续预约流程。
        # payUrl 不是前置条件，首次完成表格时可能还没有生成付款链接。
        if countryCode == 'che':
            saved_pay_url = str(recored.get('payUrl') or '').strip()
            saved_urn = str(recored.get('urn1') or '').strip()
            swiss_forms_completed = len(countPs) > 0
            swiss_form_urn = None
            for fra_index in range(1, len(countPs) + 1):
                fra_field = f'fra{fra_index}'
                fra_value = recored.get(fra_field)
                try:
                    fra_state = json.loads(fra_value) if fra_value else {}
                except (TypeError, ValueError):
                    fra_state = {}
                if not isinstance(fra_state, dict):
                    fra_state = {}

                fra_completed = (
                    fra_state.get('completed') is True
                    or fra_state.get('completedStage') == 'additional'
                )
                if not fra_completed:
                    swiss_forms_completed = False

                fra_arn = fra_state.get('arn')
                if fra_arn and not swiss_form_urn:
                    swiss_form_urn = str(fra_arn).split('/')[0]

            completed_urn = saved_urn or swiss_form_urn
            resume_swiss_booking = bool(saved_pay_url) or (
                bool(completed_urn) and swiss_forms_completed
            )
            if resume_swiss_booking:
                urn = completed_urn or urn
                if saved_pay_url:
                    logger.info(
                        '瑞士存在付款链接，直接进入 secondDeal: '
                        'urn={}, applicantCount={}',
                        urn, len(countPs),
                    )
                else:
                    logger.info(
                        '瑞士 URN 和全部表格均有效，直接进入 secondDeal: '
                        'urn={}, applicantCount={}',
                        urn, len(countPs),
                    )
                self.secondDeal(
                    acc, bookData, bookFirst, bookSecond, bookStatue,
                    categoryCode, center, chooseDetailTimesStr, clientsource,
                    cok, countPs, country, countryCode, None,
                    errSleeptimeNum, forNum, formatted_time, getDate,
                    impersonateStr, language, logUser, pox, recoredId, resp,
                    urn, vacCode, visaCenterName, workTime, recored, keyBF, hd,
                )
                return
            elif saved_urn and not swiss_forms_completed:
                logger.warning(
                    '瑞士存在历史 URN，但 fra1-fra{} 尚未全部完成；'
                    '进入已有 URN 的表格续填流程',
                    len(countPs),
                )
                urn = saved_urn
                resume_swiss_forms = True
            elif swiss_forms_completed:
                if completed_urn:
                    # This branch is retained for defensive compatibility. A
                    # completed URN/form pair is routed to secondDeal above.
                    urn = completed_urn
                else:
                    logger.warning('瑞士表格均已完成，但服务器记录中没有可用 URN')

        if urn is None or resume_swiss_forms:
            if vacCode + categoryCode not in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']:
                for i in range(forNum):

                    try:
                        resp = dealApi.getFirstBook(logUser, acc, vacCode, countryCode, categoryCode,
                                                    pox, impersonateStr, cok, clientsource, language, hd)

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
                            print('error', resp.text)
                            if 'Unauthorized' in resp.text:
                                print('Unauthorized')
                                bookfirstArr.pop(keyBF, None)
                                return
                            if 'Invalid Request' in resp.text:
                                print('Invalid Request')
                                bookfirstArr.pop(keyBF, None)
                                return

                            if 'No slots available' in resp.text:
                                bookData = '目前没有位置'
                                try:
                                    thirdParty.saveRecoredByVfs(recoredId, bookData, 7, None, None, None, None, None,
                                                                bookData)
                                except BaseException as e:
                                    logger.info(e)
                                try:

                                    thirdParty.saveReview(visaCenterName, bookData, '目前没有位置', '目前没有位置',
                                                          formatted_time)
                                    thirdParty.sendNoticeSuccess(visaCenterName, '目前没有位置')
                                except BaseException as e:
                                    logger.info(e)
                                return
                            time.sleep(1)
                            if i == forNum - 1:
                                continue
                            pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                            continue

                    except BaseException as e:
                        print(e)
                        time.sleep(errSleeptimeNum)
                        if i == forNum - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                        continue

                    break
                print(resp.text)
            parsed_data = None
            if vacCode + categoryCode in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']:
                earliestDate = None
            else:
                try:
                    parsed_data = json.loads(resp.text)
                    earliestDate = parsed_data['earliestDate']

                    current_time = datetime.now()
                    formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")
                    logger.info('time:' + formatted_time)

                except BaseException as e:
                    print(e)





            if earliestDate is None and  vacCode + categoryCode not in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']:

                bookData = '目前没有位置'
                if 'exists' in resp.text:
                    bookData = '对应城市编码不存在，请联系管理员'
                    thirdParty.sendNoticeSuccess(visaCenterName, '对应城市编码不存在，请联系管理员')
                    if recoredId in retry_arr:
                        retry_arr.remove(recoredId)

                try:

                    thirdParty.saveRecoredByVfs(recoredId, bookData, 7, None, None, None, None, None, bookData)
                except BaseException as e:
                    logger.info(e)
                try:
                    thirdParty.saveReview(visaCenterName, bookData, '目前没有位置', '目前没有位置', formatted_time)
                except BaseException as e:
                    logger.info(e)




            else:
                if firLoadTime is not None:
                    account_time = 35
                    if country == '意大利':
                        account_time = 15
                    try:
                        datetime_obj = datetime.strptime(firLoadTime, '%Y-%m-%d %H:%M:%S')

                        current_time = datetime.now()
                        current_time = current_time + timedelta(minutes=account_time)
                        after_time = datetime_obj + timedelta(minutes=2)
                        if after_time > current_time:
                            print('运行时间不足')
                            time.sleep(30)
                    except BaseException as e:
                        print(e)

                time.sleep(workTime)
                strDateList = None
                try:
                    earliestDateList = parsed_data['earliestSlotLists']
                    strDateList = ''
                    for earliestDate1 in earliestDateList:
                        strDateList = strDateList + '申请人数：' + earliestDate1[
                            'applicant'] + '-最快申请时间：' + \
                                      earliestDate1['date'] + ','
                    self.checkEarthDay(key, earliestDate, strDateList)

                except BaseException as e:
                    print(e)


                bookData = strDateList
                time.sleep(workTime)

                if urn is None or resume_swiss_forms:
                    sucessNumber = 0
                    for psNum in range(1, len(countPs) + 1):
                        if psNum == 1:
                            time.sleep(workTime)
                        else:
                            time.sleep(60)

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
                        referenceNumber = None
                        if countryCode == 'dnk':
                            referenceNumber = recored[urnKey]
                            if bookStatue == 4:
                                random_number = random.randint(1000, 9999)
                                referenceNumber = 'Shenzh-251103-' + str(random_number)

                        if sex == '男性':
                            gender = 0
                        else:
                            gender = 1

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

                                    resp = dealApi.sendPick(logUser, acc, vacCode, countryCode, categoryCode, pox,
                                                            impersonateStr, cok, clientsource, language, strBase64,
                                                            detailLu, hd)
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
                                        if 'You have re' in resp.text:
                                            print('You have exceeded the maximum')
                                            # 1. 获取当前时间
                                            sendTime = (datetime.now() - timedelta(hours=1)).strftime(
                                                "%Y-%m-%d %H:%M:%S")
                                            thirdParty.sendToken('None', self.account, 'None', self.country, 'None',
                                                                 'None',
                                                                 '可用',
                                                                 sendTime)
                                            thirdParty.sendNoticeSuccess(visaCenterName,
                                                                         '当前账户已经预约满，需重新点击执行')
                                            time.sleep(3)
                                            thirdParty.saveRecoredByVfs(recoredId, '当前账户已经预约满，需重新点击执行',
                                                                        5,
                                                                        None, None, None)
                                            bookfirstArr.pop(keyBF, None)
                                            return
                                        time.sleep(errSleeptimeNum)
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                        continue


                                except BaseException as e:
                                    logger.info(e)
                                    time.sleep(errSleeptimeNum)
                                    if i == forNum - 1:
                                        continue
                                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                    continue

                                break

                        if countryCode in ['ita', 'pol']:

                            print(resp.text)
                            parsed_data = json.loads(resp.text)
                            GUID = parsed_data['uploadDocumentGUID']

                        time.sleep(1)
                        for i in range(forNum):

                            try:

                                # 预约相关手机号统一使用账号注册时绑定的手机号。
                                applicant_contact = mobilePhone

                                if resume_swiss_forms:
                                    fra_field = f'fra{psNum}'
                                    fra_value = recored.get(fra_field)
                                    try:
                                        fra_state = json.loads(fra_value) if fra_value else {}
                                    except (TypeError, ValueError):
                                        fra_state = {}
                                    if not isinstance(fra_state, dict):
                                        fra_state = {}
                                    applicant_arn = fra_state.get('arn')
                                    if applicant_arn:
                                        resume_response = {
                                            'urn': urn,
                                            'applicantList': [{
                                                'arn': applicant_arn,
                                                'firstName': lastName,
                                                'lastName': firstName,
                                                'passportNumber': passportNumber,
                                            }],
                                            'error': None,
                                        }
                                        resp = SimpleNamespace(
                                            text=json.dumps(resume_response, ensure_ascii=False)
                                        )
                                        logger.info(
                                            '瑞士申请人已存在，续填表格并跳过创建: field={}, arn={}',
                                            fra_field, applicant_arn,
                                        )
                                    else:
                                        logger.info(
                                            '瑞士申请人尚未保存 ARN，使用已有组 URN 创建申请人: '
                                            'field={}, urn={}',
                                            fra_field, urn,
                                        )
                                        resp = dealApi.creatData(
                                            logUser, acc, vacCode, countryCode,
                                            categoryCode, firstName, lastName, applicant_contact,
                                            passportNumber, passportExpirtyDate, dateOfBirth,
                                            gender, pox, impersonateStr, cok, clientsource,
                                            urn, language, referenceNumber, pickName,
                                            strBase64, GUID, hd,
                                        )
                                else:
                                    resp = dealApi.creatData(logUser, acc, vacCode, countryCode,
                                                             categoryCode, firstName, lastName, applicant_contact,
                                                             passportNumber,
                                                             passportExpirtyDate, dateOfBirth, gender, pox,
                                                             impersonateStr,
                                                             cok,
                                                             clientsource, urn, language, referenceNumber, pickName,
                                                             strBase64, GUID, hd)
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
                                if "Just a moment" in resp.text:
                                    print('Just a moment')
                                    time.sleep(errSleeptimeNum)
                                    if i == forNum - 1:
                                        continue
                                    pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                        countryCode, 'your-details', cok, keyBF, pox, logUser)
                                    continue

                                parsed_data = json.loads(resp.text)
                                error = parsed_data.get('error')

                                if error is not None:
                                    print('error', resp.text)
                                    if isinstance(error, dict) and error.get('code') == 1067:
                                        logger.warning(
                                            'CREATE_APPLICANT_1067 mission={} center={} category={} retry={}',
                                            countryCode, vacCode, categoryCode, i + 1
                                        )
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                            countryCode, 'your-details', cok, keyBF, pox, logUser
                                        )
                                        continue
                                    if 'You have exceeded' in resp.text:
                                        print('You have exceeded the maximum')
                                        # 1. 获取当前时间
                                        sendTime = (datetime.now() - timedelta(hours=1)).strftime("%Y-%m-%d %H:%M:%S")
                                        thirdParty.sendToken('None', self.account, 'None', self.country, 'None', 'None',
                                                             '可用',
                                                             sendTime)
                                        thirdParty.sendNoticeSuccess(visaCenterName, '当前账户已经预约满，需重新点击执行')
                                        time.sleep(3)
                                        thirdParty.saveRecoredByVfs(recoredId, '当前账户已经预约满，需重新点击执行', 5,
                                                                    None, None, None)
                                        bookfirstArr.pop(keyBF, None)
                                        return

                                    time.sleep(errSleeptimeNum)
                                    if i == forNum - 1:
                                        continue
                                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                    continue

                                sucessNumber = sucessNumber + 1
                            except BaseException as e:
                                logger.info(e)
                                time.sleep(errSleeptimeNum)
                                if i == forNum - 1:
                                    continue
                                pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                continue

                            break

                        print(resp.text)
                        #这里帮我加上完成表格状态的逻辑开始


                        if countryCode == 'che':
                            parsed_data = json.loads(resp.text)
                            urn = parsed_data.get('urn') or urn
                            applicant_list = parsed_data.get('applicantList') or []
                            applicant_arn = None
                            created_applicant = {}
                            expected_arn = f'{urn}/{psNum}' if urn and '/' not in urn else None
                            for applicant_item in applicant_list:
                                if not isinstance(applicant_item, dict):
                                    continue
                                if expected_arn and applicant_item.get('arn') == expected_arn:
                                    created_applicant = applicant_item
                                    break
                                if applicant_item.get('passportNumber') == passportNumber:
                                    created_applicant = applicant_item
                            applicant_arn = created_applicant.get('arn')
                            if not applicant_arn and urn:
                                applicant_arn = urn if '/' in urn else f'{urn}/{psNum}'
                            if not applicant_arn:
                                raise RuntimeError('瑞士申请人创建成功，但响应中没有 arn/urn')

                            # 申请人一创建成功就立即保存 ARN。即使 eForm 第一步失败，
                            # 下次也能判断该申请人已经存在，不会重复占用护照。
                            fra_field = f'fra{psNum}'
                            current_fra_state = {}
                            current_fra_value = recored.get(fra_field)
                            if current_fra_value:
                                try:
                                    current_fra_state = json.loads(current_fra_value)
                                except (TypeError, ValueError):
                                    current_fra_state = {}
                            if not isinstance(current_fra_state, dict):
                                current_fra_state = {}
                            if not current_fra_state.get('arn'):
                                current_fra_state.update({
                                    'arn': applicant_arn,
                                    'applicationAlphId': None,
                                    'applicantGroupAlphId': None,
                                    'completedStage': None,
                                    'completed': False,
                                })
                                pending_state_text = json.dumps(
                                    current_fra_state, ensure_ascii=False
                                )
                                thirdParty.saveSwissEFormState(
                                    recoredId, logUser, psNum, pending_state_text
                                )
                                recored[fra_field] = pending_state_text
                                logger.info(
                                    '瑞士申请人 ARN 已保存: field={}, arn={}',
                                    fra_field, applicant_arn,
                                )

                            def eform_date(value):
                                for date_format in ('%Y-%m-%d', '%d/%m/%Y', '%Y/%m/%d'):
                                    try:
                                        date_value = datetime.strptime(value, date_format)
                                        return {
                                            'day': date_value.day,
                                            'month': date_value.month,
                                            'year': date_value.year,
                                        }
                                    except (TypeError, ValueError):
                                        continue
                                raise ValueError('不支持的表格日期格式: ' + str(value))

                            form_steps = build_form_steps()
                            eform_gender = 'MALE' if gender == 0 else 'FEMALE'
                            # 表格姓名以创建申请人接口返回值为准，避免姓、名再次颠倒。
                            eform_first_name = created_applicant.get('firstName') or lastName
                            eform_last_name = created_applicant.get('lastName') or firstName
                            form_steps['eligibility'].update({
                                'webRefNo': applicant_arn,
                                'firstName': eform_first_name,
                                'lastName': eform_last_name,
                                'genderId': eform_gender,
                                'dateOfBirth': eform_date(birthday),
                                'nationalityId': 'CHN',
                                'passportNumber': passportNumber,
                                'expiryDate': eform_date(passportExpirtyDate),
                            })
                            form_steps['passport'].update({
                                'surName': eform_last_name,
                                'surnameAtBirth': eform_last_name,
                                'givenName': eform_first_name,
                                'dateOfBirth': eform_date(birthday),
                                'countryOfBirth': 'CHN',
                                'placeOfBirth': 'CHINA',
                                'nationalityId': 'CHN',
                                'nationalityAtBirthId': 'CHN',
                                'genderId': eform_gender,
                                'passportNumber': passportNumber,
                                'reenternumberOfPassport': passportNumber,
                                'issueDate': eform_date(passwordStarttime),
                                'expiryDate': eform_date(passportExpirtyDate),
                            })
                            form_steps['applicant'].update({
                                'applicantEmail': logUser,
                                'applicanttelePhoneNumber': str(mobilePhone),
                            })

                            fra_field = f'fra{psNum}'
                            saved_eform_state = {}
                            saved_fra_value = recored.get(fra_field)
                            if saved_fra_value:
                                try:
                                    saved_eform_state = json.loads(saved_fra_value)
                                    if not isinstance(saved_eform_state, dict):
                                        saved_eform_state = {}
                                except (TypeError, ValueError):
                                    # 兼容 fraN 以前只保存 applicationAlphId 的记录。
                                    saved_eform_state = {
                                        'applicationAlphId': str(saved_fra_value)
                                    }
                            saved_state_arn = saved_eform_state.get('arn')
                            if saved_state_arn and saved_state_arn != applicant_arn:
                                logger.warning(
                                    '忽略不属于当前申请人的表格状态: field={}, savedArn={}, currentArn={}',
                                    fra_field, saved_state_arn, applicant_arn,
                                )
                                saved_eform_state = {}

                            if psNum == 1:
                                thirdParty.saveSwissEFormState(recoredId, logUser)

                            def save_eform_progress(stage, application_id, group_id, response_data):
                                state = {
                                    'arn': applicant_arn,
                                    'applicationAlphId': application_id,
                                    'applicantGroupAlphId': group_id,
                                    'completedStage': stage,
                                    'completed': stage == 'additional',
                                }
                                state_text = json.dumps(state, ensure_ascii=False)
                                saved_eform_state.update(state)
                                thirdParty.saveSwissEFormState(
                                    recoredId, logUser, psNum, state_text
                                )
                                recored[fra_field] = state_text
                                logger.info(
                                    '瑞士表格状态已保存: field={}, arn={}, stage={}, applicationAlphId={}',
                                    fra_field, applicant_arn, stage, application_id,
                                )

                            eform_completed = False
                            eform_error = None
                            for eform_index in range(forNum):
                                try:
                                    handshake = dealApi.getHandshakePayload(
                                        logUser=logUser,
                                        acc=acc,
                                        vacCode=vacCode,
                                        countryCode=countryCode,
                                        aurn=applicant_arn,
                                        pox=pox,
                                        impersonateStr=impersonateStr,
                                        cok=cok,
                                        clientsource=clientsource,
                                        language=language,
                                        languageCode=languageDetailDict.get(language, 'zh-CN'),
                                        landingPage='your-details',
                                        hd=hd,
                                    )
                                    eform_result = dealApi.loginAndFillVisaApplicationForm(
                                        logUser=logUser,
                                        handshakePayload=handshake['handshakePayload'],
                                        formSteps=form_steps,
                                        pox=pox,
                                        impersonateStr=impersonateStr,
                                        hd=hd,
                                        applicationAlphId=saved_eform_state.get('applicationAlphId'),
                                        applicantGroupAlphId=saved_eform_state.get('applicantGroupAlphId'),
                                        completedStage=saved_eform_state.get('completedStage'),
                                        progressCallback=save_eform_progress,
                                    )
                                    logger.info(
                                        '瑞士表格完成: applicantArn={}, applicationAlphId={}',
                                        applicant_arn,
                                        eform_result.get('applicationAlphId'),
                                    )
                                    eform_completed = True
                                    break
                                except BaseException as e:
                                    eform_error = e
                                    logger.info('瑞士表格第{}次提交失败: {}', eform_index + 1, e)
                                    if eform_index < forNum - 1:
                                        time.sleep(errSleeptimeNum)

                            if not eform_completed:
                                raise RuntimeError('瑞士表格提交失败: ' + str(eform_error))

                        # 这里帮我加上完成表格状态的逻辑结束
                        # 如果当前进来的是上海  杭州  南京的德国， 就先进入候补
                        if vacCode+categoryCode in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']:
                            parsed_data = json.loads(resp.text)
                            urn = parsed_data['urn']
                            time.sleep(workTime)
                            for i in range(forNum):

                                try:

                                    resp = dealApi.confirmWaitlist(logUser, acc, vacCode, countryCode,
                                                             categoryCode, firstName, lastName, mobilePhone,
                                                             passportNumber,
                                                             passportExpirtyDate, dateOfBirth, gender, pox,
                                                             impersonateStr,
                                                             cok,
                                                             clientsource, urn, language, referenceNumber, pickName,
                                                             strBase64, GUID, hd)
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
                                    if isinstance(error, dict) and error.get('code') == 1067:
                                        logger.warning(
                                            'CREATE_APPLICANT_1067 mission={} center={} category={} retry={}',
                                            countryCode, vacCode, categoryCode, i + 1
                                        )
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                                            countryCode, 'your-details', cok, keyBF, pox, logUser
                                        )
                                        # continue
                                        if 'You have exceeded' in resp.text:
                                            print('You have exceeded the maximum')
                                            # 1. 获取当前时间
                                            sendTime = (datetime.now() - timedelta(hours=1)).strftime(
                                                "%Y-%m-%d %H:%M:%S")
                                            thirdParty.sendToken('None', self.account, 'None', self.country, 'None',
                                                                 'None',
                                                                 '可用',
                                                                 sendTime)
                                            thirdParty.sendNoticeSuccess(visaCenterName,
                                                                         '当前账户已经预约满，需重新点击执行')
                                            time.sleep(3)
                                            thirdParty.saveRecoredByVfs(recoredId, '当前账户已经预约满，需重新点击执行',
                                                                        5,
                                                                        None, None, None)
                                            bookfirstArr.pop(keyBF, None)
                                            return

                                        time.sleep(errSleeptimeNum)
                                        if i == forNum - 1:
                                            continue
                                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                        continue

                                    sucessNumber = sucessNumber + 1
                                except BaseException as e:
                                    logger.info(e)
                                    time.sleep(errSleeptimeNum)
                                    if i == forNum - 1:
                                        continue
                                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                    continue

                                break

                            print(resp.text)
                            # 候补成功，这里回填 账户 和 编码
                            thirdParty.saveRecoredByVfs(recoredId, '候补成功', 10, logUser, None, None, urn)
                            return

                        parsed_data = json.loads(resp.text)
                        urn = parsed_data['urn']
                        if urn is None or urn == '':
                            description = parsed_data['error']['description']
                            if 'You have already booked an appointment' in description:
                                if recoredId in retry_arr:
                                    retry_arr.remove(recoredId)
                                # 如果已经有预约就删掉这个wsNum重新来
                                strDescription = application + '该申请人已经有申请'
                                thirdParty.sendNoticeSuccess(visaCenterName, '该申请人已经有申请')
                                thirdParty.saveRecoredByVfs(recoredId, strDescription, 5, None, None, None)

                            time.sleep(workTime)
                            return

                    if sucessNumber == len(countPs):
                        if countryCode in needEmailArr:
                            if country + vacCode + categoryCode not in notOptArrVac:
                                for i in range(forNum):

                                    try:
                                        resp = dealApi.getOpt(logUser, acc, vacCode, urn, countryCode, pox,
                                                              impersonateStr, cok, clientsource, language, hd)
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
                                            try:

                                                error = parsed_data['error']
                                                description = error['description']
                                                print(description)
                                                if description == 'OTP delivery method not configured':
                                                    print('不需要opt' + country + vacCode + categoryCode)

                                                    break
                                            except BaseException as e:
                                                print(e)
                                            time.sleep(errSleeptimeNum)
                                            if i == forNum - 1:
                                                continue
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue



                                    except BaseException as e:
                                        print(e)
                                        if i == forNum - 1:
                                            continue
                                        time.sleep(errSleeptimeNum)
                                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                        continue

                                    break

                                description = ''

                                parsed_data = json.loads(resp.text)
                                try:

                                    error = parsed_data['error']
                                    description = error['description']
                                    logger.info(description)
                                except BaseException as e:
                                    logger.info(e)
                                if description == 'OTP delivery method not configured':
                                    logger.info('不需要opt' + country + vacCode + categoryCode)
                                    lineANum = len(notOptArrVac) + 1
                                    lineANum = 'A' + str(lineANum)
                                    noneedvaccats[lineANum] = country + vacCode + categoryCode
                                    noneedvaccat.save('noneedvaccat.xlsx')
                                    self.secondDeal(acc, bookData, bookFirst, bookSecond, bookStatue, categoryCode,
                                                    center,
                                                    chooseDetailTimesStr, clientsource, cok, countPs, country,
                                                    countryCode, earliestDate,
                                                    errSleeptimeNum, forNum, formatted_time, getDate, impersonateStr,
                                                    language, logUser, pox, recoredId, resp,
                                                    urn, vacCode,
                                                    visaCenterName, workTime, recored, keyBF, hd)

                                else:
                                    print(resp.text)

                                    for i in range(forNum):
                                        opt = None
                                        for i in range(5):
                                            if opt is None:
                                                time.sleep(7)
                                                if countryCode == 'ita':
                                                    opt = getOpt.get_italy(logUser, password)
                                                else:
                                                    opt = dealApi.getEmailOpt(logUser, password)




                                        try:
                                            resp = dealApi.configOpt(logUser, acc, vacCode, urn, opt,
                                                                     countryCode,
                                                                     pox,
                                                                     impersonateStr, cok, clientsource,
                                                                     language, hd)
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
                                            print(e)
                                            if i == forNum - 1:
                                                continue
                                            time.sleep(errSleeptimeNum)
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue
                                        break

                                    logger.info(resp.text)

                                    parsed_data = json.loads(resp.text)
                                    isBlag = parsed_data['isOTPValidated']
                                    logger.info(isBlag)

                                    if isBlag == False:
                                        time.sleep(30)
                                        for i in range(forNum):

                                            try:
                                                resp = dealApi.getOpt(logUser, acc, vacCode, urn,
                                                                      countryCode,
                                                                      pox,
                                                                      impersonateStr, cok, clientsource,
                                                                      language, hd)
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
                                                print(e)
                                                if i == forNum - 1:
                                                    continue
                                                time.sleep(errSleeptimeNum)
                                                pox, clientsource, impersonateStr, language = self.update_request_params(
                                                    pox)
                                                continue

                                            break

                                        logger.info(resp.text)

                                        for i in range(forNum):
                                            opt = None
                                            for i in range(5):
                                                if opt is None:
                                                    time.sleep(15)
                                                    if countryCode == 'ita':
                                                        opt = getOpt.get_italy(logUser, password)
                                                    else:
                                                        opt = dealApi.getEmailOpt(logUser, password)

                                            try:
                                                resp = dealApi.configOpt(logUser, acc, vacCode, urn, opt,
                                                                         countryCode,
                                                                         pox, impersonateStr, cok,
                                                                         clientsource,
                                                                         language, hd)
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
                                                    print(error)
                                                    if i == forNum - 1:
                                                        continue
                                                    time.sleep(errSleeptimeNum)
                                                    pox, clientsource, impersonateStr, language = self.update_request_params(
                                                        pox)
                                                    continue

                                            except BaseException as e:
                                                print(e)
                                                if i == forNum - 1:
                                                    continue
                                                time.sleep(errSleeptimeNum)
                                                pox, clientsource, impersonateStr, language = self.update_request_params(
                                                    pox)
                                                continue

                                            break

                                        logger.info(resp.text)

                                        parsed_data = json.loads(resp.text)
                                        isBlag = parsed_data['isOTPValidated']
                                        logger.info('optResult', isBlag)

                                        if isBlag == False:
                                            logger.info('emailOpt Fail')
                                            thirdParty.sendNoticeSuccess(visaCenterName, '邮箱验证码接收不到,请稍后重试')
                                            thirdParty.saveRecoredByVfs(recoredId, '邮箱验证码接收不到', 5, None, None,
                                                                        None)
                                            return
                                    else:

                                        self.checkUrn(logUser, country, countPs, urn, bookStatue, center, recoredId)
                                        self.secondDeal(acc, bookData, bookFirst, bookSecond, bookStatue, categoryCode,
                                                        center,
                                                        chooseDetailTimesStr, clientsource, cok, countPs, country,
                                                        countryCode, earliestDate,
                                                        errSleeptimeNum, forNum, formatted_time, getDate,
                                                        impersonateStr,
                                                        language, logUser,
                                                        pox, recoredId,
                                                        resp,
                                                        urn, vacCode,
                                                        visaCenterName, workTime, recored, keyBF, hd)
                            else:
                                self.checkUrn(logUser, country, countPs, urn, bookStatue, center, recoredId)
                                self.secondDeal(acc, bookData, bookFirst, bookSecond, bookStatue, categoryCode, center,
                                                chooseDetailTimesStr, clientsource, cok, countPs, country, countryCode,
                                                earliestDate,
                                                errSleeptimeNum, forNum, formatted_time, getDate, impersonateStr,
                                                language,
                                                logUser,
                                                pox, recoredId, resp,
                                                urn,
                                                vacCode,
                                                visaCenterName, workTime, recored, keyBF, hd)

                        else:

                            self.checkUrn(logUser, country, countPs, urn, bookStatue, center, recoredId)
                            self.secondDeal(acc, bookData, bookFirst, bookSecond, bookStatue, categoryCode, center,
                                            chooseDetailTimesStr, clientsource, cok, countPs, country, countryCode,
                                            earliestDate,
                                            errSleeptimeNum, forNum, formatted_time, getDate, impersonateStr, language,
                                            logUser,
                                            pox, recoredId, resp, urn,
                                            vacCode,
                                            visaCenterName, workTime, recored, keyBF, hd)
                    else:
                        thirdParty.sendNoticeSuccess(visaCenterName, '生成的表格人数匹配不上,请稍后重试')
                        thirdParty.saveRecoredByVfs(recoredId, '生成的表格人数匹配不上', 5, None, None, None)

                else:
                    self.secondDeal(acc, bookData, bookFirst, bookSecond, bookStatue, categoryCode, center,
                                    chooseDetailTimesStr, clientsource, cok, countPs, country, countryCode,
                                    earliestDate,
                                    errSleeptimeNum, forNum, formatted_time, getDate, impersonateStr, language, logUser,
                                    pox, recoredId, resp, urn, vacCode,
                                    visaCenterName, workTime, recored, keyBF, hd)
        else:
            earDateStr, formateDateStr, earDateStr = self.checkEarthDay(key, None)
            self.secondDeal(acc, bookData, bookFirst, bookSecond, bookStatue, categoryCode, center,
                            chooseDetailTimesStr, clientsource, cok, countPs, country, countryCode, earDateStr,
                            errSleeptimeNum, forNum, formateDateStr, getDate, impersonateStr, language, logUser,
                            pox, recoredId, resp, urn, vacCode,
                            visaCenterName, workTime, recored, keyBF, hd)

    def secondDeal(self, acc, bookData, bookFirst, bookSecond, bookStatue, categoryCode, center, chooseDetailTimesStr,
                   clientsource, cok, countPs, country, countryCode, earliestDate, errSleeptimeNum, forNum,
                   formatted_time, getDate, impersonateStr, language, logUser, pox, recoredId, resp, urn, vacCode,
                   visaCenterName, workTime, recored, keyBF, hd):

        if earliestDate is None:
            # 按照 "前缀_YYYY-MM-DD HH:MM:SS" 的格式伪造一个明天的字符串
            earliestDate = (datetime.now() + timedelta(days=1)).strftime('%m/%d/%Y')

        bookDate = ''
        payFullUrl = ''
        checkNoticeDateArr = []
        getTimeERR = None
        notPaysuccessFlag = False
        paysuccessFlag = False
        is_get_date = True
        start_datetime_str = getDate[0]
        end_datetime_str = getDate[1]
        date_array, time_slot_array = self.gender_date_tiem(start_datetime_str, end_datetime_str)
        for i987 in range(2):
            if notPaysuccessFlag:
                continue
            if paysuccessFlag:
                continue
            if vacCode + categoryCode in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']:
                ownDate = str(earliestDate).split('/')[0] + '/' + '01' + '/' + \
                          str(earliestDate).split('/')[2].split(' ')[0]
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
            com_flag = False
            for i in range(forNum):

                try:
                    resp = dealApi.getDetail(logUser, acc, vacCode, urn,
                                             ownDate,
                                             countryCode,
                                             categoryCode, pox, impersonateStr,
                                             cok,
                                             clientsource, language, hd)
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
                        print('error', resp.text)
                        if 'Please select different date and time because all appointments are scheduled in this slot' in resp.text:
                            com_flag = True
                            break
                        if i == forNum - 1:
                            continue
                        time.sleep(errSleeptimeNum)
                        pox, clientsource, impersonateStr, language = self.update_request_params(
                            pox)
                        continue

                except BaseException as e:
                    print(e)
                    if i == forNum - 1:
                        continue
                    time.sleep(errSleeptimeNum)
                    pox, clientsource, impersonateStr, language = self.update_request_params(
                        pox)
                    continue

                break

            logger.info(resp.text)
            if com_flag:
                continue

            parsed_data = json.loads(resp.text)
            countlistDict = {}
            strDetail = ''
            calendars = None
            if i987 == 1:
                try:
                    calendars = parsed_data['calendars']
                except BaseException as e:
                    print(e)
                    continue
            else:
                calendars = parsed_data['calendars']

            dateList = calendars
            if dateList is None or dateList == '':
                if i987 == 0:
                    thirdParty.saveRecoredByVfs(recoredId, '查询数据为空', 5, None, None, None)
                continue
            if dateList is not None:
                for dl in dateList:
                    if dl['date'] not in countlistDict:
                        countlistDict[dl['date']] = 1
                    else:
                        countNum = countlistDict[dl['date']]
                        countNum = countNum + 1
                        countlistDict[dl['date']] = countNum
            my_list_without_duplicates = []
            [my_list_without_duplicates.append(i) for i in dateList if
             not my_list_without_duplicates.count(i)]

            for d1 in my_list_without_duplicates:
                checkNoticeDateArr.append(d1['date'])
                date1 = d1['date'] + '可约时段' + str(countlistDict[d1['date']]) + '个'
                strDetail = strDetail + '、' + date1

            if i987 == 0:
                bookFirst = strDetail
            else:
                bookSecond = strDetail

            unique_calendars = []
            seen_dates = set()

            for item in calendars:
                if item["date"] not in seen_dates:
                    seen_dates.add(item["date"])
                    unique_calendars.append(item)

            dateList = unique_calendars

            if dateList is not None:
                if getDate is None:
                    continue

                for formattedDate in date_array:
                    if notPaysuccessFlag:
                        continue

                    # 格式化日期部分为目标格式
                    dateFirst = None

                    for date_sy in dateList:
                        dateB = date_sy['date']
                        if dateB == formattedDate:
                            dateFirst = dateB
                            break
                    if dateFirst is None:
                        continue

                    try:
                        logger.info(dateFirst)
                        dateFirstList = str(dateFirst).split('/')
                        finalDate = dateFirstList[1] + '/' + \
                                    dateFirstList[
                                        0] + '/' + \
                                    dateFirstList[
                                        2]
                        logger.info(finalDate)

                        time.sleep(workTime)
                        # dealApi.getTime_options(pox, impersonateStr, hd)
                        for i in range(forNum):
                            is_get_date = False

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
                                                       language, hd)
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
                                    print('error', resp.text)
                                    if i == forNum - 1:
                                        continue
                                    time.sleep(errSleeptimeNum)

                                    pox, clientsource, impersonateStr, language = self.update_request_params(
                                        pox)
                                    continue

                            except BaseException as e:
                                print(e)
                                getTimeERR = '查询具体日期段出错了'

                                if i == forNum - 1:
                                    continue
                                time.sleep(errSleeptimeNum)

                                pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                                continue

                            break

                        logger.info(resp.text)
                        flag_sort = True

                        parsed_data = json.loads(resp.text)
                        dateListSlots = parsed_data['slots']
                        if dateListSlots and len(dateListSlots) > 1:

                            # 2. 提取第一个和最后一个的起始时间字符串
                            first_slot_str = str(dateListSlots[0]['slot']).split('-')[0]  # 结果: '11:15'
                            last_slot_str = str(dateListSlots[-1]['slot']).split('-')[0]  # 结果: '9:15'

                            # 3. 转换为真实的 datetime 对象（自动处理 9:15 和 09:15 的对比问题）
                            first_time = datetime.strptime(first_slot_str, "%H:%M")
                            last_time = datetime.strptime(last_slot_str, "%H:%M")

                            # 4. 判断逻辑
                            if first_time > last_time:
                                print("📊 当前数组排序：【从晚到早】(倒序)")
                                flag_sort = False

                                # 如果你想要正序，这里就可以放心大胆地执行 dateListSlots.reverse()
                            elif first_time < last_time:
                                print("📊 当前数组排序：【从早到晚】(正序)")

                            else:
                                print("📊 当前数组排序：时间全部相同")

                        getTimeIdArr = []

                        if dateListSlots is not None:
                            chooseDetailTimesStr = chooseDetailTimesStr + '日期：' + dateFirst
                            for timeslot in dateListSlots:
                                timePeriod = str(timeslot['slot']).split('-')[0]
                                chooseDetailTimesStr = chooseDetailTimesStr + '时间：' + timePeriod + ','
                            normalized_target_slots = {str(ts).lstrip('0') for ts in time_slot_array}

                            for timeslot in dateListSlots:
                                # 2. 提取时间段前缀，并且一定要加上 .lstrip('0') 保持格式一致
                                timePeriod = str(timeslot['slot']).split('-')[0].lstrip('0')
                                # 3. 直接用 in 关键字判断，彻底消灭内层 for 循环
                                if timePeriod in normalized_target_slots:
                                    allocationId = timeslot['allocationId']
                                    getTimeIdArr.append(allocationId)
                            last_datetime_str = getDate[2]
                            datetime_obj = datetime.strptime(last_datetime_str,"%Y-%m-%d %H:%M:%S")
                            # 格式化日期部分为目标格式
                            date_i = datetime_obj.strftime("%H:%M")

                            if date_i == '22:00':

                                if flag_sort:
                                    getTimeIdArr.reverse()

                                else:
                                    print('正排', date_i)



                            if len(getTimeIdArr) == 0:
                                getTimeERR = '没有合适的时间'
                                continue

                            if bookStatue == 4:
                                continue
                            else:

                                time.sleep(workTime)
                                for i in range(forNum):
                                    is_get_date = True
                                    if len(getTimeIdArr) == 0:
                                        break
                                    allocationId = getTimeIdArr[0]
                                    print('allocationId', allocationId)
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
                                            language, hd)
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

                                            print('error', resp.text)
                                            if 'Please select different date and time because all appointments are scheduled in this slot' in resp.text:
                                                getTimeIdArr.remove(allocationId)

                                            if i == forNum - 1:
                                                continue
                                            time.sleep(
                                                errSleeptimeNum)
                                            pox, clientsource, impersonateStr, language = self.update_request_params(
                                                pox)
                                            continue
                                        notPaysuccessFlag = True



                                    except BaseException as e:
                                        print(e)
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
                                    requestRefNo = parsed_data.get('RequestRefNo') or parsed_data.get('requestRefNo')
                                    payFullUrl = payUrl + '?' + f'payLoad={payLoad}'
                                    # 付款确认属于附加流程，解析失败时继续使用原始付款链接。
                                    # try:
                                    #     resolvedPayUrl = dealApi.resolveAllinpayCheckoutUrl(
                                    #         payFullUrl, pox, impersonateStr
                                    #     )
                                    #     if 'openmer.allinpaysz.com' in resolvedPayUrl:
                                    #         payFullUrl = resolvedPayUrl
                                    # except BaseException as e:
                                    #     logger.info(f"resolve Allinpay checkout URL failed: {e}")
                                    logger.info(payFullUrl)
                                    time.sleep(workTime)
                                    paysuccessFlag = True

                                    try:
                                        applicationName = recored['application1']
                                        thirdParty.sendNoticeSuccess(center, applicationName)
                                    except (KeyError, TypeError):
                                        logger.info("无法获取申请人的姓名或记录为空")

                                    # 这里开始付款链接后流程--开始
                                    # try:
                                    #     self.startPaymentConfirmThread(
                                    #         payFullUrl, requestRefNo, acc, logUser, center, cok, countPs,
                                    #         country, recored, recoredId, urn, forNum, errSleeptimeNum, pox,
                                    #         countryCode, keyBF, hd,
                                    #     )
                                    # except BaseException as e:
                                    #     logger.exception(f"Allinpay background flow startup failed: {e}")
                                    # 这里开始付款链接后流程--结束


                                except BaseException as e:
                                    logger.info(e)


                    except BaseException as e:

                        logger.info(e)
        if is_get_date:
            getTimeERR = '没有合适的时间'
            if recoredId in retry_arr:
                retry_arr.remove(recoredId)

        if earliestDate is not None:
            try:
                if bookData is None or bookData == '':
                    bookData = '目前没有位置，或为候补国家'
                thirdParty.saveReview(visaCenterName, bookData, bookFirst, bookSecond,
                                      formatted_time)

                thirdParty.sendRobbitView(visaCenterName, bookData, bookFirst, bookSecond,
                                          formatted_time)
            except BaseException as e:
                logger.info(e)

        if bookStatue == 4:
            try:
                thirdParty.saveRecoredByVfs(recoredId, getTimeERR, 7, None, None, None, None, None,
                                            chooseDetailTimesStr)
            except BaseException as e:
                logger.info(e)
        else:
            if bookStatue in [2, 10]:
                if payFullUrl != '':
                    if recoredId in retry_arr:
                        if recoredId in retry_arr:
                            retry_arr.remove(recoredId)

                    try:
                        thirdParty.saveRecoredByVfs(recoredId, None, 3, logUser, bookDate, None, urn, None,
                                                    chooseDetailTimesStr, payFullUrl)
                    except BaseException as e:
                        logger.info(e)
                    payFullUrl = ''

                else:
                    if notPaysuccessFlag:
                        if recoredId in retry_arr:
                            retry_arr.remove(recoredId)
                        if countryCode not in ['lux', 'cze']:
                            try:
                                thirdParty.saveRecoredByVfs(recoredId, '预约完成,请过5分钟后下载预约信', 3, logUser,
                                                            bookDate,
                                                            None,
                                                            urn, None, chooseDetailTimesStr)
                            except BaseException as e:
                                logger.info(e)
                    else:
                        try:
                            if chooseDetailTimesStr is not None:
                                thirdParty.sendNoticeSuccess(center, '选择的日期和时间段没有命中，需重新根据返回的时间选择')
                                thirdParty.saveRecoredByVfs(recoredId,
                                                            getTimeERR, 5,
                                                            None,
                                                            None,
                                                            None,
                                                            None, None, chooseDetailTimesStr)
                            else:
                                thirdParty.saveRecoredByVfs(recoredId,
                                                            '选择的日期和时间段没有命中，需重新根据返回的时间选择', 5,
                                                            None,
                                                            None,
                                                            None,
                                                            None, None, chooseDetailTimesStr)


                        except BaseException as e:
                            logger.info(e)

        # try:
        #     thirdParty.checkNotice('de', str(center).split('_')[0] + country,
        #                            checkNoticeDateArr, None)
        # except BaseException as e:
        #     logger.info(e)

        try:
            time.sleep(10)
            if bookStatue in [2, 10]:
                if countryCode in ['lux', 'cze']:
                    if notPaysuccessFlag:
                        thirdParty.saveAlreadyRecord(country, logUser, len(countPs), str(center).split('_')[0],
                                                     bookDate)
                else:
                    if paysuccessFlag:
                        thirdParty.saveAlreadyRecord(country, logUser, len(countPs), str(center).split('_')[0],
                                                     bookDate)
        except BaseException as e:
            logger.info(e)
        try:
            createBy = recored['createBy']
            if bookStatue in [2, 10]:
                if countryCode in ['ita']:
                    if notPaysuccessFlag:
                        goldCoin = len(countPs) * 15
                        thirdParty.getUserNameCount(createBy, goldCoin)
                if countryCode not in ['ita']:
                    if paysuccessFlag:
                        goldCoin = len(countPs) * 15
                        thirdParty.getUserNameCount(createBy, goldCoin)

            if bookStatue == 4:
                thirdParty.getUserNameCount(createBy, 3)

            if bookStatue == 5:
                thirdParty.getUserNameCount(createBy, 2)

        except BaseException as e:
            print(e)

        if bookStatue == 2:
            if country in ['lux', 'cze']:
                if notPaysuccessFlag:
                    time.sleep(180)

                    self.saveFile(acc, logUser, center, cok, countPs, country, recored, recoredId, resp, urn,  forNum,
                    errSleeptimeNum, pox, countryCode, keyBF, hd)
                    thirdParty.saveRecoredByVfs(recoredId, '预约信已准备好，可以下载', 6, None, None, None, None, None,
                                                chooseDetailTimesStr)
        chooseDetailTimesStr = ''


# 专门写一个给子线程运行的包装函数
def run_task():
    # 💡 核心：每次进入线程，都实例化一个全新的对象！保证各个线程的数据绝对隔离互不干扰
    task_instance = mainProcess()
    try:
        # 直接让管家去执行它自己里面自带的死循环（它自己有 finally，不需要在这里重复写）
        task_instance.mainProcess()
    except Exception as e:
        logger.info(f"子线程彻底崩溃退出: {e}")


if __name__ == '__main__':
    #
    # task_instance = mainProcess()
    # try:
    #     # 直接让管家去执行它自己里面自带的死循环（它自己有 finally，不需要在这里重复写）
    #     task_instance.mainProcess()
    # except Exception as e:
    #     logger.info(f"子线程彻底崩溃退出: {e}")

    worker_n = 1
    executor = ThreadPoolExecutor(max_workers=worker_n)

    print(f"🚀 准备启动 {worker_n} 个独立自动化线程...")

    # 💡 核心改变：只需要循环 5 次，把 5 个工人全部派出去干活即可！不需要在外层搞 while True 派任务了。
    for i in range(worker_n):
        executor.submit(run_task)
        time.sleep(2)  # 错开 2 秒启动，防止瞬间高并发

    print(f"✅ {worker_n} 个线程已全部在后台运行！")

    # 主线程的任务已经完成，只需要在这里无限“发呆”，保证整个 Python 脚本不退出就行
    while True:
        time.sleep(3600)
