# TLScontact France API client

运行入口：`python pure_http_tlscontact.py`（调度常驻，约 30 秒一轮）。

## 与 US 对齐后的流程

1. **TgeBrowser 页面只维护 Cloudflare 挑战**：每个账户独占 Mihomo 独立代理、TgeBrowser 环境和 CDP 端口；同账户复用同一浏览器环境，不再另启本地 Chrome。`TLS_ENVIRONMENT_MODE=tgebrowser_clash` 下从 `usvisa_b2c_client` 复用 `clash_vpn.ClashVpnManager`（直接调用 `D:\soft\Clash Verge\verge-mihomo.exe` 为每账户拉起独立 Mihomo 进程）与 `TgeBrowserClient`。启动前自动加载本目录 `.env`，未配置时继承 `usvisa_b2c_client/.env` 的 `CLASH_*` / `TGEBROWSER_*` 凭据。
   - **订阅自动发现与全节点池**：自动读取 Clash Verge `profiles.yaml` 中**全部已有订阅**，对每个订阅展开覆盖全部可用叶子节点所需的代理组，交错合并进同一个节点池（当前环境 10 个订阅/代理组、669 个可用节点）；同名订阅自动生成唯一 provider 名避免节点租约冲突；同一订阅文件内重复节点去重。每 `TLS_CLASH_SUBSCRIPTIONS_REFRESH_SECONDS`（默认 60 秒）自动重载订阅，节点池签名变化时游标从头开始，新增或更新的订阅立即生效。
2. **业务全部走 curl_cffi**：Keycloak 登录、预约页 SSR 时段查询、Next.js Server Action 预约/付款初始化、Fliggy 二维码，全部由 `TLSContactHTTP` 发起，浏览器不代发业务请求。
3. **请求头与浏览器身份一致**：从浏览器导出全量 Cookie 与主文档身份头（`User-Agent`、`Accept-Language`、`Sec-CH-UA*`、`Sec-Fetch-*` 等），清空 curl_cffi 默认头后原样镜像；`impersonate` 按浏览器主版本自动匹配（如 Chrome 145 → `chrome145`），DNS 由代理解析，不再硬编码 IP。
4. **CF 刷新不破坏登录态**：每 8 分钟刷新一次当前账户的 CF 状态，只替换 `cf_clearance`/`__cf*` Cookie 并同步身份头，保留 `tls_auth`/`tls_id` 登录态和 20 分钟生命周期起点。
5. **账户级生命周期与限额**（与 US 一致）：
   - 登录态复用 20 分钟（`TLS_LOGIN_TTL`，默认 1200 秒）；
   - 每个账户在 20 分钟生命周期内最多 **3 次成功日期查询**（`TLS_MAX_LIFECYCLE_QUERIES`），失败重试不计入；
   - 每个账户每天最多 12 次查询（`TLS_MAX_DAILY_QUERIES`），跨日自动重置；
   - 销毁浏览器环境不清零生命周期计数，避免绕过上限；
   - 登录/查询失败后按 `TLS_LOGIN_FAILURE_PAUSE`（默认 10 分钟）冷却该账户；
   - 查到位置后的时段联动按 `(来源任务, 候选记录)` 去重，403 重试不会重复暂停/拉起同一批任务；
   - `TLS_ACTIVE_START_HOUR` / `TLS_ACTIVE_END_HOUR` 控制允许启动新任务的时段（默认 08:00-17:00，北京时间）；
   - `TLS_QUERY_INTERVAL`（默认 360 秒）控制同一账户两次成功查询的最小间隔，`TLS_QUERY_JITTER`（默认 10 秒）为随机偏差；失败重试不计入；
   - `TLS_PRELOGIN_REMAINING`（默认 180 秒）：生命周期剩余不足该值时不再启动接近过期的登录态，等待新 20 分钟窗口；
   - `TLS_ONLINE_ACCOUNT_LIMIT`（默认 2）作为全局并发上限，强制限制所有分组同时执行的账户总数；
   - `TLS_EXECUTION_GROUPS_JSON` 中每个分组的 `active_time_ranges`（如 `08:00-17:00`，支持跨零点）现在真正生效，不在时段内的分组会跳过。
6. **中心路由**：按任务 `center` 字段自动映射到预约 URL 的 `vac`（`广州`/`guangzhou`/`cnGZU2fr` → `cnGZU2fr`，`深圳`/`shenzhen`/`cnSZX2fr` → `cnSZX2fr`，其他合法 `cnXXNfr` 原样使用，未知默认 `cnSZX2fr`）；查询、Prime 服务、预约、付款二维码全链路一致。
7. **超时与服务器地址**：业务请求统一 `TLS_BUSINESS_TIMEOUT=60` 秒（`TLS_BUSINESS_TRANSPORT=curl_cffi`），登录/查询/预约/付款全部生效；业务服务器回调仍使用 `TLS_REQUEST_TIMEOUT`（默认 30 秒）。业务服务器地址可通过 `TLS_SERVER_BASE_URL` 覆盖（默认 `http://47.113.118.10`）。
8. **执行组任务批次**（与 US 的 `batch_tasks` / `ExecutionGroup` 一致）：`fetch_complete_task_batch()` 取完整批次——接口返回多条记录时一次完成，旧的单条模式按重复 ID 判定结束（`TLS_TASK_BATCH_FETCH_LIMIT` 默认 20 次上限）；每条记录经 `execution_group_for_task()` 路由到 `TLS_EXECUTION_GROUPS_JSON` 的执行组。批次常驻内存并跨轮复用，仅在批次耗尽时重新取批。预约成功（`_COMPLETED_RECORD_IDS` 落定）立即由 `remove_task_from_collection()` 把该任务从**当前执行组数组**删除，写入 `_SUCCESSFUL_BOOKING_TASK_IDS`；服务端状态尚未更新、重新拉回该记录时打印 `task_fetch_skipped_locally_booked` 跳过，避免重复预约。组数组耗尽后由 `refill_execution_group_task_arrays()` 按组 `replace_exhausted_group_array` / `supplement_group_array`，整批清空后 `restart_scheduler_with_remaining_tasks` 从头重建。

状态持久化在 `run/task-environments/`：

- `account_lifecycles/<账户hash>.json`：20 分钟窗口起点与查询次数；
- `scheduler_daily_query_state.json`：按日查询计数；
- `account_cooldowns.json`：账户失败冷却。

## 与 US 的差异（TLS 站点特有）

TLScontact 的预约与付款 Server Action 需要一次性 `riskRequestToken` 与 `g-recaptcha-response`。纯 HTTP 生成的 risk token 目前会被服务端风控拒绝，因此这两个短效 token 仍由该账户已通过 CF 的浏览器上下文即时生成（只生成 token，**不代发任何登录/查询/预约业务请求**）；也可通过 `TLS_RISK_TOKEN`、`TLS_BOOK_CAPTCHA`、`TLS_PAYMENT_CAPTCHA` 环境变量注入。登录表单的 `g-recaptcha-response` 为空，登录本身完全由 curl_cffi 完成。

## 代理设置

- 默认：从 `TLS_PROXY_API_URL` 或 Clash 订阅池为每个账户取独立代理；
- 固定代理：`TLS_PROXY=http://HOST:PORT`；
- 直连：`TLS_PROXY_MODE=direct`；
- 轮换上限：`TLS_CF_PROXY_ATTEMPTS`、`TLS_CF_WAIT_SECONDS`。

## 安装

```powershell
python -m pip install -r requirements.txt
```

## 法国任务字段映射

- `applicationSurname1`：TLScontact 账户邮箱；
- `applicationName1`：TLScontact 密码；
- `bookDatetimeStart` / `bookDatetimeEnd`：生成候选日期与 15 分钟时间数组；
- `createBy`：选择企业微信 webhook。

登录响应会扫描全部 group ID：多于 1 个时发企业微信告警并取第一个；0 个时报告账户过期或无申请组。预约成功后立即回写业务状态，再生成付款二维码；二维码上传后补充 `download` 与 `payUrl`，并发送企业微信图片和文本。

## 离线验证

```powershell
python test_scheduler.py
python test_client.py
```
