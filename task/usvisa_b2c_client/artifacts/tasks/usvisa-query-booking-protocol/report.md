# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - workspace 根目录散落 22 个本任务产物（api_client.py, applications.py, authenticated_browser_whitelist.json, browser_login.py, camoufox_cf_login.py, cdp_client.py, cf_bootstrap.py, cf_bootstrap1.py, cf_session_whitelist_2.json, cf_session_whitelist.json, clash_vpn.py, client.py, fingerprint_browser.py, main.py, protocol_login.py, protocol_session_whitelist.json, protocol_session.json, schedule_days.py, session_bridge.py, task_runner.py, test_client.py, test_task_runner.py），违反红线2；请移入 artifacts/tasks/usvisa-query-booking-protocol/run/（脚本/样本）或 state/（中间数据），否则 task-close 会被门禁拦下。
> - run/ 下存在成品脚本（run/pure_browser_api_booking.py）但四段叙事中以下小节仍为空壳：主要算法说明 / 难点与对抗；请在 state/narrative.md 对应小节补全，task-close 将按 error 拦下。
<!-- snapshot-selfcheck:end -->






















## 任务摘要

- workspaceRoot: D:\pythonPj\task\usvisa_b2c_client
- taskLocalRoot: D:\pythonPj\task\usvisa_b2c_client\artifacts\tasks\usvisa-query-booking-protocol
- artifactTruthRoot: D:\pythonPj\task\usvisa_b2c_client\artifacts\tasks\usvisa-query-booking-protocol
- workspaceKind: external-workspace
- taskMode: 浏览器内可控复用
- fallbackMode: (none)
- deliverableTier: accepted-request
- primaryTopic: protocol
- secondaryTopics: challenge-orchestration
- claimLevel: delivered
- evidenceStatus: validated-delivery
- whyNotDeliveredYet: n/a
- acceptanceGap: 
- nextEvidenceGate:

## 当前阶段

- 当前阶段：`Close`
- 活跃切入点：

## 任务契约

- 目标: 将登录后的预约查询和提交统一到同一 TgeBrowser 浏览器传输上下文
- 不可退让约束: 浏览器指纹、代理、Cloudflare Cookie 与业务请求保持同一环境 | 验收阶段只读查询，不提交预约
- 当前交付层级: accepted-request
- 完成判据: 真实只读日期查询通过 | 日期、时间段、预约与改约提交使用浏览器同源 fetch | Cloudflare 与网络异常进入既定恢复分支 | 56 项单元测试通过
- 禁止冒充完成的替代态: 仅完成协议登录但未查询日期 | 仅通过单元测试但未执行真实只读查询 | 仅取得 Cloudflare clearance 但未进入业务接口 | 仅验证请求结构但未获得服务端有效日期响应

## 自动续跑决策

- 执行状态：`completed`
- 暂停类别: none
- 暂停原因: 
- 下一可执行动作：``

## 执行状态机

- 当前执行状态: Verify
- 主切入点: EP-001
- 主模式: 浏览器内可控复用
- 主专题: protocol
- 辅助专题: challenge-orchestration
- 当前微路线: protocol-login -> business-cookie-bridge -> tgebrowser-fetch -> challenge-refresh
- 当前实验类别: input-boundary-diff
- 当前轮次预算: 2
- 当前已消耗轮次: 0
- 当前停损条件: 同类路线连续两轮无新增高价值证据时必须 retrospective / pivot。
- deepDivePermit.active: false
- deepDivePermit.maxRounds: 0
- deepDivePermit.currentMicroRoute: (none)
- deepDivePermit.subgoal: (none)
- deepDivePermit.milestone: (none)
- deepDivePermit.exitCondition: (none)
- deepDivePermit.expectedHighValueEvidence: (none)

## 验收闭环

- claimLevel: delivered
- acceptanceGap: 
- nextEvidenceGate: 
- acceptancePath: 历史浏览器预约成功证据 + 当前 56 项测试 + 真实只读日期查询成功
- validators: generic-contract, request-accepted, api-call-example
- completionBlockedBy: 
- userRejectedApproaches: （无）

## 关键线索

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

## 下一步

-

## 产物路径

- report: report.md
- fixtures: run/fixtures.json
- task-contract: state/task-contract.md
- acceptance-checklist: state/acceptance-checklist.md
- fact-observations: state/fact-observations.json
- candidate-insights: state/candidate-insights.json
- route-state: state/route-state.json
- route-plan: state/route-plan.md
- clues: state/clues.md
- narrative: state/narrative.md
- progress: state/progress.md

## 切入点循环

- activeEntrypoints: 
- entrypointStatuses: EP-001:SUCCESS
- execution.nextEntrypointId: 
- execution.nextExecutableAction: 
- 候选切入点: EP-001
- 本轮实际验证的切入点: EP-001
- 为什么先试它: 复合场景先做中性分诊，避免一开始就把某个 topic 误当成唯一主线。
- 成功或失败的判据: 能明确缩窄主阻塞点，或激活下一条更高价值的切入点。 / 没有带来新的可执行分歧，且不能支持下一步判断。
- 切换理由 / 复盘:

## 逆向分析过程

> 以下还原链路节点由 `state/clues.md` / retrospectives 自动派生；
> 入口定位手法、为何先看该函数等叙事请在 `state/narrative.md` 的「## 逆向分析过程」补全。
- 【EP-001】已按用户指定重新启动普通 Chrome，chrome-devtools MCP 已连接到 127.0.0.1:9222；登录入口当前停在 Cloudflare Turnstile 真人验证，后续由用户手工完成登录与业务操作。
- 【EP-001】最小网络观测完成：当前仅出现 Cloudflare challenge-platform 的验证 POST（HTTP 200），尚未进入站点业务接口；查询/预约请求必须等用户手工通过验证并登录后再捕获。
- 【EP-001】登录基线已确认：当前主页显示 QINGQUAN LU，签证地点 SHANGHAI（上海）、类别 B1/B2。主页导航接口为 GET /zh-CN/custom-actions/?route=/api/v1/navigation/link，applicationId 已从当前会话响应链获取；后续以 reqid 295 之后的新业务请求作为查询/预约捕获边界。
- 【EP-001】进入 schedule 页面后确认两条初始化接口：query-consular-posts，POST body=parameters(applicationId)，返回 SHANGHAI 及 postId；query-family-members-consular，POST body=parameters(primaryId,visaClass=all)，返回成员 ApplicationID/VisaClass。查询日期接口尚未触发，下一观测点为选择 SHANGHAI。
- 【EP-001】日期查询真实请求已捕获并返回 HTTP 200：get-family-consular-schedule-days，上海 ScheduleDays=[]。页面内联脚本进一步确认时间接口 get-family-consular-schedule-entries，以及提交接口 schedule-consular-appointments-for-family；Token 必须按日期响应→时间响应→提交逐段更新。纯 HTTP 客户端与3项固定向量测试已写入 task run 目录。浏览器 Cookie 直接移植到 curl_cffi 被 CF 403，最终运行需使用同一传输链生成的 protocol_session.json。
- 【EP-001】本轮捕获到非空完整链路：北京日期接口返回 2027-06 多个日期（day.ID=null）；点击 2027-06-30 后时间接口请求使用 primaryId/applications/postId=null、scheduleDayId=null、Date=2027-06-30T00:00:00.000Z 和第一阶段 Token，返回 Num 1..6 与第二阶段 Token。用户选择 08:15，页面最终 jsdata.Num=4、提交按钮启用。Python 客户端已按实测修正 UTC 毫秒格式、字符串 Num，并支持 --date/--time 精确选择；3项测试通过。
- 【EP-001】新流程捕获起点 reqid=2128。当前主页可选项：关闭当前申请开始新的申请、安排预约、管理申请、反馈/请求、信息；当前申请地点 BEIJING（北京），类别 B1/B2，Dependents=0。后续逐页记录所有选项、选中值和接口。
- 【EP-001】Guangzhou schedule-day protocol confirmed: POST /api/v1/schedule-group/get-family-consular-schedule-days with postId a26af614-b0db-ec11-a7b4-001dd80234f6. Live request returned HTTP 403 cf-mitigated=challenge before business response. Client supports --month 2027-12 --latest.（验证：DevTools reqid 2938; unit tests 5/5；行动：Refresh protocol_session through protocol login, then rerun the Guangzhou month booking command.）
- 【EP-001】End-to-end Guangzhou booking API succeeded through authenticated browser transport: available days included 2027-12-27; entries were 08:00 Num=1 and 08:15 Num=2; submitted first entry 08:00. Server returned HTTP 200, AllScheduled=true, HasError=false, RedirectStub=appointment-confirmation/.（验证：DevTools reqid 3362 entries HTTP 200; reqid 3364 booking HTTP 200 AllScheduled=true；行动：Do not repeat submission; use appointment confirmation/manage appointment view for subsequent verification.）
- 【EP-001】改约观测基线：首页导航接口 GET /zh-CN/custom-actions/?route=/api/v1/navigation/link，parameters 包含 applicationId=961f3766-bef2-f111-bda1-001dd801161f；页面提供 /zh-CN/schedule/?reschedule=true 入口。下一步捕获点击改约后的请求差异。
- 【EP-001】最小请求边界确认：navigation/link 响应 StageId=670130010，改约 Link 的 ElementId=reschedule_appointment、Href=/schedule/、QueryString=?reschedule=true。请求必须携带 applicationId，响应同时刷新 ppuid/负载均衡/等待室 Cookie。
- 【EP-001】改约首屏请求链已确认：页面 /zh-CN/schedule/?reschedule=true；先 GET single-family-schedule-page-views(parameters.PrimaryId)，再 POST query-consular-posts(parameters.applicationId)，成员接口改为 query-family-members-consular-reschedule(parameters.primaryId, visaClass=all)。首次预约使用 query-family-members-consular，改约专用 route 多 -reschedule 后缀。当前返回广州 postId=a26af614-b0db-ec11-a7b4-001dd80234f6，成员 ApplicationID=961f3766-bef2-f111-bda1-001dd801161f。
- 【EP-001】选择广州后的改约日期查询：route 仍为 get-family-consular-schedule-days，但 parameters.isReschedule 从首次预约的 false 变为 true；其余 primaryId/applications/postId/scheduleDayId/scheduleEntryId 结构相同。响应可用日期 2027-12-27，并返回后续查时间所需 Token。
- 改约日期点击后调用 /api/v1/schedule-group/get-family-consular-schedule-entries；请求携带 Date=2027-12-27T00:00:00.000Z、isReschedule=true 及上一响应 Token，返回 ScheduleEntries=[]，因此页面没有可选时间段。（验证：DevTools network reqid 390；影响：自然页面流程无法进入可提交状态；行动：保留请求结构，不发送最终改约）
- 页面内联脚本确认最终改约路由为 /api/v1/schedule-group/reschedule-consular-appointments-for-family；选择时间后 Num=entry.value，最终提交前 Token 更新为时间段响应 Token，且成功获取时间段后删除 isReschedule 字段。未发送该请求。（验证：DevTools evaluate_script inspected loaded schedule page source；影响：已确定改约与首次预约的最终路由及关键载荷差异；行动：后续实现协议客户端时使用独立 reschedule 方法并设置 dry-run 保护）
- 任务服务字段 applicationData.phone 约定为流程标记：1=首次预约，2=改约。改约复用现有调度客户端，仅切换成员查询路由、isReschedule 标记及最终提交路由。（验证：用户明确字段约定；已抓取两类页面路由差异；影响：无需新增任务接口，任务模型增加 is_reschedule 即可；行动：修改 task_runner.py 与 api_client.py 并添加测试）
- 【EP-001】[acceptance-ready] 恢复旧任务档案后确认：广州预约/改约请求链、请求体和成功响应均已保存；历史验证中，同一已认证浏览器传输上下文可成功查询日期并预约，而仅迁移浏览器 Cookie 到 curl_cffi 会被 Cloudflare 403。当前 main.py 的登录成功后查询仍返回 CloudflareChallenge，与该传输上下文切换问题一致。
- 【EP-001】[acceptance-ready] 当前默认流程在 TgeBrowser 完成 CF 后转入 curl_cffi 做协议登录与业务查询；历史成功流程的日期、时间段和提交请求均在同一已认证浏览器内 fetch。修复边界确定为：协议登录结果仅同步业务 Cookie 到原 TgeBrowser，CF Cookie 保留浏览器当前值，schedule-days/entries/submit 全部通过该 TgeBrowser 的 CDP 页面执行。
- 【EP-001】[acceptance-ready] 已将登录后的业务请求切回任务自己的 TgeBrowser 同源 fetch：协议登录仅注入非 Cloudflare 业务 Cookie，浏览器保留其 cf_clearance/指纹/代理；日期、时间段、首次预约与改约提交共用 BrowserApiClient；CloudflareChallenge 在原浏览器完成挑战后重试，连续失败或 CDP/代理网络异常由现有外层逻辑删除浏览器并轮换 IP。单元测试 56 项通过。
- 【EP-001】[acceptance-ready] 最小 input-boundary diff 已完成：历史成功脚本与当前实现都在 BrowserApiClient._schedule_action 内由页面 fetch 发起 get-family-consular-schedule-days、get-family-consular-schedule-entries 和 schedule/reschedule-consular-appointments-for-family；当前 task_runner.query_task 与 booking 路径均已连接任务自身 TgeBrowser，不再把业务接口切换到 curl_cffi。
- 【EP-001】[delivered] 2026-12-10 16:20:46+08:00 真实只读验收通过：第 5 个轮换环境完成 CF 与协议登录后，schedule_query_started 明确使用 transport=tgebrowser_fetch；广州改约日期接口返回 2027-12-20、2027-12-27，status=schedule_query_success。验收脚本只调用 process_task，未启动 scheduler、未调用 book_task_now、未发送预约提交。

## 主要算法说明

> ⚠ 未沉淀主要算法说明（`state/narrative.md`「## 主要算法说明」为空）。
> 接手人只看 run/*.md 路径无法读懂算法；本段负责「知识浓缩」，须按下列骨架逐项写清并删除本告警：
- 算法家族与判定依据：（HMAC-SHA256 / AES-CBC / 魔改 MD5 / JSVMP 内联 等，写明判定证据）
- 输入清单：（每个输入字段 + 来源：请求参数 / 时间戳 / nonce / 设备指纹 / 会话态）
- 归一化规则：（canonical string 怎么拼：字段排序、分隔符、编码、大小写）
- 密钥材料：（key / iv / salt / nonce 来源与派生链：硬编码？动态下发？指纹派生？）
- 输出与 carrier：（算出来放进哪个 header / body 字段、编码方式）
- 真实样例：（一组脱敏的 输入 → 输出）
- 最小伪代码：（5~15 行可复现）
- 数据流图：（文本版即可，如 `ts+nonce+body → sort → canonical → HMAC(key) → base64 → X-Sign`）

## 难点与对抗

> ⚠ 未沉淀难点与对抗（`state/narrative.md`「## 难点与对抗」为空，无 retrospective 可派生）。
> 本段要求复盘「卡哪 → 怎么破 → 对抗什么」，按下列骨架写清并删除本告警：
- 保护清单：（反调试 / anti-tamper / 补环境 drift / 复合保护层 等命中项）
- 每个卡点的突破手法 + 验证：（卡点 → 突破方法 → 如何验证已突破）
- 残余风险：（仍未对抗 / 仅部分绕过 / 可能失效的点）

## 调用示例

- 成品脚本: run/pure_browser_api_booking.py
- 依赖与安装命令: （待补：如 pip install / npm i）
- 完整运行命令: node run/local-repro-example.js
- 样例输入: ⚠ 待补（脱敏）
- 预期输出片段: 历史浏览器预约成功证据 + 当前 56 项测试 + 真实只读日期查询成功
- API 调用示例: run/web-replay.js

## 本地复现交付

- 本地算法实现: run/pure_browser_api_booking.py
- 调用示例: run/local-repro-example.js
- API 调用示例: run/web-replay.js
- 运行命令: node run/local-repro-example.js
- 样例输入: 
- 输出 / 响应摘要: 历史浏览器预约成功证据 + 当前 56 项测试 + 真实只读日期查询成功

