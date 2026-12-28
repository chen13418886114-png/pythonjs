<!-- generated: task-contract; source=task.taskContract; do-not-edit-directly -->

# 任务契约

- 目标: 将 helanFromInline.py 重构为荷兰 TLScontact 协议状态机，加入邮箱 OTP 收取，完成注册回填、全员表格判断、预约、PDF 上传和状态 3 回写。
- 不可退让约束: 保持原文件字节不变 | TLScontact 站点操作用协议请求封装，不用 UI 点击作为主交付 | 验证码邮箱通过账号池与 IMAP 协议读取，保留主机、端口、登录用户、目录、超时等参数 | 仅预约成功后写 bookStatue=3 | 产出修改、补丁、验证、回滚四角色
- 当前交付层级: local-reproduction
- 完成判据: verify-once.mjs exit 0 | DIFF_FILE reconstructs MODIFIED_FILE | ROLLBACK restores original SHA256 | deterministic self-test covers registration/login IMAP OTP with zero live TLScontact calls
- 禁止回退 / workaround: replace protocol transport with browser clicking | update status 3 before booking confirmation
- 禁止冒充完成的替代态: syntax compile only | unverified request template
- 当前 claimLevel: delivered
- 契约状态: fulfilled
