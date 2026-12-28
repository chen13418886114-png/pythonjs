# 协议说明

## Transport

- HTTP `POST` Next.js Server Actions。
- `Accept: text/x-component`，动态 `Next-Action`，请求体为 `multipart/form-data`。
- 认证流程依赖同一会话中的 `_auth_session`。

## Endpoints

- 登录：`/login`。
- 业务流程：`/workflow/<stage>/<issuer>/<applicationId>`。
- 完整动作目录见 `WORKFLOW_PROTOCOL.md`。

## Message Types

- 表单字段使用 `_1_<field-key>`。
- 字段 `0` 为 React Action 序列化，包含绑定参数、上一状态和 `$K1` FormData 引用。
- 响应为 `text/x-component` React Server Component 流，可能附带动作重定向头。

## Heartbeat

- 没有独立长连接或心跳协议；处理页通过多个 Server Action POST 查询业务状态。

## Schema Notes

- Action ID 与构建绑定，需动态发现。
- 动态申请人字段和枚举见 `applicant-form-schema.json`。
- PDF 保存由 `window.print()` 触发，不是服务端下载接口。
