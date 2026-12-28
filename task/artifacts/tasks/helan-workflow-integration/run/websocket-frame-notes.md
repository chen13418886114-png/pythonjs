# 传输帧记录

## Connection
- 本流程未观察到 WebSocket；业务动作走短连接 HTTPS Server Action。

## Frame Groups
- 请求：multipart 字段与 JSON Action 参数。
- 响应：按行编号的 RSC JSON 片段。
- 邮箱：IMAP 返回 RFC822 消息。

## Sample Frames
- 合成 RSC：`0:{"status":"OK","body":{"result":"accepted"}}`。
- 邮件主题：`TLScontact - One Time Password`。

## Notes
- OTP 提取顺序：上下文正则优先；仅 TLScontact 内容允许退回独立 6 位数字。

