# 报告叙事

## 逆向分析过程

- 对比旧版 `frResult/frDeal.py` 与现有 TLScontact 协议客户端，确认旧版依赖 Playwright 驱动整页，而协议客户端已覆盖登录、Group ID、位置、预约、支付和回写链路。
- 迁移时保留 Cloudflare 与预约风控的浏览器引导，业务请求继续通过 `curl_cffi` HTTP 会话完成。
- 将任务接口、状态、国家、轮询周期、登录缓存和 CF 缓存调整为环境变量配置。

## 主要算法说明

- 任务记录中的 `applicationSurname1` 解析为登录邮箱，`applicationName1` 解析为密码。
- `bookDatetimeStart` 到 `bookDatetimeEnd` 生成日期数组和 15 分钟粒度的时间数组。
- 登录响应中提取 Group ID；查询预约页面并匹配目标日期时间；成功后通过 Next Action 协议提交预约和支付初始化。
- HTTP 403 会清除 CF 状态及该账户登录缓存，下一轮重新建立耦合会话。

## 难点与对抗

- Cloudflare Cookie、User-Agent、TLS 指纹和登录 Cookie 必须保持同一会话关联。
- 预约和支付使用短效风险 token，因此仅在提交前从已认证浏览器上下文临时生成。
- 返回 200 但页面不是预约页面时仍可能解析为空位置，实际运行日志需区分无位置和风控页。

## 调用示例

- 安装依赖：`python -m pip install -r requirements.txt`
- 启动：`python pure_fr_result_protocol.py`
- 也可双击 `start_fr_result_protocol.cmd`，默认每 30 秒读取一次法国任务。
- 预期输出：控制台显示任务加载、协议登录、Group ID、位置匹配及每轮等待状态；预约成功后在 `results/<task_id>/` 生成二维码和 JSON 结果。
