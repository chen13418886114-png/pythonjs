# 逆向报告

<!-- snapshot-selfcheck:begin -->
> ⚠ **此为 task-snapshot 中止快照，非验收交付**。以下项未达交付门槛：
> - report.md 控制字段 taskMode 仍为占位（pending-mode-selection）——尚未选定主模式，未达可交付。
> - report.md 控制字段 primaryTopic 仍为占位（pending-topic-selection）——尚未选定主专题，未达可交付。
<!-- snapshot-selfcheck:end -->














## 任务摘要

- workspaceRoot: D:\pythonPj\task\fr_result_protocol
- taskLocalRoot: D:\pythonPj\task\fr_result_protocol\artifacts\tasks\fr-result-full-protocol
- artifactTruthRoot: D:\pythonPj\task\fr_result_protocol\artifacts\tasks\fr-result-full-protocol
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

- 执行状态：`blocked-on-user`
- 暂停类别: user
- 暂停原因: Implementation and protocol path verified; live server currently has no pending France record, so server backfill awaits the next record.
- 下一可执行动作：`等待用户完成登录、补样本或其他协作动作后，再回到当前活跃阶段。`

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

- [provisional] [route-ready] 当前协议入口 run_booking_task 先调用 get_account_runtime 登录 TLS，之后 ensure_tls_applicants 才间接调用 ensure_france_visas_references；原 frDeal 顺序为先创建并保存 FRA，再进入 TLS 注册/登录。TLS 403 因此提前阻断 FRA 阶段。 {EP-001}
- [provisional] [route-ready] France-Visas 协议登录原先只读取服务器 fillFormPassword/emailPassword，但 frDeal 的真实凭据来自 dictPassword/dictEmailPassword；已迁移映射并保持服务器字段优先。入口现为 FRA 协议创建/回写 -> TLS 账号获取/CF/登录 -> TLS 申请人同步 -> 查位预约。 {EP-001}
- [route-ready] input-boundary diff 已完成：对比 frDeal.main 与 run_booking_task，确认主阻塞是协议编排顺序，旧协议入口在 FRA 创建前调用 TLS login；已调整为 FRA 创建与服务器回写先行。（track=A；验证：inspect.getsource 顺序测试 test_booking_flow_creates_fra_before_tls_login 通过；完整单元测试 8/8 通过；py_compile 通过。；影响：TLS 403 不再阻断缺失 FRA 的创建阶段。；行动：下一条高价值边界为真实 France-Visas 协议登录/创建 FRA 的服务端验收。） {EP-001}
- [provisional] [provisional] FRA->TLS 顺序已生效；真实运行现停在 FranceVisasHTTP.login 的 _submit_control，说明登录页已获取但当前 selector/标签未覆盖实际 JSF 登录提交边界。下一步直接观测登录页 form 与 controls。 {EP-001}
- [route-ready] 真实 DOM 观测确认 France-Visas 已使用 Keycloak OIDC：form#kc-form-login，POST action=/realms/usager/login-actions/authenticate，字段 username/password/credentialId，提交按钮为中文登录。旧协议按英文按钮文本查找导致失败；已改为 Keycloak 表单直接 POST，并保留旧页面兼容。（track=A；验证：Chrome DevTools DOM/form action 观测；Keycloak 本地表单测试通过；全套 9/9 单元测试及 py_compile 通过。；影响：France-Visas 登录不再依赖页面语言和按钮文本。；行动：等待包含缺失 FRA 的记录进行真实 OIDC 登录与创建 FRA 验收。） {EP-001}
- [provisional] [provisional] Keycloak 修正后真实运行仍未发现 form#kc-form-login；协议响应最终 URL 正确，但响应体与浏览器完整 DOM 不同，问题收敛到 Keycloak HTML 获取/渲染边界，而非提交按钮语言。 {EP-001}
- [acceptance-ready] Keycloak 原始响应为 React shell，无服务端 form DOM；动态提交边界位于 kcContext.url.loginAction。已实现从原始 HTML 解码 loginAction（含 \\u0026）并直接 POST username/password/credentialId，携带 Origin/Referer。（track=A；验证：在线只读探针：curl_cffi 返回 24685 字节，loginAction_found=True，包含 session_code；本地 11/11 测试与 py_compile 通过。；影响：协议登录不再依赖浏览器渲染后的 DOM。；行动：等待用户重新运行真实账号流程，验证 OIDC 回调/OTP 或下一页面。） {EP-001}
- [provisional] [provisional] Keycloak 登录已通过，真实运行进入 create_application 后找不到旧 PrimeFaces select formStep1:visas-selected-nationality；说明登录后的 France-Visas 申请页面结构/入口状态需要浏览器实测。用户要求先用页面完成 FRA 调试。 {EP-001}
- [provisional] Browser validation reached France-Visas Step 1 after Keycloak credentials plus email OTP. Confirmed formAccueilUsager create control, formStep1 real select IDs ending in _input, and PrimeFaces partial AJAX contract. Updated protocol client to select the correct form, handle dynamic Keycloak loginAction/OTP with zmail, post jakarta.faces partial AJAX requests from onchange source/execute/render, merge XML updates and refresh ViewState. 14 unit tests and py_compile pass. Full FRA creation awaits a newly retrievable server record because fr_1892 is no longer returned.（验证：python -m unittest artifacts/tasks/fr-result-full-protocol/run/test_full_protocol.py; python -m py_compile artifacts/tasks/fr-result-full-protocol/run/full_fr_protocol.py；影响：Reported select-not-found failure fixed; cascading Step 1 fields now follow captured browser protocol.；行动：Rerun full_fr_protocol.py when a France record is available and continue field-by-field live validation.）
- [provisional] User added a fresh France server record, enabling resumed end-to-end protocol execution from FRA creation through TLS booking.（行动：Run full_fr_protocol.py once and inspect the first live protocol divergence.） {EP-001}
- [provisional] Fresh record fr_1892 progressed through protocol login, OTP, application creation and Step1 cascading selects until deposit town. Live France-Visas town option is Shenzhen (1SZ), while server record uses 深圳. Added explicit Chinese-to-France-Visas center mapping. A subsequent run hit transient DNS before application access and the server record was no longer returned; added bounded retry for DNS/connect/reset/timeout failures. 16 tests and py_compile pass.（验证：python -m unittest artifacts/tasks/fr-result-full-protocol/run/test_full_protocol.py; python -m py_compile artifacts/tasks/fr-result-full-protocol/run/full_fr_protocol.py；影响：Step1 city mismatch fixed and transient DNS should no longer consume a fetched record on the first failed connection.；行动：Reset or add one pending France record, then rerun end-to-end to identify the next page field.） {EP-001}
- [provisional] User reset/added the pending France record after city mapping and transient-network retry fixes.（行动：Run the full protocol worker once and inspect the next live divergence.） {EP-001}
- [provisional] Record fr_1892 progressed to purposeCategory. Browser replay confirmed Tourism exists only when previous PrimeFaces selections remain in the form. Protocol client was not persisting selected option attributes in its local DOM, so later AJAX requests sent earlier fields as blank. Fixed DOM selection persistence. Added in-process pending task cache so failed fetched records remain in the 30-second retry loop instead of being lost after the server lease. 17 tests and py_compile pass.（验证：python -m unittest artifacts/tasks/fr-result-full-protocol/run/test_full_protocol.py; python -m py_compile artifacts/tasks/fr-result-full-protocol/run/full_fr_protocol.py；影响：Cascading Step1 state is retained across AJAX calls; future live failures retry the same record without another server reset.；行动：Reset/add the record once more, then run the normal worker (without --once) to continue automatically.） {EP-001}
- [provisional] Windows Resolve-DnsName and public resolvers return application-form.france-visas.gouv.fr=172.65.182.160 and connect.france-visas.gouv.fr=172.65.185.36, while curl_cffi/libcurl returned CURLE_COULDNT_RESOLVE_HOST. Verified CurlOpt.RESOLVE for both hosts reaches the Keycloak page successfully. Added automatic system getaddrinfo-to-CurlOpt.RESOLVE fallback on DNS errors. 18 tests, py_compile, and a live France-Visas GET pass.（验证：live FranceVisasHTTP.get reached connect.france-visas.gouv.fr Keycloak page; python -m unittest ... = 18 OK；影响：curl_cffi DNS failures are bypassed using current system-resolved IPv4 addresses while preserving HTTPS hostname/SNI/certificate validation.；行动：Restart the running worker to load the fix; reset the leased record once if the restarted process no longer has it.） {EP-001}
- [provisional] User authorized continuous end-to-end live debugging and will add a fresh France record. The worker should stay active, retain the fetched task in memory, and be iteratively patched until FRA creation and downstream TLS workflow complete.（行动：Start the normal persistent worker and observe the newly added record.） {EP-001}
- [provisional] Browser Step1 replay showed Verify succeeds and exposes Next when issuing authority=China and passport dates use DD/MM/YYYY. Added authority selection, France-Visas date normalization, and explicit validation-error extraction. 19 tests and py_compile pass. Restarted persistent worker, but task API currently returns zero records because the prior process-local pending task was lost on restart.（验证：Browser showed You need a visa + Next after Verify; 19 unit tests OK；影响：Step1 protocol payload now matches the validated browser form.；行动：User must reset/add the record once; the new worker is already polling every 30 seconds.） {EP-001}
- [provisional] Live account homepage revealed maximum-group limit caused by repeated failed attempts creating new drafts. The page contains many incomplete drafts and disabled Create button. Captured first Edit application JSF command link under formAccueilUsager. Updated create_application to reuse the newest incomplete draft before creating a group, preventing further group proliferation. 20 tests and py_compile pass. Restarted worker; task API currently returns zero after the previous process consumed the record.（验证：Browser homepage showed max-group warning and Edit controls; 20 tests OK；影响：Retries now reuse an incomplete draft instead of creating a new group each cycle.；行动：Release/reset the same record once for the newly restarted worker.） {EP-001}
- [provisional] User narrowed acceptance scope to France-Visas only: complete Steps 1-6, obtain FRA reference(s), and write fra1..fra5 back to the server. TLS login/slot/booking/payment must remain out of the active execution path until FRA generation is proven.（行动：Inspect original frResult/frDeal workflow and migrate all six steps plus final server update.） {EP-001}
- [provisional] Default worker mode now continues past FRA generation into TLS applicant synchronization, slot lookup, booking and payment flow. FR_FRA_ONLY defaults to 0; set it to 1 only for FRA-only operation.（验证：25/25 tests and py_compile passed; live --once currently reports zero pending France records.；影响：Direct script execution now uses the full workflow requested by the user.；行动：Return fr_1892 to the server endpoint's bookStatue=2 result set, then rerun the worker.）

## 下一步

- 等待用户完成登录、补样本或其他协作动作后，再回到当前活跃阶段。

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
- execution.nextEntrypointId: 
- execution.nextExecutableAction: 等待用户完成登录、补样本或其他协作动作后，再回到当前活跃阶段。
- 候选切入点: EP-001
- 本轮实际验证的切入点: EP-001
- 为什么先试它: 复合场景先做中性分诊，避免一开始就把某个 topic 误当成唯一主线。
- 成功或失败的判据: 能明确缩窄主阻塞点，或激活下一条更高价值的切入点。 / 没有带来新的可执行分歧，且不能支持下一步判断。
- 切换理由 / 复盘:

## 逆向分析过程

> 以下还原链路节点由 `state/clues.md` / retrospectives 自动派生；
> 入口定位手法、为何先看该函数等叙事请在 `state/narrative.md` 的「## 逆向分析过程」补全。
- 【EP-001】[route-ready] 当前协议入口 run_booking_task 先调用 get_account_runtime 登录 TLS，之后 ensure_tls_applicants 才间接调用 ensure_france_visas_references；原 frDeal 顺序为先创建并保存 FRA，再进入 TLS 注册/登录。TLS 403 因此提前阻断 FRA 阶段。
- 【EP-001】[route-ready] France-Visas 协议登录原先只读取服务器 fillFormPassword/emailPassword，但 frDeal 的真实凭据来自 dictPassword/dictEmailPassword；已迁移映射并保持服务器字段优先。入口现为 FRA 协议创建/回写 -> TLS 账号获取/CF/登录 -> TLS 申请人同步 -> 查位预约。
- 【EP-001】input-boundary diff 已完成：对比 frDeal.main 与 run_booking_task，确认主阻塞是协议编排顺序，旧协议入口在 FRA 创建前调用 TLS login；已调整为 FRA 创建与服务器回写先行。（track=A；验证：inspect.getsource 顺序测试 test_booking_flow_creates_fra_before_tls_login 通过；完整单元测试 8/8 通过；py_compile 通过。；影响：TLS 403 不再阻断缺失 FRA 的创建阶段。；行动：下一条高价值边界为真实 France-Visas 协议登录/创建 FRA 的服务端验收。）
- 【EP-001】[provisional] FRA->TLS 顺序已生效；真实运行现停在 FranceVisasHTTP.login 的 _submit_control，说明登录页已获取但当前 selector/标签未覆盖实际 JSF 登录提交边界。下一步直接观测登录页 form 与 controls。
- 【EP-001】真实 DOM 观测确认 France-Visas 已使用 Keycloak OIDC：form#kc-form-login，POST action=/realms/usager/login-actions/authenticate，字段 username/password/credentialId，提交按钮为中文登录。旧协议按英文按钮文本查找导致失败；已改为 Keycloak 表单直接 POST，并保留旧页面兼容。（track=A；验证：Chrome DevTools DOM/form action 观测；Keycloak 本地表单测试通过；全套 9/9 单元测试及 py_compile 通过。；影响：France-Visas 登录不再依赖页面语言和按钮文本。；行动：等待包含缺失 FRA 的记录进行真实 OIDC 登录与创建 FRA 验收。）
- 【EP-001】[provisional] Keycloak 修正后真实运行仍未发现 form#kc-form-login；协议响应最终 URL 正确，但响应体与浏览器完整 DOM 不同，问题收敛到 Keycloak HTML 获取/渲染边界，而非提交按钮语言。
- 【EP-001】Keycloak 原始响应为 React shell，无服务端 form DOM；动态提交边界位于 kcContext.url.loginAction。已实现从原始 HTML 解码 loginAction（含 \\u0026）并直接 POST username/password/credentialId，携带 Origin/Referer。（track=A；验证：在线只读探针：curl_cffi 返回 24685 字节，loginAction_found=True，包含 session_code；本地 11/11 测试与 py_compile 通过。；影响：协议登录不再依赖浏览器渲染后的 DOM。；行动：等待用户重新运行真实账号流程，验证 OIDC 回调/OTP 或下一页面。）
- 【EP-001】[provisional] Keycloak 登录已通过，真实运行进入 create_application 后找不到旧 PrimeFaces select formStep1:visas-selected-nationality；说明登录后的 France-Visas 申请页面结构/入口状态需要浏览器实测。用户要求先用页面完成 FRA 调试。
- Browser validation reached France-Visas Step 1 after Keycloak credentials plus email OTP. Confirmed formAccueilUsager create control, formStep1 real select IDs ending in _input, and PrimeFaces partial AJAX contract. Updated protocol client to select the correct form, handle dynamic Keycloak loginAction/OTP with zmail, post jakarta.faces partial AJAX requests from onchange source/execute/render, merge XML updates and refresh ViewState. 14 unit tests and py_compile pass. Full FRA creation awaits a newly retrievable server record because fr_1892 is no longer returned.（验证：python -m unittest artifacts/tasks/fr-result-full-protocol/run/test_full_protocol.py; python -m py_compile artifacts/tasks/fr-result-full-protocol/run/full_fr_protocol.py；影响：Reported select-not-found failure fixed; cascading Step 1 fields now follow captured browser protocol.；行动：Rerun full_fr_protocol.py when a France record is available and continue field-by-field live validation.）
- 【EP-001】User added a fresh France server record, enabling resumed end-to-end protocol execution from FRA creation through TLS booking.（行动：Run full_fr_protocol.py once and inspect the first live protocol divergence.）
- 【EP-001】Fresh record fr_1892 progressed through protocol login, OTP, application creation and Step1 cascading selects until deposit town. Live France-Visas town option is Shenzhen (1SZ), while server record uses 深圳. Added explicit Chinese-to-France-Visas center mapping. A subsequent run hit transient DNS before application access and the server record was no longer returned; added bounded retry for DNS/connect/reset/timeout failures. 16 tests and py_compile pass.（验证：python -m unittest artifacts/tasks/fr-result-full-protocol/run/test_full_protocol.py; python -m py_compile artifacts/tasks/fr-result-full-protocol/run/full_fr_protocol.py；影响：Step1 city mismatch fixed and transient DNS should no longer consume a fetched record on the first failed connection.；行动：Reset or add one pending France record, then rerun end-to-end to identify the next page field.）
- 【EP-001】User reset/added the pending France record after city mapping and transient-network retry fixes.（行动：Run the full protocol worker once and inspect the next live divergence.）
- 【EP-001】Record fr_1892 progressed to purposeCategory. Browser replay confirmed Tourism exists only when previous PrimeFaces selections remain in the form. Protocol client was not persisting selected option attributes in its local DOM, so later AJAX requests sent earlier fields as blank. Fixed DOM selection persistence. Added in-process pending task cache so failed fetched records remain in the 30-second retry loop instead of being lost after the server lease. 17 tests and py_compile pass.（验证：python -m unittest artifacts/tasks/fr-result-full-protocol/run/test_full_protocol.py; python -m py_compile artifacts/tasks/fr-result-full-protocol/run/full_fr_protocol.py；影响：Cascading Step1 state is retained across AJAX calls; future live failures retry the same record without another server reset.；行动：Reset/add the record once more, then run the normal worker (without --once) to continue automatically.）
- 【EP-001】Windows Resolve-DnsName and public resolvers return application-form.france-visas.gouv.fr=172.65.182.160 and connect.france-visas.gouv.fr=172.65.185.36, while curl_cffi/libcurl returned CURLE_COULDNT_RESOLVE_HOST. Verified CurlOpt.RESOLVE for both hosts reaches the Keycloak page successfully. Added automatic system getaddrinfo-to-CurlOpt.RESOLVE fallback on DNS errors. 18 tests, py_compile, and a live France-Visas GET pass.（验证：live FranceVisasHTTP.get reached connect.france-visas.gouv.fr Keycloak page; python -m unittest ... = 18 OK；影响：curl_cffi DNS failures are bypassed using current system-resolved IPv4 addresses while preserving HTTPS hostname/SNI/certificate validation.；行动：Restart the running worker to load the fix; reset the leased record once if the restarted process no longer has it.）
- 【EP-001】User authorized continuous end-to-end live debugging and will add a fresh France record. The worker should stay active, retain the fetched task in memory, and be iteratively patched until FRA creation and downstream TLS workflow complete.（行动：Start the normal persistent worker and observe the newly added record.）
- 【EP-001】Browser Step1 replay showed Verify succeeds and exposes Next when issuing authority=China and passport dates use DD/MM/YYYY. Added authority selection, France-Visas date normalization, and explicit validation-error extraction. 19 tests and py_compile pass. Restarted persistent worker, but task API currently returns zero records because the prior process-local pending task was lost on restart.（验证：Browser showed You need a visa + Next after Verify; 19 unit tests OK；影响：Step1 protocol payload now matches the validated browser form.；行动：User must reset/add the record once; the new worker is already polling every 30 seconds.）
- 【EP-001】Live account homepage revealed maximum-group limit caused by repeated failed attempts creating new drafts. The page contains many incomplete drafts and disabled Create button. Captured first Edit application JSF command link under formAccueilUsager. Updated create_application to reuse the newest incomplete draft before creating a group, preventing further group proliferation. 20 tests and py_compile pass. Restarted worker; task API currently returns zero after the previous process consumed the record.（验证：Browser homepage showed max-group warning and Edit controls; 20 tests OK；影响：Retries now reuse an incomplete draft instead of creating a new group each cycle.；行动：Release/reset the same record once for the newly restarted worker.）
- 【EP-001】User narrowed acceptance scope to France-Visas only: complete Steps 1-6, obtain FRA reference(s), and write fra1..fra5 back to the server. TLS login/slot/booking/payment must remain out of the active execution path until FRA generation is proven.（行动：Inspect original frResult/frDeal workflow and migrate all six steps plus final server update.）
- Default worker mode now continues past FRA generation into TLS applicant synchronization, slot lookup, booking and payment flow. FR_FRA_ONLY defaults to 0; set it to 1 only for FRA-only operation.（验证：25/25 tests and py_compile passed; live --once currently reports zero pending France records.；影响：Direct script execution now uses the full workflow requested by the user.；行动：Return fr_1892 to the server endpoint's bookStatue=2 result set, then rerun the worker.）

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

