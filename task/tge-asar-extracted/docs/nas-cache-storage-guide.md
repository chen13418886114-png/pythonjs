# TgeBrowser 使用 NAS 存储浏览器缓存 — 完整方案

## 一、硬件选型

| 项目     | 推荐配置                    | 说明                                                          |
| -------- | --------------------------- | ------------------------------------------------------------- |
| **NAS**  | 群晖 DS224+ 或威联通 TS-264 | 双盘位，Intel 四核，SMB 协议兼容性好                          |
| **硬盘** | 2 块 500GB SSD（RAID 1）    | 浏览器缓存是大量小文件随机读写，SSD 延迟低；RAID 1 防单盘故障 |
| **网络** | 千兆有线连接                | NAS 和运行 TgeBrowser 的电脑都用网线接同一台千兆交换机        |

预算约 ¥3000-4000（NAS + 2 块 SSD）。

## 二、NAS 端配置

### 1. 创建共享文件夹

在群晖/威联通管理后台创建共享目录，命名如 `TgeBrowser-Cache`。

建议路径：`/volume1/TgeBrowser-Cache`

### 2. 设置 SMB 权限

- 进入共享文件夹设置 → SMB 权限
- 添加所有需要使用的 Windows 用户账号，授予**读写权限**
- 建议关闭"回收站"（浏览器缓存不需要）

### 3. 确认 SMB 版本

- **群晖**：控制面板 → 文件服务 → SMB → 高级 → 最低 SMB 协议选 SMB2
- **威联通**：控制台 → 网络与文件服务 → Win/Mac/NFS → SMB 设置
- SMB 3.0+ 的文件锁定机制更可靠

### 4. 记下 NAS 的 IP 地址

例如 `192.168.1.100`。

## 三、Windows 客户端配置

### 1. 映射网络驱动器（推荐）

在 Windows 资源管理器中映射：

```
\\192.168.1.100\TgeBrowser-Cache → 盘符 Z:
```

映射后路径变为 `Z:\`，避免每次输入 UNC 路径。

### 2. TgeBrowser 中设置缓存路径

打开 TgeBrowser → 设置 → 本地设置 → 缓存管理 → 修改缓存路径为：

- 映射盘符方式：`Z:\`
- UNC 直连方式：`\\192.168.1.100\TgeBrowser-Cache`

设置后应用会自动检测为"网络路径空间"，磁盘容量显示为未知（正常行为）。

## 四、实际目录结构

设置完成后，NAS 上的目录结构如下：

```
TgeBrowser-Cache/
├── chrome_profile1/          # 浏览器环境 1
│   ├── Default/
│   │   ├── Cookies           # Cookie 数据
│   │   ├── History           # 浏览历史
│   │   ├── Bookmarks         # 书签
│   │   ├── Local Storage/    # 本地存储
│   │   ├── IndexedDB/        # IndexedDB 数据
│   │   ├── Cache/            # 网页缓存
│   │   └── ...
│   └── GPUCache/
├── chrome_profile2/          # 浏览器环境 2
│   └── ...
└── chrome_profile3/
    └── ...
```

## 五、使用注意事项

| 事项                           | 说明                                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| **不要多机同时用同一 profile** | Chromium 的 SQLite 数据库（Cookies、History）不支持多进程并发写入，会导致数据库损坏 |
| **关机前先关闭浏览器**         | 确保文件写入完成后再断开网络                                                        |
| **网络断开后缓存不可用**       | 离线时无法读取 NAS 上的缓存，浏览器启动会失败或回退到默认路径                       |
| **性能影响**                   | 千兆有线 + SSD 的 NAS，启动浏览器比本地 SSD 慢约 0.5-2 秒，日常使用基本无感知       |
| **自动清理功能正常**           | TgeBrowser 的自动清理定时器对 NAS 路径同样生效                                      |

## 六、适用场景

- **适合**：单机将缓存放 NAS 节省本地磁盘空间；团队内不同成员使用不同 profile，通过 NAS 统一管理存储
- **不适合**：多台机器同时操作同一个浏览器环境（应使用应用内置的云同步功能替代）

## 七、技术实现说明

TgeBrowser 通过 `cacheManage.filePath` 配置项支持自定义缓存路径。关键代码路径：

- `src/main/service/localSettingService.ts` — 定义 `GlobalSettings.cacheManage` 类型和默认值，处理路径更新 IPC
- `src/main/fingerprint/index.ts` — `getWindowDataDir()` 读取配置解析根缓存目录，`prepareUserDataDir()` 解析每个 profile 的子目录
- `src/main/extension/index.ts` — `getBrowserCacheDir()` 读取同一配置

UNC 路径检测逻辑（`src/main/service/localSettingService.ts`）：

```typescript
const isUncPath = /^\\\\[^\\]/.test(folderPath)
if (isUncPath) {
  return {
    success: true,
    freeMB: 0,
    totalMB: 0,
    isNetworkPath: true
  }
}
```

网络路径无法通过 `wmic logicaldisk` 获取磁盘容量，因此返回 `isNetworkPath: true` 标记，UI 侧显示"网络路径空间"提示。该方案零代码改动，直接利用已有配置即可。
