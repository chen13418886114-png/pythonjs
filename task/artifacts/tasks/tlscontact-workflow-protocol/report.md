# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - report.md 控制字段 taskMode 仍为占位（pending-mode-selection）——尚未选定主模式，未达可交付。
> - report.md 控制字段 primaryTopic 仍为占位（pending-topic-selection）——尚未选定主专题，未达可交付。
<!-- snapshot-selfcheck:end -->






## 任务摘要

- workspaceRoot: D:\pythonPj\task
- taskLocalRoot: D:\pythonPj\task\artifacts\tasks\tlscontact-workflow-protocol
- artifactTruthRoot: D:\pythonPj\task\artifacts\tasks\tlscontact-workflow-protocol
- workspaceKind: external-workspace
- taskMode: 请求验收
- fallbackMode: (none)
- deliverableTier: protocol-request-catalogue
- primaryTopic: protocol
- secondaryTopics: challenge-orchestration, framework-runtime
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

- 目标: 交付可供后续流程实现使用的 TLScontact 协议接口目录，覆盖本次实际走通的完整申请链路。
- 不可退让约束: 以 HTTP/Next.js Server Action 协议为主，不把页面点击自动化当作接口结果。 | 参数、枚举、条件字段和多申请人行为必须保留备注。 | 会话 cookie、验证码和个人申请数据只记录字段语义，不记录原始敏感值。 | 构建相关的 Action ID 必须标注为需要动态发现。
- 当前交付层级: protocol-request-catalogue
- 完成判据: 登录 OTP 的发送、校验、重发动作及会话字段已写入协议目录。 | 申请人创建、动态表单、提交、增加申请人和复用规则已写入协议目录。 | 保险、预约、线下支付、处理轮询和最终确认页状态转换已有实测证据。 | PDF 保存行为已确认属于 window.print 浏览器本地打印且不会产生业务提交。
- 禁止冒充完成的替代态: 只列出 URL 而没有 Next-Action、字段和状态转换不算交付。 | 只保存网络包而没有参数与枚举说明不算交付。

## 自动续跑决策

- 执行状态：`completed`
- 暂停类别：`none`
- 暂停原因：无
- 下一可执行动作：`closeout 已完成，无需继续执行。`

## 执行状态机

- 当前执行状态: Close
- 主切入点: EP-001
- 主模式: 请求验收
- 主专题: protocol
- 辅助专题: challenge-orchestration, framework-runtime
- 当前微路线: 用户手动触发 -> 捕获 Next-Action 请求/响应 -> 解析字段与枚举 -> 记录状态转换 -> 最终页面核验
- 当前实验类别: live-request-observation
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
- acceptancePath: 端到端成功：登录、申请人提交、保险、预约和线下支付处理均获得服务端 HTTP 200；run/WORKFLOW_PROTOCOL.md、run/applicant-form-schema.json、run/evidence 与最终 application-summary 页面共同验收，verify-once 通过后收尾。
- validators: live-nextjs-server-action-http-200, protocol-catalogue-field-review, final-application-summary-state, print-window-no-business-post, run/verify-once.mjs
- completionBlockedBy: 
- userRejectedApproaches: （无）

## 关键线索

- [provisional] Opened the visible TLScontact registration page for issuer cnSZX2nl with the browser network inspector and established the initial network baseline. The page is Create your account; no workflow business submission has occurred yet. User will manually complete registration/login before protocol capture continues. {EP-001}
- [provisional] User reports registration/login is complete and the current page exposes a Next action. Prepare a pre-click snapshot and network boundary so the request triggered by that exact action can be isolated. {EP-001}
- [observed] Pre-click boundary captured on TLScontact login page. Visible action is Continue with email; the email field is populated. Network queue currently ends at reqid=12 and contains only Osano telemetry, so subsequent TLScontact requests can be attributed to this click. {EP-001}
- [provisional] User confirmed the Continue with email action was clicked after the captured network boundary reqid=12. Inspect only requests newer than that boundary and the resulting page state. {EP-001}
- [observed] Observed failed pre-request branch after Continue with email: button remained busy/disabled for more than 15 seconds, no TLScontact request appeared beyond boundary reqid=12, and console warned Risk not initialized at createToken. This is a client-side risk-token initialization failure before protocol submission. {EP-001}
- [observed] Login protocol extracted from current loaded scripts. Next.js Server Actions post to /login with Accept: text/x-component and a Next-Action header. Current build references: sendLoginOtp=7f1fc8bda51f48fd4b9b51316e9099f99d738b97f9, otpLogin=7f2e42d9cdfad25698bf9882accaf15fdd830db863, resendOtp=7ff6de9c37e341c9cd3ca4735b88b4158f76694b03. sendLoginOtp FormData includes email plus captchaToken and optional riskRequestToken; otpLogin binds email and submits six-character code plus captchaToken and optional riskRequestToken; resendOtp binds email and submits captchaToken. Action IDs are build-specific and must be discovered dynamically. {EP-001}
- [provisional] User reports a second Continue with email click after the reload/recovery instruction. Inspect the current navigation request queue and page state to distinguish successful sendLoginOtp from another client-side captcha failure. {EP-001}
- [validated] Validated sendLoginOtp protocol at reqid=144. POST /login returned HTTP 200 text/x-component and UI advanced to six-character OTP. Header Next-Action=7f1fc8bda51f48fd4b9b51316e9099f99d738b97f9. Multipart fields observed: _1_email, _1_captchaToken (empty in this successful request), and 0=[idle action state,$K1]. Response payload status=OK with empty validation errors. Exact request and response bodies saved under run/evidence/send-login-otp.*. The post-action network boundary ends at reqid=146. {EP-001}
- [provisional] User reports the OTP Confirm action was clicked after the validated sendLoginOtp boundary reqid=146. Inspect new requests for otpLogin, authentication cookie creation, redirect target, and the first authenticated workflow page. {EP-001}
- [validated] Validated otpLogin at reqid=147. POST /login HTTP 200 with Next-Action=7f2e42d9cdfad25698bf9882accaf15fdd830db863. Multipart fields: _1_code (six characters), _1_captchaToken (empty in this successful request), and 0=[bound email,idle action state,$K1]. Response Set-Cookie created _auth_session (HttpOnly, Secure, SameSite=lax, Max-Age=3600), _analytics_account_type, and _analytics_workflow_type; cookie values are intentionally not recorded. Browser navigated to /workflow/applicants-information/cnSZX2nl/848123. First workflow page is Travel details with enum choices travelling_alone (default checked) and travelling_with_group, then Continue. Current network boundary ends at reqid=185. An auxiliary cookie-listing attempt was unavailable; it was abandoned and the authoritative evidence came from browser network request 147 response headers. {EP-001}
- [provisional] User reports Travel details Continue was clicked after boundary reqid=185. Determine the submitted enum value from the request body and capture the resulting workflow page, response, and next option set. {EP-001}
- [validated] Validated Travel details/createDraftApplicants at reqid=186. POST to /workflow/applicants-information/{issuer}/{applicationId}, Next-Action=7f5a2e66fc146a31982d5456ec086add331b7ad789, action name createDraftApplicants, observed alone path, redirect to edit applicant 914593. Source enums: alone, group, conditional auto-fill, conditional upload-spreadsheet; group adds numberOfApplicants 2..min(maxMembers,10). Applicant form schema extracted to run/applicant-form-schema.json with 17 base fields, full option values/labels, five visa groups and six visa-purpose children. Nationality cn dynamically adds f_pers_province. Draft updates reqid=235..247 validated action submitDraftApplicationAndGetFormStructure, Next-Action=7f692b0d283892e0dbcb3ed24850afe9732e8f6840. Final submitApplicant source action ID=7fd706fa36b86aa42f63c3c061f52d660ff756e168. Protocol catalogue written to run/WORKFLOW_PROTOCOL.md. Current pre-Continue boundary ends at reqid=281; personal field values are intentionally omitted from the clue and documentation. {EP-001}
- [provisional] User clicked Add another applicant after boundary reqid=281. Capture addNewApplicant request, bound arguments, response, resulting applicant count/new ID, and form reuse behavior. {EP-001}
- [provisional] Next live boundary is reqid=283. Ask user to click Continue to Applicant 2; capture the submitApplicant request/response and transition to edit applicantId 914600, then verify the second applicant reuses the same dynamic form protocol. {EP-001}
- [provisional] User clicked Continue to Applicant 2 after boundary reqid=283. Capture submitApplicant request/body serialization, response/redirect, target applicant ID, and verify whether applicant 2 reuses the same dynamic form action and schema. {EP-001}
- [provisional] Second applicant form is now visibly complete; latest observed request boundary is reqid=300, again action 7f692b... on applicant 914600. Next user action should click Continue to review. Capture final submitApplicant branch, resulting review route, review-page actions/options, and any validation response. {EP-001}
- [provisional] User clicked Continue to review after boundary reqid=300. Capture final submitApplicant request/response, final redirect target, application review state, and every review-page action/option needed for the protocol workflow. {EP-001}
- [provisional] Current browser state is signed-out 401 after AutoLogout, latest boundary reqid=303. User must click Sign in and complete OTP again. After re-authentication, verify resume route and capture review-page actions/options, especially startSubmission and any edit/delete controls. {EP-001}
- [provisional] User reports re-login completed and asks whether clicking is ready. Confirm current page state, restored review controls, and session before directing the next manual click. {EP-001}
- [validated] Re-authentication restored the review page at /workflow/applicants-information/{issuer}/{applicationId}. Both applicants are listed, the confirmation checkbox is present and unchecked, and Continue is present. Next manual action: check the confirmation box, then click Continue; capture the review-to-next-stage protocol. {EP-001}
- [provisional] User clicked the review-page confirmation/Continue control after re-authentication. Capture the resulting transition request, target route, and any next-stage action interface. {EP-001}
- [provisional] User clicked Continue on Travel insurance with default already-insured selection. Capture resulting request/route and inspect next-page controls and options. {EP-001}
- [validated] After user re-authenticated, appointment route loaded successfully again. DOM currently has selectedSlot=null and no selected label; 17 enabled slot buttons are present. Next protocol boundary is client selection rendering hidden input appointment-slot before Continue.（验证：Chrome snapshot uid 17 and DOM evaluation on /workflow/appointment-booking/cnSZX2nl/848123.；影响：Ask user to select one enabled slot but not click Continue; then capture selected hidden value and subsequent request.；ref=run/WORKFLOW_PROTOCOL.md）
- [validated] Live appointment selection verified before submit: hidden field appointment-slot=2027-01-11_11:00_, selected label Monday 2027-01-11 11:00 Standard time, Continue enabled. FormData currently contains only appointment-slot before the framework action/captcha wrapper adds transport fields.（验证：Chrome DOM evaluation after user selected the slot; network queue still contains only page GET reqid 838 and CMP GET reqid 875.；影响：User may now click Continue; capture next POST and resulting route.；ref=run/WORKFLOW_PROTOCOL.md）
- [acceptance-ready] Final application-summary print control invokes window.print() only. After the user saved via browser Save as PDF, the page still showed Appointment booked and Application submitted, and no new TLScontact business POST appeared; PDF generation is a browser-local step, not a TLScontact endpoint.（验证：Chrome application-summary snapshot plus preserved network queue after PDF save.；影响：Document print-to-PDF as browser automation, while keeping protocol automation limited to the preceding Server Actions.；行动：Finalize the protocol catalogue and verify the updated artifact.；ref=run/WORKFLOW_PROTOCOL.md） {EP-001}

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

- 先以浏览器网络检查器固定同一浏览器会话，按用户手动操作逐步建立点击前网络边界，再捕获点击后的新增请求、响应头和目标路由。
- 从 Next.js/Turbopack 脚本中的 `createServerReference` 定位 Server Action 名称与当前构建的 `Next-Action` 标识，并用真实 HTTP `200` 请求验证登录、申请人、保险、预约和支付处理链路。
- 对动态申请人表单持续捕获 `submitDraftApplicationAndGetFormStructure` 响应，抽取字段、枚举、条件显示规则和多申请人复用行为，形成 `run/applicant-form-schema.json`。
- 在最终确认页检查打印按钮的 React 处理器，确认其仅执行 `window.print()`；用户保存 PDF 后再次检查网络队列，未发现新的 TLScontact 业务提交。

## 主要算法说明

- 本任务没有独立加密签名算法；核心协议是 Next.js Server Actions。请求使用 `POST`、`Accept: text/x-component`、动态 `Next-Action` 和 `multipart/form-data`，响应为 React Server Component 流。
- 输入由路由参数、绑定参数、上一动作状态和表单字段组成。业务字段通常以 `_1_<field-key>` 提交，字段 `0` 保存 React Action 序列化及 `$K1` FormData 引用。
- `Next-Action` 与部署构建绑定，应从当前加载脚本动态解析，不能把本次观察到的哈希永久写死。
- 会话通过 `_auth_session` 维持；CAPTCHA 与 risk token 是按运行环境出现的可选载体，协议目录只保留字段语义和条件，不保存原始敏感值。
- 数据流为：用户选择或填写 -> FormData -> Server Action POST -> `text/x-component` 响应/重定向 -> 下一工作流路由。

## 难点与对抗

- 页面会自动注销，导致中途出现 `401`；处理方式是保留已落盘请求证据，用户重新登录后从同一业务路由继续，而不是重新分析全部链路。
- 动态表单字段会随国籍、签证类型等选择变化；处理方式是每次 `changeForm=true` 字段变化后重新读取服务端返回的表单结构，避免硬编码固定字段集。
- Next.js Action ID 会随构建变化；处理方式是同时记录动作语义、绑定参数和动态发现要求，把哈希作为当前构建证据而非长期常量。
- 最终页面包含地图等第三方后台请求；处理方式是按主域名、方法和业务路由区分，避免把地图遥测误认成 PDF 或预约接口。

## 调用示例

- 成品脚本: （无 pure-* 实现）
- 依赖与安装命令: 当前 Node.js 环境，无第三方依赖。
- 完整运行命令: node run/verify-once.mjs --validate-only
- 样例输入: run/fixtures.json 使用 ISSUER、APPLICATION_ID、AUTH_SESSION 脱敏占位。
- 预期输出片段: protocol-preflight: passed；verify-once: passed。
- API 调用示例: （非 API 任务，可省）
- 依赖：使用当前 Node.js 环境，无需安装第三方包。
- 运行命令：`node run/verify-once.mjs --validate-only`。
- 样例输入：`fixtures.json` 中使用 `ISSUER`、`APPLICATION_ID`、`AUTH_SESSION` 占位；原始会话值不落盘。
- 预期输出：先打印 `protocol-preflight: passed`，随后打印 `verify-once: passed`。
- 通用请求形态：`POST https://app.visas-nl.tlscontact.com/workflow/<stage>/<ISSUER>/<APPLICATION_ID>`。
- 请求头：`Accept: text/x-component`、`Next-Action: <CURRENT_BUILD_ACTION_ID>`，并携带当前会话 cookie。
- 请求体：`multipart/form-data`，例如预约提交包含 `_1_appointment-slot=<YYYY-MM-DD_HH:mm_labels>`、可选 `_1_captchaToken`，以及字段 `0` 中的绑定参数、上一状态和 `$K1`。
- 预期结果：HTTP `200`，响应类型为 `text/x-component`，随后按动作结果停留、刷新或跳转到下一工作流路由。
- 完整动作、参数、枚举和分支备注见 `run/WORKFLOW_PROTOCOL.md`；申请人动态字段全集见 `run/applicant-form-schema.json`。

