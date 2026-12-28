from porxClass import porxClass
auto = porxClass()
from curl_cffi import requests
from datetime import datetime
import random
import json
import urllib.parse
import time
from pynocaptcha import ReCaptchaUniversalCracker, ReCaptchaEnterpriseCracker, ReCaptchaSteamCracker
arrimpersonate = [
            "chrome",
            "edge",
            "safari",
            "safari_ios",
            "chrome_android",
            "firefox",
            # "tor"
]

nextIdDict = {
    'cnSZX2fr': '60d0616946df1fc4e7c094ca6a7a04f134d0be3d53',
}
class dealFrApi:
    def __init__(self):
        # 存储结构：{ "logUser": {"session": obj, "created_at": timestamp} }
        self.sessions = {}
        # 定义过期时间（单位：秒），1小时 = 3600秒
        self.session_timeout = 3600

    def get_user_session(self, logUser):
        current_time = time.time()

        # 检查是否存在且是否过期
        if logUser in self.sessions:
            created_at = self.sessions[logUser]['created_at']
            if current_time - created_at > self.session_timeout:
                # logger.info(f"用户 {logUser} 的 Session 已超过1小时，正在执行过期清理...")
                self.sessions[logUser]['session'].close()  # 关闭旧连接
                del self.sessions[logUser]  # 删除旧记录

        # 如果不存在（或刚被删除了），则新建
        if logUser not in self.sessions:
            print(f"正在为用户 {logUser} 创建新 Session (Chrome 124)")
            self.sessions[logUser] = {
                'session': requests.Session(impersonate="chrome124"),
                'created_at': current_time
            }

        return self.sessions[logUser]['session']

    def getToken(self, proxy):

        USER_TOKEN = "d87b179b-6477-4b2a-a1f6-aeddc7cbf7ad"
        cracker = ReCaptchaUniversalCracker(
            user_token=USER_TOKEN,
            sitekey="6LcDpXcfAAAAAM7wOEsF_38DNsL20tTvPTKxpyn0",
            referer="https://i2-auth.visas-fr.tlscontact.com/auth/realms/atlas/protocol/openid-connect/auth",
            size="invisible",
            action="book",
            proxy=proxy,
            title="Customer Gateway",
            debug=True,
        )
        ret = cracker.crack()
        return ret["token"]





    def configOrder(self, browser_cookies, centerCode, centerId, reToken, pox, date, timeStr, userAgent, sec, labels):


        session = self.get_user_session(centerId)


        # 拼接时在 cneter 前后添加双引号
        data1 = '["",{"children":[["lang","en-us","d"],{"children":[["groupId","'  # 注意末尾多了一个双引号
        data2 = '","d"],{"children":["workflow",{"children":["appointment-booking",{"children":["__PAGE__",{},null,null]},null,null,true]},null,null]},null,null]},null,null,true]},null,null]'  # 注意开头多了一个双引号

        data = data1 + str(centerId) + data2  # 拼接后，cneter 会被双引号包裹

        url_encoded = urllib.parse.quote(data.encode('utf-8'))
        # labels  '' 空字符为普通， 其他为vip
        date_obj = datetime.strptime(date, "%Y-%m-%d")

        # 转换为目标格式
        target_date_str = date_obj.strftime("%m-%Y")
        url = f"https://visas-fr.tlscontact.com/en-us/{centerId}/workflow/appointment-booking?location={centerCode}&month={target_date_str}"

        payload = {
            '1_formGroupId': centerId,
            '1_lang': 'en-us',
            '1_process': 'APPOINTMENT',
            '1_location': centerCode,
            '1_date': date,
            '1_time': timeStr,
            '1_appointmentLabel': labels,
            '1_captcha_token': reToken,
            '0': '[{"status":"IDLE"},"$K1"]'
        }

        headers = {
            'User-Agent': userAgent,
            'Accept': "text/x-component",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/multipart-formdata",
            'sec-ch-ua-full-version-list': "\"Microsoft Edge\";v=\"143.0.3650.80\", \"Chromium\";v=\"143.0.7499.110\", \"Not A(Brand\";v=\"24.0.0.0\"",
            'sec-ch-ua-platform': "\"Windows\"",
            'next-action': "60d0616946df1fc4e7c094ca6a7a04f134d0be3d53",
            'sec-ch-ua': sec,
            'sec-ch-ua-bitness': "\"64\"",
            'sec-ch-ua-model': "\"\"",
            'sec-ch-ua-mobile': "?0",
            'next-router-state-tree': url_encoded,
            'sec-ch-ua-arch': "\"x86\"",
            'sec-ch-ua-full-version': "\"141.0.7390.66\"",
            'sec-ch-ua-platform-version': "\"10.0.0\"",
            'origin': "https://visas-fr.tlscontact.com",
            'sec-fetch-site': "same-origin",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': f"https://visas-fr.tlscontact.com/en-us/{centerId}/workflow/appointment-booking?location={centerCode}&month={target_date_str}",
            'accept-language': "zh-CN,zh;q=0.9",
            'priority': "u=1, i",
        }
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number_im]
        print(impersonateStr)

        if pox is not None:
            response = session.get(url, headers=headers, impersonate=impersonateStr, cookies=browser_cookies, proxies=pox, data=payload)

        else:
            response = session.get(url, headers=headers, impersonate=impersonateStr, cookies=browser_cookies, data=payload)
        print(response.text)
        return response.text





    def getVip(self, userAgent, sec, centerId, pox, startTime, browser_cookies, centerCode):
        session = self.get_user_session(centerId)
        # 拼接时在 cneter 前后添加双引号
        data1 = '["",{"children":[["lang","en-us","d"],{"children":[["groupId","'  # 注意末尾多了一个双引号
        data2 = '","d"],{"children":["workflow",{"children":["appointment-booking",{"children":["__PAGE__",{},null,null]},null,null,true]},null,null]},null,null]},null,null,true]},null,null]'  # 注意开头多了一个双引号

        data = data1 + str(centerId) + data2  # 拼接后，cneter 会被双引号包裹

        url_encoded = urllib.parse.quote(data.encode('utf-8'))
        url = f"https://visas-fr.tlscontact.com/en-us/{centerId}/workflow/appointment-booking?location={centerCode}&month={startTime}"

        headers = {
            # 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 Edg/140.0.0.0',
            'User-Agent': userAgent,
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'rsc': "1",
            'sec-ch-ua-full-version-list': "\"Chromium\";v=\"140.0.7339.133\", \"Not=A?Brand\";v=\"24.0.0.0\", \"Microsoft Edge\";v=\"140.0.3485.66\"",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': '"Microsoft Edge";v="140", "Not?A_Brand";v="24", "Chromium";v="140"',
            'sec-ch-ua': sec,
            'sec-ch-ua-bitness': "\"64\"",
            'sec-ch-ua-model': "\"\"",
            'sec-ch-ua-mobile': "?0",
            'next-router-state-tree': url_encoded,
            'sec-ch-ua-arch': "\"x86\"",
            'next-url': f"/en-us/{centerId}/workflow/appointment-booking",
            'sec-ch-ua-full-version': "\"140.0.3485.66\"",
            'sec-ch-ua-platform-version': "\"19.0.0\"",
            'sec-fetch-site': "same-origin",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': f"https://visas-fr.tlscontact.com/en-us/{centerId}/workflow/appointment-booking?location={centerCode}&month={startTime}",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
        }

        if pox is not None:
            response = session.get(url, headers=headers, impersonate='edge', cookies=browser_cookies, proxies=pox)

        else:
            response = session.get(url, headers=headers, impersonate='edge', cookies=browser_cookies)
        if 'Just a moment' in response.text:
            print('Just a moment')
            return 'Just a moment'
        print(response.text)
        # print(response.text)

        # --------------------------
        # 1. 定义关键标记字符串（确保匹配原始文本格式）
        # --------------------------
        start_mark = '"availableAppointments":'  # 起始标记（含键名和冒号）
        end_mark = ',"showFlexiAppointment"'  # 结束标记（showFlexiAppointment前的逗号）

        # --------------------------
        # 2. 定位起始索引和结束索引
        # --------------------------
        # 起始索引：start_mark的起始位置（即"availableAppointments:"的开头）
        start_idx = response.text.find(start_mark)
        if start_idx == -1:
            raise ValueError("未找到起始标记：'availableAppointments:'")

        # 结束索引：end_mark的起始位置（截取到end_mark前，即end_idx本身）
        end_idx = response.text.find(end_mark, start_idx)  # 从start_idx后开始找，避免匹配前面的无关内容
        if end_idx == -1:
            raise ValueError("未找到结束标记：',\"showFlexiAppointment\"'")

        # --------------------------
        # 3. 截取目标片段（包含完整的availableAppointments数组）
        # --------------------------
        # 截取范围：从start_idx（含start_mark）到end_idx（不含end_mark）
        target_segment = response.text[start_idx:end_idx]

        # --------------------------
        # 4. 补全JSON格式（前后加{}）
        # --------------------------
        json_str = "{" + target_segment + "}"

        # --------------------------
        # 5. 验证JSON合法性（可选，确保生成的是标准JSON）
        # --------------------------
        try:
            import json

            jsonObj = json.loads(json_str)  # 尝试解析，若报错则说明格式有问题
        except BaseException as e:
            raise ValueError(f"生成的JSON格式非法：{e}，生成的字符串：{json_str}")
        # print(jsonObj)
        availableAppointments = jsonObj['availableAppointments']
        # print('availableAppointments', availableAppointments)
        return availableAppointments









if __name__ == '__main__':
    from porxClass import porxClass

    porxClass = porxClass()
    dealFrApi = dealFrApi()
    # token = '90c3632afc65e4ca63c04c6ec77f89dd'
    # jsId = 'l7QSPVRhr9UfD73Wi9nKJqOWGCk4nDBo1MRC9x1W'
    # centerCode = 'cnKMG2fr'
    # centerId = '19874368'
    # xsToken = '7909d919-7483-49de-a35c-4de14cc22ae1'
    # configTime = '2025-08-01 10:00'
    # # type = 'normal'
    # type ='prime time'
    listIp, pox = porxClass.getProxRequest(None)
    proxy = f"{listIp[1]}:{listIp[2]}@{listIp[0]}"
    reToken = dealFrApi.getToken(proxy)
    # resp = dealFrApi.configOrderChange(token, jsId, centerCode, centerId, xsToken, configTime, reToken,  None, type)
    # resp = dealFrApi.configOrder(token, jsId, centerCode, centerId, xsToken, configTime, reToken,  None, type)
    print(reToken)
