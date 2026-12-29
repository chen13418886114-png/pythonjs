# 在新电脑上运行 pythonPj（迁移与配置指南）

本仓库当前包含 `D:\pythonPj` 的源码 **以及完整本机运行环境**：`.env` 凭据、账号表（`.xlsx`/`.csv`）、浏览器 Cookies / 会话 JSON、Clash 订阅与 runtime 配置、PDF 材料等均已随代码入库。按用户要求不再为安全考虑排除这些文件。

因此另一台电脑 **clone 下来后基本可以直接跑**，只需要补齐本机外部程序与少量硬编码绝对路径。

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

## 2. 已入库的运行配置（无需再手动补）

以下文件已随仓库推送，clone 后直接存在：

| 内容 | 路径示例 |
|---|---|
| 主配置 | `task\usvisa_b2c_client\.env`（48 个键：账号、TgeBrowser、Clash、代理来源、业务服务器、告警） |
| 荷兰项目配置 | `task\artifacts\tasks\helan-workflow-integration\query-dates\.env` |
| 配置模板 | `task\usvisa_b2c_client\.env.example` |
| 账号 / token 表 | `detail\helanGet\account_config.xlsx`、`detail\helanGet\token.xlsx`、`detail\frget\account_config_nl.xlsx`、`detail\checkFrEmail\邮箱列表.xlsx`、`task\main\token.xlsx`、`italy\main\token.xlsx` 等 |
| 会话状态 | `task\usvisa_b2c_client\cf_session.json`、`protocol_session.json`、`authenticated_session.json`、`*_whitelist.json`、各 `task_environments\*\cf_session.json` |
| Clash 订阅 / runtime | `task\suying-runtime.yaml`、`task\usvisa_b2c_client\task_environments\*\clash_runtime\config.yaml` |
| 浏览器 profile / Cookies | `task\usvisa_b2c_client\manual_login_profile\`、`task\.chrome-devtools-profile\`、`detail\us\us_active_profile\` 等 |
| 预约 PDF / 材料 | `spain\down\*.pdf` 等 |

**配置回退关系**：
- 荷兰 TLScontact：`task\artifacts\tasks\helan-workflow-integration\run\helan_scheduler_config.py` 先读本目录 `.env`，未配置项回退 `task\usvisa_b2c_client\.env`
- 法国 TLScontact：`task\tlscontact_fr_client\artifacts\tasks\tlscontact-fr-interfaces\run\tls_scheduler_config.py` 同上

如果换了账号、代理或节点，直接在对应 `.env` 里改即可；Cloudflare 会话与 `cf_clearance` 更换代理后需要重新获取。

---

## 3. 仍需在新电脑安装的外部程序

仓库排除的是大体积可执行文件和压缩包（`.exe`/`.msi`/`.zip`/`.rar`/`.dll`/Firefox 运行时等），这些要单独装：

1. **Clash Verge Rev / Mihomo**
   - 控制器：`http://127.0.0.1:9097`，混合代理端口：`7897`
   - 默认配置文件路径：`%APPDATA%\io.github.clash-verge-rev.clash-verge-rev\clash-verge.yaml`
   - 订阅索引：`%APPDATA%\io.github.clash-verge-rev.clash-verge-rev\profiles.yaml`
   - `.env` 中的 `CLASH_SUBSCRIPTIONS_JSON` 若指向 `%APPDATA%`，新电脑路径一致即可直接生效；若用自定义路径需改
2. **TgeBrowser**
   - 启动本地 API（`http://127.0.0.1:50326`）并配置 API token（已在 `.env` 的 `TGEBROWSER_TOKEN` 中）
   - 快捷方式默认路径：`C:\ProgramData\Microsoft\Windows\Start Menu\Programs\TgeBrowser.lnk`
3. **浏览器**
   - Chrome（辅助参数采集、CDP 调试）
   - Firefox / Camoufox 运行时（`.exe` / 压缩包未入库，需重新下载或改路径）
4. **邮箱 / IMAP**：账号池已入库，但需保证网络可访问

---

## 4. 需要修改的硬编码绝对路径

搜索 `D:\pythonPj`、`C:\Users\27137`、`C:\ProgramData` 可定位全部位置。主要清单如下：

| 文件 | 行 | 原值 | 处理建议 |
|---|---:|---|---|
| `task\artifacts\tasks\helan-workflow-integration\run\helanFromInline.modified.py` | 234 | `D:\pythonPj\detail\email`（`HELAN_EASY_GOOD_MAIL_DIR` 默认值） | 保持 clone 到 `D:\pythonPj` 则无需改，或设置环境变量 `HELAN_EASY_GOOD_MAIL_DIR` |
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

**最省事的做法**：新电脑也把仓库 clone 到 `D:\pythonPj`、用户名保持 `27137`，则上述路径几乎全部无需修改。

---

## 5. 启动与自检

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
$env:HELAN_DIRECT_PROTOCOL = "1"
$env:HELAN_CDP_PORT = "9338"
$env:HELAN_PROXY = "http://127.0.0.1:7897"
python D:\pythonPj\task\artifacts\tasks\helan-workflow-integration\run\helanFromInline.modified.py run
```

---

## 6. 排除项与注意事项

- `.gitignore` 排除：大体积二进制（`.exe`/`.msi`/`.dll`/`.zip`/`.rar`/`.wasm`/`.crx`）、浏览器缓存目录（`Cache/`、`Code Cache/`、`GPUCache/`、`Safe Browsing/`、`CertificateRevocation/`、`Crashpad/` 等）、`.codex_transactions/` 历史补丁快照、嵌套 git 仓库、IDE/Python/Node 缓存、`备份/` 目录。
- `italy\shanghaiitaly\` 下脚本硬编码了第三方 API 的 `API_KEY` / `API_SECRET`，目前仓库为私有；分享给他人前请注意。
- 若 `git push` 报连接超时，走本机代理：
  ```powershell
  git -C D:\pythonPj -c http.proxy=http://127.0.0.1:7897 -c https.proxy=http://127.0.0.1:7897 push
  ```
