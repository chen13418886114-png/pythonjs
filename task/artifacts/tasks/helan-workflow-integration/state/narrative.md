<!-- source-of-truth: 本文件是「报告叙事」唯一真源。report.md 的「逆向分析过程 / 主要算法说明 / 难点与对抗 / 调用示例」四段优先取材于此。 -->
<!-- 直接用 Edit 在对应小节下追加 bullet；不写 = 渲染器在交付物里渲染显眼告警，且 reportDepth=deep 时阻断 closeout。 -->
<!-- 占位说明行（以 < / 填 / 示例： / 例如： 开头）不会被渲染，请删除占位、写入真实内容。 -->

# 报告叙事

## 逆向分析过程
<!-- 还原链路叙事：入口定位手法 → 关键取证点 → 逐步还原的关键决策/试错；即便无 pivot 也写出 3~6 个关键节点。 -->
<!-- 例如：- 从 XHR 面板定位到 X-Sign header，回溯调用栈锁定 load.min.js:t() 为签名入口 -->
- 从用户指定脚本定位到两个“全员表格完成后直接返回”的分支，并确认原文件只有取记录、邮箱回填和页面填表，没有预约信上传与状态 3 闭环。
- 复用已确认的 TLScontact Server Action 协议：注册、登录、申请人、保险、预约和 pay_later；action ID 改为从当前页面脚本动态发现，避免固化旧构建值。
- 将桌面原文件保留为基线，在任务目录生成协议版修改副本、统一补丁、验证记录和回滚脚本；未覆盖桌面文件。
- 用全模拟 HTTP 会话验证状态分支、multipart Action 参数、PDF 重命名上传和最终字段回写；验证过程未调用真实 TLScontact 或业务服务器。
- 从用户提供的 Roundcube 收件箱 HTML 确认 TLS 验证码邮件发件人为 `noreply@tlscontact.com`、主题为 `TLScontact - One Time Password`；复用原代理的邮箱账号池与 IMAP 思路，将收码改为协议轮询而非页面点击。

## 主要算法说明
<!-- 结构化骨架，逐项写清（route-ready 及以上强烈建议非空；reportDepth=deep 时为硬门槛，阻断 closeout/verify）： -->
<!-- 示例：- 算法家族与判定依据：HMAC-SHA256，依据 crypto.subtle.sign 参数 + 32 字节输出 -->
<!-- 示例：- 输入清单：ts(时间戳) / nonce(随机) / body(请求体) / uid(会话态) -->
<!-- 示例：- 归一化规则：字段按 key 升序，& 连接，URL-encode 后小写 -->
<!-- 示例：- 密钥材料：key 硬编码于 load.min.js，iv 由 ts 派生 -->
<!-- 示例：- 输出与 carrier：base64 后放入 X-Sign header -->
<!-- 示例：- 真实样例（脱敏）：输入 {ts:1700,...} → 输出 X-Sign: ab12.. -->
<!-- 示例：- 最小伪代码：canonical=sort(params); sign=base64(hmac_sha256(key, canonical)) -->
<!-- 示例：- 数据流图：ts+nonce+body → sort → canonical → HMAC(key) → base64 → X-Sign -->
- 输入：服务端记录、issuer、当前路由 `Next-Router-State-Tree`、OTP/CAPTCHA/risk token、申请人动态字段、当前可用 `appointment-slot`、人工保存的预约 PDF。
- 状态机：无 `bookEmail` → 注册并验证 `_auth_session` 后回填；有邮箱 → 比较 expected/completed/submitted applicant 数量；全员提交后预约；已预约后处理 PDF。
- 协议传输：GET 当前 route 和脚本 → 解析 `createServerReference` 的 action ID → multipart/form-data POST，附 `Accept: text/x-component`、`Next-Action`、`Next-Router-State-Tree`、`Origin`、`Referer`。
- 申请人映射：服务器 `fraN/applicationSurnameN/applicationNameN/sexN/passwordN/phoneN` 映射到 `_1_f_cai`、姓名、性别、护照号、手机号等 TLS 字段；日期和枚举保留为显式参数。
- 成功事务：确认预约成功 → PDF 改名为“所有申请人姓名_预约日期.pdf” → `/common/upload` → `/auto/auto/edit` 回写 `bookStatue=3`、`bookStatueOpear=3`、`officeTime`、`download`、`visaTextStatus=预约成功`。
- 邮箱验证码：`/account/account/getOne` 返回 `account/password` 及可选 IMAP 参数 → 只读扫描 `INBOX/Junk/Spam` → 按收件人、TLScontact 发件人和 One Time Password 主题过滤 → 从文本/HTML 提取 6 位码 → 调用注册或登录验证 Action。

## 难点与对抗
<!-- 复盘「卡哪 → 怎么破 → 对抗什么」： -->
<!-- 示例：- 保护清单：debugger 死循环反调试 / 字符串数组混淆 -->
<!-- 示例：- 卡点→突破→验证：debugger 拦截 → 重写 Function.prototype.constructor → DevTools 可正常断点 -->
<!-- 示例：- 残余风险：仅绕过了 setInterval 反调试，定时刷新型未覆盖 -->
- action ID 会随前端部署变化，因此不使用观察期内的固定十六进制 ID，而在每个路由的当前脚本中重新发现。
- 路由状态、动态申请人 schema、OTP、CAPTCHA 和 slot 都属于会话输入；脚本以强制参数保留，缺少时显式报错，不猜测旧值。
- 最终页没有独立 PDF 下载接口，已确认是浏览器打印；协议编排接收用户保存的 PDF 文件，只负责确定性改名、上传和状态事务。
- 离线测试只证明代码分支和请求构造；真实 OTP、动态表单、可用时段和预约结果仍由运行时输入决定，验证记录明确标注 `live_tlscontact_calls=0`。
- 收件箱列表页只包含邮件标题，正文由 iframe 延迟加载，因此不从附件猜测真实验证码；验证器使用合成 6 位码固定测试提取规则，并将 `timeout/interval/imapHost/loginUser/folders/ssl` 保留为运行参数。

## 调用示例
<!-- 自包含补充说明（依赖/安装/完整请求响应等），结构化字段由 deliveryRequirements + run/ 成品脚本自动渲染： -->
<!-- 示例：- 依赖：pip install pycryptodome -->
<!-- 示例：- 完整请求：POST https://api.example.com/x  headers: X-Sign=.. body: {..} → 200 {code:0} -->
- 语法与离线闭环：`python run/helanFromInline.modified.py self-test`。
- 取一条待处理记录：`python run/helanFromInline.modified.py fetch`，请求字段固定为 `bookStatue=2`、`country=荷兰`。
- 代码调用：实例化 `TLScontactProtocol`，传入当前 route state 后调用 `send_registration_otp`、`verify_registration_otp`、`save_applicant_draft`、`submit_applicant`、`book_appointment`、`proceed_pay_later`。
- 最终上传：`WorkflowCoordinator.finalize_booking(record, pdf_path, appointment_date, booking_confirmed=True)`；只有确认预约成功才写状态 3。
- 单独测试收码：`python run/helanFromInline.modified.py otp --email ADDRESS [--mail-password PASSWORD] [--imap-host HOST] [--login-user USER]`；未传邮箱密码时从账号池读取，预期输出包含 `code/subject/sender/folder/sent_at`。
- 完整验证：`node run/verify-once.mjs`；同时验证补丁重建和回滚哈希。
