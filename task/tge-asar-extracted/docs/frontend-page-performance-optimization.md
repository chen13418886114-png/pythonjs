# 前端页面性能优化分析 (Frontend Page Performance Optimization)

> 分析日期: 2026-04-17
> 分析范围: `src/renderer/src/pages` 下 14 个页面目录、190 个文件
> 分析工具: 静态代码分析 + React 渲染模式审查 + 当前分支落地复核
> 状态口径: 以 2026-04-17 当前工作区代码为准；下文同时保留历史问题背景和当前状态，方便跟踪闭环

---

## 目录

- [问题总览](#问题总览)
- [当前进展](#当前进展)
- [P0 — 严重问题](#p0--严重问题)
- [P1 — 高危问题](#p1--高危问题)
- [P2 — 中等问题](#p2--中等问题)
- [分阶段实施计划](#分阶段实施计划)
- [指标与验收](#指标与验收)
- [剩余优化优先级](#剩余优化优先级)
- [附录: 页面复杂度排名](#附录-页面复杂度排名)
- [相关文档](#相关文档)

---

## 问题总览

| 状态   | 数量 | 说明                                             |
| ------ | ---- | ------------------------------------------------ |
| 已完成 | 7    | 当前分支已落地，文档保留问题背景用于回溯收益来源 |
| 进行中 | 5    | 已做了第一轮治理，但仍有结构性后续工作           |
| 待开始 | 8    | 仍未进入实施阶段                                 |

补充说明:

- “已完成”表示代码层面已落地，不等于已经做完性能基线对比和完整回归。
- P0/P1/P2 仍按严重度组织；优先级章节只关注剩余工作，不再把已完成项重复排在前面。

---

## 当前进展

| 编号 | 当前状态 | 当前代码情况                                                                                                      | 下一步                                                          |
| ---- | -------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| P0-1 | 已完成   | `src/renderer/src/routes/index.tsx` 已切换为 `lazy() + Suspense`，覆盖 layout、业务页、登录页和 sync 相关路由     | 补 chunk 体积和首次进入耗时基线                                 |
| P0-2 | 进行中   | 当前工作区未发现仍在直接解构 `useInitialState()` 的业务代码，调用侧已基本改为 selector 订阅                       | 将 `currentUser`、`loading`、`settings` 从单体 store 中继续拆分 |
| P0-3 | 进行中   | `envs/list` 已完成 row model 提取、`toggleableColumns` memo、多个热点 callback 稳定化，以及预热状态 `Set` 化      | 继续拆分表格、工具栏、批量操作和 modal 管理                     |
| P0-4 | 进行中   | 重数据已从 `constants.ts` 抽出到 `constants-heavy.ts`                                                             | 将 create/edit 场景改为按需动态导入，而不是顶层同步引用         |
| P0-5 | 已完成   | Settings 页四个 Tab 子模块已 lazy；`items` memo 不再依赖 `activeKey`                                              | 验证首次进入和 Tab 切换的 commit 时长                           |
| P0-6 | 已完成   | `src/renderer/src/service/requset.ts` 已加入 30 秒 TTL 缓存和 in-flight 合并，并用 `Promise.all` 并行读取部署配置 | 继续抽成共享 helper，替换其他文件里的重复读取                   |
| P1-1 | 已完成   | `PaginationContext` 已使用 `useCallback` / `useMemo` 稳定 Provider value                                          | 观察各列表页分页切换时的 commit 时长                            |
| P1-3 | 已完成   | proxy 页国旗图标已改为懒加载 `import.meta.glob`，并带本地缓存                                                     | 可复用到 envs/list / proxy/add 等同类场景                       |
| P1-4 | 进行中   | Extension 页已将 `JSZip` 改为按需 `import()`，但 RSA/SHA-256 工具仍留在页面模块顶层                               | 抽出 `extensionCrypto` 工具模块，并推进列表虚拟化               |
| P1-6 | 已完成   | `envs/list` 预热判断已改用 `Set` 查找，不再对每行做 4 次线性扫描                                                  | 用 React Profiler 复核表格行渲染热点                            |
| P2-4 | 已完成   | sync 页已改为 `3000ms` 调度，并在隐藏时暂停、恢复可见时补拉                                                       | 如后续仍有高频刷新诉求，再评估 WebSocket                        |
| P2-6 | 进行中   | `App.tsx` 已将部分初始化任务并行化，但 `syncGlobalSettings()` 仍在后置串行阶段                                    | 根据依赖关系继续压缩启动链路，并补打点                          |

---

## P0 — 严重问题

### P0-1: 路由无代码分割

**文件**: `src/renderer/src/routes/index.tsx`

**当前状态（2026-04-17）**: 已完成。当前分支已经统一改为 `lazy() + Suspense`。以下内容保留为原始问题背景，便于回溯收益来源。

**原始问题**: 所有页面组件使用静态 `import` 导入，无 `React.lazy()`。用户打开应用时，所有页面都会被解析和执行，即使实际只访问 `envs/list`。

```tsx
// 原始问题模式
import Envs from '../pages/envs/list'
import Proxy from '../pages/proxy/list'
import Settings from '../pages/settings'

// 当前修复模式
const Envs = lazy(() => import('../pages/envs/list'))
const Proxy = lazy(() => import('../pages/proxy/list'))
const Settings = lazy(() => import('../pages/settings'))

<Suspense fallback={<Loading />}>{element}</Suspense>
```

**收益方向**:

- 减少首屏 bundle 同步解析压力
- 延后 Settings、Extension、UpgradePlan 等重页面的代码执行
- 为按路由做 chunk 基线分析创造前提

---

### P0-2: `useInitialState` 单体 Store 导致交叉重渲染

**文件**: `src/renderer/src/stores/initialState.ts`

**当前状态（2026-04-17）**: 进行中。调用侧 selector 化已基本完成，当前工作区未发现仍在直接解构 `useInitialState()` 的业务代码；但 store 仍然是单体结构，`currentUser`、`loading`、`settings` 仍共享一个状态容器。

**问题**: `fetchInitialState()` 会同时推动 `loading` 和 `currentUser` 更新。在单体 store 下，字段虽然被 selector 隔离了消费侧渲染，但状态耦合仍然存在，后续继续扩展 store 时容易回退成“一个字段变更，多个页面受影响”。

```tsx
// 已落地的第一阶段优化
const currentUser = useInitialState((state) => state.currentUser)
const fetchInitialState = useInitialState((state) => state.fetchInitialState)

// 下一阶段建议
useUserStore()
useAppLoadingStore()
useAppSettingsStore()
```

**下一步**:

- 将 `currentUser` / `loading` / `settings` 拆为独立 store
- 将 `fetchInitialState` 变成跨 store 的编排逻辑，而不是单个大 store 的内部方法
- 为 `window.useInitialState?.getState()` 的直接读取提供替代方案，避免请求层与单体 store 强绑定

---

### P0-3: `envs/list/index.tsx` 仍是核心性能热点

**文件**: `src/renderer/src/pages/envs/list/index.tsx`

**当前状态（2026-04-17）**: 进行中。已完成一轮热点治理，但页面主体依旧巨大，局部状态和 modal 数量仍然偏多。

**已落地内容**:

- `getCoreRowModel()` / `getFilteredRowModel()` / `getPaginationRowModel()` 已提取到模块级常量
- `toggleableColumns` 已改为 `useMemo`
- `getMenu`、`fetchTableData`、`openEnvs`、`closeEnvs`、`batchOpen`、`batchClose` 已改为 `useCallback`
- 预热状态检查已改为 `Set` 查找
- 统一清选逻辑 `clearSelection` 已不再依赖 `table` 实例

**剩余问题**:

- 组件函数体仍然过长，任何局部交互都容易触发表格层面的逻辑重跑
- modal 状态、工具栏状态、批量操作状态都还集中在同一组件
- 表格配置、列定义、批量操作、副作用链路仍有进一步拆分空间

**建议拆分方式**:

- `EnvListTable`
- `EnvListToolbar`
- `EnvListBulkActions`
- `EnvListModalController`
- `useEnvListDataSource`

**预期收益**: `envs/list` 是最值得继续深挖的单页性能项，后续所有高收益优化都应该优先围绕它展开。

---

### P0-4: 大常量数据已拆文件，但仍未做到按需加载

**文件**: `src/renderer/src/pages/envs/constants.ts`, `src/renderer/src/pages/envs/constants-heavy.ts`

**当前状态（2026-04-17）**: 进行中。当前工作区已把重数据抽到 `constants-heavy.ts`，create/edit/utils 等模块显式依赖该重模块；这一步解决了职责混杂问题，但未完全兑现运行时收益。

**问题**:

- `deviceAndroid_iOS_v2`
- `cipherTls`
- `gpuDatas` / `glDeviceCandidates`

这些数据虽然已经物理拆分，但只要 create/edit 页面仍在模块顶层同步 `import`，首次进入对应路由时依旧要承担完整的解析成本。

```ts
// 当前仍存在的模式
import { cipherTls, deviceAndroid_iOS_v2 } from '../constants-heavy'

// 下一步目标
const { cipherTls, deviceAndroid_iOS_v2 } = await import('../constants-heavy')
```

**下一步**:

- create/edit 页面改为按需动态导入设备数据
- 对依赖这些大数据的表单组件增加 loading 或 skeleton
- 评估是否继续将 GPU/TLS/移动设备拆成更细粒度模块

---

### P0-5: Settings 页面 Tab 切换重渲染问题

**文件**: `src/renderer/src/pages/settings/index.tsx`

**当前状态（2026-04-17）**: 已完成。四个 Tab 子模块已经 lazy，`items` 的 `useMemo` 不再依赖 `activeKey`。

**原始问题**:

- `activeKey` 在 `items` 依赖中，导致切换任一 Tab 时整组 `items` 重建
- `AccountSettings`、`GlobalSettings`、`LocalSettings`、`NotifySettings` 原本同步导入

**当前实现方向**:

```tsx
const AccountSettings = lazy(() => import('./components/AccountSettings'))
const items = useMemo(() => [...], [t, windowHeight, access.canAdmin, access.canSuperAdmin])
```

**剩余动作**:

- 用 React Profiler 验证切换 Tab 时是否只提交当前内容树
- 核对 GlobalSettings 中是否还有不必要的首屏副作用

---

### P0-6: 请求层重复 IPC 读取部署配置

**文件**: `src/renderer/src/service/requset.ts`

**当前状态（2026-04-17）**: 已完成。当前分支已引入 `deployConfigCache`、30 秒 TTL、in-flight promise 合并，并将 `deploy_local` 与 `currentTeamId` 改为并行读取。

**原始问题**: 每个 HTTP 请求都串行读取 `deploy_local`、`currentTeamId`、`globalSettings_xxx`，高频列表页会放大 IPC 往返成本。

**当前实现关键点**:

```ts
const deployConfigCache = {
  data: null,
  expireAt: 0,
  inFlight: null
}

const [deployLocalRes, currentTeamIdRes] = await Promise.all([
  window.api?.get('deploy_local'),
  window.api?.get('currentTeamId')
])
```

**后续建议**:

- 将这一逻辑继续抽成共享 helper
- 替换 `PaginationContext`、`team/index.tsx`、`proxy-store/api.ts` 等位置的重复读取
- 补缓存命中率与团队切换失效打点

---

## P1 — 高危问题

### P1-1: `PaginationContext` value 不稳定

**文件**: `src/renderer/src/components/Context/PaginationContext.tsx`

**当前状态（2026-04-17）**: 已完成。Provider value 已经使用 `useMemo`，多个 setter 也已经使用 `useCallback`。

**原始问题**: Provider 每次渲染都创建新对象，导致所有消费 `usePagination()` 的页面在分页参数变化时被放大重渲染。

**当前收益点**:

- envs/list
- proxy/list
- team
- groups
- recyclebin
- bookmarks
- extension

这些列表页在分页切换时的额外 context 抖动已经显著减少。

---

### P1-2: 请求去重覆盖面仍然不足

**文件**: `src/renderer/src/utils/requestDeduplicator.ts`, `src/renderer/src/service/*`

**当前状态（2026-04-17）**: 待开始。

**问题**: `requestDeduplicator` 已经存在，但目前仅覆盖极少数 API。多数列表型和配置型接口仍会在短时间内重复发请求。

**优先补齐的 API**:

| API                               | 建议优先级 |
| --------------------------------- | ---------- |
| `getGlobalSettings()`             | 高         |
| `getEnvs()` / `getEnvsV2()`       | 高         |
| `getGroups()` / `getGroupsData()` | 高         |
| `getProxyList()`                  | 高         |
| `getTeams()`                      | 中         |
| `getExtensions()`                 | 高         |
| `getBookmarks()`                  | 中         |

**建议**:

- 对“正在进行中的相同请求”统一做 dedupe
- 对“短时间内相同入参的已完成请求”增加 TTL 响应缓存
- 为列表接口设计统一 cache key 规范

---

### P1-3: Proxy 页面国旗 SVG 同步加载

**文件**: `src/renderer/src/pages/proxy/list/index.tsx`

**当前状态（2026-04-17）**: 已完成。当前分支已改为懒加载 `import.meta.glob`，并对已加载过的图标做缓存。

**原始问题**: eager glob 会把 200+ SVG 一次性带入页面初始化过程，即使列表为空也需要同步解析。

**当前模式**:

```ts
const flagModules = import.meta.glob('@renderer/assets/icon/flags/*.svg', {
  import: 'default'
})
```

**可复用建议**:

- envs/list 中的旗帜图标可沿用同一模式
- proxy/add 与 proxy/list 可继续收敛到同一套加载器

---

### P1-4: Extension 页面仍有大段工具代码留在模块顶层

**文件**: `src/renderer/src/pages/extension/index.tsx`

**当前状态（2026-04-17）**: 进行中。

**已落地内容**:

- `JSZip` 已改为 `loadJSZip()` 按需导入

**仍然存在的问题**:

- `generateRSAKeyPair`
- `computeFallbackHash`
- `calculateExtensionId`

这些工具函数仍在页面模块顶层定义，用户即使只是打开扩展列表，不上传 zip，也要先解析这部分代码。

**建议**:

```ts
// utils/extensionCrypto.ts
export const generateRSAKeyPair = () => { ... }
export const calculateExtensionId = async () => { ... }

// index.tsx
const { generateRSAKeyPair, calculateExtensionId } = await import('./utils/extensionCrypto')
```

**收益方向**:

- 缩小扩展页入口 chunk
- 将上传链路和列表展示链路解耦
- 便于未来把上传/解包逻辑迁移到 worker

---

### P1-5: Extension 列表无虚拟化

**文件**: `src/renderer/src/pages/extension/index.tsx`

**当前状态（2026-04-17）**: 待开始。

**问题**: `EXTENSION_FETCH_LIMIT = 1000`，扩展卡片使用 `flex-wrap` 直接渲染。列表量一旦上来，页面首次进入、筛选切换、启停切换都会变慢。

**建议**:

- 优先评估 `react-virtuoso`
- 如果继续保留卡片流式布局，需要额外处理容器宽度变化和分组高度
- 若实现成本过高，可先退一步做分页缩容，再上虚拟化

---

### P1-6: 预热状态判断线性扫描

**文件**: `src/renderer/src/pages/envs/list/index.tsx`

**当前状态（2026-04-17）**: 已完成。当前分支已使用 `addPreheatedCandidate()` + `preheatedEnvSet` 完成 O(1) 查找。

**原始问题**: 每行渲染都对 `preheatedEnvs` 做多次 `includes()` / `some()` 线性扫描，表格行越多，热点越明显。

**当前模式**:

```ts
const preheatedEnvSet = useMemo(() => {
  const result = new Set<string>()
  preheatingStatus.preheatedEnvs.forEach((item) => addPreheatedCandidate(result, item))
  return result
}, [preheatingStatus.preheatedEnvs])
```

---

## P2 — 中等问题

### P2-1: 默认关闭的弹窗仍常驻 DOM

**文件**:

- `src/renderer/src/pages/extension/index.tsx`
- `src/renderer/src/pages/proxy/list/index.tsx`
- `src/renderer/src/pages/settings/index.tsx`
- `src/renderer/src/pages/envs/list/components/modal/*`

**当前状态（2026-04-17）**: 待开始。

**问题**: 多个页面把 `open={false}` 的 modal 长期挂在树上，平时虽然不可见，但每次父组件重渲染时仍参与 reconciliation。

**建议**:

```tsx
// 当前模式
;<AddExtensionModal open={isAddOpen} />

// 建议模式
{
  isAddOpen && <AddExtensionModal open />
}
```

**注意**: 条件挂载会改变表单状态保留行为，落地前要先定义“关闭后是否重置表单”。

---

### P2-2: Proxy List 20+ `useState` 集中在单组件

**文件**: `src/renderer/src/pages/proxy/list/index.tsx`

**当前状态（2026-04-17）**: 待开始。

**问题**: Proxy 页和 `envs/list` 有相似模式，局部状态和表格状态集中在一个大组件中，任意交互都可能带动整页重渲染。

**建议拆分**:

- `ProxyListTable`
- `ProxyListToolbar`
- `ProxyListModalController`
- `useProxyListDataSource`

---

### P2-3: Proxy 场景重复手写虚拟滚动逻辑

**文件**:

- `src/renderer/src/pages/proxy/list/index.tsx`
- `src/renderer/src/pages/proxy/list/components/ProxyStore.tsx`

**当前状态（2026-04-17）**: 待开始。

**问题**: 两套独立虚拟滚动实现共存，逻辑重复、维护成本高，也更容易出现边界 bug。

**建议**:

- 统一使用 `react-virtuoso` 或 `@tanstack/react-virtual`
- 将高度计算、滚动同步、可视区域计算沉淀为共享能力

---

### P2-4: sync 页面高频轮询

**文件**: `src/renderer/src/pages/sync/index.tsx`

**当前状态（2026-04-17）**: 已完成。当前分支已将轮询改为 `3000ms` 调度，并在 `document.hidden` 时暂停，在页面恢复可见或聚焦时立即补拉。

**原始问题**: `800ms` 轮询过于激进，窗口不可见时也会持续拉取。

**当前实现收益**:

- 减少后台空耗
- 避免页面隐藏时无意义刷新
- 保持恢复前台时的状态及时性

---

### P2-5: antd locale 包同步加载

**文件**: `src/renderer/src/main.tsx`

**当前状态（2026-04-17）**: 待开始。

**问题**: 主入口同步导入多个 antd locale 包，会让默认入口 bundle 承担额外体积。

**建议**:

```ts
const localeMap = {
  'zh-CN': () => import('antd/locale/zh_CN'),
  en: () => import('antd/locale/en_US'),
  ru: () => import('antd/locale/ru_RU')
}
```

---

### P2-6: App 初始化链路仍可继续并行化

**文件**: `src/renderer/src/App.tsx`

**当前状态（2026-04-17）**: 进行中。

**已落地内容**:

- `handleDeploymentSync()` 与 `getKey()` 已合入 `Promise.all()`

**剩余问题**:

- `fetchInitialState()` 之后，`syncGlobalSettings()` 仍单独串行执行
- 启动阶段缺少统一打点，当前只能静态推断，无法做前后对比

**建议**:

- 梳理 `syncGlobalSettings()` 是否真的依赖 `handleDeploymentSync()` 结果
- 对 `fetchInitialState`、`handleDeploymentSync`、`syncGlobalSettings`、`getKey` 分别加 `performance.mark()`

---

### P2-7: 缺少短 TTL API 响应缓存

**文件**: `src/renderer/src/service/*`

**当前状态（2026-04-17）**: 待开始。

**问题**: 当前的 `requestDeduplicator` 只防止“相同请求同时发送”，不缓存“刚刚完成过的相同请求”。这会让配置类和列表类接口在短时间内被重复命中。

**建议**:

- TTL 5-30 秒
- 优先覆盖 `currentUser`、`getGlobalSettings`、列表型接口
- 与 `requestDeduplicator` 组合，而不是相互替代

---

### P2-8: `PricingContext` 首次渲染分配 5000 个 plan 对象

**文件**: `src/renderer/src/contexts/PricingContext.tsx`

**当前状态（2026-04-17）**: 待开始。

**问题**: 即使有 `useMemo`，5000 个对象也会在首次渲染时一次性创建。对费用中心这种并非高频核心路径的页面来说，这类预分配成本可以继续压缩。

**建议**:

- 改为按需生成
- 或在展示层使用虚拟列表
- 或在输入范围变化时分段计算，而不是一口气创建 5000 项

---

## 分阶段实施计划

### 第一阶段（低风险快收益，建议 1-2 天）

- 扩大 `requestDeduplicator` 覆盖范围，并为配置类/列表类接口补短 TTL 响应缓存。
- 将 extension、proxy、settings、envs/list 中“默认关闭”的 modal 改为条件挂载。
- 继续并行化 `App.tsx` 初始化链路，并增加启动阶段 `performance.mark()`。
- 将 antd locale 包改为按需加载，避免主入口同步带入多语言包。

### 第二阶段（中风险结构优化，建议 2-3 天）

- 将 `constants-heavy.ts` 改为按需动态导入，尤其是 create/edit 页面的设备与 TLS 数据。
- 抽离 Extension 上传链路中的加密/扩展 ID 工具模块，进一步缩小页面模块。
- 对 Extension 列表引入虚拟化，避免最多 1000 张卡片一次性渲染。

### 第三阶段（高收益重构，建议 3-5 天）

- 将 `envs/list` 继续拆分为表格、过滤器、批量操作、modal 管理等子模块。
- 对 proxy/list 做状态拆分，清理 20+ `useState` 集中在单组件的问题。
- 统一 proxy/list 与 ProxyStore 的虚拟滚动方案，收敛为单一实现。

---

## 指标与验收

| 指标                    | 采集方式                                                                           | 验收建议                                         |
| ----------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------ |
| 首屏初始化耗时          | 在 `App.tsx` 中增加 `performance.mark('app-init-start/end')`                       | 以后续建立的基线为准，剩余优化完成后再做前后对比 |
| 路由切换耗时            | 记录 `/envs/list`、`/settings`、`/extension` 首次进入的 chunk 加载与首个可交互时刻 | Settings/Extension 首次进入不应阻塞主页面交互    |
| `envs/list` 交互 commit | React Profiler 观察选中行、打开工具栏、打开 modal 时的 commit 次数和时长           | 非表格数据变更不应触发整表级重算                 |
| IPC/请求层冗余          | 在请求层记录缓存命中率、重复请求次数                                               | 相同 30 秒窗口内不应反复读取部署配置             |
| sync 页面轮询           | 隐藏页签、切回焦点、空闲状态下观察拉取频率                                         | 隐藏状态不轮询，恢复可见时只做一次补拉           |

回归关注点:

- 懒加载会改变模块副作用执行时机，所有页面级初始化逻辑都需要重新核对 mount 时机。
- TTL 缓存必须在团队切换、部署方式切换、用户登出后明确失效，否则会出现陈旧配置。
- `constants-heavy` 动态导入后，创建/编辑页要补 loading 状态，避免表单先渲染空选项再闪烁。
- modal 条件挂载会改变表单状态保留行为，需要明确哪些弹窗应该关闭即重置，哪些应该保留临时输入。

---

## 剩余优化优先级

| 优先级 | 剩余优化项                                                 | 当前状态 | 预期收益                                       | 涉及文件                                                                  |
| ------ | ---------------------------------------------------------- | -------- | ---------------------------------------------- | ------------------------------------------------------------------------- |
| **1**  | `envs/list` 结构拆分（表格、工具栏、批量操作、modal 管理） | 进行中   | 核心页面交互流畅度继续提升                     | `pages/envs/list/index.tsx`                                               |
| **2**  | `constants-heavy` 按需动态加载                             | 进行中   | 降低 create/edit 页面 chunk 体积和首次进入等待 | `pages/envs/create/*`, `pages/envs/edit/index.tsx`, `pages/envs/utils.ts` |
| **3**  | Extension 页面工具模块拆分 + 列表虚拟化                    | 进行中   | 缩短扩展页进入时间，降低大列表渲染成本         | `pages/extension/index.tsx`                                               |
| **4**  | API 去重扩大覆盖 + 短 TTL 响应缓存                         | 待开始   | 降低重复请求和 loading 抖动                    | `service/*.ts`, `utils/requestDeduplicator.ts`                            |
| **5**  | 弹窗条件挂载                                               | 待开始   | 减少隐藏弹窗 reconciliation                    | extension / proxy / settings / envs                                       |
| **6**  | Proxy 页面状态拆分 + 虚拟滚动统一                          | 待开始   | 降低 proxy 页整页重渲染与维护成本              | `pages/proxy/list/*`                                                      |
| **7**  | App 初始化继续并行化                                       | 进行中   | 缩短登录后首屏可交互时间                       | `App.tsx`                                                                 |
| **8**  | antd locale 按需加载                                       | 待开始   | 降低主入口 bundle 体积                         | `main.tsx`                                                                |
| **9**  | `PricingContext` 5000 项惰性生成                           | 待开始   | 降低费用中心首次渲染开销                       | `contexts/PricingContext.tsx`                                             |

---

## 附录: 页面复杂度排名

说明: 该表反映的是页面复杂度和历史性能压力，不完全等同于“当前剩余问题数量”。部分高优先级项已在当前分支落地，但页面复杂度本身仍然存在。

| 排名 | 页面          | 文件数 | 代码行数 | 主要性能问题                                             |
| ---- | ------------- | ------ | -------- | -------------------------------------------------------- |
| 1    | envs          | 42     | 82,621   | 巨型组件、状态过多、重常量仍未按需加载                   |
| 2    | settings      | 50     | 16,172   | Tab 重渲染已优化，仍有弹窗常驻问题                       |
| 3    | proxy         | 23     | 16,236   | SVG 懒加载已优化，仍有 20+ useState、重复虚拟滚动        |
| 4    | upgrade-plan  | 18     | 9,853    | 7 个弹窗常驻                                             |
| 5    | extension     | 11     | 4,783    | JSZip 已按需加载，但加密工具仍内联、无虚拟化、5 弹窗常驻 |
| 6    | user          | 10     | 3,468    | 较轻                                                     |
| 7    | team          | 6      | 3,198    | 较轻                                                     |
| 8    | sync          | 6      | 2,662    | 轮询已放缓，仍可继续 WebSocket 化                        |
| 9    | recyclebin    | 5      | 1,905    | 较轻                                                     |
| 10   | groups        | 8      | 1,768    | 较轻                                                     |
| 11   | bookmarks     | 6      | 1,762    | 较轻                                                     |
| 12   | promotion     | 3      | 880      | 轻                                                       |
| 13   | guide         | 1      | 220      | 轻                                                       |
| 14   | start-loading | 1      | 143      | 轻                                                       |

---

## 相关文档

- [性能优化总结 (主进程)](./performance-optimization-summary.md) — 浏览器启动优化
- [Electron 包体积优化](./electron-package-size-optimization.md) — 构建产物优化
