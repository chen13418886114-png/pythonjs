<!-- source-of-truth: 本文件就是线索唯一真源。直接用 Edit 在「## 线索」下追加 bullet；task-note 也追加到这里。不要等「之后一起写」。 -->

# 线索

## 记录规则

- 发现一条可复用线索就**立即**追加一行，成本极低；未落盘的线索 = 任务中断后必须重新分析。
- 格式（置信度、切入点可选）：`- [置信度] 内容 {EP-00N}`
  例：`- [route-ready] cb 由 load.min.js 的 t() 生成，自定义 base64 表 {EP-002}`
- 置信度取值：provisional / route-ready / acceptance-ready / delivered。
- 只记高价值、可验证线索；低置信度噪音不要写。最终 report.md 由本文件渲染，不记录 = 交付物为空。

## 线索
- [provisional] 已按用户指定重新启动普通 Chrome，chrome-devtools MCP 已连接到 127.0.0.1:9222；登录入口当前停在 Cloudflare Turnstile 真人验证，后续由用户手工完成登录与业务操作。 {EP-001}
- [provisional] 最小网络观测完成：当前仅出现 Cloudflare challenge-platform 的验证 POST（HTTP 200），尚未进入站点业务接口；查询/预约请求必须等用户手工通过验证并登录后再捕获。 {EP-001}
- [provisional] 登录基线已确认：当前主页显示 QINGQUAN LU，签证地点 SHANGHAI（上海）、类别 B1/B2。主页导航接口为 GET /zh-CN/custom-actions/?route=/api/v1/navigation/link，applicationId 已从当前会话响应链获取；后续以 reqid 295 之后的新业务请求作为查询/预约捕获边界。 {EP-001}
- [provisional] 进入 schedule 页面后确认两条初始化接口：query-consular-posts，POST body=parameters(applicationId)，返回 SHANGHAI 及 postId；query-family-members-consular，POST body=parameters(primaryId,visaClass=all)，返回成员 ApplicationID/VisaClass。查询日期接口尚未触发，下一观测点为选择 SHANGHAI。 {EP-001}
- [provisional] 日期查询真实请求已捕获并返回 HTTP 200：get-family-consular-schedule-days，上海 ScheduleDays=[]。页面内联脚本进一步确认时间接口 get-family-consular-schedule-entries，以及提交接口 schedule-consular-appointments-for-family；Token 必须按日期响应→时间响应→提交逐段更新。纯 HTTP 客户端与3项固定向量测试已写入 task run 目录。浏览器 Cookie 直接移植到 curl_cffi 被 CF 403，最终运行需使用同一传输链生成的 protocol_session.json。 {EP-001}
- [provisional] 本轮捕获到非空完整链路：北京日期接口返回 2027-06 多个日期（day.ID=null）；点击 2027-06-30 后时间接口请求使用 primaryId/applications/postId=null、scheduleDayId=null、Date=2027-06-30T00:00:00.000Z 和第一阶段 Token，返回 Num 1..6 与第二阶段 Token。用户选择 08:15，页面最终 jsdata.Num=4、提交按钮启用。Python 客户端已按实测修正 UTC 毫秒格式、字符串 Num，并支持 --date/--time 精确选择；3项测试通过。 {EP-001}
- [provisional] 新流程捕获起点 reqid=2128。当前主页可选项：关闭当前申请开始新的申请、安排预约、管理申请、反馈/请求、信息；当前申请地点 BEIJING（北京），类别 B1/B2，Dependents=0。后续逐页记录所有选项、选中值和接口。 {EP-001}
- [acceptance-ready] Guangzhou schedule-day protocol confirmed: POST /api/v1/schedule-group/get-family-consular-schedule-days with postId a26af614-b0db-ec11-a7b4-001dd80234f6. Live request returned HTTP 403 cf-mitigated=challenge before business response. Client supports --month 2027-12 --latest.（验证：DevTools reqid 2938; unit tests 5/5；行动：Refresh protocol_session through protocol login, then rerun the Guangzhou month booking command.） {EP-001}
- [delivered] End-to-end Guangzhou booking API succeeded through authenticated browser transport: available days included 2027-12-27; entries were 08:00 Num=1 and 08:15 Num=2; submitted first entry 08:00. Server returned HTTP 200, AllScheduled=true, HasError=false, RedirectStub=appointment-confirmation/.（验证：DevTools reqid 3362 entries HTTP 200; reqid 3364 booking HTTP 200 AllScheduled=true；行动：Do not repeat submission; use appointment confirmation/manage appointment view for subsequent verification.） {EP-001}
- [provisional] 改约观测基线：首页导航接口 GET /zh-CN/custom-actions/?route=/api/v1/navigation/link，parameters 包含 applicationId=961f3766-bef2-f111-bda1-001dd801161f；页面提供 /zh-CN/schedule/?reschedule=true 入口。下一步捕获点击改约后的请求差异。 {EP-001}
- [provisional] 最小请求边界确认：navigation/link 响应 StageId=670130010，改约 Link 的 ElementId=reschedule_appointment、Href=/schedule/、QueryString=?reschedule=true。请求必须携带 applicationId，响应同时刷新 ppuid/负载均衡/等待室 Cookie。 {EP-001}
- [provisional] 改约首屏请求链已确认：页面 /zh-CN/schedule/?reschedule=true；先 GET single-family-schedule-page-views(parameters.PrimaryId)，再 POST query-consular-posts(parameters.applicationId)，成员接口改为 query-family-members-consular-reschedule(parameters.primaryId, visaClass=all)。首次预约使用 query-family-members-consular，改约专用 route 多 -reschedule 后缀。当前返回广州 postId=a26af614-b0db-ec11-a7b4-001dd80234f6，成员 ApplicationID=961f3766-bef2-f111-bda1-001dd801161f。 {EP-001}
- [provisional] 选择广州后的改约日期查询：route 仍为 get-family-consular-schedule-days，但 parameters.isReschedule 从首次预约的 false 变为 true；其余 primaryId/applications/postId/scheduleDayId/scheduleEntryId 结构相同。响应可用日期 2027-12-27，并返回后续查时间所需 Token。 {EP-001}
- [provisional] 改约日期点击后调用 /api/v1/schedule-group/get-family-consular-schedule-entries；请求携带 Date=2027-12-27T00:00:00.000Z、isReschedule=true 及上一响应 Token，返回 ScheduleEntries=[]，因此页面没有可选时间段。（验证：DevTools network reqid 390；影响：自然页面流程无法进入可提交状态；行动：保留请求结构，不发送最终改约）
- [provisional] 页面内联脚本确认最终改约路由为 /api/v1/schedule-group/reschedule-consular-appointments-for-family；选择时间后 Num=entry.value，最终提交前 Token 更新为时间段响应 Token，且成功获取时间段后删除 isReschedule 字段。未发送该请求。（验证：DevTools evaluate_script inspected loaded schedule page source；影响：已确定改约与首次预约的最终路由及关键载荷差异；行动：后续实现协议客户端时使用独立 reschedule 方法并设置 dry-run 保护）
- [provisional] 任务服务字段 applicationData.phone 约定为流程标记：1=首次预约，2=改约。改约复用现有调度客户端，仅切换成员查询路由、isReschedule 标记及最终提交路由。（验证：用户明确字段约定；已抓取两类页面路由差异；影响：无需新增任务接口，任务模型增加 is_reschedule 即可；行动：修改 task_runner.py 与 api_client.py 并添加测试）
- [provisional] [acceptance-ready] 恢复旧任务档案后确认：广州预约/改约请求链、请求体和成功响应均已保存；历史验证中，同一已认证浏览器传输上下文可成功查询日期并预约，而仅迁移浏览器 Cookie 到 curl_cffi 会被 Cloudflare 403。当前 main.py 的登录成功后查询仍返回 CloudflareChallenge，与该传输上下文切换问题一致。 {EP-001}
- [provisional] [acceptance-ready] 当前默认流程在 TgeBrowser 完成 CF 后转入 curl_cffi 做协议登录与业务查询；历史成功流程的日期、时间段和提交请求均在同一已认证浏览器内 fetch。修复边界确定为：协议登录结果仅同步业务 Cookie 到原 TgeBrowser，CF Cookie 保留浏览器当前值，schedule-days/entries/submit 全部通过该 TgeBrowser 的 CDP 页面执行。 {EP-001}
- [provisional] [acceptance-ready] 已将登录后的业务请求切回任务自己的 TgeBrowser 同源 fetch：协议登录仅注入非 Cloudflare 业务 Cookie，浏览器保留其 cf_clearance/指纹/代理；日期、时间段、首次预约与改约提交共用 BrowserApiClient；CloudflareChallenge 在原浏览器完成挑战后重试，连续失败或 CDP/代理网络异常由现有外层逻辑删除浏览器并轮换 IP。单元测试 56 项通过。 {EP-001}
- [provisional] [acceptance-ready] 最小 input-boundary diff 已完成：历史成功脚本与当前实现都在 BrowserApiClient._schedule_action 内由页面 fetch 发起 get-family-consular-schedule-days、get-family-consular-schedule-entries 和 schedule/reschedule-consular-appointments-for-family；当前 task_runner.query_task 与 booking 路径均已连接任务自身 TgeBrowser，不再把业务接口切换到 curl_cffi。 {EP-001}
- [provisional] [delivered] 2026-12-10 16:20:46+08:00 真实只读验收通过：第 5 个轮换环境完成 CF 与协议登录后，schedule_query_started 明确使用 transport=tgebrowser_fetch；广州改约日期接口返回 2027-12-20、2027-12-27，status=schedule_query_success。验收脚本只调用 process_task，未启动 scheduler、未调用 book_task_now、未发送预约提交。 {EP-001}
