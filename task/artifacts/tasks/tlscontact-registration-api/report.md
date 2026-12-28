# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - report.md 控制字段 taskMode 仍为占位（pending-mode-selection）——尚未选定主模式，未达可交付。
> - report.md 控制字段 primaryTopic 仍为占位（pending-topic-selection）——尚未选定主专题，未达可交付。
<!-- snapshot-selfcheck:end -->



## 任务摘要

- workspaceRoot: D:\pythonPj\task
- taskLocalRoot: D:\pythonPj\task\artifacts\tasks\tlscontact-registration-api
- artifactTruthRoot: D:\pythonPj\task\artifacts\tasks\tlscontact-registration-api
- workspaceKind: external-workspace
- taskMode: 本地复现 / Port
- fallbackMode: (none)
- deliverableTier: local-reproduction
- primaryTopic: protocol
- secondaryTopics: anti-debug, framework-runtime
- claimLevel: delivered
- evidenceStatus: validated-delivery
- whyNotDeliveredYet: n/a
- acceptanceGap: 
- nextEvidenceGate:

## 当前阶段

- 当前阶段：`Close`
- 活跃切入点：

## 任务契约

- 目标: Deliver a tested Python reconstruction with send-code and verify-code JSON endpoints.
- 不可退让约束: retain one upstream session across both steps | omit session values from API output | discover current action IDs dynamically
- 当前交付层级: local-reproduction
- 完成判据: Python compilation passes | self-test passes | live action discovery passes | local API smoke test passes | browser observation covers success and error branches
- 禁止冒充完成的替代态: Only opening the page or listing network requests | Capturing requests without runnable reconstruction | Generating code before compilation and repeatable verification | Passing local smoke tests without observing the successful browser branch

## 自动续跑决策

- 执行状态：`completed`
- 暂停类别: none
- 暂停原因: 
- 下一可执行动作：``

## 执行状态机

- 当前执行状态: Port
- 主切入点: EP-001
- 主模式: 本地复现 / Port
- 主专题: protocol
- 辅助专题: anti-debug, framework-runtime
- 当前微路线: browser observation -> request reconstruction -> local API verification
- 当前实验类别: request acceptance
- 当前轮次预算: 2
- 当前已消耗轮次: 2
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
- acceptancePath: run/verify_registration_api.py and the observed browser success branch
- validators: generic-contract
- completionBlockedBy: 
- userRejectedApproaches: （无）

## 关键线索

- [provisional] 页面已加载到 Create your account；初始 XHR/fetch 基线仅观察到 Next.js RSC 对 /login 的预取请求，后续以用户实际操作触发的请求作为接口定位边界。 {EP-001}
- [provisional] 捕获注册发送验证码 Server Action：POST /registration?issuer=cnSZX2nl，next-action=7f9d72cdd0b6c85719dc4f0ae6a8ad86898dec3b1f，multipart 字段包含 EMAIL、legalConsent、captchaToken 和 action state；响应 status=OK,result=emailSent。 {EP-001}
- [provisional] 捕获验证码校验 Server Action：POST 同一路径，next-action=7fe5a62fc551ecfeabb9a1f7769e50b52a53d0f454，multipart 字段包含 CODE、captchaToken 和 issuer/email/action state；测试码响应 status=INVALID,error=ACC_E00009。 {EP-001}
- [delivered] Correct email code produced the _auth_session cookie name and navigated to /workflow/applicants-information/{issuer}/{applicationId}; no secret value was recorded.（验证：Observed in the pinned Chrome DevTools session after the user clicked Confirm.；影响：Confirms the successful registration acceptance boundary.；行动：Implemented authenticated=true detection in the Python client.） {EP-001}
- [delivered] Captured Turbopack chunk maps sendRegistrationOtp and otpRegistration to the observed Next-Action IDs.（验证：Saved registration-actions.js and live bootstrap discovery returned the same IDs.；影响：Allows dynamic action discovery instead of a fixed build ID.；行动：Implemented script scanning in pure_tlscontact_registration.py.） {EP-001}
- [delivered] Repeatable verifier passed parser/request-shape tests, live read-only action discovery, API health 200, and missing-flow 404.（验证：python run/verify_registration_api.py exited 0.；影响：Satisfies local reproduction and API verification criteria.；行动：Prepared delivery artifacts and documentation.） {EP-001}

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

- 使用固定的 Chrome DevTools 会话打开注册页，先记录页面加载后的网络基线，再由用户在同一会话中实际填写邮箱、同意条款并点击继续。
- 从该次点击定位到 Next.js Server Action 请求：`POST /registration?issuer=cnSZX2nl`，载体为 multipart/form-data，响应为 React Server Components 文本流。
- 在验证码页面分别观察错误验证码和正确验证码。错误分支返回 `status=INVALID`、`error=ACC_E00009`；正确分支写入 `_auth_session` 并跳转到申请人信息页面。
- 沿请求中的 `next-action` 回溯已加载的 Turbopack chunk，确认动作名为 `sendRegistrationOtp` 与 `otpRegistration`，并保存真实脚本和请求/响应样本。
- 根据真实样本实现 Python 客户端和本地 JSON API；动作 ID 不写死在运行流程中，而是在启动时从当前页面脚本动态发现。

## 主要算法说明

- 运行时：Next.js App Router + Turbopack；业务调用采用 React Server Actions/RSC 响应流。
- 发送动作：multipart 字段为 `_1_email`、`_1_legalConsent`、`_1_captchaToken`、`0`。字段 `0` 携带 issuer、初始 action state 和 React 引用占位符。
- 验证动作：multipart 字段为 `_1_code`、`_1_captchaToken`、`0`。字段 `0` 携带 issuer、email、上一轮 action state 和引用占位符。
- 必要请求头为 `Next-Action`、`Next-Router-State-Tree`、`Origin`、`Referer`，并在同一个 HTTP Session 中保持 Cookie。
- RSC 解析器逐行识别 `序号:JSON` 片段，递归提取含 `status` 的动作结果。认证成功以会话中出现 `_auth_session` 为判据，只对外返回 Cookie 名称而不输出值。
- 动作发现器扫描注册页 script src，再从压缩脚本中把动作名称与邻近的 40–64 位十六进制 Server Action ID 配对，因此站点重新构建后可重新发现当前 ID。

## 难点与对抗

- 页面没有传统 JSON XHR，而是 Next.js Server Action + RSC 文本流；通过实际点击的 request initiator 和 `next-action` 头确认了真实业务边界。
- 动作 ID 长度实测为 42 位，不是最初假设的 40 位。用保存的真实 chunk 重放后把发现规则放宽到 40–64 位，并再次通过在线发现验证。
- 验证码成功请求会触发页面导航，DevTools 中响应体可能因导航中止而为空；以响应 `Set-Cookie`、浏览器 Cookie 状态和最终落地 URL 三项共同确认成功状态。
- 站点可能按风险策略启用验证码挑战，因此接口保留 `captcha_token` 输入并原样提交，不生成或规避挑战令牌。
- 本地 API 使用 15 分钟内存 flow 保存同一上游 Session，避免发送验证码和确认验证码落在不同 Cookie 会话。

## 调用示例

- 成品脚本: run/pure_tlscontact_registration.py
- 依赖与安装命令: （待补：如 pip install / npm i）
- 完整运行命令: node run/local-repro-example.js
- 样例输入: ⚠ 待补（脱敏）
- 预期输出片段: run/verify_registration_api.py and the observed browser success branch
- API 调用示例: run/web-replay.js

## 本地复现交付

- 本地算法实现: run/pure_tlscontact_registration.py
- 调用示例: run/local-repro-example.js
- API 调用示例: run/web-replay.js
- 运行命令: node run/local-repro-example.js
- 样例输入: 
- 输出 / 响应摘要: run/verify_registration_api.py and the observed browser success branch

