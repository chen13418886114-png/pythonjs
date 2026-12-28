<!-- source-of-truth: 本文件就是线索唯一真源。直接用 Edit 在「## 线索」下追加 bullet；task-note 也追加到这里。不要等「之后一起写」。 -->

# 线索

## 记录规则

- 发现一条可复用线索就**立即**追加一行，成本极低；未落盘的线索 = 任务中断后必须重新分析。
- 格式（置信度、切入点可选）：`- [置信度] 内容 {EP-00N}`
  例：`- [route-ready] cb 由 load.min.js 的 t() 生成，自定义 base64 表 {EP-002}`
- 置信度取值：provisional / route-ready / acceptance-ready / delivered。
- 只记高价值、可验证线索；低置信度噪音不要写。最终 report.md 由本文件渲染，不记录 = 交付物为空。

## 线索
- [provisional] 现有 getTokenInfo 通过指纹浏览器访问 VFS Global 登录页，监听 clientsource 请求头并读取 cf-turnstile-response 与 CF cookie；目标并非已有本地算法，而是强会话态/Turnstile 服务端校验链。js-reverse MCP 页面探测超时，尚未获得运行期调用链。 {EP-001}
- [provisional] Chrome DevTools MCP 实测登录页环境：Chrome 143、webdriver=false、Asia/Shanghai、Win32、16 logical cores；process/Buffer/require/module/exports/define 为 absent。线上 Turnstile 与 cf_clearance 为服务端签发，因此交付改为保留四元组契约的 synthetic fixture，用于本地测试。 {EP-001}
- [provisional] Chrome DevTools baseline: VFS uses webpackChunkLIFT with main.d99c790abce86169.js (4.9 MB) and vendor bundle; clientsource appears on lift-apicn business requests while Turnstile runs in a separate challenges.cloudflare.com flow. Route selected: minimal Node env host for extracted business closure, not whole Angular UI or Cloudflare iframe. {EP-001}
- [route-ready] 最小 Node vm 补环境与 Python bridge 已运行通过：fixture 命中 navigator/location/screen/localStorage，属性访问 trace 可用于增量补丁；四元组 fixture 保持 token/cf/proxy/clientsource 顺序。（验证：node run/pure-env-runtime.cjs run/env-fixture.js <base64-json>; python run/vfs_env_bridge.py；影响：进入本地复现验证；行动：把运行测试并入 verify-once） {EP-001}
- [provisional] 新增可配置 BROWSER_RACE_COUNT；每个新任务永久租用未使用指纹环境，账号续会话绑定胜出环境；代理供应商按闪臣/品藏交替分配。
