from DrissionPage import ChromiumPage
import time
from openpyxl import load_workbook
from loguru import logger
import os

# 获取当前项目的目录
project_dir = os.path.dirname(os.path.abspath(__file__))

# 定义日志文件的路径
log_file_path = os.path.join(project_dir, "app.log")

# 添加一个文件处理器来记录日志
logger.add(log_file_path)
import requests
import json
import random

class checkCodeFr:
    def passCfCode(self, page):

        page.set.window.location(0, 0)
        page.set.window.size(1301, 1030)
        for i in range(10):
            time.sleep(1)
            if page.ele('t:h1@tx():visas-fr.tlscontact.com', timeout=2) or page.ele(
                    't:h2@tx():Verify you are human by completing the action below', timeout=2) or page.ele('.h2 spacer-bottom', timeout=2):
                time.sleep(5)
                random_x = random.randint(201, 205)
                random_y = random.randint(295, 311)

                # 2. 生成一个随机的滑动时长，让动作更像真人
                # 比如在 0.5 秒到 1.5 秒之间
                random_duration = random.uniform(0.5, 1.5)
                page.actions.move_to((random_x, random_y), duration=random_duration).click()

                print(f'校验第{i + 1}次')
            else:
                print('校验通过')
                break
        if page.ele('t:h1@tx():visas-fr.tlscontact.com', timeout=1) or page.ele(
                't:h2@tx():Verify you are human by completing the action below', timeout=1) or page.ele('.h2 spacer-bottom', timeout=1):
            page.quit()
        page.set.window.max()

    def getUseCount(self, center, bookEmail=None):

        url = 'http://47.113.118.10/email/email/get'
        data = {}
        if bookEmail is None:
            data = {
                "status": '可用',
                'center': center
            }
        else:
            data = {

                'center': center,
                'email': bookEmail
            }

        print('data', data)

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        logger.info(response.text)
        data_dict = json.loads(response.text)
        return data_dict['email'], data_dict['password'], data_dict['id']





    def saveInfo(self, center, userId, id):
        url = 'http://47.113.118.10/email/email/edit'
        data = {
            "id": userId,
            'userName': id
        }

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        logger.info(response.text)

    def saveInfoRecored(self, id, uname):
        url = 'http://47.113.118.10/auto/auto/edit'
        data = {
            "id": id,
            'bookEmail': uname,
            'bookStatueOpear': 4
        }

        # 发送POST请求
        headers = {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
        response = requests.post(url, data=data, headers=headers)

        # 检查响应
        logger.info(response.text)

    def dealwithArr(self, data):
        import re

        # 输入的字符串

        # 定义正则表达式模式，用于匹配日期和对应的时间列表
        pattern = r"\[([^]]+)\]\[([^]]+)\]"
        matches = re.findall(pattern, data)

        # 初始化空列表和字典
        arrDate = []
        dictTimeArray = {}

        # 遍历匹配结果
        for match in matches:
            date = match[0]
            times_str = match[1]
            # 去除引号并分割时间字符串为列表
            times = [time.strip().strip("'") for time in times_str.split(',')]

            # 将日期添加到 arrDate 列表
            arrDate.append(date)
            # 将日期和对应的时间列表添加到 dictTimeArray 字典
            dictTimeArray[date] = times


        print("arrDate =", arrDate)
        print("dictTimeArray =", dictTimeArray)
        return arrDate, dictTimeArray







