# 字体优化使用说明

## 问题

6 个 PingFang SC 字体文件占用 **63 MB**，每个约 10MB。

## 解决方案

使用字体子集化，保留 UI 设计效果，将体积减少到 **12-18 MB**。

## 使用步骤

### 1. 安装工具（只需一次）

```bash
pip install fonttools brotli
```

如果没有 pip，先安装 Python: https://www.python.org/downloads/

### 2. 优化字体

```bash
npm run optimize:fonts
```

这会：

- 备份原字体到 `src/renderer/src/assets/fonts-backup/`
- 提取常用汉字（3500+）+ 数字 + 英文 + 标点
- 转换为 WOFF2 格式
- 删除原 TTF 文件

### 3. 更新 CSS

```bash
npm run update-font-css
```

自动将 `fonts.css` 中的 `.ttf` 改为 `.woff2`

### 4. 测试

```bash
npm run dev
```

检查字体显示是否正常。

### 5. 打包

```bash
npm run build:win
```

检查打包后的体积。

## 恢复备份

如果优化后有问题：

```bash
npm run restore:fonts
```

## 预期效果

- **原始**: 63 MB
- **优化后**: 12-18 MB
- **减少**: 45-51 MB (75%)

## 技术细节

- **格式**: TTF → WOFF2 (更小，浏览器原生支持)
- **字符集**: 3500+ 常用汉字 + 数字 + 英文 + 标点
- **字重**: 保留所有 6 个字重 (100/200/300/400/500/600)
- **UI 效果**: 完全不变

## 常见问题

### Q: 会影响 UI 设计吗？

A: 不会。保留了所有字重，只是减少了不常用的汉字。

### Q: 如果显示缺字怎么办？

A: 修改 `scripts/optimize-fonts.js` 中的 `COMMON_CHARS`，添加需要的字符。

### Q: 可以不安装 Python 吗？

A: 可以使用在线工具手动优化，但自动化脚本更方便。

## 远程渲染更新

如果项目使用了远程渲染更新（renderer-update），优化后需要：

1. 重新构建渲染进程更新包:

```bash
npm run build:renderer-update
```

2. 上传新的更新包到服务器

## 相关文件

- 优化脚本: `scripts/optimize-fonts.js`
- CSS 更新: `scripts/update-font-css.js`
- 字体文件: `src/renderer/src/assets/fonts/`
- CSS 文件: `src/renderer/src/assets/fonts/fonts.css`
