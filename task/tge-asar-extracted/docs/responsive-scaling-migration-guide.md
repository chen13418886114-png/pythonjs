# 响应式缩放迁移指南

## 概述

本指南说明如何将现有的 px 单位样式迁移为 rem 单位，以支持系统缩放适配。

## 核心约束

**在 1920x1080 分辨率、100% 系统缩放比例下，UI 效果必须与现有效果完全一致。**

## 转换规则

| 原始值               | 转换后                      | 说明                 |
| -------------------- | --------------------------- | -------------------- |
| `16px`               | `1rem`                      | 基准字体大小为 16px  |
| `400px`              | `25rem`                     | 400 / 16 = 25        |
| `padding: 10px 20px` | `padding: 0.625rem 1.25rem` | 多值同样转换         |
| `width: 100%`        | `width: 100%`               | 百分比保持不变       |
| `height: 100vh`      | `height: 100vh`             | 视口单位保持不变     |
| `border: 1px`        | `border: 1px`               | 边框宽度通常保持 1px |

### 转换公式

```
rem = px / 16
```

### 常用转换参考

| px    | rem      |
| ----- | -------- |
| 4px   | 0.25rem  |
| 8px   | 0.5rem   |
| 10px  | 0.625rem |
| 12px  | 0.75rem  |
| 14px  | 0.875rem |
| 16px  | 1rem     |
| 18px  | 1.125rem |
| 20px  | 1.25rem  |
| 24px  | 1.5rem   |
| 26px  | 1.625rem |
| 32px  | 2rem     |
| 36px  | 2.25rem  |
| 40px  | 2.5rem   |
| 46px  | 2.875rem |
| 48px  | 3rem     |
| 400px | 25rem    |

## 使用样式常量文件

每个模块都有对应的 `styles.ts` 文件，包含预定义的样式常量：

- `src/renderer/src/pages/envs/styles.ts`
- `src/renderer/src/pages/proxy/styles.ts`
- `src/renderer/src/pages/settings/styles.ts`
- `src/renderer/src/components/styles.ts`

### 使用示例

```typescript
// 导入样式常量
import { FONT_STYLES, BUTTON_STYLES, INPUT_STYLES, SIZES } from '../styles'

// 使用页面标题样式
<h1 style={FONT_STYLES.pageTitle}>{title}</h1>

// 使用按钮样式
<Button style={BUTTON_STYLES.primary}>提交</Button>

// 使用输入框样式
<Input style={INPUT_STYLES.standard} />

// 使用尺寸常量
<div style={{ width: SIZES.inputWidth }}>...</div>
```

### 使用工具函数

```typescript
import { pxToRem, spacing } from '../styles'

// 单值转换
<div style={{ fontSize: pxToRem(26) }}>...</div>  // '1.625rem'

// 间距转换
<div style={{ padding: spacing(10, 20) }}>...</div>  // '0.625rem 1.25rem'
<div style={{ margin: spacing(16, 20, 16, 20) }}>...</div>  // '1rem 1.25rem 1rem 1.25rem'
```

## 使用 pxToRem 工具

对于动态计算的值，可以使用 `src/renderer/src/utils/scale/pxToRem.ts`：

```typescript
import { pxToRem, pxToRemStyle } from '@renderer/utils/scale'

// 单值转换
pxToRem(16) // '1rem'
pxToRem(400) // '25rem'

// 数组转换
pxToRem([10, 20]) // '0.625rem 1.25rem'

// 字符串转换
pxToRem('16px') // '1rem'

// 样式对象转换
pxToRemStyle({
  fontSize: '26px',
  lineHeight: '32px',
  width: '400px'
})
// 返回: { fontSize: '1.625rem', lineHeight: '2rem', width: '25rem' }
```

## 迁移步骤

### 1. CSS 模块文件 (.module.css)

直接将 px 值替换为 rem 值：

```css
/* 迁移前 */
.container {
  font-size: 16px;
  padding: 10px 20px;
  border-radius: 8px;
}

/* 迁移后 */
.container {
  font-size: 1rem;
  padding: 0.625rem 1.25rem;
  border-radius: 0.5rem;
}
```

### 2. TSX 内联样式

方式一：使用样式常量

```typescript
// 迁移前
<div style={{ fontSize: '26px', lineHeight: '32px' }}>

// 迁移后
import { FONT_STYLES } from '../styles'
<div style={FONT_STYLES.pageTitle}>
```

方式二：直接使用 rem 值

```typescript
// 迁移前
<div style={{ fontSize: '26px', lineHeight: '32px', width: '400px' }}>

// 迁移后
<div style={{ fontSize: '1.625rem', lineHeight: '2rem', width: '25rem' }}>
```

方式三：使用工具函数

```typescript
// 迁移前
<div style={{ fontSize: '26px', lineHeight: '32px', width: '400px' }}>

// 迁移后
import { pxToRem } from '../styles'
<div style={{ fontSize: pxToRem(26), lineHeight: pxToRem(32), width: pxToRem(400) }}>
```

## 例外情况

以下情况不需要转换：

1. **边框宽度**: `border: 1px solid ...` 保持不变
2. **百分比值**: `width: 100%` 保持不变
3. **视口单位**: `height: 100vh` 保持不变
4. **antd 组件的数字高度**: `height: 40` (antd 内部处理)
5. **很小的阴影偏移**: `box-shadow: 0 0 0 2px ...` 可以保持

## 验证清单

迁移完成后，请在以下缩放比例下测试：

- [ ] 100% 缩放 - UI 效果与迁移前完全一致
- [ ] 125% 缩放 - UI 按比例正确放大
- [ ] 150% 缩放 - UI 按比例正确放大
- [ ] 200% 缩放 - UI 按比例正确放大

## 扫描工具

使用扫描脚本检查剩余的 px 值：

```bash
node scripts/scan-px-values.js
```

该脚本会：

- 扫描 `src/renderer` 目录下的所有 .tsx/.ts/.css 文件
- 输出包含 px 值的文件列表和行号
- 自动排除已知例外（如 border: 1px）

## 迁移进度

### 已完成迁移的模块

| 模块          | CSS 模块 | TSX 内联样式 | 状态   |
| ------------- | -------- | ------------ | ------ |
| envs          | ✅       | 部分         | 进行中 |
| proxy         | ✅       | 部分         | 进行中 |
| settings      | ✅       | 部分         | 进行中 |
| upgrade-plan  | ✅       | -            | 完成   |
| extension     | ✅       | -            | 完成   |
| groups        | ✅       | -            | 完成   |
| user          | ✅       | -            | 完成   |
| promotion     | ✅       | -            | 完成   |
| recyclebin    | ✅       | -            | 完成   |
| team          | -        | ✅           | 完成   |
| sync          | -        | ✅           | 完成   |
| start-loading | -        | ✅           | 完成   |
| layouts       | -        | 部分         | 进行中 |
| components    | ✅       | 部分         | 进行中 |

### 样式常量文件

已创建的样式常量文件：

- `src/renderer/src/pages/envs/styles.ts` - TABLE_STYLES, LIST_STYLES, NOTIFICATION_STYLES 等
- `src/renderer/src/pages/proxy/styles.ts` - FLAG_ICON_STYLES, TABLE_STYLES 等
- `src/renderer/src/pages/settings/styles.ts` - SIDEBAR_STYLES, CONTAINER_STYLES 等
- `src/renderer/src/pages/team/styles.ts` - TABLE_STYLES 等
- `src/renderer/src/pages/bookmarks/styles.ts`
- `src/renderer/src/layouts/styles.ts`
- `src/renderer/src/components/styles.ts` - UPGRADE_PROMPT_STYLES 等

### 最近迁移的文件（2025-12-16）

- `src/renderer/src/pages/envs/list/index.tsx` - 表格单元格、操作按钮、菜单项等样式
- `src/renderer/src/pages/proxy/list/index.tsx` - FlagIcon 组件样式
- `src/renderer/src/pages/settings/components/GlobalSettings.tsx` - 侧边栏样式
- `src/renderer/src/pages/settings/components/LocalSettings.tsx` - 侧边栏样式
- `src/renderer/src/components/UpgradePrompt.tsx` - 模态框样式
