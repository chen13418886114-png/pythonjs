# 协议记录

## Transport
- TLS 页面：HTTPS + Next.js Server Actions。
- 邮箱：IMAP4_SSL，只读 `BODY.PEEK[]`。

## Endpoints
- `/registration?issuer=...`：`sendRegistrationOtp`、`otpRegistration`。
- `/login`：`sendLoginOtp`、`otpLogin`。
- `/workflow/...`：申请人、附加服务、预约、pay_later。
- 后端：`/auto/auto/get`、`/auto/auto/edit`、`/account/account/getOne`、`/common/upload`。

## Message Types
- Server Action 请求带 `Next-Action` 与 `Next-Router-State-Tree`；表单类为 `multipart/form-data`，删除/新建类为 `text/plain;charset=UTF-8` 的 JSON 数组体。
- 响应为 `text/x-component` 的编号 RSC 文本帧。
- 邮件为 RFC822，可包含 text/plain 或 text/html。

## Schema Notes
- Action ID 从当前脚本的 `createServerReference` 动态提取。
- OTP 按收件人、TLScontact 发件人、One Time Password 主题过滤并提取 6 位数字。

## Notes
- 离线验收：`python helanFromInline.modified.py self-test`，真实站点调用数为 0。

## 删除申请 / 表格（CDP 实测 2026-12-25 23:04:19）
- 来源：`capture-delete/network.jsonl`（用户手动在 `/applications` 页点击删除，requestId `21964.417`）。
- 请求：`POST https://app.visas-nl.tlscontact.com/applications`
- 请求头（关键）：
  - `next-action: 7f1e519adcb446458db89c967c8f43d02f3030ea83`（Next.js Server Action ID，随前端构建变化，需动态发现）
  - `next-router-state-tree: ["",{"children":["applications",{"children":["__PAGE__",{},null,null,0]},null,null,0]},null,null,16]`
  - `accept: text/x-component`
  - `content-type: text/plain;charset=UTF-8`
  - `referer: https://app.visas-nl.tlscontact.com/applications`
- 请求体（JSON 数组，application_id 字符串）：`["850476"]`
- 响应：`200 text/x-component`，`x-action-revalidated: 1`；随后页面刷新 `GET /applications?_rsc=ZthyUTkFNq2WJbUe`。
- 与表单类 Server Action 不同：删除走 `text/plain;charset=UTF-8` 的 JSON 数组体，而非 `multipart/form-data`。

## 新建申请 / 表格（CDP 实测 2026-12-25 23:05:52）
- 来源：`capture-delete/network.jsonl`（用户在 `/applications/create` 页点击创建，requestId 见 `23:05:52` 的 POST）。
- 前置页面：`GET https://app.visas-nl.tlscontact.com/applications/create?_rsc=SgaiDfoTrodQQZRX`
- 请求：`POST https://app.visas-nl.tlscontact.com/applications/create`
- 请求头（关键）：
  - `next-action: 7f7b047a346b325932412211739e76874c7c685fa8`（同样需动态发现）
  - `next-router-state-tree: ["",{"children":["applications",{"children":["create",{"children":["__PAGE__",{},null,null,0]},null,null,0]},null,null,0]},null,null,16]`
  - `accept: text/x-component`、`content-type: text/plain;charset=UTF-8`
  - `referer: https://app.visas-nl.tlscontact.com/applications/create`
- 请求体（JSON 数组）：`["Travel group","cnSZX2nl"]`（第一项为申请类型/组别选项，第二项为 issuer）
- 响应：`200 text/x-component`，随后刷新 `GET /applications?_rsc=...` 回到申请列表。

## 同一 `/applications` URL 上的另一个 Server Action（CDP 实测 2026-12-25 23:06:07）
- `POST https://app.visas-nl.tlscontact.com/applications`，`next-action: 7ffadb879329fc5b63ecec67791ef97ec052e1a696`
- `content-type: multipart/form-data`，字段名 `"0"`，值：`["850483","cnSZX2nl",{"status":"IDLE"},"$K1"]`（`$K1` 为 React Flight 引用）
- 随后进入 `GET /workflow/applicants-information/cnSZX2nl/850483`。
- 结论：**同一 URL 挂了多个 Server Action**（删除为 `text/plain` 数组，本条为 `multipart/form-data`），不能仅按 URL 匹配，必须按动态发现的 action ID / 请求体形态区分。



