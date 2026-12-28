from datetime import datetime, timedelta


def generate_dates(start_date_str, end_date_str):
    start_date = datetime.strptime(start_date_str, "%m/%d/%Y")
    end_date = datetime.strptime(end_date_str, "%m/%d/%Y")

    date_list = []
    current_date = start_date

    while current_date <= end_date:
        date_str = current_date.strftime("%m/%d/%Y")
        date_list.append(f'"{date_str}"')
        current_date += timedelta(days=1)

    return date_list


# 定义开始和结束日期
start_date_str = "12/29/2026"
end_date_str = "01/04/2027"

# 生成日期列表
dates = generate_dates(start_date_str, end_date_str)
dates.reverse()
# 打印结果
print("[" + ", ".join(dates) + "]")