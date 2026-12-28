# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - report.md 控制字段 taskMode 仍为占位（pending-mode-selection）——尚未选定主模式，未达可交付。
> - report.md 控制字段 primaryTopic 仍为占位（pending-topic-selection）——尚未选定主专题，未达可交付。
> - run/ 下存在成品脚本（run/pure-crypto.js）但四段叙事中以下小节仍为空壳：主要算法说明 / 难点与对抗；请在 state/narrative.md 对应小节补全，task-close 将按 error 拦下。
<!-- snapshot-selfcheck:end -->











## 任务摘要

- workspaceRoot: D:\pythonPj\task\ita-interface
- taskLocalRoot: D:\pythonPj\task\ita-interface\artifacts\tasks\ita-chn-interface
- artifactTruthRoot: D:\pythonPj\task\ita-interface\artifacts\tasks\ita-chn-interface
- workspaceKind: external-workspace
- taskMode: pending-mode-selection
- fallbackMode: (none)
- deliverableTier: generic-acceptance
- primaryTopic: pending-topic-selection
- secondaryTopics: (none)
- claimLevel: provisional
- evidenceStatus: provisional-only
- whyNotDeliveredYet: 仍缺最终验收闭环
- acceptanceGap: 
- nextEvidenceGate:

## 当前阶段

- 当前阶段：`Observe`
- 活跃切入点：EP-001

## 任务契约

- 目标: 
- 不可退让约束: 
- 当前交付层级: generic-acceptance
- 完成判据: 
- 禁止冒充完成的替代态:

## 自动续跑决策

- 执行状态：`ready-to-continue`
- 暂停类别: none
- 暂停原因: 
- 下一可执行动作：`做一次最小观测：hook / input-boundary diff / request initiator trace 三选一，先确认下一刀切在哪条链路。`

## 执行状态机

- 当前执行状态: Observe
- 主切入点: EP-001
- 主模式: pending-mode-selection
- 主专题: pending-topic-selection
- 辅助专题: (none)
- 当前微路线: 
- 当前实验类别: 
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

- claimLevel: provisional
- acceptanceGap: 
- nextEvidenceGate: 
- acceptancePath: 
- validators: generic-contract
- completionBlockedBy: 
- userRejectedApproaches: （无）

## 关键线索

- [provisional] 初始页面 https://ita.mioot.com/forms/ITACHN/ 加载成功；页面包含 Login、邮箱输入框和 Verify。未进行任何表单交互。初始网络请求包括 GET /forms/ITACHN/ [200] 与 POST /forms/ITACHN/api/languageStr/ [200]。 {EP-001}
- [provisional] 最小请求边界观测完成：POST /forms/ITACHN/api/languageStr/，Content-Type text/plain，请求体 {language_id:1}，响应 JSON 含 lStrings 与 status=1；该请求只负责页面语言文案，并非登录或 OTP 业务接口。 {EP-001}
- [provisional] 邮箱 Verify 流程证据：POST api/emailVerify/ body={email_id} -> {status:1}；随后 POST api/vLogin/ 空请求体 -> {session_id,session_token,status:1}；再 GET api/captcha/?session_id=<动态值> -> image/jpeg。当前页面进入 Captcha 输入与 Get One Time Password 阶段。 {EP-001}
- [provisional] OTP Validate 后成功进入 /forms/ITACHN/submission/。导航请求为 POST application/x-www-form-urlencoded，字段包含 receiptId、session_id、session_token，以及两个 remember 同意项；页面随后 POST api/slotCheck/，JSON 字段为 session_id、session_token、isPriority=0，响应 status=1 并返回 vacList：Hangzhou 25/11/2026、Nanjing 23/11/2026、Shanghai 23/11/2026。当前停在 No of Applications 选择页。 {EP-001}
- [provisional] 填表页选项清单已读取：申请人数 1/2/3/4/5；Region=China；City=Hangzhou(1)/Nanjing(2)/Shanghai(3)；Relationship 主申请人=Main Applicant；Visa Category=Tourism(1)/Business(2)/Visit family and friends(3)；Previous Visa=No Previous Visa(0)/Japan(1)/UK(2)/USA(3)/Canada(4)/Schengen(5)；Legal Representative=Yes(1)/No(2)；Tax applicable=Yes(1)/No(2)；Nationality=Chinese(1)/Others(2)。VAS：SMS value2 CNY15、Photo value3 CNY30、Form filling value6 CNY50、Courier value7 CNY50、Translation value8 CNY65、Premium Lounge value9 CNY240。字段还包括 First Name、Last Name、Email、DOB、Mobile、Previous Visa Issue Date、Tax、Passport Number、Departure Date、Passport Expiry Date，以及 previous visa/licence/RC/tax/GC/passport 文件上传。 {EP-001}
- [provisional] 最终提交链路：先 POST api/uploadDocument/，JSON={session_id,session_token,fileType,fileName,fileData(data URI base64)}，响应 {fileName,fileType,status:1}。本样本映射 fileType 1=passport、2=taxation、3=previous visa、6=residence。随后 POST api/formSubmission/，JSON 顶层含 session_id/session_token/no_of_applicant/region_id/city_id/priority/applicant_details；每个 applicant 含 sponsor、姓名、DOB、税务、category_id、previous_visa、历史签证日期、法人状态、金额、nationality_id、加密 passport_number、手机号、出发日期、各上传返回文件名、护照到期日、order_details。响应 {status:1}，页面显示 Thank you for submitting，Reference No=1300016。提交后还出现 Not Eligible alert，已确认关闭；以 formSubmission status=1 和成功页为提交结果证据。后续登录账号为登记邮箱，密码由邮件发送，计划用 zmail 获取。 {EP-001}
- [provisional] 邮件精准解析规则：OTP 邮件 From=ft_italy_shanghai@vfsglobal.com，Subject 精确为 One Time Password - Italy in China，正文锚点 Please use this OTP <6位数字> to validate your email，正则 (?i)Please\s+use\s+this\s+OTP\s+(\d{6})\s+to\s+validate\s+your\s+email。登录资料邮件 From 同域地址，Subject 格式 Login profile successfully created-<reference_no>，必须校验 reference_no 与提交参考号一致；正文必须同时匹配 Username: <登记邮箱> 与 Password: <非空无空白密码>，密码正则 (?im)^Password:\s*(\S+)\s*$。两类邮件均按收件时间晚于对应 sendOTP/formSubmission 操作筛选，并校验 To 等于登记邮箱，避免命中旧邮件。 {EP-001}
- [provisional] 登录入口为 /forms/ITACHN/customer/，字段 Email、Password、Captcha、Login。初始加载调用 POST customer/generate_token.php [200]，随后 GET customer/captcha/?session_id=<动态值> [200] 获取验证码图片。登记邮箱已由页面预填，尚未提交登录。 {EP-001}
- [provisional] 客户登录成功链路：POST customer/generate_token.php body={token:<16字符动态值>}；GET customer/captcha/?session_id=<动态值> 返回 JPEG；POST customer/customerValidationAjax.php Content-Type application/json，字段 email、password、captcha、p1、p2、p3、session_id。password 与 p3 相等，均为 Base64 风格密文；p1 为16字符hex，p2 为32字符hex，需继续定位前端生成算法。成功后 POST customer/mydetail/ application/x-www-form-urlencoded，字段 GlobalRequestId、Globalsessionid、Globalsessiontoken、CustomerName、session_id，进入详情页。详情页显示 Request ID、申请人数、Payment Link、Submitted On、Current Status、VAC 与申请人资料，并调用 POST customer/generatecaptcha/ body=request_id/session_id/session_token 返回后续操作验证码图片。 {EP-001}
- [acceptance-ready] 纯 HTTP 客户端已实现并通过在线冒烟测试：emailVerify status=1，vLogin 返回动态 session_id/session_token，captcha 接口返回 4416 字节 JPEG，ddddocr 得到候选文本；CryptoJS 登录加密、OTP 与登录密码邮件解析通过 3 个单元测试。（验证：python -m pytest -q test_pure_ita_client.py; online requests smoke test；影响：最终代码运行不依赖浏览器，Chrome DevTools 仅用于前期取证。） {EP-001}
- [acceptance-ready] Chrome 网络证据确认 sendOTP 请求为 text/plain JSON，字段 email_id/session_id/session_token/captcha_id/language_id，错误验证码返回 HTTP 200 JSON status=3；纯 HTTP 客户端已按该 Content-Type 对齐，在线重测 emailVerify=1、会话字段存在、captcha 返回 4502 字节。（验证：DevTools reqid 40 and Python requests smoke test；影响：请求编码边界已与浏览器一致。） {EP-001}
- [delivered] 纯 HTTP 端到端测试成功：新账号 chen13418886444@163.com 完成 sendOTP、邮件 OTP 解析、validateOTP status=1；四个 PDF 上传 fileType 1/2/3/6 全部 status=1；护照 EE5648757 使用 AES-CBC key/IV=8080808080808080 后 formSubmission status=1，参考号 1300383；登录密码邮件精确命中并通过 customerValidationAjax 登录，返回 CustomerName=CHEN WENLIN。（验证：live_probe.py + live_submit.py + customer_login_with_retry server responses；影响：创建账户、提交申请、获取密码和登录已全程脱离浏览器完成。） {EP-001}

## 下一步

- 做一次最小观测：hook / input-boundary diff / request initiator trace 三选一，先确认下一刀切在哪条链路。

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

- activeEntrypoints: EP-001
- entrypointStatuses: EP-001:CANDIDATE
- execution.nextEntrypointId: EP-001
- execution.nextExecutableAction: 做一次最小观测：hook / input-boundary diff / request initiator trace 三选一，先确认下一刀切在哪条链路。
- 候选切入点: EP-001
- 本轮实际验证的切入点: EP-001
- 为什么先试它: 复合场景先做中性分诊，避免一开始就把某个 topic 误当成唯一主线。
- 成功或失败的判据: 能明确缩窄主阻塞点，或激活下一条更高价值的切入点。 / 没有带来新的可执行分歧，且不能支持下一步判断。
- 切换理由 / 复盘:

## 逆向分析过程

> 以下还原链路节点由 `state/clues.md` / retrospectives 自动派生；
> 入口定位手法、为何先看该函数等叙事请在 `state/narrative.md` 的「## 逆向分析过程」补全。
- 【EP-001】初始页面 https://ita.mioot.com/forms/ITACHN/ 加载成功；页面包含 Login、邮箱输入框和 Verify。未进行任何表单交互。初始网络请求包括 GET /forms/ITACHN/ [200] 与 POST /forms/ITACHN/api/languageStr/ [200]。
- 【EP-001】最小请求边界观测完成：POST /forms/ITACHN/api/languageStr/，Content-Type text/plain，请求体 {language_id:1}，响应 JSON 含 lStrings 与 status=1；该请求只负责页面语言文案，并非登录或 OTP 业务接口。
- 【EP-001】邮箱 Verify 流程证据：POST api/emailVerify/ body={email_id} -> {status:1}；随后 POST api/vLogin/ 空请求体 -> {session_id,session_token,status:1}；再 GET api/captcha/?session_id=<动态值> -> image/jpeg。当前页面进入 Captcha 输入与 Get One Time Password 阶段。
- 【EP-001】OTP Validate 后成功进入 /forms/ITACHN/submission/。导航请求为 POST application/x-www-form-urlencoded，字段包含 receiptId、session_id、session_token，以及两个 remember 同意项；页面随后 POST api/slotCheck/，JSON 字段为 session_id、session_token、isPriority=0，响应 status=1 并返回 vacList：Hangzhou 25/11/2026、Nanjing 23/11/2026、Shanghai 23/11/2026。当前停在 No of Applications 选择页。
- 【EP-001】填表页选项清单已读取：申请人数 1/2/3/4/5；Region=China；City=Hangzhou(1)/Nanjing(2)/Shanghai(3)；Relationship 主申请人=Main Applicant；Visa Category=Tourism(1)/Business(2)/Visit family and friends(3)；Previous Visa=No Previous Visa(0)/Japan(1)/UK(2)/USA(3)/Canada(4)/Schengen(5)；Legal Representative=Yes(1)/No(2)；Tax applicable=Yes(1)/No(2)；Nationality=Chinese(1)/Others(2)。VAS：SMS value2 CNY15、Photo value3 CNY30、Form filling value6 CNY50、Courier value7 CNY50、Translation value8 CNY65、Premium Lounge value9 CNY240。字段还包括 First Name、Last Name、Email、DOB、Mobile、Previous Visa Issue Date、Tax、Passport Number、Departure Date、Passport Expiry Date，以及 previous visa/licence/RC/tax/GC/passport 文件上传。
- 【EP-001】最终提交链路：先 POST api/uploadDocument/，JSON={session_id,session_token,fileType,fileName,fileData(data URI base64)}，响应 {fileName,fileType,status:1}。本样本映射 fileType 1=passport、2=taxation、3=previous visa、6=residence。随后 POST api/formSubmission/，JSON 顶层含 session_id/session_token/no_of_applicant/region_id/city_id/priority/applicant_details；每个 applicant 含 sponsor、姓名、DOB、税务、category_id、previous_visa、历史签证日期、法人状态、金额、nationality_id、加密 passport_number、手机号、出发日期、各上传返回文件名、护照到期日、order_details。响应 {status:1}，页面显示 Thank you for submitting，Reference No=1300016。提交后还出现 Not Eligible alert，已确认关闭；以 formSubmission status=1 和成功页为提交结果证据。后续登录账号为登记邮箱，密码由邮件发送，计划用 zmail 获取。
- 【EP-001】邮件精准解析规则：OTP 邮件 From=ft_italy_shanghai@vfsglobal.com，Subject 精确为 One Time Password - Italy in China，正文锚点 Please use this OTP <6位数字> to validate your email，正则 (?i)Please\s+use\s+this\s+OTP\s+(\d{6})\s+to\s+validate\s+your\s+email。登录资料邮件 From 同域地址，Subject 格式 Login profile successfully created-<reference_no>，必须校验 reference_no 与提交参考号一致；正文必须同时匹配 Username: <登记邮箱> 与 Password: <非空无空白密码>，密码正则 (?im)^Password:\s*(\S+)\s*$。两类邮件均按收件时间晚于对应 sendOTP/formSubmission 操作筛选，并校验 To 等于登记邮箱，避免命中旧邮件。
- 【EP-001】登录入口为 /forms/ITACHN/customer/，字段 Email、Password、Captcha、Login。初始加载调用 POST customer/generate_token.php [200]，随后 GET customer/captcha/?session_id=<动态值> [200] 获取验证码图片。登记邮箱已由页面预填，尚未提交登录。
- 【EP-001】客户登录成功链路：POST customer/generate_token.php body={token:<16字符动态值>}；GET customer/captcha/?session_id=<动态值> 返回 JPEG；POST customer/customerValidationAjax.php Content-Type application/json，字段 email、password、captcha、p1、p2、p3、session_id。password 与 p3 相等，均为 Base64 风格密文；p1 为16字符hex，p2 为32字符hex，需继续定位前端生成算法。成功后 POST customer/mydetail/ application/x-www-form-urlencoded，字段 GlobalRequestId、Globalsessionid、Globalsessiontoken、CustomerName、session_id，进入详情页。详情页显示 Request ID、申请人数、Payment Link、Submitted On、Current Status、VAC 与申请人资料，并调用 POST customer/generatecaptcha/ body=request_id/session_id/session_token 返回后续操作验证码图片。
- 【EP-001】纯 HTTP 客户端已实现并通过在线冒烟测试：emailVerify status=1，vLogin 返回动态 session_id/session_token，captcha 接口返回 4416 字节 JPEG，ddddocr 得到候选文本；CryptoJS 登录加密、OTP 与登录密码邮件解析通过 3 个单元测试。（验证：python -m pytest -q test_pure_ita_client.py; online requests smoke test；影响：最终代码运行不依赖浏览器，Chrome DevTools 仅用于前期取证。）
- 【EP-001】Chrome 网络证据确认 sendOTP 请求为 text/plain JSON，字段 email_id/session_id/session_token/captcha_id/language_id，错误验证码返回 HTTP 200 JSON status=3；纯 HTTP 客户端已按该 Content-Type 对齐，在线重测 emailVerify=1、会话字段存在、captcha 返回 4502 字节。（验证：DevTools reqid 40 and Python requests smoke test；影响：请求编码边界已与浏览器一致。）
- 【EP-001】纯 HTTP 端到端测试成功：新账号 chen13418886444@163.com 完成 sendOTP、邮件 OTP 解析、validateOTP status=1；四个 PDF 上传 fileType 1/2/3/6 全部 status=1；护照 EE5648757 使用 AES-CBC key/IV=8080808080808080 后 formSubmission status=1，参考号 1300383；登录密码邮件精确命中并通过 customerValidationAjax 登录，返回 CustomerName=CHEN WENLIN。（验证：live_probe.py + live_submit.py + customer_login_with_retry server responses；影响：创建账户、提交申请、获取密码和登录已全程脱离浏览器完成。）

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

- 成品脚本: run/pure_ita_client.py
- 依赖与安装命令: （待补：如 pip install / npm i）
- 完整运行命令: node run/pure_ita_client.py
- 样例输入: ⚠ 待补（脱敏）
- 预期输出片段: ⚠ 待补（脱敏）
- API 调用示例: （非 API 任务，可省）

