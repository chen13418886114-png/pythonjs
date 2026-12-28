<!-- source-of-truth: 本文件就是线索唯一真源。直接用 Edit 在「## 线索」下追加 bullet；task-note 也追加到这里。不要等「之后一起写」。 -->

# 线索

## 记录规则

- 发现一条可复用线索就**立即**追加一行，成本极低；未落盘的线索 = 任务中断后必须重新分析。
- 格式（置信度、切入点可选）：`- [置信度] 内容 {EP-00N}`
  例：`- [route-ready] cb 由 load.min.js 的 t() 生成，自定义 base64 表 {EP-002}`
- 置信度取值：provisional / route-ready / acceptance-ready / delivered。
- 只记高价值、可验证线索；低置信度噪音不要写。最终 report.md 由本文件渲染，不记录 = 交付物为空。

## 线索
- [provisional] Chrome DevTools MCP 固定连接 http://127.0.0.1:9222；当前端口未监听，list_pages 返回 Failed to fetch browser webSocket URL，需用户启动带 --remote-debugging-port=9222 的 Chrome 后继续捕获瑞士多人申请请求。 {EP-001}
- [provisional] MCP Chrome 已成功连接 9222 并打开瑞士登录页，但当前新浏览器会话直接返回 JSON {code:403201, description:''}，尚未进入多人申请页面；需要用户在该 MCP 窗口完成登录/导航后再捕获添加另一个申请人的 XHR/fetch。 {EP-001}
- [provisional] 点击‘添加另一个申请人’没有立即调用新增申请人业务接口，只切换前端到申请人2表单；新增网络仅 GET /master/gender/zh-CN 与分析事件。sessionStorage 已确认预约组标识 urn_no=KMSW79468429496；pending_applicant=true。真正的申请人唯一标识预计在填写后点击‘保存’时 POST /appointment/applicants 的响应中生成，需要捕获保存请求。 {EP-001}
- [provisional] 保存申请人2命中 POST /appointment/applicants（reqid=100）。请求使用预约组 urn=KMSW79468429496，arn 为空；响应返回同一 urn，并返回申请人列表：主申请人 arn=KMSW79468429496/1，新增申请人 arn=KMSW79468429496/2。结论：urn 是预约组唯一标识，arn 是每个申请人唯一标识；fra1 若只存单值适合保存 urn，多个申请人的表格恢复还需按 arn 分别关联表格实例标识。保存后弹窗提供‘稍后处理/继续在线填表’，下一步需捕获继续在线填表请求以确认表格实例字段。 {EP-001}
- [provisional] 点击继续在线填表后跳转 eforms /che/en/auth?handshakePayload=...，随后 POST eu-api-app/v1/api/auth/external-login。handshakePayload 是短期登录交换值，由 lift-apicn /appointment/gethandshake 按 aurn=申请人 ARN 生成，不适合作为 fra1 持久恢复键。稳定关联键为 ARN(webRefNo)；eForm 首阶段响应生成 applicationAlphId 与 applicantGroupAlphId，dashboard/get-applications?requestType=INPROGRESS 可按 webRefNo=ARN 找回这两个 ID 和 statusName。多人场景应为每个 ARN 分别保存/恢复 applicationAlphId，单一 fra1 字符串不足，建议 fra1 存 JSON 映射。当前浏览器 external-login 因 CORS/上游响应异常失败，需刷新重试后继续捕获。 {EP-001}
