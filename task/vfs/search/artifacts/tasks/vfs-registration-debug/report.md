# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - report.md 控制字段 taskMode 仍为占位（pending-mode-selection）——尚未选定主模式，未达可交付。
> - report.md 控制字段 primaryTopic 仍为占位（pending-topic-selection）——尚未选定主专题，未达可交付。
> - workspace 根目录散落 3 个本任务产物（dealApi.py, getTokenClassMyT.py, mainAllProcessMyT.py），违反红线2；请移入 artifacts/tasks/vfs-registration-debug/run/（脚本/样本）或 state/（中间数据），否则 task-close 会被门禁拦下。
<!-- snapshot-selfcheck:end -->












## 任务摘要

- workspaceRoot: D:\pythonPj\task\vfs\search
- taskLocalRoot: D:\pythonPj\task\vfs\search\artifacts\tasks\vfs-registration-debug
- artifactTruthRoot: D:\pythonPj\task\vfs\search\artifacts\tasks\vfs-registration-debug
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

- [provisional] 已打开德国注册入口 https://visa.vfsglobal.com/chn/zh/deu/register；当前页面包含邮箱、密码、确认密码、国际区号、手机号、三项同意勾选、Cloudflare Turnstile 与继续按钮。后续跟随用户演示，重点记录注册提交请求、响应与失败位置。 {EP-001}
- [provisional] 完成注册页最小网络基线观测：业务配置请求 lift-apicn.vfsglobal.com/configuration/fields/deu/chn 返回 200；Cloudflare Turnstile 已发起 challenge，但其中 brunhild 子域解析失败且 PAT 请求返回 401，页面继续按钮当前禁用。等待用户实际填写并提交后捕获注册业务接口。 {EP-001}
- [provisional] 用户已在德国注册流程点击下一步；开始捕获该动作后的页面状态、业务请求和响应，用于后续接口故障对照。 {EP-001}
- [provisional] 点击下一步后命中 POST https://lift-apicn.vfsglobal.com/user/generateuserotp，HTTP 200。请求头关键项：route=chn/zh/deu、clientsource=动态密文；JSON 字段：req(加密注册数据)、hmac、missionCode=deu、countryCode=chn、languageCode=zh-CN、captcha_version=cloudflare-v1、captcha_api_key(Turnstile 动态令牌)、otpChannel。响应：isOTPSend=true、otpResendLimit=0、otpExpiredMinutes=5、error=null。页面已进入一次性验证码输入阶段，Turnstile 显示成功。 {EP-001}
- [provisional] 用户已输入 OTP 并点击 Register；开始捕获正式注册请求、服务端响应和页面跳转结果。 {EP-001}
- [provisional] 正式注册接口已确认：POST https://lift-apicn.vfsglobal.com/user/registration，HTTP 200。请求头含 route=chn/zh/deu、动态 clientsource；请求 JSON 字段为 emailid、password(RSA/密文)、confirmPassword(RSA/密文)、processPerDataAgreed、intTransPerDataAgreed、termAndConditionAgreed、missioncode=deu、countrycode=chn、languageCode=zh、dialcode、contact、captcha_version=cloudflare-v1、captcha_api_key(动态)、otp、cultureCode=zh-CN、IsSpecialUser=false、otpChannel。响应 code=200、error=null、expiryInDays=0，message 表示注册完成并已发送账户激活邮件。敏感邮箱、手机号、OTP 与令牌不写入摘要。 {EP-001}
- [provisional] 用户确认本地 createdAccount 德国注册流程在最终 /user/registration 返回非法 OTP，而同一浏览器流程成功。首要假设：本地生成 OTP 与注册提交之间的会话/身份字段不一致，或 OTP 字段读取/字符串处理错误。 {EP-001}
- [provisional] 用户开始演示付款后页面快速获取预约信的流程；观察目标切换为付款完成后的订单状态、预约状态更新及预约信下载请求，并与接口侧约 30 分钟延迟对照。 {EP-001}
- [provisional] 用户已打开付款/预约信相关页面；开始记录当前页面状态及最新业务请求。 {EP-001}
- [provisional] 付款演示已到 Allinpay 收银台。入口 checkout 查询参数包含 trxSerNo/orderNo/merchantNo/tranMerNo/lang/code。页面订单查询 GET CbOrgTranPayController_orderQuery/{merchantNo}/{trxSerNo} 返回 orderStatus=1000、orderAmount=42600、currency=CNY、countryBcode=DEU，并给出 VFS frontUrl Payment/AllinpayPaymentHandler?REF=...&PGCODE=ALLINPAY。支付方式请求 POST CbOrgTranPayController_getBcodePayTypeByBcode，body merchantNo+bcode=DEU，返回 CNP_CONSUME 与 WX_SCAN。当前尚未点击 Confirm Payment。敏感订单标识不写入摘要。 {EP-001}
- [provisional] 用户已点击 Confirm Payment；开始捕获支付发起请求及后续页面/订单状态。 {EP-001}
- [provisional] 点击 Confirm Payment 后发起 POST CbOrgTranPayController_cashierOrder，body 包含 merchantNo/orderNo/trxSerNo/language=en/collectFlag=0/payType=WX_SCAN，返回 payInfo 二维码 URL。页面进入 checkoutEwm，并约每 2 秒轮询 orderQuery。订单状态已由 1000 变为 2000，但当前页面仍显示微信二维码倒计时，说明 2000 更像支付已发起/等待支付，而非最终付款成功。 {EP-001}
- [provisional] 用户确认已完成实际付款；开始捕获支付终态、Allinpay 回跳 VFS 请求及预约信生成/下载链路。 {EP-001}
- [provisional] 付款成功后的关键回跳链已捕获：Allinpay GET frontRedirect/{tranMerNo}/{trxSerNo} 返回 302；随后访问 online.vfsglobal.com/PG-Component/Payment/AllinpayPaymentHandler，查询数据含 REF、PGCODE=ALLINPAY、merchantNo、orderNo、orderStatus=0000；再 301 跳转至 visa.vfsglobal.com/chn/en/deu/confirmation?PaymentStatus=True&RequestRefNo={REF}&TransactionId={trxSerNo}&token=。confirmation 因当前未登录最终导航到德国 login。由此可见页面快速生效依赖支付网关 frontRedirect→VFS PaymentHandler 主动确认，而不是单纯等待后台定时同步。 {EP-001}
- [provisional] 用户确认预约信下载方法为 saveFile；接口本身已有，但付款后立即调用时无文件，约 30 分钟后才可下载。结合浏览器证据，缺口定位在 saveFile 前未执行 AllinpayPaymentHandler 即时支付确认链。 {EP-001}
- [provisional] 付款成功后的关键确认入口为 Allinpay frontRedirect/{tranMerNo}/{trxSerNo}，它会携带真实支付结果跳转到 VFS AllinpayPaymentHandler；实现应从 payFullUrl 的真实重定向 URL 提取交易号，后台重试 frontRedirect，确认 PaymentStatus=True 后再调用 saveFile。 {EP-001}
- [provisional] 已在 dealApi.py 增加 confirmAllinpayPayment：从 PayRequest 真实跳转解析 tranMerNo/trxSerNo，调用 frontRedirect，并严格校验 VFS 最终 URL 的 PaymentStatus=True 与 RequestRefNo；已在 mainAllProcessMyT.py 付款链接生成处启动去重后台线程，延迟 240 秒后轮询确认，确认后轮询 downloadpdf，复用 saveFile 上传并回写服务器。py_compile 与离线重定向回放通过。 {EP-001}
- [provisional] 任务自带 verify-once 未通过的原因是旧 taskContract/route 占位字段及 workspace 扫描把业务源码 dealApi.py、mainAllProcessMyT.py、getTokenClassMyT.py 误判为应搬入 artifacts 的散落产物；业务源码必须保留原目录，因此不执行自动搬移。当前代码级验证仍为 py_compile PASS、Allinpay 离线重定向回放 PASS。 {EP-001}
- [provisional] Chrome 最小观测确认真实链路：GET openmer /CbOrgTranPayController_frontRedirect/{tranMerNo}/{trxSerNo} 返回 302 到 online.vfsglobal.com/PG-Component/Payment/AllinpayPaymentHandler，随后 301 到 confirmation?PaymentStatus=True&RequestRefNo=...&TransactionId=...；与新增实现的 URL 构造和成功判定一致。 {EP-001}
- [provisional] 为避免后台重新打开 PayRequest 生成不同 trxSerNo，新增 resolveAllinpayCheckoutUrl：生成付款链接时只解析一次最终 openmer 链接，并将该链接同时回传服务器和交给后台线程；离线测试覆盖 PayRequest→固定 checkout URL→frontRedirect→PaymentStatus=True，全链 PASS。 {EP-001}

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
- 【EP-001】已打开德国注册入口 https://visa.vfsglobal.com/chn/zh/deu/register；当前页面包含邮箱、密码、确认密码、国际区号、手机号、三项同意勾选、Cloudflare Turnstile 与继续按钮。后续跟随用户演示，重点记录注册提交请求、响应与失败位置。
- 【EP-001】完成注册页最小网络基线观测：业务配置请求 lift-apicn.vfsglobal.com/configuration/fields/deu/chn 返回 200；Cloudflare Turnstile 已发起 challenge，但其中 brunhild 子域解析失败且 PAT 请求返回 401，页面继续按钮当前禁用。等待用户实际填写并提交后捕获注册业务接口。
- 【EP-001】用户已在德国注册流程点击下一步；开始捕获该动作后的页面状态、业务请求和响应，用于后续接口故障对照。
- 【EP-001】点击下一步后命中 POST https://lift-apicn.vfsglobal.com/user/generateuserotp，HTTP 200。请求头关键项：route=chn/zh/deu、clientsource=动态密文；JSON 字段：req(加密注册数据)、hmac、missionCode=deu、countryCode=chn、languageCode=zh-CN、captcha_version=cloudflare-v1、captcha_api_key(Turnstile 动态令牌)、otpChannel。响应：isOTPSend=true、otpResendLimit=0、otpExpiredMinutes=5、error=null。页面已进入一次性验证码输入阶段，Turnstile 显示成功。
- 【EP-001】用户已输入 OTP 并点击 Register；开始捕获正式注册请求、服务端响应和页面跳转结果。
- 【EP-001】正式注册接口已确认：POST https://lift-apicn.vfsglobal.com/user/registration，HTTP 200。请求头含 route=chn/zh/deu、动态 clientsource；请求 JSON 字段为 emailid、password(RSA/密文)、confirmPassword(RSA/密文)、processPerDataAgreed、intTransPerDataAgreed、termAndConditionAgreed、missioncode=deu、countrycode=chn、languageCode=zh、dialcode、contact、captcha_version=cloudflare-v1、captcha_api_key(动态)、otp、cultureCode=zh-CN、IsSpecialUser=false、otpChannel。响应 code=200、error=null、expiryInDays=0，message 表示注册完成并已发送账户激活邮件。敏感邮箱、手机号、OTP 与令牌不写入摘要。
- 【EP-001】用户确认本地 createdAccount 德国注册流程在最终 /user/registration 返回非法 OTP，而同一浏览器流程成功。首要假设：本地生成 OTP 与注册提交之间的会话/身份字段不一致，或 OTP 字段读取/字符串处理错误。
- 【EP-001】用户开始演示付款后页面快速获取预约信的流程；观察目标切换为付款完成后的订单状态、预约状态更新及预约信下载请求，并与接口侧约 30 分钟延迟对照。
- 【EP-001】用户已打开付款/预约信相关页面；开始记录当前页面状态及最新业务请求。
- 【EP-001】付款演示已到 Allinpay 收银台。入口 checkout 查询参数包含 trxSerNo/orderNo/merchantNo/tranMerNo/lang/code。页面订单查询 GET CbOrgTranPayController_orderQuery/{merchantNo}/{trxSerNo} 返回 orderStatus=1000、orderAmount=42600、currency=CNY、countryBcode=DEU，并给出 VFS frontUrl Payment/AllinpayPaymentHandler?REF=...&PGCODE=ALLINPAY。支付方式请求 POST CbOrgTranPayController_getBcodePayTypeByBcode，body merchantNo+bcode=DEU，返回 CNP_CONSUME 与 WX_SCAN。当前尚未点击 Confirm Payment。敏感订单标识不写入摘要。
- 【EP-001】用户已点击 Confirm Payment；开始捕获支付发起请求及后续页面/订单状态。
- 【EP-001】点击 Confirm Payment 后发起 POST CbOrgTranPayController_cashierOrder，body 包含 merchantNo/orderNo/trxSerNo/language=en/collectFlag=0/payType=WX_SCAN，返回 payInfo 二维码 URL。页面进入 checkoutEwm，并约每 2 秒轮询 orderQuery。订单状态已由 1000 变为 2000，但当前页面仍显示微信二维码倒计时，说明 2000 更像支付已发起/等待支付，而非最终付款成功。
- 【EP-001】用户确认已完成实际付款；开始捕获支付终态、Allinpay 回跳 VFS 请求及预约信生成/下载链路。
- 【EP-001】付款成功后的关键回跳链已捕获：Allinpay GET frontRedirect/{tranMerNo}/{trxSerNo} 返回 302；随后访问 online.vfsglobal.com/PG-Component/Payment/AllinpayPaymentHandler，查询数据含 REF、PGCODE=ALLINPAY、merchantNo、orderNo、orderStatus=0000；再 301 跳转至 visa.vfsglobal.com/chn/en/deu/confirmation?PaymentStatus=True&RequestRefNo={REF}&TransactionId={trxSerNo}&token=。confirmation 因当前未登录最终导航到德国 login。由此可见页面快速生效依赖支付网关 frontRedirect→VFS PaymentHandler 主动确认，而不是单纯等待后台定时同步。
- 【EP-001】用户确认预约信下载方法为 saveFile；接口本身已有，但付款后立即调用时无文件，约 30 分钟后才可下载。结合浏览器证据，缺口定位在 saveFile 前未执行 AllinpayPaymentHandler 即时支付确认链。
- 【EP-001】付款成功后的关键确认入口为 Allinpay frontRedirect/{tranMerNo}/{trxSerNo}，它会携带真实支付结果跳转到 VFS AllinpayPaymentHandler；实现应从 payFullUrl 的真实重定向 URL 提取交易号，后台重试 frontRedirect，确认 PaymentStatus=True 后再调用 saveFile。
- 【EP-001】已在 dealApi.py 增加 confirmAllinpayPayment：从 PayRequest 真实跳转解析 tranMerNo/trxSerNo，调用 frontRedirect，并严格校验 VFS 最终 URL 的 PaymentStatus=True 与 RequestRefNo；已在 mainAllProcessMyT.py 付款链接生成处启动去重后台线程，延迟 240 秒后轮询确认，确认后轮询 downloadpdf，复用 saveFile 上传并回写服务器。py_compile 与离线重定向回放通过。
- 【EP-001】任务自带 verify-once 未通过的原因是旧 taskContract/route 占位字段及 workspace 扫描把业务源码 dealApi.py、mainAllProcessMyT.py、getTokenClassMyT.py 误判为应搬入 artifacts 的散落产物；业务源码必须保留原目录，因此不执行自动搬移。当前代码级验证仍为 py_compile PASS、Allinpay 离线重定向回放 PASS。
- 【EP-001】Chrome 最小观测确认真实链路：GET openmer /CbOrgTranPayController_frontRedirect/{tranMerNo}/{trxSerNo} 返回 302 到 online.vfsglobal.com/PG-Component/Payment/AllinpayPaymentHandler，随后 301 到 confirmation?PaymentStatus=True&RequestRefNo=...&TransactionId=...；与新增实现的 URL 构造和成功判定一致。
- 【EP-001】为避免后台重新打开 PayRequest 生成不同 trxSerNo，新增 resolveAllinpayCheckoutUrl：生成付款链接时只解析一次最终 openmer 链接，并将该链接同时回传服务器和交给后台线程；离线测试覆盖 PayRequest→固定 checkout URL→frontRedirect→PaymentStatus=True，全链 PASS。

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

