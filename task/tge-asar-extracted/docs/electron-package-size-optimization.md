# Electron 打包体积优化分析报告

## 问题概述

用户反映安装后程序显示约 **5GB** 大小，而同类 Electron 应用通常只有 **1GB** 左右。

## 🎯 真相揭晓

### 实际测量数据

#### 1. 打包文件大小（正常）

- **安装包 (exe)**: 189.91 MB
- **压缩包 (zip)**: 264.27 MB
- **解压后 (win-unpacked)**: 642.17 MB

#### 2. 用户数据目录（问题所在！）

- **%APPDATA%\TgeBrowser**: **4.23 GB** ⚠️

**详细分解**:

```
browser-cache:    2.02 GB  (浏览器环境缓存)
chrome-bin:       1.84 GB  (Chromium 二进制文件)
Cache:            104 MB   (Electron 缓存)
renderer:         83 MB    (渲染进程缓存)
Code Cache:       74 MB    (代码缓存)
private:          63 MB    (私有数据)
其他:             ~50 MB
```

### 🔴 核心问题

**用户看到的 5GB = 安装程序 (0.64 GB) + 运行时数据 (4.23 GB)**

问题不在打包体积，而在于：

1. **浏览器环境缓存过大** (2 GB)
2. **Chromium 二进制文件累积** (1.84 GB)
3. **缺少缓存清理机制**

### 主要体积占用分析

#### 1. 字体文件 (最大问题) - **62.97 MB**

```
PingFangSC-Ultralight.ttf  10.52 MB
PingFangSC-Thin.ttf        10.51 MB
PingFangSC-Light.ttf       10.49 MB
PingFangSC-Regular.ttf     10.46 MB
PingFangSC-Medium.ttf      10.42 MB
PingFangSC-Semibold.ttf    10.39 MB
Roboto-Medium.ttf           0.16 MB
```

**问题**: 6 个 PingFang SC 字体文件，每个约 10MB，总计 63MB

#### 2. Electron 核心 - **201.17 MB**

- electron.exe: 201.17 MB (正常，无法优化)

#### 3. 资源文件 - **122.76 MB**

- tgenet.exe: 35.18 MB
- WidevineCdm.7z: 13.35 MB
- 字体文件: 62.97 MB
- 图片和文档: ~11 MB

#### 4. node_modules - **15.26 MB**

- better-sqlite3: 11.47 MB
- node-window-manager: 1.57 MB
- extract-file-icon: 1.49 MB

#### 5. 7zip-bin - **1.17 MB**

- 已通过 afterPackTrim7zip.js 优化

## 核心问题分析

### 🔴 问题 1: 浏览器环境缓存过大 (2.02 GB) - 最严重

**原因**:

- 每个浏览器环境都会产生大量缓存
- 缓存包括：网页缓存、图片、视频、Cookie 等
- 没有自动清理机制
- 用户创建多个环境后缓存累积

**影响**: 占用 **40%** 的总空间

### 🔴 问题 2: Chromium 二进制文件累积 (1.84 GB) - 严重

**原因**:

- 可能是多个 Chromium 版本共存
- 或者是浏览器环境的 Chromium 副本
- 需要检查 `chrome-bin` 目录内容

**影响**: 占用 **37%** 的总空间

### 🟡 问题 3: 字体文件 (63 MB) - 次要

**原因**:

- 打包了 6 个完整的 PingFang SC 字体文件
- 每个字体文件包含完整的中文字符集 (~10MB)

**影响**: 占用打包体积的 **10%**，但如果是 UI 设计要求，则需要保留

## 优化方案（重新排序）

### 🔥 方案 1: 浏览器环境缓存管理 (最重要) - 可减少 1-2 GB

#### 1.1 自动清理旧环境缓存

```typescript
// src/main/services/browser-cache-manager.ts
import fs from 'fs/promises'
import path from 'path'
import { app } from 'electron'

export class BrowserCacheManager {
  private cacheDir: string

  constructor() {
    this.cacheDir = path.join(app.getPath('userData'), 'browser-cache')
  }

  /**
   * 清理指定天数前的缓存
   */
  async cleanOldCache(days: number = 7): Promise<void> {
    const now = Date.now()
    const maxAge = days * 24 * 60 * 60 * 1000

    try {
      const envs = await fs.readdir(this.cacheDir)

      for (const env of envs) {
        const envPath = path.join(this.cacheDir, env)
        const stats = await fs.stat(envPath)

        if (now - stats.mtimeMs > maxAge) {
          await fs.rm(envPath, { recursive: true, force: true })
          console.log(`已清理旧环境缓存: ${env}`)
        }
      }
    } catch (error) {
      console.error('清理缓存失败:', error)
    }
  }

  /**
   * 限制单个环境缓存大小
   */
  async limitCacheSize(maxSizeMB: number = 200): Promise<void> {
    try {
      const envs = await fs.readdir(this.cacheDir)

      for (const env of envs) {
        const envPath = path.join(this.cacheDir, env)
        const cachePath = path.join(envPath, 'Cache')

        if (await this.exists(cachePath)) {
          const size = await this.getDirectorySize(cachePath)
          const sizeMB = size / (1024 * 1024)

          if (sizeMB > maxSizeMB) {
            await fs.rm(cachePath, { recursive: true, force: true })
            console.log(`已清理超大缓存: ${env} (${sizeMB.toFixed(2)} MB)`)
          }
        }
      }
    } catch (error) {
      console.error('限制缓存大小失败:', error)
    }
  }

  /**
   * 获取所有缓存大小
   */
  async getTotalCacheSize(): Promise<number> {
    try {
      return await this.getDirectorySize(this.cacheDir)
    } catch {
      return 0
    }
  }

  private async exists(path: string): Promise<boolean> {
    try {
      await fs.access(path)
      return true
    } catch {
      return false
    }
  }

  private async getDirectorySize(dirPath: string): Promise<number> {
    let size = 0

    try {
      const items = await fs.readdir(dirPath)

      for (const item of items) {
        const fullPath = path.join(dirPath, item)
        try {
          const stats = await fs.stat(fullPath)

          if (stats.isDirectory()) {
            size += await this.getDirectorySize(fullPath)
          } else {
            size += stats.size
          }
        } catch {
          // 忽略无法访问的文件
        }
      }
    } catch {
      // 忽略无法访问的目录
    }

    return size
  }
}
```

#### 1.2 定期清理策略

```typescript
// src/main/index.ts
import { BrowserCacheManager } from './services/browser-cache-manager'

const cacheManager = new BrowserCacheManager()

// 应用启动时清理
app.on('ready', async () => {
  // 清理 7 天前的缓存
  await cacheManager.cleanOldCache(7)

  // 限制单个环境缓存不超过 200MB
  await cacheManager.limitCacheSize(200)
})

// 每天定时清理
setInterval(
  async () => {
    await cacheManager.cleanOldCache(7)
    await cacheManager.limitCacheSize(200)
  },
  24 * 60 * 60 * 1000
) // 24 小时
```

#### 1.3 用户手动清理

在设置页面添加缓存管理功能：

```typescript
// 渲染进程
const CacheSettings = () => {
  const [cacheSize, setCacheSize] = useState(0)

  const getCacheSize = async () => {
    const size = await window.electron.ipcRenderer.invoke('get-cache-size')
    setCacheSize(size)
  }

  const cleanCache = async () => {
    await window.electron.ipcRenderer.invoke('clean-all-cache')
    message.success('缓存已清理')
    getCacheSize()
  }

  return (
    <div>
      <p>当前缓存: {(cacheSize / 1024 / 1024 / 1024).toFixed(2)} GB</p>
      <Button onClick={cleanCache}>清理所有缓存</Button>
    </div>
  )
}
```

### 🔥 方案 2: Chromium 二进制文件管理 - 可减少 1+ GB

#### 2.1 检查 chrome-bin 目录

```typescript
// 检查是否有多个版本
const chromeBinDir = path.join(app.getPath('userData'), 'chrome-bin')
const versions = await fs.readdir(chromeBinDir)

// 只保留最新版本，删除旧版本
if (versions.length > 1) {
  versions
    .sort()
    .slice(0, -1)
    .forEach(async (version) => {
      await fs.rm(path.join(chromeBinDir, version), { recursive: true })
    })
}
```

#### 2.2 共享 Chromium 实例

如果每个浏览器环境都复制了 Chromium，考虑共享：

```typescript
// 使用软链接或引用同一个 Chromium 实例
// 而不是为每个环境复制一份
```

### 方案 3: 字体优化（保留 UI 设计效果）- 可减少 50+ MB

#### 3.1 字体子集化（推荐）

将完整字体文件（10MB）压缩到 2-3MB，同时保留所有字重和 UI 效果。

**原理**: 只保留常用汉字（约 3500 个）+ 数字 + 英文 + 标点符号

**步骤**:

1. 安装 fonttools:

```bash
pip install fonttools brotli
```

2. 运行优化脚本:

```bash
npm run optimize:fonts
```

3. 自动更新 CSS 引用:

```bash
npm run update-font-css
```

4. 重新打包测试:

```bash
npm run build:win
```

**效果**:

- 原始: 6 个字体 × 10MB = 63 MB
- 优化后: 6 个字体 × 2-3MB = 12-18 MB
- **减少: 45-51 MB (约 75%)**

**优点**:

- 保留所有字重（100/200/300/400/500/600）
- UI 设计效果完全不变
- 转换为 WOFF2 格式，浏览器加载更快
- 支持所有常用汉字

**如果优化失败**:

恢复备份:

```bash
npm run restore:fonts
```

#### 3.2 手动优化（备选方案）

如果不想安装 Python 工具，可以使用在线工具:

1. 访问 https://font-spider.org/ 或 https://www.fontke.com/tool/fontface/
2. 上传字体文件
3. 输入常用汉字
4. 下载优化后的字体

### 方案 4: 图片和文档优化 - 可减少 5-10 MB

#### 选项 A: 使用系统字体 (最佳)

```css
/* 不打包字体文件，使用系统自带字体 */
font-family:
  -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
```

**优点**:

- 减少 63 MB 体积
- 加载速度更快
- 用户体验更好（使用熟悉的系统字体）

**缺点**:

- 不同系统显示可能略有差异

#### 选项 B: 只保留必要字重

```
保留: PingFangSC-Regular.ttf (10.46 MB)
删除: 其他 5 个字体文件 (52.51 MB)
```

**节省**: 52.51 MB

#### 选项 C: 字体子集化

使用工具提取常用汉字，将字体文件压缩到 2-3 MB

**工具**:

- `fontmin` (Node.js)
- `pyftsubset` (Python)

**节省**: 约 55 MB

### 方案 2: 资源文件优化 - 可减少 10-20 MB

#### 2.1 图片压缩

```bash
# 当前
bg.png: 0.78 MB
bg_dark.png: 0.66 MB

# 优化后 (使用 WebP 或压缩)
bg.webp: ~0.2 MB
bg_dark.webp: ~0.15 MB
```

#### 2.2 按需加载文档

将 docs 目录改为在线文档，不打包到应用中

**节省**: 约 4.3 MB

### 方案 3: 依赖优化 - 可减少 5-10 MB

#### 3.1 检查未使用的依赖

```bash
# 使用 depcheck 检查
npx depcheck
```

#### 3.2 优化大型依赖

- `exceljs` (21.69 MB): 如果只是简单导出，考虑使用 `xlsx` 的轻量级版本
- `typeorm` (20.9 MB): 如果只用 SQLite，考虑只用 `better-sqlite3`

### 方案 4: 清理安装后缓存

在应用启动时添加缓存清理逻辑:

```typescript
// src/main/index.ts
import { app } from 'electron'
import path from 'path'
import fs from 'fs'

// 清理旧缓存
function cleanOldCache() {
  const cacheDir = path.join(app.getPath('userData'), 'Cache')
  const gpuCacheDir = path.join(app.getPath('userData'), 'GPUCache')

  // 清理超过 7 天的缓存
  // ... 实现清理逻辑
}

app.on('ready', () => {
  cleanOldCache()
})
```

### 方案 5: electron-builder 配置优化

```yaml
# electron-builder.yml
files:
  # 排除字体文件（如果使用系统字体）
  - '!resources/assets/web/fonts/PingFang*.ttf'

  # 排除文档（改为在线文档）
  - '!resources/assets/docs/**/*'

  # 排除不必要的图片
  - '!resources/assets/web/img/bg*.png'

  # 更严格的 node_modules 过滤
  - '!node_modules/exceljs/dist/*.map'
  - '!node_modules/typeorm/browser/**/*'
```

## 推荐实施步骤（重新排序）

### 🔥 第一阶段: 缓存管理（最高优先级，预计减少 2-3 GB）

1. **实现浏览器环境缓存清理**
   - 创建 `BrowserCacheManager` 类
   - 在应用启动时自动清理旧缓存
   - 限制单个环境缓存大小

2. **添加用户手动清理功能**
   - 在设置页面显示缓存大小
   - 提供"清理缓存"按钮
   - 显示清理前后对比

3. **检查 Chromium 二进制文件**
   - 分析 `chrome-bin` 目录
   - 删除旧版本
   - 考虑共享 Chromium 实例

### 第二阶段: 字体优化（推荐，预计减少 45-50 MB）

4. **字体子集化**

   ```bash
   # 安装工具
   pip install fonttools brotli

   # 优化字体
   npm run optimize:fonts

   # 更新 CSS
   npm run update-font-css
   ```

   - 保留所有字重和 UI 效果
   - 从 63MB 减少到 12-18MB
   - 转换为 WOFF2 格式

### 第三阶段: 其他优化（如果需要，预计减少 5-10 MB）

5. **图片压缩**
   - 将 PNG 转换为 WebP
   - 压缩背景图片

6. **文档优化**
   - 将文档移到在线托管
   - 或按需下载

7. **依赖审查**
   - 运行 `npx depcheck`
   - 移除未使用的依赖

## 预期效果

| 优化项             | 当前大小    | 优化后      | 节省        |
| ------------------ | ----------- | ----------- | ----------- |
| 浏览器环境缓存清理 | 2.02 GB     | 0.2 GB      | 1.82 GB     |
| Chromium 版本管理  | 1.84 GB     | 0.5 GB      | 1.34 GB     |
| Electron 缓存清理  | 104 MB      | 20 MB       | 84 MB       |
| 其他缓存清理       | 200 MB      | 50 MB       | 150 MB      |
| **总计**           | **4.23 GB** | **~0.8 GB** | **~3.4 GB** |

**最终用户数据大小**: 约 **0.8 GB** (减少 80%)
**应用总占用**: 约 **1.4 GB** (安装 0.64 GB + 数据 0.8 GB)

### 关于字体

如果字体是 UI 设计要求，建议：

1. **保留所有字体** (63 MB)，这不是主要问题
2. **或使用字体子集化**，将每个字体压缩到 2-3 MB，总共约 15 MB
3. 字体优化可以节省 50 MB，但相比 3.4 GB 的缓存问题，优先级较低

## 快速开始

### 1. 分析当前状态

```bash
npm run analyze:size
```

### 2. 字体优化（推荐先做，简单快速）

```bash
# 安装 fonttools（只需一次）
pip install fonttools brotli

# 优化字体
npm run optimize:fonts

# 更新 CSS
npm run update-font-css

# 测试打包
npm run build:win
```

**预期**: 从 63MB 减少到 12-18MB，减少 45-50MB

### 3. 实现缓存管理（核心解决方案）

创建 `src/main/services/browser-cache-manager.ts`，复制上面的代码。

在 `src/main/index.ts` 中使用：

```typescript
import { BrowserCacheManager } from './services/browser-cache-manager'

const cacheManager = new BrowserCacheManager()

app.on('ready', async () => {
  await cacheManager.cleanOldCache(7)
  await cacheManager.limitCacheSize(200)
})
```

### 4. 添加用户清理功能

在设置页面添加缓存显示和清理按钮。

### 5. 检查 chrome-bin 目录

手动检查 `%APPDATA%\TgeBrowser\chrome-bin`，删除旧版本。

## 总结

**真相**: 用户看到的 5GB 不是安装包问题，而是运行时数据：

- 安装程序: 0.64 GB
- 用户数据: 4.23 GB (主要是浏览器缓存和 Chromium 文件)

**解决方案**:

1. **字体优化** (简单快速): `npm run optimize:fonts` (减少 45-50 MB)
2. **缓存管理** (核心): 实现自动清理 (减少 1.8 GB)
3. **Chromium 管理**: 删除旧版本 (减少 1.3 GB)

**预期效果**:

- 打包体积: 从 642MB 降到 ~590MB (减少 8%)
- 用户数据: 从 4.23GB 降到 ~0.8GB (减少 80%)
- **总占用: 从 5GB 降到 1.4GB (减少 72%)**

**字体优化**: 使用字体子集化，保留所有字重和 UI 效果，从 63MB 减少到 12-18MB。
