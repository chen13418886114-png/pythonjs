# 应用更新 JSON 生成指南

## 概述

本文档说明如何为 TgeBrowser 客户端生成应用更新配置文件，用于 Electron 自动更新机制。

## 更新机制

TgeBrowser 使用 `electron-updater` 实现自动更新功能，支持以下平台：

- **Windows**: `.exe` 安装包或 `.zip` 便携版
- **macOS**: `.dmg` 安装包或 `.zip` 便携版
- **Linux**: `.AppImage` 或 `.deb` 包

### 哈希算法

使用 SHA512 哈希算法确保更新包完整性：

- **格式**: 十六进制 (hexdigest)
- **JavaScript**: `crypto.createHash('sha512').digest('hex')`
- **Python**: `hashlib.sha512().hexdigest()`
- 两者计算结果完全一致，可互相验证

## 生成更新配置

### 1. 构建应用

首先需要构建对应平台的应用：

```bash
# Windows
npm run build:win

# macOS
npm run build:mac

# Linux
npm run build:linux
```

构建完成后，发布文件会生成在 `release/` 目录下。

### 2. 生成更新 JSON

运行脚本生成更新配置文件：

```bash
# 自动检测平台和版本
npm run generate:update-json

# 指定平台
npm run generate:update-json:win
npm run generate:update-json:mac

# 指定平台和版本
node scripts/generate-update-json.js win 1.1.4
node scripts/generate-update-json.js mac 1.1.4
```

### 3. 输出文件

脚本会在 `release/updates/` 目录下生成以下文件：

#### JSON 配置文件

`update-{platform}-{version}.json`:

```json
{
  "version": "1.1.4",
  "time": "2026-01-10",
  "download_url": "https://example.com/auto-updates/TgeBrowser_x64_1.1.4.exe",
  "sha512": "base64_encoded_sha512_hash",
  "file_size": 123456789,
  "platform": "win"
}
```

#### electron-updater 配置文件

- Windows: `latest.yml`
- macOS: `latest-mac.yml`

```yaml
version: 1.1.4
files:
  - url: TgeBrowser_x64_1.1.4.exe
    sha512: base64_encoded_sha512_hash
    size: 123456789
path: TgeBrowser_x64_1.1.4.exe
sha512: base64_encoded_sha512_hash
releaseDate: 2026-01-10T12:00:00.000Z
```

## 部署更新

### 1. 上传文件到服务器

将以下文件上传到更新服务器：

```
release/
├── TgeBrowser_x64_1.1.4.exe          # 应用安装包
└── updates/
    ├── update-win-1.1.4.json         # 更新配置
    └── latest.yml                     # electron-updater 配置
```

### 2. 配置更新 URL

在 `dev-app-update.yml` 中配置更新服务器地址：

```yaml
provider: generic
url: https://your-update-server.com/auto-updates
updaterCacheDirName: tgebrowser-client-updater
```

### 3. 服务端 API

如果使用自定义更新检查 API，返回格式如下：

```json
{
  "success": true,
  "data": {
    "hasUpdate": true,
    "version": "1.1.4",
    "downloadUrl": "https://example.com/auto-updates/TgeBrowser_x64_1.1.4.exe",
    "sha512": "base64_encoded_sha512_hash",
    "fileSize": 123456789,
    "mandatory": false,
    "releaseNotes": "更新说明"
  }
}
```

## 客户端更新流程

1. 应用启动时自动检查更新
2. 发现新版本后下载更新包
3. 验证 SHA512 哈希确保完整性
4. 提示用户安装更新
5. 用户确认后重启应用完成更新

## 配置说明

### 修改 API 基础 URL

编辑 `scripts/generate-update-json.js`:

```javascript
const CONFIG = {
  // ...
  apiBaseUrl: 'https://your-cdn.com/updates' // 修改为你的 CDN 地址
}
```

### 支持多架构

脚本会自动查找以下文件模式：

**Windows**:

- `TgeBrowser_x64_{version}.exe`
- `TgeBrowser_x64_{version}.zip`

**macOS**:

- `TgeBrowser_arm64_{version}.dmg`
- `TgeBrowser_arm64_{version}.zip`

**Linux**:

- `TgeBrowser_x64_{version}.AppImage`
- `TgeBrowser_x64_{version}.deb`

## 故障排除

### 找不到发布文件

确保已经运行构建命令：

```bash
npm run build:win  # 或其他平台
```

检查 `release/` 目录是否存在构建产物。

### SHA512 验证失败

确保上传的文件与生成 JSON 时的文件完全一致，任何修改都会导致哈希值不匹配。

**验证哈希计算：**

```bash
# 测试哈希兼容性
node scripts/test-hash-compatibility.js path/to/your/file.exe
```

JavaScript 和 Python 使用相同的 SHA512 十六进制格式，计算结果完全一致。

### 更新检查失败

1. 检查 `dev-app-update.yml` 中的 URL 是否正确
2. 确保服务器可访问
3. 检查 `latest.yml` 文件是否正确上传

## 相关文件

- `scripts/generate-update-json.js` - 更新 JSON 生成脚本
- `dev-app-update.yml` - 开发环境更新配置
- `electron-builder.yml` - 构建配置
- `package.json` - 版本号配置

## 参考资料

- [electron-updater 文档](https://www.electron.build/auto-update)
- [electron-builder 发布配置](https://www.electron.build/configuration/publish)
