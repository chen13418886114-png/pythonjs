<!-- source-of-truth: 本文件就是线索唯一真源。直接用 Edit 在「## 线索」下追加 bullet；task-note 也追加到这里。不要等「之后一起写」。 -->

# 线索

## 记录规则

- 发现一条可复用线索就**立即**追加一行，成本极低；未落盘的线索 = 任务中断后必须重新分析。
- 格式（置信度、切入点可选）：`- [置信度] 内容 {EP-00N}`
  例：`- [route-ready] cb 由 load.min.js 的 t() 生成，自定义 base64 表 {EP-002}`
- 置信度取值：provisional / route-ready / acceptance-ready / delivered。
- 只记高价值、可验证线索；低置信度噪音不要写。最终 report.md 由本文件渲染，不记录 = 交付物为空。

## 线索
- [provisional] 页面已加载到 Create your account；初始 XHR/fetch 基线仅观察到 Next.js RSC 对 /login 的预取请求，后续以用户实际操作触发的请求作为接口定位边界。 {EP-001}
- [provisional] 捕获注册发送验证码 Server Action：POST /registration?issuer=cnSZX2nl，next-action=7f9d72cdd0b6c85719dc4f0ae6a8ad86898dec3b1f，multipart 字段包含 EMAIL、legalConsent、captchaToken 和 action state；响应 status=OK,result=emailSent。 {EP-001}
- [provisional] 捕获验证码校验 Server Action：POST 同一路径，next-action=7fe5a62fc551ecfeabb9a1f7769e50b52a53d0f454，multipart 字段包含 CODE、captchaToken 和 issuer/email/action state；测试码响应 status=INVALID,error=ACC_E00009。 {EP-001}
- [delivered] Correct email code produced the _auth_session cookie name and navigated to /workflow/applicants-information/{issuer}/{applicationId}; no secret value was recorded.（验证：Observed in the pinned Chrome DevTools session after the user clicked Confirm.；影响：Confirms the successful registration acceptance boundary.；行动：Implemented authenticated=true detection in the Python client.） {EP-001}
- [delivered] Captured Turbopack chunk maps sendRegistrationOtp and otpRegistration to the observed Next-Action IDs.（验证：Saved registration-actions.js and live bootstrap discovery returned the same IDs.；影响：Allows dynamic action discovery instead of a fixed build ID.；行动：Implemented script scanning in pure_tlscontact_registration.py.） {EP-001}
- [delivered] Repeatable verifier passed parser/request-shape tests, live read-only action discovery, API health 200, and missing-flow 404.（验证：python run/verify_registration_api.py exited 0.；影响：Satisfies local reproduction and API verification criteria.；行动：Prepared delivery artifacts and documentation.） {EP-001}
