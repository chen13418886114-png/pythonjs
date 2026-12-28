# 主进程代码审计报告

**审计时间**: 2026-03-01
**审计范围**: src/main/ 目录下 12 个文件的未提交修改
**代码变更**: +800 行, -200 行

---

## 📋 执行摘要

本次修改主要涉及网络层优化，包括 DNS 解析增强（DoH 支持）、代理检测改进、缓存同步优化等核心功能。发现 **4 个严重安全问题** 需要立即修复，整体代码质量中等。

**风险等级**: 🔴 高 (存在严重安全漏洞)
**建议**: 立即修复严重问题后，在多平台环境下进行充分测试

---

## ✅ 已修复的问题

### 1. apiClient.ts - 删除无效代码

**问题**:

```typescript
void isLocalService // 无实际作用
config.proxy = false // 无条件禁用代理
```

**修复**: 已删除这两行无效代码

**影响**: 消除了潜在的混淆和不必要的配置覆盖

---

### 2. http.service.ts - 移除不当的代理逻辑

**问题**: Private server 的 HTTP 服务不应该使用系统代理

**修复**: 恢复为直连模式，保留 DNS 优化

```typescript
const agent = isHttpsUrl
  ? new https.Agent({
      rejectUnauthorized: false,
      keepAlive: true,
      keepAliveMsecs: 1000,
      lookup: getDnsLookup()
    })
  : new http.Agent({
      keepAlive: true,
      keepAliveMsecs: 1000,
      lookup: getDnsLookup()
    })
```

**影响**: 确保 private server 通信不受系统代理影响

---

## 🔴 严重问题 (Critical - 必须修复)

### 1. utils/utils.ts - DNS 查询函数类型不安全 ⚠️

**位置**: Line 947-950

```typescript
dns.lookup(
  hostname,
  opts as dns.LookupOneOptions,
  callback as (err: NodeJS.ErrnoException | null, address: string, family: number) => void
)
```

**问题**:

- 强制类型转换 `callback`，但实际类型 `DnsLookupCallback` 支持返回数组（当 `all: true` 时）
- 当 `options.all = true` 时，callback 期望接收 `dns.LookupAddress[]`，但被强制转换为接收 `string`
- 这会导致运行时类型错误和潜在崩溃

**风险**: 🔴 高 - 运行时崩溃，影响所有网络请求

**修复方案**:

```typescript
const doSystemLookup = (): void => {
  if (all) {
    dns.lookup(
      hostname,
      opts as dns.LookupAllOptions,
      callback as (err: NodeJS.ErrnoException | null, addresses: dns.LookupAddress[]) => void
    )
  } else {
    dns.lookup(
      hostname,
      opts as dns.LookupOneOptions,
      callback as (err: NodeJS.ErrnoException | null, address: string, family: number) => void
    )
  }
}
```

---

### 2. utils/utils.ts - DoH 响应体大小限制可被绕过 ⚠️

**位置**: Line 828-836

```typescript
res.on('data', (chunk) => {
  size += Buffer.byteLength(chunk as string, 'utf8')
  if (size > DOH_BODY_LIMIT) {
    req.destroy(new Error('DoH response too large'))
    return // ⚠️ 只是 return，但 data 事件可能继续触发
  }
  body += String(chunk || '')
})
```

**问题**:

- 检测到超过限制后只是 `return`，但 `data` 事件可能继续触发
- `body` 字符串仍会继续累积，导致内存溢出
- 攻击者可以发送超大响应导致内存耗尽

**风险**: 🔴 高 - 内存溢出攻击，DoS 风险

**修复方案**:

```typescript
let destroyed = false
res.on('data', (chunk) => {
  if (destroyed) return
  size += Buffer.byteLength(chunk as string, 'utf8')
  if (size > DOH_BODY_LIMIT) {
    destroyed = true
    req.destroy(new Error('DoH response too large'))
    return
  }
  body += String(chunk || '')
})
```

---

### 3. cache/syncCache.ts - 路径遍历漏洞修复不完整 ⚠️

**位置**: Line 156-158

```typescript
const relativeItemPath = item.path.replace(/^[\\/]+/, '')
const srcPath = path.join(baseBrowserPath, relativeItemPath)
const destPath = path.join(tempDir, relativeItemPath)
```

**问题**:

- 只移除了前导斜杠，但没有防止 `..` 路径遍历
- 攻击者可以通过 `../../etc/passwd` 等路径访问系统文件
- `path.join` 不会自动阻止路径遍历

**风险**: 🔴 高 - 路径遍历漏洞，可能泄露系统文件

**修复方案**:

```typescript
const relativeItemPath = path
  .normalize(item.path.replace(/^[\\/]+/, ''))
  .replace(/^(\.\.[/\\])+/, '')
const srcPath = path.join(baseBrowserPath, relativeItemPath)
const destPath = path.join(tempDir, relativeItemPath)

// 验证最终路径在允许的目录内
const resolvedSrc = path.resolve(srcPath)
const resolvedBase = path.resolve(baseBrowserPath)
if (!resolvedSrc.startsWith(resolvedBase)) {
  logger.error(`路径遍历攻击检测: ${item.path}`)
  return false
}
```

---

### 4. index.ts - 共享 HTTPS Agent 竞态条件 ⚠️

**位置**: Line 100-112

```typescript
let sharedHttpsAgent: https.Agent | null = null
const getSharedHttpsAgent = (): https.Agent => {
  if (!sharedHttpsAgent) {
    sharedHttpsAgent = new https.Agent({...})
  }
  return sharedHttpsAgent
}
```

**问题**:

- 在异步环境下，多个并发调用可能创建多个 Agent 实例
- 虽然 Node.js 是单线程，但异步调用可能导致检查和创建之间的间隙
- 可能导致资源泄漏和连接池混乱

**风险**: 🟡 中 - 资源泄漏，连接池混乱

**修复方案**:

```typescript
let sharedHttpsAgent: https.Agent | null = null
let agentPromise: Promise<https.Agent> | null = null

const getSharedHttpsAgent = (): https.Agent => {
  if (sharedHttpsAgent) return sharedHttpsAgent

  // 同步创建，避免竞态
  if (!sharedHttpsAgent) {
    sharedHttpsAgent = new https.Agent({
      keepAlive: true,
      keepAliveMsecs: 60000,
      maxSockets: 100,
      maxFreeSockets: 10,
      rejectUnauthorized: false,
      timeout: 30000,
      lookup: getDnsLookup()
    })
  }
  return sharedHttpsAgent
}
```

---

## ⚠️ 需要关注的问题

### 高优先级

#### 5. fingerprint/index.ts - 类型安全问题

**位置**: 多处使用 `as any` 类型断言

```typescript
// Line 2289-2303
const globalSettings = currentTeamId
  ? (store.get(`globalSettings_${teamId}`) as GlobalSettings | undefined)
  : undefined

// Line 2335-2371
const localServer = (globalSettings as any)?.deployMethod?.server?.find(...)
const envRes = await getEnv(envId)
const fetchedSyncFile = (envRes as any)?.data?.data?.syncFile
```

**风险**:

- 隐藏潜在的类型错误
- 运行时可能出现 undefined 访问错误

**建议**:

- 定义明确的类型接口
- 使用类型守卫替代 `as any`
- 添加运行时验证

---

#### 6. proxy/index.ts - 未验证的用户输入 (SSRF 风险) ⚠️

**位置**: Line 1606-1618

```typescript
const normalizeCheckerUrl = (raw?: string): string => {
  let s = String(raw ?? '').trim()
  while (
    (s.startsWith('`') && s.endsWith('`')) ||
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    s = s.slice(1, -1).trim()
  }
  return s
}
```

**问题**:

- 虽然移除了引号，但没有验证 URL 的合法性
- 用户可以提供任意 URL，包括内网地址（如 `http://127.0.0.1:6379`）
- 可能导致服务器端请求伪造 (SSRF) 攻击

**风险**: 🟡 中 - SSRF 攻击，可能访问内网服务

**修复方案**:

```typescript
const ALLOWED_IP_CHECKER_DOMAINS = [
  'ip-api.com',
  'ipapi.co',
  'ipinfo.io',
  'api.myip.com',
  'ifconfig.me'
]

const normalizeCheckerUrl = (raw?: string): string => {
  let s = String(raw ?? '').trim()
  // 移除引号
  while (
    (s.startsWith('`') && s.endsWith('`')) ||
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    s = s.slice(1, -1).trim()
  }

  // 验证 URL
  try {
    const url = new URL(s)
    // 只允许 http/https
    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new Error('Invalid protocol')
    }
    // 检查域名白名单
    const isAllowed = ALLOWED_IP_CHECKER_DOMAINS.some((domain) => url.hostname.endsWith(domain))
    if (!isAllowed) {
      logger.warn(`IP checker URL not in whitelist: ${url.hostname}`)
      return '' // 返回空字符串，使用默认值
    }
  } catch (e) {
    logger.error(`Invalid IP checker URL: ${s}`)
    return ''
  }

  return s
}
```

---

#### 7. private/server.ts - 权限检查依赖本地缓存 ⚠️

**位置**: Line 213-232

```typescript
const uploadIfSuperAdmin = (deployMethod: unknown): void => {
  void (async () => {
    const accessToken = store.get('accessToken')
    if (typeof accessToken !== 'string' || accessToken.length === 0) return

    const cachedRole = store.get('userTeamRole')
    if (typeof cachedRole === 'string' && cachedRole.length > 0) {
      if (cachedRole !== 'super_admin') return
      await setGlobalSettings('deployMethod', deployMethod) // ⚠️ 依赖本地缓存
      return
    }
    // ...
  })()
}
```

**问题**:

- 权限检查依赖本地存储的 `userTeamRole`
- 如果本地缓存被篡改，可能导致权限提升
- 虽然后续会从服务器获取，但第一次检查仍有风险

**风险**: 🟡 中 - 权限提升风险

**修复方案**:

```typescript
const uploadIfSuperAdmin = (deployMethod: unknown): void => {
  void (async () => {
    const accessToken = store.get('accessToken')
    if (typeof accessToken !== 'string' || accessToken.length === 0) return

    // 始终从服务器验证权限，不依赖本地缓存
    try {
      const profileRes = await userInfo()
      const role = (profileRes as any)?.data?.teamInfo?.role || (profileRes as any)?.data?.role

      if (role !== 'super_admin') {
        logger.debug('非 super_admin 用户，跳过同步部署配置')
        return
      }

      await setGlobalSettings('deployMethod', deployMethod)
      // 更新本地缓存
      store.set('userTeamRole', role)
    } catch (error) {
      logger.error('验证用户权限失败:', error)
    }
  })().catch((error) => {
    logger.error('❌ 同步本地服务器 URL 到云端失败:', error)
  })
}
```

---

#### 8. proxy/proxy.ts - 大量注释代码

**位置**: Line 1334-1550 (约 200+ 行)

```typescript
// const testDirectInternetAccess = (...) => { ... }
// const testMultipleSites = (...) => { ... }
// const checkTunModeStatus = (...) => { ... }
```

**风险**:

- 降低代码可读性
- 增加维护成本
- 可能导致混淆

**建议**:

- 如果确定不再使用，应该删除而非注释
- 如果需要保留历史，依赖 Git 版本控制

---

#### 3. proxy/proxy.ts - HTTP 代理检测逻辑变更

**位置**: Line 1167-1189

```typescript
socket.on('connect', () => {
  const connectHost = '1.1.1.1:443'
  const request = `CONNECT ${connectHost} HTTP/1.1\r\n...`
  socket.write(request)
})
```

**变更**: 从简单端口连接改为实际发送 CONNECT 请求

**风险**:

- 增加检测时间
- 可能增加失败率
- 某些代理可能不支持 CONNECT 到 1.1.1.1

**建议**:

- 添加超时保护（已有 3000ms）
- 考虑添加回退机制
- 充分测试各种代理类型

---

### 中优先级

#### 4. utils/utils.ts - DNS 解析复杂度

**位置**: Line 783-815 (193 行新增代码)

**功能**:

- 自定义 DNS lookup 函数
- 支持 DoH (DNS over HTTPS)
- 多层回退机制：系统 DNS → 公共 DNS → DoH

**风险**:

- 逻辑复杂，可能影响性能
- DoH 请求增加延迟
- 错误处理可能导致请求卡死

**建议**:

- 添加 DNS 缓存机制
- 添加性能监控
- 考虑添加超时控制
- 充分测试各种网络环境

---

#### 5. proxy/index.ts - SOCKS URL 规范化

**位置**: Line 821-829

```typescript
const normalizeSocksUrl = (rawProtocol: string, rawProxyUrl: string): string => {
  if (!rawProtocol.startsWith('socks')) return rawProxyUrl
  if (process.platform === 'linux') return rawProxyUrl // 不转换
  if (rawProtocol === 'socks5' && rawProxyUrl.startsWith('socks5://')) {
    return rawProxyUrl.replace(/^socks5:\/\//, 'socks5h://')
  }
  return rawProxyUrl
}
```

**风险**:

- Linux 平台不转换为 socks5h，可能导致 DNS 泄漏
- 逻辑不一致

**建议**:

- 统一处理逻辑
- 添加注释说明为什么 Linux 不需要转换

---

#### 6. private/server.ts - 异步错误处理

**位置**: Line 213-233

```typescript
const uploadIfSuperAdmin = (deployMethod: unknown): void => {
  void (async () => {
    // ... 异步操作
  })().catch((error) => {
    logger.error('❌ 同步本地服务器 URL 到云端失败:', error)
  })
}
```

**评估**:

- 这是 fire-and-forget 模式，在此场景下是合理的
- 失败不应该影响本地设置更新

**建议**:

- 添加注释说明这是有意为之的异步操作
- 考虑添加重试机制

---

### 低优先级

#### 7. websocket.ts - 类型断言

**位置**: Line 1595

```typescript
transportOptions: {
  polling: { extraHeaders, agent },
  websocket: { extraHeaders, agent }
} as never
```

**建议**: 使用正确的类型定义替代 `as never`

---

#### 8. fingerprint/index.ts - URL 拼接

**位置**: Line 2359-2371

```typescript
const fileBase = serverUrl.endsWith('/files') ? serverUrl : `${serverUrl}/files`
const rel = effectiveSyncFile.startsWith('/') ? effectiveSyncFile : `/${effectiveSyncFile}`
effectiveSyncFile = `${fileBase}${rel}`
```

**风险**: 可能产生双斜杠 `//`

**建议**: 使用 URL 构造函数或 path.join

---

## 🎯 正面改进

### 1. DNS 解析增强 ✨

- 添加 DoH 支持，避免 DNS 劫持
- 多层回退机制提高可靠性
- 支持公共 DNS 服务器

### 2. 代理检测改进 ✨

- 支持 HTTP 和 SOCKS5 自动检测
- 改进 macOS/Linux/Windows 平台兼容性
- 优先级调整：HTTP 优先于 SOCKS5

### 3. 缓存同步优化 ✨

- 添加路径规范化，修复前导斜杠问题
- 添加数据验证机制
- 改进日志输出，提供更多诊断信息
- 返回统计信息（复制/跳过数量）

### 4. 代码重构 ✨

- UA 生成逻辑统一到 server/contant.ts
- 减少重复代码
- 改进代码组织结构

### 5. 安全改进 ✨

- API key 掩码处理
- 敏感信息脱敏
- 改进日志安全性

---

## 🧪 测试建议

### 必须测试的场景

1. **DNS 解析**
   - [ ] 正常网络环境
   - [ ] DNS 被劫持的环境
   - [ ] 使用本地 DNS (127.0.0.1) 的环境
   - [ ] 无网络连接的环境

2. **代理检测**
   - [ ] HTTP 代理
   - [ ] SOCKS5 代理
   - [ ] 混合代理环境
   - [ ] 无代理环境
   - [ ] 代理失效场景

3. **缓存同步**
   - [ ] 本地部署模式
   - [ ] 云端部署模式
   - [ ] 路径包含特殊字符
   - [ ] 大文件同步
   - [ ] 网络中断恢复

4. **平台兼容性**
   - [ ] Windows 10/11
   - [ ] macOS (Intel/Apple Silicon)
   - [ ] Linux (Ubuntu/CentOS)

---

## 📊 代码质量评分

| 维度       | 评分       | 说明                               |
| ---------- | ---------- | ---------------------------------- |
| 功能完整性 | ⭐⭐⭐⭐⭐ | 功能实现完整，逻辑清晰             |
| 类型安全   | ⭐⭐       | 存在严重类型安全问题               |
| 错误处理   | ⭐⭐⭐⭐   | 大部分场景有错误处理               |
| 代码可读性 | ⭐⭐⭐     | 存在大量注释代码影响可读性         |
| 性能考虑   | ⭐⭐⭐⭐   | DNS 解析可能影响性能，需监控       |
| 安全性     | ⭐⭐       | 存在路径遍历、SSRF、DoS 等安全漏洞 |

**总体评分**: ⭐⭐⭐ (3/5)

---

## 🔧 修复优先级

### P0 - 立即修复 (安全漏洞)

- [ ] **#1** utils/utils.ts - DNS 查询函数类型不安全
- [ ] **#2** utils/utils.ts - DoH 响应体大小限制可被绕过
- [ ] **#3** cache/syncCache.ts - 路径遍历漏洞修复不完整

### P1 - 提交前修复

- [ ] **#4** index.ts - 共享 HTTPS Agent 竞态条件
- [ ] **#6** proxy/index.ts - 未验证的用户输入 (SSRF)
- [ ] **#7** private/server.ts - 权限检查依赖本地缓存
- [ ] **#8** proxy/proxy.ts - 删除大量注释代码

### P2 - 后续优化

- [ ] **#5** fingerprint/index.ts - 改进类型安全
- [ ] utils/utils.ts - 添加 DNS 缓存
- [ ] proxy/index.ts - 统一 SOCKS URL 处理逻辑
- [ ] 添加单元测试覆盖新增功能

---

## 📝 结论

本次修改主要集中在网络层优化，整体方向正确，但 **存在严重安全漏洞需要立即修复**。主要问题集中在：

1. **类型安全**: DNS 查询函数存在严重类型不安全问题，可能导致运行时崩溃
2. **安全漏洞**: 路径遍历、DoS、SSRF 等多个安全问题
3. **代码清理**: 需要删除大量注释代码
4. **性能监控**: DNS 解析逻辑需要性能测试

**建议**:

1. **立即修复 P0 级别的安全漏洞**（类型安全、DoS、路径遍历）
2. 在提交前修复 P1 级别问题（竞态条件、SSRF、权限检查）
3. 在多平台、多网络环境下进行充分测试
4. 添加性能监控和日志
5. 考虑添加单元测试和安全测试

**风险评估**:

- 功能风险: 低 (未破坏原有功能)
- 安全风险: 🔴 高 (存在路径遍历、DoS、SSRF 等漏洞)
- 性能风险: 🟡 中 (DNS 解析可能增加延迟)
- 兼容性风险: 🟡 中 (需要多平台测试)

**不建议在修复安全问题前提交代码**

---

## 🔒 安全问题汇总

| 问题               | 类型     | 风险等级 | 影响         |
| ------------------ | -------- | -------- | ------------ |
| DNS 查询类型不安全 | 类型安全 | 🔴 高    | 运行时崩溃   |
| DoH 响应体限制绕过 | DoS      | 🔴 高    | 内存溢出     |
| 路径遍历漏洞       | 文件访问 | 🔴 高    | 系统文件泄露 |
| SSRF 风险          | 网络安全 | 🟡 中    | 内网访问     |
| 权限检查不完整     | 权限提升 | 🟡 中    | 越权操作     |

---

**审计人**: Claude Sonnet 4.6
**审计完成时间**: 2026-03-01
**审计方法**: 静态代码分析 + 安全审计
