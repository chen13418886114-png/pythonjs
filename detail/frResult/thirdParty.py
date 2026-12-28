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

    def sendNoticeFrance(self, token, noticeId, ua):
        url = f'{self.localhostUrl}/notice/notice/edit'
        data = {

            "remark": token,
            "id": noticeId,
            'normalDate': ua

        }
        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)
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

    def change_noice(self, noticeId):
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
    def saveInfoRecoredStatus(self, id, bookStatue, bookStatueOpear, bookEmail, error_text):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            "id": id,
            'bookStatue': bookStatue,
            'bookStatueOpear': bookStatueOpear,
            'bookEmail': '',
            'visaTextStatus': error_text,
        }

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.text)

    def saveInfoRecored(self, id):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            "id": id,
            'bookStatueOpear': 4
        }

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.text)


    def sendNoticeSuccess(self, center, applicationName):
        noticeMessage = '【法国付款提醒】' + '【' + center + '】' + '【' + applicationName + '】'

        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=c870b129-511e-4ba2-8a56-57fd99cdc799'

        try:
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
        except BaseException as e:
            print(e)
    def saveFrStatusUrlFr(self, id, bookStatueOpear, downloadUrl):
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
    def saveFrStatusUrl(self, id, bookStatueOpear, downloadUrl, officeTime):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            'id': id,
            'bookStatueOpear': bookStatueOpear,
            'download': downloadUrl,
            'officeTime': officeTime
        }
        print(data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        print(response.status_code)
        print(response.text)
    # def sendFFRobbitView(self, visaCenterName, fN, fF, fS, fT):
    #     noticeMessage = f'【{visaCenterName}】    \n\n【最快可约】\n {fN}   \n\n【普通位置】\n {fF}     \n\n【优选位置】\n {fS}     \n\n【更新时间】\n {fT}  '.replace(
    #         '、', '\n')
    #
    #     webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=36d39f9d-cdfa-4c9e-a9cf-5ba3fa16df11'
    #
    #     try:
    #         robbit.send_wechat_work_message(webhook_url, noticeMessage)
    #     except BaseException as e:
    #         print(e)
    def sendFFRobbitView(self, visaCenterName, fN, fF, fS, fT):
        # 💡 核心修改：将 '、' 替换为 ' | ' 或空格，这样多个日期时间就会连在同一行
        fN_str = str(fN).replace('、', ' | ') if fN else '暂无'
        fF_str = str(fF).replace('、', ' | ') if fF else '暂无'
        fS_str = str(fS).replace('、', ' | ') if fS else '暂无'

        # 利用换行、Emoji 和分割线构建清晰的层级
        noticeMessage = (
            f"🔔 【{visaCenterName}】放号通知\n"
            f"━━━━━━━━━━━━━━━━━━━━\n"
            f"🚀 [最快可约] : \n{fN_str}\n"
            f"📅 [普通位置] : {fF_str}\n"
            f"💎 [优选位置] : {fS_str}\n"
            f"━━━━━━━━━━━━━━━━━━━━\n"
            f"⏰ 更新时间 : {fT}"
        )

        webhook_url = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=36d39f9d-cdfa-4c9e-a9cf-5ba3fa16df11'

        try:
            # 你的 robbit 发送函数大概率默认发送纯文本 (text 格式)
            robbit.send_wechat_work_message(webhook_url, noticeMessage)
        except BaseException as e:
            print(f"发送企业微信失败: {e}")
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

    def checkNoticeResp(self, country):
        time.sleep(1)
        url = f'{self.localhostUrl}/notice/notice/list1'
        data = {

            "country": country,
            "noticeStatus": 2

        }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        return requests.post(url, data=data, headers=headers).json()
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