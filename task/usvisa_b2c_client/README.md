# US Visa browser login and API client

## Task mode

`main.py` polls `http://47.113.118.10/us/us/getONe1` for pending US records.
It maps `surname` to the username, `given_name` to the password, `center` to
the consular post, and security answers from `sex`, `passport_number`, and
`id_card`. Business, tourism, and family-visit records share the B1/B2 flow.

```powershell
python main.py --fetch-only --once
python main.py --once
python main.py
```

### Business transport

By default (`USVISA_BUSINESS_TRANSPORT=curl_cffi`), the TgeBrowser page only
maintains the Cloudflare challenge. Its `cf_clearance` cookies and browser
identity are merged into the account's `protocol_session.json` while login,
date queries, entries, and appointment submission all run as `curl_cffi` HTTP
requests through the same account proxy. Set
`USVISA_BUSINESS_TRANSPORT=fetch` to fall back to the legacy in-page `fetch`
transport. `USVISA_BUSINESS_TIMEOUT` (default 60s) controls the HTTP timeout.

### Multiple Clash subscriptions

The scheduler discovers remote subscriptions automatically from Clash Verge's
`profiles.yaml` (`%APPDATA%\io.github.clash-verge-rev.clash-verge-rev\profiles.yaml`),
resolving each active `type: remote` entry to its current YAML file and selector
group. Refreshing a subscription or changing its random filename needs no `.env`
change. Duplicate profiles with identical YAML contents are skipped.

```env
# Optional: exclude by subscription name or proxy group (comma/semicolon or JSON array)
CLASH_SUBSCRIPTIONS_EXCLUDE=良心云
```

To use a non-default Clash Verge index, set `CLASH_VERGE_PROFILES_YAML`.
`CLASH_SUBSCRIPTIONS_JSON` remains available as an explicit override (it also
honors `CLASH_SUBSCRIPTIONS_EXCLUDE`); leaving both empty enables discovery.

```env
CLASH_SUBSCRIPTIONS_JSON=[{"name":"速鹰","config":"C:/path/Suying.yaml","group":"速鹰666"},{"name":"西游云","config":"C:/path/Xiyou.yaml","group":"西游云"}]
```

Subscription nodes are interleaved in discovered order. Every live account keeps
a dedicated Mihomo process, local port, provider, node, and exit IP until its
account environment expires.

Continuous mode polls every 30 seconds. Every task execution obtains a fresh
proxy and creates a new TgeBrowser fingerprint environment. Cloudflare bootstrap,
protocol login, and schedule queries keep the same proxy and browser identity for
the lifetime of that task. The environment is stopped and permanently deleted in
a `finally` cleanup when the task succeeds or raises an error, so environments do
not accumulate in TgeBrowser. Run `protocol_login.py` directly for the previous
single-account login flow.

Configure the local TgeBrowser API in `.env`:

Select the network source with one switch:

```dotenv
USVISA_NETWORK_MODE=clash_vpn

# Or use TgeBrowser -> Proxy -> Own proxies
USVISA_NETWORK_MODE=tgebrowser_proxy
TGEBROWSER_PROXY_INDEXES=1673
```

For concurrent accounts, list separate proxy numbers, for example
`TGEBROWSER_PROXY_INDEXES=1673,1672`.

The `tgebrowser_proxy` mode is chained automatically: each account receives a
dedicated local Mihomo port, the UDeal/TgeBrowser upstream connection is dialed
through that account's VPN node, and both browser bootstrap and protocol login
use the same local endpoint.

Select the login implementation independently:

```dotenv
# B2C login through HTTP requests after browser Cloudflare bootstrap
USVISA_LOGIN_MODE=protocol

# Fill the B2C form inside the account's TgeBrowser, then export cookies
USVISA_LOGIN_MODE=browser
```

```text
TGEBROWSER_API_URL=http://127.0.0.1:50326
TGEBROWSER_TOKEN=YOUR_TGEBROWSER_API_TOKEN
```

Select the Cloudflare handoff mode with `USVISA_CF_MODE`:

- `browser`: attach Patchright to the task-owned TgeBrowser environment over CDP.
- `external`: import `external_cf_result.json` from the account environment.

The external handoff file must include `status: 1`, the exact account `proxy`,
`user_agent`, and `data.cookies` containing `cf_clearance`. The importer rejects
results created with a different proxy.

## Project map

- `main.py`: default entrypoint for task polling, login, and schedule queries.
- `task_runner.py`: task API mapping, account session reuse, and query scheduler.
- `scheduler_config.py`: 单账户轮换、预登录、执行时段和每日查询上限配置。

## 当前账户调度策略

- `getONe1` 每次只返回一条记录时，程序会在执行前连续收集，直到出现重复 `task_id`、空结果或达到 `USVISA_TASK_BATCH_FETCH_LIMIT`，再用收集到的全部记录生成固定任务数组。
- 固定任务数组生成后，运行期间不再把服务器记录合并进当前批次。
- 每个任务在开始日期查询或共享日期预约前，先按 `task_id` 加入本批次的已执行任务数组；同一 `task_id` 再次出现时直接跳过。
- 当前任务优先匹配自己的日期范围；命中后直接复用本次查询产生的日期上下文查询时间段并预约。随后再匹配固定任务数组中的其他任务，其他命中任务分别创建异步预约任务；已有有效登录会话时直接复用，否则完成登录后预约。
- 当前固定数组中的任务全部执行或登记完成后，清空本批次已执行数组，重新请求任务接口并生成下一批。
- 查询账户发现可用日期时，先从固定任务数组过滤出相同中心且相同签证类型的候选子数组，再只对候选子数组执行精确日期匹配；不同中心或不同签证类型的任务不会进入日期匹配和预约流程。
- 冷却只绑定对应账户；当当前批次剩余账户都在冷却时，程序释放该批次并按 `USVISA_POLL_INTERVAL` 继续拉取任务。接口再次返回冷却账户时会继续跳过，新出现的其他账户可立即进入执行队列。
- 任务预约成功并完成服务器两个状态字段更新后，会立即按 `task_id` 从当前内存任务集合删除，并重建剩余任务列表，避免同一批次重复预约。
- 默认同时维护两个活动账户执行日期查询，其他账户排队；`USVISA_ONLINE_ACCOUNT_LIMIT` 可调整在线槽位数量。
- 同一任务在一个固定批次内只执行一次；下一批再次拉到该任务时，可以复用仍在有效期内的登录会话和账户环境。
- 每个账户从占用在线槽位开始最多运行 20 分钟；CF、登录和日期查询都计入本轮。到期会删除该账户的浏览器和代理环境，并默认暂停 10 分钟后才允许同一账号创建新环境（`USVISA_ACCOUNT_RECYCLE_PAUSE`）。
- 在线槽位会在完整查询周期内均匀错开；整体查询间隔约为 `完整周期 ÷ 在线账户数`。例如 2 个在线账户时约每 2.5 分钟查询一个账户。
- 登录会话只剩 3 分钟时，后台只为下一个账户完成登录，不提前查询日期。
- 当前账户会话过期后，切换到已预登录的下一个账户。
- 每个账户每天最多查询 14 次，达到上限后当天不再为该账户发起登录。
- 每天仅在北京时间 08:00（含）到 24:00（不含）之间开始新任务。
- 每日查询次数保存在 `task_environments/scheduler_daily_query_state.json`，重启不会清零。
- 预约类型由任务明确指定：`applicationData.phone=1` 为新预约，`phone=2` 为改约；系统只调用对应的一条成员接口，不再自动探测或回退另一类型。
- 领馆不再通过 `query-consular-posts` 查询。广州和北京使用内置固定 `postId`，其他中心通过 `USVISA_CONSULAR_POSTS_JSON` 配置。
- 仅在 `get-family-consular-schedule-days` 日期列表接口前等待 3 秒，可用 `USVISA_DATE_QUERY_DELAY` 调整；时间段查询和预约/改约提交保持原来的即时流程。
- 默认值在 `scheduler_config.py` 中，并可使用 `.env.example` 中的同名环境变量覆盖。
- 位置/日期查询结果发送到 `USVISA_WECHAT_QUERY_WEBHOOK` 的条件：按「领馆中心 + 签证类型 + 预约类型(新预约/改约) + 申请人数」分组，**只有该分组最早的可预约日期发生变化（含首次查询、从有到无位置、从无到有）才推送**；消息包含查询账户、申请人 `full_name`、领馆位置、最早可预约日期、上次通知的最早日期和可预约日期。日期未变化时打印 `wechat_query_notification_skipped` 日志而不发消息。各分组上次成功通知的最早日期持久化在 `task_environments/query_notification_state.json`，进程重启不会重复刷屏；通知发送失败不会更新该基线，下一次查询会重试。账户资料页、无有效申请等账户状态类结果不参与日期变化判定。
- 命中任务目标日期、预约成功和账户 HTTP 429 会发送到 `USVISA_WECHAT_ALERT_WEBHOOK`；429 消息包含账户、申请人、任务、发生阶段、识别出的预约类型、出口 IP、Retry-After 和系统冷却截止时间。
- 企业微信通知失败只会输出 `wechat_notification_failed` 日志，不会中断查询、换号或预约流程。
- `fingerprint_browser.py`: disposable TgeBrowser create/start/stop/delete lifecycle.
- `protocol_login.py`: imports the Cloudflare bootstrap state and runs B2C login.
- `client.py`: Azure AD B2C request state machine and security-question mapping.
- `cf_bootstrap.py`: obtains a browser session before protocol login.
- `api_client.py`: authenticated navigation, application management, and schedule APIs.
- `browser_login.py`: legacy CDP form-filling path used for comparison and diagnosis.
- `camoufox_cf_login.py`: experimental proxy/Camoufox challenge bootstrap path.
- `cdp_client.py`: minimal local Chrome DevTools Protocol client.
- `applications.py` and `schedule_days.py`: small task-specific entrypoints.
- `artifacts/tasks/usvisa-query-booking-protocol/run/`: standalone query/booking clients and tests.

This project uses a normal Chrome window as a local authentication proxy. Chrome exposes CDP on local port `9222`; Python reuses the browser TLS identity, Client Hints, Cloudflare cookies, and application login cookies.

## 1. Bootstrap Cloudflare

```powershell
cd D:\pythonPj\task\usvisa_b2c_client
python -m pip install -r requirements.txt
python cf_bootstrap.py
```

Complete the Cloudflare check manually in the opened Chrome window. A successful bootstrap writes local session metadata to `cf_session.json`. The file contains sensitive cookies and is ignored by Git.

## 2. Log in through HTTP protocol

```powershell
$env:USVISA_USERNAME='USERNAME'
$env:USVISA_PASSWORD='PASSWORD'
$env:USVISA_ANSWERS_JSON='{"QUESTION_1":"ANSWER_1","QUESTION_2":"ANSWER_2","QUESTION_3":"ANSWER_3"}'
python main.py
```

`main.py` does not fill browser forms. It imports the CF bootstrap cookies, starts a fresh B2C transaction through HTTP, submits the password and security answers to `SelfAsserted`, confirms each B2C stage, and posts the final callback to the application. The resulting HTTP session is written to `protocol_session.json`.

## 3. Call an authenticated API

```powershell
python api_client.py
```

The included example calls:

```text
GET /zh-CN/custom-actions/
route=/api/v1/navigation/link
parameters={"applicationId":"CURRENT_APPLICATION_ID"}
```

The default API client reads `protocol_session.json` and sends HTTP requests with `curl_cffi` Chrome impersonation. Use `--browser` only when explicitly testing the legacy browser-session path.

## Runtime dependencies

- Cloudflare: `cf_clearance`, `__cf_bm`, `_cfuvid`, and sometimes `__cfwaitingroom`
- Application identity: `.AspNet.ApplicationCookie`
- Session and routing: `ASP.NET_SessionId`, `ppuid`, `ARRAffinity*`, `ASLBSA*`
- Dynamic business parameter: the current `applicationId`
- Request shape: the same browser UA, same-site Referer, and `X-Requested-With: XMLHttpRequest`

The B2C `state`, `nonce`, CSRF value, and `tx` belong to one login transaction and should be regenerated for each login.
