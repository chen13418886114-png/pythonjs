import requests
from thirdParty import thirdParty
thirdParty = thirdParty()
import datetime
import time
need_add_rule = ['深圳_shenzhen', '广州_guangzhou', '杭州_hangzhou', '南京_nanjing', '上海_shanghai', '福州_fuzhou', '成都_chengdu']


def check_general_time():
    """
    通用时间规则检查：
    判断当前时间是否在 早上 09:00 到 晚上 23:50 之间
    """
    now = datetime.datetime.now()
    current_time = now.time()  # 获取当前时分秒

    # 设定开始和结束时间
    start_time = datetime.time(9, 0)  # 09:00
    end_time = datetime.time(23, 50)  # 23:50

    # 判断是否在这个区间内
    if start_time <= current_time <= end_time:
        return True
    else:
        return False
def check_execution_time(center_name):
    """
    检查当前签证中心是否允许在当前时间执行
    返回 True: 允许执行
    返回 False: 不允许执行（不在规定时间内）
    """

    # 1. 只有在这个列表里的中心，才受这个时间规则限制
    if center_name in need_add_rule:
        now = datetime.datetime.now()
        weekday = now.weekday()  # 0代表周一，6代表周日
        current_time = now.time()  # 获取现在的时分秒（不含年月日）

        # 统一的结束时间：23:50
        end_time = datetime.time(23, 50)

        # 2. 判断今天是周一到周五，还是周末
        if 0 <= weekday <= 4:
            # 周一到周五
            # 【注意】如果你说的5点是“下午5点”，这里就是 17。如果是“早上5点”，请改成 (5, 0)
            start_time = datetime.time(17, 0)
        else:
            # 周六和周日
            start_time = datetime.time(11, 0)

        # 3. 判断当前时间是否在 [开始时间, 结束时间] 之间
        if start_time <= current_time <= end_time:
            return True
        else:
            return False

    else:
        # 如果传入的中心不在 need_add_rule 列表里，直接返回 True（或者走你其他的默认逻辑）
        return True
if __name__ == '__main__':
    while True:
        try:
            url = 'http://47.113.118.10/auto/auto/list1'
            data = {'country': '西班牙', }
            headers = {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'}
            response = requests.post(url, data=data, headers=headers).json()
            rows = response['rows']
            if len(rows) == 0:
                time.sleep(1800)
                continue
            else:
                for data_dict in rows:
                    id = data_dict['id']
                    bookStatueOpear = data_dict['bookStatueOpear']
                    bookStatue = data_dict['bookStatue']
                    if bookStatue == 2:
                        time.sleep(60)
                        continue
                    if bookStatue == 9:
                        time.sleep(60)
                        continue
                    if bookStatue == 3:
                        time.sleep(600)
                        continue

                    if bookStatueOpear == 9:
                        center = data_dict['center']
                        flag_c =  check_execution_time(center)
                        if not flag_c:
                            continue
                    flag_e = check_general_time()
                    if not flag_e:
                        continue
                    bookStatue = data_dict['bookStatue']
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
                    time.sleep(300)


        except Exception as e:
            print(e)
        time.sleep(800)

