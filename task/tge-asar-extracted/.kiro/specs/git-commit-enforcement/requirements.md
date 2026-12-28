# Requirements Document

## Introduction

为小团队项目建立一套基于 Git Hooks 的提交规范约束系统，通过技术手段强制执行 GitFlow 工作流程和提交规范，确保代码质量和流程合规性。

## Glossary

- **Git_Hooks**: Git 提供的钩子机制,在特定 Git 操作前后自动执行脚本
- **Commit_Message**: Git 提交时的描述信息
- **Husky**: 流行的 Git Hooks 管理工具
- **Commitlint**: 用于校验 commit message 格式的工具
- **Lint_Staged**: 对暂存区文件执行 linter 的工具
- **Branch_Protection**: 分支保护规则,限制特定分支的操作
- **Pre_Commit_Hook**: 在 git commit 执行前触发的钩子
- **Commit_Msg_Hook**: 在提交信息写入后、提交完成前触发的钩子
- **Pre_Push_Hook**: 在 git push 执行前触发的钩子

## Requirements

### Requirement 1: Commit Message 格式约束

**User Story:** 作为团队成员,我希望所有提交信息都遵循统一格式,以便快速理解每次提交的目的和影响范围。

#### Acceptance Criteria

1. WHEN 开发者执行 git commit THEN THE Commit_Msg_Hook SHALL 验证提交信息格式是否符合约定式提交规范
2. WHEN 提交信息格式不符合规范 THEN THE System SHALL 拒绝提交并显示清晰的错误提示和正确示例
3. THE Commit_Message SHALL 遵循格式: `<type>(<scope>): <subject>`
4. THE System SHALL 支持以下 type 类型: feat, fix, docs, style, refactor, perf, test, chore, revert
5. THE System SHALL 要求 subject 长度在 10-100 个字符之间
6. WHEN 提交类型为 feat 或 fix THEN THE System SHALL 允许在 footer 中添加 BREAKING CHANGE 标记
7. THE System SHALL 支持中文和英文提交信息

### Requirement 2: 代码质量检查

**User Story:** 作为团队 Lead,我希望在代码提交前自动执行代码检查,防止不符合规范的代码进入仓库。

#### Acceptance Criteria

1. WHEN 开发者执行 git commit THEN THE Pre_Commit_Hook SHALL 对暂存区的文件执行 ESLint 检查
2. WHEN 开发者执行 git commit THEN THE Pre_Commit_Hook SHALL 对暂存区的文件执行 Prettier 格式化
3. WHEN 开发者执行 git commit THEN THE Pre_Commit_Hook SHALL 对暂存区的 TypeScript 文件执行类型检查
4. WHEN 代码检查失败 THEN THE System SHALL 阻止提交并显示具体错误信息
5. THE System SHALL 只检查暂存区的文件,不影响未暂存的文件
6. THE System SHALL 在检查通过后自动将格式化后的文件添加到暂存区

### Requirement 3: 分支命名规范约束

**User Story:** 作为团队成员,我希望系统能强制执行分支命名规范,避免分支命名混乱。

#### Acceptance Criteria

1. WHEN 开发者创建新分支 THEN THE System SHALL 验证分支名称是否符合命名规范
2. THE System SHALL 要求 feature 分支命名格式为: `feature/功能描述`
3. THE System SHALL 要求 hotfix 分支命名格式为: `hotfix/问题描述`
4. THE System SHALL 禁止直接在 main 分支上提交代码
5. THE System SHALL 禁止直接在 develop 分支上提交代码(除非是合并操作)
6. WHEN 分支名称不符合规范 THEN THE System SHALL 在 push 前拒绝并提示正确的命名格式

### Requirement 4: 分支保护规则

**User Story:** 作为架构负责人,我希望保护关键分支不被误操作,确保生产环境安全。

#### Acceptance Criteria

1. WHEN 开发者尝试直接 push 到 main 分支 THEN THE Pre_Push_Hook SHALL 拒绝操作并提示必须通过 PR 或合并流程
2. WHEN 开发者尝试 force push 到 main 或 develop 分支 THEN THE System SHALL 拒绝操作
3. WHEN 开发者尝试删除 main 或 develop 分支 THEN THE System SHALL 拒绝操作
4. THE System SHALL 允许 hotfix 分支合并到 main 分支
5. THE System SHALL 在 push 前检查当前分支是否已经从最新的 develop 或 main 拉取更新

### Requirement 5: Hotfix 流程约束

**User Story:** 作为开发者,我希望系统能提醒我 hotfix 必须同时合并到 main 和 develop,避免遗漏。

#### Acceptance Criteria

1. WHEN hotfix 分支合并到 main 后 THEN THE System SHALL 检查该 hotfix 是否也已合并到 develop
2. WHEN hotfix 只合并到 main 未合并到 develop THEN THE System SHALL 在下次 push 时发出警告提示
3. THE System SHALL 维护一个 hotfix 追踪记录,记录哪些 hotfix 已合并到哪些分支
4. WHEN 开发者尝试删除已合并的 hotfix 分支 THEN THE System SHALL 检查是否已同时合并到 main 和 develop

### Requirement 6: 版本号和 Tag 约束

**User Story:** 作为发布管理员,我希望系统能强制执行版本号规范和 tag 创建规则。

#### Acceptance Criteria

1. WHEN 开发者在 main 分支创建 tag THEN THE System SHALL 验证 tag 名称是否符合语义化版本规范
2. THE System SHALL 要求 tag 格式为: `v主版本.次版本.修订号` (例如: v1.2.3)
3. WHEN tag 名称不符合规范 THEN THE System SHALL 拒绝创建并提示正确格式
4. THE System SHALL 禁止在非 main 分支创建版本 tag
5. WHEN 创建 tag 时 THEN THE System SHALL 要求必须包含 tag message
6. THE System SHALL 检查新 tag 版本号是否大于最新的 tag 版本号

### Requirement 7: 提交前自动化任务

**User Story:** 作为开发者,我希望在提交前自动执行一些必要的任务,减少手动操作。

#### Acceptance Criteria

1. WHEN 开发者执行 git commit THEN THE Pre_Commit_Hook SHALL 自动运行 Prettier 格式化代码
2. WHEN 开发者执行 git commit THEN THE Pre_Commit_Hook SHALL 自动修复可自动修复的 ESLint 错误
3. THE System SHALL 在提交前自动更新 package.json 中的版本号(如果需要)
4. THE System SHALL 在提交前检查是否有未解决的 merge conflict 标记
5. THE System SHALL 在提交前检查是否有 console.log 或 debugger 语句(可配置)

### Requirement 8: 配置和自定义

**User Story:** 作为团队 Lead,我希望能够灵活配置规范约束规则,适应团队的实际需求。

#### Acceptance Criteria

1. THE System SHALL 提供配置文件允许自定义 commit message 规则
2. THE System SHALL 提供配置文件允许自定义分支命名规则
3. THE System SHALL 允许配置哪些文件类型需要执行代码检查
4. THE System SHALL 允许配置是否启用某些检查规则
5. THE System SHALL 提供配置文件允许设置检查的严格程度(警告/错误)
6. THE System SHALL 支持通过环境变量临时跳过某些检查(仅用于紧急情况)

### Requirement 9: 错误提示和帮助信息

**User Story:** 作为新加入的团队成员,我希望在违反规范时能看到清晰的错误提示和修复建议。

#### Acceptance Criteria

1. WHEN 任何检查失败 THEN THE System SHALL 显示清晰的错误信息说明失败原因
2. WHEN 检查失败 THEN THE System SHALL 提供正确的示例和修复建议
3. THE System SHALL 提供命令行工具显示所有规范约束的帮助文档
4. THE System SHALL 在错误信息中包含相关文档链接
5. WHEN commit message 格式错误 THEN THE System SHALL 显示正确的格式模板

### Requirement 10: 性能和用户体验

**User Story:** 作为开发者,我希望规范检查不会显著影响我的开发效率。

#### Acceptance Criteria

1. THE Pre_Commit_Hook SHALL 在 5 秒内完成所有检查(对于少于 50 个文件的提交)
2. THE System SHALL 只检查发生变更的文件,不检查整个项目
3. THE System SHALL 支持并行执行多个检查任务以提高速度
4. THE System SHALL 提供进度提示,让开发者知道检查正在进行
5. WHEN 检查耗时较长 THEN THE System SHALL 显示正在检查的文件名称
