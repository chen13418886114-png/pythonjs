<!-- generated: task-contract; source=task.taskContract; do-not-edit-directly -->

# 任务契约

- 目标: 将登录后的预约查询和提交统一到同一 TgeBrowser 浏览器传输上下文
- 不可退让约束: 浏览器指纹、代理、Cloudflare Cookie 与业务请求保持同一环境 | 验收阶段只读查询，不提交预约
- 当前交付层级: accepted-request
- 完成判据: 真实只读日期查询通过 | 日期、时间段、预约与改约提交使用浏览器同源 fetch | Cloudflare 与网络异常进入既定恢复分支 | 56 项单元测试通过
- 禁止回退 / workaround: (none)
- 禁止冒充完成的替代态: 仅完成协议登录但未查询日期 | 仅通过单元测试但未执行真实只读查询 | 仅取得 Cloudflare clearance 但未进入业务接口 | 仅验证请求结构但未获得服务端有效日期响应
- 当前 claimLevel: delivered
- 契约状态: ready
