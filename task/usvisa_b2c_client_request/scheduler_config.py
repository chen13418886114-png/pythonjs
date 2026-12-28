'''账户轮询调度配置。

修改这个文件里的默认值即可调整调度策略；同名环境变量会覆盖这里的默认值。
'''

# 每个账户登录会话的有效期，单位：秒。默认 20 分钟。
ACCOUNT_SESSION_TTL_SECONDS = 20 * 60

# 同一时间允许保持在线并执行查询的账户数量。默认 2 个在线槽位。
ONLINE_ACCOUNT_LIMIT = 1

# 无主预热环境池：提前创建浏览器、独立代理并完成 Cloudflare 挑战，任务到达后整套领取。
# 预热环境不会提前登录任何账户；被领取或过期后，后台会异步补足到目标数量。
PREWARM_ENVIRONMENT_POOL_SIZE = 1
PREWARM_ENVIRONMENT_MAX_AGE_SECONDS = 6 * 60
PREWARM_ENVIRONMENT_HEALTH_CHECK_SECONDS = 30
# 每隔 60 秒刷新一次无主环境的登录入口；遇到挑战时完成挑战后再放回待用池。
PREWARM_ENVIRONMENT_KEEPALIVE_SECONDS = 60

# 可选的中心/签证类型分组配置。空字符串保持原来的全局调度模式。
# 配置后，每个最小叶子组可以用 online_account_limit 指定独立账号槽位数；
# 未填写时继承父分组，最外层未填写时使用全局 ONLINE_ACCOUNT_LIMIT。
# worker_start_stagger_minutes 表示同组 worker 首次启动的间隔分钟数。
# 示例：
# EXECUTION_GROUPS_JSON = '''[
#
#   {
#     "name": "广州",
#     "center": "广州",
#     "online_account_limit": 1,
#     "worker_start_stagger_minutes": 3,
#     "task_end_pause_minutes": 3,
#     "active_time_ranges": [
#       "06:00-23:50"
#     ]
#   }
# ]'''

#   {
#   "name": "武汉",
#   "center": "武汉",
#   "online_account_limit": 1,
#   "task_end_pause_minutes": 120,
#   "active_time_ranges": [
#     "09:00-17:00"
#   ]
# },
EXECUTION_GROUPS_JSON = '''[
  {
    "name": "上海",
    "center": "上海",
    "online_account_limit": 1,
    "task_end_pause_minutes": 120,
    "active_time_ranges": [
      "09:00-17:00"
    ]
  },

  {
    "name": "广州",
    "center": "广州",
    "online_account_limit": 1,
    "worker_start_stagger_minutes": 3,
    "task_end_pause_minutes": 10,
    "active_time_ranges": [
      "09:00-17:00"
    ]
  }
]'''
# EXECUTION_GROUPS_JSON = '''[
#
#     {
#     "name": "武汉",
#     "center": "武汉",
#     "online_account_limit": 1,
#     "task_end_pause_minutes": 120,
#     "active_time_ranges": [
#       "09:00-17:00"
#     ]
#   }
# ]'''
# task_end_pause_minutes 表示该 worker 的一个任务结束后，等待多少分钟再取下一个任务。
# 也可以使用 task_end_pause_seconds；子分组未填写时会继承父分组的暂停时间。
# worker_start_stagger_minutes 也可以改用 worker_start_stagger_seconds。
# EXECUTION_GROUPS_JSON = ""

# 当前账户有效期只剩多少秒时，后台提前登录下一个账户。默认 3 分钟。
NEXT_ACCOUNT_PRELOGIN_REMAINING_SECONDS = 3 * 60

# 每个活动账户两次日期查询之间的完整周期，单位：秒。默认 5 分钟。
# 多个在线账户会在这个周期内均匀错开，例如 2 个账户约每 2.5 分钟执行一个查询。
ACCOUNT_QUERY_INTERVAL_SECONDS = 6 * 60

# 每个账户完整查询周期的正负随机偏差，单位：秒。默认实际间隔为 290～310 秒。
ACCOUNT_QUERY_JITTER_SECONDS = 10

# 每个账户每天最多执行多少次日期查询；达到上限后当天不再登录该账户。
MAX_DAILY_QUERIES_PER_ACCOUNT = 12

# One account environment may query appointment dates at most this many times
# during its fixed login lifecycle. Reaching the limit rotates the environment
# early and pauses the account until the original lifecycle deadline.
MAX_QUERIES_PER_ACCOUNT_LIFECYCLE = 3

# 每次查询发现放位后，最多允许多少个不同账户进入登录/预约流程。
# 当前查询账户命中时优先占用一个名额；超出的命中账户保留在任务队列中。
MAX_MATCHED_BOOKING_ACCOUNTS_PER_RELEASE = 2

# 单个任务在浏览器或代理网络失败时，最多创建多少个全新的节点和浏览器环境。
# 全部失败后结束当前任务、删除环境，并把执行槽位交给下一个排队任务。
NETWORK_ROTATION_ATTEMPTS = 5

# 每天允许程序开始执行任务的小时，北京时间，包含 08:00。
ACTIVE_START_HOUR = 8

# 每天停止开始新任务的小时，北京时间；24 表示当天午夜 24:00。
ACTIVE_END_HOUR = 17

# 每日查询次数状态文件名；程序重启后仍会保留当天次数。
DAILY_QUERY_STATE_FILENAME = 'scheduler_daily_query_state.json'
