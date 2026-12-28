# TgeBrowser Client 安全 / 隐私 / 代码质量深度审计（完整版）

- 文档版本: v1.0
- 生成时间: 2025-11-18
- 审计对象: d:/run/pythonProject/web3-app/browser-app/tgebrowser-client/src
- 审计方式: 静态代码审计 + 证据定位（文件/行号），覆盖 main、preload、renderer、server、cache/fingerprint、db

---

## 0. 执行摘要（Executive Summary）

- 基线较好：Electron 安全参数默认值合理（禁用 nodeIntegration/启用 contextIsolation/webviewTag=false/webSecurity=true）、本地服务仅 127.0.0.1、API Key + 限流 + 局域 CORS、electron-store + keytar 加密、Cookies/登录数据 AES-GCM 处理。
- 重大改进：
  - `http-request` IPC 缺少域/协议白名单与严格 401 语义；
  - `openExternal` 无协议限制；
  - 本地服务记录原始/解码请求体内容；
  - 暴露未哈希设备标识；
  - Electron `sandbox=false`；
  - 指纹/缓存代码存在记录 Cookie/登录数据到日志的风险（见 5.3）。
- 建议路线：先封口高危入口（IPC 与外链），再完善日志脱敏/设备指纹策略，最后推进原子写与并发/锁控制等质量改进。

---

## 1. 威胁建模（STRIDE 简化）

- 资产（Assets）
  - 访问令牌（accessToken）、API Key、加密密钥（electron-store keytar 密钥）、Cookies/登录数据（SQLite）、应用配置（electron-store）、设备指纹/标识（macAddress/terminalIdentificationCode）。
- 信任边界（Trust Boundaries）
  - renderer → preload → main（IPC 桥）
  - renderer → 本地 Express 服务（127.0.0.1）
  - main → 外部进程（spawn/exec，Chrome/代理内核）
  - 本地服务 → 云端 API（beta.tgebrowser.com 或私有化 serverUrl）
- 攻击者能力（假设）
  - 控制渲染层（XSS/第三方库供应链）；
  - 本地恶意软件/低权限用户；
  - 局域网内恶意客户端访问本地服务（浏览器或 curl）；
  - 远端攻击者诱导 `openExternal`/SSRF；
  - 扩展/更新包供应链风险。

---

## 2. 攻击面清单（Attack Surface）

- IPC 通道：约 116 个 `ipcMain.handle`（service/index.ts ~89、main/index.ts ~21、service/websocket.ts ~6）。
- 本地服务端点（/api）：browser、groups、proxies、windowbounds、window。
- 文件系统：open-folder、delete-cache-path、store 读写、Cookies/SQLite 写入、Preferences 写入。
- 进程/系统：spawn Chrome/driver、taskkill/kill、代理内核启动、WebSocket Synctool。
- 外链/协议：`shell.openExternal`。

---

## 3. 关键安全配置核查（Electron/主进程）

- webPreferences（src/main/index.ts:253-259）
  - nodeIntegration=false、contextIsolation=true、webviewTag=false、webSecurity=true、allowRunningInsecureContent=false、enableRemoteModule=false、backgroundThrottling=false、sandbox=false。
  - 风险：sandbox=false 增大渲染层被入侵后的危害面。
  - 建议：评估开启 sandbox=true（至少高权限窗口）。
- 证书错误处理：未检索到 `certificate-error` 放行逻辑。建议保留默认验证，不要忽略 TLS 错误。
- 外链打开：`ipcMain.handle('openExternal', url) → shell.openExternal(url)`（src/main/index.ts:1846），缺少协议/域名白名单。

---

## 4. HTTP/网络与请求桥（Renderer ⇄ Main ⇄ Cloud/Local）

- http 请求桥：`ipcMain.handle('http-request', config)`（src/main/index.ts:1641-1742）
  - 渲染端可指定任意 URL，主进程 axios 请求。
  - 未做域名/协议白名单过滤，存在 SSRF/内网探测风险；
  - 非白名单接口且无 token 返回 200 success=true（应 401）。
  - 建议：
    - 仅允许 http/https；禁止 file/ftp/gopher/data 等；
    - 引入域名白名单（云端域 + 私有化 serverUrl），阻断内网地址/回环地址/链路本地/Link-Local；
    - 未授权返回 401 且 success=false；
    - 最少必要日志，脱敏 query/headers。
- Renderer 请求封装（src/renderer/src/service/requset.ts）
  - 动态切换本地/云端；有 API 白名单 `LOCAL_API_PATHS`；
  - 生产环境日志过多（enabledInProduction: true）。建议降级到 warn/error 并脱敏。

---

## 5. 敏感数据与隐私

### 5.1 配置与密钥

- electron-store 使用 keytar 存储加密密钥，符合理想做法（src/main/utils/utils.ts）。
- IPC 暴露 `save-key/get-key/delete-key`、`save-password/get-password/delete-password`（src/main/service/index.ts:2360-2425）：需要参数校验与调用方限制（至少仅 renderer 自身调用）。

### 5.2 设备标识

- get-settings 返回 `macAddress` 和 `terminalIdentificationCode`（src/main/service/index.ts:2705-2719）。
- 风险：强设备指纹。建议仅提供哈希后的匿名设备 ID，并提供 UI 控制开关与用途说明。

### 5.3 Cookies / 登录数据日志泄露风险

- 证据：src/main/fingerprint/index.ts:802-805
  - `this.logger.debug('Cookie提取完成: ${envId}', ck.cookies)`
  - `this.logger.debug('login提取完成: ${envId}', ck.logins)`
- 风险：日志中直接输出 Cookies/登录数据（站点/用户名/密文/时间戳等），属于高敏感信息泄露。
- 建议：
  - 立即删除或严格脱敏（仅数量/域名去标识化，不含值/账号）；
  - 在 logger 工具层增加默认敏感字段过滤（cookie/password/token/authorization）。

---

## 6. IPC 清单与评估（摘要表）

> 注：完整清单超过 100 项，以下聚焦高风险/敏感面。建议后续自动生成清单（脚本/grep + AST）并纳入 CI 审核。

| Channel                                    | 位置                       | 主要参数                             | 校验            | 风险                            | 建议                                         |
| ------------------------------------------ | -------------------------- | ------------------------------------ | --------------- | ------------------------------- | -------------------------------------------- |
| http-request                               | main/index.ts:1641         | Axios config(url, headers, respType) | 无域/协议白名单 | SSRF/内网探测；未授权返回码异常 | 域/协议白名单；401 语义；拒绝内网/非 http(s) |
| openExternal                               | main/index.ts:1846         | url                                  | 无              | 打开危险协议/钓鱼               | 仅 http/https；域白名单；URL 校验            |
| store-save/get/delete/clear                | service/index.ts:2275-2329 | key/value                            | 基本 try/catch  | 配置/隐私泄露                   | key 白名单/命名空间；敏感键加密/脱敏         |
| get-current-team-settings                  | service/index.ts:2331-2359 | 无                                   | 无              | 泄露团队配置                    | 返回最小必要字段；校验调用上下文             |
| save-password/get-password/delete-password | service/index.ts:2360-2391 | account                              | try/catch       | 密码接口暴露                    | 调用方限制；account 校验；最小权限           |
| save-key/get-key/delete-key                | service/index.ts:2393-2425 | key                                  | try/catch       | 密钥接口暴露                    | 同上；key 名称白名单                         |
| get-invite-code                            | service/index.ts:2441-2458 | 无                                   | 解析安装包名    | 感染链可注入                    | 严格文件名模式校验；限制来源                 |
| open-folder                                | service/index.ts:2820-2830 | folderPath                           | 存在性校验      | 任意路径打开                    | 限定在 userData 内；拒绝相对/UNC/符号链接    |
| get-folder-size                            | service/index.ts:2832-2864 | folderPath                           | 存在性校验      | 扫描大目录/隐私                 | 根路径白名单；大小/深度限制                  |
| delete-cache-path                          | service/index.ts:2866-2904 | targetPath                           | 仅删 chrome\_\* | 误删/路径穿越                   | 限定根目录；拒绝 symlink；使用安全删除       |
| select-folder                              | service/index.ts:2906-2917 | -                                    | 系统对话框      | -                               | -                                            |
| repair-cache-data                          | service/index.ts:2919-3029 | -                                    | 有 try/catch    | 迁移覆盖风险                    | 明确 dry-run 模式；日志脱敏                  |
| proxy-check/batch                          | service/index.ts:2205-2224 | data                                 | 无 schema       | 远程校验注入                    | zod 校验；超时与重试策略                     |
| extension-\*                               | service/index.ts:2464-2556 | 扩展信息                             | 无 schema       | 供应链                          | 校验 URL/哈希；下载校验（hash/signature）    |
| bookmark-\*                                | service/index.ts:2562-2594 | 标题/URL                             | 基本            | XSS/URL 注入                    | 规范化 URL、编码处理                         |
| platform                                   | service/index.ts:3031-3036 | -                                    | -               | 信息披露                        | 低风险                                       |

---

## 7. 本地服务 API 端点表（核心）

- browser（src/main/server/routes/browser.ts）
  - POST /create：参数校验（express-validator + 自定义），存在代理/分组有效性校验；调用远端 `createEnv`。
  - POST /update：校验与合并策略完善；对 kernel/version 映射处理。
  - POST /start：校验 envId、port、args；调用 `openWindowApi`；记录使用量。
  - POST /stop：校验 envId；调用 `closeWindowApi`。
  - POST /delete：校验 envId；调用 `deleteEnv`。
  - POST /cache/delete：校验 envId；`deleteWindowCache`。
  - GET /open/list：列出打开的环境并附加驱动路径。
  - GET /list：分页获取环境（校验 current/pageSize）。
- groups（src/main/server/routes/groups.ts）：GET /list（分页）
- proxies（src/main/server/routes/proxies.ts）：GET /list（分页，返回 proxyId 字段兼容）
- windowbounds（src/main/server/routes/windowbounds.ts）：POST /sort、POST /sort/custom（基于 WebSocket 的窗口排列）
- window（src/main/server/routes/window.ts）：POST /hide、POST /show

安全性要点：

- API Key 强制（middleware/apiKeyAuth），除 /docs 静态资源。
- CORS 仅允许本地/LAN（但服务绑定 127.0.0.1，CORS 形同保险丝）。
- 请求体解析有编码检测与超时防护，但日志记录包含 raw/decoded 预览，建议脱敏或默认关闭。

---

## 8. 数据写入与并发完整性

- Preferences 写入（src/main/fingerprint/index.ts:2968, 3016, 3022）
  - 直接 writeFileSync，风险：中断导致文件损坏。
  - 建议：tmp 写入 + fsync + rename 原子替换；写前 JSON schema 校验；保留备份。
- Cookies/SQLite 写入（src/main/cache/index.ts:1034 起 `writeCookies`）
  - 风险：Chrome 持有文件句柄导致锁；并发写失败。
  - 建议：进程占用检测 + 指数退避 + 限次；失败回退 CDP；必要时全局队列串行化。

---

## 9. 日志与遥测策略

- 正面：`securityUtils.sanitizeForLog` 可对敏感字段脱敏。
- 风险：
  - 本地服务 JSON 解析阶段输出原始/解码预览（middleware/index.ts:174-189）。
  - 指纹模块输出 Cookies/登录数据（5.3）。
  - 渲染层请求日志在生产开启且详细（requset.ts:6-10）。
- 建议：统一在 logger 层做敏感字段过滤；生产默认不输出请求体/响应体；为调试场景提供可控、短期启动的 Debug 模式（带时间窗与脱敏）。

---

## 10. 外链、更新与供应链

- openExternal：限制 http/https 与域白名单；拒绝 data/file/javascript 自定义协议。
- 扩展下载：增加哈希/签名校验；CDN/下载源的 TLS 校验与证书 Pinning（可选）。
- 自动更新（若有）：不要忽略 TLS 错误；校验发布签名。

---

## 11. 优先修复路线与时间表

- Phase 1（当周）
  - http-request 引入域/协议白名单；未授权 401；拒绝内网/非 http(s)。
  - openExternal 协议/域名白名单。
  - 指纹/服务日志脱敏，删除 Cookies/登录数据明文输出。
- Phase 2（1-2 周）
  - IPC 入参 zod 校验模板（路径/URL/端口/枚举），先覆盖 5-8 个高风险通道。
  - Preferences 原子写；Cookies/SQLite 并发控制与回退机制。
  - 生产日志降级至 warn/error + 统一脱敏。
- Phase 3（2-4 周）
  - Electron sandbox 评估开启（分窗口灰度）；
  - 设备指纹最小化与 UI 控制；
  - 扩展下载校验、脚本化生成 IPC/路由清单并纳入 CI（安全基线扫描）。

---

## 12. 测试计划（安全/回归）

- 单元/集成
  - http-request：
    - 允许域（beta/本地私有）通过；
    - 拒绝 file/ftp/gopher/data；
    - 拒绝内网/回环/链路本地；
    - 未授权返回 401。
  - openExternal：仅 http/https；拒绝非白名单域与非 http(s)。
  - IPC zod：路径必须在 userData；拒绝相对/UNC/符号链接；URL/端口/枚举校验。
  - Preferences 原子写：模拟中断/崩溃验证回滚；
  - Cookies 并发：模拟锁冲突与退避；验证回退 CDP。
- 端到端
  - 本地服务启动→鉴权→创建/启动环境→多窗口排列→缓存迁移→关闭→日志不含敏感数据。
- 安全性回归
  - 运行静态扫描脚本生成 IPC/路由清单并与基线 diff；
  - 打包扫描外链、签名与 TLS 选项。

---

## 13. 合规与隐私

- 默认禁用/最小化设备指纹；仅在必须场景通过显式 UI 提示与可控开关收集；
- 不在日志/遥测中记录任何凭证、Cookies、个人身份信息（PII）；
- 数据保留策略：本地日志轮换/加密；SQLite 备份加密与权限限制；
- 用户数据导出/删除能力：后续 roadmap 中提供（如适用）。

---

## 14. 附录 A：证据与引用

- `http-request`：src/main/index.ts:1641-1742
- Electron sandbox=false：src/main/index.ts:253-259
- openExternal 暴露：src/main/index.ts:1846；preload/index.ts:490
- 本地服务请求体日志：src/main/server/middleware/index.ts:174-189
- 设备标识：src/main/service/index.ts:2705-2719
- Cookies/登录数据日志输出：src/main/fingerprint/index.ts:802-805
- 路径类 IPC：src/main/service/index.ts:2821、2868
- Preferences 写入：src/main/fingerprint/index.ts:2968、3016、3022
- 渲染层生产请求日志：src/renderer/src/service/requset.ts:6-10
- 路由清单：src/main/server/routes/\*.ts（browser/groups/proxies/windowbounds/window）

---

## 15. 附录 B：实施要点片段（非代码变更，仅概念）

- http-request 白名单匹配：使用 URL 解析库，校验 protocol/hostname/port；私网网段/回环/链路本地拒绝；401 语义。
- openExternal：使用 new URL(url) 校验 + allowlist；仅 http/https。
- IPC zod 模板：定义 schema（路径/URL/端口/枚举/字符串长度），在 `safeIpcHandler` 内统一校验失败返回。
- Preferences 原子写：`write tmp → fsync → rename`；写前 JSON.parse 校验；错误回滚。
- Cookies 并发：检测文件锁/进程存活；指数退避（100ms→1.6s）；超过阈值回退 CDP。
- 日志脱敏：在 logger 工具层匹配敏感键（cookie/password/token/authorization），替换为 `***`；生产禁用请求体输出。

---

## 16. 结论

该项目具备较好的安全基线与工程规范。按本报告的优先级修复高危项（IPC/外链/日志/指纹）后，再推进中长期的稳定性与合规性提升，可将整体风险显著降低并提升可维护性。
