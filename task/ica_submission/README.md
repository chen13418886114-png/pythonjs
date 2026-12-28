# ICA 提交脚本与字段说明

此目录按当前页面源码生成，不含你提交时的个人资料、Cookie 或有效令牌。

## 使用

```powershell
cd D:\aiworkspace\ica_submission
python -m pip install -r requirements.txt
python submit_ica.py
# 确认资料后实际发送：
python submit_ica.py --send
```

1. 编辑 payload.json（标准 JSON 不支持注释，因此中文注释放在本文）。
2. 在 cookies.txt 粘贴当前浏览器请求的 Cookie 头值，不含 `Cookie:`。
3. 在 altcha_token.txt 粘贴最新 x-altcha-token 值，不含头名称。
4. 默认生成 request.json；--send 会真实提交，响应保存到 response.txt。

ALTCHA 令牌仍由正常网页验证取得，本脚本尚未实现挑战求解。完整代码尚未在 Python 中进行真实提交验证。浏览器提交成功记录不等于 Python 请求已验证。

## 外层字段

| 字段 | 含义 / 填写方式 |
| --- | --- |
| requestOn | 请求时间，脚本自动更新为新加坡时间 yyyyMMddHHmmss |
| submitDt | 提交时间，同上 |
| channel | 网页为 O；原生应用为 M，本模板保持 O |
| ipAddr | 当前连接公网 IP；页面通过 ipify 获取，不要沿用旧值 |
| lang | 当前界面语言，本模板 zh；英文页面 en |
| submission.passType | 页面此流程固定 null |
| submission.particulars | 个人资料对象 |
| submission.trip | 行程对象 |

## particulars：个人资料

| 字段 | 含义 / 填写方式 |
| --- | --- |
| name | 护照英文全名 |
| tdno | 护照号码 |
| tdExpDt | 护照到期日；直接来自页面控件，序列化格式尚待核实，勿根据响应日期格式推断 |
| sex | 性别选项代码，应从页面选项读取 |
| dob | 出生日期，源码转换为 YYYYMMDD 字符串 |
| emailAddr | 电子邮箱 |
| natcd | 国籍代码，例如 CHN；使用页面选项代码 |
| contactNoCtry | 电话国际区号，字符串 |
| contactNo | 手机号码，区号单独填在 contactNoCtry |
| countryBirth | 出生国家/地区的页面映射代码，未必等于国籍代码 |
| residenceCtry | 居住国家/地区代码，使用页面选项 |
| residenceState | 居住州/省代码，按页面城市映射，无适用值需核对选项后填写 |
| residenceCity | 居住城市代码，使用页面选项 |
| mid | 马来西亚国籍旅客身份证号码，其他国籍保持 null |
| idno | 此外国旅客页面固定 null |
| isAbtc | 此流程源码固定 null |
| abtcNo | 此流程源码固定 null |
| abtcExpiryDate | 此流程源码固定 null |

## trip：行程

| 字段 | 含义 / 填写方式 |
| --- | --- |
| id | 首位旅客为字符串 0 |
| deno | 页面新申报固定 null |
| edaOn | 抵达日期，来自页面控件，提交序列化格式尚待核实 |
| eddOn | 离境日期，来自页面控件，提交序列化格式尚待核实 |
| lastCity | 抵达新加坡前的城市/口岸代码；页面通过 portOptions 验证，非自由文本 |
| nextCity | 离开新加坡后的城市/口岸代码，同上 |
| transportTyp | 入境交通方式代码；已观察航空为 A，其他值需查页面选项 |
| airTransportTyp | 航空交通子类型代码，不适用时 null |
| carrierCd | 航空公司代码，例如页面下拉所选的两位代码 |
| flightNo | 完整航班号码；源码将 flightCode 与 flightNumber 拼接 |
| carrierName | 承运公司名称，按页面分支填写，不适用 null |
| vehicleTyp | 陆路交通子类型，不适用 null |
| vehicleNo | 车牌号；源码 vehicleTyp 为 R 时填字符串 NULL，否则填车辆号码或 null |
| vesselTyp | 海路交通子类型，不适用 null |
| vesselName | 船名，不适用 null |
| cruiseName | 邮轮名称，不适用 null |
| accoTyp | 住宿类型代码；已观察酒店为 H；TRANSIT/DAY_TRIP 分支转换为 O |
| hotelCd | 酒店下拉代码，例如 S0564；需选实际酒店 |
| hotelNameOth | 其他酒店名称，仅对应页面分支填写 |
| accoOth | 过境/当日往返分别为 TRANSIT / DAY_TRIP；其他分支 null |
| addrHouseNo | 楼栋/门牌号 |
| addrFloorNo | 楼层 |
| addrUnitNo | 单位/房间号 |
| addrBldg | 建筑名称 |
| addrStreet | 街道名称 |
| addrPostalCd | 新加坡邮编，字符串，保留前导零 |
| questions | 动态申报问题数组，详见下文 |
| localVaccinationStatus | 当前提交映射固定 null |
| overseasVaccinationStatus | 当前提交映射固定 null |
| pdtStatus | 当前提交映射固定 null |
| qrPayload | 当前提交映射固定 null |
| remarks | 当前提交映射固定 null |
| trvlPurposeCd | 出行目的代码，源码默认 HSL；其他选项依页面，其他目的为 OTH |
| trvlPurposeOth | trvlPurposeCd 为 OTH 时填写说明，否则 null |

住所地址、酒店、交通等字段按实际页面分支填写；不适用的字段保持 null。

## questions：动态问题

每项结构：

```json
{"qnId":"1","qnTyp":"S","ans":"N"}
```

| 字段 | 含义 |
| --- | --- |
| qnId | 问题编号，字符串 |
| qnTyp | 问题类型，源码默认 S |
| ans | 答案；页面转换是/否值，具体取值遵循实际问题 |

已确认 qnId=1 表示是否曾用不同护照姓名。若答案 Y，应追加 qnId=2，ans 为曾用姓名。其余健康/行程问题来自动态表单，模板没有编造这些题目的答案；应按当前页面返回的题目及实际情况补齐。仅有默认问题的模板不代表完整可提交声明。

## JWE 加密层（由脚本生成）

业务 JSON 外再包一层：

```text
{iat: 当前Unix秒, exp: iat+900, jti: UUIDv4, sub: WEB, data: payload.json内容}
```

UTF-8 编码后使用 A256GCM 加密；32 字节随机密钥通过 RSA-OAEP-256 加密。JWE protected header 为 alg=RSA-OAEP-256、enc=A256GCM、kid=test。公钥每次从 retrievePublicKey 接口获取。

## 取证来源与限制

- chunk-C6VSJDXS.js：getIndividualFvipaSgacSubmissionPayload、mapFvipaParticular、mapFvipaTrip、mapDynamicQuestions。
- chunk-THODJX4V.js：wrapPayload、getCurrentTimestamp。
- chunk-B5UVLYIM.js：buildJwePayload、encryptPayload。
- 源码由 MCP 在当前页面读取。完整字段键名和映射已核对；部分日期序列化、枚举代码和动态题目仍需进一步提取。
- request.json、response.txt 可能含个人资料或会话信息，请妥善保存。

## 调用已生成的入参

新增函数 `submit_generated_request(body, altcha_token, cookie="", *, session=None, timeout=60)`，返回 requests.Response。可以传入原 Session 复用会话。

```python
import json
from submit_ica import submit_generated_request

with open("request.json", encoding="utf-8") as f:
    body = json.load(f)
response = submit_generated_request(body, altcha_token="最新令牌", cookie="当前Cookie")
response.raise_for_status()
result = response.json()
```

或者执行 `python send_generated.py --send`，读取目录中的 request.json、altcha_token.txt 和 cookies.txt。该入口不重新生成 JWE，请在生成后 900 秒内使用，并确保令牌和会话仍有效。调用会真实提交，避免重复发送已经成功的申报。
