from datetime import datetime, timedelta


def generate_dates(start_date, end_date):
    # 将字符串转换为日期对象
    start = datetime.strptime(start_date, "%Y-%m-%d")
    end = datetime.strptime(end_date, "%Y-%m-%d")

    # 初始化日期数组
    dates = []

    # 循环生成日期
    current_date = start
    while current_date <= end:
        dates.append(current_date.strftime("%Y-%m-%d"))
        current_date += timedelta(days=1)

    return dates


# 定义日期范围
start_date = "2026-08-01"
end_date = "2026-09-05"

# 生成日期数组
date_array = generate_dates(start_date, end_date)
date_array.reverse()
# 输出结果
print(date_array)