# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - report.md 控制字段 taskMode 仍为占位（pending-mode-selection）——尚未选定主模式，未达可交付。
> - report.md 控制字段 primaryTopic 仍为占位（pending-topic-selection）——尚未选定主专题，未达可交付。
> - workspace 根目录散落 4 个本任务产物（dealApi.py, eform_test_data.py, getTokenClassMyT.py, mainAllProcessMyT.py），违反红线2；请移入 artifacts/tasks/vfs-create-appointment-code/run/（脚本/样本）或 state/（中间数据），否则 task-close 会被门禁拦下。
<!-- snapshot-selfcheck:end -->



## 任务摘要

- workspaceRoot: D:\pythonPj\task\vfs\search
- taskLocalRoot: D:\pythonPj\task\vfs\search\artifacts\tasks\vfs-create-appointment-code
- artifactTruthRoot: D:\pythonPj\task\vfs\search\artifacts\tasks\vfs-create-appointment-code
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

- [provisional] 已用固定 chrome-devtools 会话打开 VFS 登录页；页面版本 AR-8.0.39，Cloudflare Turnstile 初始质询成功。初始关键请求包括 GET /configuration/fields/che/chn 与 POST https://litf-api.vfsglobal.com/data/D14906B6BA614C8C97747C352AA409D1；登录前基线截图保存为 run/login-page.png。下一步由用户在同一 Chrome 会话中操作，按关键提交动作关联 XHR/fetch 请求、请求体、响应及会话依赖。 {EP-001}
- [provisional] 最小 request-boundary 观测完成：登录页加载时先从 litf-api /data/{key-id} 获取 RSA 公钥，随后请求 lift-apicn /configuration/fields/che/chn；后者携带 route=chn/zh/che 与动态 clientsource。配置响应确认登录启用 Cloudflare CAPTCHA、预约业务启用 OTP、最大申请人 5、日期格式 dd-MM-yyyy、会话预订时限 30 分钟。具体临时 bearer/cookie 值不落盘。 {EP-001}
- [provisional] 登录提交前基线已记录：当前页面仍为 /chn/zh/che/login，表单已填写且 Turnstile 成功，登录按钮可用；当前捕获请求最高 reqid=77，后续以 reqid>77 的新增 XHR/fetch 作为本次登录提交差分。用户邮箱、密码及临时安全字段不落盘。 {EP-001}
- [provisional] 登录提交差分已记录：reqid=93 POST /user/login（application/x-www-form-urlencoded），业务字段为 username、RSA 加密 password、missioncode、countrycode、languageCode、captcha_version、captcha_api_key；成功响应包含 accessToken/isAuthenticated/角色与账户状态，服务端设置 lt_sn。进入 dashboard 后 reqid=105 POST /appointment/application，JSON 字段 countryCode、missionCode、loginUser、languageCode、visaToken，使用 authorize=accessToken；当前响应 code=1041 No Applicant exists。具体账号、令牌、验证码、cookie 和密文值未写入线索。后续请求差分基线最高 reqid=119。 {EP-001}
- [provisional] 已进入目标创建流程 Step 1 /application-detail。当前选择中心 SZX、主类别 C、子类别 C11 后触发 reqid=148 POST /appointment/CheckIsSlotAvailable；请求字段 countryCode、missionCode、vacCode、visaCategoryCode、roleName、loginUser、payCode，响应 earliestDate 与按申请人数分组的 earliestSlotLists。当前页面可点击继续，提交前请求基线最高 reqid=150。账号与临时鉴权值不落盘。 {EP-001}
- [provisional] Step 1 继续后进入 /your-details。页面载入差分包含 GET /vas/vasbyvac/che/chn/SZX、GET /master/gender/zh-CN、GET /master/nationality/zh-CN。申请人表单必填字段：firstName、lastName、gender、dateOfBirth、nationality、passportNumber、passportExpiryDate、dialCode、contactNumber、email；按钮为保存，页面要求等待约25秒后保存。填表提交前差分基线最高 reqid=180。具体个人资料不落盘。 {EP-001}
- [provisional] 提交前完整表单样本已保存到 run/applicant-form-fixture.json，包含流程代码与申请人字段实际值；Angular 下拉控件显示值为女性、中国。当前提交前网络基线最高 reqid=211，后续 reqid>211 用于定位保存申请人/生成预约编码请求。 {EP-001}
- [provisional] 服务端 eligibility 422 明确要求 genderId、nationalityId、expiryDate，flowSequence 必须为数组；禁止 gender、nationality、passportExpiryDate。握手与 external-login 已成功，当前边界仅为 eligibility payload schema。 {EP-001}
- [provisional] CHE appSchema 确认 eligibility 必填 genderId/nationalityId/expiryDate/visaTypeId，flowSequence 为六阶段数组；已同步代码并使用创建申请人响应中的姓名。 {EP-001}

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
- 【EP-001】已用固定 chrome-devtools 会话打开 VFS 登录页；页面版本 AR-8.0.39，Cloudflare Turnstile 初始质询成功。初始关键请求包括 GET /configuration/fields/che/chn 与 POST https://litf-api.vfsglobal.com/data/D14906B6BA614C8C97747C352AA409D1；登录前基线截图保存为 run/login-page.png。下一步由用户在同一 Chrome 会话中操作，按关键提交动作关联 XHR/fetch 请求、请求体、响应及会话依赖。
- 【EP-001】最小 request-boundary 观测完成：登录页加载时先从 litf-api /data/{key-id} 获取 RSA 公钥，随后请求 lift-apicn /configuration/fields/che/chn；后者携带 route=chn/zh/che 与动态 clientsource。配置响应确认登录启用 Cloudflare CAPTCHA、预约业务启用 OTP、最大申请人 5、日期格式 dd-MM-yyyy、会话预订时限 30 分钟。具体临时 bearer/cookie 值不落盘。
- 【EP-001】登录提交前基线已记录：当前页面仍为 /chn/zh/che/login，表单已填写且 Turnstile 成功，登录按钮可用；当前捕获请求最高 reqid=77，后续以 reqid>77 的新增 XHR/fetch 作为本次登录提交差分。用户邮箱、密码及临时安全字段不落盘。
- 【EP-001】登录提交差分已记录：reqid=93 POST /user/login（application/x-www-form-urlencoded），业务字段为 username、RSA 加密 password、missioncode、countrycode、languageCode、captcha_version、captcha_api_key；成功响应包含 accessToken/isAuthenticated/角色与账户状态，服务端设置 lt_sn。进入 dashboard 后 reqid=105 POST /appointment/application，JSON 字段 countryCode、missionCode、loginUser、languageCode、visaToken，使用 authorize=accessToken；当前响应 code=1041 No Applicant exists。具体账号、令牌、验证码、cookie 和密文值未写入线索。后续请求差分基线最高 reqid=119。
- 【EP-001】已进入目标创建流程 Step 1 /application-detail。当前选择中心 SZX、主类别 C、子类别 C11 后触发 reqid=148 POST /appointment/CheckIsSlotAvailable；请求字段 countryCode、missionCode、vacCode、visaCategoryCode、roleName、loginUser、payCode，响应 earliestDate 与按申请人数分组的 earliestSlotLists。当前页面可点击继续，提交前请求基线最高 reqid=150。账号与临时鉴权值不落盘。
- 【EP-001】Step 1 继续后进入 /your-details。页面载入差分包含 GET /vas/vasbyvac/che/chn/SZX、GET /master/gender/zh-CN、GET /master/nationality/zh-CN。申请人表单必填字段：firstName、lastName、gender、dateOfBirth、nationality、passportNumber、passportExpiryDate、dialCode、contactNumber、email；按钮为保存，页面要求等待约25秒后保存。填表提交前差分基线最高 reqid=180。具体个人资料不落盘。
- 【EP-001】提交前完整表单样本已保存到 run/applicant-form-fixture.json，包含流程代码与申请人字段实际值；Angular 下拉控件显示值为女性、中国。当前提交前网络基线最高 reqid=211，后续 reqid>211 用于定位保存申请人/生成预约编码请求。
- 【EP-001】服务端 eligibility 422 明确要求 genderId、nationalityId、expiryDate，flowSequence 必须为数组；禁止 gender、nationality、passportExpiryDate。握手与 external-login 已成功，当前边界仅为 eligibility payload schema。
- 【EP-001】CHE appSchema 确认 eligibility 必填 genderId/nationalityId/expiryDate/visaTypeId，flowSequence 为六阶段数组；已同步代码并使用创建申请人响应中的姓名。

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

