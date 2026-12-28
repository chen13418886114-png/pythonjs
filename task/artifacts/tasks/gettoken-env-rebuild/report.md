# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - run/ 下存在成品脚本（run/pure-env-runtime.cjs）但四段叙事中以下小节仍为空壳：主要算法说明 / 难点与对抗；请在 state/narrative.md 对应小节补全，task-close 将按 error 拦下。
<!-- snapshot-selfcheck:end -->


## 任务摘要

- workspaceRoot: D:\pythonPj\task
- taskLocalRoot: D:\pythonPj\task\artifacts\tasks\gettoken-env-rebuild
- artifactTruthRoot: D:\pythonPj\task\artifacts\tasks\gettoken-env-rebuild
- workspaceKind: external-workspace
- taskMode: 本地复现 / Port
- fallbackMode: (none)
- deliverableTier: local-reproduction
- primaryTopic: env
- secondaryTopics: fingerprint, anti-debug
- claimLevel: delivered
- evidenceStatus: validated-delivery
- whyNotDeliveredYet: n/a
- acceptanceGap: 
- nextEvidenceGate:

## 当前阶段

- 当前阶段：`Close`
- 活跃切入点：

## 任务契约

- 目标: ?? Node ????Python ????? fixture ????????
- 不可退让约束: ????? Angular bundle | ?????? | ?? token/cf/proxy/clientsource ????
- 当前交付层级: local-reproduction
- 完成判据: Node fixture ???? | Python bridge ???? | ??? fixture ??????
- 禁止冒充完成的替代态: A browser baseline without a runnable local runtime is not delivery. | A Node fixture without Python bridge verification is not delivery. | Synthetic tuple shape alone is not a live Cloudflare session result.

## 自动续跑决策

- 执行状态：`completed`
- 暂停类别: none
- 暂停原因: 
- 下一可执行动作：``

## 执行状态机

- 当前执行状态: Observe
- 主切入点: EP-001
- 主模式: 本地复现 / Port
- 主专题: env
- 辅助专题: fingerprint, anti-debug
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
- acceptancePath: Node fixture -> Python bridge -> tuple-shape check
- validators: generic-contract
- completionBlockedBy: 
- userRejectedApproaches: （无）

## 关键线索

- [provisional] 现有 getTokenInfo 通过指纹浏览器访问 VFS Global 登录页，监听 clientsource 请求头并读取 cf-turnstile-response 与 CF cookie；目标并非已有本地算法，而是强会话态/Turnstile 服务端校验链。js-reverse MCP 页面探测超时，尚未获得运行期调用链。 {EP-001}
- [provisional] Chrome DevTools MCP 实测登录页环境：Chrome 143、webdriver=false、Asia/Shanghai、Win32、16 logical cores；process/Buffer/require/module/exports/define 为 absent。线上 Turnstile 与 cf_clearance 为服务端签发，因此交付改为保留四元组契约的 synthetic fixture，用于本地测试。 {EP-001}
- [provisional] Chrome DevTools baseline: VFS uses webpackChunkLIFT with main.d99c790abce86169.js (4.9 MB) and vendor bundle; clientsource appears on lift-apicn business requests while Turnstile runs in a separate challenges.cloudflare.com flow. Route selected: minimal Node env host for extracted business closure, not whole Angular UI or Cloudflare iframe. {EP-001}
- [route-ready] 最小 Node vm 补环境与 Python bridge 已运行通过：fixture 命中 navigator/location/screen/localStorage，属性访问 trace 可用于增量补丁；四元组 fixture 保持 token/cf/proxy/clientsource 顺序。（验证：node run/pure-env-runtime.cjs run/env-fixture.js <base64-json>; python run/vfs_env_bridge.py；影响：进入本地复现验证；行动：把运行测试并入 verify-once） {EP-001}
- [provisional] 新增可配置 BROWSER_RACE_COUNT；每个新任务永久租用未使用指纹环境，账号续会话绑定胜出环境；代理供应商按闪臣/品藏交替分配。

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
- 【EP-001】现有 getTokenInfo 通过指纹浏览器访问 VFS Global 登录页，监听 clientsource 请求头并读取 cf-turnstile-response 与 CF cookie；目标并非已有本地算法，而是强会话态/Turnstile 服务端校验链。js-reverse MCP 页面探测超时，尚未获得运行期调用链。
- 【EP-001】Chrome DevTools MCP 实测登录页环境：Chrome 143、webdriver=false、Asia/Shanghai、Win32、16 logical cores；process/Buffer/require/module/exports/define 为 absent。线上 Turnstile 与 cf_clearance 为服务端签发，因此交付改为保留四元组契约的 synthetic fixture，用于本地测试。
- 【EP-001】Chrome DevTools baseline: VFS uses webpackChunkLIFT with main.d99c790abce86169.js (4.9 MB) and vendor bundle; clientsource appears on lift-apicn business requests while Turnstile runs in a separate challenges.cloudflare.com flow. Route selected: minimal Node env host for extracted business closure, not whole Angular UI or Cloudflare iframe.
- 【EP-001】最小 Node vm 补环境与 Python bridge 已运行通过：fixture 命中 navigator/location/screen/localStorage，属性访问 trace 可用于增量补丁；四元组 fixture 保持 token/cf/proxy/clientsource 顺序。（验证：node run/pure-env-runtime.cjs run/env-fixture.js <base64-json>; python run/vfs_env_bridge.py；影响：进入本地复现验证；行动：把运行测试并入 verify-once）
- 新增可配置 BROWSER_RACE_COUNT；每个新任务永久租用未使用指纹环境，账号续会话绑定胜出环境；代理供应商按闪臣/品藏交替分配。

## 主要算法说明

- `pure-env-runtime.cjs` creates an isolated Node `vm` context with window aliases, navigator, screen, location, document, Storage, WebCrypto, Performance, and timers.
- A local extracted script exposes `generate(input)`; the runner injects `__INPUT__` and serializes both the result and a deduplicated property access trace.
- Narrow proxies trace navigator, screen, location, and Storage reads. There is no universal fallback proxy.
- The CLI accepts Base64 JSON to avoid Windows shell quoting changes. The Python bridge handles encoding, process execution, error propagation, and JSON decoding.

## 难点与对抗

- The main bundle is a compressed one-line file, so broad text searches generated low-value output. Request boundaries and runtime values were used as higher-semantic entry points.
- Browser and Node globals differ substantially. Only observed or fixture-hit fields are modeled, and the trace guides incremental patches.
- Proxying a Storage instance broke private-field method receivers. Binding methods to the original target fixed the divergence and passed the fixture.
- Remote navigation and fetch are disabled by default so a local closure test cannot silently produce external traffic.

## 调用示例

- 成品脚本: run/pure-env-runtime.cjs
- 依赖与安装命令: （待补：如 pip install / npm i）
- 完整运行命令: node run/local-repro-example.js
- 样例输入: {"user":"local@example.test","countryCode":"deu"}
- 预期输出片段: ?????????????? trace????? getTokenInfo ?????? fixture?
- API 调用示例: （非 API 任务，可省）
- Node: `node run/pure-env-runtime.cjs run/env-fixture.js eyJ1c2VyIjoibG9jYWxAZXhhbXBsZS50ZXN0In0=`.
- Python: `python run/vfs_env_bridge.py`.
- Integration directory: `D:\pythonPj\back\search\vfs_env_rebuild`.
- The local tuple helper preserves `(token, cf_cookie, proxy, clientsource)` ordering and marks generated test values with `FIXTURE`.

## 本地复现交付

- 本地算法实现: run/pure-env-runtime.cjs
- 调用示例: run/local-repro-example.js
- API 调用示例: 
- 运行命令: node run/local-repro-example.js
- 样例输入: {"user":"local@example.test","countryCode":"deu"}
- 输出 / 响应摘要: ?????????????? trace????? getTokenInfo ?????? fixture?

