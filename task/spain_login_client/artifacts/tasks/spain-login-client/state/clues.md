<!-- source-of-truth: 本文件就是线索唯一真源。直接用 Edit 在「## 线索」下追加 bullet；task-note 也追加到这里。不要等「之后一起写」。 -->

# 线索

## 记录规则

- 发现一条可复用线索就**立即**追加一行，成本极低；未落盘的线索 = 任务中断后必须重新分析。
- 格式（置信度、切入点可选）：`- [置信度] 内容 {EP-00N}`
  例：`- [route-ready] cb 由 load.min.js 的 t() 生成，自定义 base64 表 {EP-002}`
- 置信度取值：provisional / route-ready / acceptance-ready / delivered。
- 只记高价值、可验证线索；低置信度噪音不要写。最终 report.md 由本文件渲染，不记录 = 交付物为空。

## 线索
- [provisional] Observed two-step flow: rotating decoy inputs; visible email/password are final rotating fields. Email POST /CHN/account/LoginSubmit redirects to /CHN/newcaptcha/logincaptcha. Captcha POST /CHN/NewCaptcha/LoginCaptchaSubmit carries SelectedImages and ResponseData. Captcha must be solved before password submission. {EP-001}
- [provisional] [acceptance-ready] SlotSelection 页面每次刷新轮换日期/时段字段名；应通过可见 Kendo DatePicker/DropDownList 的 wrapper 尺寸动态定位。可用日期嵌入 availDates；选择日期后 POST /CHN/appointment/GetAvailableSlotsByDate?data=<Data>&appointmentDate=YYYY-MM-DD，Header RequestVerificationToken，空 body。2026-11-23 实测 status=200, success=true, 36 个时段，24 个 Count>0。 {EP-001}
- [provisional] [acceptance-ready] ApplicantSelection POST 302 进入 Payment；字段包含 EmailCode、TravelDate、IntendedDateOfArrival/Departure、ApplicantPhotoId、SelectedApplicants、Server*Date、Data、ResponseData、antiforgery token。微信支付二维码页 GET /CHN/payment/paymentqr?idData=<opaque>，二维码为页面内 data:image base64；状态轮询 GET /CHN/payment/CheckPaymentStatus?idData=<same> 每15秒一次，成功或超时跳 /CHN/payment/paymentresponse?idData=<same>。本次金额 CNY 114，二维码已保存 run/payment_qr.png。 {EP-001}
- [provisional] [delivered] 已实现 run/appointment_api.py：load_dates 解析 availDates 与轮换字段；get_slots 查询日期时段；select_slot 提交动态日期/时段字段；submit_applicant 提交 OTP/行程/申请人/照片；create_wechat_qr 返回二维码字节、金额、订单号、idData、状态接口。新增 login_session 和 appointment_example.py。py_compile、动态字段/提交 payload 固件、二维码解析固件均通过。 {EP-001}
- [provisional] Recovery flow reached payment response parsing, then crashed locally because get_appointment_number contains an invalid regex beginning with ??; inspect the saved payment_response_page before changing network logic. {EP-001}
- [provisional] Confirmed order CAN-VL7G9GZBYM returns an already-processed page without appointment number, while saved successful payment response 20261201_172221 contains Appointment No CAN150703311626. Added order-matched saved-response recovery; end-to-end recovery downloaded a 398225-byte PDF and updated server record 1873. {EP-001}
- [provisional] Invalid QR root cause confirmed: BLS payment QR page for server_1878 returned CNY 0 and no order number; QR encoded /CHN/payment/PaymentResponse callback. Tightened parser to require positive amount and CAN-* order before saving/sending. Old session replay was rejected with HTTP 403, so a fresh valid order must be generated. {EP-001}
- [provisional] Corrected zero-amount semantics: CNY 0 is a child/free appointment, not an invalid QR. Payment form Id is the appointment ID and GetAppointmentLetterByAppointmentId returns the PDF directly. Record 1878 PDF downloaded (394342 bytes), uploaded, server updated, and WeCom notified. Main flow now skips QR notification for zero amount and downloads immediately by appointment ID. {EP-001}
- [provisional] 北京中心已捕获：SlotSelection 页面内嵌 availDates；时间查询 POST /CHN/appointment/GetAvailableSlotsByDate，参数 data+appointmentDate，需 RequestVerificationToken、X-Requested-With、Referer；深圳/广州/福州/上海/南京/杭州保留原流程。 {EP-001}
- [provisional] 最小请求边界观测完成：北京时间查询请求与现有 get_slots 的边界一致，均为 POST /CHN/appointment/GetAvailableSlotsByDate，query 参数 data/appointmentDate，header 携带 RequestVerificationToken、X-Requested-With、Referer；差异应隔离在中心会话状态和后续提交链。 {EP-001}
