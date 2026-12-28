# 设计文档

## 概述

本设计文档描述了 TgeBrowser 客户端渲染层的响应式缩放适配方案。核心思路是：

1. 创建一个集中式的缩放管理模块，检测系统缩放比例并动态调整根元素字体大小
2. 提供 px 转 rem 的工具函数，方便在 TypeScript 代码中使用
3. 扩展 Tailwind CSS 配置，支持 rem 单位的工具类
4. 制定组件迁移策略，逐步将现有 px 单位转换为相对单位

### ⚠️ 核心约束

**在 1920x1080 分辨率、100% 系统缩放比例下，UI 效果必须与现有效果完全一致。**

实现原理：

- 基准字体大小设为 16px（浏览器默认值）
- 在 100% 缩放下：`html { font-size: 16px }`，因此 `1rem = 16px`
- 转换公式：`rem值 = px值 / 16`
- 例如：`400px → 25rem`，在 100% 缩放下 `25rem × 16px = 400px`，与原值完全相等
- 只有当系统缩放不是 100% 时，才会调整根字体大小，从而实现 UI 缩放

## 架构

```mermaid
graph TB
    subgraph "缩放管理层"
        A[ScaleManager] --> B[检测系统缩放]
        A --> C[计算基准字体大小]
        A --> D[更新 CSS 变量]
    end

    subgraph "工具层"
        E[pxToRem 函数]
        F[useScale Hook]
    end

    subgraph "样式层"
        G[CSS 变量]
        H[Tailwind 配置]
        I[全局样式]
    end

    subgraph "组件层"
        J[页面组件]
        K[通用组件]
    end

    A --> G
    E --> G
    F --> A
    G --> H
    G --> I
    H --> J
    H --> K
    I --> J
    I --> K
```

## 组件和接口

### 1. ScaleManager（缩放管理器）

**位置**: `src/renderer/src/utils/scale/ScaleManager.ts`

```typescript
interface ScaleConfig {
  baseSize: number // 基准字体大小，默认 16
  minScale: number // 最小缩放比例，默认 0.8
  maxScale: number // 最大缩放比例，默认 2.0
  designWidth: number // 设计稿宽度，默认 1920
}

interface ScaleManager {
  // 初始化缩放管理器
  init(config?: Partial<ScaleConfig>): void

  // 获取当前缩放比例
  getScale(): number

  // 获取当前基准字体大小
  getBaseSize(): number

  // 手动触发缩放更新
  update(): void

  // 销毁监听器
  destroy(): void

  // 订阅缩放变化
  subscribe(callback: (scale: number) => void): () => void
}
```

### 2. pxToRem 工具函数

**位置**: `src/renderer/src/utils/scale/pxToRem.ts`

```typescript
// 单值转换
function pxToRem(px: number): string

// 多值转换（如 padding: 10px 20px）
function pxToRem(px: number[]): string

// 带单位的字符串转换
function pxToRem(pxStr: string): string

// 样式对象批量转换
function pxToRemStyle(style: React.CSSProperties): React.CSSProperties
```

### 3. useScale Hook

**位置**: `src/renderer/src/hooks/useScale.ts`

```typescript
interface UseScaleReturn {
  scale: number // 当前缩放比例
  baseSize: number // 当前基准字体大小
  pxToRem: (px: number) => string // 转换函数
}

function useScale(): UseScaleReturn
```

### 4. CSS 变量定义

**位置**: `src/renderer/src/assets/base.css`

```css
:root {
  --scale-ratio: 1;
  --base-font-size: 16px;
  --scale-base: 16;

  /* 常用尺寸变量 */
  --spacing-xs: calc(4 / var(--scale-base) * 1rem);
  --spacing-sm: calc(8 / var(--scale-base) * 1rem);
  --spacing-md: calc(16 / var(--scale-base) * 1rem);
  --spacing-lg: calc(24 / var(--scale-base) * 1rem);
  --spacing-xl: calc(32 / var(--scale-base) * 1rem);
}
```

## 数据模型

### 缩放状态

```typescript
interface ScaleState {
  // 系统缩放比例（devicePixelRatio 或通过其他方式检测）
  systemScale: number

  // 计算后的有效缩放比例（经过 min/max 限制）
  effectiveScale: number

  // 当前基准字体大小（px）
  baseFontSize: number

  // 视口尺寸
  viewport: {
    width: number
    height: number
  }
}
```

## 正确性属性

_属性是指在系统所有有效执行中都应该保持为真的特征或行为——本质上是关于系统应该做什么的形式化陈述。属性作为人类可读规范和机器可验证正确性保证之间的桥梁。_

### 属性 1: 缩放比例边界限制

_对于任意_ 输入的系统缩放比例，计算后的有效缩放比例应该始终在 [minScale, maxScale] 范围内
**验证: 需求 7.3**

### 属性 2: px 转 rem 转换正确性

_对于任意_ px 值和基准字体大小，pxToRem 函数返回的 rem 值应满足：parseFloat(result) \* baseFontSize === px
**验证: 需求 3.1**

### 属性 3: 工具函数输出格式

_对于任意_ 有效的 px 数值输入，pxToRem 函数应返回以 "rem" 结尾的字符串
**验证: 需求 4.1**

### 属性 4: 数组转换格式

_对于任意_ px 值数组，pxToRem 函数应返回空格分隔的 rem 值字符串，且值的数量与输入数组长度相等
**验证: 需求 4.2**

### 属性 5: CSS 变量同步更新

_对于任意_ 缩放比例更新操作，所有相关的 CSS 变量应在同一事件循环内完成更新
**验证: 需求 2.4**

### 属性 6: 基准字体大小与缩放比例关系

_对于任意_ 检测到的系统缩放比例，基准字体大小应等于 defaultBaseSize \* effectiveScale
**验证: 需求 1.2**

### 属性 7: 设备像素比影响

_对于任意_ 设备像素比大于 1 的情况，缩放计算应正确考虑该因素，避免重复缩放
**验证: 需求 7.1**

### 属性 8: 100% 缩放下的像素精确性

_对于任意_ px 值，当系统缩放比例为 100% 时，转换后的 rem 值在渲染时应产生与原 px 值完全相等的像素尺寸
**验证: 需求 9.2**

## 错误处理

### 1. 缩放检测失败

- 当无法检测系统缩放比例时，使用默认值 1.0
- 记录警告日志，不影响应用正常运行

### 2. 无效输入处理

- pxToRem 函数接收非数字输入时，返回 '0rem'
- 负数输入时，返回对应的负 rem 值（某些场景如 margin 需要负值）

### 3. 极端缩放值

- 缩放比例超出 [minScale, maxScale] 范围时，自动限制到边界值
- 记录警告日志提示用户

## 测试策略

### 单元测试

使用 Vitest 进行单元测试：

1. **pxToRem 函数测试**
   - 测试单值转换
   - 测试数组转换
   - 测试边界值（0、负数、极大值）
   - 测试无效输入处理

2. **ScaleManager 测试**
   - 测试初始化配置
   - 测试缩放比例计算
   - 测试边界限制
   - 测试事件订阅/取消订阅

### 属性测试

使用 fast-check 进行属性测试：

1. **转换正确性属性测试**
   - 生成随机 px 值，验证转换后的 rem 值可以反向计算回原值
   - 生成随机数组，验证输出格式正确

2. **缩放边界属性测试**
   - 生成随机缩放比例，验证输出始终在边界范围内

3. **CSS 变量一致性测试**
   - 生成随机缩放更新序列，验证 CSS 变量状态一致

### 集成测试

1. **组件渲染测试**
   - 在不同缩放比例下渲染组件，验证尺寸正确
   - 测试窗口 resize 事件响应

2. **视觉回归测试**
   - 在 100%、125%、150%、200% 缩放下截图对比
