<!-- source-of-truth: 本文件就是线索唯一真源。直接用 Edit 在「## 线索」下追加 bullet；task-note 也追加到这里。不要等「之后一起写」。 -->

# 线索

## 记录规则

- 发现一条可复用线索就**立即**追加一行，成本极低；未落盘的线索 = 任务中断后必须重新分析。
- 格式（置信度、切入点可选）：`- [置信度] 内容 {EP-00N}`
  例：`- [route-ready] cb 由 load.min.js 的 t() 生成，自定义 base64 表 {EP-002}`
- 置信度取值：provisional / route-ready / acceptance-ready / delivered。
- 只记高价值、可验证线索；低置信度噪音不要写。最终 report.md 由本文件渲染，不记录 = 交付物为空。

## 线索
- [provisional] 已用固定 chrome-devtools 会话打开 VFS 登录页；页面版本 AR-8.0.39，Cloudflare Turnstile 初始质询成功。初始关键请求包括 GET /configuration/fields/che/chn 与 POST https://litf-api.vfsglobal.com/data/D14906B6BA614C8C97747C352AA409D1；登录前基线截图保存为 run/login-page.png。下一步由用户在同一 Chrome 会话中操作，按关键提交动作关联 XHR/fetch 请求、请求体、响应及会话依赖。 {EP-001}
- [provisional] 最小 request-boundary 观测完成：登录页加载时先从 litf-api /data/{key-id} 获取 RSA 公钥，随后请求 lift-apicn /configuration/fields/che/chn；后者携带 route=chn/zh/che 与动态 clientsource。配置响应确认登录启用 Cloudflare CAPTCHA、预约业务启用 OTP、最大申请人 5、日期格式 dd-MM-yyyy、会话预订时限 30 分钟。具体临时 bearer/cookie 值不落盘。 {EP-001}
- [provisional] 登录提交前基线已记录：当前页面仍为 /chn/zh/che/login，表单已填写且 Turnstile 成功，登录按钮可用；当前捕获请求最高 reqid=77，后续以 reqid>77 的新增 XHR/fetch 作为本次登录提交差分。用户邮箱、密码及临时安全字段不落盘。 {EP-001}
- [provisional] 登录提交差分已记录：reqid=93 POST /user/login（application/x-www-form-urlencoded），业务字段为 username、RSA 加密 password、missioncode、countrycode、languageCode、captcha_version、captcha_api_key；成功响应包含 accessToken/isAuthenticated/角色与账户状态，服务端设置 lt_sn。进入 dashboard 后 reqid=105 POST /appointment/application，JSON 字段 countryCode、missionCode、loginUser、languageCode、visaToken，使用 authorize=accessToken；当前响应 code=1041 No Applicant exists。具体账号、令牌、验证码、cookie 和密文值未写入线索。后续请求差分基线最高 reqid=119。 {EP-001}
- [provisional] 已进入目标创建流程 Step 1 /application-detail。当前选择中心 SZX、主类别 C、子类别 C11 后触发 reqid=148 POST /appointment/CheckIsSlotAvailable；请求字段 countryCode、missionCode、vacCode、visaCategoryCode、roleName、loginUser、payCode，响应 earliestDate 与按申请人数分组的 earliestSlotLists。当前页面可点击继续，提交前请求基线最高 reqid=150。账号与临时鉴权值不落盘。 {EP-001}
- [provisional] Step 1 继续后进入 /your-details。页面载入差分包含 GET /vas/vasbyvac/che/chn/SZX、GET /master/gender/zh-CN、GET /master/nationality/zh-CN。申请人表单必填字段：firstName、lastName、gender、dateOfBirth、nationality、passportNumber、passportExpiryDate、dialCode、contactNumber、email；按钮为保存，页面要求等待约25秒后保存。填表提交前差分基线最高 reqid=180。具体个人资料不落盘。 {EP-001}
- [provisional] 提交前完整表单样本已保存到 run/applicant-form-fixture.json，包含流程代码与申请人字段实际值；Angular 下拉控件显示值为女性、中国。当前提交前网络基线最高 reqid=211，后续 reqid>211 用于定位保存申请人/生成预约编码请求。 {EP-001}
- [provisional] 服务端 eligibility 422 明确要求 genderId、nationalityId、expiryDate，flowSequence 必须为数组；禁止 gender、nationality、passportExpiryDate。握手与 external-login 已成功，当前边界仅为 eligibility payload schema。 {EP-001}
- [provisional] CHE appSchema 确认 eligibility 必填 genderId/nationalityId/expiryDate/visaTypeId，flowSequence 为六阶段数组；已同步代码并使用创建申请人响应中的姓名。 {EP-001}
