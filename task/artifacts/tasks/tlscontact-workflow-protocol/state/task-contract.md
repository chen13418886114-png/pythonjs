<!-- generated: task-contract; source=task.taskContract; do-not-edit-directly -->

# 任务契约

- 目标: 交付可供后续流程实现使用的 TLScontact 协议接口目录，覆盖本次实际走通的完整申请链路。
- 不可退让约束: 以 HTTP/Next.js Server Action 协议为主，不把页面点击自动化当作接口结果。 | 参数、枚举、条件字段和多申请人行为必须保留备注。 | 会话 cookie、验证码和个人申请数据只记录字段语义，不记录原始敏感值。 | 构建相关的 Action ID 必须标注为需要动态发现。
- 当前交付层级: protocol-request-catalogue
- 完成判据: 登录 OTP 的发送、校验、重发动作及会话字段已写入协议目录。 | 申请人创建、动态表单、提交、增加申请人和复用规则已写入协议目录。 | 保险、预约、线下支付、处理轮询和最终确认页状态转换已有实测证据。 | PDF 保存行为已确认属于 window.print 浏览器本地打印且不会产生业务提交。
- 禁止回退 / workaround: 不得用纯 UI 点击步骤替代协议字段与请求结构。 | 不得把源代码推断但未实测的分支标记为实测通过。
- 禁止冒充完成的替代态: 只列出 URL 而没有 Next-Action、字段和状态转换不算交付。 | 只保存网络包而没有参数与枚举说明不算交付。
- 当前 claimLevel: delivered
- 契约状态: complete
