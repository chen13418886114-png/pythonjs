# 报告叙事

## 逆向分析过程

- 先以 Chrome DevTools 固定同一浏览器会话，按用户手动操作逐步建立点击前网络边界，再捕获点击后的新增请求、响应头和目标路由。
- 从 Next.js/Turbopack 脚本中的 `createServerReference` 定位 Server Action 名称与当前构建的 `Next-Action` 标识，并用真实 HTTP `200` 请求验证登录、申请人、保险、预约和支付处理链路。
- 对动态申请人表单持续捕获 `submitDraftApplicationAndGetFormStructure` 响应，抽取字段、枚举、条件显示规则和多申请人复用行为，形成 `run/applicant-form-schema.json`。
- 在最终确认页检查打印按钮的 React 处理器，确认其仅执行 `window.print()`；用户保存 PDF 后再次检查网络队列，未发现新的 TLScontact 业务提交。

## 主要算法说明

- 本任务没有独立加密签名算法；核心协议是 Next.js Server Actions。请求使用 `POST`、`Accept: text/x-component`、动态 `Next-Action` 和 `multipart/form-data`，响应为 React Server Component 流。
- 输入由路由参数、绑定参数、上一动作状态和表单字段组成。业务字段通常以 `_1_<field-key>` 提交，字段 `0` 保存 React Action 序列化及 `$K1` FormData 引用。
- `Next-Action` 与部署构建绑定，应从当前加载脚本动态解析，不能把本次观察到的哈希永久写死。
- 会话通过 `_auth_session` 维持；CAPTCHA 与 risk token 是按运行环境出现的可选载体，协议目录只保留字段语义和条件，不保存原始敏感值。
- 数据流为：用户选择或填写 -> FormData -> Server Action POST -> `text/x-component` 响应/重定向 -> 下一工作流路由。

## 难点与对抗

- 页面会自动注销，导致中途出现 `401`；处理方式是保留已落盘请求证据，用户重新登录后从同一业务路由继续，而不是重新分析全部链路。
- 动态表单字段会随国籍、签证类型等选择变化；处理方式是每次 `changeForm=true` 字段变化后重新读取服务端返回的表单结构，避免硬编码固定字段集。
- Next.js Action ID 会随构建变化；处理方式是同时记录动作语义、绑定参数和动态发现要求，把哈希作为当前构建证据而非长期常量。
- 最终页面包含地图等第三方后台请求；处理方式是按主域名、方法和业务路由区分，避免把地图遥测误认成 PDF 或预约接口。

## 调用示例

- 依赖：使用当前 Node.js 环境，无需安装第三方包。
- 运行命令：`node run/verify-once.mjs --validate-only`。
- 样例输入：`fixtures.json` 中使用 `ISSUER`、`APPLICATION_ID`、`AUTH_SESSION` 占位；原始会话值不落盘。
- 预期输出：先打印 `protocol-preflight: passed`，随后打印 `verify-once: passed`。
- 通用请求形态：`POST https://app.visas-nl.tlscontact.com/workflow/<stage>/<ISSUER>/<APPLICATION_ID>`。
- 请求头：`Accept: text/x-component`、`Next-Action: <CURRENT_BUILD_ACTION_ID>`，并携带当前会话 cookie。
- 请求体：`multipart/form-data`，例如预约提交包含 `_1_appointment-slot=<YYYY-MM-DD_HH:mm_labels>`、可选 `_1_captchaToken`，以及字段 `0` 中的绑定参数、上一状态和 `$K1`。
- 预期结果：HTTP `200`，响应类型为 `text/x-component`，随后按动作结果停留、刷新或跳转到下一工作流路由。
- 完整动作、参数、枚举和分支备注见 `run/WORKFLOW_PROTOCOL.md`；申请人动态字段全集见 `run/applicant-form-schema.json`。
