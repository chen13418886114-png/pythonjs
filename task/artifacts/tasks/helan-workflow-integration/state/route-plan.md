<!-- generated: route-plan; source=state/route-state.json; do-not-edit-directly -->

# 路线计划

生成时间: 2026-12-23T10:44:56.912Z
任务摘要: helan-workflow-integration
最终交付: report.md + run/*

## 当前状态

- 活跃线路: (none)
- 活跃切入点: (none)
- VM 分诊: not-applicable
- 执行状态: completed
- 可自动续跑: no
- 下一可执行动作: (none)
- 工作区根目录: D:\pythonPj\task
- task-local 根目录: D:\pythonPj\task\artifacts\tasks\helan-workflow-integration
- 产物真源根目录: D:\pythonPj\task\artifacts\tasks\helan-workflow-integration
- 工作区模式: external-workspace
- 当前必须执行: no
- 暂停类别: none
- 暂停原因: (none)
- 外部情报状态: not-started
- 外部情报查询: (none)
- 外部情报引用数: 0
- 外部情报草案数: 0
- 同步状态: closeout-completed
- claimLevel: delivered
- acceptanceGap: (none)
- 下一证据门: (none)

## 线路定义

### 协议闭环与邮箱 OTP

- 目标: helanFromInline.py
- 输入依赖: 服务器记录、TLS route state、邮箱账户、预约 PDF
- 输出格式: 协议版修改、补丁、验证、回滚
- 优先级: high
- 检查点: 

### 正式验证与收尾

- 目标: 四角色协议 artifact
- 输入依赖: verify-once、task-close、assert-can-reply
- 输出格式: validated deliverable
- 优先级: high
- 检查点: 

## 切入点循环

- 原则: topic 提供能力边界，entrypoint 决定当前优先探哪一刀。
- 并行上限: 同时只保留 1 到 2 个活跃切入点。
- Pivot 规则: 若最小 probe 无效，则 park / exhaust 后切换或进入 retrospective。

#### EP-001 协议状态机与邮箱验证码闭环

- 假设: 服务器记录、Next.js Server Action 与 IMAP 邮箱可组成无 UI 点击的完整流程。
- 关联专题: protocol, session, framework-runtime
- 对应线路: A
- 选择理由: 复合场景先做中性分诊，避免一开始就把某个 topic 误当成唯一主线。
- 启动成本: low
- 预期收益: high
- 最小探针: 离线构造注册/登录 OTP、表格、预约、PDF 上传及状态回写请求并验证回滚。
- 成功判据: 自测、补丁重建和回滚哈希全部通过。
- 失败判据: 任一状态分支、OTP 解析、补丁或回滚校验失败。
- 当前状态: SUCCESS
- 当前结论: 协议版已加入账号池与 IMAP OTP，四角色完成并通过离线事务验证。
- 成功后: 扩展该切入点并绑定更具体的 topic。
- 失败后: 切到下一个候选切入点。
- 更新时间: 2026-12-23T10:30:44.316386Z

#### EP-002 正式验证与收尾

- 假设: 四角色、专题 artifact 与 task 状态均满足 closeout 门禁。
- 关联专题: protocol, framework-runtime, session
- 对应线路: B
- 选择理由: 最新代码、自测、补丁和回滚证据已经齐备。
- 启动成本: low
- 预期收益: high
- 最小探针: 运行 node run/verify-once.mjs，再执行 task-close。
- 成功判据: verify-once、task-close、assert-can-reply 全部退出 0。
- 失败判据: 任一正式门禁输出具体缺失项。
- 当前状态: SUCCESS
- 当前结论: closeout 已完成，无需继续执行。
- 成功后: closeout
- 失败后: 按门禁输出修正后重跑
- 更新时间: 2026-12-23T10:44:56.894Z

## 协同规则

- 一旦出现高价值线索或决定性证据，立即更新 clues.md。
- route-state.json 是机器真源，Markdown 只是渲染视图。
- 复合任务要先按成本与预期收益排序候选切入点，再扩展 topic。
- task-sync / task-advance 之后若 execution.status=ready-to-continue，必须继续执行 nextExecutableAction，而不是停在状态汇报。
- 只有 execution.pauseCategory=user/risk 时才允许等待用户；其余状态要么继续推进，要么先修复 route-state working set。
- 一切“已落盘 / 已更新 / 已成功”声明，都必须先以 artifactTruthRoot 下的真实文件或最新验证结果自检。
- 若 当前必须执行=yes，则禁止用“我会继续 / 下一步继续”代替动作。
