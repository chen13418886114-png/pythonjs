# 需求文档

## 简介

本规范定义了 TgeBrowser 客户端渲染层（`src/renderer`）的响应式缩放适配需求。目标是将现有的固定像素（px）单位替换为相对单位（rem、vw/vh），并实现系统缩放比例检测，使 UI 元素能够随屏幕缩放比例自动调整，避免在高 DPI 显示器或系统缩放设置下出现布局错位或元素过大的问题。

**核心约束：在 1920x1080 分辨率、100% 系统缩放比例下，UI 效果必须与现有效果完全一致。**

## 术语表

- **Renderer（渲染层）**: Electron 应用的渲染进程，负责 UI 展示，位于 `src/renderer` 目录
- **rem**: 相对于根元素（html）字体大小的单位，1rem = 根元素 font-size
- **vw/vh**: 视口宽度/高度的百分比单位，1vw = 视口宽度的 1%
- **系统缩放比例**: 操作系统的显示缩放比例（如 100%、125%、150%、200%）
- **设备像素比**: 物理像素与 CSS 像素的比值（window.devicePixelRatio）
- **基准字体大小**: 根元素的基准字体大小，用于 rem 计算的基础值
- **Tailwind_CSS**: 项目使用的 CSS 框架，提供原子化 CSS 类
- **CSS变量**: CSS 自定义属性，用于存储可复用的值

## 需求列表

### 需求 1

**用户故事:** 作为用户，我希望当系统显示缩放比例改变时，UI 能够按比例缩放，以便所有元素保持可读性和正确的位置。

#### 验收标准

1. WHEN 系统显示缩放比例发生变化 THEN 渲染层 SHALL 在 500ms 内检测到新的缩放比例
2. WHEN 检测到系统缩放比例 THEN 渲染层 SHALL 按比例调整基准字体大小
3. WHEN 基准字体大小改变 THEN 所有使用 rem 单位的 UI 元素 SHALL 按比例调整大小
4. WHEN 窗口大小改变 THEN 渲染层 SHALL 使用相对单位重新计算布局尺寸

### 需求 2

**用户故事:** 作为开发者，我希望有一个集中式的缩放配置系统，以便能够轻松管理和维护整个应用的响应式行为。

#### 验收标准

1. WHEN 应用初始化 THEN 渲染层 SHALL 在指定位置创建缩放配置模块
2. WHEN 缩放模块加载 THEN 渲染层 SHALL 暴露基准字体大小和缩放比例的 CSS 变量
3. WHEN 组件需要缩放值 THEN 组件 SHALL 通过集中式 CSS 变量访问这些值
4. WHEN 缩放比例更新 THEN 渲染层 SHALL 自动更新所有依赖的 CSS 变量

### 需求 3

**用户故事:** 作为开发者，我希望将现有的 px 值转换为 rem 单位，以便 UI 能够随根字体大小一致缩放。

#### 验收标准

1. WHEN 将 px 转换为 rem THEN 渲染层 SHALL 使用公式：rem值 = px值 / 基准字体大小
2. WHEN 固定宽度/高度使用 px THEN 开发者 SHALL 将其替换为等效的 rem 值
3. WHEN font-size 使用 px THEN 开发者 SHALL 将其替换为等效的 rem 值
4. WHEN padding/margin 使用 px THEN 开发者 SHALL 将其替换为等效的 rem 值
5. WHEN border-radius 使用 px THEN 开发者 SHALL 将其替换为等效的 rem 值

### 需求 4

**用户故事:** 作为开发者，我希望有 px 转 rem 的工具函数，以便能够轻松地在 JavaScript/TypeScript 代码中转换值。

#### 验收标准

1. WHEN 工具函数接收 px 值 THEN 函数 SHALL 返回等效的 rem 字符串
2. WHEN 工具函数接收 px 值数组 THEN 函数 SHALL 返回空格分隔的 rem 值
3. WHEN 内联样式使用 px 值 THEN 开发者 SHALL 使用工具函数进行转换
4. WHEN 基准字体大小改变 THEN 工具函数 SHALL 使用更新后的值进行计算

### 需求 5

**用户故事:** 作为用户，我希望布局能够适应不同的屏幕尺寸，以便应用在各种显示配置下都能正常使用。

#### 验收标准

1. WHEN 视口宽度改变 THEN 使用 vw 单位的容器宽度 SHALL 按比例调整
2. WHEN 视口高度改变 THEN 使用 vh 单位的容器高度 SHALL 按比例调整
3. WHEN 元素有固定宽度如 400px THEN 开发者 SHALL 评估使用 vw 还是 rem 更合适
4. WHEN 模态对话框显示 THEN 渲染层 SHALL 使用相对定位使其居中

### 需求 6

**用户故事:** 作为开发者，我希望扩展 Tailwind CSS 配置以支持响应式缩放，以便能够使用工具类来设置缩放值。

#### 验收标准

1. WHEN Tailwind 配置更新 THEN 配置 SHALL 包含以 rem 为单位的自定义间距值
2. WHEN Tailwind 配置更新 THEN 配置 SHALL 包含以 rem 为单位的自定义字体大小值
3. WHEN 组件使用 Tailwind 类 THEN 组件 SHALL 优先使用基于 rem 的类而非基于 px 的类
4. WHEN 需要自定义 CSS THEN 开发者 SHALL 使用 CSS 变量以保持一致的缩放

### 需求 7

**用户故事:** 作为用户，我希望应用能够正确处理高 DPI 显示器，以便文本和 UI 元素显示清晰且大小适当。

#### 验收标准

1. WHEN 设备像素比超过 1 THEN 渲染层 SHALL 在缩放计算中考虑该因素
2. WHEN 图片在高 DPI 屏幕上显示 THEN 渲染层 SHALL 使用适当分辨率的资源
3. WHEN 缩放比例计算完成 THEN 渲染层 SHALL 将值限制在最小和最大边界之间
4. WHEN 检测到极端缩放 THEN 渲染层 SHALL 应用合理的限制以防止 UI 不可用

### 需求 8

**用户故事:** 作为开发者，我希望有清晰的迁移指南，以便能够系统地将现有组件转换为使用相对单位。

#### 验收标准

1. WHEN 迁移组件 THEN 开发者 SHALL 识别内联样式中的所有 px 值
2. WHEN 迁移组件 THEN 开发者 SHALL 识别 CSS 模块中的所有 px 值
3. WHEN 迁移组件 THEN 开发者 SHALL 使用既定的转换公式转换值
4. WHEN 迁移完成 THEN 组件 SHALL 在 100%、125%、150% 和 200% 系统缩放下正确渲染

### 需求 9

**用户故事:** 作为用户，我希望在 1920x1080 分辨率、100% 系统缩放下，应用的 UI 效果与迁移前完全一致，以便我的使用体验不受影响。

#### 验收标准

1. WHEN 系统缩放比例为 100% 且分辨率为 1920x1080 THEN 渲染层 SHALL 使用基准字体大小 16px
2. WHEN 基准字体大小为 16px THEN 所有转换后的 rem 值 SHALL 产生与原 px 值相同的像素尺寸
3. WHEN 迁移完成 THEN 在 1920x1080 100% 缩放下的 UI 布局 SHALL 与迁移前视觉效果完全一致
4. WHEN 进行视觉回归测试 THEN 1920x1080 100% 缩放下的截图 SHALL 与基准截图匹配
