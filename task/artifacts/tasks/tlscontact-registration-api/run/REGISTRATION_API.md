# TLScontact 注册接口

该目录包含两个可运行入口：

- `pure_tlscontact_registration.py`：直接调用 TLScontact 注册 Server Actions 的 Python 客户端。
- `registration_api.py`：把客户端封装为本地 JSON HTTP API。

## 启动

在本目录执行：

```powershell
python registration_api.py --host 127.0.0.1 --port 8787
```

## 发送邮箱验证码

`POST /v1/registration/send-code`

```json
{
  "issuer": "cnSZX2nl",
  "email": "USER_EMAIL",
  "captcha_token": ""
}
```

成功响应包含 `flow_id`。服务会把同一 TLScontact 会话保留 15 分钟，确认验证码时必须复用该值。

## 确认验证码

`POST /v1/registration/verify-code`

```json
{
  "flow_id": "FLOW_ID",
  "code": "EMAIL_CODE",
  "captcha_token": ""
}
```

关键响应字段：

- `payload.status`：上游动作状态，例如 `OK` 或 `INVALID`。
- `payload.error`：错误代码；实测错误验证码为 `ACC_E00009`。
- `authenticated`：会话中是否已经出现 `_auth_session`。
- `session_cookie_names`：只返回 Cookie 名称，不返回 Cookie 值。

## 客户端自检

```powershell
python pure_tlscontact_registration.py self-test
python pure_tlscontact_registration.py discover
```

`discover` 会从当前注册页的 Next.js 脚本动态查找 `sendRegistrationOtp` 和 `otpRegistration` 的动作 ID，避免把构建版本写死在运行逻辑中。

## 已观测的流程

1. 发送邮箱：上游返回 `status=OK`、`result=emailSent`。
2. 错误验证码：上游返回 `status=INVALID`、`error=ACC_E00009`。
3. 正确验证码：响应写入 `_auth_session`，浏览器进入 `/workflow/applicants-information/{issuer}/{applicationId}`。

动作接口依赖站点当前表单格式。若页面新增验证码挑战，请把浏览器取得的令牌放入 `captcha_token`；代码不会规避或破解挑战。
