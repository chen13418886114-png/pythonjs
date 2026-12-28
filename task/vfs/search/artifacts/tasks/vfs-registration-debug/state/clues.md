<!-- source-of-truth: 本文件就是线索唯一真源。直接用 Edit 在「## 线索」下追加 bullet；task-note 也追加到这里。不要等「之后一起写」。 -->

# 线索

## 记录规则

- 发现一条可复用线索就**立即**追加一行，成本极低；未落盘的线索 = 任务中断后必须重新分析。
- 格式（置信度、切入点可选）：`- [置信度] 内容 {EP-00N}`
  例：`- [route-ready] cb 由 load.min.js 的 t() 生成，自定义 base64 表 {EP-002}`
- 置信度取值：provisional / route-ready / acceptance-ready / delivered。
- 只记高价值、可验证线索；低置信度噪音不要写。最终 report.md 由本文件渲染，不记录 = 交付物为空。

## 线索
- [provisional] 已打开德国注册入口 https://visa.vfsglobal.com/chn/zh/deu/register；当前页面包含邮箱、密码、确认密码、国际区号、手机号、三项同意勾选、Cloudflare Turnstile 与继续按钮。后续跟随用户演示，重点记录注册提交请求、响应与失败位置。 {EP-001}
- [provisional] 完成注册页最小网络基线观测：业务配置请求 lift-apicn.vfsglobal.com/configuration/fields/deu/chn 返回 200；Cloudflare Turnstile 已发起 challenge，但其中 brunhild 子域解析失败且 PAT 请求返回 401，页面继续按钮当前禁用。等待用户实际填写并提交后捕获注册业务接口。 {EP-001}
- [provisional] 用户已在德国注册流程点击下一步；开始捕获该动作后的页面状态、业务请求和响应，用于后续接口故障对照。 {EP-001}
- [provisional] 点击下一步后命中 POST https://lift-apicn.vfsglobal.com/user/generateuserotp，HTTP 200。请求头关键项：route=chn/zh/deu、clientsource=动态密文；JSON 字段：req(加密注册数据)、hmac、missionCode=deu、countryCode=chn、languageCode=zh-CN、captcha_version=cloudflare-v1、captcha_api_key(Turnstile 动态令牌)、otpChannel。响应：isOTPSend=true、otpResendLimit=0、otpExpiredMinutes=5、error=null。页面已进入一次性验证码输入阶段，Turnstile 显示成功。 {EP-001}
- [provisional] 用户已输入 OTP 并点击 Register；开始捕获正式注册请求、服务端响应和页面跳转结果。 {EP-001}
- [provisional] 正式注册接口已确认：POST https://lift-apicn.vfsglobal.com/user/registration，HTTP 200。请求头含 route=chn/zh/deu、动态 clientsource；请求 JSON 字段为 emailid、password(RSA/密文)、confirmPassword(RSA/密文)、processPerDataAgreed、intTransPerDataAgreed、termAndConditionAgreed、missioncode=deu、countrycode=chn、languageCode=zh、dialcode、contact、captcha_version=cloudflare-v1、captcha_api_key(动态)、otp、cultureCode=zh-CN、IsSpecialUser=false、otpChannel。响应 code=200、error=null、expiryInDays=0，message 表示注册完成并已发送账户激活邮件。敏感邮箱、手机号、OTP 与令牌不写入摘要。 {EP-001}
- [provisional] 用户确认本地 createdAccount 德国注册流程在最终 /user/registration 返回非法 OTP，而同一浏览器流程成功。首要假设：本地生成 OTP 与注册提交之间的会话/身份字段不一致，或 OTP 字段读取/字符串处理错误。 {EP-001}
- [provisional] 用户开始演示付款后页面快速获取预约信的流程；观察目标切换为付款完成后的订单状态、预约状态更新及预约信下载请求，并与接口侧约 30 分钟延迟对照。 {EP-001}
- [provisional] 用户已打开付款/预约信相关页面；开始记录当前页面状态及最新业务请求。 {EP-001}
- [provisional] 付款演示已到 Allinpay 收银台。入口 checkout 查询参数包含 trxSerNo/orderNo/merchantNo/tranMerNo/lang/code。页面订单查询 GET CbOrgTranPayController_orderQuery/{merchantNo}/{trxSerNo} 返回 orderStatus=1000、orderAmount=42600、currency=CNY、countryBcode=DEU，并给出 VFS frontUrl Payment/AllinpayPaymentHandler?REF=...&PGCODE=ALLINPAY。支付方式请求 POST CbOrgTranPayController_getBcodePayTypeByBcode，body merchantNo+bcode=DEU，返回 CNP_CONSUME 与 WX_SCAN。当前尚未点击 Confirm Payment。敏感订单标识不写入摘要。 {EP-001}
- [provisional] 用户已点击 Confirm Payment；开始捕获支付发起请求及后续页面/订单状态。 {EP-001}
- [provisional] 点击 Confirm Payment 后发起 POST CbOrgTranPayController_cashierOrder，body 包含 merchantNo/orderNo/trxSerNo/language=en/collectFlag=0/payType=WX_SCAN，返回 payInfo 二维码 URL。页面进入 checkoutEwm，并约每 2 秒轮询 orderQuery。订单状态已由 1000 变为 2000，但当前页面仍显示微信二维码倒计时，说明 2000 更像支付已发起/等待支付，而非最终付款成功。 {EP-001}
- [provisional] 用户确认已完成实际付款；开始捕获支付终态、Allinpay 回跳 VFS 请求及预约信生成/下载链路。 {EP-001}
- [provisional] 付款成功后的关键回跳链已捕获：Allinpay GET frontRedirect/{tranMerNo}/{trxSerNo} 返回 302；随后访问 online.vfsglobal.com/PG-Component/Payment/AllinpayPaymentHandler，查询数据含 REF、PGCODE=ALLINPAY、merchantNo、orderNo、orderStatus=0000；再 301 跳转至 visa.vfsglobal.com/chn/en/deu/confirmation?PaymentStatus=True&RequestRefNo={REF}&TransactionId={trxSerNo}&token=。confirmation 因当前未登录最终导航到德国 login。由此可见页面快速生效依赖支付网关 frontRedirect→VFS PaymentHandler 主动确认，而不是单纯等待后台定时同步。 {EP-001}
- [provisional] 用户确认预约信下载方法为 saveFile；接口本身已有，但付款后立即调用时无文件，约 30 分钟后才可下载。结合浏览器证据，缺口定位在 saveFile 前未执行 AllinpayPaymentHandler 即时支付确认链。 {EP-001}
- [provisional] 付款成功后的关键确认入口为 Allinpay frontRedirect/{tranMerNo}/{trxSerNo}，它会携带真实支付结果跳转到 VFS AllinpayPaymentHandler；实现应从 payFullUrl 的真实重定向 URL 提取交易号，后台重试 frontRedirect，确认 PaymentStatus=True 后再调用 saveFile。 {EP-001}
- [provisional] 已在 dealApi.py 增加 confirmAllinpayPayment：从 PayRequest 真实跳转解析 tranMerNo/trxSerNo，调用 frontRedirect，并严格校验 VFS 最终 URL 的 PaymentStatus=True 与 RequestRefNo；已在 mainAllProcessMyT.py 付款链接生成处启动去重后台线程，延迟 240 秒后轮询确认，确认后轮询 downloadpdf，复用 saveFile 上传并回写服务器。py_compile 与离线重定向回放通过。 {EP-001}
- [provisional] 任务自带 verify-once 未通过的原因是旧 taskContract/route 占位字段及 workspace 扫描把业务源码 dealApi.py、mainAllProcessMyT.py、getTokenClassMyT.py 误判为应搬入 artifacts 的散落产物；业务源码必须保留原目录，因此不执行自动搬移。当前代码级验证仍为 py_compile PASS、Allinpay 离线重定向回放 PASS。 {EP-001}
- [provisional] Chrome 最小观测确认真实链路：GET openmer /CbOrgTranPayController_frontRedirect/{tranMerNo}/{trxSerNo} 返回 302 到 online.vfsglobal.com/PG-Component/Payment/AllinpayPaymentHandler，随后 301 到 confirmation?PaymentStatus=True&RequestRefNo=...&TransactionId=...；与新增实现的 URL 构造和成功判定一致。 {EP-001}
- [provisional] 为避免后台重新打开 PayRequest 生成不同 trxSerNo，新增 resolveAllinpayCheckoutUrl：生成付款链接时只解析一次最终 openmer 链接，并将该链接同时回传服务器和交给后台线程；离线测试覆盖 PayRequest→固定 checkout URL→frontRedirect→PaymentStatus=True，全链 PASS。 {EP-001}
