from datetime import datetime, timedelta, timezone
def gender_date_tiem(start_datetime_str, end_datetime_str):
    # 1. 解析传入的时间字符串
    start_dt = datetime.strptime(start_datetime_str, "%Y-%m-%d %H:%M:%S")
    end_dt = datetime.strptime(end_datetime_str, "%Y-%m-%d %H:%M:%S")

    # ==========================================
    # 2. 生成【日期数组】(保持不变)
    # ==========================================
    date_array = []
    current_date = start_dt.date()
    end_date = end_dt.date()

    while current_date <= end_date:
        date_array.append(current_date.strftime("%Y-%m-%d"))
        current_date += timedelta(days=1)

    # ==========================================
    # 3. 生成【时间段数组】(匹配截图的30分钟单点格式)
    # ==========================================
    time_slot_array = []

    # 获取初始时间
    current_time_dt = start_dt

    # 如果分钟不是 30 的倍数，或者秒数不为 0，就需要向上取整到下一个整点或半点
    if current_time_dt.minute % 5 != 0 or current_time_dt.second != 0:
        # 抹去秒数和微秒
        current_time_dt = current_time_dt.replace(second=0, microsecond=0)
        # 计算距离下一个 30 分钟差几分钟
        remainder = current_time_dt.minute % 5
        current_time_dt += timedelta(minutes=(5 - remainder))

    # 为了方便单纯计算时间段，我们将时间映射到随意同一天（剥离日期）
    base_date = datetime(2000, 1, 1)
    slot_start = datetime.combine(base_date, current_time_dt.time())
    slot_end = datetime.combine(base_date, end_dt.time())

    # 循环生成 30 分钟间隔的时间点
    while slot_start <= slot_end:
        # 💡 核心修改：直接输出单时间点，例如 "13:30"
        time_str = slot_start.strftime("%H:%M")
        time_slot_array.append(time_str)

        # 每次递增 5 分钟
        slot_start += timedelta(minutes=5)

    return date_array, time_slot_array


if __name__ == '__main__':
    date_array, time_slot_array = gender_date_tiem('2026-05-25 09:00:00', '2026-06-09 12:00:00')
    print(date_array)