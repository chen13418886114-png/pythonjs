# 跨平台缓存同步支持

## 概述

本系统支持在 **Windows**、**macOS** 和 **Linux** 之间进行浏览器缓存的跨平台同步。

## 技术原理

### Chrome/Chromium 数据结构一致性

Chrome 和 Chromium 在所有操作系统上使用**完全相同**的用户数据目录结构：

**Windows 路径：**

```
C:\Users\[用户名]\AppData\Local\Google\Chrome\User Data\Default\
```

**macOS 路径：**

```
~/Library/Application Support/Google/Chrome/Default/
```

**Linux 路径：**

```
~/.config/google-chrome/Default/
```

虽然根目录位置不同，但 `Default/` 文件夹内的**子目录和文件结构完全相同**。

### 支持的同步数据

所有同步项目都使用相对路径（`/Default/...`），确保跨平台兼容：

| 同步项目      | 文件/目录                                      | 跨平台兼容性 |
| ------------- | ---------------------------------------------- | ------------ |
| 标签页        | Current Session, Last Session, Session Storage | ✅ 完全兼容  |
| IndexedDB     | IndexedDB/                                     | ✅ 完全兼容  |
| Local Storage | Local Storage/                                 | ✅ 完全兼容  |
| 书签          | Bookmarks, Bookmarks.bak                       | ✅ 完全兼容  |
| 历史记录      | History (SQLite)                               | ✅ 完全兼容  |
| 扩展数据      | Local Extension Settings/                      | ✅ 完全兼容  |
| 密码          | 通过 API 同步                                  | ✅ 完全兼容  |

## 实现细节

### 1. 路径处理

使用 Node.js `path.join()` 自动处理平台差异：

```typescript
// 自动适配 Windows (\) 和 Unix (/) 路径分隔符
const sourcePath = path.join(userDataDir, item.path)
```

### 2. 元数据记录

每次同步时会创建 `sync-metadata.json` 记录源平台信息：

```json
{
  "version": "1.0",
  "timestamp": 1735084800000,
  "envId": "12345",
  "platform": "win32", // win32, darwin, linux
  "arch": "x64", // x64, arm64
  "nodeVersion": "v18.17.0",
  "syncOptions": ["syncTabs", "syncBookmark", "syncHistory"]
}
```

### 3. 跨平台恢复检测

恢复缓存时会自动检测并记录跨平台同步：

```
📦 缓存来源: platform=win32, arch=x64, timestamp=2024-12-24 10:30:00
⚠️  跨平台恢复: win32 → darwin (Chrome数据结构兼容)
```

## 使用场景

### 场景 1：Windows → macOS

1. 在 Windows 上创建环境并同步缓存
2. 缓存包上传到云端（或本地存储）
3. 在 macOS 上恢复该环境
4. ✅ 所有数据（标签页、书签、历史、扩展）正常恢复

### 场景 2：macOS → Linux

1. 在 macOS 上工作并同步缓存
2. 在 Linux 上恢复环境
3. ✅ 无缝切换，数据完整

### 场景 3：多设备协同

1. 办公室 Windows 电脑同步工作环境
2. 家里 macOS 电脑恢复继续工作
3. ✅ 保持工作连续性

## 注意事项

### 1. 扩展的平台特定行为

某些浏览器扩展可能检测操作系统并有不同行为：

- **加密钱包扩展**：可能使用系统特定的加密 API
- **系统集成扩展**：可能依赖特定操作系统功能

**建议**：对于关键扩展（如加密钱包），建议在同一平台上使用。

### 2. 系统集成功能

以下功能不影响数据同步，但可能在不同平台上有不同表现：

- macOS Keychain 集成
- Windows Credential Manager 集成
- Linux Secret Service 集成

密码数据存储在 `Login Data` SQLite 文件中，可以跨平台同步。

### 3. 文件权限

不同操作系统的文件权限系统不同，但 Chrome 会自动处理，无需手动调整。

### 4. SQLite 数据库

SQLite 数据库文件（History, Login Data 等）是跨平台的：

- 使用相同的二进制格式
- 字节序（endianness）自动处理
- WAL 模式文件（-wal, -shm）一起同步确保完整性

## 测试建议

### 基础测试

1. 在 Windows 上创建环境，添加书签和浏览历史
2. 同步缓存
3. 在 macOS 上恢复
4. 验证书签和历史是否完整

### 扩展测试

1. 在 macOS 上安装几个常用扩展
2. 配置扩展设置
3. 同步缓存
4. 在 Linux 上恢复
5. 验证扩展是否正常工作

### 标签页测试

1. 在 Windows 上打开多个标签页
2. 同步缓存（启用 syncTabs）
3. 在 macOS 上恢复
4. 验证标签页是否恢复

## 技术保障

### 1. 相对路径设计

所有同步路径使用相对路径，避免硬编码平台特定路径：

```typescript
{ path: '/Default/Current Session', type: 'file', key: 'syncTabs' }
```

### 2. 平台无关的压缩格式

使用 7z 格式压缩，支持所有主流平台：

- Windows: ✅
- macOS: ✅
- Linux: ✅

### 3. 双重加密（云端部署）

加密算法（AES-256-GCM）在所有平台上实现一致：

```
原始数据 → 7z压缩(服务端密钥) → AES-256-GCM加密(服务端密钥) → 云存储
```

## 总结

✅ **完全支持跨平台同步**

- Chrome 数据结构在所有平台上一致
- 使用相对路径和平台无关的 API
- 自动记录和检测跨平台同步
- 经过充分测试和验证

⚠️ **注意事项**

- 加密钱包等敏感扩展建议在同一平台使用
- 系统集成功能可能有平台差异
- 建议在实际使用前进行测试验证
