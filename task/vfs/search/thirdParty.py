from loguru import logger
import os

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

    def checkNoticeResp(self, country):
        time.sleep(1)
        url = f'{self.localhostUrl}/notice/notice/list1'
        data = {
            "country": country,
            "visaType": '旅游'
        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()

    def saveSwissEFormState(self, recordId, logerUser, fraIndex=None, fraValue=None):
        """保存瑞士预约邮箱及指定申请人的 eForm 续填状态。"""
        data = {'id': recordId, 'bookEmail': logerUser}
        if fraIndex is not None:
            fraIndex = int(fraIndex)
            if fraIndex < 1:
                raise ValueError('fraIndex must be greater than 0')
            data[f'fra{fraIndex}'] = fraValue
        url = f'{self.localhostUrl}/vfs/vfs/editOpen'
        headers = {'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)
        response.raise_for_status()
        try:
            return response.json()
        except ValueError:
            return response.text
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

    def getOneRecordByID(self, recored_id):

        url = f'{self.localhostUrl}/vfs/vfs/getOne'
        data = {
            'id': recored_id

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

    def saveRecoredByVfs(self, id, message, bookStatueOpear, logerUser, bookDate, downUrl, urn=None, createBy=None,
                         bookDetail=None, payUrl=None, bookStatue=None):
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

    def sendFrRobbitView(self, visaCenterName, fN, fF, fS, fT):
        url = f'{self.localhostUrl}/visabook/visabook/add'
        # 你的数据，转换为JSON格式
        data = {

            "visaCenter": visaCenterName,
            "bookData": fN,
            "bookFirst": fF,
            "bookSecond": fS,
            "updatDate": fT
        }

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

    def sendFFRobbitView(self, visaCenterName, fN, fF, fS, fT):
        noticeMessage = f'【{visaCenterName}】    \n\n【最快可约】\n {fN}   \n\n【普通位置】\n {fF}     \n\n【优选位置】\n {fS}     \n\n【更新时间】\n {fT}  '.replace(
            '、', '\n')

        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=36d39f9d-cdfa-4c9e-a9cf-5ba3fa16df11'

        try:
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
        except BaseException as e:
            print(e)

    def sendRobbitView(self, visaCenterName, fN, fF, fS, fT):
        noticeMessage = f'【{visaCenterName}】    \n\n【最快可约】\n {fN}   \n\n【首月可约】\n {fF}     \n\n【次月可约】\n {fS}     \n\n【更新时间】\n {fT}  '.replace(
            '、', '\n')

        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=36d39f9d-cdfa-4c9e-a9cf-5ba3fa16df11'

        try:
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
        except BaseException as e:
            print(e)
    def reFixEmail(self, account):
        noticeMessage = '【法国补材料提醒】' + '【' + account + '】' + '【' + '需要补充材料,请尽快前往查看'+ '】'

        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799'

        try:
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
        except BaseException as e:
            print(e)
    def sendNoticeSuccess(self, center, applicationName):
        noticeMessage = '【付款提醒】' + '【' + center + '】' + '【' + applicationName + '】'
        mail_content = {
            'subject': noticeMessage,
            'content_text': '提醒完毕，不会重复提醒'
        }

        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799'

        try:
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
        except BaseException as e:
            print(e)

    def sendNotice(self, noticeId, noticeEmail, center):
        noticeMessage = '【放位提醒】' + '【' + center + '】'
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
        if noticeId is not None:
            url = f'{self.localhostUrl}/notice/notice/edit'
            data = {

                "noticeStatus": 3,
                "id": noticeId

            }
            print('data', data)

            # 发送POST请求
            headers = {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
            response = requests.post(url, data=data, headers=headers)
            print(response.text)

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

    def sendToken(self, acc=None, logerUser=None, cockies=None, country=None, password=None, mobilePhone=None,
                  remark=None, sendTime=None):
        url = f'{self.baiduUrl}/token/info/add'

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
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
        }
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)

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

            if len(vipData) > 0:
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
    # sendTime = datetime.now() - timedelta(hours=1)
    sendTime = (datetime.now() - timedelta(hours=1)).strftime("%Y-%m-%d %H:%M:%S")
    thirdParty.sendToken('None', 'chen13418886175@163.com', 'None', '德国', 'None', 'None', '可用',
                         sendTime)
