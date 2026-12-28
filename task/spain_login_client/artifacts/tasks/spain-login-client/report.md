# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - report.md 控制字段 taskMode 仍为占位（pending-mode-selection）——尚未选定主模式，未达可交付。
> - report.md 控制字段 primaryTopic 仍为占位（pending-topic-selection）——尚未选定主专题，未达可交付。
<!-- snapshot-selfcheck:end -->








## 任务摘要

- workspaceRoot: D:\pythonPj\task\spain_login_client
- taskLocalRoot: D:\pythonPj\task\spain_login_client\artifacts\tasks\spain-login-client
- artifactTruthRoot: D:\pythonPj\task\spain_login_client\artifacts\tasks\spain-login-client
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

- [provisional] Observed two-step flow: rotating decoy inputs; visible email/password are final rotating fields. Email POST /CHN/account/LoginSubmit redirects to /CHN/newcaptcha/logincaptcha. Captcha POST /CHN/NewCaptcha/LoginCaptchaSubmit carries SelectedImages and ResponseData. Captcha must be solved before password submission. {EP-001}
- [provisional] [acceptance-ready] SlotSelection 页面每次刷新轮换日期/时段字段名；应通过可见 Kendo DatePicker/DropDownList 的 wrapper 尺寸动态定位。可用日期嵌入 availDates；选择日期后 POST /CHN/appointment/GetAvailableSlotsByDate?data=<Data>&appointmentDate=YYYY-MM-DD，Header RequestVerificationToken，空 body。2026-11-23 实测 status=200, success=true, 36 个时段，24 个 Count>0。 {EP-001}
- [provisional] [acceptance-ready] ApplicantSelection POST 302 进入 Payment；字段包含 EmailCode、TravelDate、IntendedDateOfArrival/Departure、ApplicantPhotoId、SelectedApplicants、Server*Date、Data、ResponseData、antiforgery token。微信支付二维码页 GET /CHN/payment/paymentqr?idData=<opaque>，二维码为页面内 data:image base64；状态轮询 GET /CHN/payment/CheckPaymentStatus?idData=<same> 每15秒一次，成功或超时跳 /CHN/payment/paymentresponse?idData=<same>。本次金额 CNY 114，二维码已保存 run/payment_qr.png。 {EP-001}
- [provisional] [delivered] 已实现 run/appointment_api.py：load_dates 解析 availDates 与轮换字段；get_slots 查询日期时段；select_slot 提交动态日期/时段字段；submit_applicant 提交 OTP/行程/申请人/照片；create_wechat_qr 返回二维码字节、金额、订单号、idData、状态接口。新增 login_session 和 appointment_example.py。py_compile、动态字段/提交 payload 固件、二维码解析固件均通过。 {EP-001}
- [provisional] Recovery flow reached payment response parsing, then crashed locally because get_appointment_number contains an invalid regex beginning with ??; inspect the saved payment_response_page before changing network logic. {EP-001}
- [provisional] Confirmed order CAN-VL7G9GZBYM returns an already-processed page without appointment number, while saved successful payment response 20261201_172221 contains Appointment No CAN150703311626. Added order-matched saved-response recovery; end-to-end recovery downloaded a 398225-byte PDF and updated server record 1873. {EP-001}
- [provisional] Invalid QR root cause confirmed: BLS payment QR page for server_1878 returned CNY 0 and no order number; QR encoded /CHN/payment/PaymentResponse callback. Tightened parser to require positive amount and CAN-* order before saving/sending. Old session replay was rejected with HTTP 403, so a fresh valid order must be generated. {EP-001}
- [provisional] Corrected zero-amount semantics: CNY 0 is a child/free appointment, not an invalid QR. Payment form Id is the appointment ID and GetAppointmentLetterByAppointmentId returns the PDF directly. Record 1878 PDF downloaded (394342 bytes), uploaded, server updated, and WeCom notified. Main flow now skips QR notification for zero amount and downloads immediately by appointment ID. {EP-001}
- [provisional] 北京中心已捕获：SlotSelection 页面内嵌 availDates；时间查询 POST /CHN/appointment/GetAvailableSlotsByDate，参数 data+appointmentDate，需 RequestVerificationToken、X-Requested-With、Referer；深圳/广州/福州/上海/南京/杭州保留原流程。 {EP-001}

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
- 【EP-001】Observed two-step flow: rotating decoy inputs; visible email/password are final rotating fields. Email POST /CHN/account/LoginSubmit redirects to /CHN/newcaptcha/logincaptcha. Captcha POST /CHN/NewCaptcha/LoginCaptchaSubmit carries SelectedImages and ResponseData. Captcha must be solved before password submission.
- 【EP-001】[acceptance-ready] SlotSelection 页面每次刷新轮换日期/时段字段名；应通过可见 Kendo DatePicker/DropDownList 的 wrapper 尺寸动态定位。可用日期嵌入 availDates；选择日期后 POST /CHN/appointment/GetAvailableSlotsByDate?data=<Data>&appointmentDate=YYYY-MM-DD，Header RequestVerificationToken，空 body。2026-11-23 实测 status=200, success=true, 36 个时段，24 个 Count>0。
- 【EP-001】[acceptance-ready] ApplicantSelection POST 302 进入 Payment；字段包含 EmailCode、TravelDate、IntendedDateOfArrival/Departure、ApplicantPhotoId、SelectedApplicants、Server*Date、Data、ResponseData、antiforgery token。微信支付二维码页 GET /CHN/payment/paymentqr?idData=<opaque>，二维码为页面内 data:image base64；状态轮询 GET /CHN/payment/CheckPaymentStatus?idData=<same> 每15秒一次，成功或超时跳 /CHN/payment/paymentresponse?idData=<same>。本次金额 CNY 114，二维码已保存 run/payment_qr.png。
- 【EP-001】[delivered] 已实现 run/appointment_api.py：load_dates 解析 availDates 与轮换字段；get_slots 查询日期时段；select_slot 提交动态日期/时段字段；submit_applicant 提交 OTP/行程/申请人/照片；create_wechat_qr 返回二维码字节、金额、订单号、idData、状态接口。新增 login_session 和 appointment_example.py。py_compile、动态字段/提交 payload 固件、二维码解析固件均通过。
- 【EP-001】Recovery flow reached payment response parsing, then crashed locally because get_appointment_number contains an invalid regex beginning with ??; inspect the saved payment_response_page before changing network logic.
- 【EP-001】Confirmed order CAN-VL7G9GZBYM returns an already-processed page without appointment number, while saved successful payment response 20261201_172221 contains Appointment No CAN150703311626. Added order-matched saved-response recovery; end-to-end recovery downloaded a 398225-byte PDF and updated server record 1873.
- 【EP-001】Invalid QR root cause confirmed: BLS payment QR page for server_1878 returned CNY 0 and no order number; QR encoded /CHN/payment/PaymentResponse callback. Tightened parser to require positive amount and CAN-* order before saving/sending. Old session replay was rejected with HTTP 403, so a fresh valid order must be generated.
- 【EP-001】Corrected zero-amount semantics: CNY 0 is a child/free appointment, not an invalid QR. Payment form Id is the appointment ID and GetAppointmentLetterByAppointmentId returns the PDF directly. Record 1878 PDF downloaded (394342 bytes), uploaded, server updated, and WeCom notified. Main flow now skips QR notification for zero amount and downloads immediately by appointment ID.
- 【EP-001】北京中心已捕获：SlotSelection 页面内嵌 availDates；时间查询 POST /CHN/appointment/GetAvailableSlotsByDate，参数 data+appointmentDate，需 RequestVerificationToken、X-Requested-With、Referer；深圳/广州/福州/上海/南京/杭州保留原流程。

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

> ⚠ 未沉淀调用示例（无 `run/pure-*`、无 `run/local-repro-example.js`、deliveryRequirements 也无运行命令）。
> 若已还原算法或 run/ 下有可执行成品脚本，本段强制非空且自包含；请补全并删除本告警：
- 依赖与安装命令：（如 `pip install pycryptodome` / `npm i`）
- 完整运行命令：（如 `node run/local-repro-example.js`）
- 样例输入：（脱敏）
- 预期输出片段：（脱敏）
- API 任务：完整请求（method/url/headers/body）与响应样本片段

