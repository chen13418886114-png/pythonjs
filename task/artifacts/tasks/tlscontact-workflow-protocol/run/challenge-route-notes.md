# Challenge 路由说明

- 登录发送 OTP、校验 OTP 和预约提交均可能经过 CAPTCHA/risk wrapper。
- 载体字段为 `_1_captchaToken` 与可选 `_1_riskRequestToken`。
- 本次成功请求中 CAPTCHA 字段可为空，但这属于当前环境观测，后续实现必须按页面运行时策略获取或保留字段。
- risk provider 未初始化时，请求可能在客户端提交前失败；此时网络队列不会出现对应业务 POST。
