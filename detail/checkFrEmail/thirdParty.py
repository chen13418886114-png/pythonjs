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
    thirdParty.sendRobbitView('1人北京冰岛', '申请人数：1, 2-最快申请时间：11/26/2025 00:00:00, ',
                              '11/26/2025可预约的时间段有1个、11/27/2025可预约的时间段有4个、11/28/2025可预约的时间段有1个',
                              '12/01/2025可预约的时间段有1个、12/02/2025可预约的时间段有1个、12/03/2025可预约的时间段有1个、12/04/2025可预约的时间段有3个、12/05/2025可预约的时间段有4个、12/08/2025可预约的时间段有3个、12/09/2025可预约的时间段有7个、12/10/2025可预约的时间段有7个、12/11/2025可预约的时间段有7个、12/12/2025可预约的时间段有4个、12/15/2025可预约的时间段有5个、12/16/2025可预约的时间段有6个、12/17/2025可预约的时间段有7个、12/18/2025可预约的时间段有7个、12/19/2025可预约的时间段有7个、12/22/2025可预约的时间段有7个、12/23/2025可预约的时间段有7个、12/24/2025可预约的时间段有7个、12/26/2025可预约的时间段有7个、12/29/2025可预约的时间段有7个、12/30/2025可预约的时间段有7个、12/31/2025可预约的时间段有7个',
                              '2025-11-24 21:50:26')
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