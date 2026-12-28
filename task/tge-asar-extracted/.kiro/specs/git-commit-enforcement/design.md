# Design Document: Git Commit Enforcement System

## Overview

本设计文档描述了一个基于 Git Hooks 的提交规范约束系统，通过 Husky、Commitlint、Lint-staged 等工具，在本地强制执行 GitFlow 工作流程和代码质量标准。

系统核心理念：

- **前置拦截**：在问题进入仓库前就阻止
- **快速反馈**：立即告知开发者问题所在
- **自动修复**：能自动修复的问题就自动修复
- **清晰提示**：错误信息必须包含解决方案

## Architecture

### 系统架构图

```mermaid
graph TB
    A[开发者执行 Git 操作] --> B{Git Hooks 触发}
    B --> C[pre-commit]
    B --> D[commit-msg]
    B --> E[pre-push]

    C --> F[Lint-staged]
    F --> G[ESLint 检查]
    F --> H[Prettier 格式化]
    F --> I[TypeScript 类型检查]

    D --> J[Commitlint]
    J --> K[验证 commit message 格式]

    E --> L[分支保护检查]
    E --> M[Hotfix 追踪检查]
    E --> N[Tag 规范检查]

    G --> O{检查通过?}
    H --> O
    I --> O
    K --> O
    L --> O
    M --> O
    N --> O

    O -->|是| P[允许操作]
    O -->|否| Q[阻止操作并显示错误]
```

### 技术栈选型

| 工具                            | 版本    | 用途                | 选择理由                         |
| ------------------------------- | ------- | ------------------- | -------------------------------- |
| Husky                           | ^9.0.0  | Git Hooks 管理      | 业界标准，配置简单，支持所有平台 |
| Commitlint                      | ^18.0.0 | Commit message 校验 | 支持约定式提交规范，可自定义规则 |
| Lint-staged                     | ^15.0.0 | 暂存区文件检查      | 只检查变更文件，性能优秀         |
| @commitlint/config-conventional | ^18.0.0 | Commitlint 预设配置 | 提供标准的约定式提交规则         |

### 目录结构

```
project-root/
├── .husky/                      # Husky Git Hooks 目录
│   ├── pre-commit              # 提交前钩子
│   ├── commit-msg              # 提交信息钩子
│   ├── pre-push                # 推送前钩子
│   └── _/                      # Husky 内部文件
├── scripts/                     # 自定义检查脚本
│   ├── check-branch-name.js    # 分支命名检查
│   ├── check-branch-protection.js  # 分支保护检查
│   ├── check-hotfix-tracking.js    # Hotfix 追踪检查
│   ├── check-tag-format.js     # Tag 格式检查
│   └── utils/                  # 工具函数
│       ├── git-utils.js        # Git 操作封装
│       └── logger.js           # 日志输出
├── .commitlintrc.js            # Commitlint 配置
├── .lintstagedrc.js            # Lint-staged 配置
└── .git-enforcement.config.js  # 自定义规范配置
```

## Components and Interfaces

### 1. Husky Git Hooks 管理器

**职责**：管理和触发 Git Hooks

**配置文件**：`.husky/` 目录

**核心 Hooks**：

#### pre-commit Hook

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# 执行 lint-staged
npx lint-staged

# 检查 merge conflict 标记
node scripts/check-merge-conflicts.js

# 检查调试代码
node scripts/check-debug-code.js
```

#### commit-msg Hook

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# 验证 commit message 格式
npx --no -- commitlint --edit $1
```

#### pre-push Hook

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# 检查分支命名
node scripts/check-branch-name.js

# 检查分支保护规则
node scripts/check-branch-protection.js

# 检查 hotfix 追踪
node scripts/check-hotfix-tracking.js

# 检查 tag 格式（如果正在推送 tag）
node scripts/check-tag-format.js
```

### 2. Commitlint 配置模块

**职责**：定义和验证 commit message 格式规则

**配置文件**：`.commitlintrc.js`

**接口定义**：

```typescript
interface CommitlintConfig {
  extends: string[] // 继承的配置
  rules: {
    [ruleName: string]: [
      // 规则配置
      0 | 1 | 2, // 0=禁用, 1=警告, 2=错误
      'always' | 'never', // 应用条件
      any // 规则参数
    ]
  }
  prompt?: {
    // 交互式提示配置
    messages: Record<string, string>
    questions: Record<string, any>
  }
}
```

**规则配置**：

```javascript
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Type 必须是以下之一
    'type-enum': [
      2,
      'always',
      [
        'feat', // 新功能
        'fix', // Bug 修复
        'docs', // 文档更新
        'style', // 代码格式（不影响功能）
        'refactor', // 重构
        'perf', // 性能优化
        'test', // 测试相关
        'chore', // 构建/工具链
        'revert' // 回滚
      ]
    ],
    // Subject 长度限制
    'subject-min-length': [2, 'always', 10],
    'subject-max-length': [2, 'always', 100],
    // Subject 不能以句号结尾
    'subject-full-stop': [2, 'never', '.'],
    // Subject 必须小写开头
    'subject-case': [2, 'always', 'lower-case'],
    // Body 最大行长度
    'body-max-line-length': [1, 'always', 100],
    // 支持中文
    'subject-empty': [2, 'never'],
    'type-empty': [2, 'never']
  }
}
```

### 3. Lint-staged 配置模块

**职责**：对暂存区文件执行代码质量检查和格式化

**配置文件**：`.lintstagedrc.js`

**接口定义**：

```typescript
interface LintStagedConfig {
  [glob: string]:
    | string
    | string[]
    | ((files: string[]) => string | string[] | Promise<string | string[]>)
}
```

**配置示例**：

```javascript
module.exports = {
  // TypeScript/JavaScript 文件
  '*.{ts,tsx,js,jsx}': [
    'eslint --fix', // 自动修复 ESLint 错误
    'prettier --write', // 格式化代码
    () => 'tsc --noEmit' // 类型检查（不生成文件）
  ],

  // JSON 文件
  '*.json': ['prettier --write'],

  // Markdown 文件
  '*.md': ['prettier --write'],

  // CSS/SCSS 文件
  '*.{css,scss}': ['prettier --write']
}
```

### 4. 分支命名检查模块

**职责**：验证分支名称是否符合 GitFlow 规范

**文件**：`scripts/check-branch-name.js`

**接口定义**：

```typescript
interface BranchNameChecker {
  getCurrentBranch(): string
  validateBranchName(branchName: string): ValidationResult
  getBranchPattern(branchType: string): RegExp
}

interface ValidationResult {
  valid: boolean
  error?: string
  suggestion?: string
}
```

**实现逻辑**：

```javascript
const BRANCH_PATTERNS = {
  feature: /^feature\/[a-z0-9-]+$/,
  hotfix: /^hotfix\/[a-z0-9-]+$/,
  main: /^main$/,
  develop: /^develop$/
}

function validateBranchName(branchName) {
  // 允许的分支
  if (branchName === 'main' || branchName === 'develop') {
    return { valid: true }
  }

  // Feature 分支
  if (branchName.startsWith('feature/')) {
    if (BRANCH_PATTERNS.feature.test(branchName)) {
      return { valid: true }
    }
    return {
      valid: false,
      error: 'Feature 分支名称格式错误',
      suggestion: '正确格式: feature/user-login'
    }
  }

  // Hotfix 分支
  if (branchName.startsWith('hotfix/')) {
    if (BRANCH_PATTERNS.hotfix.test(branchName)) {
      return { valid: true }
    }
    return {
      valid: false,
      error: 'Hotfix 分支名称格式错误',
      suggestion: '正确格式: hotfix/fix-payment-crash'
    }
  }

  return {
    valid: false,
    error: '不支持的分支类型',
    suggestion: '请使用 feature/* 或 hotfix/* 格式'
  }
}
```

### 5. 分支保护检查模块

**职责**：防止对受保护分支的非法操作

**文件**：`scripts/check-branch-protection.js`

**接口定义**：

```typescript
interface BranchProtectionChecker {
  checkDirectCommit(branch: string): CheckResult
  checkForcePush(branch: string): CheckResult
  checkBranchDeletion(branch: string): CheckResult
  isProtectedBranch(branch: string): boolean
}

interface CheckResult {
  allowed: boolean
  reason?: string
  suggestion?: string
}
```

**实现逻辑**：

```javascript
const PROTECTED_BRANCHES = ['main', 'develop']

function checkDirectCommit(currentBranch) {
  if (PROTECTED_BRANCHES.includes(currentBranch)) {
    // 检查是否是合并操作
    const isMerge = execSync('git rev-parse -q --verify MERGE_HEAD', {
      encoding: 'utf8',
      stdio: 'pipe'
    }).trim()

    if (!isMerge) {
      return {
        allowed: false,
        reason: `禁止直接在 ${currentBranch} 分支提交代码`,
        suggestion: '请创建 feature 或 hotfix 分支进行开发'
      }
    }
  }

  return { allowed: true }
}

function checkForcePush(currentBranch, remote, refspec) {
  if (PROTECTED_BRANCHES.includes(currentBranch)) {
    // 检查是否是 force push
    if (refspec.includes('+')) {
      return {
        allowed: false,
        reason: `禁止 force push 到 ${currentBranch} 分支`,
        suggestion: '如需修改历史，请联系团队 Lead'
      }
    }
  }

  return { allowed: true }
}
```

### 6. Hotfix 追踪模块

**职责**：确保 hotfix 同时合并到 main 和 develop

**文件**：`scripts/check-hotfix-tracking.js`

**数据存储**：`.git/hotfix-tracking.json`

**接口定义**：

```typescript
interface HotfixTracker {
  recordHotfixMerge(hotfixBranch: string, targetBranch: string): void
  checkHotfixComplete(hotfixBranch: string): HotfixStatus
  getIncompleteHotfixes(): string[]
}

interface HotfixStatus {
  branch: string
  mergedToMain: boolean
  mergedToDevelop: boolean
  complete: boolean
  warning?: string
}

interface HotfixRecord {
  [hotfixBranch: string]: {
    createdAt: string
    mergedToMain: boolean
    mergedToDevelop: boolean
    mainCommit?: string
    developCommit?: string
  }
}
```

**实现逻辑**：

```javascript
const TRACKING_FILE = '.git/hotfix-tracking.json'

function recordHotfixMerge(hotfixBranch, targetBranch) {
  const tracking = loadTracking()

  if (!tracking[hotfixBranch]) {
    tracking[hotfixBranch] = {
      createdAt: new Date().toISOString(),
      mergedToMain: false,
      mergedToDevelop: false
    }
  }

  if (targetBranch === 'main') {
    tracking[hotfixBranch].mergedToMain = true
    tracking[hotfixBranch].mainCommit = getCurrentCommit()
  } else if (targetBranch === 'develop') {
    tracking[hotfixBranch].mergedToDevelop = true
    tracking[hotfixBranch].developCommit = getCurrentCommit()
  }

  saveTracking(tracking)
}

function checkHotfixComplete(hotfixBranch) {
  const tracking = loadTracking()
  const record = tracking[hotfixBranch]

  if (!record) {
    return { branch: hotfixBranch, complete: true }
  }

  const complete = record.mergedToMain && record.mergedToDevelop

  return {
    branch: hotfixBranch,
    mergedToMain: record.mergedToMain,
    mergedToDevelop: record.mergedToDevelop,
    complete,
    warning: complete ? undefined : `⚠️  Hotfix ${hotfixBranch} 尚未同时合并到 main 和 develop`
  }
}

function getIncompleteHotfixes() {
  const tracking = loadTracking()
  return Object.keys(tracking).filter((branch) => {
    const record = tracking[branch]
    return !(record.mergedToMain && record.mergedToDevelop)
  })
}
```

### 7. Tag 格式检查模块

**职责**：验证版本 tag 是否符合语义化版本规范

**文件**：`scripts/check-tag-format.js`

**接口定义**：

```typescript
interface TagFormatChecker {
  validateTagFormat(tagName: string): ValidationResult
  compareVersions(tag1: string, tag2: string): number
  getLatestTag(): string | null
  checkTagOnCorrectBranch(tagName: string): CheckResult
}

interface ValidationResult {
  valid: boolean
  version?: { major: number; minor: number; patch: number }
  error?: string
}
```

**实现逻辑**：

```javascript
const SEMVER_PATTERN = /^v(\d+)\.(\d+)\.(\d+)$/

function validateTagFormat(tagName) {
  const match = tagName.match(SEMVER_PATTERN)

  if (!match) {
    return {
      valid: false,
      error: 'Tag 格式错误，必须符合语义化版本规范',
      suggestion: '正确格式: v1.2.3'
    }
  }

  return {
    valid: true,
    version: {
      major: parseInt(match[1]),
      minor: parseInt(match[2]),
      patch: parseInt(match[3])
    }
  }
}

function checkTagOnCorrectBranch(tagName) {
  const currentBranch = getCurrentBranch()

  if (currentBranch !== 'main') {
    return {
      allowed: false,
      reason: 'Tag 只能在 main 分支创建',
      suggestion: `当前分支: ${currentBranch}，请切换到 main 分支`
    }
  }

  // 检查版本号是否递增
  const latestTag = getLatestTag()
  if (latestTag) {
    const comparison = compareVersions(tagName, latestTag)
    if (comparison <= 0) {
      return {
        allowed: false,
        reason: `新 tag ${tagName} 必须大于最新 tag ${latestTag}`,
        suggestion: '请使用更高的版本号'
      }
    }
  }

  return { allowed: true }
}
```

### 8. 调试代码检查模块

**职责**：检测并阻止提交包含调试代码的文件

**文件**：`scripts/check-debug-code.js`

**接口定义**：

```typescript
interface DebugCodeChecker {
  checkFiles(files: string[]): DebugCodeResult[]
  getDebugPatterns(): DebugPattern[]
  isFileExcluded(file: string): boolean
}

interface DebugCodeResult {
  file: string
  issues: DebugIssue[]
}

interface DebugIssue {
  line: number
  column: number
  pattern: string
  severity: 'error' | 'warning'
}

interface DebugPattern {
  pattern: RegExp
  message: string
  severity: 'error' | 'warning'
  fileTypes: string[]
}
```

**实现逻辑**：

```javascript
const DEBUG_PATTERNS = [
  {
    pattern: /console\.(log|debug|info|warn|error)/g,
    message: '发现 console 语句',
    severity: 'warning',
    fileTypes: ['.ts', '.tsx', '.js', '.jsx']
  },
  {
    pattern: /debugger;?/g,
    message: '发现 debugger 语句',
    severity: 'error',
    fileTypes: ['.ts', '.tsx', '.js', '.jsx']
  },
  {
    pattern: /\/\/\s*TODO:/g,
    message: '发现未完成的 TODO',
    severity: 'warning',
    fileTypes: ['.ts', '.tsx', '.js', '.jsx']
  }
]

const EXCLUDED_PATTERNS = [/node_modules/, /\.test\./, /\.spec\./, /scripts\//]

function checkFiles(files) {
  const results = []

  for (const file of files) {
    if (isFileExcluded(file)) continue

    const content = fs.readFileSync(file, 'utf8')
    const issues = []

    for (const { pattern, message, severity, fileTypes } of DEBUG_PATTERNS) {
      if (!fileTypes.some((ext) => file.endsWith(ext))) continue

      const lines = content.split('\n')
      lines.forEach((line, index) => {
        const matches = line.matchAll(pattern)
        for (const match of matches) {
          issues.push({
            line: index + 1,
            column: match.index + 1,
            pattern: match[0],
            severity,
            message
          })
        }
      })
    }

    if (issues.length > 0) {
      results.push({ file, issues })
    }
  }

  return results
}
```

### 9. Merge Conflict 检查模块

**职责**：检测文件中是否存在未解决的合并冲突标记

**文件**：`scripts/check-merge-conflicts.js`

**接口定义**：

```typescript
interface MergeConflictChecker {
  checkFiles(files: string[]): ConflictResult[]
  hasConflictMarkers(content: string): boolean
}

interface ConflictResult {
  file: string
  conflicts: ConflictMarker[]
}

interface ConflictMarker {
  line: number
  type: 'start' | 'separator' | 'end'
  marker: string
}
```

**实现逻辑**：

```javascript
const CONFLICT_MARKERS = [
  /^<{7} /, // <<<<<<< HEAD
  /^={7}$/, // =======
  /^>{7} / // >>>>>>> branch
]

function checkFiles(files) {
  const results = []

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8')
    const conflicts = []

    const lines = content.split('\n')
    lines.forEach((line, index) => {
      for (const marker of CONFLICT_MARKERS) {
        if (marker.test(line)) {
          conflicts.push({
            line: index + 1,
            type: getMarkerType(line),
            marker: line.trim()
          })
        }
      }
    })

    if (conflicts.length > 0) {
      results.push({ file, conflicts })
    }
  }

  return results
}
```

### 10. 配置管理模块

**职责**：提供统一的配置接口，支持自定义规则

**文件**：`.git-enforcement.config.js`

**接口定义**：

```typescript
interface EnforcementConfig {
  commitMessage: CommitMessageConfig
  branchNaming: BranchNamingConfig
  branchProtection: BranchProtectionConfig
  codeQuality: CodeQualityConfig
  debugCode: DebugCodeConfig
  performance: PerformanceConfig
}

interface CommitMessageConfig {
  enabled: boolean
  types: string[]
  subjectMinLength: number
  subjectMaxLength: number
  allowEmoji: boolean
}

interface BranchNamingConfig {
  enabled: boolean
  patterns: {
    feature: RegExp
    hotfix: RegExp
  }
}

interface BranchProtectionConfig {
  enabled: boolean
  protectedBranches: string[]
  allowForcePush: boolean
  allowDirectCommit: boolean
}

interface CodeQualityConfig {
  enabled: boolean
  runESLint: boolean
  runPrettier: boolean
  runTypeCheck: boolean
  autoFix: boolean
}

interface DebugCodeConfig {
  enabled: boolean
  checkConsoleLog: boolean
  checkDebugger: boolean
  checkTodo: boolean
  severity: 'error' | 'warning'
}

interface PerformanceConfig {
  maxCheckTime: number // 秒
  parallelChecks: boolean
  showProgress: boolean
}
```

**默认配置**：

```javascript
module.exports = {
  commitMessage: {
    enabled: true,
    types: ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'chore', 'revert'],
    subjectMinLength: 10,
    subjectMaxLength: 100,
    allowEmoji: false
  },

  branchNaming: {
    enabled: true,
    patterns: {
      feature: /^feature\/[a-z0-9-]+$/,
      hotfix: /^hotfix\/[a-z0-9-]+$/
    }
  },

  branchProtection: {
    enabled: true,
    protectedBranches: ['main', 'develop'],
    allowForcePush: false,
    allowDirectCommit: false
  },

  codeQuality: {
    enabled: true,
    runESLint: true,
    runPrettier: true,
    runTypeCheck: true,
    autoFix: true
  },

  debugCode: {
    enabled: true,
    checkConsoleLog: true,
    checkDebugger: true,
    checkTodo: false,
    severity: 'warning'
  },

  performance: {
    maxCheckTime: 5,
    parallelChecks: true,
    showProgress: true
  }
}
```

## Data Models

### HotfixTracking 数据模型

**存储位置**：`.git/hotfix-tracking.json`

**Schema**：

```typescript
interface HotfixTrackingData {
  version: string // 数据格式版本
  hotfixes: {
    [branchName: string]: HotfixRecord
  }
}

interface HotfixRecord {
  branch: string
  createdAt: string // ISO 8601 格式
  mergedToMain: boolean
  mergedToDevelop: boolean
  mainCommit?: string // 合并到 main 的 commit SHA
  developCommit?: string // 合并到 develop 的 commit SHA
  completedAt?: string // 完成时间
}
```

**示例数据**：

```json
{
  "version": "1.0.0",
  "hotfixes": {
    "hotfix/fix-payment-crash": {
      "branch": "hotfix/fix-payment-crash",
      "createdAt": "2025-01-15T10:30:00Z",
      "mergedToMain": true,
      "mergedToDevelop": true,
      "mainCommit": "a1b2c3d4",
      "developCommit": "e5f6g7h8",
      "completedAt": "2025-01-15T11:00:00Z"
    },
    "hotfix/fix-login-error": {
      "branch": "hotfix/fix-login-error",
      "createdAt": "2025-01-16T14:20:00Z",
      "mergedToMain": true,
      "mergedToDevelop": false,
      "mainCommit": "i9j0k1l2"
    }
  }
}
```

### CheckResult 数据模型

**用途**：统一的检查结果格式

**Schema**：

```typescript
interface CheckResult {
  success: boolean
  errors: CheckError[]
  warnings: CheckWarning[]
  suggestions: string[]
  executionTime: number // 毫秒
}

interface CheckError {
  code: string
  message: string
  file?: string
  line?: number
  column?: number
  severity: 'error'
}

interface CheckWarning {
  code: string
  message: string
  file?: string
  line?: number
  column?: number
  severity: 'warning'
}
```

**示例数据**：

```json
{
  "success": false,
  "errors": [
    {
      "code": "INVALID_COMMIT_MESSAGE",
      "message": "Commit message 格式错误",
      "severity": "error"
    }
  ],
  "warnings": [
    {
      "code": "CONSOLE_LOG_FOUND",
      "message": "发现 console.log 语句",
      "file": "src/main/service/syncService.ts",
      "line": 42,
      "column": 5,
      "severity": "warning"
    }
  ],
  "suggestions": ["正确的 commit message 格式: feat(scope): subject", "建议移除调试代码后再提交"],
  "executionTime": 1234
}
```

## Correctness Properties

_属性是一个特征或行为，应该在系统的所有有效执行中保持为真——本质上是关于系统应该做什么的正式声明。属性作为人类可读规范和机器可验证正确性保证之间的桥梁。_

### Property 1: Commit Message 格式一致性

_对于任何_ 提交操作，如果 commit message 不符合约定式提交规范，则提交必须被拒绝并返回清晰的错误信息。

**Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5**

### Property 2: 代码质量门禁

_对于任何_ 包含代码文件的提交，如果暂存区文件存在 ESLint 错误或 TypeScript 类型错误，则提交必须被阻止。

**Validates: Requirements 2.1, 2.3, 2.4**

### Property 3: 格式化幂等性

_对于任何_ 代码文件，执行 Prettier 格式化后再次格式化应该产生相同的结果（幂等性）。

**Validates: Requirements 2.2, 2.6**

### Property 4: 分支命名规范性

_对于任何_ 新创建的分支，如果分支名称不符合 `feature/*` 或 `hotfix/*` 格式，则 push 操作必须被拒绝。

**Validates: Requirements 3.1, 3.2, 3.3, 3.6**

### Property 5: 受保护分支不可直接提交

_对于任何_ 对 main 或 develop 分支的直接提交操作（非合并），必须被拒绝。

**Validates: Requirements 4.1, 4.2, 4.3**

### Property 6: Hotfix 双向合并完整性

_对于任何_ hotfix 分支，如果已合并到 main 但未合并到 develop，系统必须发出警告并记录未完成状态。

**Validates: Requirements 5.1, 5.2, 5.3, 5.4**

### Property 7: Tag 版本号单调递增

_对于任何_ 新创建的版本 tag，其版本号必须大于仓库中已存在的最新 tag 版本号。

**Validates: Requirements 6.1, 6.2, 6.6**

### Property 8: Tag 只能在 main 分支创建

_对于任何_ 版本 tag 创建操作，如果当前分支不是 main，则操作必须被拒绝。

**Validates: Requirements 6.4**

### Property 9: 调试代码检测准确性

_对于任何_ 包含 `console.log` 或 `debugger` 语句的文件，系统必须检测到并根据配置的严格程度发出警告或错误。

**Validates: Requirements 7.5**

### Property 10: Merge Conflict 标记检测

_对于任何_ 包含 Git 冲突标记（`<<<<<<<`, `=======`, `>>>>>>>`）的文件，提交必须被拒绝。

**Validates: Requirements 7.4**

### Property 11: 检查性能约束

_对于任何_ 少于 50 个文件的提交，所有 pre-commit 检查的总执行时间必须在 5 秒内完成。

**Validates: Requirements 10.1, 10.2**

### Property 12: 只检查变更文件

_对于任何_ 提交操作，代码质量检查只应该对暂存区的文件执行，不应该检查未变更的文件。

**Validates: Requirements 10.2**

## Error Handling

### 错误分类

系统将错误分为三个级别：

1. **Error（错误）**：阻止操作继续，必须修复
2. **Warning（警告）**：不阻止操作，但建议修复
3. **Info（信息）**：提示性信息，不影响操作

### 错误处理策略

#### 1. Commit Message 格式错误

**触发条件**：commit message 不符合约定式提交规范

**处理方式**：

- 阻止提交
- 显示错误信息和正确格式示例
- 提供交互式提示工具（可选）

**错误输出示例**：

```
❌ Commit message 格式错误

当前提交信息:
  "修复了登录bug"

错误原因:
  - 缺少 type 前缀
  - subject 长度不足 10 个字符

正确格式:
  <type>(<scope>): <subject>

示例:
  feat(auth): 添加用户登录功能
  fix(payment): 修复支付接口超时问题

支持的 type:
  feat, fix, docs, style, refactor, perf, test, chore, revert

💡 提示: 运行 'npm run commit' 使用交互式提交工具
```

#### 2. 代码质量检查失败

**触发条件**：ESLint、Prettier 或 TypeScript 检查失败

**处理方式**：

- 阻止提交
- 显示具体的错误文件和行号
- 提供自动修复建议

**错误输出示例**：

```
❌ 代码质量检查失败

ESLint 错误 (2):
  src/main/service/syncService.ts:42:5
    error  'response' is defined but never used  @typescript-eslint/no-unused-vars

  src/renderer/components/Login.tsx:18:10
    error  Missing return type on function  @typescript-eslint/explicit-function-return-type

TypeScript 错误 (1):
  src/main/service/localSettingService.ts:25:15
    error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'

💡 提示:
  - 运行 'npm run lint:fix' 自动修复部分问题
  - 运行 'npm run typecheck' 查看完整类型错误
```

#### 3. 分支保护违规

**触发条件**：尝试直接提交到受保护分支

**处理方式**：

- 阻止提交
- 说明正确的工作流程

**错误输出示例**：

```
❌ 禁止直接在 main 分支提交代码

当前分支: main

正确流程:
  1. 创建 feature 或 hotfix 分支
     git checkout -b feature/your-feature

  2. 在分支上开发并提交
     git add .
     git commit -m "feat: your feature"

  3. 合并到 develop 进行测试
     git checkout develop
     git merge feature/your-feature --no-ff

  4. 测试通过后合并到 main
     git checkout main
     git merge develop --no-ff

💡 如需紧急修复，请使用 hotfix 分支
```

#### 4. Hotfix 未完成警告

**触发条件**：hotfix 只合并到一个分支

**处理方式**：

- 允许操作继续
- 显示警告信息
- 记录未完成状态

**警告输出示例**：

```
⚠️  Hotfix 合并未完成

以下 hotfix 分支尚未同时合并到 main 和 develop:

  hotfix/fix-login-error
    ✅ 已合并到 main (commit: a1b2c3d4)
    ❌ 未合并到 develop

请尽快完成合并:
  git checkout develop
  git merge hotfix/fix-login-error --no-ff
  git push origin develop

💡 这是为了确保下次发布时不会丢失线上修复
```

#### 5. Tag 格式或位置错误

**触发条件**：tag 不符合语义化版本或不在 main 分支

**处理方式**：

- 阻止 tag 创建
- 说明正确的 tag 规范

**错误输出示例**：

```
❌ Tag 创建失败

错误 1: Tag 格式不正确
  当前 tag: release-1.2
  正确格式: v1.2.0

错误 2: Tag 只能在 main 分支创建
  当前分支: develop

正确流程:
  1. 切换到 main 分支
     git checkout main

  2. 创建符合规范的 tag
     git tag -a v1.2.0 -m "Release v1.2.0: 新增用户登录功能"

  3. 推送 tag
     git push origin v1.2.0

版本号规则:
  - 主版本: 不兼容的 API 修改
  - 次版本: 向下兼容的功能新增
  - 修订号: 向下兼容的问题修正
```

### 错误恢复机制

#### 跳过检查（紧急情况）

在极端紧急情况下，可以通过环境变量临时跳过检查：

```bash
# 跳过所有检查（非常不推荐）
SKIP_HOOKS=1 git commit -m "emergency fix"

# 只跳过特定检查
SKIP_LINT=1 git commit -m "fix: emergency"
SKIP_COMMIT_MSG=1 git commit -m "quick fix"
```

**注意**：跳过检查会在 commit message 中自动添加标记，便于后续审查。

### 日志记录

所有检查结果都会记录到日志文件：

**日志位置**：`.git/hooks-log/`

**日志格式**：

```json
{
  "timestamp": "2025-01-15T10:30:00Z",
  "hook": "pre-commit",
  "result": "failed",
  "checks": [
    {
      "name": "eslint",
      "status": "failed",
      "errors": 2,
      "executionTime": 1234
    },
    {
      "name": "prettier",
      "status": "passed",
      "executionTime": 567
    }
  ],
  "totalTime": 1801
}
```

## Testing Strategy

### 测试方法

本系统采用 **双重测试策略**：

1. **单元测试**：验证各个模块的具体功能
2. **属性测试**：验证系统的通用正确性属性

两种测试方法互补，共同确保系统的正确性和可靠性。

### 测试框架选择

- **单元测试框架**：Jest
- **属性测试框架**：fast-check
- **测试运行器**：Jest（配置为运行所有测试）

### 测试配置

**jest.config.js**：

```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/scripts'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  collectCoverageFrom: [
    'scripts/**/*.{js,ts}',
    '!scripts/**/*.test.{js,ts}',
    '!scripts/**/index.{js,ts}'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
}
```

### 单元测试策略

#### 测试组织结构

```
scripts/
├── check-branch-name.js
├── __tests__/
│   ├── check-branch-name.test.ts
│   ├── check-branch-protection.test.ts
│   ├── check-hotfix-tracking.test.ts
│   └── check-tag-format.test.ts
```

#### 单元测试示例

**测试分支命名检查**：

```typescript
describe('Branch Name Checker', () => {
  describe('Feature branches', () => {
    it('should accept valid feature branch names', () => {
      expect(validateBranchName('feature/user-login')).toEqual({
        valid: true
      })
    })

    it('should reject feature branches with uppercase', () => {
      const result = validateBranchName('feature/UserLogin')
      expect(result.valid).toBe(false)
      expect(result.error).toContain('格式错误')
    })

    it('should reject feature branches with spaces', () => {
      const result = validateBranchName('feature/user login')
      expect(result.valid).toBe(false)
    })
  })

  describe('Hotfix branches', () => {
    it('should accept valid hotfix branch names', () => {
      expect(validateBranchName('hotfix/fix-payment')).toEqual({
        valid: true
      })
    })
  })

  describe('Protected branches', () => {
    it('should accept main branch', () => {
      expect(validateBranchName('main')).toEqual({ valid: true })
    })

    it('should accept develop branch', () => {
      expect(validateBranchName('develop')).toEqual({ valid: true })
    })
  })
})
```

### 属性测试策略

#### 属性测试配置

每个属性测试运行 **100 次迭代**，使用随机生成的输入数据。

#### 属性测试示例

**Property 1: Commit Message 格式一致性测试**：

```typescript
import fc from 'fast-check'

describe('Property Tests: Commit Message Validation', () => {
  /**
   * Feature: git-commit-enforcement, Property 1
   * For any commit message that doesn't follow conventional commit format,
   * the validation must reject it and return a clear error message
   */
  it('should reject all invalid commit messages', () => {
    fc.assert(
      fc.property(fc.string({ minLength: 1, maxLength: 200 }), (message) => {
        // Skip valid messages
        if (
          /^(feat|fix|docs|style|refactor|perf|test|chore|revert)(\(.+\))?: .{10,100}$/.test(
            message
          )
        ) {
          return true
        }

        const result = validateCommitMessage(message)

        // Must be rejected
        expect(result.valid).toBe(false)
        // Must have error message
        expect(result.error).toBeDefined()
        expect(result.error.length).toBeGreaterThan(0)
        // Must have suggestion
        expect(result.suggestion).toBeDefined()

        return true
      }),
      { numRuns: 100 }
    )
  })
})
```

**Property 3: 格式化幂等性测试**：

```typescript
describe('Property Tests: Code Formatting', () => {
  /**
   * Feature: git-commit-enforcement, Property 3
   * For any code file, formatting it twice should produce the same result
   */
  it('should be idempotent when formatting code', () => {
    fc.assert(
      fc.property(fc.string({ minLength: 10, maxLength: 1000 }), (code) => {
        const formatted1 = formatCode(code)
        const formatted2 = formatCode(formatted1)

        expect(formatted1).toEqual(formatted2)

        return true
      }),
      { numRuns: 100 }
    )
  })
})
```

**Property 7: Tag 版本号单调递增测试**：

```typescript
describe('Property Tests: Tag Version Validation', () => {
  /**
   * Feature: git-commit-enforcement, Property 7
   * For any new tag, its version must be greater than the latest existing tag
   */
  it('should enforce monotonically increasing version numbers', () => {
    fc.assert(
      fc.property(
        fc.record({
          major: fc.nat(10),
          minor: fc.nat(20),
          patch: fc.nat(50)
        }),
        fc.record({
          major: fc.nat(10),
          minor: fc.nat(20),
          patch: fc.nat(50)
        }),
        (existingVersion, newVersion) => {
          const existingTag = `v${existingVersion.major}.${existingVersion.minor}.${existingVersion.patch}`
          const newTag = `v${newVersion.major}.${newVersion.minor}.${newVersion.patch}`

          const comparison = compareVersions(newTag, existingTag)
          const result = checkTagVersion(newTag, existingTag)

          if (comparison > 0) {
            // New version is greater, should be allowed
            expect(result.allowed).toBe(true)
          } else {
            // New version is not greater, should be rejected
            expect(result.allowed).toBe(false)
            expect(result.reason).toContain('必须大于')
          }

          return true
        }
      ),
      { numRuns: 100 }
    )
  })
})
```

### 集成测试

#### Git 操作模拟

使用临时 Git 仓库进行集成测试：

```typescript
describe('Integration Tests: Git Hooks', () => {
  let tempRepo: string

  beforeEach(() => {
    tempRepo = createTempGitRepo()
    installHooks(tempRepo)
  })

  afterEach(() => {
    cleanupTempRepo(tempRepo)
  })

  it('should prevent direct commit to main branch', () => {
    checkoutBranch(tempRepo, 'main')
    createFile(tempRepo, 'test.txt', 'content')

    const result = attemptCommit(tempRepo, 'test commit')

    expect(result.success).toBe(false)
    expect(result.error).toContain('禁止直接在 main 分支提交')
  })

  it('should allow commit on feature branch', () => {
    checkoutBranch(tempRepo, 'feature/test')
    createFile(tempRepo, 'test.txt', 'content')

    const result = attemptCommit(tempRepo, 'feat: add test file')

    expect(result.success).toBe(true)
  })
})
```

### 性能测试

验证检查性能符合要求：

```typescript
describe('Performance Tests', () => {
  it('should complete all checks within 5 seconds for 50 files', () => {
    const files = generateTestFiles(50)

    const startTime = Date.now()
    const result = runAllChecks(files)
    const endTime = Date.now()

    const executionTime = endTime - startTime

    expect(executionTime).toBeLessThan(5000)
    expect(result.executionTime).toBeLessThan(5000)
  })
})
```

### 测试覆盖率目标

- **行覆盖率**：≥ 80%
- **分支覆盖率**：≥ 80%
- **函数覆盖率**：≥ 80%
- **语句覆盖率**：≥ 80%

### 持续测试

在开发过程中：

```bash
# 运行所有测试
npm test

# 监听模式（开发时）
npm test -- --watch

# 生成覆盖率报告
npm test -- --coverage

# 只运行属性测试
npm test -- --testNamePattern="Property Tests"
```

### 测试标记规范

每个属性测试必须包含注释标记：

```typescript
/**
 * Feature: git-commit-enforcement, Property {number}: {property description}
 * Validates: Requirements {requirement numbers}
 */
```

这确保了测试与设计文档中的属性和需求的可追溯性。
