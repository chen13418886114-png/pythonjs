# 免费套餐功能限制方案 - 快速总结

## 一、核心思路

1. **扩展权限系统**：在现有 `AccessContext` 基础上，新增 `PlanAccessContext` 用于套餐权限管理
2. **统一权限检查**：创建 `usePlanAccess` Hook，统一管理所有套餐相关权限
3. **功能点改造**：在9个功能点添加权限检查，免费用户限制使用，付费用户正常使用

## 二、需要限制的功能

| #   | 功能                 | 实现位置                                                  | 限制方式                                                                    |
| --- | -------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1   | 导出窗口             | `pages/envs/list/index.tsx`                               | 禁用导出按钮，点击显示 Modal 提示升级                                       |
| 2   | 导出Cookie           | `pages/envs/list/components/modal/ExportEnvOpenModal.tsx` | 导出环境即包含Cookie，限制导出即可                                          |
| 3   | 备份Cookie           | 未找到独立功能                                            | 如后续添加，按相同方式限制（Modal 提示）                                    |
| 4   | 批量导出代理         | `pages/proxy/list/index.tsx`                              | 禁用导出按钮，点击显示 Modal 提示升级                                       |
| 5   | 分享窗口             | 未找到独立功能                                            | 如后续添加，按相同方式限制（Modal 提示）                                    |
| 6   | 转移窗口             | `pages/envs/list/index.tsx`                               | 禁用转移按钮，点击显示 Modal 提示升级                                       |
| 7   | 删除窗口至回收站     | `pages/envs/list/index.tsx`                               | 禁用删除按钮，点击显示 Modal 提示升级                                       |
| 8   | 接收分享/转移        | `components/RightContent/MessageList.tsx`                 | 禁用接收按钮，点击显示 Modal 提示升级                                       |
| 9   | 每天最大创建窗口数量 | `pages/envs/create/index.tsx`                             | 检查 `dailyCreate.used < dailyCreate.limit`，使用 Modal 提示                |
| 10  | 每天最大打开窗口数量 | `pages/envs/list/index.tsx`                               | 检查 `dailyOpens.used < dailyOpens.limit`（已实现 Modal，需统一到权限系统） |

## 三、实施步骤

### Step 1: 创建权限工具（1个文件）

- `src/renderer/src/utils/planAccess.ts` - 权限检查工具函数

### Step 2: 创建Context（1个文件）

- `src/renderer/src/components/Context/PlanAccessContext.tsx` - 套餐权限Context

### Step 3: 集成到App（1处修改）

- 在 `App.tsx` 或布局文件中添加 `PlanAccessProvider`

### Step 4: 功能点改造（10处修改）

1. 导出窗口功能
2. 转移窗口功能
3. 删除到回收站功能
4. 接收分享/转移功能
5. 创建窗口限制（dailyCreate）
6. 打开窗口限制（dailyOpens）- 已实现，需统一到权限系统
7. 导出Cookie（导出环境时提示）
8. 备份Cookie（如存在）
9. 批量导出代理
10. 分享窗口（如存在）

### Step 5: 创建升级提示组件（2个文件）

- `src/renderer/src/components/UpgradePrompt.tsx` - 统一的升级提示 Modal 组件
  - 提供 `useUpgradePrompt` Hook 方便使用
  - 所有套餐限制提示统一使用 Modal，不使用 message.warning
  - **样式与现有 Modal 保持一致**（使用相同的 CSS 变量、字体、颜色、间距等）
- `src/renderer/src/components/UpgradePrompt.module.css` - 升级提示 Modal 样式文件
  - 与现有 Modal 样式保持一致（border-radius: 16px, box-shadow, border 等）

## 四、关键代码结构

### 4.1 权限检查工具

```typescript
// utils/planAccess.ts
export function getPlanAccess(currentUser?: API.CurrentUser): PlanAccess {
  const plan = currentUser?.subscriptionInfo?.plan || 'free'
  const isFreePlan = plan === 'free'

  return {
    canExportEnv: !isFreePlan,
    canTransferEnv: !isFreePlan,
    canDeleteToRecycle: !isFreePlan,
    canReceiveShare: !isFreePlan,
    canCreateEnvToday: dailyCreate.used < dailyCreate.limit,
    canOpenEnvToday: dailyOpens.used < dailyOpens.limit,
    dailyOpensRemaining: Math.max(0, dailyOpens.limit - dailyOpens.used),
    dailyOpensLimit: dailyOpens.limit
    // ... 其他权限
  }
}
```

### 4.2 使用方式

```typescript
// 在组件中使用
import { usePlanAccess } from '@renderer/components/Context/PlanAccessContext'
import { useUpgradePrompt } from '@renderer/components/UpgradePrompt'

const planAccess = usePlanAccess()
const { showUpgradePrompt } = useUpgradePrompt()

// 检查权限 - 使用 Modal 提示
if (!planAccess.canExportEnv) {
  showUpgradePrompt('导出功能')
  return
}
```

### 4.3 扩展指南（特殊套餐权限配置）

#### 基础权限规则

**默认规则：**

- **免费套餐（`free`）**：限制使用功能（除了每日限制功能）
- **付费套餐（`pay` 或任何非 `free` 的套餐ID）**：默认允许使用所有功能

#### 方式一：为特殊套餐配置权限（直接在配置表中添加）

```typescript
// src/renderer/src/utils/planAccess.ts

const SPECIAL_PLAN_PERMISSIONS: Record<string, Partial<Record<Feature, boolean>>> = {
  // 套餐 'A' 的特殊配置：不允许导出和分享
  A: {
    [Feature.ExportEnv]: false, // 套餐 A 不允许导出
    [Feature.ShareEnv]: false // 套餐 A 不允许分享
  },

  // 套餐 'B' 的特殊配置：允许所有功能（显式配置）
  B: {
    [Feature.ExportEnv]: true, // 套餐 B 允许导出
    [Feature.ShareEnv]: true // 套餐 B 允许分享
  }
}
```

#### 方式二：使用函数动态添加特殊套餐权限

```typescript
import { addSpecialPlanPermission, Feature } from '@renderer/utils/planAccess'

// 套餐 'A' 不允许导出功能
addSpecialPlanPermission('A', Feature.ExportEnv, false)

// 套餐 'B' 允许分享功能
addSpecialPlanPermission('B', Feature.ShareEnv, true)
```

#### 方式三：批量配置特殊套餐权限

```typescript
import { addSpecialPlanPermissions, Feature } from '@renderer/utils/planAccess'

// 套餐 'A' 的特殊配置
addSpecialPlanPermissions('A', {
  [Feature.ExportEnv]: false, // 不允许导出
  [Feature.ShareEnv]: false, // 不允许分享
  [Feature.TransferEnv]: true // 允许转移
})
```

#### 方式四：添加新功能权限

```typescript
// 1) 在 Feature 枚举中添加新功能
export enum Feature {
  NewFeature = 'NewFeature'
}

// 2) 在 PlanAccess 接口中添加权限字段
export interface PlanAccess {
  canNewFeature: boolean
}

// 3) 在 getPlanAccess 中计算权限
export function getPlanAccess(currentUser?: API.CurrentUser): PlanAccess {
  const planId = currentUser?.subscriptionInfo?.plan
  return {
    canNewFeature: canAccessFeature(planId, Feature.NewFeature)
  }
}

// 4) 在组件中使用
const planAccess = usePlanAccess()
if (!planAccess.canNewFeature) {
  showUpgradePrompt('新功能')
  return
}
```

#### 方式五：移除特殊套餐配置

```typescript
import { removeSpecialPlanPermission } from '@renderer/utils/planAccess'

// 移除套餐 'A' 的导出功能特殊配置
removeSpecialPlanPermission('A', Feature.ExportEnv)

// 移除套餐 'A' 的所有特殊配置
removeSpecialPlanPermission('A')
```

**详细扩展指南请参考：** `plan-restriction-analysis.md` 中的 "十八、特殊套餐权限配置扩展指南"

## 五、数据来源

- **套餐信息**：`currentUser.subscriptionInfo.plan` ('free' | 'pay')
- **每日创建限制**：`currentUser.subscriptionInfo.dailyCreate` { used, limit }
- **每日打开限制**：`currentUser.subscriptionInfo.dailyOpens` { used, limit }
- **用户信息**：通过 `useInitialState()` 获取

## 六、注意事项

1. ✅ **向后兼容**：付费用户功能不受影响
2. ✅ **用户体验**：限制时使用 Modal 提供清晰的提示和升级引导（不使用 message.warning）
3. ✅ **统一提示**：所有套餐限制提示统一使用 `useUpgradePrompt` Hook 和 Modal
4. ✅ **UI 风格一致**：Modal 样式与现有 Modal 保持一致（使用相同的 CSS 变量、字体、颜色、间距、圆角等）
5. ✅ **精细权限划分**：支持多套餐等级的精细权限控制（FREE, STARTER, BASIC, PROFESSIONAL, ENTERPRISE, PREMIUM）
6. ✅ **可扩展性**：易于添加新套餐类型和新功能权限
7. ✅ **数据同步**：关键操作前刷新用户信息
8. ✅ **错误处理**：网络错误时的降级处理
9. ✅ **国际化**：所有提示支持多语言

## 六.1 UI 风格规范

### 样式变量

- 主文本颜色：`var(--Basic_light-10, #101426)`
- 辅助文本颜色：`var(--Basic_light-5, #8F9BB3)`
- 主色：`var(--Global-Colors-Navy-400, #5050FA)`
- 白色：`var(--Fixed-F, #FFF)`

### Modal 样式

- border-radius: 16px
- box-shadow: `0px 4px 12px 0px rgba(0, 0, 0, 0.06), 0px 0px 1px 0px rgba(0, 0, 0, 0.25)`
- border: `1px solid rgba(228, 233, 242, 0.5)`
- header padding: `16px 20px`
- body padding: `20px 24px`
- footer padding: `16px 20px`

### 按钮样式

- 高度：38px
- 圆角：6px
- 字体：'PingFang SC'
- 字号：16px
- 行高：24px
- 主按钮：`var(--Global-Colors-Navy-400, #5050FA)` 背景，白色文字
- 取消按钮：透明背景，`var(--Basic_light-10, #101426)` 文字

### 文本样式

- 主文本：16px, lineHeight: 24px, color: `var(--Basic_light-10, #101426)`
- 辅助文本：14px, lineHeight: 22px, color: `var(--Basic_light-5, #8F9BB3)`
- 字体：'PingFang SC'

## 六.2 特殊套餐权限配置

### 基础权限规则

- **免费套餐（`free`）**：限制使用功能（除了每日限制功能）
- **付费套餐（`pay` 或任何非 `free` 的套餐ID）**：默认允许使用所有功能

### 特殊套餐配置

- 通过 `SPECIAL_PLAN_PERMISSIONS` 配置表为特定套餐ID配置特殊权限
- 优先级：特殊套餐配置 > 基础权限规则
- 支持单个功能配置或批量配置

### 扩展指南

#### 添加特殊套餐配置

```typescript
// 方式1：直接在配置表中添加
const SPECIAL_PLAN_PERMISSIONS = {
  A: {
    [Feature.ExportEnv]: false, // 套餐 A 不允许导出
    [Feature.ShareEnv]: false // 套餐 A 不允许分享
  }
}

// 方式2：使用函数动态添加
addSpecialPlanPermission('A', Feature.ExportEnv, false)

// 方式3：批量配置
addSpecialPlanPermissions('A', {
  [Feature.ExportEnv]: false,
  [Feature.ShareEnv]: false
})
```

#### 添加新功能

1. 在 `Feature` 枚举中添加新功能
2. 在 `PlanAccess` 接口中添加权限字段
3. 在 `getPlanAccess` 函数中计算权限
4. 在组件中使用新权限
5. 如需为特殊套餐配置，使用 `addSpecialPlanPermission`

#### 移除特殊套餐配置

```typescript
// 移除特定功能的配置
removeSpecialPlanPermission('A', Feature.ExportEnv)

// 移除整个套餐的特殊配置
removeSpecialPlanPermission('A')
```

**详细说明和示例请参考：** `plan-restriction-analysis.md` 中的 "十八、特殊套餐权限配置扩展指南"

## 七、测试要点

- [ ] 免费套餐用户：所有限制功能无法使用
- [ ] 付费套餐用户：所有功能正常使用
- [ ] **特殊套餐权限配置**：特殊套餐的权限配置正确
  - [ ] 免费套餐（free）：只能创建和打开窗口（有每日限制），无法导出和分享
  - [ ] 付费套餐（pay 或 A, B, C 等）：默认允许所有功能
  - [ ] 特殊套餐（如配置了特殊权限的套餐）：按照特殊配置生效
- [ ] 每日创建限制：达到限制后无法继续创建
- [ ] 每日打开限制：达到限制后无法继续打开窗口
- [ ] 升级提示：限制功能点击后正确跳转到升级页面
- [ ] 权限扩展：新功能可以正确添加和配置
- [ ] 特殊套餐配置：特殊套餐的权限配置可以正确添加和移除

## 八、实施时间估算

- **基础架构**：2-3小时（权限工具 + Context）
- **功能改造**：5-7小时（10个功能点，包括打开窗口限制重构）
- **数据同步**：2-3小时（订阅信息更新事件、使用量更新）
- **错误处理**：1-2小时（网络错误、降级策略）
- **国际化**：1-2小时（文案翻译、功能名称映射）
- **测试调试**：3-4小时（功能测试、边界情况测试）
- **总计**：14-21小时

## 九、实施优先级

### 9.1 高优先级（必须完成）

1. **基础架构** - 权限工具、Context、升级提示组件
2. **核心功能限制** - 导出、转移、删除、接收分享
3. **后端验证** - 确保后端有权限验证（安全性）
4. **错误处理** - 网络错误、用户信息加载失败

### 9.2 中优先级（重要但可延后）

1. **数据同步** - 订阅信息更新事件、使用量实时更新
2. **国际化** - 多语言支持
3. **性能优化** - 权限计算缓存
4. **测试** - 完整测试用例

### 9.3 低优先级（优化项）

1. **日志记录** - 权限检查日志
2. **监控指标** - 权限使用统计
3. **个性化提示** - 智能推荐
4. **使用量预警** - 接近限制提醒

## 十、风险点分析

### 10.1 高风险

- **后端验证缺失** - 如果后端没有验证，用户可以绕过前端限制
- **数据不一致** - 前端和后端数据不一致导致用户体验问题
- **性能问题** - 权限检查过于频繁导致性能下降

### 10.2 中风险

- **用户体验** - 限制过于严格导致用户流失
- **错误处理** - 网络错误时处理不当导致功能不可用
- **国际化** - 文案翻译不准确导致用户误解

### 10.3 低风险

- **日志过多** - 权限检查日志过多导致日志系统压力
- **缓存失效** - 缓存策略不当导致数据不及时

## 十一、完善 checklist

### 11.1 代码实现

- [ ] 创建权限工具函数 (`utils/planAccess.ts`)
- [ ] 创建 Context (`components/Context/PlanAccessContext.tsx`)
- [ ] 创建升级提示组件 (`components/UpgradePrompt.tsx`)
- [ ] 集成到 App (`App.tsx` 或布局文件)
- [ ] 实现订阅信息更新事件监听
- [ ] 实现使用量实时更新机制
- [ ] 添加错误处理和降级策略
- [ ] 添加权限计算缓存

### 11.2 功能改造

- [ ] 导出窗口功能
- [ ] 转移窗口功能
- [ ] 删除到回收站功能
- [ ] 接收分享/转移功能
- [ ] 创建窗口限制
- [ ] 打开窗口限制
- [ ] 导出Cookie功能
- [ ] 备份Cookie功能（如存在）
- [ ] 批量导出代理功能
- [ ] 分享窗口功能（如存在）

### 11.3 国际化

- [ ] 添加中文文案
- [ ] 添加英文文案
- [ ] 添加俄语文案（如需要）
- [ ] 功能名称映射
- [ ] 测试多语言切换

### 11.4 测试

- [ ] 免费用户功能限制测试
- [ ] 付费用户功能正常测试
- [ ] 网络错误处理测试
- [ ] 用户信息加载失败测试
- [ ] 订阅信息更新事件测试
- [ ] 使用量实时更新测试
- [ ] 边界情况测试（达到限制、过期等）

### 11.5 安全性

- [ ] 后端验证完善（重要！）
- [ ] 数据校验正确
- [ ] 错误处理完善
- [ ] 防止客户端绕过限制

### 11.6 部署

- [ ] 代码审查
- [ ] 性能测试
- [ ] 内存泄漏检查
- [ ] 日志检查
- [ ] 监控配置
- [ ] 文档更新
- [ ] 回滚方案准备
- [ ] 功能开关配置

---

详细实施方案请参考：`plan-restriction-analysis.md`
