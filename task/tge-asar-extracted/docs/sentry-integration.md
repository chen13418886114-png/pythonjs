# Sentry 错误监控集成指南

## 概述

本项目已集成 Sentry 错误监控，用于收集和分析前端应用的错误信息，帮助快速定位和修复问题。

## 配置

### 环境变量

在 `.env` 文件中配置以下变量：

```bash
# Sentry DSN
VITE_SENTRY_DSN=https://2bb882c0cc40d73b4d3394e81186f340@o4510705037213696.ingest.de.sentry.io/4510709461483600

# 环境标识
VITE_SENTRY_ENVIRONMENT=development

# 应用版本
VITE_APP_VERSION=1.1.5
```

### 功能特性

1. **自动错误捕获**: 自动捕获未处理的 JavaScript 错误和 Promise 拒绝
2. **性能监控**: 监控页面加载性能和用户交互
3. **会话重放**: 记录用户操作序列，帮助重现错误场景
4. **用户上下文**: 自动关联用户信息和团队信息
5. **面包屑**: 记录用户操作路径，便于错误定位
6. **API 错误监控**: 自动监控 API 请求错误

## 使用方法

### 基本使用

```typescript
import { captureError, captureMessage, addBreadcrumb } from '@renderer/utils/sentry'

// 手动捕获错误
try {
  // 可能出错的代码
} catch (error) {
  captureError(error, {
    action: 'user_action',
    context: 'additional_info'
  })
}

// 发送信息
captureMessage('用户完成了重要操作', 'info')

// 添加面包屑
addBreadcrumb('用户点击了创建按钮', 'user-action', {
  buttonId: 'create-env',
  page: 'environment-create'
})
```

### 在组件中使用

```typescript
import React from 'react'
import * as Sentry from '@sentry/react'
import { captureError } from '@renderer/utils/sentry'

// 使用 Sentry 的 withProfiler HOC 进行性能监控
const MyComponent = Sentry.withProfiler(function MyComponent() {
  const handleAction = async () => {
    try {
      await someAsyncOperation()
    } catch (error) {
      captureError(error, {
        component: 'MyComponent',
        action: 'handleAction'
      })
    }
  }

  return <div>...</div>
})
```

### 错误边界

项目已配置 Sentry 错误边界，会自动捕获 React 组件错误：

```typescript
// 在 main.tsx 中已配置
<Sentry.ErrorBoundary fallback={SentryErrorBoundary} showDialog>
  <AppWrapper />
</Sentry.ErrorBoundary>
```

## 监控范围

### 自动监控

- ✅ JavaScript 运行时错误
- ✅ 未处理的 Promise 拒绝
- ✅ React 组件错误
- ✅ API 请求错误
- ✅ 网络错误
- ✅ 性能指标

### 手动监控

- ✅ 业务逻辑错误
- ✅ 用户操作错误
- ✅ 关键业务流程
- ✅ 自定义事件

## 错误过滤

为了避免噪音，已配置以下错误过滤规则：

- 代码分割加载错误 (ChunkLoadError)
- 网络连接错误 (Network Error)
- ResizeObserver 循环限制错误
- CSS 资源加载错误

## 隐私保护

- 敏感信息自动脱敏
- 用户 PII 数据可选发送
- 会话重放可配置遮罩规则

## 环境配置

### 开发环境

- 完整错误信息
- 高采样率
- 控制台同步输出

### 生产环境

- 降低采样率以节省配额
- 过滤非关键错误
- 优化性能影响

## 最佳实践

1. **及时处理错误**: 在关键业务流程中添加错误捕获
2. **添加上下文**: 为错误提供足够的上下文信息
3. **使用面包屑**: 记录用户操作路径
4. **定期检查**: 定期查看 Sentry 控制台，及时修复问题
5. **性能监控**: 关注性能指标，优化用户体验

## 故障排除

### 常见问题

1. **Sentry 未初始化**
   - 检查 DSN 配置是否正确
   - 确认网络连接正常

2. **错误未上报**
   - 检查错误过滤规则
   - 确认错误级别设置

3. **性能影响**
   - 调整采样率
   - 优化集成配置

### 调试模式

开发环境下，Sentry 会在控制台输出详细信息：

```typescript
// 开发环境下会看到
console.log('Sentry initialized for development environment')
console.error('Sentry Error:', event)
```

## 相关文件

- `src/renderer/src/utils/sentry.ts` - Sentry 配置和工具函数
- `src/renderer/src/utils/errorHandler.ts` - 全局错误处理器
- `src/renderer/src/components/SentryErrorBoundary.tsx` - 错误边界组件
- `src/renderer/src/main.tsx` - Sentry 初始化
- `src/renderer/src/service/requset.ts` - API 错误监控
