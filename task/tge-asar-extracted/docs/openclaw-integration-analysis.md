# OpenClaw / RoxyClaw 集成分析

> 分析日期：2026-05-22
> 分析对象：[OpenClaw](https://github.com/openclaw/openclaw)、[RoxyBrowser](https://github.com/roxybrowser/roxy-browser) 内置的 RoxyClaw

---

## 1. OpenClaw 是什么

OpenClaw 是一个开源的自托管个人 AI 助手，核心是一个 Node.js/TypeScript 编写的 gateway 守护进程。

**主要特性：**

- 多渠道统一消息网关（WhatsApp、Telegram、Slack、Discord、Signal、iMessage、飞书等 20+ 平台）
- 语音交互（wake word、TTS）
- Live Canvas 可视化工作区
- 多 Agent 路由、定时任务（cron）、Webhook
- 技能/插件系统（ClawHub）
- Docker/SSH 沙箱隔离

**技术栈：**

- 运行时：Node.js 22.19+
- 语言：TypeScript（pnpm monorepo）
- 构建：tsdown、vitest、oxlint
- 许可证：MIT

---

## 2. RoxyBrowser 如何集成（RoxyClaw）

RoxyBrowser **没有直接集成 OpenClaw 源码**，而是构建了自己的一套 AI Agent 系统，命名为 "RoxyClaw"。

### 2.1 架构图

```
┌──────────────────────────────────────────────────────────┐
│  RoxyBrowser (Electron 38)                               │
│                                                          │
│  ┌─────────────┐    IPC      ┌──────────────────────┐   │
│  │  Renderer    │ ◄────────► │  Main Process        │   │
│  │  (前端 UI)   │            │                      │   │
│  └─────────────┘            │  ┌────────────────┐  │   │
│                             │  │  MCP Manager   │  │   │
│  ┌─────────────┐            │  │  (ai class)    │  │   │
│  │  IPC API    │            │  └───────┬────────┘  │   │
│  │             │            │          │ fork()     │   │
│  │ mcp:*       │            │  ┌───────▼────────┐  │   │
│  └─────────────┘            │  │  MCP Worker    │  │   │
│                             │  │  (子进程)       │  │   │
│                             │  └────────────────┘  │   │
│                             └──────────────────────┘   │
└──────────────────────────────────────────────────────────┘
         │
         │ HTTPS
         ▼
┌─────────────────────┐
│  RoxyBrowser 后端    │
│  /user_get_roxy_claw │
│  /user_set_roxy_claw │
└─────────────────────┘
```

### 2.2 Agent 二进制文件

RoxyBrowser 从自己的服务器下载预编译的 `.mjs` 文件，不是 OpenClaw 源码：

```
agent-bin/
├── roxy-agent.mjs        # 主 Agent 逻辑
├── roxy-openapi.mjs      # OpenAPI MCP Server
└── roxy-playwright.mjs   # Playwright MCP Server
```

**下载地址格式：**

```
{agentDomain}/public/package/agent/scripts/{version}/{Windows|macOS}/roxy-{name}.mjs
```

**版本校验：** 使用 `checksums.json` 进行完整性校验。

**热更新：** `AgentUpdater` 类负责检查远程版本、下载更新、校验 checksum。

### 2.3 子进程管理

使用 Electron 的 `utilityProcess.fork()` 启动 agent 子进程：

```javascript
// 核心启动逻辑
let m = i.utilityProcess.fork(agentPath, [], {
  env: environmentVars,
  execArgv: debugMode ? ['--inspect=20580'] : [],
  stdio: 'pipe'
})

this.mcpWorker = m

// 进程退出处理
m.once('exit', (code) => {
  console.log(`[MCP Worker Exit] code=${code}`)
  this.mcpWorker = null
})

// IPC 消息通信
m.on('message', async (e) => {
  switch (e?.event) {
    case 'save_chat_message':
      this.handleSaveChatMessage(e)
      break
    case 'token_usage_change':
      this.handleTokenUsage(e)
      break
  }
})
```

**关键点：**

- `utilityProcess.fork()` 使用 Electron 内置的 Node.js，**不需要用户额外安装 Node.js**
- 默认端口：26580
- 支持 `--inspect` 调试模式

### 2.4 后端 API 接口

| API 端点              | 方法 | 功能                     |
| --------------------- | ---- | ------------------------ |
| `/user_get_roxy_claw` | GET  | 获取用户的 RoxyClaw 配置 |
| `/user_set_roxy_claw` | POST | 创建/更新 RoxyClaw 配置  |

**配置字段（IM 渠道）：**

```typescript
interface RoxyClawConfig {
  enabled: boolean

  // 飞书 (Lark)
  lark_app_id: string
  lark_app_secret: string
  lark_environment: string
  lark_allowed_chat_ids: string[]

  // Telegram
  tg_bot_token: string
  tg_allowed_chat_ids: string[]

  // Slack
  slack_bot_token: string
  slack_signing_secret: string
  slack_app_token: string
  slack_allowed_user_ids: string[]
  slack_allowed_channel_ids: string[]

  // Discord
  discord_bot_token: string
  discord_allowed_user_ids: string[]

  // 微信
  wechat_bot_token: string
}
```

### 2.5 前端 IPC 接口

| IPC 事件            | 功能          | 返回值                                                 |
| ------------------- | ------------- | ------------------------------------------------------ |
| `mcp:getStatus`     | 获取当前状态  | `{ mcpWindowOpen, roxyClawEnabled, mcpServerRunning }` |
| `mcp:startRoxyClaw` | 启动 RoxyClaw | `{ success, message }`                                 |
| `mcp:stopRoxyClaw`  | 停止 RoxyClaw | `{ success, message }`                                 |
| `mcp:open`          | 打开 MCP 窗口 | `{ success }`                                          |
| `mcp:close`         | 关闭 MCP 窗口 | -                                                      |
| `mcp:config`        | 获取 MCP 配置 | `config`                                               |

### 2.6 状态管理

```javascript
class McpState {
  mcpWindowOpen = false // MCP 窗口是否打开
  roxyClawEnabled = false // RoxyClaw 是否激活
}
```

**启动流程：**

1. 检查 MCP 窗口是否已打开（互斥）
2. 调用 `startMcpServer()` 启动子进程
3. 设置 `roxyClawEnabled = true`
4. 返回成功

**停止流程：**

1. 调用 `closeMcpServer()` 终止子进程
2. 设置 `roxyClawEnabled = false`
3. 返回成功

---

## 3. 与 OpenClaw 的对比

| 方面         | OpenClaw            | RoxyBrowser (RoxyClaw)         |
| ------------ | ------------------- | ------------------------------ |
| 运行方式     | 独立守护进程        | Electron utilityProcess 子进程 |
| IM 渠道      | 内置 channel 适配器 | 后端 API + 自定义二进制        |
| 沙箱         | Docker/SSH          | 无（直接 fork）                |
| 代码来源     | 开源 TypeScript     | 预编译闭源 `.mjs` 文件         |
| 更新机制     | 手动/Docker         | 自动热更新（AgentUpdater）     |
| Node.js 版本 | >= 22.19.0          | Electron 内置 22.18.0          |
| 用户安装     | 需要                | 不需要                         |

---

## 4. Node.js 版本兼容性

| 组件                      | Node.js 版本   | 备注               |
| ------------------------- | -------------- | ------------------ |
| Electron 38 (TgeBrowser)  | **22.18.0**    | 内置，用户无需安装 |
| Electron 38 (RoxyBrowser) | **22.18.0**    | 内置，用户无需安装 |
| RoxyBrowser 要求          | **>= 22.16.0** | 满足 ✅            |
| OpenClaw 要求             | **>= 22.19.0** | 差 0.0.1 ⚠️        |

**结论：** 使用 Electron 内置 Node.js 即可，用户零配置。

---

## 5. TgeBrowser 集成建议

### 5.1 推荐方案：参考 RoxyBrowser 模式

**核心思路：** 自己打包 agent 二进制，用 `utilityProcess.fork()` 运行。

```
┌──────────────────────────────────────────┐
│  TgeBrowser (Electron 38)               │
│                                          │
│  ┌──────────┐    IPC    ┌────────────┐  │
│  │ Renderer  │ ◄──────► │ Main       │  │
│  └──────────┘          │            │  │
│                        │ MCP Manager│  │
│                        │     │ fork()│  │
│                        │  ┌──▼─────┐│  │
│                        │  │ Agent  ││  │
│                        │  │ Worker ││  │
│                        │  └────────┘│  │
│                        └────────────┘  │
└──────────────────────────────────────────┘
```

### 5.2 实现步骤

**Step 1：Agent 二进制打包**

从 OpenClaw 提取核心模块，打包为独立的 `.mjs` 文件：

```
agent-bin/
├── tge-agent.mjs        # 主 Agent（对话、路由）
├── tge-openapi.mjs      # OpenAPI MCP Server
└── tge-playwright.mjs   # Playwright MCP Server
```

**Step 2：MCP Manager（主进程）**

```typescript
class McpManager {
  private worker: UtilityProcess | null = null
  private port = 26580

  async start(config: McpConfig): Promise<void> {
    if (this.worker) return

    const agentPath = path.join(app.getPath('userData'), 'agent-bin', 'tge-agent.mjs')

    this.worker = utilityProcess.fork(agentPath, [], {
      env: {
        ...process.env,
        MCP_PORT: String(this.port),
        LLM_API_KEY: config.llmApiKey,
        // IM 渠道配置
        LARK_APP_ID: config.larkAppId || '',
        TG_BOT_TOKEN: config.tgBotToken || ''
        // ...
      },
      stdio: 'pipe'
    })

    this.worker.on('message', (msg) => this.handleMessage(msg))
    this.worker.once('exit', () => {
      this.worker = null
    })
  }

  stop(): void {
    this.worker?.kill()
    this.worker = null
  }

  private handleMessage(msg: any) {
    switch (msg.event) {
      case 'chat_message':
        // 转发到 renderer
        break
      case 'token_usage':
        // 更新 token 用量
        break
    }
  }
}
```

**Step 3：IPC 接口（主进程）**

```typescript
// src/main/index.ts 中注册
ipcMain.handle('agent:getStatus', () => ({
  running: mcpManager.isRunning(),
  windowOpen: mcpWindowOpen
}))

ipcMain.handle('agent:start', async (_, config) => {
  await mcpManager.start(config)
  return { success: true }
})

ipcMain.handle('agent:stop', () => {
  mcpManager.stop()
  return { success: true }
})
```

**Step 4：Preload 桥接**

```typescript
// src/preload/index.ts
contextBridge.exposeInMainWorld('api', {
  agent: {
    getStatus: () => ipcRenderer.invoke('agent:getStatus'),
    start: (config) => ipcRenderer.invoke('agent:start', config),
    stop: () => ipcRenderer.invoke('agent:stop'),
    onMessage: (callback) => ipcRenderer.on('agent:message', (_, data) => callback(data))
  }
})
```

**Step 5：Agent 热更新**

```typescript
class AgentUpdater {
  private agentDir: string

  async checkAndUpdate(): Promise<boolean> {
    const remoteVersion = await this.fetchRemoteVersion()
    const localVersion = await this.getLocalVersion()

    if (remoteVersion === localVersion) return false

    // 下载新版本
    await this.downloadAgent(remoteVersion)
    return true
  }

  private async downloadAgent(version: string) {
    const platform = process.platform === 'win32' ? 'Windows' : 'macOS'
    const url = `${AGENT_DOMAIN}/public/package/agent/scripts/${version}/${platform}/tge-agent.mjs`
    // ... 下载并校验
  }
}
```

### 5.3 需要解决的问题

| 问题                 | 优先级 | 方案                                        |
| -------------------- | ------ | ------------------------------------------- |
| Agent 二进制来源     | P0     | 从 OpenClaw 提取核心模块打包，或自研        |
| IM 渠道后端存储      | P1     | 复用 TgeBrowser 现有后端，新增 agent 配置表 |
| 热更新机制           | P1     | 参考 RoxyBrowser 的 AgentUpdater            |
| 前端 UI（配置/对话） | P2     | 新增 agent 设置页面和对话窗口               |
| 权限控制             | P2     | IM 渠道的 user/chat 白名单                  |
| 错误处理与日志       | P3     | 子进程崩溃恢复、日志收集                    |

### 5.4 不推荐的方案

| 方案                        | 原因                       |
| --------------------------- | -------------------------- |
| 直接 `import` OpenClaw 模块 | 依赖冲突风险高，构建链不同 |
| 作为独立服务部署            | 用户需要额外安装，体验差   |
| Docker 沙箱                 | 桌面用户不一定有 Docker    |
| 嵌入 OpenClaw 完整源码      | 体量大，维护成本高         |

---

## 6. 总结

| 结论                            | 说明                                |
| ------------------------------- | ----------------------------------- |
| RoxyBrowser 没有直接用 OpenClaw | 自研了 RoxyClaw，架构相似但实现独立 |
| 用 Electron 内置 Node.js        | 不需要用户额外安装 Node.js          |
| 推荐 fork 子进程模式            | `utilityProcess.fork()` 是最佳实践  |
| Agent 二进制需要自研或打包      | 不能直接用 OpenClaw 的完整代码      |
| TgeBrowser 可行                 | 技术栈兼容，Electron 38 满足要求    |
