from curl_cffi import requests
import json

import zmail

import re
from loguru import logger
import os
import base64
import time
from urllib.parse import parse_qs, quote, urlparse
# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)
from dateutil.relativedelta import relativedelta
from datetime import datetime

class dealApi:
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
            logger.info(f"正在为用户 {logUser} 创建新 Session (Chrome 124)")
            self.sessions[logUser] = {
                'session': requests.Session(impersonate="chrome124"),
                'created_at': current_time
            }

        return self.sessions[logUser]['session']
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
    def creatAccountOpt(self, logUser, token, phone, countryCode, pox, impersonateStr, hd, clientsource, language, languageDetail, cok):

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
            # OTP is scoped to the mission; never hard-code Italy here.
            "missionCode": countryCode,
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
            "missionCode": countryCode,
            "countryCode": "chn",
            "languageCode": languageDetail,
            "captcha_version": "cloudflare-v1",
            "captcha_api_key": token,
            "otpChannel": ""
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
            'route': f"chn/{language}/{countryCode}",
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
    def creatAccount(self, logUser, token, phone, countryCode, pox, impersonateStr, hd, clientsource, language, languageDetail, cok, opt):
        session = self.get_user_session(logUser)

        url = "https://lift-apicn.vfsglobal.com/user/registration"

        # Preserve the six-digit OTP as a clean string.
        opt = str(opt).strip() if opt is not None else ""

        payload = json.dumps({
            "emailid": logUser,
            "password": "OcJ0+/rf38Ti0vRy2QM6HYT/oLhROQ25effG0+CFixLrkaXr29evJXtlUmjf8qT+c333u2GEXuZxCc0WtWY9bvkUqpAf9rYncxU+ZJBTDUWAH5aXNk0VAih2/amXJDMjEgOJcqb7QLQDghlr2cv87dzt6rQ1Ibibvct/KYPV4pwW5YxDz28tXvHURWJbYnvr1xr+cGHk/JBUiLu7QNxv+09JZQlRot48c3YeylOFfNmKPGFkcQo7X/oBhpA0dxHrZBWfe207qw9uijzx7uXcyWjs3FYc5ZqWW7y6XVp/vULJNHw6ynqO6En/u0lCwQ4m5181SOxpxtFog2OS10qk2g==",
            "confirmPassword": "c9Rpku/ePNrftquW8KK+qvZb/UlE9OgLEM2TuHRlCL6Fn0jBgJQoQPn7Gw15gofJbz/CZr+83RiH0RGGvEcsIzLqWZLwhkS+meTLBNvK93RdRw7YEKZVXT17fsMNCAS4SuyMtqnB/xi2Kpypx3gDtlYgKBYUj2/mF2N7dNX/7sgMWYtRWkkkBYIOq1el9VmgwqjmtQi/JVdmV4RHdphmSwRQ8ZrnG7QteJ85fgtVzs5pifdSGVXejOHkMTDRwselXwgn6UMyRUwAJ+/Nq5gcN/UFStjgMXw+JoHDEF+K4fiIHC1IZQxuPykTkb+l9JWBFHYHSm+XRs1YyNJ12F9doQ==",
            "processPerDataAgreed": True,
            "intTransPerDataAgreed": True,
            "termAndConditionAgreed": True,
            "missioncode": countryCode,
            "countrycode": "chn",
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
            'route': f"chn/{language}/{countryCode}",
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


    def cancleBook(self, logUser, acc, urn, countryCode, pox, impersonateStr, cok, clientsource, language, hd):
        session = self.get_user_session(logUser)
        url = "https://lift-apicn.vfsglobal.com/appointment/cancel"

        payload = json.dumps({
            "countryCode": "chn",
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
        if hd is not None:
            headers.update(hd)

        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)
    def sendPick(self, logUser, acc, vacCode, countryCode, catCode, pox, impersonateStr, cok, clientsource, language, strBase64, languageDetail, hd):

        session = self.get_user_session(logUser)
        url = "https://lift-apicn.vfsglobal.com/appointment/UploadApplicantDocument"

        payload = json.dumps({
            "urn": "",
            "missionCode": countryCode,
            "countryCode": "chn",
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
            'route': f"chn/{language}/{countryCode}",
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

    def downVisa(self, logUser, acc, urn, countryCode, pox, impersonateStr, cok, clientsource, language, hd):
        session = self.get_user_session(logUser)
        url = "https://lift-apicn.vfsglobal.com/appointment/downloadpdf"

        payload = json.dumps({
            "countryCode": "chn",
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
            'route': f"chn/zh/{countryCode}",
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

    def resolveAllinpayCheckoutUrl(self, pay_full_url, pox=None,
                                   impersonateStr="chrome124", timeout=30):
        """Resolve PayRequest once so the user and worker share the same transaction."""
        session = requests.Session(impersonate=impersonateStr)
        request_kwargs = {
            "allow_redirects": True,
            "timeout": timeout,
            "impersonate": impersonateStr,
        }
        if pox is not None:
            request_kwargs["proxies"] = pox
        return session.get(pay_full_url, **request_kwargs).url

    def confirmAllinpayPayment(self, pay_full_url, request_ref_no=None, pox=None,
                               impersonateStr="chrome124", timeout=30):
        """Follow Allinpay's real redirect chain and let VFS confirm a paid order."""
        session = requests.Session(impersonate=impersonateStr)
        request_kwargs = {"allow_redirects": True, "timeout": timeout, "impersonate": impersonateStr}
        if pox is not None:
            request_kwargs["proxies"] = pox

        checkout_resp = session.get(pay_full_url, **request_kwargs)
        checkout_url = checkout_resp.url
        parsed_checkout = urlparse(checkout_url)
        checkout_params = {
            key.lower(): values[0]
            for key, values in parse_qs(parsed_checkout.query).items()
            if values
        }

        def find_value(*names):
            for name in names:
                value = checkout_params.get(name.lower())
                if value:
                    return value
            for name in names:
                match = re.search(
                    rf'["\']?{re.escape(name)}["\']?\s*[:=]\s*["\']([^"\']+)',
                    checkout_resp.text,
                    re.IGNORECASE,
                )
                if match:
                    return match.group(1)
            return None

        tran_mer_no = find_value("tranMerNo", "merchantNo")
        trx_ser_no = find_value("trxSerNo", "transactionId")
        if not tran_mer_no or not trx_ser_no:
            return {"success": False, "reason": "payment transaction parameters are not ready",
                    "checkout_url": checkout_url}

        redirect_url = (
            f"{parsed_checkout.scheme}://{parsed_checkout.netloc}"
            "/prod-api/merchant-open/api/CbOrgTranPayController_frontRedirect/"
            f"{quote(tran_mer_no, safe='')}/{quote(trx_ser_no, safe='')}"
        )
        confirm_resp = session.get(redirect_url, **request_kwargs)
        final_url = confirm_resp.url
        final_params = {
            key.lower(): values[0]
            for key, values in parse_qs(urlparse(final_url).query).items()
            if values
        }
        payment_ok = final_params.get("paymentstatus", "").lower() == "true"
        ref_ok = request_ref_no is None or str(final_params.get("requestrefno", "")) == str(request_ref_no)
        return {
            "success": payment_ok and ref_ok,
            "reason": "confirmed" if payment_ok and ref_ok else "payment is not confirmed yet",
            "checkout_url": checkout_url,
            "redirect_url": redirect_url,
            "final_url": final_url,
            "transaction_id": trx_ser_no,
        }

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
            return self.session.get(url, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return self.session.get(url, headers=headers, impersonate=impersonateStr)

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
        # session = self.get_user_session(logUser)
        if pox is not None:
            return self.session.get(url, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return self.session.get(url, headers=headers, impersonate=impersonateStr)





    def getUserCount(self, logUser, acc, countryCode, pox, impersonateStr, cok, clientsource, language, languageDetail, hd=None):

        languageDe = languageDetail[language]
        url = "https://lift-apicn.vfsglobal.com/appointment/application"

        payload = json.dumps({
            "countryCode": "chn",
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
            'route': f"chn/{language}/{countryCode}",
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

    def getFirstBook(self, logUser, acc, vacCode, countryCode, category, pox, impersonateStr, cok, clientsource, language, head):
        url = "https://lift-apicn.vfsglobal.com/appointment/CheckIsSlotAvailable"



        payload = json.dumps({
            "countryCode": "chn",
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
            'route': f"chn/{language}/{countryCode}",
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

    def creatData(self, logUser, acc, vacCode, countryCode, category, firstName, lastName, phoneNum,
                      passportNumber,
                      passportExpirtyDate, dateOfBirth, gender, pox, impersonateStr, cok, clientsource, urn, language, referenceNumber=None, pickName=None, strBase64=None, GUID=None,hd=None):

        # import pprint
        # print("========== 调试参数复制区 ==========")
        # pprint.pprint(locals())
        # print("====================================")
        url = "https://lift-apicn.vfsglobal.com/appointment/applicants"
        is_waitlist_flag = (vacCode + category) in ['PVGBUSTRA', 'NKGWSTM', 'HGHWSTM']
        urn = urn or ''
        if not strBase64:
            pickName = None
        payload = json.dumps({
            "countryCode": "chn",
            "missionCode": f"{countryCode}",
            "centerCode": f"{vacCode}",
            "loginUser": f"{logUser}",
            "visaCategoryCode": f"{category}",
            "isEdit": False,
            "feeEntryTypeCode": None,
            "feeExemptionTypeCode": None,
            "feeExemptionDetailsCode": None,
            "applicantList": [
                {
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
                    "dialCode": "86",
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
                    "addressline1": None,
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
                    "ipAddress": None,

                    # 上海德国
                    "visaSubClass": None,
                    "noOfMinorDependents": "0",
                    "fathersName": None,
                    "mothersName": None,
                    "dateOfTravel": None,
                    "vatNumber": None,
                    "vatCompanyName": None,
                    "vatCompanyAddress": None,


                }
            ],
            "languageCode": "en-US",
            "isWaitlist": is_waitlist_flag,
            "juridictionCode": None,
            "regionCode": None
        })
        print('payload', payload)

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36 115Browser/27.0.9.3",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            # 'sec-ch-ua': "\"Chromium\";v=\"125\", \"Not.A/Brand\";v=\"24\"",
            'clientsource': f"{clientsource}",
            'sec-ch-ua-mobile': "?0",
            'authorize': acc,
            'route': f"chn/{language}/{countryCode}",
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
        session = self.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def createApplicantAppointmentCode(self, logUser, acc, vacCode, countryCode, category, applicant,
                                       pox=None, impersonateStr="chrome", cok="", clientsource="",
                                       language="zh", languageCode="zh-CN", hd=None,
                                       isWaitlist=False, juridictionCode=None, regionCode=None):
        """创建申请人并生成预约编码。

        ``applicant`` 至少需要包含：firstName、lastName、gender、contactNumber、
        passportNumber、passportExpirtyDate、dateOfBirth。接口成功后，响应 JSON 的
        ``urn`` 是预约编码，``applicantList[0].arn`` 是申请人编码。

        其余申请人字段可以直接放入 ``applicant`` 覆盖默认值，便于复用不同国家、
        签证类别或附加字段。
        """
        required_fields = (
            "firstName",
            "lastName",
            "gender",
            "contactNumber",
            "passportNumber",
            "passportExpirtyDate",
            "dateOfBirth",
        )
        missing_fields = [field for field in required_fields if applicant.get(field) in (None, "")]
        if missing_fields:
            raise ValueError("applicant missing required fields: " + ", ".join(missing_fields))

        applicant_payload = {
            "urn": "",
            "arn": "",
            "centerClassCode": None,
            "selectedSubvisaCategory": None,
            "Subclasscode": None,
            "dateOfApplication": None,
            "loginUser": logUser,
            "firstName": "",
            "employerFirstName": "",
            "middleName": None,
            "lastName": "",
            "employerLastName": "",
            "salutation": "",
            "gender": None,
            "nationalId": None,
            "VisaToken": None,
            "employerContactNumber": "",
            "contactNumber": "",
            "dialCode": "86",
            "employerDialCode": "",
            "passportNumber": "",
            "confirmPassportNumber": None,
            "passportExpirtyDate": "",
            "dateOfBirth": "",
            "emailId": logUser,
            "employerEmailId": "",
            "nationalityCode": "CHN",
            "state": None,
            "city": None,
            "isEndorsedChild": False,
            "applicantType": 0,
            "addressline1": None,
            "addressline2": None,
            "pincode": None,
            "referenceNumber": None,
            "vlnNumber": None,
            "applicantGroupId": 0,
            "parentPassportNumber": "",
            "parentPassportExpiry": "",
            "dateOfDeparture": None,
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
            "vafStatus": None,
            "SpecialAssistance": "",
            "AdditionalRefNo": None,
            "juridictionCode": "",
            "canInitiateVAF": False,
            "canEditVAF": False,
            "canDeleteVAF": False,
            "canDownloadVAF": False,
            "Retryleft": "",
            "visaSubClass": None,
            "noOfMinorDependents": "0",
            "fathersName": None,
            "mothersName": None,
            "dateOfTravel": None,
            "vatNumber": None,
            "vatCompanyName": None,
            "vatCompanyAddress": None,
            "ipAddress": None,
        }
        applicant_payload.update(applicant)

        payload = json.dumps({
            "countryCode": "chn",
            "missionCode": countryCode,
            "centerCode": vacCode,
            "loginUser": logUser,
            "visaCategoryCode": category,
            "isEdit": False,
            "feeEntryTypeCode": None,
            "feeExemptionTypeCode": None,
            "feeExemptionDetailsCode": None,
            "applicantList": [applicant_payload],
            "languageCode": languageCode,
            "isWaitlist": isWaitlist,
            "juridictionCode": juridictionCode,
            "regionCode": regionCode,
        })

        headers = {
            "Accept": "application/json, text/plain, */*",
            "Accept-Encoding": "gzip, deflate, br, zstd",
            "Content-Type": "application/json;charset=UTF-8",
            "authorize": acc,
            "route": f"chn/{language}/{countryCode}",
            "clientsource": clientsource,
            "origin": "https://visa.vfsglobal.com",
            "sec-fetch-site": "same-site",
            "sec-fetch-mode": "cors",
            "sec-fetch-dest": "empty",
            "referer": "https://visa.vfsglobal.com/",
            "accept-language": "zh-CN,zh;q=0.9,en;q=0.8",
            "Cookie": cok,
        }
        if hd is not None:
            headers.update(hd)

        session = self.get_user_session(logUser)
        request_kwargs = {
            "data": payload,
            "headers": headers,
            "impersonate": impersonateStr,
        }
        if pox is not None:
            request_kwargs["proxies"] = pox
        return session.post(
            "https://lift-apicn.vfsglobal.com/appointment/applicants",
            **request_kwargs,
        )

    @staticmethod
    def _extractEFormToken(data):
        token_names = ('token', 'accessToken', 'access_token', 'jwt', 'jwtToken')
        if isinstance(data, dict):
            for name in token_names:
                if data.get(name):
                    return data[name]
            for value in data.values():
                token = dealApi._extractEFormToken(value)
                if token:
                    return token
        elif isinstance(data, list):
            for value in data:
                token = dealApi._extractEFormToken(value)
                if token:
                    return token
        return None

    def getHandshakePayload(self, logUser, acc, vacCode, countryCode, aurn,
                            pox=None, impersonateStr='chrome', cok='',
                            clientsource='', language='zh',
                            languageCode='zh-CN', landingPage='dashboard', hd=None):
        '''Get the eForms handshake URL and handshakePayload from VFS.'''
        if not all((logUser, acc, vacCode, countryCode, aurn)):
            raise ValueError(
                'logUser, acc, vacCode, countryCode and aurn are required')

        payload = {
            'missionCode': countryCode,
            'countryCode': 'chn',
            'centerCode': vacCode,
            'loginUser': logUser,
            'aurn': aurn,
            'landingPage': landingPage,
            'languageCode': languageCode,
        }
        headers = {
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/json;charset=UTF-8',
            'authorize': acc,
            'route': f'chn/{language}/{countryCode}',
            'clientsource': clientsource,
            'origin': 'https://visa.vfsglobal.com',
            'referer': 'https://visa.vfsglobal.com/',
            'sec-fetch-site': 'same-site',
            'sec-fetch-mode': 'cors',
            'sec-fetch-dest': 'empty',
            'accept-language': 'zh-CN,zh;q=0.9,en;q=0.8',
        }
        if cok:
            headers['Cookie'] = cok
        if hd:
            headers.update(hd)

        kwargs = {
            'json': payload,
            'headers': headers,
            'impersonate': impersonateStr,
        }
        if pox is not None:
            kwargs['proxies'] = pox

        url = 'https://lift-apicn.vfsglobal.com/appointment/gethandshake'
        response = self.get_user_session(logUser).post(url, **kwargs)
        if not 200 <= response.status_code < 300:
            raise RuntimeError('gethandshake failed: %s %s' % (
                response.status_code, response.text[:1000]))

        result = response.json()
        data = result.get('data', result) if isinstance(result, dict) else {}
        if not isinstance(data, dict) or not data.get('handshakePayload'):
            raise RuntimeError(
                'gethandshake succeeded but handshakePayload was not found')
        return {
            'handshakeURL': data.get('handshakeURL'),
            'handshakePayload': data['handshakePayload'],
            'raw': result,
        }

    def getEFormAuthorization(self, logUser, handshakePayload, pox=None,
                              impersonateStr='chrome', hd=None):
        '''Exchange handshakePayload for the eForms JWT.'''
        if not handshakePayload:
            raise ValueError('handshakePayload is required')
        headers = {
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/json;charset=UTF-8',
            'client': 'che',
            'origin': 'https://eforms.vfsglobal.com',
            'referer': 'https://eforms.vfsglobal.com/',
        }
        if hd:
            headers.update(hd)
        kwargs = {
            'json': {'handshakePayload': handshakePayload},
            'headers': headers,
            'impersonate': impersonateStr,
        }
        if pox is not None:
            kwargs['proxies'] = pox
        url = 'https://eu-api-app.vfsevisa.com/v1/api/auth/external-login'
        response = self.get_user_session(logUser).post(url, **kwargs)
        if not 200 <= response.status_code < 300:
            raise RuntimeError('external-login failed: %s %s' % (
                response.status_code, response.text[:1000]))
        token = self._extractEFormToken(response.json())
        if not token:
            raise RuntimeError('external-login succeeded but JWT was not found')
        return token

    def submitEFormStage(self, logUser, authorization, stage, formData, pox=None,
                         impersonateStr='chrome', hd=None):
        '''Submit one captured Switzerland eForm stage.'''
        endpoints = {
            'eligibility': 'application/submit-eligibility',
            'passport': 'passport',
            'applicant': 'applicant-details/submit-applicant-details',
            'travel': 'travel',
            'accommodation': 'accommodation/submit-accommodation',
            'additional': 'additional-details/submit-additional-details',
        }
        aliases = {'applicant_details': 'applicant', 'additional_details': 'additional'}
        stage = aliases.get(stage, stage)
        if stage not in endpoints:
            raise ValueError('unknown eForm stage: ' + str(stage))
        if not authorization or not isinstance(formData, dict):
            raise ValueError('authorization and formData dict are required')
        headers = {
            'Accept': 'application/json, text/plain, */*',
            'Content-Type': 'application/json;charset=UTF-8',
            'authorization': authorization,
            'client': 'che',
            'language': 'zh-CN',
            'origin': 'https://eforms.vfsglobal.com',
            'referer': 'https://eforms.vfsglobal.com/',
        }
        if hd:
            headers.update(hd)
        kwargs = {'json': formData, 'headers': headers, 'impersonate': impersonateStr}
        if pox is not None:
            kwargs['proxies'] = pox
        url = 'https://eu-api-app.vfsevisa.com/v1/api/' + endpoints[stage]
        return self.get_user_session(logUser).post(url, **kwargs)

    def fillVisaApplicationForm(self, logUser, authorization, formSteps,
                                applicationAlphId=None, applicantGroupAlphId=None,
                                pox=None, impersonateStr='chrome', hd=None,
                                progressCallback=None):
        '''Submit all supplied eForm steps in the captured order.'''
        if not isinstance(formSteps, dict):
            raise TypeError('formSteps must be a dict')
        order = ('eligibility', 'passport', 'applicant', 'travel',
                 'accommodation', 'additional')
        defaults = {
            'eligibility': 'passportInformation',
            'passport': 'applicantInformation',
            'applicant': 'travelInformation',
            'travel': 'accommodationInformation',
            'accommodation': 'vafInformation',
            'additional': 'ReceivedAtAC',
        }
        aliases = {'applicant_details': 'applicant', 'additional_details': 'additional'}
        steps = {aliases.get(k, k): v for k, v in formSteps.items()}
        result = {'applicationAlphId': applicationAlphId,
                  'applicantGroupAlphId': applicantGroupAlphId, 'responses': {}}
        for stage in order:
            if stage not in steps:
                continue
            payload = dict(steps[stage])
            payload.setdefault('isDraft', False)
            if stage in defaults:
                payload.setdefault('stage', defaults[stage])
            if result['applicationAlphId']:
                payload.setdefault('applicationAlphId', result['applicationAlphId'])
            # Module endpoints use applicationAlphId. Applicant details also
            # accepts the group id, while passport/travel reject it.
            if result['applicantGroupAlphId'] and stage == 'applicant':
                payload.setdefault('applicantGroupAlphId', result['applicantGroupAlphId'])
            response = self.submitEFormStage(
                logUser, authorization, stage, payload, pox, impersonateStr, hd
            )
            result['responses'][stage] = response
            if not 200 <= response.status_code < 300:
                raise RuntimeError('eForm %s failed: %s %s' % (
                    stage, response.status_code, response.text[:1000]))
            data = response.json()
            data = data.get('data', data) if isinstance(data, dict) else {}
            if isinstance(data, dict):
                result['applicationAlphId'] = data.get(
                    'applicationAlphId', result['applicationAlphId'])
                result['applicantGroupAlphId'] = data.get(
                    'applicantGroupAlphId', result['applicantGroupAlphId'])
            if progressCallback is not None:
                progressCallback(stage, result['applicationAlphId'],
                                 result['applicantGroupAlphId'], data)
        return result


    def getInProgressEFormApplication(self, logUser, authorization, webRefNo,
                                      pox=None, impersonateStr='chrome', hd=None):
        '''Return the most advanced unfinished eForm for the supplied ARN.'''
        headers = {
            'Accept': 'application/json, text/plain, */*',
            'authorization': authorization,
            'client': 'che',
            'language': 'zh-CN',
            'origin': 'https://eforms.vfsglobal.com',
            'referer': 'https://eforms.vfsglobal.com/',
        }
        if hd:
            headers.update(hd)
        kwargs = {
            'params': {'requestType': 'INPROGRESS'},
            'headers': headers,
            'impersonate': impersonateStr,
        }
        if pox is not None:
            kwargs['proxies'] = pox
        response = self.get_user_session(logUser).get(
            'https://eu-api-app.vfsevisa.com/v1/api/dashboard/get-applications',
            **kwargs
        )
        if not 200 <= response.status_code < 300:
            raise RuntimeError('get in-progress eForms failed: %s %s' % (
                response.status_code, response.text[:1000]))
        status_rank = {
            'PassportInformation': 1,
            'ApplicantInformation': 2,
            'TravelInformation': 3,
            'AccommodationInformation': 4,
            'VafInformation': 5,
        }
        matches = []
        for group in response.json().get('data') or []:
            for applicant in group.get('applicantsList') or []:
                if applicant.get('webRefNo') == webRefNo:
                    matches.append(applicant)
        if not matches:
            return None
        return max(matches, key=lambda item: status_rank.get(item.get('statusName'), 0))

    def loginAndFillVisaApplicationForm(self, logUser, handshakePayload, formSteps,
                                        pox=None, impersonateStr='chrome', hd=None,
                                        applicationAlphId=None,
                                        applicantGroupAlphId=None,
                                        completedStage=None,
                                        progressCallback=None):
        '''Get the eForms JWT, resume an unfinished ARN, and submit its steps.'''
        authorization = self.getEFormAuthorization(
            logUser, handshakePayload, pox, impersonateStr, hd
        )
        web_ref_no = (formSteps.get('eligibility') or {}).get('webRefNo')
        existing = None
        if web_ref_no:
            existing = self.getInProgressEFormApplication(
                logUser, authorization, web_ref_no, pox, impersonateStr, hd
            )
        application_alph_id = applicationAlphId
        applicant_group_alph_id = applicantGroupAlphId
        steps_to_submit = formSteps
        if existing:
            application_alph_id = existing.get('applicationAlphId') or application_alph_id
            applicant_group_alph_id = existing.get('applicantGroupAlphId') or applicant_group_alph_id
            next_stage = {
                'PassportInformation': 'passport',
                'ApplicantInformation': 'applicant',
                'TravelInformation': 'travel',
                'AccommodationInformation': 'accommodation',
                'VafInformation': 'additional',
            }.get(existing.get('statusName'))
            if next_stage:
                order = ('eligibility', 'passport', 'applicant', 'travel',
                         'accommodation', 'additional')
                start = order.index(next_stage)
                steps_to_submit = {
                    stage: formSteps[stage]
                    for stage in order[start:] if stage in formSteps
                }
        elif application_alph_id and completedStage:
            order = ('eligibility', 'passport', 'applicant', 'travel',
                     'accommodation', 'additional')
            if completedStage in order:
                start = order.index(completedStage) + 1
                steps_to_submit = {
                    stage: formSteps[stage]
                    for stage in order[start:] if stage in formSteps
                }
        result = self.fillVisaApplicationForm(
            logUser, authorization, steps_to_submit,
            applicationAlphId=application_alph_id,
            applicantGroupAlphId=applicant_group_alph_id,
            pox=pox,
            impersonateStr=impersonateStr, hd=hd,
            progressCallback=progressCallback,
        )
        result['authorization'] = authorization
        return result

    def confirmWaitlist(self, logUser, acc, vacCode, countryCode, category, firstName, lastName, phoneNum,
                      passportNumber,
                      passportExpirtyDate, dateOfBirth, gender, pox, impersonateStr, cok, clientsource, urn, language, referenceNumber=None, pickName=None, strBase64=None, GUID=None,hd=None):

        # import pprint
        # print("========== 调试参数复制区 ==========")
        # pprint.pprint(locals())
        # print("====================================")

        url = "https://lift-apicn.vfsglobal.com/appointment/ConfirmWaitlist"

        payload = json.dumps({
            "countryCode": "chn",
            "missionCode": f"{countryCode}",
            "centerCode": f"{vacCode}",
            "loginUser": f"{logUser}",
            # "visaCategoryCode": f"{category}",
            "urn": urn,
            "aurn": None,
            "notificationType": "none",
            "CanVFSReachoutToApplicant": True,
            "TnCConsentAndAcceptance": True
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Safari/537.36 Edg/157.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'sec-ch-ua-platform': "\"Windows\"",
            # 'sec-ch-ua': "\"Not-A.Brand\";v=\"99\", \"Microsoft Edge\";v=\"157\", \"Chromium\";v=\"157\"",
            'sec-ch-ua-mobile': "?0",
            'content-type': "application/json;charset=UTF-8",
            'route': "chn/zh/deu",
            'authorize': acc,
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
        session = self.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)
    def getOpt(self, logUser, acc, vacCode, urnNum, countryCode, pox, impersonateStr, cok, clientsource, language, hd):
        url = "https://lift-apicn.vfsglobal.com/appointment/applicantotp"

        payload = json.dumps({
            "urn": f"{urnNum}",
            "loginUser": f"{logUser}",
            "missionCode": f"{countryCode}",
            "countryCode": "chn",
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
            'route': f"chn/{language}/{countryCode}",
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

    def configOpt(self, logUser, acc, vacCode, urnNum, emailOpt, countryCode, pox, impersonateStr, cok, clientsource, language, hd):
        url = "https://lift-apicn.vfsglobal.com/appointment/applicantotp"

        payload = json.dumps({
            "urn": f"{urnNum}",
            "loginUser": f"{logUser}",
            "missionCode": f"{countryCode}",
            "countryCode": "chn",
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
            'route': f"chn/{language}/{countryCode}",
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

    def re_creatAccount(self, logUser, token, phone, countryCode, pox, impersonateStr, hd, clientsource, language, languageDetail, cok, opt, iCode):
        url = None

        if iCode == 'chn':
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

    def getDetail(selfs, logUser, acc, vacCode, urnNum, date, countryCode, category, pox, impersonateStr, cok, clientsource, language, hd1):
        # import pprint
        # print("========== 调试参数复制区 ==========")
        # pprint.pprint(locals())
        # print("====================================")
        url = "https://lift-apicn.vfsglobal.com/appointment/calendar"

        payload = json.dumps({
            "countryCode": "chn",
            "missionCode": f"{countryCode}",
            "centerCode": f"{vacCode}",
            "loginUser": f"{logUser}",
            "visaCategoryCode": f"{category}",
            "fromDate": f"{date}",
            "urn": f"{urnNum}",
            "payCode": ""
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
            'route': f"chn/{language}/{countryCode}",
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
    def create_options(selfs, pox, impersonateStr, hd1):

        url = "https://lift-apicn.vfsglobal.com/appointment/applicants"



        headers = {
            'User-Agent': hd1['User-Agent'],
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'access-control-request-method': "POST",
            'access-control-request-headers': "authorize,clientsource,content-type,route",
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-mode': "cors",
            'sec-fetch-site': "same-site",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i"

        }
        # session = selfs.get_user_session(logUser)
        if pox is not None:
            return selfs.session.options(url, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return selfs.session.options(url, headers=headers, impersonate=impersonateStr)
    def getTime_options(selfs, pox, impersonateStr, hd1):

        url = "https://lift-apicn.vfsglobal.com/appointment/timeslot"



        headers = {
            'User-Agent': hd1['User-Agent'],
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'access-control-request-method': "POST",
            'access-control-request-headers': "authorize,clientsource,content-type,route",
            'origin': "https://visa.vfsglobal.com",
            'sec-fetch-mode': "cors",
            'sec-fetch-site': "same-site",
            'sec-fetch-dest': "empty",
            'referer': "https://visa.vfsglobal.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i"

        }

        if pox is not None:
            return selfs.session.options(url, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return selfs.session.options(url, headers=headers, impersonate=impersonateStr)
    def getTime(selfs, logUser, acc, vacCode, urnNum, finalDate, countryCode, category, pox, impersonateStr, cok, clientsource, language, hd1):

        url = "https://lift-apicn.vfsglobal.com/appointment/timeslot"

        payload = json.dumps({
            "countryCode": "chn",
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
            'route': f"chn/{language}/{countryCode}",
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

    def configOrder(selfs, logUser, acc, vacCode, urnNum, allocationId, pox, impersonateStr, cok, clientsource, countryCode, language, hd1=None):
        url = "https://lift-apicn.vfsglobal.com/appointment/schedule"

        payload = json.dumps({
            "missionCode": countryCode,
            "countryCode": 'chn',
            "centerCode": f"{vacCode}",
            "loginUser": f"{logUser}",
            "urn": f"{urnNum}",
            "notificationType": "none",
            "paymentdetails": {
                "paymentmode": "Online",
                "RequestRefNo": "",
                "clientId": "",
                "merchantId": "",
                "amount": 0,
                "currency": "CNY"
            },
            "allocationId": f"{allocationId}",
            "CanVFSReachoutToApplicant": True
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
            'route': f"chn/{language}/{countryCode}",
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
        headers.update(hd1)
        session = selfs.get_user_session(logUser)
        if pox is not None:
            return session.post(url, data=payload, headers=headers, proxies=pox, impersonate=impersonateStr)
        else:
            return session.post(url, data=payload, headers=headers, impersonate=impersonateStr)

    def method_login(self, cf, clientsource, countyCode, iCode, impersonateStr, lanDel, language, opt, proxies,
                    token, userName, chromHeader, password_str):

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
        if iCode == 'chn':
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
        session = self.get_user_session(userName)
        r =  session.post(url, headers=headers, data=data, impersonate=impersonateStr, proxies=proxies)
        return r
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









from pynocaptcha import CloudFlareCracker, TlsV1Cracker
from porxClass import porxClass
from curl_cffi import requests

auto = porxClass()
import random
from checkTime import checkTime
ct = checkTime()

if __name__ == '__main__':


    dealApi = dealApi()

    resp = dealApi.getEmailOpt('chen13418886118@163.com', 'QYgAvtGutt5vX3wa')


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














