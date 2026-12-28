# 报告叙事

## 逆向分析过程

- 使用固定的 Chrome DevTools 会话打开注册页，先记录页面加载后的网络基线，再由用户在同一会话中实际填写邮箱、同意条款并点击继续。
- 从该次点击定位到 Next.js Server Action 请求：`POST /registration?issuer=cnSZX2nl`，载体为 multipart/form-data，响应为 React Server Components 文本流。
- 在验证码页面分别观察错误验证码和正确验证码。错误分支返回 `status=INVALID`、`error=ACC_E00009`；正确分支写入 `_auth_session` 并跳转到申请人信息页面。
- 沿请求中的 `next-action` 回溯已加载的 Turbopack chunk，确认动作名为 `sendRegistrationOtp` 与 `otpRegistration`，并保存真实脚本和请求/响应样本。
- 根据真实样本实现 Python 客户端和本地 JSON API；动作 ID 不写死在运行流程中，而是在启动时从当前页面脚本动态发现。

## 主要算法说明

- 运行时：Next.js App Router + Turbopack；业务调用采用 React Server Actions/RSC 响应流。
- 发送动作：multipart 字段为 `_1_email`、`_1_legalConsent`、`_1_captchaToken`、`0`。字段 `0` 携带 issuer、初始 action state 和 React 引用占位符。
- 验证动作：multipart 字段为 `_1_code`、`_1_captchaToken`、`0`。字段 `0` 携带 issuer、email、上一轮 action state 和引用占位符。
- 必要请求头为 `Next-Action`、`Next-Router-State-Tree`、`Origin`、`Referer`，并在同一个 HTTP Session 中保持 Cookie。
- RSC 解析器逐行识别 `序号:JSON` 片段，递归提取含 `status` 的动作结果。认证成功以会话中出现 `_auth_session` 为判据，只对外返回 Cookie 名称而不输出值。
- 动作发现器扫描注册页 script src，再从压缩脚本中把动作名称与邻近的 40–64 位十六进制 Server Action ID 配对，因此站点重新构建后可重新发现当前 ID。

## 难点与对抗

- 页面没有传统 JSON XHR，而是 Next.js Server Action + RSC 文本流；通过实际点击的 request initiator 和 `next-action` 头确认了真实业务边界。
- 动作 ID 长度实测为 42 位，不是最初假设的 40 位。用保存的真实 chunk 重放后把发现规则放宽到 40–64 位，并再次通过在线发现验证。
- 验证码成功请求会触发页面导航，DevTools 中响应体可能因导航中止而为空；以响应 `Set-Cookie`、浏览器 Cookie 状态和最终落地 URL 三项共同确认成功状态。
- 站点可能按风险策略启用验证码挑战，因此接口保留 `captcha_token` 输入并原样提交，不生成或规避挑战令牌。
- 本地 API 使用 15 分钟内存 flow 保存同一上游 Session，避免发送验证码和确认验证码落在不同 Cookie 会话。

## 调用示例

启动本地服务：

```powershell
python registration_api.py --host 127.0.0.1 --port 8787
```

发送验证码：`POST /v1/registration/send-code`，JSON 为 `{"issuer":"cnSZX2nl","email":"USER_EMAIL","captcha_token":""}`。响应中的 `flow_id` 用于下一步。

确认验证码：`POST /v1/registration/verify-code`，JSON 为 `{"flow_id":"FLOW_ID","code":"EMAIL_CODE","captcha_token":""}`。成功时 `authenticated=true`，同时 `session_cookie_names` 包含 `_auth_session`。

重复验证：

```powershell
python verify_registration_api.py
```

该验证会执行纯函数自检、从线上页面只读发现当前动作 ID，以及本地 HTTP 健康与缺失流程测试；不会触发新的验证码邮件。
