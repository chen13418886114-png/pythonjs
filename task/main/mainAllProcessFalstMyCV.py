# 仅当 main_config.json 的 country_schedules 为空时，回退到旧的单国模式；
# 正常多国调度以 country_schedules 中配置的国家为准。
LEGACY_SINGLE_COUNTRY = '奥地利'
# 城市过滤已迁移到 main_config.json：全局 in_city，或 country_schedules 中按国家配 cities 覆盖。
# 此处仅保留旧默认值作兼容兜底。
in_city = ["上海", "北京", "南京", "广州", "成都", "昆明", "杭州", "武汉", "沈阳", "济南", "深圳", "福州", "西安", "重庆", "长沙"]
from loguru import logger
import os
import threading
import atexit
from concurrent.futures import ThreadPoolExecutor, as_completed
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

from checkTime import checkTime
ct = checkTime()

from thirdParty import thirdParty

thirdParty = thirdParty()

from dealApi import dealApi

dealApi = dealApi()
from porxClass import porxClass

porxClass = porxClass()

from getTokenClassMyCV import getTokenClass

getTokenClass = getTokenClass()
import time
from dateutil.relativedelta import relativedelta
from datetime import datetime, timedelta

from collections import defaultdict, deque

languageDetailList = ct.getLanguageDetailList()
dictPayTime = {}
dictCount = ct.getCountryDict()
visaDictArr = ct.getVacArr()
needEmailArr = ct.getNeedEmailArr()
yekeList = ct.getYekeList()
notOptArrVac = []
import platform
hostname = platform.node()

arrimpersonate = ct.getArrimpersonate()


class _ThreadLocalClientsource:
    """每个工作线程独立的 clientsource 列表，避免并发账户互相覆盖。"""

    def __init__(self, initial):
        self._local = threading.local()
        self._initial = list(initial)

    def _items(self):
        items = getattr(self._local, "items", None)
        if items is None:
            items = list(self._initial)
            self._local.items = items
        return items

    def clear(self):
        self._items().clear()

    def append(self, value):
        self._items().append(value)

    def __len__(self):
        return len(self._items())

    def __getitem__(self, index):
        return self._items()[index]

    def __iter__(self):
        return iter(list(self._items()))


class _LockedDict(dict):
    """带锁的共享账户状态字典；items() 返回快照，避免迭代时并发修改。"""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._lock = threading.RLock()

    def __setitem__(self, key, value):
        with self._lock:
            super().__setitem__(key, value)

    def __getitem__(self, key):
        with self._lock:
            return super().__getitem__(key)

    def __delitem__(self, key):
        with self._lock:
            super().__delitem__(key)

    def __contains__(self, key):
        with self._lock:
            return super().__contains__(key)

    def __len__(self):
        with self._lock:
            return super().__len__()

    def get(self, key, default=None):
        with self._lock:
            return super().get(key, default)

    def pop(self, key, *args):
        with self._lock:
            return super().pop(key, *args)

    def items(self):
        with self._lock:
            return list(super().items())

    def keys(self):
        with self._lock:
            return list(super().keys())

    def values(self):
        with self._lock:
            return list(super().values())

    def __repr__(self):
        with self._lock:
            return dict.__repr__(self)


clientsourceList = _ThreadLocalClientsource(ct.getClientsourceList())

languageList = ['en', 'zh']
languageDetailDict = {
    'en': 'en-US',
    'zh': 'zh-CN',

}

bookfirstArr = _LockedDict()
failDictAccount = _LockedDict()
noFastArr = []

forNum = 3  # 请求重试次数
errSleeptimeNum = 30  # 错误时睡眠时长
workTime = 1.1  # 业务逻辑间隔睡眠时长
account_time = 25
mul_time = 10
from account_environment import (
    acquire_account_environment,
    cleanup_expired_environments,
    discard_account_environment,
    release_all_environments,
)
from main_config import get_config, reload_config
from date_change_notifier import notify_earliest_date_change

atexit.register(release_all_environments)

_account_alloc_lock = threading.Lock()
_recent_allocated_accounts = defaultdict(lambda: deque(maxlen=30))


def _allocate_account(country):
    """从后端轮询取一个本进程近期未分配给其他槽的账号，避免同国并发槽撞号。"""
    recent = _recent_allocated_accounts[country]
    last_resp = None
    with _account_alloc_lock:
        for _ in range(15):
            resp = thirdParty.getOneAccountRecord(country, None)
            last_resp = resp
            rows = resp.get('rows') or []
            if not rows:
                return resp
            acc = str(rows[0].get('account') or '')
            if acc and acc in recent:
                continue
            if acc:
                recent.append(acc)
            return resp
    return last_resp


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

    def _active_account_items(self, country):
        """返回指定国家已登录且仍在 account_time（40 分钟）生命周期内的会话列表。"""
        now = datetime.now()
        items = []
        for bkey, bValue in bookfirstArr.items():
            if not str(bkey).endswith(str(country)):
                continue
            if not isinstance(bValue, (list, tuple)) or len(bValue) < 5:
                continue
            expire_text = bValue[4]
            if expire_text is None:
                continue
            try:
                if now >= datetime.strptime(expire_text, '%Y-%m-%d %H:%M:%S'):
                    continue
            except (ValueError, TypeError):
                continue
            items.append((bkey, bValue))
        return items

    def _active_account_count(self, country):
        """统计指定国家已登录且仍在 account_time（40 分钟）生命周期内的账户数。"""
        return len(self._active_account_items(country))

    @staticmethod
    def _owner_from_bookfirst_key(bkey):
        """bookfirstArr 的键为 logUser + 国家名，去掉已知国家后缀还原账户邮箱。"""
        key = str(bkey)
        for country in sorted(dictCount.keys(), key=len, reverse=True):
            if key.endswith(country):
                return key[:-len(country)]
        return None

    def purge_expired_accounts(self, config):
        """每轮开始前删除所有过期会话，并销毁对应的 Mihomo / 指纹浏览器环境及缓存。"""
        now = datetime.now()
        purged = 0
        for bkey, bValue in bookfirstArr.items():
            expire_text = bValue[4] if isinstance(bValue, (list, tuple)) and len(bValue) > 4 else None
            expired = True
            if expire_text is not None:
                try:
                    expired = now > datetime.strptime(expire_text, '%Y-%m-%d %H:%M:%S')
                except (ValueError, TypeError):
                    expired = True
            if not expired:
                continue
            bookfirstArr.pop(bkey, None)
            print('账户过期' + bkey)
            owner = self._owner_from_bookfirst_key(bkey)
            if owner:
                discard_account_environment(owner, "account_expired", config=config, cooldown=False)
            purged += 1
        return purged

    def getTokenC(self, countPs, country, value, recored, strCenter, urn, dictVisaTypeKey, pox=None):
        for i in range(2):
            current_time = datetime.now()
            proxies = None
            deguo_flag = False
            deguo_flag1 = False
            if country == '德国':
                deguo_flag = True
                country = '德国加急'
            if country == '奥地利':
                deguo_flag1 = True
                country = '奥地利加急'
            resp = _allocate_account(country)
            if deguo_flag:
                country = '德国'
            if deguo_flag1:
                country = '奥地利'

            # 代理由账户独占的 Mihomo 环境提供，不再全局切换共享 Clash 节点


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

                earthDayStr = failDictAccount.get(dictkey)
                if earthDayStr is not None:
                    datetime_obj = datetime.strptime(earthDayStr, '%Y-%m-%d %H:%M:%S')
                    if current_time > datetime_obj:
                        failDictAccount.pop(dictkey, None)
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
                str_remark = iCode+countryCode+vacCode+categoryCode
                emailFlag = False
                for i in range(3):
                    try:

                        if i == 1:
                            if acc is not None:
                                if acc == 'Invalid Sender User':
                                    continue
                                if acc == 'success':
                                    emailFlag = True
                            if emailFlag and opt is None:
                                if dictCount[country] in ['deu']:
                                    opt = getOpt.getPhoneOpt(mobilePhone, isYeke)
                                    print('opt', opt)
                                if dictCount[country] in ['ita', 'bra']:
                                    # 【修复】将这里的变量改为 j，防止覆盖外层的循环变量
                                    for j in range(3):
                                        if opt is None:
                                            time.sleep(15)
                                            if dictCount[country] in ['ita']:
                                                opt = getOpt.get_italy(logUser, password, 'cf')
                                            else:
                                                opt = dealApi.getEmailOpt(logUser, password)
                                        print('opt', opt)

                                # '曼彻斯特匈牙利旅游''伦敦匈牙利旅游 爱丁堡奥地利探亲  尼科西亚匈牙利旅游'
                                if str_remark in ['cyphunNICOTA', 'gbrautACEFNF', 'gbrhunNCMTA', 'gbrhunHUN-LONTA']:
                                    opt = dealApi.getEmailOpt(logUser, password)
                                    print('opt', opt)

                        if opt is None:
                            if not emailFlag:
                                acc, cok, hd, proxies, clientsource = getTokenClass.getToken(dictCount[country], None,
                                                                                             logUser, password,
                                                                                             mobilePhone, iCode,
                                                                                             accountId, proxies)
                                print('acc', acc)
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

                                    for j in range(3):  # 【修复】改为 j
                                        if opt is None:
                                            time.sleep(15)
                                            if dictCount[country] in ['ita']:
                                                opt = getOpt.get_italy(logUser, password, 'cf')
                                            else:
                                                opt = dealApi.getEmailOpt(logUser, password)
                                            print('opt', opt)
                                    if opt is not None:
                                        acc, cok, hd, proxies, clientsource = getTokenClass.getToken(dictCount[country],
                                                                                                     opt, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId, proxies)
                                        print('acc', acc)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)

                                if str_remark in ['cyphunNICOTA', 'gbrautACEFNF', 'gbrhunNCMTA', 'gbrhunHUN-LONTA']:

                                    for i in range(3):
                                        if opt is None:
                                            time.sleep(15)
                                            opt = dealApi.getEmailOpt(logUser, password)
                                    if opt is not None:
                                        acc, cok, hd, proxies, clientsource = getTokenClass.getToken(dictCount[country],
                                                                                                     opt, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId, proxies)
                                        print('acc', acc)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)


                                if dictCount[country] in ['deu']:
                                    if acc is not None:
                                        if acc == 'Invalid Sender User':
                                            continue

                                    opt = getOpt.getPhoneOpt(mobilePhone, isYeke)
                                    if opt is not None:
                                        print('opt', opt)

                                        acc, cok, hd, proxies, clientsource = getTokenClass.getToken(dictCount[country],
                                                                                                     opt, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId, proxies)
                                        print('acc', acc)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)


                        else:

                            if acc is not None:
                                if acc == 'Invalid Sender User':
                                    continue
                                if acc == 'success':
                                    emailFlag = True
                            if emailFlag:
                                if str_remark in ['cyphunNICOTA', 'gbrautACEFNF', 'gbrhunNCMTA', 'gbrhunHUN-LONTA']:
                                    for i in range(3):
                                        if opt is None:
                                            time.sleep(15)
                                            opt = dealApi.getEmailOpt(logUser, password)
                                    if opt is not None:
                                        acc, cok, hd, proxies, clientsource = getTokenClass.getToken(dictCount[country],
                                                                                                     opt, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId, proxies)
                                        print('acc', acc)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)

                                elif dictCount[country] in ['deu']:
                                    if opt is None:
                                        opt = getOpt.getPhoneOpt(mobilePhone, isYeke)
                                        print('opt', opt)

                                    if opt is not None:
                                        acc, cok, hd, proxies, clientsource = getTokenClass.getToken(dictCount[country],
                                                                                                     opt, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId, proxies)
                                        print('acc', acc)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)

                                elif dictCount[country] in ['ita', 'bra']:
                                    for j in range(3):  # 【修复】改为 j
                                        if opt is None:
                                            time.sleep(15)
                                            if dictCount[country] in ['ita']:
                                                opt = getOpt.get_italy(logUser, password, 'cf')
                                            else:
                                                opt = dealApi.getEmailOpt(logUser, password)
                                            print('opt', opt)
                                    if opt is not None:
                                        acc, cok, hd, proxies, clientsource = getTokenClass.getToken(dictCount[country],
                                                                                                     opt, logUser,
                                                                                                     password,
                                                                                                     mobilePhone,
                                                                                                     iCode, accountId, proxies)
                                        print('acc', acc)
                                        if clientsource is not None:
                                            clientsourceList.clear()
                                            clientsourceList.append(clientsource)



                                else:
                                    if acc is not None:
                                        if acc == 'Invalid Sender User':
                                            continue
                                    acc, cok, hd, proxies, clientsource = getTokenClass.getToken(dictCount[country],
                                                                                                 None, logUser,
                                                                                                 password, mobilePhone,
                                                                                                 iCode, accountId, proxies)
                                    print('acc', acc)
                                    if clientsource is not None:
                                        clientsourceList.clear()
                                        clientsourceList.append(clientsource)
                            else:
                                opt = None


                    except Exception:
                        traceback.print_exc()

                        time.sleep(10)
                        print('第二次尝试token')
                        continue
                    if acc is not None and acc != 'Invalid Sender User' and acc != 'success':
                        break




                if acc == 'Invalid Sender User':
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=300)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    time.sleep(200)
                    return

                if acc == 'success':
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=300)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    time.sleep(200)
                    return
                if acc is None:
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=300)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    time.sleep(200)
                    return
                if cok is None:
                    current_time = datetime.now()

                    after_time = current_time + timedelta(minutes=300)
                    formatted_time = after_time.strftime("%Y-%m-%d %H:%M:%S")

                    failDictAccount[dictkey] = formatted_time
                    print('登录失败')
                    time.sleep(200)

                    return

                listV = []

                after_time = current_time + timedelta(minutes=8)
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
                    after_time = current_time + timedelta(minutes=8)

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

    def _run_existing_account_slot(self, bkey, bValue, items, country, global_sem):
        """一个已登录账户的独立槽：持有全局并发槽，处理分配给它的查询项。"""
        if not global_sem.acquire(timeout=600):
            print(f"[{country}] 全局并发槽等待超时，跳过 {bkey}", flush=True)
            return
        try:
            for key, value, recored, c, center, strCenter in items:
                try:
                    SlogUser = str(bkey).split(country)[0]
                    resp = thirdParty.getOneTokenRecord(country, SlogUser)
                    token = resp['rows'][0]
                    logUser = token['account']
                    acc = token['token']
                    cok = token['cockies']
                    mobilePhone = token['center']
                    password = token['password']
                    listV = bookfirstArr.get(bkey) or bValue
                    # 账户环境 TTL 到期会重建 Mihomo（端口变化），同步刷新在线账户代理
                    env = acquire_account_environment(logUser)
                    pox = env.proxies
                    listV[3] = pox
                    bookfirstArr[bkey] = listV
                    self.dealMainPress(logUser, acc, cok, mobilePhone, password, value, key, pox)
                except Exception:
                    traceback.print_exc()
        finally:
            global_sem.release()

    def _run_new_account_slot(self, value, recored, strCenter, key, country, center, global_sem):
        """一个新登录账户的独立槽：持有全局并发槽完成登录并进入账户池。"""
        if not global_sem.acquire(timeout=600):
            print(f"[{country}] 全局并发槽等待超时，跳过新登录", flush=True)
            return
        try:
            self.getTokenC(1, country, value, recored, strCenter, None, key, None)
        except Exception:
            traceback.print_exc()
        finally:
            global_sem.release()

    def _country_cycle(self, country, get_items):
        """单个国家的独立调度循环：按 该国周期 / 该国同时账户数 错峰轮流执行。"""
        while True:
            try:
                if not ct.checkTime():
                    time.sleep(30)
                    continue
                config = reload_config()
                enabled = config.enabled_countries() or (LEGACY_SINGLE_COUNTRY,)
                if country not in enabled:
                    print(f"[{country}] 已从国家调度配置移除，退出调度线程", flush=True)
                    return
                if not config.country_active_for(country, ""):
                    time.sleep(10)
                    continue

                items = get_items()
                if not items:
                    time.sleep(config.poll_interval_seconds)
                    continue

                limit = config.online_limit_for_country(country)
                cycle = config.poll_cycle_for_country(country)
                if cycle <= 0:
                    base_wait = random.gauss(110 if country == '意大利' else 60, 10)
                    cycle = base_wait + config.poll_interval_seconds + 10

                global_sem = self._global_sem
                # 每个账户槽只处理分给自己的一条记录，按轮转指针逐轮互换，避免同一账户全量重复扫
                cursors = getattr(self, '_country_cursors', None)
                if cursors is None:
                    cursors = {}
                    self._country_cursors = cursors
                cursor = cursors.get(country, 0)
                # 账号槽数只由 online_account_limit 决定，与拉取到的任务条数解耦；
                # 任务记录不足时循环复用，保证每个账号槽都能登录并查询位置。
                slot_count = limit
                slot_items = [items[(cursor + i) % len(items)] for i in range(slot_count)]
                cursors[country] = (cursor + slot_count) % len(items)

                valid_items = self._active_account_items(country)[:slot_count]
                needed = max(0, slot_count - len(valid_items))
                tasks = []
                for index, (bkey, bValue) in enumerate(valid_items):
                    key, value, recored, c, center, strCenter = slot_items[index]
                    tasks.append((
                        self._run_existing_account_slot,
                        (bkey, bValue, [(key, value, recored, c, center, strCenter)], country, global_sem),
                        f"已登录账户 {str(bkey)[:28]} → {strCenter}",
                    ))
                for index in range(needed):
                    key, value, recored, c, center, strCenter = slot_items[len(valid_items) + index]
                    tasks.append((
                        self._run_new_account_slot,
                        (value, recored, strCenter, key, country, center, global_sem),
                        f"新登录 {country} #{index + 1} → {strCenter}",
                    ))

                schedule = config.country_schedule(country)
                configured_stagger = schedule.start_stagger_seconds if schedule else -1.0
                stagger = configured_stagger if configured_stagger >= 0 else cycle / max(1, len(tasks))
                print(
                    f"[{country}] 独立调度：账户上限={limit}，有效={len(valid_items)}，"
                    f"新登录={needed}，周期={cycle:.1f}秒，账户间隔={stagger:.1f}秒，"
                    f"本轮记录={[item[5] for item in slot_items]}",
                    flush=True,
                )
                round_start = time.time()
                with ThreadPoolExecutor(max_workers=max(1, len(tasks))) as executor:
                    futures = []
                    for index, (fn, args, label) in enumerate(tasks):
                        due = round_start + index * stagger
                        remaining = due - time.time()
                        if remaining > 0:
                            time.sleep(remaining)
                        print(
                            f"▶️ [{country}] 启动 {index + 1}/{len(tasks)} {label} "
                            f"(偏移={index * stagger:.1f}秒)",
                            flush=True,
                        )
                        futures.append(executor.submit(fn, *args))
                    for future in as_completed(futures):
                        try:
                            future.result()
                        except Exception:
                            traceback.print_exc()
                cycle_left = cycle - (time.time() - round_start)
                print(
                    f"[{country}] 本轮结束，有效登录账户数={self._active_account_count(country)}，"
                    f"周期剩余等待={max(0, cycle_left):.1f}秒",
                    flush=True,
                )
                deadline = time.time() + max(0.0, cycle_left)
                while time.time() < deadline:
                    time.sleep(min(1.0, deadline - time.time()))
            except Exception:
                traceback.print_exc()
                time.sleep(10)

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
                        if str(center).split('_')[0] not in ['上海', '杭州', '南京', '深圳', '广州', '福州', '长沙']:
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
                            if str(center).split('_')[0] not in ['上海', '杭州', '南京', '深圳', '广州', '福州', '长沙']:
                                dictVisaTypeKey = 'VIP' +  str(center).split('_')[0] + country
                            else:
                                dictVisaTypeKey = 'VIP' +  str(center).split('_')[0] + country + type
                        if country not in ['德国', '意大利']:
                            dictVisaTypeKey = 'VIP' + str(center).split('_')[0] + country + type


                # 将记录添加到对应键的列表中
                grouped_records[dictVisaTypeKey].append(record)

            # 如果你想要一个普通的字典而不是 defaultdict

            result_dict = dict(grouped_records)

            result_dict = dict(grouped_records)
            self._latest_result_dict = result_dict
            self.noFastCount = self.noFastCount + 1

            config = reload_config()
            enabled_countries = config.enabled_countries() or (LEGACY_SINGLE_COUNTRY,)

            now_ts = time.time()
            if now_ts - getattr(self, '_last_cleanup_ts', 0) >= 60:
                cleaned = cleanup_expired_environments(config)
                purged = self.purge_expired_accounts(config)
                self._last_cleanup_ts = now_ts
                if any(cleaned.values()) or purged:
                    print(f"环境清理：{cleaned}，过期账户={purged}", flush=True)

            global_limit = config.effective_global_online_limit()
            if getattr(self, '_global_limit', 0) != global_limit or getattr(self, '_global_sem', None) is None:
                self._global_limit = global_limit
                self._global_sem = threading.BoundedSemaphore(global_limit)
                print(f"全局并发兜底上限={global_limit}", flush=True)

            def items_for(country):
                result = []
                for key, value in (self._latest_result_dict or {}).items():
                    recored = value[0]
                    c = recored['country']
                    if c != country:
                        continue
                    center = recored['center']
                    strCenter = str(center).split('_')[0]
                    if strCenter not in config.cities_for_country(country):
                        continue
                    result.append((key, value, recored, c, center, strCenter))
                return result

            workers = getattr(self, '_country_workers', None)
            if workers is None:
                workers = {}
                self._country_workers = workers
            for country, thread in list(workers.items()):
                if not thread.is_alive():
                    workers.pop(country, None)

            all_rows = [recored for value in (self._latest_result_dict or {}).values() for recored in value]
            hit_countries = {row['country'] for row in all_rows}
            items_by_country = {country: items_for(country) for country in enabled_countries}
            actionable = [country for country in enabled_countries if items_by_country[country]]
            state = (tuple(enabled_countries), tuple(sorted(hit_countries)), tuple(actionable))
            if state != getattr(self, '_last_country_state', None):
                self._last_country_state = state
                print(
                    f"记录拉取：原始={len(resp.get('rows', []))}，分组={len(self._latest_result_dict or {})}，"
                    f"启用国家={list(enabled_countries)}，命中国家={sorted(hit_countries)}，"
                    f"待调度国家={actionable}",
                    flush=True,
                )
            for country in enabled_countries:
                if country in workers or not items_by_country[country]:
                    continue
                worker = threading.Thread(
                    target=self._country_cycle,
                    args=(country, lambda c=country: items_for(c)),
                    name=f"country-scheduler-{country}",
                    daemon=True,
                )
                workers[country] = worker
                worker.start()
                print(f"启动国家独立调度线程：{country}", flush=True)

            time.sleep(config.poll_interval_seconds)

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
                                                                                                  cok, keyBF, pox, logUser)

        if hd is None:
            return

        if urn is None:
            resp = None
            success = False
            max_attempts = 3
            for i in range(max_attempts):

                try:
                    resp = dealApi.getFirstBook(logUser, acc, vacCode, countryCode, categoryCode,
                                                pox, impersonateStr, cok, clientsource, language, hd, iCode)

                    if "You are being rate limited" in resp.text:
                        print('You are being rate limited')
                        time.sleep(errSleeptimeNum)
                        if i == max_attempts - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(
                            pox)
                        continue

                    if "Sorry, you have been blocked" in resp.text:
                        print('Sorry, you have been blocked')
                        time.sleep(errSleeptimeNum)
                        if i == max_attempts - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(
                            pox)
                        continue
                    if "Just a moment" in resp.text:
                        print('Just a moment')
                        time.sleep(errSleeptimeNum)
                        if i == max_attempts - 1:
                            continue
                        pox, clientsource, impersonateStr, language, cok, hd = self.update_request_params_new(
                            countryCode, 'application-detail', cok, keyBF, pox, logUser)
                        continue

                    try:
                        parsed_data = json.loads(resp.text)
                    except ValueError:
                        print('CheckIsSlotAvailable 响应不是 JSON：' + str(resp.text)[:300])
                        time.sleep(errSleeptimeNum)
                        if i == max_attempts - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                        continue
                    error = parsed_data.get('error')

                    if error is not None:
                        print('error', error)
                        if '4001' in resp.text:
                            return
                        if 'No slots available' in resp.text:
                            return
                        time.sleep(errSleeptimeNum)
                        if i == max_attempts - 1:
                            continue
                        pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                        continue
                except BaseException as e:
                    traceback.print_exc()
                    time.sleep(errSleeptimeNum)
                    if i == max_attempts - 1:
                        continue
                    pox, clientsource, impersonateStr, language = self.update_request_params(pox)
                    continue

                success = True
                break

            if not success or resp is None:
                print('CheckIsSlotAvailable 连续重试失败，跳过本轮')
                return

            current_time = datetime.now()
            formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")
            print('time:' + formatted_time)
            print(resp.text)

            try:
                parsed_data = json.loads(resp.text)
            except ValueError:
                print('CheckIsSlotAvailable 响应不是 JSON，跳过本轮')
                return
            earliestDate = parsed_data.get('earliestDate')

            try:
                notify_earliest_date_change(
                    dictVisaTypeKey,
                    earliestDate,
                    country=country,
                    center=center,
                    visa_type=recored.get('type') or '',
                    vac_code=vacCode,
                    category_code=categoryCode,
                    group_key=dictVisaTypeKey,
                )
            except BaseException:
                traceback.print_exc()

            if not earliestDate:

                print('目前没有位置或响应缺少 earliestDate')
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
                                    thirdParty.sendNotice(None, sendEmail,
                                                          str(center).split('_')[0] + country + hostname + '该申请人已经有申请')
                                    continue
                            except BaseException as e:
                                print(e)


                    if remarkTicket:
                        if iCode == 'chn':
                            try:
                                thirdParty.sendNotice(None, sendEmail, str(center).split('_')[0] + country + hostname + earliestDate)
                            except BaseException as e:
                                traceback.print_exc()
                        else:
                            if iCode in ['are', 'phl', 'usa']:
                                try:
                                    thirdParty.sendNotice(None, sendEmail, str(center).split('_')[0] + country + hostname + earliestDate)
                                except BaseException as e:
                                    traceback.print_exc()
                            else:
                                self.executor.submit(thirdParty.sendNoticeMul, sendEmail,
                                                     str(center).split('_')[0] + country)

                        if 'fraFRSNSix' ==  countryCode + vacCode + categoryCode:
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
                                if vacCode in ['PONY', 'ATUSNY'] :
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
                                if iCode == 'hkg':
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
                                                                    None, None, None, None, None, 1)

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
                                                            opt = getOpt.get_italy(logUser, password, 'cf')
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
                                                                opt = getOpt.get_italy(logUser, password, 'cf')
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
                                                                forNum, impersonateStr, language, logUser, pox, resp, urn, vacCode, workTime,
                                                                recored, valueList, countPs, mobilePhone, password,
                                                                haveMonthArr, dictVisaTypeKey, hd, keyBF, iCode)
                                    else:
                                        self.secondDeal(acc, categoryCode, center,
                                                        clientsource, cok, country, countryCode, earliestDate,
                                                        errSleeptimeNum,
                                                        forNum, impersonateStr, language, logUser, pox, resp, urn, vacCode, workTime,
                                                        recored, valueList, countPs, mobilePhone, password,
                                                        haveMonthArr,
                                                        dictVisaTypeKey, hd, keyBF, iCode)
                                else:

                                    self.secondDeal(acc, categoryCode, center,
                                                    clientsource, cok, country, countryCode, earliestDate,
                                                    errSleeptimeNum,
                                                    forNum, impersonateStr, language, logUser, pox, resp, urn, vacCode, workTime,
                                                    recored, valueList, countPs, mobilePhone, password, haveMonthArr,
                                                    dictVisaTypeKey, hd, keyBF, iCode)
                            else:

                                thirdParty.saveRecoredByVfs(recored['id'], '生成的表格人数匹配不上', 5, None, None,
                                                            None)

                        else:
                            self.secondDeal(acc, categoryCode, center,
                                            clientsource, cok, country, countryCode, earliestDate, errSleeptimeNum,
                                            forNum, impersonateStr, language, logUser, pox, resp, urn, vacCode, workTime,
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
        notPaysuccessFlag =  False
        payFullUrl = None
        paysuccessFlag =  False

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
                                                          str(center).split('_')[0] + '具体日期：'+ country + hostname + earliestDate)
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
                                        time.sleep(workTime)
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

                                time.sleep(workTime)
                                random.shuffle(dateListSlots)
                                length = len(dateListSlots) if len(dateListSlots) > forNum else forNum
                                for i in range(length):
                                    timeslot = dateListSlots[i % len(dateListSlots)]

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
                                            time.sleep(workTime)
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
