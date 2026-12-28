from loguru import logger
import os
import hashlib
import base64
# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)

import time
from datetime import datetime, timedelta
import requests
import json
import zmail
from robbt import Robbit
robbit = Robbit()
class thirdParty:
    def __init__(self):
        self.localhostUrl = 'http://47.113.118.10'
        self.baiduUrl = 'http://47.113.118.10'
        # self.localhostUrl = 'http://101.42.19.169'
        # self.baiduUrl = 'http://180.76.167.200'
    def saveFrAcc(self, id, ert, bookStatueOpear):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            'id': id,
            'bookEmail': ert,
            'bookStatueOpear': bookStatueOpear
        }
        print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)
    def saveFrErr(self, id, ert):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            'id': id,
            'visaTextStatus': ert,

        }
        print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)
    def saveFrAll(self, id, ert, bookStatueOpear):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            'id': id,
            'visaTextStatus': ert,
            'bookStatueOpear': bookStatueOpear
        }
        print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)
    def saveFr(self, id, account):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            'id': id,
            'bookEmail': account
        }
        print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)
    def saveFrStatus(self, id, bookStatueOpear):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            'id': id,
            'bookStatueOpear': bookStatueOpear
        }
        print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)

    def saveFrStatusUrl(self, id, bookStatueOpear, downloadUrl):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            'id': id,
            'bookStatueOpear': bookStatueOpear,
            'download': downloadUrl
        }
        print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)
    def saveFrStatusText(self, id, ert):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            'id': id,
            'visaTextStatus': ert,

        }
        print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)

    def saveFile(self, filePath):
        # 定义 Java 后端的接收地址
        url = f'{self.localhostUrl}/common/upload'

        # 以二进制模式打开文件
        with open(filePath, 'rb') as file:
            # 准备文件数据
            files = {'file': file}
            # 发送 POST 请求，将文件作为多部分表单数据发送
            response = requests.post(url, files=files)

        # 检查响应状态码
        print(response.text)
        pick_dict = json.loads(response.text)
        return pick_dict['url']

    def getOneRecord(self):

        url = f'{self.localhostUrl}/vfs/vfs/getOne'
        data = {

        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()

    def getListRecord(self):

        url = f'{self.localhostUrl}/vfs/vfs/getList'
        data = {
            'isFalst': 2,
            'bookStatue': 6

        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()

    def getOneTokenRecord(self, country, account=None, remark=None):
        url = f'{self.baiduUrl}/token/info/getOne'
        data = {
            'county': country,
            'account': account,
            'remark': remark
        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()

    def send_qr_to_wechat(self, image_path, userName):

        webhook_url = self.method_name(userName)

        try:
            # 读取刚刚保存的图片二进制数据
            with open(image_path, "rb") as f:
                image_data = f.read()

            # 计算 MD5 和 Base64
            md5_hash = hashlib.md5(image_data).hexdigest()
            base64_str = base64.b64encode(image_data).decode('utf-8')

            # 组装请求数据
            payload = {
                "msgtype": "image",
                "image": {
                    "base64": base64_str,
                    "md5": md5_hash
                }
            }

            # 发送 POST 请求
            res = requests.post(webhook_url, json=payload, headers={"Content-Type": "application/json"})
            print(f"🤖 企微机器人发送结果: {res.json()}")
        except Exception as e:
            print(f"❌ 发送企微机器人失败: {e}")
    def sendSpainView(self, visaCenterName, send_day_arr, send_day_time_dict, userName):
        # 1. 对日期列表去重，并按照从小到大的顺序重新排序 (确保日期不会乱序)
        if send_day_arr:
            send_day_arr = sorted(list(set(send_day_arr)))
        # 1. 格式化可约日期汇总 (用逗号分隔)
        days_str = "、".join(send_day_arr) if send_day_arr else "暂无可用日期"



        # 2. 格式化详细时间段 (遍历字典)
        time_details = ""
        if send_day_arr and send_day_time_dict:
            for day in send_day_arr:
                # 获取该日期对应的时间列表
                times = send_day_time_dict.get(day, [])
                if times:
                    # 时间点之间用 | 隔开，看起来更整齐
                    times_str = " | ".join(times)
                    time_details += f"🔸 {day}\n   {times_str}\n"
        else:
            time_details = "暂无具体时间数据"

        # 3. 组装最终的消息字符串
        now_time = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

        noticeMessage = (
            f"🚨 【{visaCenterName}】最新放号！\n"
            f"━━━━━━━━━━━━━━━━━━\n"
            f"📅 【可约日期汇总】\n"
            f"{days_str}\n\n"
            f"⏰ 【各日期详细时间】\n"
            f"{time_details}\n"
            f"━━━━━━━━━━━━━━━━━━\n"
            f"🔄 更新时间: {now_time}"
        )

        webhook_url = self.method_name(userName)

        try:
            # 直接使用你现有的发送函数
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
            print("企业微信发送成功！")
        except BaseException as e:
            print(f"企业微信发送失败: {e}")

    def method_name(self, userName):
        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799'
        if userName == 'lin001':
            webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799'
        if userName == 'gaoyue001':
            webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=2c40c96f-72e3-4e28-ac80-4feb21bd5585'
        if userName == 'zechao001':
            webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=cd5a3554-973f-43cb-b2b8-f66fc9046705'
        if userName == 'jiapei001':
            webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=72d7ba00-f803-437b-bc41-e46f9a9abf01'
        return webhook_url

    def savaFranceRe_Er(self, id, error_text):
        url = f'{self.baiduUrl}/auto/auto/edit'
        data = {
            'id': id,
            'visaTextStatus': error_text,
        }
        # print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)
    def savaFranceRe(self, id, username, error_text):
        url = f'{self.baiduUrl}/auto/auto/edit'
        data = {
            'id': id,
            'bookStatueOpear': 5,
            'bookEmail': username,
            'visaTextStatus': error_text,
        }
        # print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)
    def getOneAccountRecord(self, country, logerUser):

        url = f'{self.baiduUrl}/account/account/getOne'
        print(url)
        data = {
            'county': country,
            'account': logerUser
        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()
    def getalreadyRecoreds(self, country, logerUser, strCenter):
        url = f'{self.baiduUrl}/already/already/list'
        data = {
            'country': country,
            'center': strCenter,
            'account': logerUser,
            'bookDate': datetime.now().date()

        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()
    def editAccountRecord(self, country, logerUser, phone, accountId):

        url = f'{self.baiduUrl}/account/account/editSaveAuto'
        data = {
            'county': country,
            'account': logerUser,
            'id': accountId,
            'mobilePhone': phone,
        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()
    def saveAccountRecord(self, country, logerUser, centerStr, appplicationNum):

        url = f'{self.baiduUrl}/account/account/add'
        data = {
            'county': country,
            'account': logerUser,
            centerStr: appplicationNum
        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()
    def saveAlreadyRecord(self, country, logerUser, applicationNum, centerStr, bookDate):


        url = f'{self.baiduUrl}/already/already/add'
        data = {
            'country': country,
            'center': centerStr,
            'bookDate': datetime.now().date(),
            'account': logerUser,
            'applicationNum': applicationNum
        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()

    def saveRecoredByVfs(self, id, message, bookStatueOpear, logerUser, bookDate, downUrl, urn=None, createBy=None, bookDetail=None, payUrl=None, bookStatue=None):
        current_time = datetime.now()
        formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")


        url = f'{self.localhostUrl}/vfs/vfs/editOpen'
        data = {
            'id': id,
            'chooseDetailTimes': bookDetail,
            'bookStatue': bookStatue,
            'bookStatueOpear': bookStatueOpear,
            'bookEmail': logerUser,
            'officeTime': bookDate,
            'download': downUrl,
            'urn1': urn,
            'chooseUpdatTimes': formatted_time,
            'visaTextStatus': message,
            'payUrl': payUrl,
            'createBy': createBy

        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()
    def sendNoticeSuccess(self, center, applicationName, userName):
        noticeMessage = '【西班牙付款提醒】' + '【' + center + '】' + '【' + applicationName + '】'
        webhook_url = self.method_name(userName)
        try:
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
        except BaseException as e:
            print(e)

    def sendNoticeErr(self, applicationName, userName, errMessage):
        noticeMessage = '【西班牙提醒】' + '【' + applicationName + '】 :' + errMessage
        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799'
        if userName == 'lin001':
            webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799'
        if userName == 'gaoyue001':
            webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=2c40c96f-72e3-4e28-ac80-4feb21bd5585'
        try:
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
        except BaseException as e:
            print(e)
    def saveReview(self, visaCenter, bookData, bookFirst, bookSecond, updatDate=None):
        current_time = datetime.now()
        formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")

        url = f'{self.localhostUrl}/visabook/visabook/add'
        # 你的数据，转换为JSON格式
        data = {

            "visaCenter": visaCenter,
            "bookData": bookData,
            "bookFirst": bookFirst,
            "bookSecond": bookSecond,
            "updatDate": formatted_time
        }

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)

    def getUserNameCount(self, userName, goldCoin):


        url = f'{self.localhostUrl}/acountnum/acountnum/editOpen'
        # 你的数据，转换为JSON格式
        data = {
            "userName": userName,
            "goldCoin": goldCoin
        }
        print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.text)
    def sendNotice(self, noticeId, noticeEmail, center):
        noticeMessage = '【放位提醒】' + '【' +center + '】'
        mail_content = {
            'subject': noticeMessage,
            'content_text': '提醒完毕，不会重复提醒'
        }
        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799'

        try:
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
        except BaseException as e:
            print(e)

        try:
            server = zmail.server('chen13418886226@163.com', 'SYStU33zcWwB7QSU')
            server.send_mail(noticeEmail, mail_content)

        except BaseException as e:
            server = zmail.server('chen13418886227@163.com', 'FTfxM3BmfmRA6ch9')
            server.send_mail(noticeEmail, mail_content)

            print(e)

    def sendNoticeMul(self, noticeEmail, center):
        noticeMessage = '【放位提醒】' + '【' + center + '】'
        mail_content = {
            'subject': noticeMessage,
            'content_text': '提醒完毕，不会重复提醒'
        }
        robbitArr = [
            'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=3a6126c0-121f-40e8-b995-c492f5adabb9',
            'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799',
        ]

        for i in range(120):

            url_index = i % len(robbitArr)
            current_url = robbitArr[url_index]


            try:
                robbit.send_wechat_work_message(current_url, noticeMessage)
            except BaseException as e:
                print(e)
            time.sleep(10)


        try:
            server = zmail.server('chen13418886226@163.com', 'SYStU33zcWwB7QSU')
            server.send_mail(noticeEmail, mail_content)

        except BaseException as e:
            server = zmail.server('chen13418886227@163.com', 'FTfxM3BmfmRA6ch9')
            server.send_mail(noticeEmail, mail_content)

            print(e)




    def is_abnormal(self, data):
        result = []
        for element in data:
            parts = element.split('\n')
            valid_parts = [part for part in parts if
                           len(part) > 0 and any(c.isdigit() for c in part) and len(part.split()) == 2]
            if valid_parts:
                result.append(valid_parts[0] + '\n')
            else:
                result.append(element)
        # 简单判断，假设正常元素长度在 4 到 7 之间（可根据实际情况调整）
        return result

    def sendToken(self, acc=None, logerUser=None, cockies=None, country=None, password=None, mobilePhone=None, remark=None, sendTime=None ):
        url = f'{self.baiduUrl}/token/info/add'
        data = None
        if sendTime is None:
            data = {

                "token": acc,
                "county": country,
                "account": logerUser,
                "cockies": cockies,
                "password": password,
                "center": mobilePhone,
                "remark": remark,
                "sendTime": datetime.now()
            }
        else:
            data = {

                "token": acc,
                "county": country,
                "account": logerUser,
                "cockies": cockies,
                "password": password,
                "center": mobilePhone,
                "remark": remark,
                "sendTime": sendTime
            }



        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)
    def checkNotice(self, country, center, norData, vipData):
        time.sleep(1)
        url = f'{self.localhostUrl}/notice/notice/list1'
        data = {

            "country": f"{center}",
            "noticeStatus": 2

        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)
        print(response.text)
        time.sleep(1)
        if country == 'de':
            data = json.loads(response.text)  # 解析 JSON 字符串为字典
            for item in data["rows"]:
                try:
                    dates = item["normalDate"].split(',')
                    if len(dates) > 0:
                        formatted_dates = [
                            f"{stripped_date[4:6]}/{stripped_date[6:8]}/{stripped_date[:4]}"
                            for date in dates
                            if (stripped_date := date.strip())  # 使用海象运算符（Python 3.8+）来避免重复调用 strip()
                        ]
                        for dateStr in formatted_dates:
                            if dateStr in norData:
                                noticeId = item['id']
                                noticeEmail = item['noticeEmail']

                                self.sendNotice(noticeId, noticeEmail, center)
                                break
                except BaseException as e:
                    print(e)

        if country == 'helan':


            # 使用列表推导式过滤掉长度异常的元素
            if len(norData) > 0:
                norData = self.is_abnormal(norData)

            if len(vipData)> 0:
                vipData = self.is_abnormal(vipData)


            chinese_months = {
                1: "一月", 2: "二月", 3: "三月", 4: "四月",
                5: "五月", 6: "六月", 7: "七月", 8: "八月",
                9: "九月", 10: "十月", 11: "十一月", 12: "十二月"
            }
            data = json.loads(response.text)  # 解析 JSON 字符串为字典
            for item in data["rows"]:
                try:
                    dates = item["normalDate"].split(',')
                    datesV = item["vipDate"].split(',')
                    # 对每个日期字符串进行格式化转换并存储到数组中
                    if len(dates) > 0:
                        for dateStr in dates:
                            if dateStr == '':
                                continue
                            dateStr = dateStr.strip()
                            date_obj = datetime.strptime(dateStr, '%Y%m%d')

                            # 从 datetime 对象中提取月份和日
                            month = date_obj.month
                            day = date_obj.day

                            # 将数字月份转换为中文月份
                            chinese_month = chinese_months[month]

                            # 组合成目标格式的字符串
                            result = f"{chinese_month} {day}\n"

                            if result in norData:
                                noticeId = item['id']
                                noticeEmail = item['noticeEmail']
                                self.sendNotice(noticeId, noticeEmail, center)
                                break
                    if len(datesV) > 0:
                        for dateStrV in datesV:
                            if dateStrV == '':
                                continue
                            dateStrV = dateStrV.strip()
                            date_obj = datetime.strptime(dateStrV, '%Y%m%d')

                            # 从 datetime 对象中提取月份和日
                            month = date_obj.month
                            day = date_obj.day

                            # 将数字月份转换为中文月份
                            chinese_month = chinese_months[month]

                            # 组合成目标格式的字符串
                            result = f"{chinese_month} {day}\n"

                            if result in vipData:
                                noticeId = item['id']
                                noticeEmail = item['noticeEmail']
                                self.sendNotice(noticeId, noticeEmail, center)
                                break


                except BaseException as e:
                    print(e)

        if country == 'xila':

            data = json.loads(response.text)  # 解析 JSON 字符串为字典
            for item in data["rows"]:
                try:
                    dates = item["normalDate"].split(',')
                    if len(dates) > 0:
                        # 对每个日期字符串进行格式化转换并存储到数组中
                        formatted_dates = [f"{stripped_date[6:]}/{stripped_date[4:6]}/{stripped_date[:4]}" for date in
                                           dates if
                                           (stripped_date := date.strip())]
                        for dateStr in formatted_dates:
                            if dateStr in norData:
                                noticeId = item['id']
                                noticeEmail = item['noticeEmail']
                                self.sendNotice(noticeId, noticeEmail, center)
                                break

                except BaseException as e:
                    print(e)



        if country == 'france':

            chinese_months = {
                1: "一月", 2: "二月", 3: "三月", 4: "四月",
                5: "五月", 6: "六月", 7: "七月", 8: "八月",
                9: "九月", 10: "十月", 11: "十一月", 12: "十二月"
            }

            # 检查响应
            data = json.loads(response.text)  # 解析 JSON 字符串为字典
            for item in data["rows"]:
                try:
                    dates = item["normalDate"].split(',')
                    datesV = item["vipDate"].split(',')
                    # 对每个日期字符串进行格式化转换并存储到数组中
                    if len(dates) > 0:
                        for dateStr in dates:
                            if dateStr == '':
                                continue
                            dateStr = dateStr.strip()
                            date_obj = datetime.strptime(dateStr, '%Y%m%d')

                            # 从 datetime 对象中提取月份和日
                            month = date_obj.month
                            day = date_obj.day

                            # 将数字月份转换为中文月份
                            chinese_month = chinese_months[month]

                            # 组合成目标格式的字符串
                            result = f"{chinese_month}. {day}"

                            if result in norData:
                                noticeId = item['id']
                                noticeEmail = item['noticeEmail']
                                self.sendNotice(noticeId, noticeEmail, center)
                                break
                    if len(datesV) > 0:
                        for dateStrV in datesV:
                            if dateStrV == '':
                                continue
                            dateStrV = dateStrV.strip()
                            date_obj = datetime.strptime(dateStrV, '%Y%m%d')

                            # 从 datetime 对象中提取月份和日
                            month = date_obj.month
                            day = date_obj.day

                            # 将数字月份转换为中文月份
                            chinese_month = chinese_months[month]

                            # 组合成目标格式的字符串
                            result = f"{chinese_month}. {day}"

                            if result in vipData:
                                noticeId = item['id']
                                noticeEmail = item['noticeEmail']
                                self.sendNotice(noticeId, noticeEmail, center)
                                break

                except BaseException as e:
                    print(e)






if __name__ == '__main__':
    thirdParty = thirdParty()
    thirdParty.savaFranceRe(1, 'chen13418886000@163.com', '重复看看')
    # resp =  thirdParty.getOneRecord()
    # for recored in resp['rows']:
    #     getDate = json.loads(recored['bookInfoNormal'])['getDate']
    #
    #
    #     print(getDate)


    # id, message, bookStatueOpear, logerUser, bookDate, downUrl, urn = None):
    # payUrl = 'https://online.vfsglobal.com/PG-Component/Payment/PayRequest?payLoad=beIVw32CHx$Hy4vDoQTf1DR$WgsumV1fwa2qiWBlCTvE/X1DBXvFFxRmzvfZ/d9OOnwNHYcUXzd8gmQVvGzSh93krLFqKOFpRbSEBKSIxEEWI5mE76JcdrqjtfkrhDGSRbZWMbpLaf$pzISlewkm/pImP7ZL6hbj9IRWhgrPZatJfERjsrXGznWiLKbZyVcNSxsUwmV3uJijlkkI4Oki3VQ08LUBSHSyZdXtTbfa93YM$r8pjN4u1$IINGxce/greCy5MlZjczQBMS7YWyZ7qIuPhOp00CDZDKggcyCPEwAjOx7H3vIUYX9vD1UQP/Ta2ThgIHphE8r2sYdilg/TAeSXxKDyPMhRjEgW6k4H33blWTnAXI6MHH2ngZ8nXXoaZfd9XKBn5x6CoC5mO2aLpLek4yxgWRDNpSbLSjBEYTF/902yo2ZN9IMMbprykJCixdmLr76TqbkQ$Dh89oO8/vmh77zugbotW34pyEDg$YfTW790nSa9B4qwsSr4$cy$|5|J/RHfeVfzW/rsRakdc1iVg==|03/GL5Fjjuj50/43ckSyb3XMdfBmLR7mOVGKRlsy4rGgt1xgg2FH9Epgp8QMoMK3Tf57QJPBMJoUH0LOQu$DjduItQBGuwzbTuV6caVSMxwKWX8zF2bsas6Dl26f/xz3QgRUnkXS1qXHx6UmI3X0PwRLIl5z1$1o955j5Brj$SOM1fJRiaBLELkRvqsLZA7SdNz21f7LuJfdZmDJM1gbOiJO59gIsWCqHr6OGZuiU7wXh4ATXflPL1YA8eI6Zsa7xE5wU46lfJ/ZwyKoCrISyIiwLzKiDL/MGeqEhk2MYr6PJVOpuB3$ChBfOFPFrgydyDP/a0Ypv6uD2d7SO1j18W$WE90xAsC0EMkjL8dKZ20OOATDfgAYuC$6QS$KHBQ/499bEwvekwHeurKWv4sdlCORR4quixnfwikxIhtPzl55nvlXk0LXX6N1/uxyvZzxMB4jhFaCxuv3f7DXRP7HMw=='
    # rsp = thirdParty.saveRecoredByVfs(8, None, 7, None, None, None, None, None,None, payUrl)
    # print(rsp)
    # resp = thirdParty.saveReview('广州挪威1', '1', '1', '1', '2025-04-15 13:43:48')
    # acc = 'EAAAAGoARNb52S9Ug63xGGPQyGvPBDOT1jsV5DdFnyE0I+mA5GSHJk1Og01ihjPyIUL+2weTQ4blN3Dp2ZURSUxsOQoDiYn7iIRoUG9KUjdX1vgMcJ5fUz8bsM8an5bqaIcdBMKk4wnnv6bS+mgpPvMCXxn5T4gUtsoEnmKDVRARj6YSWe4Jid9WU/oncOtLySnWcjwJKgUyZx15xbqRzGyvB6qEpema1PExIapS/9QSDhvZppE6kZBM/1qVU6K21pwleOiCPTOMFQUGBXsgPiOFIUY5nfZA4LAlA8NG/TOwbo7eSH+G6zHmHy+unpFpKvXrivCQzPH3A/tEZHFcLPKPLQ6gLEHIdxHxq4uL1Cy23F5QZbDebsts8/NaoamSXNZVKDG0UYCn66g1mNitgx5wwpuCiyxscvekAGHLpxDWR/LXYNacGMGW7YBsG4k/rZpRwB1AuTiu9nC4eB4ei8UUxXxmdqzpNKbJD07w+x4/cdaeJ0HCNpTHat+cOGrmwlethfuwR+YsSWB8lPsaPjhIVrSMzEabTx9SjNjug7pKIaJu'
    # current_time = datetime.now()
    # formatted_time = current_time.strftime("%Y-%m-%d %H:%M:%S")
    # # acc, logerUser, cockies, country, password, mobilePhone
    # resp = thirdParty.sendToken(acc, 'chen13418886444@163.com', 'lt_sn=5483a106-b0d3-4823-b284-3f72d05df378', '意大利', 'CUNFXISEEYNZGLUR','15347640426')
    # print(resp)