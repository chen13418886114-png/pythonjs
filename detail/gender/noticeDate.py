from datetime import datetime, timedelta

start_date = datetime(2025, 4, 23)
end_date = datetime(2025, 5, 10)
dateArr = []
current_date = start_date
while current_date <= end_date:
    dateArr.append(int(current_date.strftime("%Y%m%d")))
    current_date += timedelta(days=1)

print(dateArr)