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
        # self.localhostUrl = 'http://127.0.0.1'
        # self.baiduUrl = 'http://127.0.0.1'
        self.localhostUrl = 'http://47.113.118.10'
        self.baiduUrl = 'http://47.113.118.10'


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

            "visaType": '商务',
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

    def sendToken(self, acc=None, logerUser=None, cockies=None, country=None, password=None, mobilePhone=None, remark=None, sendTime=None, clourSource=None ):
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
                "sendTime": datetime.now(),
                'source': clourSource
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







if __name__ == '__main__':
    thirdParty = thirdParty()
    resp =  thirdParty.checkNoticeResp('杭州法国BB').json()
    print(resp['rows'][0]['remark'])
