from porxClass import porxClass
auto = porxClass()
from curl_cffi import requests
import string
import random
import json

ukcenter = ['伦敦', '爱丁堡', '曼彻斯特']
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
class dealFrApi:


    def getToken(self, proxy):

        USER_TOKEN = "d87b179b-6477-4b2a-a1f6-aeddc7cbf7ad"
        cracker = ReCaptchaUniversalCracker(
            user_token=USER_TOKEN,
            sitekey="6LcTpXcfAAAAAM3VojNhyV-F1z92ADJIvcSZ39Y9",
            referer="https://fr.tlscontact.com/",
            size="invisible",
            action="book",
            proxy=proxy,
            title="Customer Gateway",
            debug=True,
        )
        ret = cracker.crack()
        return ret["token"]

    def getGroupList(self, token):


        url = "https://citizen.visas-fr.tlscontact.com/groups"

        headers = {
            "accept": "application/json, text/plain, */*",
            "accept-language": "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            "authorization": token,
            "cache-control": "no-cache",
            "origin": "https://visas-fr.tlscontact.com",
            "pragma": "no-cache",
            "priority": "u=1, i",
            "referer": "https://visas-fr.tlscontact.com/",
            # "sec-ch-ua": '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
            "sec-ch-ua-mobile": "?0",
            "sec-ch-ua-platform": '"Windows"',
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-site",
            # "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0"
        }

        # 发送请求
        return requests.get(url, headers=headers, impersonate="edge")

    def secConfigOrder(self, pox, t_id, centerId):
        url = "https://payment.visas-fr.tlscontact.com/pay_later/redirto"

        payload = json.dumps({
            "t_id": t_id,
            "lang": "zh-cn",
            "t_transaction_id": f"visa-fr-{centerId}-000{t_id}",
            "pa_id": 1
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'Pragma': "no-cache",
            'Cache-Control': "no-cache",
            'sec-ch-ua-platform': "\"Windows\"",
            'X-Requested-With': "XMLHttpRequest",
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'Origin': "https://payment.visas-fr.tlscontact.com",
            'Sec-Fetch-Site': "same-origin",
            'Sec-Fetch-Mode': "cors",
            'Sec-Fetch-Dest': "empty",
            'Referer': f"https://payment.visas-fr.tlscontact.com/checkout/{t_id}?lang=zh-cn",
            'Accept-Language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'Cookie': "osano_consentmanager_uuid=89a28b7f-3854-49ca-b345-c6d65c1cbc39; osano_consentmanager=Uzi0yWG4auB_cJNAbstfA8eFl7XunqFAiI1NukmMonnzugIIXMjUsAO3vJYhlF7d2pUePOQLPO9rqfP7sqyDiQICDFMp6Z5-WTp6eFyuwPYhBGpiLjAmYfH3a8FwkCCBra5YjAfO3pAhV0pQ5unZmaEhIhNLb7zTYhvOAyxxOWqgwpjmJq_bxkgOhKZic6Y5ppDZJsBB8Lxtfl5nHWdZCqRj9nkgqtOCfDFsIR_MKXdaM12ln6j7Jh37hxqNN4pa6znCt_i9YdAnteY1BYZC_3Uc8j34AgsNUs3GcVJh9_MGkQZyceBDIn_5_09dvON0hO0B4QW0_mw=; datadome=TGjX55X2Fp8AmUdupFdEbOcUXn6uU6En6UW3Ch990gA7H~2L42Qo4jQ8r1zFTAS8sTN_czeNGYi7_2GDmfq9cOQBfeFOm~m4mw~cqgNEuLcN0sY9IJai2COgYvIlvn1l; 8082f515ae9cc1380e5d037e7daed7b9=a1ce7f7325c815f8478425be6518f5a5; __cf_bm=Zlrg9mJfEoBabQQTo6B5.WKSw6eZ6GHddW1pxSRhy9g-1751769853-1.0.1.1-z7MQq68rsnVDnDtGiMWA9bquf4p0OErcA06e8FodYSihr._sPhTz_rBhNAqLHeGpqBa9A70yca6qR7evOfxMKxqCZQjTseEVL1VX5pMCKOjgLLRa5YSjk0p0jgu.b0WK; cf_clearance=HmNkWH1x5G.FwhrGbk9a8zeZuoJYG8APPhiSDjUUhH8-1751769854-1.2.1.1-qyjvffIWLBK.2G6krZi8UyhUwEOjWHNfmkYfzBQnhSj8DkS9JnpQx7rSJ3ufaXZ8nsHib5vnqkvZClG4nzHAYkyb1UABeSEtx2.BlLc2J93XEfYKWGLXn9UsRhWhu0txldZYzLOTeg8wC2SFk3KaDrlVZhcSxlZZsc2AP.L71dgvecuQ0hUYq36fLVhOfBbK23YhTuKel7a_PKfzvdQGV2BtxfVHnBN3wotV7eTIRD0; TLSPAY=eyJpdiI6ImhRajFmODRGOUVkYUZmNG0zNFhMN0E9PSIsInZhbHVlIjoiVENCenNLY3hHdFNwR3YrOG9uUnpUMnFBcVltUjlFRzRNMkFOcGlpakNtUnpiSjNRak5mbTRWditleU1QWjl2MTVjODJrNnN5NEo3U1BjWE0zdWhtYTIzK05kajZmcVJxUkZTcWF5d0t4eHVtZU5ZblJvUXRwQmk0bFo5cU1ISU0iLCJtYWMiOiIyOTYwMDBmYWU5NzUyZTkyODc1MzA0MWY4NGNmOTZlZmVkNzYxNTA1MDM0YmRkOTdmNWZiMzU2MGUwMjhhMjY0IiwidGFnIjoiIn0%3D; schengen-fr_preferences=eyJpdiI6IjlBcE45b043Vk14MnJXRnVDMW13V2c9PSIsInZhbHVlIjoiNjYxTDhUOVBBUzlUaGhtdHVDMDlLalBjRkp2TnFGRHMySmZxNWtVL21zRnUvOVh2TUtLVU1Id1h5ektuUTNSRyIsIm1hYyI6ImNiNTY0NjVjZTcwNWExYmFkMDk2NGI2M2Q3Y2EzZWYyMGMyM2Q5MmRkZDVhMDQzOGQwYzUxY2JmZGNjOWJhOGIiLCJ0YWciOiIifQ%3D%3D; _dd_s=rum=2&id=34e5d0bf-5482-49fa-b974-78a2397d7f3f&created=1751770165482&expire=1751771126596"
        }
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number_im]
        print(impersonateStr)
        print(payload)
        if payload is not None:
            if pox is not None:
                return requests.post(url, headers=headers, data=payload, impersonate=impersonateStr, proxies=pox)
            else:
                return requests.post(url, headers=headers, data=payload, impersonate=impersonateStr)

        else:
            if pox is not None:
                return requests.post(url, headers=headers, data=payload, impersonate=impersonateStr, proxies=pox)
            else:
                return requests.post(url, headers=headers, data=payload, impersonate=impersonateStr)
    def createGroup(self, token, centerCode):
        url = "https://citizen.visas-fr.tlscontact.com/groups"

        payload = json.dumps({
          "issuerId": centerCode,
          "name": "auto"
        })

        headers = {
          # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
          'Accept': "application/json, text/plain, */*",
          'Accept-Encoding': "gzip, deflate, br, zstd",
          'Content-Type': "application/json",
          'sec-ch-ua-platform': "\"Windows\"",
          'authorization': token,
          # 'sec-ch-ua': "\"Not)A;Brand\";v=\"8\", \"Chromium\";v=\"138\", \"Google Chrome\";v=\"138\"",
          'sec-ch-ua-mobile': "?0",
          'origin': "https://visas-fr.tlscontact.com",
          'sec-fetch-site': "same-site",
          'sec-fetch-mode': "cors",
          'sec-fetch-dest': "empty",
          'referer': "https://visas-fr.tlscontact.com/",
          'accept-language': "zh-CN,zh;q=0.9",
          'priority': "u=1, i"
        }

        return requests.post(url, data=payload, impersonate='edge', headers=headers)



    def createFrom(self, token, centerId):

        url = f"https://citizen.visas-fr.tlscontact.com/v2/groups/{centerId}/onboarding/applicants/new"

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            'authorization': token,
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'origin': "https://visas-fr.tlscontact.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visas-fr.tlscontact.com/",
            'accept-language': "zh-CN,zh;q=0.9",
            'priority': "u=1, i"
        }
        resp =  requests.post(url, headers=headers, impersonate="edge")

        return resp
    def finnalC(self, token, centerId):


        url = f"https://citizen.visas-fr.tlscontact.com/workflow/groups/{centerId}/select"

        payload = json.dumps({
            "workflow": "DEFAULT"
        })

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'Content-Type': "application/json",
            'pragma': "no-cache",
            'cache-control': "no-cache",
            'sec-ch-ua-platform': "\"Windows\"",
            'authorization': token,
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'origin': "https://visas-fr.tlscontact.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visas-fr.tlscontact.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i"
        }

        return requests.post(url, data=payload, headers=headers, impersonate="edge")




    def finnalConfig(self, token, centerId):


        url = f"https://citizen.visas-fr.tlscontact.com/workflow/groups/{centerId}/available"

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'pragma': "no-cache",
            'cache-control': "no-cache",
            'sec-ch-ua-platform': "\"Windows\"",
            'authorization': token,
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'origin': "https://visas-fr.tlscontact.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visas-fr.tlscontact.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i"
        }

        return requests.get(url, headers=headers, impersonate="edge")


    def configform(self,token,  centerId, f_id, fra, surName, finalName, sex, birthday, passport, phone, stratTime, endTime, visaType,passport_issue_date=None, passport_expiry_date=None, center=None):

        url = f"https://citizen.visas-fr.tlscontact.com/v2/groups/{centerId}/onboarding/applicants/{f_id}?draft=false"
        if sex  == '女性':
            sex = 'F'
        else:
            sex = 'M'

        if visaType == '旅游':
            visaType ='tourism_private_visit'
        if visaType == '商务':
            visaType = 'business_trip'
        form_fields =  None
        if center in ukcenter:
            form_fields = [
                ('f_visa_type', 'short_stay'),
                ('f_trav_purpose', visaType),
                ('f_cai', fra),
                ('f_pers_surnames', surName),
                ('f_pers_givennames', finalName),
                ('f_pers_birth_date', birthday),
                ('f_pers_nationality', 'cn'),
                ('f_identity_type', 'ordinary_passport'),
                ('f_pass_num', passport),
                ('fi_passport_issue_date', passport_issue_date),
                ('fi_passport_expiry_date', passport_expiry_date),
                ('f_pers_mobile_phone', f'+86{phone}'),
                ('fi_trav_origin_departure_date', stratTime),
                ('f_trav_departure_date', stratTime),
                ('f_trav_arrival_date', endTime),
                ('f_trav_go_to_domtom', 'false'),
                ('fi_fingerprints_collected', 'false')
            ]

        else:

            # 1. 准备表单数据（所有字段必须完整）
            form_fields = [
                ('f_visa_type', 'short_stay'),
                ('f_trav_purpose', visaType),
                ('f_cai', fra),
                ('f_pers_surnames', surName),
                ('f_pers_givennames', finalName),
                ('f_pers_sex', sex),
                ('f_pers_birth_date', birthday),
                ('f_pers_nationality', 'cn'),
                ('f_pers_province', 'GUANGDONG'),
                ('f_identity_type', 'ordinary_passport'),
                ('f_pass_num', passport),
                ('f_pers_mobile_phone', f'+86{phone}'),
                ('fi_trav_origin_departure_date', stratTime),
                ('f_trav_departure_date', stratTime),
                ('f_trav_arrival_date', endTime),
                ('f_trav_go_to_domtom', 'false'),  # 使用字符串'true'/'false'
                ('fi_fingerprints_collected', 'false'),
                ('fi_first_schengen_trip', 'false')
            ]






        print(form_fields)
        # 2. 构建multipart请求体（使用curl_cffi兼容格式）
        def build_multipart(fields):
            # boundary = '----WebKitFormBoundary' + ''.join(random.choices(string.ascii_letters, k=16))
            boundary = '----WebKitFormBoundaryNMBAaixwdEjAmSHW'
            print(boundary)
            body = []

            for name, value in fields:
                body.append(f'--{boundary}\r\n'.encode())
                body.append(f'Content-Disposition: form-data; name="{name}"\r\n\r\n'.encode())
                body.append(f'{value}\r\n'.encode())

            body.append(f'--{boundary}--\r\n'.encode())
            return boundary, b''.join(body)

        boundary, multipart_body = build_multipart(form_fields)

        # 3. 设置请求头
        # 3. 设置请求头（注意：不要手动设置Content-Type，curl_cffi会自动处理）
        headers = {
            # 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
            'Accept': 'application/json, text/plain, */*',
            'Accept-Encoding': 'gzip, deflate, br, zstd',
            'Pragma': 'no-cache',
            'Cache-Control': 'no-cache',
            'Sec-CH-UA-Platform': '"Windows"',
            'content-type': 'multipart/form-data; boundary=----WebKitFormBoundaryNMBAaixwdEjAmSHW',
            'Authorization': token,
            # 'Sec-CH-UA': '"Chromium";v="136", "Microsoft Edge";v="136", "Not.A/Brand";v="99"',
            'Sec-CH-UA-Mobile': '?0',
            'Origin': 'https://visas-fr.tlscontact.com',
            'Sec-Fetch-Site': 'same-site',
            'Sec-Fetch-Mode': 'cors',
            'Sec-Fetch-Dest': 'empty',
            'Referer': 'https://visas-fr.tlscontact.com/',
            'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6',
            'Priority': 'u=1, i'
        }

        # 4. 发送请求（关键修改：使用data参数）
        with requests.Session(impersonate="edge") as s:
            response = s.put(
                url,
                headers=headers,
                data=multipart_body  # 改为使用data参数
            )

            print("Status Code:", response.status_code)
            print("Response:", response.text)
            return response.status_code





    def getNarMal(self, token, centerCode, centerId, pox, startTime):

        url = f"https://citizen.visas-fr.tlscontact.com/v2/groups/{centerId}/bookings/available-slots?start={startTime}&labels=service_fees&location={centerCode}"

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            'authorization': token,
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'origin': "https://visas-fr.tlscontact.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'referer': "https://visas-fr.tlscontact.com/",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i"
        }
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number_im]
        print(impersonateStr)

        if pox is not None:
            return requests.get(url, headers=headers, impersonate=impersonateStr, proxies=pox)
        else:
            return requests.get(url, headers=headers, impersonate=impersonateStr)

    def getVip(self, token, centerCode, centerId, pox, startTime):
        url = f"https://citizen.visas-fr.tlscontact.com/v2/groups/{centerId}/bookings/available-slots?start={startTime}&labels=pta,premium,walkin,pv,spv,ptaw&location={centerCode}"

        headers = {
            # 'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0",
            'Accept': "application/json, text/plain, */*",
            'Accept-Encoding': "gzip, deflate, br, zstd",
            'sec-ch-ua-platform': "\"Windows\"",
            'authorization': token,
            # 'sec-ch-ua': "\"Chromium\";v=\"136\", \"Microsoft Edge\";v=\"136\", \"Not.A/Brand\";v=\"99\"",
            'sec-ch-ua-mobile': "?0",
            'origin': "https://visas-fr.tlscontact.com",
            'sec-fetch-site': "same-site",
            'sec-fetch-mode': "cors",
            'sec-fetch-dest': "empty",
            'accept-language': "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
            'priority': "u=1, i",
            'referer': "https://visas-fr.tlscontact.com/"
        }
        random_number_im = random.randint(0, len(arrimpersonate) - 1)
        impersonateStr = arrimpersonate[random_number_im]
        print(impersonateStr)

        if pox is not None:
            return requests.get(url, headers=headers, impersonate=impersonateStr, proxies=pox)
        else:
            return requests.get(url, headers=headers, impersonate=impersonateStr)








if __name__ == '__main__':
    dealFrApi = dealFrApi()
    # token = '90c3632afc65e4ca63c04c6ec77f89dd'
    # jsId = 'l7QSPVRhr9UfD73Wi9nKJqOWGCk4nDBo1MRC9x1W'
    # centerCode = 'cnKMG2fr'
    # centerId = '19874368'
    # xsToken = '7909d919-7483-49de-a35c-4de14cc22ae1'
    # configTime = '2025-08-01 10:00'
    # # type = 'normal'
    # type ='prime time'

    reToken = dealFrApi.getToken()
    # resp = dealFrApi.configOrderChange(token, jsId, centerCode, centerId, xsToken, configTime, reToken,  None, type)
    # resp = dealFrApi.configOrder(token, jsId, centerCode, centerId, xsToken, configTime, reToken,  None, type)
    print(reToken.text)
