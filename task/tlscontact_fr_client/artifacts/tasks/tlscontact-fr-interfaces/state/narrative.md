# 报告叙事

## 逆向分析过程
- 通过 Chrome DevTools 逐步记录登录、查询时段、选择 Prime Time、确认预约、初始化 TLS 费用支付和 Fliggy 跳转的请求。
- 登录使用 Keycloak 表单，成功回调后由 `tls_auth`、`tls_id` 维持会话。
- 预约时段并非单独 JSON 接口，而是嵌入预约页 SSR HTML/RSC，通过 `data-testid=btn-available-slot-*` 恢复日期、时间和类型。
- 预约及支付使用 Next.js Server Actions，操作 ID 随站点构建变化，因此作为运行时配置输入。
- Fliggy `/fliggy/redirto` 返回付款 URL，客户端将该 URL 保存为文本并生成 PNG 二维码。

## 主要算法说明
- 查询：GET 预约页，解析所有 `btn-available-slot[-label]-YYYY-MM-DD_HH:MM` 节点并去重排序。
- 预约：以 multipart 提交 group、VAC、日期、时间、预约标签、风险令牌及验证码令牌，读取 `x-action-redirect` 进入订单页。
- 支付：在订单页提交 `TLS_SERVICES`，从重定向取得 checkout ID；交易号按 `visa-fr-{vac}-{checkoutId:010d}` 生成。
- 二维码：调用 Fliggy 跳转接口取得 `qrCodeUrl`，用 QR Code 库生成 PNG，同时保留原始 URL 文本。

## 难点与对抗
- 时段数据没有独立 XHR：改为保存完整 SSR 页面并建立离线解析测试。
- Server Action ID 会随发布变化：不硬编码本次值，全部通过环境变量注入。
- 风控和 CAPTCHA 令牌具有短时效：作为每次运行时输入，不写入代码、样本或日志。
- 支付链接具有时效：生成二维码时同步保存 URL，便于核对和重新渲染。

## 调用示例
- 安装：`python -m pip install -r run/requirements.txt`
- 只查询：设置 `TLS_COOKIE`，执行 `python run/pure_tlscontact_client.py --group-id GROUP_ID`。
- 预约并生成付款码：再设置当前 Action ID、风险令牌和 CAPTCHA 令牌，增加 `--date YYYY-MM-DD --time HH:MM --label prime --commit --init-payment --qr-output payment-qr.png`。
- 离线验证：`python run/test_client.py`，当前样本解析出 22 个时段，并确认包含 2026-11-30 15:30 Prime Time。
- 实账户验收：`pure_payment_qr_capture.py` 以 curl_cffi 会话提交登录、付款初始化和 Fliggy 请求；Chrome CDP 仅生成并截获一次性 Server Action 表单，业务请求由 HTTP 会话重放，二维码保存到 `run/payment-qr-29596460.png`。
# 2026-12-05 多账户环境隔离补充

## 逆向分析过程
- 对连续 HTTP 403 做请求边界对比，发现全局 `_CF_STATE` 会把同一浏览器的 Cloudflare cookie 注入所有账户，而且 HTTP 代理与取得 cookie 的浏览器出口可能不同。
- 进一步读取 CDP 页面状态，确认旧逻辑在 `window._cf_chl_opt`/`challenge-platform` 仍存在时，仅凭 `cf_clearance` 就误判挑战完成。

## 主要算法说明
- 以账户邮箱为 key 建立 `AccountEnvironment`，独立保存代理、Chrome profile、CDP 端口、Cloudflare 状态和 HTTP 登录 runtime。
- Cloudflare 刷新先验证页面已离开挑战态；超时只轮换当前账户的代理、profile 和端口。预约及付款 token 始终从该账户对应的 CDP 端口生成。

## 难点与对抗
- Chrome 进程跨脚本运行残留会占用旧端口和 profile；端口分配会跳过已占用端口，profile 名包含 CDP 端口，避免新进程误接旧环境。
- 代理质量不稳定时，单账户最多按配置轮换多次，不清理或覆盖其他账户的 cookie 和登录会话。

## 调用示例
- 直接运行 `python run/pure_http_tlscontact.py`。默认从闪臣接口为每个账户获取独立代理。
- 固定代理可设置 `TLS_PROXY=http://HOST:PORT`；直连可设置 `TLS_PROXY_MODE=direct`；轮换次数与等待时间分别由 `TLS_CF_PROXY_ATTEMPTS`、`TLS_CF_WAIT_SECONDS` 控制。

