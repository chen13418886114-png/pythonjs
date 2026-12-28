# 客户端完整性校验使用指南

## 功能说明

完整性校验系统在用户安装并启动应用时自动运行，确保应用文件未被篡改，保护用户安全。

## 校验内容

### 1. 代码签名验证

- **Windows**: 验证 Authenticode 签名
- **macOS**: 验证 codesign 签名
- **作用**: 确认应用来自可信发布者

### 2. ASAR 包完整性

- 验证 `app.asar` 文件是否完整
- 检查文件是否可读
- 对比预期哈希值（如果有）

### 3. 关键文件哈希校验

- `app.asar` - 主应用包
- `app-update.yml` - 更新配置
- `elevate.exe` - 提权工具（仅 Windows）

### 4. 运行时环境检查

- 检测调试器
- 检测远程调试端口
- 检测安全特性是否被禁用

## 构建流程

### 1. 构建应用

```bash
# Windows
npm run build:win

# macOS
npm run build:mac

# Linux
npm run build:linux
```

### 2. 自动生成完整性清单

构建脚本会自动调用 `generate-integrity-manifest.js`，生成 `integrity-manifest.json` 文件。

### 3. 清单文件位置

- **Windows**: `release/win-unpacked/resources/integrity-manifest.json`
- **macOS**: `release/mac/TgeBrowser.app/Contents/Resources/integrity-manifest.json`
- **Linux**: `release/linux-unpacked/resources/integrity-manifest.json`

## 运行时行为

### 启动检查

应用启动时自动执行完整性检查：

```
🔒 开始应用完整性校验...
📦 应用路径: /path/to/app
📁 资源路径: /path/to/resources
🔐 验证代码签名...
✅ 代码签名验证通过
📦 验证 ASAR 包完整性...
✅ ASAR 包完整性验证通过
📋 加载完整性清单...
✅ 3 个关键文件完整性验证通过
🔍 检查运行时环境...
✅ 运行时环境安全
✅ 完整性校验通过，继续启动应用
```

### 校验失败处理

如果检测到文件被篡改：

1. **显示安全警告对话框**

   ```
   应用完整性验证失败

   检测到应用文件可能被篡改，为了您的安全，建议重新下载安装。

   详细信息：
   - 代码签名验证失败
   - ASAR 包哈希不匹配
   ```

2. **用户选择**
   - **退出应用**（推荐）
   - **继续使用**（不推荐，仅用于调试）

3. **严格模式**
   - 生产环境默认启用
   - 检测到问题立即退出，不给用户选择

## 开发环境

开发环境会跳过完整性校验：

```
⚠️ 开发环境，跳过完整性校验
```

## 手动生成清单

如果需要单独生成完整性清单：

```bash
# 生成清单（自动检测平台）
npm run generate:integrity

# 指定平台
node scripts/generate-integrity-manifest.js win32
node scripts/generate-integrity-manifest.js darwin
node scripts/generate-integrity-manifest.js linux
```

## 配置选项

在 `src/main/security/integrityChecker.ts` 中可以配置：

```typescript
const checker = new IntegrityChecker({
  criticalFiles: ['app.asar', 'app-update.yml'], // 关键文件列表
  strictMode: true, // 严格模式
  verifySignature: true // 验证代码签名
})
```

## 安全建议

1. **始终使用代码签名**
   - Windows: 使用 Authenticode 签名
   - macOS: 使用 Apple Developer 签名

2. **保护完整性清单**
   - 清单文件随应用一起打包
   - 不要在运行时修改清单

3. **定期更新**
   - 每次发布新版本都重新生成清单
   - 确保哈希值与实际文件匹配

4. **监控日志**
   - 关注完整性校验日志
   - 及时发现异常情况

## 故障排查

### 问题：校验失败但文件未被篡改

**原因**: 清单文件过期或不匹配

**解决**:

```bash
# 重新生成清单
npm run generate:integrity
```

### 问题：代码签名验证失败

**原因**:

- 证书过期
- 签名工具未安装
- 签名配置错误

**解决**:

- 检查证书有效期
- 确认签名工具已安装（Windows: signtool, macOS: codesign）
- 验证 `electron-builder.yml` 签名配置

### 问题：开发环境想测试校验

**解决**:

```typescript
// 临时修改 src/main/index.ts
if (app.isPackaged || process.env.TEST_INTEGRITY) {
  await performIntegrityCheck()
}
```

然后运行：

```bash
set TEST_INTEGRITY=1 && npm run dev
```

## 技术细节

### 哈希算法

使用 SHA512 算法计算文件哈希，与 `electron-updater` 保持一致。

### 签名验证

- **Windows**: PowerShell `Get-AuthenticodeSignature`
- **macOS**: `codesign --verify --deep --strict`

### 性能影响

- 启动时增加约 100-300ms
- 仅在应用启动时执行一次
- 不影响运行时性能
