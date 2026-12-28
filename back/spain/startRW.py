import requests
from thirdParty import thirdParty
import json
import time
from datetime import datetime  # 新增：导入 datetime 模块获取当前时间

thirdParty = thirdParty()

if __name__ == '__main__':
    while True:
        try:
            # ================= 新增：时间区间判断 =================
            current_hour = datetime.now().hour

            # 判断当前小时是否在 9 到 23 之间（即 09:00:00 到 22:59:59）
            # 如果你希望包含 23:00 到 23:59 这一个小时，请将 >= 23 改为 > 23
            if current_hour < 9 or current_hour >= 23:
                print(f"当前时间 {datetime.now().strftime('%H:%M:%S')}，不在执行区间 (09:00 - 23:00)，程序休眠中...")
                time.sleep(600)  # 休眠 600 秒 (10分钟) 后再次检查时间
                continue  # 跳过下方的业务代码，重新进入 while True 循环
            # =====================================================

            url = 'http://47.113.118.10/auto/auto/list1'
            data = {"bookStatueOpear": '9', 'country': '西班牙', }
            headers = {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
            response = requests.post(url, data=data, headers=headers).json()
            rows = response['rows']

            if len(rows) == 0:
                time.sleep(3600)
                continue
            else:
                for data_dict in rows:
                    id = data_dict['id']
                    bookStatueOpear = data_dict['bookStatueOpear']
                    bookStatue = data_dict['bookStatue']
                    if bookStatue != 1:
                        time.sleep(600)
                        continue
                    data = {
                        'id': id,
                        'bookStatue': 2,
                    }
                    print('data_dict', data_dict)
                    print('data', data)
                    baseUrl = 'http://47.113.118.10'
                    url = f'{baseUrl}/auto/auto/edit'
                    # 发送POST请求
                    headers = {
                        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
                    response = requests.post(url, data=data, headers=headers)
                    print(response.text)
                    time.sleep(600)

        except Exception as e:
            print(f"发生异常: {e}")

        # 这里的休眠是原代码中保留的，如果你在上面 for 循环执行完后需要休息一小时，可以保留
        time.sleep(3600)