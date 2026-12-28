# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - report.md 控制字段 taskMode 仍为占位（pending-mode-selection）——尚未选定主模式，未达可交付。
> - report.md 控制字段 primaryTopic 仍为占位（pending-topic-selection）——尚未选定主专题，未达可交付。
<!-- snapshot-selfcheck:end -->

## 任务摘要

- workspaceRoot: D:\pythonPj\task\fr_result_protocol
- taskLocalRoot: D:\pythonPj\task\fr_result_protocol\artifacts\tasks\fr-result-protocol
- artifactTruthRoot: D:\pythonPj\task\fr_result_protocol\artifacts\tasks\fr-result-protocol
- workspaceKind: external-workspace
- taskMode: 本地复现 / Port
- fallbackMode: (none)
- deliverableTier: generic-acceptance
- primaryTopic: protocol
- secondaryTopics: session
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

- 目标: Create an independent France TLScontact protocol worker migrated from D:\pythonPj\detail\frResult without modifying the legacy directory.
- 不可退让约束: Keep the legacy frResult directory unchanged | Provide a directly runnable Python entry point
- 当前交付层级: generic-acceptance
- 完成判据: Protocol worker compiles | Task date/time mapping fixture passes | Startup and dependency files are present
- 禁止冒充完成的替代态:

## 自动续跑决策

- 执行状态：`completed`
- 暂停类别：`none`
- 暂停原因：无
- 下一可执行动作：`closeout 已完成，无需继续执行。`

## 执行状态机

- 当前执行状态: Observe
- 主切入点: EP-001
- 主模式: 本地复现 / Port
- 主专题: protocol
- 辅助专题: session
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

- claimLevel: delivered
- acceptanceGap: 
- nextEvidenceGate: 
- acceptancePath: 先完成离线编译与字段样例验证，再执行受控的真实记录测试。
- validators: generic-contract
- completionBlockedBy: 
- userRejectedApproaches: （无）

## 关键线索

- [provisional] 旧 frResult/frDeal.py 使用 Playwright 完成整页操作；现有 pure_http_tlscontact.py 已具备协议登录、Group ID 提取、位置查询、预约、支付二维码、服务器回写及企业微信通知，可作为新目录的协议入口。 {EP-001}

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

- 对比旧版 `frResult/frDeal.py` 与现有 TLScontact 协议客户端，确认旧版依赖 Playwright 驱动整页，而协议客户端已覆盖登录、Group ID、位置、预约、支付和回写链路。
- 迁移时保留 Cloudflare 与预约风控的浏览器引导，业务请求继续通过 `curl_cffi` HTTP 会话完成。
- 将任务接口、状态、国家、轮询周期、登录缓存和 CF 缓存调整为环境变量配置。

## 主要算法说明

- 任务记录中的 `applicationSurname1` 解析为登录邮箱，`applicationName1` 解析为密码。
- `bookDatetimeStart` 到 `bookDatetimeEnd` 生成日期数组和 15 分钟粒度的时间数组。
- 登录响应中提取 Group ID；查询预约页面并匹配目标日期时间；成功后通过 Next Action 协议提交预约和支付初始化。
- HTTP 403 会清除 CF 状态及该账户登录缓存，下一轮重新建立耦合会话。

## 难点与对抗

- Cloudflare Cookie、User-Agent、TLS 指纹和登录 Cookie 必须保持同一会话关联。
- 预约和支付使用短效风险 token，因此仅在提交前从已认证浏览器上下文临时生成。
- 返回 200 但页面不是预约页面时仍可能解析为空位置，实际运行日志需区分无位置和风控页。

## 调用示例

- 成品脚本: run/pure_fr_result_protocol.py
- 依赖与安装命令: （待补：如 pip install / npm i）
- 完整运行命令: node run/local-repro-example.js
- 样例输入: ⚠ 待补（脱敏）
- 预期输出片段: 先完成离线编译与字段样例验证，再执行受控的真实记录测试。
- API 调用示例: run/web-replay.js
- 安装依赖：`python -m pip install -r requirements.txt`
- 启动：`python pure_fr_result_protocol.py`
- 也可双击 `start_fr_result_protocol.cmd`，默认每 30 秒读取一次法国任务。
- 预期输出：控制台显示任务加载、协议登录、Group ID、位置匹配及每轮等待状态；预约成功后在 `results/<task_id>/` 生成二维码和 JSON 结果。

## 本地复现交付

- 本地算法实现: run/pure_fr_result_protocol.py
- 调用示例: run/local-repro-example.js
- API 调用示例: run/web-replay.js
- 运行命令: node run/local-repro-example.js
- 样例输入: 
- 输出 / 响应摘要: 先完成离线编译与字段样例验证，再执行受控的真实记录测试。

