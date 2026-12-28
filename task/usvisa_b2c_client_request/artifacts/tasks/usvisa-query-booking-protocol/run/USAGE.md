# 查询与预约协议客户端

先通过项目已有的协议登录生成 `protocol_session.json`：

```powershell
python main.py
```

查询上海可预约日期：

```powershell
python artifacts/tasks/usvisa-query-booking-protocol/run/pure_usvisa_schedule.py --post "SHANGHAI (上海)"
```

代码调用：

```python
from pure_usvisa_schedule import UsVisaScheduleClient

client = UsVisaScheduleClient()
client.import_session("protocol_session.json")
context = client.context("SHANGHAI (上海)")
days = client.query_days(context)

if days["days"]:
    day = days["days"][0]
    entries = client.query_entries(context, day, days["token"])
    if entries["entries"]:
        result = client.book(
            context, day, entries["entries"][0], entries["token"], confirm=True
        )
```

查询指定日期的时间段：

```powershell
python artifacts/tasks/usvisa-query-booking-protocol/run/pure_usvisa_schedule.py --post "BEIJING (北京)" --date 2027-06-30
```

提交指定日期和时间：

```powershell
python artifacts/tasks/usvisa-query-booking-protocol/run/pure_usvisa_schedule.py --post "BEIJING (北京)" --date 2027-06-30 --time 08:15 --book --confirm
```

`Token` 会逐段更新：日期查询返回的 Token 用于时间查询，时间查询返回的新 Token 用于预约提交。
