# Scripts 目录说明

## 安全相关脚本

### generate-multilayer-key.py

**用途**: 生成多层加密的 Ed25519 私钥数据

**使用方法**:

```bash
python scripts/generate-multilayer-key.py
```

**功能**:

- 读取 `ed25519-private.pem` 或 `docs/ed25519-private.pem`
- 使用 4 层加密算法加密私钥（双 XOR + ROT13 + 位反转）
- 输出 C++ 代码格式的加密数据（PART1-PART7）
- 可直接复制到 `src/main/native/dpapiAddon.cpp` 中

**注意事项**:

- 私钥文件不应提交到代码库
- 生产环境应使用不同的私钥
- 加密后的数据可以安全地提交到代码库

### test-local-sign.js

**用途**: 测试 C++ addon 的 Ed25519 签名功能

**使用方法**:

```bash
node scripts/test-local-sign.js
```

**测试内容**:

1. Addon 加载测试
2. String 输入签名测试
3. Buffer 输入签名测试
4. 签名一致性测试
5. 安全检查（验证 getPrivateKey 已删除）

**何时使用**:

- 重新编译 C++ addon 后验证功能
- 更新加密密钥后验证签名
- 跨平台编译后验证兼容性

## 构建相关脚本

### copy-native.js

复制编译后的 native addon 到 resources 目录

### build-renderer-update.js

构建渲染进程更新包

### generate-update-json.js

生成应用更新配置文件

### generate-version-json.js

生成版本信息文件

## 优化相关脚本

### optimize-fonts.js

优化字体文件，减小包体积

### optimize-package-size.js

分析和优化应用包大小

### update-font-css.js

更新字体 CSS 配置

## 其他工具脚本

### fix-7z-structure.js

修复 7z 压缩包结构

### generate-dmg-background.js

生成 macOS DMG 背景图

### migrate-inline-styles.js

迁移内联样式到 CSS 文件

### scan-px-values.js

扫描代码中的 px 值（用于响应式改造）

### installer.nsi

Windows NSIS 安装程序配置
