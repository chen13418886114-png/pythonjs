from curl_cffi import requests
import json

import zmail

import re


from loguru import logger
import os
import base64
# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)
from dateutil.relativedelta import relativedelta
from datetime import datetime
import time
payDict = {

    'PONY': 42.72,
    'NCM': 25,
    'HUN-LON': 25,
    'PHP': 520,
    'AED': 570,
    'ACE': 28.80,
    'DXB': 185,
    'ATUSNY': 53,
    'HKG': 0,

}
countryPay = {
    'chn': 'CNY',
    'usa': 'USD',
    'gbr': 'GBP',
    'are': 'AED',
    'phl': 'PHP',
    'hkg': 'Vac',

}
class dealApi:
    def __init__(self):
        # 存储结构：{ "logUser": {"session": obj, "created_at": timestamp} }
        self.sessions = {}
        # 定义过期时间（单位：秒），1小时 = 3600秒
        self.session_timeout = 3600

    def get_user_session(self, logUser, creat_f=None):
        if creat_f is None:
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
                logger.info(f"正在为用户 {logUser} 创建新 Session (Chrome 124)")
                self.sessions[logUser] = {
                    'session': requests.Session(impersonate="chrome151"),
                    'created_at': current_time
                }

            return self.sessions[logUser]['session']
        else:
            current_time = time.time()

            logger.info(f"正在为用户 {logUser} 创建新 Session (Chrome 124)")
            self.sessions[logUser] = {
                'session': requests.Session(impersonate="chrome124"),
                'created_at': current_time
            }

            return self.sessions[logUser]['session']



    def method_login(self, cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt, proxies,
                    token, userName, chromHeader, password_str):
        session = self.get_user_session(userName)
        headers = {

            "accept": "application/json, text/plain, */*",
            'accept-Encoding': "gzip, deflate, br, zstd",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            "clientsource": clientsource,
            "origin": "https://visa.vfsglobal.com",
            "priority": "u=1, i",
            "referer": "https://visa.vfsglobal.com/",
            "route": f"{iCode}/{language}/{countyCode}",
            'cookie': cf,
        }
        headers.update(chromHeader)
        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/user/login"

        else:
            url = "https://lift-api.vfsglobal.com/user/login"
        if opt is not None:

            data = {
                "username": userName,
                "password": password_str,
                "missioncode": countyCode,
                "countrycode": iCode,
                "languageCode": lanDel,
                "captcha_version": "cloudflare-v1",
                "otp": opt,
                "captcha_api_key": token
            }



        else:

            data = {
                "username": userName,
                "password": password_str,
                "missioncode": countyCode,
                "countrycode": iCode,
                "languageCode": lanDel,
                "captcha_version": "cloudflare-v1",
                "captcha_api_key": token
            }
        r = session.post(url, headers=headers, data=data, impersonate=impersonateStr, proxies=proxies)
        return r
    def image_to_base64(self, image_path, add_mime_prefix=True):
        """
      将图片文件转换为Base64字符串

      参数:
          image_path (str): 图片文件路径
          add_mime_prefix (bool): 是否添加MIME类型前缀（如 data:image/png;base64,）

      返回:
          str: Base64编码字符串
      """
        # 读取图片二进制数据
        with open(image_path, "rb") as image_file:
            encoded_string = base64.b64encode(image_file.read()).decode('utf-8')

        # 添加MIME类型前缀（可选）
        if add_mime_prefix:
            # 根据文件扩展名推断MIME类型（简化版，实际需更严谨）
            mime_types = {
                '.png': 'image/png',
                '.jpg': 'image/jpeg',
                '.jpeg': 'image/jpeg',
                '.gif': 'image/gif',
                '.bmp': 'image/bmp',
                '.webp': 'image/webp'
            }
            file_ext = '.' + image_path.split('.')[-1].lower()
            mime_type = mime_types.get(file_ext, 'application/octet-stream')


        return encoded_string


    def creatAccountOpt(self, logUser, token, phone, countryCode, pox, impersonateStr, hd, clientsource, language, languageDetail, cok, iCode):
        session = self.get_user_session(logUser)

        import base64
        import json
        import os
        import hmac
        import hashlib
        import uuid
        import time
        from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
        from cryptography.hazmat.primitives import padding
        from cryptography.hazmat.backends import default_backend

        # 之前从前端环境变量中提取出的固定密钥 (Base64格式)
        AES_KEY_B64 = "HO805ijXO5F/tFW6Kvc1b9GZv42pJtUnv+0pxkFX0gk="
        HMAC_SECRET_B64 = "SIlnS2f3jyMhTl1x4qhts8P9UbHsFfxh90NxnbmBXZg="

        # 预处理：将 Base64 格式的密钥转化为 bytes
        AES_KEY = base64.b64decode(AES_KEY_B64)
        HMAC_SECRET = base64.b64decode(HMAC_SECRET_B64)
        from datetime import datetime, timezone
        def get_dynamic_timestamp() -> str:
            """
            生成 C# 体系兼容的 Ticks 时间戳
            621355968000000000 是从公元 1 年 1 月 1 日到 Unix 纪元 (1970年1月1日) 之间的 Ticks 差值。
            """
            # 获取当前时间的时间戳（精确到秒后面的小数），乘以 1千万 转化为 100纳秒 单位，再加上历史偏移量
            ticks = int(time.time() * 10000000) + 621355968000000000
            return str(ticks)

        def get_dynamic_nonce() -> str:
            """
            生成标准的 v4 版本 UUID 作为随机数 (防重放攻击)
            """
            return str(uuid.uuid4())

        def encrypt_payload(payload_dict: dict) -> dict:
            """
            将明文字典加密为符合目标服务器要求的 req 和 hmac 载荷
            """
            # 1. 序列化为 JSON 字符串
            # 【非常关键】：必须使用 separators=(',', ':') 消除空格，
            # 保持与 JavaScript 原生 JSON.stringify() 输出格式完全一致，否则哈希和加密对不上！
            json_str = json.dumps(payload_dict, separators=(',', ':'))

            # 2. 生成 16 字节的强随机 IV (初始化向量)
            iv = os.urandom(16)

            # 3. 对明文进行 PKCS7 填充 (AES 块大小固定为 128 bit / 16 bytes)
            padder = padding.PKCS7(128).padder()
            padded_data = padder.update(json_str.encode('utf-8')) + padder.finalize()

            # 4. 初始化 AES-256-CBC 密码器并加密
            cipher = Cipher(algorithms.AES(AES_KEY), modes.CBC(iv), backend=default_backend())
            encryptor = cipher.encryptor()
            ciphertext = encryptor.update(padded_data) + encryptor.finalize()

            # 5. 【核心逻辑】：将 IV 拼在密文头部，然后统一进行 Base64 编码
            req_b64 = base64.b64encode(iv + ciphertext).decode('utf-8')

            # 6. 生成 HMAC 签名
            # 根据之前的 JS 逆向： HMAC 签名拼接了传入参数的两个字段 + req 密文
            # 对于带有防重放机制的系统，这两个字段几乎 100% 是 timestamp 和 nonce
            timestamp_val = str(payload_dict.get('timestamp', ''))
            nonce_val = str(payload_dict.get('nonce', ''))

            # 按照 JS 代码：'' + field1 + field2 + req
            string_to_sign = timestamp_val + nonce_val + req_b64

            # 7. 计算 HMAC-SHA256
            signature = hmac.new(
                HMAC_SECRET,
                string_to_sign.encode('utf-8'),
                hashlib.sha256
            ).digest()

            hmac_b64 = base64.b64encode(signature).decode('utf-8')

            # 8. 返回最终需要 POST 的数据字典
            return {
                "req": req_b64,
                "hmac": hmac_b64
            }
        url = "https://lift-apicn.vfsglobal.com/user/generateuserotp"
        current_payload = {
            "missionCode": "ita",
            "countryCode": "chn",
            "contactNo": phone,
            "dialCode": "86",
            "action": "Register",
            "loginUser": logUser,
            "timestamp": get_dynamic_timestamp(),  # <--- 动态生成
            "nonce": get_dynamic_nonce(),  # <--- 动态生成
            "clientIp": "188.253.121.175"
        }

        final_post_data = encrypt_payload(current_payload)
        payload = json.dumps({
            "req": final_post_data['req'],
            "hmac": final_post_data['hmac'],
            "captcha_version": "cloudflare-v1",
            "captcha_api_key": token
        })
        print('payload', payload)
        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'authorize': token,
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': cok
        }
        if hd is not None:
            headers.update(hd)

        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def creatAccount(self, logUser, token, phone, countryCode, pox, impersonateStr, hd, clientsource, language, languageDetail, cok, opt, iCode):
        url = None

        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/user/registration"
        else:
            url = "https://lift-api.vfsglobal.com/user/registration"

        payload = json.dumps({
            "emailid": logUser,
            "password": "Wtoufx/1CY9bPViBt1OL2sjIXpXdV2To58Lpecnam+8bZ4BVmZEMLQItgrZ1wDH0712oW4G/XkedsQ5+DGg4d2eZvC/Cvvv/qhlVb1ILrXPJuVR9CSGWx6SjtxgNSOD0Q2W6BW3x/1pElvZ3l5/NnO0wL+1R0wbVWv71dAs11p8EavPK4Dit3+b0WRSYAK/SXCz+RabmzXZGjHKhG7xmjHN3xhx1X3wimwEUk4hKbU51s4jj79l2uDSWYnfjfzii3DAtuABYcVtsDO90DBsv/zh6I6Z8TI1weViSQKtD7ywEGb9qIZ70u0Rt95HitVES5bUd3m5J84h1ZOxgqlrZTg==",
            "confirmPassword": "EySJp4QZnUKRJwBkv4h8k/4HtWOtYP7cFix1uNw5z1D4fSUESo+Zo7Upd687oJe3iCKZVlI98/juj4WMIfV/qx3dRO7SjlIX2LFuki+Y8wma9uEiRXM5/JyVsKF+bfUi0SQ5iQ4fNkgpXsZkDweS6RfXX9Wr8amtToofgfbkqH5BiAfFM5j+tHQ4O5IILUScLNeuHx+oS6vN1+uT4tRioMLSMSxoC51xOnASNt1/RGKuW25pGSrepAnE5feZLjM/A3H4s+djA+1GvEqRAxc8a5QHwyYH9paDKFcxFuFrU/jFk3+ziCqskjeWFoWhwWzas78aRoPmul1NUIG2PW1JrQ==",
            "processPerDataAgreed": True,
            "intTransPerDataAgreed": True,
            "termAndConditionAgreed": True,
            "missioncode": countryCode,
            "countrycode": iCode,
            "languageCode": language,
            "dialcode": "86",
            "contact": phone,
            "captcha_version": "cloudflare-v1",
            "captcha_api_key": token,
            "otp": opt,
            "cultureCode": languageDetail,
            "IsSpecialUser": False,
             "otpChannel": ""
        })


        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': cok
        }
        if hd is not None:
            headers.update(hd)
        if countryCode in ['ita']:
            session = self.get_user_session(logUser)
        else:
            session = self.get_user_session(logUser)



        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)
    def re_creatAccount(self, logUser, token, phone, countryCode, pox, impersonateStr, hd, clientsource, language, languageDetail, cok, opt, iCode):
        url = None

        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/user/resendactivationmail"
        else:
            url = "https://lift-api.vfsglobal.com/user/resendactivationmail"

        payload = json.dumps({
            "emailid": logUser,
            "missioncode": countryCode,
            "countrycode": iCode,
            "languageCode": language,
            "url": f"https://visa.vfsglobal.com/{iCode}/{language}/{countryCode}/activateemail?q=",
            "captcha_version": "cloudflare-v1",
            "captcha_api_key": token,
            "cultureCode": languageDetail
        })


        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': cok
        }
        if hd is not None:
            headers.update(hd)
        if countryCode in ['ita']:
            session = self.get_user_session(logUser)
        else:
            session = self.get_user_session(logUser)



        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)


    def cancleBook(self, logUser, acc, urn, countryCode, pox, impersonateStr, cok, clientsource, language, iCode):
        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/appointment/cancel"
        else:
            url = "https://lift-api.vfsglobal.com/appointment/cancel"


        payload = json.dumps({
            "countryCode": iCode,
            "missionCode": countryCode,
            "cultureCode": "en-US",
            "loginUser": logUser,
            "urn": urn
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'authorize': acc,
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': cok
        }
        session = self.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)
    def sendPick(self, logUser, acc, vacCode, countryCode, catCode, pox, impersonateStr, cok, clientsource, language, strBase64, languageDetail, hd, iCode):


        url = "https://lift-apicn.vfsglobal.com/appointment/UploadApplicantDocument"

        payload = json.dumps({
            "urn": "",
            "missionCode": countryCode,
            "countryCode": iCode,
            "centerCode": vacCode,
            "loginUser": logUser,
            "languageCode": languageDetail,
            "visaCategoryCode": catCode,
            "fileBytes": strBase64,
            "selfiImageFileBytes": ""
        })
        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'authorize': acc,
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': cok
        }
        session = self.get_user_session(logUser)
        if hd is not None:
            headers.update(hd)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def downVisa(self, logUser, acc, urn, countryCode, pox, impersonateStr, cok, clientsource, language, iCode):
        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/appointment/downloadpdf"
        else:
            url = "https://lift-api.vfsglobal.com/appointment/downloadpdf"


        payload = json.dumps({
            "countryCode": iCode,
            "missionCode": countryCode,
            "loginUser": logUser,
            "urn": urn,
            "cultureCode": ""
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36 Edg/135.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'pragma': "no-cache",
            'cache-control': "no-cache",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Microsoft Edge\";v=\"135\", \"Not-A.Brand\";v=\"8\", \"Chromium\";v=\"135\"",
            'sec-ch-ua-mobile': "?0",
            'authorize': f"{acc}",
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': cok
        }
        session = self.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def getFirstVacType(self, acc, countryCode, pox, impersonateStr, cok, clientsource):

        url = f"https://lift-apicn.vfsglobal.com/master/center/{countryCode}/chn/zh-CN"



        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36 Edg/135.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'pragma': "no-cache",
            'cache-control': "no-cache",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Microsoft Edge\";v=\"135\", \"Not-A.Brand\";v=\"8\", \"Chromium\";v=\"135\"",
            'sec-ch-ua-mobile': "?0",
            'authorize': acc,
            'route': f"chn/en/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': cok
        }
        # session = self.get_user_session(logUser)
        if pox is not None:
            return requests.get(url, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return requests.get(url, headers=headers, impersonate=impersonateStr)

    def getsecondVacType(self, acc, countryCode, pox, impersonateStr, cok, clientsource, vacCode):
        url = ''
        if countryCode == 'aut':
            url = f"https://lift-apicn.vfsglobal.com/master/subvisacategory/aut/chn/{vacCode}/VTC/zh-CN"
        if countryCode == 'che':
            url = f"https://lift-apicn.vfsglobal.com/master/subvisacategory/che/chn/{vacCode}/C/zh-CN"
        if countryCode == 'ita':
            # url = f'https://lift-apicn.vfsglobal.com/master/subvisacategory/ita/chn/{vacCode}/Schengen%20Visa/en-US'
            url = 'https://lift-apicn.vfsglobal.com/master/visacategory/ita/chn/BJII/en-US'
        if countryCode == 'cze':
            url = f'https://lift-apicn.vfsglobal.com/master/subvisacategory/cze/chn/{vacCode}/SV/zh-CN'

        if countryCode == 'nor':
            url = f'https://lift-apicn.vfsglobal.com/master/subvisacategory/nor/chn/{vacCode}/V1/zh-CN'
        if countryCode == 'isl':
            url = f'https://lift-apicn.vfsglobal.com/master/subvisacategory/isl/chn/{vacCode}/ICVSS/zh-CN'
        if countryCode == 'prt':
            url = f'https://lift-apicn.vfsglobal.com/master/subvisacategory/prt/chn/{vacCode}/SVTV/zh-CN'
        if countryCode == 'hrv':
            url = f'https://lift-apicn.vfsglobal.com/master/subvisacategory/hrv/chn/{vacCode}/001/zh-CN'
        if countryCode == 'swe':
            url = f'https://lift-apicn.vfsglobal.com/master/subvisacategory/swe/chn/{vacCode}/V1/zh-CN'

        if countryCode == 'hun':
            url = f'https://lift-apicn.vfsglobal.com/master/subvisacategory/hun/chn/{vacCode}/SS/zh-CN'
        if countryCode == 'dnk':
            url =f'https://lift-apicn.vfsglobal.com/master/subvisacategory/dnk/chn/{vacCode}/STRM/zh-CN'
        if countryCode == 'fin':
            url =f'https://lift-apicn.vfsglobal.com/master/subvisacategory/fin/chn/{vacCode}/DBC_15/zh-CN'
            # url =f'https://lift-apicn.vfsglobal.com/master/subvisacategory/fin/chn/FIN%20CGS/DBC_15/zh-CN'



        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/135.0.0.0 Safari/537.36 Edg/135.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'pragma': "no-cache",
            'cache-control': "no-cache",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Microsoft Edge\";v=\"135\", \"Not-A.Brand\";v=\"8\", \"Chromium\";v=\"135\"",
            'sec-ch-ua-mobile': "?0",
            'authorize': acc,
            'route': f"chn/en/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': cok
        }
        if pox is not None:
            return requests.get(url, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return requests.get(url, headers=headers, impersonate=impersonateStr)

    def getUserCount(self, logUser, acc, countryCode, pox, impersonateStr, cok, clientsource, language, languageDetail, hd, iCode):
        languageDe = languageDetail[language]
        url = "https://lift-apicn.vfsglobal.com/appointment/application"

        payload = json.dumps({
            "countryCode": iCode,
            "missionCode": f"{countryCode}",
            "loginUser": f"{logUser}",
            "languageCode": languageDe
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36 Edg/129.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Microsoft Edge\";v=\"129\", \"Not=A?Brand\";v=\"8\", \"Chromium\";v=\"129\"",
            'sec-ch-ua-mobile': "?0",
            'content-type': "application/json;charset=UTF-8",
            'authorize': f"{acc}",
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': f"{clientsource}",
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': f'{cok}'
        }
        if hd is not None:
            headers.update(hd)
        session = self.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def getFirstBook(self, logUser, acc, vacCode, countryCode, category, pox, impersonateStr, cok, clientsource, language, head, iCode):
        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/appointment/CheckIsSlotAvailable"
        else:
            url = "https://lift-api.vfsglobal.com/appointment/CheckIsSlotAvailable"


        payload = json.dumps({
            "countryCode": iCode,
            "missionCode": f"{countryCode}",
            "vacCode": f"{vacCode}",
            "visaCategoryCode": f"{category}",
            "roleName": "Individual",
            "loginUser": f"{logUser}",
            "payCode": ""
        })

        headers = {

            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            'sec-ch-ua-mobile': "?0",
            'content-type': "application/json;charset=UTF-8",
            'authorize': f"{acc}",
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': f'{cok}'
        }
        if head is not None:
            headers.update(head)

        session = self.get_user_session(logUser)
        if pox is not None:
            resp = session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
            return resp
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def creatData(selfs, logUser, acc, vacCode, countryCode, category, firstName, lastName, phoneNum,
                      passportNumber,
                      passportExpirtyDate, dateOfBirth, gender, pox, impersonateStr, cok, clientsource, urn, language, referenceNumber, pickName, strBase64, GUID, hd, iCode, add1, dialCode):

        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/appointment/applicants"
        else:
            url = "https://lift-api.vfsglobal.com/appointment/applicants"




        base = {
            "urn": urn,
            "arn": "",
            "centerClassCode": None,
            "selectedSubvisaCategory": None,
            "Subclasscode": None,
            "dateOfApplication": None,
            "loginUser": f"{logUser}",
            "firstName": f"{lastName}",
            "employerFirstName": "",
            "middleName": "",
            "lastName": f"{firstName}",
            "employerLastName": "",
            "salutation": "",
            "gender": gender,
            "nationalId": None,
            "VisaToken": None,
            "employerContactNumber": "",
            "contactNumber": f"{phoneNum}",
            "dialCode": dialCode,
            "employerDialCode": "",
            "passportNumber": f"{passportNumber}",
            "confirmPassportNumber": "",
            "passportExpirtyDate": f"{passportExpirtyDate}",
            "dateOfBirth": f"{dateOfBirth}",
            "emailId": f"{logUser}",
            "employerEmailId": "",
            "nationalityCode": "CHN",
            "state": None,
            "city": None,
            "isEndorsedChild": False,
            "applicantType": 0,
            "addressline1": add1,
            "addressline2": None,
            "pincode": None,
            "referenceNumber": referenceNumber,
            "vlnNumber": None,
            "applicantGroupId": 0,
            "parentPassportNumber": "",
            "parentPassportExpiry": "",
            "dateOfDeparture": None,
            "gwfNumber": "",
            "entryType": "",
            "eoiVisaType": "",
            "passportType": "",
            "vfsReferenceNumber": "",
            "familyReunificationCerificateNumber": "",
            "PVRequestRefNumber": "",
            "PVStatus": "",
            "PVStatusDescription": "",
            "PVCanAllowRetry": True,
            "PVisVerified": False,
            "eefRegistrationNumber": "",
            "isAutoRefresh": True,
            "helloVerifyNumber": "",
            "OfflineCClink": "",
            "idenfystatuscheck": False,
            "SpecialAssistance": "",
            "AdditionalRefNo": None,
            'vafStatus': None,
            'applicantImage': pickName,
            'applicantImageData': strBase64,
            'GUID': GUID,
            "juridictionCode": "",
            "canInitiateVAF": False,
            "canEditVAF": False,
            "canDeleteVAF": False,
            "canDownloadVAF": False,
            "Retryleft": "",
            "ipAddress": None

        }
        if (countryCode, vacCode) == ("jpn", "HKG"):
            parts = [p.strip() for p in referenceNumber.split("-")]
            if len(parts) >= 4:
                newEmail = parts[0]
                arrTime = parts[1]
                fatherName = parts[2]
                motherName = parts[3]
                extra = {
                    "emailId": newEmail,
                    "fathersName": fatherName,
                    "mothersName": motherName,
                    "dateOfTravel": arrTime,
                    "referenceNumber": None,
                }
                base.update(extra)
        payload = json.dumps({
            "countryCode": iCode,
            "missionCode": countryCode,
            "centerCode": vacCode,
            "loginUser": logUser,
            "visaCategoryCode": category,
            "isEdit": False,
            "feeEntryTypeCode": None,
            "feeExemptionTypeCode": None,
            "feeExemptionDetailsCode": None,
            "applicantList": [
                base

            ],
            "languageCode": "en-US",
            "isWaitlist": False,
            "juridictionCode": None,
            "regionCode": None
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 115Browser/27.0.9.3",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            # 'sec-ch-ua': "\"Chromium\";v=\"125\", \"Not.A/Brand\";v=\"24\"",
            'clientsource': f"{clientsource}",
            'sec-ch-ua-mobile': "?0",
            'authorize': acc,
            'route': f"{iCode}/{language}/{countryCode}",
            'sec-ch-ua-platform': "\"Windows\"",
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9",
            'priority': "u=1, i",
            'cookie': cok,
        }
        if hd is not None:
            headers.update(hd)
        session = selfs.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)



    def getOpt(selfs, logUser, acc, vacCode, urnNum, countryCode, pox, impersonateStr, cok, clientsource, language, hd, iCode):

        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/appointment/applicantotp"
        else:
            url = "https://lift-api.vfsglobal.com/appointment/applicantotp"

        payload = json.dumps({
            "urn": f"{urnNum}",
            "loginUser": f"{logUser}",
            "missionCode": f"{countryCode}",
            "countryCode": iCode,
            "centerCode": f"{vacCode}",
            "captcha_version": "",
            "captcha_api_key": "",
            "OTP": "",
            "otpAction": "GENERATE",
            "languageCode": "zh-CN",
            "userAction": None
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36 Edg/129.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Microsoft Edge\";v=\"129\", \"Not=A?Brand\";v=\"8\", \"Chromium\";v=\"129\"",
            'sec-ch-ua-mobile': "?0",
            'content-type': "application/json;charset=UTF-8",
            'authorize': f"{acc}",
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': f"{clientsource}",
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': f'{cok}'
        }
        if hd is not None:
            headers.update(hd)
        session = selfs.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def configOpt(selfs, logUser, acc, vacCode, urnNum, emailOpt, countryCode, pox, impersonateStr, cok, clientsource, language, hd, iCode):

        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/appointment/applicantotp"
        else:
            url = "https://lift-api.vfsglobal.com/appointment/applicantotp"

        payload = json.dumps({
            "urn": f"{urnNum}",
            "loginUser": f"{logUser}",
            "missionCode": f"{countryCode}",
            "countryCode": iCode,
            "centerCode": f"{vacCode}",
            "captcha_version": "",
            "captcha_api_key": "",
            "OTP": f"{emailOpt}",
            "otpAction": "VALIDATE",
            "languageCode": "zh-CN",
            "userAction": None
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36 Edg/129.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Microsoft Edge\";v=\"129\", \"Not=A?Brand\";v=\"8\", \"Chromium\";v=\"129\"",
            'sec-ch-ua-mobile': "?0",
            'content-type': "application/json;charset=UTF-8",
            'authorize': f"{acc}",
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': f"{clientsource}",
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': f'{cok}'
        }
        if hd is not None:
            headers.update(hd)
        session = selfs.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def getDetail(selfs, logUser, acc, vacCode, urnNum, date, countryCode, category, pox, impersonateStr, cok, clientsource, language, hd1, iCode):
        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/appointment/calendar"
        else:
            url = "https://lift-api.vfsglobal.com/appointment/calendar"
        payload = json.dumps({
            "countryCode": iCode,
            "missionCode": f"{countryCode}",
            "centerCode": f"{vacCode}",
            "loginUser": f"{logUser}",
            "visaCategoryCode": f"{category}",
            "fromDate": f"{date}",
            "urn": f"{urnNum}"
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36 Edg/129.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Microsoft Edge\";v=\"129\", \"Not=A?Brand\";v=\"8\", \"Chromium\";v=\"129\"",
            'sec-ch-ua-mobile': "?0",
            'content-type': "application/json;charset=UTF-8",
            'authorize': f"{acc}",
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': f"{clientsource}",
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': f'{cok}'
        }
        if hd1 is not None:
            headers.update(hd1)
        session = selfs.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def getTime(selfs, logUser, acc, vacCode, urnNum, finalDate, countryCode, category, pox, impersonateStr, cok, clientsource, language, hd1, iCode):
        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/appointment/timeslot"
        else:
            url = "https://lift-api.vfsglobal.com/appointment/timeslot"
        payload = json.dumps({
            "countryCode": iCode,
            "missionCode": f"{countryCode}",
            "centerCode": f"{vacCode}",
            "loginUser": f"{logUser}",
            "visaCategoryCode": f"{category}",
            "slotDate": f"{finalDate}",
            "urn": f"{urnNum}"
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36 Edg/129.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Microsoft Edge\";v=\"129\", \"Not=A?Brand\";v=\"8\", \"Chromium\";v=\"129\"",
            'sec-ch-ua-mobile': "?0",
            'content-type': "application/json;charset=UTF-8",
            'authorize': acc,
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': clientsource,
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': cok

        }
        if hd1 is not None:
            headers.update(hd1)
        session = selfs.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def configOrder(selfs, logUser, acc, vacCode, urnNum, allocationId, pox, impersonateStr, cok, clientsource, countryCode, language, hd, iCode):

        url = None
        if iCode == 'chn' or iCode == 'hkg':
            url = "https://lift-apicn.vfsglobal.com/appointment/schedule"
        else:
            url = "https://lift-api.vfsglobal.com/appointment/schedule"
        payCode = countryPay[iCode]
        amount = 0
        try:
            amount = payDict[vacCode]

        except BaseException as e:
            print(e)

        payload = json.dumps({
            "missionCode": countryCode,
            "countryCode": iCode,
            "centerCode": f"{vacCode}",
            "loginUser": f"{logUser}",
            "urn": f"{urnNum}",
            "notificationType": "none",
            "paymentdetails": {
                "paymentmode": "Online",
                "RequestRefNo": "",
                "clientId": "",
                "merchantId": "",
                "amount": amount,
                "currency": payCode
            },
            "allocationId": f"{allocationId}",
            "CanVFSReachoutToApplicant": True,
            # "TnCConsentAndAcceptance": True
        })

        headers = {
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            'sec-ch-ua-mobile': "?0",
            # 'Content-Type': "application/json",
            'content-type': "application/json;charset=UTF-8",
            'authorize': acc,
            'route': f"{iCode}/{language}/{countryCode}",
            'clientsource': f"{clientsource}",
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'Cookie': f'{cok}'
        }
        headers.update(hd)
        session = selfs.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def getEmailOpt(self, loguser, passport):
        server = zmail.server(loguser, passport)
        mail = server.get_latest()

        emailTime = mail.get('date')
        emailTime = str(emailTime).split('+')[0]
        print(emailTime)

        # 解析字符串为datetime对象
        date_time_obj = datetime.strptime(emailTime, '%Y-%m-%d %H:%M:%S')
        fiveMin = date_time_obj + relativedelta(minutes=540)
        current_time = datetime.now()
        if fiveMin < current_time:
            print('opt 过期了')
            return None

        i = 0
        otp = None
        for value in mail.values():
            if i == 1:
                i = i + 1

                for v in value:
                    match = re.search(r'\d{6}', v)

                    if match:
                        otp = match.group()
                        print("提取的一次性密码是:", otp)  # 输出: 776874
                        return otp
                    else:
                        print("未找到一次性密码")
                        return otp


            else:
                i = i + 1
        return otp










from porxClass import porxClass


auto = porxClass()

from checkTime import checkTime
ct = checkTime()

if __name__ == '__main__':


    dealApi = dealApi()

    resp = dealApi.getEmailOpt('duanhongjiao61@163.com', 'PNUWLvB7YF5RzaxA')


    # from thirdParty import thirdParty
    #
    # thirdParty = thirdParty()
    # resp = thirdParty.getOneTokenRecord('意大利', None, '占用')
    # logger.info(resp)
    # if resp['total'] > 0:
    #     token = random.choice(resp['rows'])
    #     account = token['account']
    #     acc = token['token']
    #     cok = token['cockies']
    #     mobilePhone = token['center']
    #     password = token['password']
    #     tokenTime = token['sendTime']
    #     clientsource = 'McEOktWA3OP3Ksur2xHxzo7ce8/CCM03fKSb9RsB27EBHF2sIHlSToKlGVwtBO/XXM+CAJC+pq5E6XUKNIq71CsjnnrhQwW+FN7qTEWMT/lt36g2UCYogZ4iqTg/6X3C1Eo6rLNcwiornCdEEoCGcsUwV8eZfcsxZTcRId6a8og='
    #     strBase64 = dealApi.image_to_base64("1.png")
    #     resp = dealApi.sendPick(account, acc, 'XIAN', 'ita', 'XA Italy Standard', None, "chrome", cok, clientsource, 'zh', strBase64, 'zh-CN')
    #     print(resp.text)














