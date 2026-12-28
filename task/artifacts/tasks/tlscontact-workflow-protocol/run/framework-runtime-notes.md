# 框架运行时说明

- 运行时：Next.js React Server Components，静态资源由 Turbopack chunk 提供。
- 业务动作：脚本通过 `createServerReference` 暴露动作名称和当前构建的 Action ID。
- 请求载体：`multipart/form-data` + `Next-Action`；响应载体：`text/x-component`。
- Hydration 后的表单由 `useActionState` 管理，字段 `0` 保存绑定参数与 `$K1` 引用。
- 协议目录保留动作语义和参数，Action ID 仅作为当前构建证据。
