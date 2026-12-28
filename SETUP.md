# 在新电脑上运行 pythonPj（迁移与配置指南）

本仓库保存的是 `D:\pythonPj` 的源码，出于安全和体积考虑，**没有包含** `.env`、账号表（`.xlsx`/`.csv`）、浏览器 Cookies/Login Data、代理订阅、Chrome/Firefox 运行时、备份目录和打包文件。

因此拉下代码后**不能直接运行**，需要按本文补齐运行环境和改动少量硬编码绝对路径。

---

## 1. 拉代码与安装 Python 依赖

```powershell
git clone https://github.com/chen13418886114-png/pythonjs.git D:\pythonPj
```

安装 Python 3.11（原机版本），然后按要运行的子项目安装依赖：

```powershell
pip install -r D:\pythonPj\task\usvisa_b2c_client\requirements.txt
```

其他子项目各有自己的 `requirements.txt`，按需安装，例如：

- `task\fr_result_protocol\artifacts\tasks\fr-result-protocol\run\requirements.txt`
- `task\fr_result_protocol\artifacts\tasks\fr-result-full-protocol\run\requirements.txt`
- `task\tlscontact_fr_client\artifacts\tasks\tlscontact-fr-interfaces\run\requirements.txt`
- `task\spain_login_client\artifacts\tasks\spain-login-client\run\requirements.txt`
- `task\ita-interface\artifacts\tasks\ita-chn-interface\run\requirements.txt`
- `task\ica_submission\requirements.txt`
- `task\vfs_clash_verge\requirements.txt`
- `js\AI_JS_DEBUGGER-main\AI_JS_DEBUGGER-main\requirements.txt`

US 主项目的核心依赖：`requests`、`websocket-client`、`curl-cffi`、`beautifulsoup4`、`patchright`。

---

## 2. 补回 `.env`（最关键）

仓库里只入库了一份模板：`task\usvisa_b2c_client\.env.example`。

```powershell
Copy-Item D:\pythonPj\task\usvisa_b2c_client\.env.example `
          D:\pythonPj\task\usvisa_b2c_client\.env
```

然后按实际值填写。原机 `.env` 共 48 个键，分为以下几类：

| 类别 | 键名 | 说明 |
|---|---|---|
| 站点账号 | `USVISA_USERNAME`、`USVISA_PASSWORD`、`USVISA_ANSWERS_JSON`、`NOCAPTCHA_USER_TOKEN` | US Visa 登录凭据和安全问题答案 |
| TgeBrowser | `TGEBROWSER_API_URL`、`TGEBROWSER_TOKEN`、`TGEBROWSER_AUTO_START`、`TGEBROWSER_LAUNCH_PATH`、`USVISA_TGEBROWSER_API_TIMEOUT` | 本地指纹浏览器 API，默认 `http://127.0.0.1:50326` |
| Clash / Mihomo | `CLASH_CONTROLLER`、`CLASH_SECRET`、`CLASH_PROXY_GROUP`、`CLASH_MIXED_PROXY`、`CLASH_SUBSCRIPTIONS_JSON`、`CLASH_PROVIDER_FAILURE_THRESHOLD`、`CLASH_PROVIDER_COOLDOWN_SECONDS` | 默认控制器 `http://127.0.0.1:9097`，混合端口 `7897`；`CLASH_SUBSCRIPTIONS_JSON` 中订阅 YAML 路径要改为新电脑路径 |
| 代理来源 | `USVISA_PROXY_PROVIDERS`、`USVISA_NETWORK_MODE`、`TGEBROWSER_PROXY_INDEXES`、`USVISA_PROXY_API_URL`、`USVISA_SHANCHEN_PROXY_API_URL`、`USVISA_IPZAN_PROXY_API_URL`、`USVISA_IPWO_*` | 按实际使用的代理商配置 |
| 业务服务器 | `USVISA_TASK_API_URL` | 原值 `http://47.113.118.10/us/us/getONe1`；多数 `back/`、`detail/` 脚本也直接硬编码 `http://47.113.118.10` |
| 运行参数 | `USVISA_CF_MODE`、`USVISA_BUSINESS_TRANSPORT`、`USVISA_BUSINESS_TIMEOUT`、`USVISA_LOGIN_MODE`、`USVISA_LOG_REQUEST_HEADERS`、`USVISA_CF_ADMISSION_TIMEOUT`、`USVISA_TASK_TIMEOUT`、`USVISA_POLL_INTERVAL`、`USVISA_CONSOLE_LOG_MODE` 等 | 模板中已有默认值，一般无需改动 |
| 告警 | `USVISA_WECHAT_QUERY_WEBHOOK`、`USVISA_WECHAT_ALERT_WEBHOOK`、`USVISA_WECHAT_ERROR_WEBHOOK`、`USVISA_WECHAT_WEBHOOK_TIMEOUT` | 企业微信/机器人 webhook，可留空 |

**荷兰 TLScontact 项目**：`task\artifacts\tasks\helan-workflow-integration\run\helan_scheduler_config.py` 会先读本目录的 `.env`，未配置项再回退读 `task\usvisa_b2c_client\.env`。所以只要把上面这份 `.env` 填好即可共享凭据；需要单独覆盖时再在 `run\.env` 中写同名键。

**法国 TLScontact 项目**：`task\tlscontact_fr_client\artifacts\tasks\tlscontact-fr-interfaces\run\tls_scheduler_config.py` 同样先读本目录 `.env` 再回退 `task\usvisa_b2c_client\.env`。

---

## 3. 补回未入库的数据文件

以下类型被 `.gitignore` 排除，需要从原机单独拷贝或重新生成：

- `*.xlsx` / `*.csv`：账号池、邮箱池、`token.xlsx`、`account_config*.xlsx`
- `*.db` / `*.sqlite` / `*.jsonl`：浏览器 Cookies、Login Data、会话状态、任务缓存
- `.env` 及 `.env.*`：所有运行凭据
- `*.pdf`：预约确认 PDF、申请人材料
- `*profile*/` / `**/Default/` / `**/Network/` / `**/Sessions/`：Chrome / Firefox / Camoufox 浏览器 profile
- `*.zip` / `*.rar` / `*.gz`：Firefox 运行时、Camoufox 浏览器包、代理订阅备份
- `备份/`：旧版本备份目录，未入库

---

## 4. 安装本机外部程序

1. **Clash Verge Rev / Mihomo**
   - 控制器：`http://127.0.0.1:9097`，混合代理端口：`7897`
   - 默认配置文件路径：`%APPDATA%\io.github.clash-verge-rev.clash-verge-rev\clash-verge.yaml`
   - 订阅索引：`%APPDATA%\io.github.clash-verge-rev.clash-verge-rev\profiles.yaml`
   - 导入你的代理订阅，并在 `.env` 的 `CLASH_SUBSCRIPTIONS_JSON` 中指向新电脑上的订阅 YAML 路径
2. **TgeBrowser**
   - 启动本地 API（`http://127.0.0.1:50326`）并获取 API token 填入 `TGEBROWSER_TOKEN`
   - 快捷方式默认路径：`C:\ProgramData\Microsoft\Windows\Start Menu\Programs\TgeBrowser.lnk`
3. **浏览器**
   - Chrome（辅助参数采集、CDP 调试）
   - Firefox / Camoufox 运行时（部分脚本需要，原机下载包未入库，需重新下载或改路径）
4. **邮箱 / IMAP**
   - 账号池和邮箱密码从原机迁移，用于 OTP 收码

---

## 5. 需要修改的硬编码绝对路径

搜索 `D:\pythonPj`、`C:\Users\27137`、`C:\ProgramData` 可定位全部位置。主要清单如下：

| 文件 | 行 | 原值 | 处理建议 |
|---|---:|---|---|
| `task\artifacts\tasks\helan-workflow-integration\run\helanFromInline.modified.py` | 234 | `D:\pythonPj\detail\email`（`HELAN_EASY_GOOD_MAIL_DIR` 默认值） | 改为新目录，或设置环境变量 `HELAN_EASY_GOOD_MAIL_DIR` |
| `task\artifacts\tasks\helan-workflow-integration\run\pure-helan-workflow.py` | 234 | 同上 | 同上 |
| `italy\main\getTokenClassMyR.py` | 349 | `D:\pythonPj\italy\main\firefox-151.0a1.en-US.win64\firefox\firefox.exe` | 改为新电脑 Firefox 路径，或下载对应运行时 |
| `task\artifacts\tasks\helan-workflow-integration\run\build-verification.py` | 13 | `C:\Users\27137\Desktop\helanFromInline.py` | 改为新电脑上的原版脚本路径（仅验证脚本使用） |
| `task\fr_result_protocol\artifacts\tasks\fr-result-protocol\run\start_fr_result_protocol.cmd` | 4 | `C:\Users\27137\AppData\Local\Programs\Python\Python311\python.exe` | 改为 `python` 或新电脑 python.exe 绝对路径 |
| `task\inspect_tge_store.py` | 4 | `C:\Users\27137\AppData\Roaming\TgeBrowser\store\store.sqlite` | 改为 `%APPDATA%\TgeBrowser\store\store.sqlite` 或实际路径 |
| `task\ita-interface\artifacts\tasks\ita-chn-interface\run\example_flow.py` | 14 | `C:\Users\27137\Desktop\ScreenShot_2026-11-21_081058_049.pdf` | 改为 `ITA_PDF_PATH` 环境变量或新 PDF 路径 |
| `task\spain_login_client\artifacts\tasks\spain-login-client\run\full_booking.py` | 60, 73 | `C:\Users\27137\Desktop\2.png` | 改为新照片路径 |
| `task\spain_login_client\artifacts\tasks\spain-login-client\run\full_booking_fast.py` | 66, 79 | `C:\Users\27137\Desktop\2.png` | 同上 |
| `task\usvisa_b2c_client\camoufox_cf_login.py` | 28 | `C:/Users/27137/AppData/Local/camoufox/camoufox/Cache/browsers/` | 改为新用户的 camoufox 缓存目录 |
| `task\artifacts\migrate_coldbrew_to_opencode.ps1` | 3 | `C:\Users\27137` | 改为 `$env:USERPROFILE` |
| `back\search\getTokenClassMyT_tge.py` | 82 | `C:\ProgramData\Microsoft\Windows\Start Menu\Programs\TgeBrowser.lnk` | 同 TgeBrowser 快捷方式路径 |
| `task\main\env_runtime\fingerprint_browser.py` | 109 | 同上 | 同上 |
| `task\main\main_config.py` | 486 | 同上（默认值，可用 `tgebrowser_launch_path` 配置覆盖） | 改配置或改路径 |
| `task\usvisa_b2c_client\fingerprint_browser.py` | 109 | 同上 | 同上 |

另外，仓库中多处直接写死了本地服务端口，若新电脑端口不同需一并调整：

- `127.0.0.1:7897`：Clash 混合代理端口
- `127.0.0.1:9097`：Clash/Mihomo 外部控制器
- `127.0.0.1:50326`：TgeBrowser 本地 API
- `127.0.0.1:9338`：辅助 Chrome CDP 调试端口（`HELAN_CDP_PORT`）

---

## 6. 启动与自检

US Visa 主项目（参考 `task\usvisa_b2c_client\README.md`）：

```powershell
cd D:\pythonPj\task\usvisa_b2c_client
python main.py --fetch-only --once   # 只拉待办，验证业务服务器连通性
python main.py --once                # 跑一轮完整任务
python main.py                       # 常驻轮询（30 秒间隔）
```

荷兰 TLScontact 项目：

```powershell
python D:\pythonPj\task\artifacts\tasks\helan-workflow-integration\run\helanFromInline.modified.py self-test
```

常见启动参数：

```powershell
# 直连协议模式 + 指定辅助浏览器 CDP 端口与代理
$env:HELAN_DIRECT_PROTOCOL = "1"
$env:HELAN_CDP_PORT = "9338"
$env:HELAN_PROXY = "http://127.0.0.1:7897"
python D:\pythonPj\task\artifacts\tasks\helan-workflow-integration\run\helanFromInline.modified.py run
```

---

## 7. 安全提醒

- `italy\shanghaiitaly\` 下 4 个脚本（`FeihuAPI.py`、`getOpt.py`、`getTokenClassMyMUM.py`、`mainAllProcessFalstMyMUM.py`）硬编码了第三方 API 的 `API_KEY` / `API_SECRET`。仓库当前为私有；若改为公开，请先替换为环境变量并轮换密钥。
- 敏感数据（`.env`、账号表、Cookie、浏览器 profile）不要提交进 Git；`.gitignore` 已排除，新增同类文件请继续遵守。
- 更换代理/节点后，Cloudflare 会话与 `cf_clearance` 需要重新获取。
