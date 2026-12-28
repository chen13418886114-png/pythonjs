# 逆向报告

## 任务摘要

- workspaceRoot: D:\pythonPj\task
- taskLocalRoot: D:\pythonPj\task\artifacts\tasks\helan-workflow-integration
- artifactTruthRoot: D:\pythonPj\task\artifacts\tasks\helan-workflow-integration
- workspaceKind: external-workspace
- taskMode: 本地复现 / Port
- fallbackMode: (none)
- deliverableTier: local-reproduction
- primaryTopic: protocol
- secondaryTopics: framework-runtime, session
- claimLevel: delivered
- evidenceStatus: validated-delivery
- whyNotDeliveredYet: n/a
- acceptanceGap: 
- nextEvidenceGate:

## 当前阶段

- 当前阶段：`Close`
- 收尾状态：`completed`
- 已完成 `closeout`。

## 任务契约

- 目标: 将 helanFromInline.py 重构为荷兰 TLScontact 协议状态机，加入邮箱 OTP 收取，完成注册回填、全员表格判断、预约、PDF 上传和状态 3 回写。
- 不可退让约束: 保持原文件字节不变 | TLScontact 站点操作用协议请求封装，不用 UI 点击作为主交付 | 验证码邮箱通过账号池与 IMAP 协议读取，保留主机、端口、登录用户、目录、超时等参数 | 仅预约成功后写 bookStatue=3 | 产出修改、补丁、验证、回滚四角色
- 当前交付层级: local-reproduction
- 完成判据: verify-once.mjs exit 0 | DIFF_FILE reconstructs MODIFIED_FILE | ROLLBACK restores original SHA256 | deterministic self-test covers registration/login IMAP OTP with zero live TLScontact calls
- 禁止冒充完成的替代态: syntax compile only | unverified request template

## 自动续跑决策

- 执行状态：`completed`
- 暂停类别：`none`
- 暂停原因：无
- 下一可执行动作：`closeout 已完成，无需继续执行。`

## 执行状态机

- 当前执行状态: Port
- 主切入点: EP-001
- 主模式: 本地复现 / Port
- 主专题: protocol
- 辅助专题: framework-runtime, session
- 当前微路线: next-server-action-plus-imap-otp-state-machine
- 当前实验类别: offline-deterministic-verified-transaction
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
- acceptancePath: offline deterministic protocol, IMAP OTP, patch reconstruction and rollback verification
- validators: run/verify-once.mjs, run/VERIFICATION.txt
- completionBlockedBy: 
- userRejectedApproaches: （无）

## 关键线索

- [provisional] 已确认当前目标是桌面脚本 helanFromInline.py；现有站点层已有注册/填表浏览器流程，但服务器层只覆盖取记录和部分状态写回，缺少预约、预约信生成上传、状态3闭环。下一刀切在脚本的成功分支与服务器桥接层。 {EP-001}
- [provisional] 已将原页面脚本替换为独立协议副本：动态发现 Next-Action，注册 OTP 仅在观察到 _auth_session 后回填 bookEmail；申请人字段、预约 slot/pay_later 参数显式保留；PDF 由用户保存后按申请人姓名+预约日期重命名上传，最后回写 bookStatue=3/bookStatueOpear=3。verify-once 已验证补丁重建和回滚哈希，真实 TLScontact 调用数为 0。 {EP-001}

## 下一步

- `closeout` 已完成，无需继续执行。
- 若需继续深挖，请另开新路线或新任务。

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

- activeEntrypoints: EP-002
- entrypointStatuses: EP-001:SUCCESS | EP-002:PROBING
- execution.nextEntrypointId: EP-002
- execution.nextExecutableAction: 运行 node run/verify-once.mjs，再执行 task-close。
- 候选切入点: EP-001, EP-002
- 本轮实际验证的切入点: EP-002
- 为什么先试它: 最新代码、自测、补丁和回滚证据已经齐备。
- 成功或失败的判据: verify-once、task-close、assert-can-reply 全部退出 0。 / 任一正式门禁输出具体缺失项。
- 切换理由 / 复盘:

## 逆向分析过程

- 从用户指定脚本定位到两个“全员表格完成后直接返回”的分支，并确认原文件只有取记录、邮箱回填和页面填表，没有预约信上传与状态 3 闭环。
- 复用已确认的 TLScontact Server Action 协议：注册、登录、申请人、保险、预约和 pay_later；action ID 改为从当前页面脚本动态发现，避免固化旧构建值。
- 将桌面原文件保留为基线，在任务目录生成协议版修改副本、统一补丁、验证记录和回滚脚本；未覆盖桌面文件。
- 用全模拟 HTTP 会话验证状态分支、multipart Action 参数、PDF 重命名上传和最终字段回写；验证过程未调用真实 TLScontact 或业务服务器。
- 从用户提供的 Roundcube 收件箱 HTML 确认 TLS 验证码邮件发件人为 `noreply@tlscontact.com`、主题为 `TLScontact - One Time Password`；复用原代理的邮箱账号池与 IMAP 思路，将收码改为协议轮询而非页面点击。

## 主要算法说明

- 输入：服务端记录、issuer、当前路由 `Next-Router-State-Tree`、OTP/CAPTCHA/risk token、申请人动态字段、当前可用 `appointment-slot`、人工保存的预约 PDF。
- 状态机：无 `bookEmail` → 注册并验证 `_auth_session` 后回填；有邮箱 → 比较 expected/completed/submitted applicant 数量；全员提交后预约；已预约后处理 PDF。
- 协议传输：已与 TLS 法国架构对齐——TgeBrowser 页面只维护 Cloudflare 挑战，每账户独占 verge-mihomo 独立代理；业务会话为 `curl_cffi.Session(impersonate=chrome145)`，全量镜像 CDP 捕获的浏览器主文档身份头与 Cookie，CF 刷新仅合并 CF Cookie 并保留 `_auth_session`；GET 当前 route 和脚本 → 解析 `createServerReference` 的 action ID（带缓存）→ multipart/form-data POST，附 `Accept: text/x-component`、`Next-Action`、`Next-Router-State-Tree`、`Origin`、`Referer`、`Sec-Fetch-*`。
- 执行组任务批次（US / TLS 法国同构）：`ServerBridge.fetch_pending_records()` 支持接口一次返回多条记录；`fetch_complete_task_batch()` 取完整批次（多条即完成，旧单条模式按重复 ID 判定结束，`HELAN_TASK_BATCH_FETCH_LIMIT` 默认 20），按 `HELAN_EXECUTION_GROUPS_JSON` 路由到执行组，批次常驻内存跨轮复用。状态 3 闭环（或 `HELAN_REMOVE_ON_BOOK=1` 时预约受理）后由 `remove_task_from_collection()` 把任务从当前组数组删除，`_SUCCESSFUL_BOOKING_TASK_IDS` 跨轮去重重新拉回的记录；组数组耗尽走 `replace_exhausted_group_array` 补充，整批清空后重建批次。每组独立 `active_time_ranges`、在线账户上限、worker 错峰与任务结束暂停。
- 申请人映射：服务器 `fraN/applicationSurnameN/applicationNameN/sexN/passwordN/phoneN` 映射到 `_1_f_cai`、姓名、性别、护照号、手机号等 TLS 字段；日期和枚举保留为显式参数。
- 成功事务：确认预约成功 → PDF 改名为“所有申请人姓名_预约日期.pdf” → `/common/upload` → `/auto/auto/edit` 回写 `bookStatue=3`、`bookStatueOpear=3`、`officeTime`、`download`、`visaTextStatus=预约成功`。
- 邮箱验证码：`/account/account/getOne` 返回 `account/password` 及可选 IMAP 参数 → 只读扫描 `INBOX/Junk/Spam` → 按收件人、TLScontact 发件人和 One Time Password 主题过滤 → 从文本/HTML 提取 6 位码 → 调用注册或登录验证 Action。

## 难点与对抗

- action ID 会随前端部署变化，因此不使用观察期内的固定十六进制 ID，而在每个路由的当前脚本中重新发现。
- 路由状态、动态申请人 schema、OTP、CAPTCHA 和 slot 都属于会话输入；脚本以强制参数保留，缺少时显式报错，不猜测旧值。
- 最终页没有独立 PDF 下载接口，已确认是浏览器打印；协议编排接收用户保存的 PDF 文件，只负责确定性改名、上传和状态事务。
- 离线测试只证明代码分支和请求构造；真实 OTP、动态表单、可用时段和预约结果仍由运行时输入决定，验证记录明确标注 `live_tlscontact_calls=0`。
- 收件箱列表页只包含邮件标题，正文由 iframe 延迟加载，因此不从附件猜测真实验证码；验证器使用合成 6 位码固定测试提取规则，并将 `timeout/interval/imapHost/loginUser/folders/ssl` 保留为运行参数。

## 调用示例

- 成品脚本: run/pure-helan-workflow.py（与 run/helanFromInline.modified.py 字节一致）
- 依赖与安装命令: `pip install curl_cffi requests websocket-client pyyaml`
- 完整运行命令: `python run/helanFromInline.modified.py`（常驻调度）；`cycle` 跑一轮；`self-test` / `fetch` / `otp` 为离线与单项命令
- 运行时输入: 设置 `HELAN_RUNTIME_INPUTS` 或 `HELAN_RUNTIME_INPUTS_FILE`，按记录 id / `default` 提供 `router_state`、`captcha_token`、`appointment_slot`、`pdf_path` 等当前会话参数，缺少即显式报错
- 配置: `run/helan_scheduler_config.py` 自动加载本目录 `.env` 并继承 `usvisa_b2c_client/.env` 的 `CLASH_*` / `TGEBROWSER_*` 凭据；全订阅自动发现入池（当前 10 个代理组 / 669 节点）
- 预期输出片段: offline deterministic protocol, IMAP OTP, patch reconstruction and rollback verification
- API 调用示例: run/web-replay.js
- 语法与离线闭环：`python run/helanFromInline.modified.py self-test`（若系统默认 python 缺依赖，可用 `PYTHON=<Python311路径> node run/verify-once.mjs`）。
- 取一条待处理记录：`python run/helanFromInline.modified.py fetch`，请求字段固定为 `bookStatue=2`、`country=荷兰`。
- 代码调用：实例化 `TLScontactProtocol`，传入当前 route state 后调用 `send_registration_otp`、`verify_registration_otp`、`save_applicant_draft`、`submit_applicant`、`book_appointment`、`proceed_pay_later`。
- 最终上传：`WorkflowCoordinator.finalize_booking(record, pdf_path, appointment_date, booking_confirmed=True)`；只有确认预约成功才写状态 3。
- 单独测试收码：`python run/helanFromInline.modified.py otp --email ADDRESS [--mail-password PASSWORD] [--imap-host HOST] [--login-user USER]`；未传邮箱密码时从账号池读取，预期输出包含 `code/subject/sender/folder/sent_at`。
- 完整验证：`node run/verify-once.mjs`；同时验证补丁重建和回滚哈希。

## 本地复现交付

- 本地算法实现: run/pure-helan-workflow.py
- 调用示例: run/local-repro-example.js
- API 调用示例: run/web-replay.js
- 运行命令: node run/local-repro-example.js
- 样例输入: 
- 输出 / 响应摘要: offline deterministic protocol, IMAP OTP, patch reconstruction and rollback verification

## 真实链路调通结果（2026-12-25）

- 验收范围：协议链路真实可用（非破坏性），仅修改 `run/helanFromInline.modified.py`；桌面原文件字节未变（SHA256 仍为 `406AC7F5...`）。
- 浏览器辅助参数：独立 Chrome（`--remote-debugging-port=9338`，临时 profile，代理 7890）只用于采集 reCAPTCHA v3 token、siteKey、身份头和 Cookie 名称，结果写入任务本地 `run/.browser-params.json`；业务请求全部由 `curl_cffi` 协议会话发起，浏览器不驱动任何业务动作。
- 新增命令：
  - `python run/helanFromInline.modified.py params --cdp-port 9338`：采集浏览器辅助参数并保存（stdout 仅打印脱敏摘要）。
  - `python run/helanFromInline.modified.py probe --cdp-port 9338`：真实站点非破坏性协议自检（不写库、不发真实 OTP、不提交预约）。
  - `HELAN_DIRECT_PROTOCOL=1 HELAN_CDP_PORT=9338 python run/helanFromInline.modified.py run|cycle`：直连协议模式，站点无 Cloudflare 挑战时跳过 TgeBrowser/Mihomo 环境创建，自动消费 `.browser-params.json` 中的 `captcha_token`。
- 真实验证证据（详见 `run/VERIFICATION.txt` 的 LIVE PROTOCOL VERIFICATION 段）：
  - 业务服务器 `/auto/auto/get` 拉到测试数据 id=1943（2 位申请人，深圳中心，issuer=cnSZX2nl）；后续轮询已无待办记录。
  - 真实 `sendRegistrationOtp` → `emailSent`；IMAP 收到 `TLScontact - One Time Password`（`noreply@tlscontact.com`）并提取 6 位混合码；`otpRegistration` → `status=OK`，`redirectTo=/workflow/applicants-information/cnSZX2nl/850237`，取得 `_auth_session`。
  - 真实 `sendLoginOtp` 负向对照返回 `HTTP 200 INVALID USER_ACCOUNT_NOT_FOUND`，证明 action 动态发现、router state、multipart 封装与 captcha 参数均被服务端接受。
  - 邮箱账号池 `/account/account/getOne` 与 IMAP4_SSL 登录/列目录均通过；workflow 页面动态 action 清单与脚本调用名一致。
- 未执行边界：未提交真实预约、未写状态 3；真实预约需要有效待办记录、可用时段与人工确认。

## 默认直连与登录/填表实测（2026-12-25 13:30-14:10）

- 默认配置改为 `environment_mode=direct`、`prewarm_pool_size=0`（`run/helan_scheduler_config.py`），常驻调度不再启动 TgeBrowser/Mihomo 与预热浏览器，彻底消除 `Dedicated proxy exit IP is already leased`；旧模式可用 `HELAN_ENVIRONMENT_MODE=tgebrowser_clash HELAN_PREWARM_POOL_SIZE=2` 回退。
- 拉取协议以服务端专门新增的批量接口为准：`POST /auto/auto/get1`，参数 `bookStatue=6, country=荷兰`，一次返回全部荷兰待办记录；`ServerBridge.last_fetch_endpoint` 标记批量命中后 `fetch_complete_task_batch` 一次完成（`stop_reason=batch_endpoint_complete`）。旧单条接口 `POST /auto/auto/get` 仅在 `get1` 无记录时回退，并按 `HELAN_PENDING_BOOK_STATUSES`（默认 `6,2`）依次查询按 id 去重。
- 真实跑通链路（应用 `850239`，全程 `curl_cffi` 协议，无浏览器参与业务请求）：
  - 注册：`sendRegistrationOtp` → IMAP OTP → `otpRegistration` → `status=OK` → 写回 `bookEmail` → `application_id=850239`。
  - 登录：`sendLoginOtp` → IMAP OTP → `otpLogin` → `status=OK` → `_auth_session`，`redirectTo=/workflow/applicants-information/cnSZX2nl/850239`。
  - 填表：`createDraftApplicants`（新 ID 在 RSC 路由树 `{"n":"applicantId","t":"d","k":"..."}`，已补 `applicant_id_from_rsc`）、`save_applicant_draft`、`submit_applicant`、`addNewApplicant` 均 HTTP 200 `{}`；测试数据真实手机号/护照/CAI 被 TLScontact 判为已在其它申请占用，调试时用 `HELAN_FORM_OVERRIDES` 临时覆盖唯一字段，未改服务端记录。
  - 行程日期：记录无专用字段时沿用原版 `2027-03-12` / `2027-04-17`，可通过 `HELAN_RUNTIME_INPUTS` 覆盖。
- 调试开关：`HELAN_QUERY_SLOTS_ONLY=1` 在预约分支只查询可约时段并返回，不调用 `bookAppointment`；`HELAN_FORM_OVERRIDES` 支持按 `"1.f_xxx"` 或全局覆盖表单字段。
- 当前阻塞点：`startSubmission` 在这份反复调试产生多个草稿的申请上返回 `FAILED_TO_SUBMIT_APPLICATION`，预约页虽 HTTP 200 但显示 "Booking No Longer Available"，因此尚未观测到 `appointmentWeeks` 真实时段列表；未提交任何预约。下一步需干净的测试申请或按真实 review 页请求体核对 `startSubmission` 的业务前置条件。


## 邮箱池预检与时段查询结论（2026-12-25 14:52-15:05）

- 邮箱先验证再用：`WorkflowCoordinator.acquire_verified_mailbox()` 从 `/account/account/getOne` 逐个取邮箱，真实跑通「发 OTP → IMAP 收码 → 验证并拿到 `_auth_session`」才写回 `bookEmail`；失败即换下一个，最多 5 个不同邮箱（`HELAN_MAILBOX_MAX_ATTEMPTS`）。5 个全失败返回 `mailbox_exhausted`，不抛异常、不设长冷却，等下一轮重试。
- 时段**没有月份限制**：前端 `359-3-l-b5-bu.js` 中 `appointmentWeeks` 由 SSR 一次性传入，日历组件仅做横向滚动，无按月 fetch / 无 month 查询参数。
- 真实数据（全新申请 `850264`，走完 `startSubmission` + `submitPartnerServices` + service-level 后）：`appointmentWeeks` 共 24 周，204 个可约时段，日期 `2027-01-13` ~ `2027-06-23`（1 月 13 天、2 月 16 天、3 月 22 天、4 月 20 天、5 月 16 天、6 月 16 天）。此前「没有时间」是申请流程未走完（service-level 未通过），并非只能查到 12 月。
- 未提交任何预约，未写状态 3；离线验收通过（modifiedSha256=`A4C62DC8...`）。
