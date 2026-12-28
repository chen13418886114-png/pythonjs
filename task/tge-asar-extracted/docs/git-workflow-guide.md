# Git 提交规范操作指南

本文档详细说明在 Git Commit Enforcement System 约束下，如何正确进行各种 Git 操作。

## 目录

- [项目分支和环境策略](#项目分支和环境策略)
- [Git 基础命令详解](#git-基础命令详解)
- [日常开发流程](#日常开发流程)
- [Commit Message 规范](#commit-message-规范)
- [分支管理](#分支管理)
- [完整发布流程](#完整发布流程)
- [Hotfix 流程](#hotfix-流程)
- [版本发布流程](#版本发布流程)
- [团队协作场景](#团队协作场景)
- [常见问题处理](#常见问题处理)
- [Git 最佳实践](#git-最佳实践)

---

## 项目初始化和分支创建

### 场景：从零开始建立分支结构

当你的项目刚开始时，通常只有一个 `main` 分支。以下是建立完整分支结构的步骤。

#### 方法1：从 main 创建 develop 分支（推荐）

```bash
# 1. 确保你在 main 分支上
git checkout main

# 2. 确保 main 分支是最新的
git pull origin main

# 3. 从 main 创建 develop 分支
git checkout -b develop

# 此时 develop 分支包含了 main 的所有代码
# 不需要"复制"代码，Git 会自动处理

# 4. 推送 develop 分支到远程
git push -u origin develop

# 5. 查看所有分支
git branch -a
# * develop
#   main
#   remotes/origin/main
#   remotes/origin/develop
```

**说明**：

- `git checkout -b develop` 会基于当前分支（main）创建新分支
- 新分支会自动包含当前分支的所有代码和历史
- 不需要手动复制文件，Git 会自动处理

#### 方法2：从特定提交创建分支

```bash
# 如果你想从 main 的某个特定提交创建 develop
git checkout -b develop abc123

# 或者从某个标签创建
git checkout -b develop v1.0.0
```

#### 方法3：创建空的新分支（不推荐）

```bash
# 创建一个没有历史的新分支（很少使用）
git checkout --orphan develop
git rm -rf .
# 然后添加新文件...
```

### 完整的项目初始化流程

假设你的项目刚开始，只有 main 分支，以下是建立完整分支结构的步骤：

```bash
# ========== 步骤1：检查当前状态 ==========

# 1. 查看当前分支
git branch
# * main

# 2. 查看远程分支
git branch -r
# origin/main

# 3. 查看当前代码状态
git status
# On branch main
# Your branch is up to date with 'origin/main'.
# nothing to commit, working tree clean

# ========== 步骤2：创建 develop 分支 ==========

# 4. 确保在 main 分支
git checkout main

# 5. 拉取最新代码
git pull origin main

# 6. 从 main 创建 develop 分支
git checkout -b develop

# 7. 推送 develop 到远程
git push -u origin develop

# 8. 验证分支创建成功
git branch -a
# * develop
#   main
#   remotes/origin/main
#   remotes/origin/develop

# ========== 步骤3：设置 develop 为默认开发分支 ==========

# 9. 在 GitHub/GitLab 上设置 develop 为默认分支（可选）
# 访问仓库设置 → Branches → Default branch → 选择 develop

# ========== 步骤4：创建第一个功能分支 ==========

# 10. 从 develop 创建功能分支
git checkout develop
git checkout -b feature/initial-setup

# 11. 进行开发
# 编辑文件...
git add .
git commit -m "feat(setup): initial project setup"

# 12. 推送功能分支
git push -u origin feature/initial-setup

# ========== 步骤5：合并到 develop ==========

# 13. 切换回 develop
git checkout develop

# 14. 合并功能分支
git merge feature/initial-setup --no-ff

# 15. 推送 develop
git push origin develop

# 16. 删除功能分支
git branch -d feature/initial-setup
git push origin --delete feature/initial-setup

# ========== 完成！现在你有了完整的分支结构 ==========

git branch -a
# * develop
#   main
#   remotes/origin/main
#   remotes/origin/develop
```

### 团队协作：其他成员如何获取新分支

当你创建了 develop 分支后，其他团队成员需要获取这个分支：

```bash
# ========== 团队成员A的操作 ==========

# 1. 获取远程分支信息
git fetch origin

# 2. 查看所有分支（包括远程）
git branch -a
#   main
#   remotes/origin/main
#   remotes/origin/develop  ← 新的远程分支

# 3. 检出远程的 develop 分支到本地
git checkout -b develop origin/develop

# 或者使用更简单的命令（Git 2.23+）
git switch develop

# 4. 验证当前分支
git branch
# * develop
#   main

# 5. 开始开发
git checkout -b feature/my-feature
```

### 常见问题解答

#### Q1: 为什么不需要"复制"代码？

**A**: Git 是版本控制系统，不是文件管理器。当你创建新分支时：

- Git 只是创建了一个新的指针，指向当前提交
- 所有文件和历史都是共享的
- 只有当你在新分支上做修改时，才会产生差异

```bash
# 创建分支前
main: A -- B -- C (HEAD)

# 创建 develop 分支后
main:    A -- B -- C
                   ↑
develop:           C (HEAD)

# 在 develop 上提交后
main:    A -- B -- C
                   ↑
develop:           C -- D (HEAD)
```

#### Q2: 如果我想让 develop 和 main 完全独立怎么办？

**A**: 通常不需要这样做，但如果确实需要：

```bash
# 创建没有历史的新分支
git checkout --orphan develop
git rm -rf .

# 添加新文件
echo "# Develop Branch" > README.md
git add README.md
git commit -m "feat: initialize develop branch"

# 推送
git push -u origin develop
```

#### Q3: 我已经在 main 上开发了，现在想创建 develop，怎么办？

**A**: 直接从 main 创建 develop 即可：

```bash
# 1. 确保 main 的所有改动都已提交
git checkout main
git status  # 确保 working tree clean

# 2. 创建 develop 分支
git checkout -b develop

# 3. 推送到远程
git push -u origin develop

# 4. 以后的开发都在 develop 或 feature 分支进行
# main 分支只用于生产发布
```

#### Q4: 如何保护 main 和 develop 分支？

**A**: 在 GitHub/GitLab 上设置分支保护规则：

**GitHub 设置**：

1. 进入仓库 Settings → Branches
2. 点击 "Add rule"
3. Branch name pattern: `main` 或 `develop`
4. 勾选以下选项：
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging
   - ✅ Include administrators
5. 保存规则

**GitLab 设置**：

1. 进入仓库 Settings → Repository → Protected Branches
2. 选择分支：`main` 或 `develop`
3. 设置权限：
   - Allowed to merge: Maintainers
   - Allowed to push: No one
4. 保存

### 分支结构最佳实践

#### 推荐的分支结构

```
main (生产环境)
  ↑
  └── release/* (测试环境)
        ↑
        └── develop (开发环境)
              ↑
              ├── feature/* (功能开发)
              ├── bugfix/* (bug 修复)
              └── hotfix/* (紧急修复，也可以从 main 创建)
```

#### 分支创建规则

```bash
# 从 main 创建
git checkout main
git checkout -b develop          # 创建开发分支
git checkout -b hotfix/xxx       # 创建紧急修复分支

# 从 develop 创建
git checkout develop
git checkout -b feature/xxx      # 创建功能分支
git checkout -b bugfix/xxx       # 创建 bug 修复分支
git checkout -b release/v1.0.0   # 创建发布分支

# 从 release 创建（很少）
git checkout release/v1.0.0
git checkout -b bugfix/xxx       # 修复测试环境发现的问题
```

### 实战示例：新项目初始化

```bash
# ========== 场景：你刚创建了一个新项目 ==========

# 1. 初始化 Git 仓库
git init

# 2. 创建初始文件
echo "# My Project" > README.md
echo "node_modules/" > .gitignore

# 3. 首次提交到 main
git add .
git commit -m "chore: initial commit"

# 4. 添加远程仓库
git remote add origin https://github.com/username/repo.git

# 5. 推送 main 分支
git branch -M main
git push -u origin main

# ========== 现在建立分支结构 ==========

# 6. 创建 develop 分支
git checkout -b develop
git push -u origin develop

# 7. 创建第一个功能分支
git checkout -b feature/project-setup

# 8. 添加项目基础文件
# 创建 package.json, tsconfig.json 等
npm init -y
npm install typescript --save-dev

git add .
git commit -m "feat(setup): add project configuration"

# 9. 推送功能分支
git push -u origin feature/project-setup

# 10. 合并到 develop
git checkout develop
git merge feature/project-setup --no-ff
git push origin develop

# 11. 删除功能分支
git branch -d feature/project-setup
git push origin --delete feature/project-setup

# ========== 完成！项目结构建立完毕 ==========

# 查看分支结构
git log --graph --oneline --all

# * abc123 (HEAD -> develop, origin/develop) Merge branch 'feature/project-setup'
# |\
# | * def456 feat(setup): add project configuration
# |/
# * ghi789 (origin/main, main) chore: initial commit
```

### 图解：分支创建过程

```
初始状态（只有 main）：
main: A -- B -- C (HEAD)

创建 develop 分支：
main:    A -- B -- C
                   ↑
develop:           C (HEAD)

从 develop 创建 feature 分支：
main:    A -- B -- C
                   ↑
develop:           C
                   ↑
feature:           C (HEAD)

在 feature 上开发：
main:    A -- B -- C
                   ↑
develop:           C
                   ↑
feature:           C -- D -- E (HEAD)

合并 feature 到 develop：
main:    A -- B -- C
                   ↑
develop:           C ----------- F (HEAD)
                   ↑            ↗
feature:           C -- D -- E

删除 feature 分支：
main:    A -- B -- C
                   ↑
develop:           C ----------- F (HEAD)
                        ↖     ↗
                          D-E
```

---

## 项目分支和环境策略

### 分支与环境对应关系

本项目采用 Git Flow 工作流，不同分支对应不同的部署环境：

```
┌─────────────────────────────────────────────────────────────┐
│                     分支和环境架构图                          │
└─────────────────────────────────────────────────────────────┘

feature/*          →  本地开发环境
    ↓ merge
develop           →  开发环境 (Development)
    ↓ merge
release/*         →  测试环境 (Testing/Staging)
    ↓ merge
main              →  生产环境 (Production)
    ↓ tag
v1.0.0, v1.1.0... →  版本标记
```

### 环境详细说明

#### 1. 本地开发环境 (Local Development)

**对应分支**：`feature/*`、`bugfix/*`

**用途**：

- 开发人员本地开发和调试
- 单元测试
- 功能验证

**访问方式**：

```bash
# 启动本地开发服务器
npm run dev
# 访问：http://localhost:4004
```

**特点**：

- 使用本地数据库
- 热重载（Hot Reload）
- 开发者工具启用
- 详细的错误日志

#### 2. 开发环境 (Development)

**对应分支**：`develop`

**用途**：

- 集成测试
- 功能联调
- 团队内部演示
- 持续集成（CI）测试

**部署方式**：

```bash
# 自动部署（推送到 develop 分支时触发）
git push origin develop

# 或手动部署
npm run deploy:dev
```

**访问地址**：

- URL: `https://dev.tgebrowser.com`
- 数据库: 开发数据库
- API: 开发环境 API

**特点**：

- 自动部署
- 使用测试数据
- 允许频繁更新
- 可能不稳定

#### 3. 测试环境 (Testing/Staging)

**对应分支**：`release/*`

**用途**：

- QA 测试
- 性能测试
- 安全测试
- 用户验收测试（UAT）
- 预发布验证

**部署方式**：

```bash
# 创建 release 分支时自动部署
git checkout -b release/v1.2.0
git push -u origin release/v1.2.0

# 或手动部署
npm run deploy:staging
```

**访问地址**：

- URL: `https://staging.tgebrowser.com`
- 数据库: 测试数据库（生产数据副本）
- API: 测试环境 API

**特点**：

- 与生产环境配置相同
- 使用生产数据的副本
- 严格的测试流程
- 相对稳定

#### 4. 生产环境 (Production)

**对应分支**：`main`

**用途**：

- 正式对外服务
- 真实用户访问

**部署方式**：

```bash
# 合并到 main 并打标签时自动部署
git checkout main
git merge release/v1.2.0 --no-ff
git tag -a v1.2.0 -m "Release v1.2.0"
git push origin main --tags

# 或手动部署
npm run deploy:prod
```

**访问地址**：

- URL: `https://www.tgebrowser.com`
- 数据库: 生产数据库
- API: 生产环境 API

**特点**：

- 高可用性
- 严格的发布流程
- 完整的监控和告警
- 回滚机制

### 环境配置文件

```
项目根目录/
├── .env.local              # 本地开发环境
├── .env.development        # 开发环境
├── .env.staging           # 测试环境
└── .env.production        # 生产环境
```

**示例配置**：

```bash
# .env.local
NODE_ENV=development
DATABASE_URL=postgresql://localhost:5432/tgebrowser_dev
API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_URL=http://localhost:4004

# .env.development
NODE_ENV=development
DATABASE_URL=postgresql://dev-db.example.com:5432/tgebrowser_dev
API_URL=https://api-dev.tgebrowser.com
NEXT_PUBLIC_APP_URL=https://dev.tgebrowser.com

# .env.staging
NODE_ENV=production
DATABASE_URL=postgresql://staging-db.example.com:5432/tgebrowser_staging
API_URL=https://api-staging.tgebrowser.com
NEXT_PUBLIC_APP_URL=https://staging.tgebrowser.com

# .env.production
NODE_ENV=production
DATABASE_URL=postgresql://prod-db.example.com:5432/tgebrowser_prod
API_URL=https://api.tgebrowser.com
NEXT_PUBLIC_APP_URL=https://www.tgebrowser.com
```

### CI/CD 流程

```yaml
# .github/workflows/deploy.yml 示例

name: Deploy

on:
  push:
    branches:
      - develop # 推送到 develop 触发开发环境部署
      - release/* # 推送到 release 触发测试环境部署
      - main # 推送到 main 触发生产环境部署

jobs:
  deploy-dev:
    if: github.ref == 'refs/heads/develop'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Development
        run: |
          echo "Deploying to dev.tgebrowser.com"
          # 部署脚本

  deploy-staging:
    if: startsWith(github.ref, 'refs/heads/release/')
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Staging
        run: |
          echo "Deploying to staging.tgebrowser.com"
          # 部署脚本

  deploy-prod:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Production
        run: |
          echo "Deploying to www.tgebrowser.com"
          # 部署脚本
```

---

## 完整发布流程

### 从开发到生产的完整流程

```
┌──────────────────────────────────────────────────────────────┐
│                    完整发布流程图                              │
└──────────────────────────────────────────────────────────────┘

第1周：功能开发
  feature/user-login (本地)
       ↓ 开发完成
  develop (开发环境)
       ↓ 集成测试通过

第2周：测试阶段
  release/v1.2.0 (测试环境)
       ↓ QA 测试
       ↓ Bug 修复
       ↓ 回归测试
       ↓ UAT 验收

第3周：生产发布
  main (生产环境)
       ↓ 打标签
  v1.2.0
       ↓ 监控
  稳定运行
```

### 阶段一：功能开发（第1-2周）

#### 1.1 创建功能分支

```bash
# 开发者：张三
# 任务：开发用户登录功能

# 1. 从 develop 创建功能分支
git checkout develop
git pull origin develop
git checkout -b feature/user-login

# 2. 查看当前分支
git branch
# * feature/user-login
#   develop
#   main
```

#### 1.2 本地开发

```bash
# 3. 启动本地开发环境
npm run dev
# 访问 http://localhost:4004

# 4. 开发功能（第1天）
# 编辑 src/components/LoginForm.tsx
git add src/components/LoginForm.tsx
git commit -m "feat(auth): add login form component"

# 5. 继续开发（第2天）
# 编辑 src/api/auth.ts
git add src/api/auth.ts
git commit -m "feat(auth): add authentication API"

# 6. 添加测试（第3天）
# 编辑 src/components/__tests__/LoginForm.test.tsx
git add src/components/__tests__/LoginForm.test.tsx
git commit -m "test(auth): add login form tests"

# 7. 运行本地测试
npm run test
npm run lint
npm run typecheck
```

#### 1.3 推送到远程

```bash
# 8. 首次推送功能分支
git push -u origin feature/user-login

# 9. 后续推送
git add .
git commit -m "feat(auth): add password validation"
git push
```

#### 1.4 合并到 develop（部署到开发环境）

```bash
# 10. 功能开发完成，准备合并
git checkout develop
git pull origin develop

# 11. 合并功能分支
git merge feature/user-login --no-ff -m "feat(auth): merge user login feature

Features:
- Login form component
- Authentication API
- Form validation
- Unit tests

Closes #123"

# 12. 推送到 develop（自动触发开发环境部署）
git push origin develop

# 🚀 CI/CD 自动部署到开发环境
# 部署地址：https://dev.tgebrowser.com
# 部署时间：约 5-10 分钟

# 13. 删除功能分支
git branch -d feature/user-login
git push origin --delete feature/user-login
```

#### 1.5 开发环境验证

```bash
# 14. 等待部署完成
# 查看部署状态：GitHub Actions / GitLab CI

# 15. 访问开发环境测试
# URL: https://dev.tgebrowser.com
# 测试登录功能
# 检查日志和错误

# 16. 如果发现问题，创建 bugfix 分支
git checkout develop
git checkout -b bugfix/fix-login-validation
# 修复问题...
git add .
git commit -m "fix(auth): correct login validation logic"
git push -u origin bugfix/fix-login-validation

# 17. 合并 bugfix
git checkout develop
git merge bugfix/fix-login-validation --no-ff
git push origin develop
```

### 阶段二：集成测试（第2周）

#### 2.1 多个功能集成

```bash
# 场景：多个开发者的功能都合并到 develop

# 开发者A：用户登录功能 ✅
# 开发者B：用户注册功能 ✅
# 开发者C：密码重置功能 ✅

# develop 分支现在包含所有新功能
# 开发环境自动部署最新代码
```

#### 2.2 集成测试

```bash
# 测试团队在开发环境进行测试
# URL: https://dev.tgebrowser.com

# 测试内容：
# - 功能测试
# - 集成测试
# - 接口测试
# - 兼容性测试

# 发现问题后，开发者修复并推送到 develop
```

### 阶段三：准备发布（第3周）

#### 3.1 创建 Release 分支（部署到测试环境）

```bash
# 项目经理决定发布 v1.2.0 版本

# 1. 从 develop 创建 release 分支
git checkout develop
git pull origin develop
git checkout -b release/v1.2.0

# 2. 更新版本号
# 编辑 package.json
{
  "version": "1.2.0"
}

git add package.json
git commit -m "chore(release): bump version to 1.2.0"

# 3. 推送 release 分支（自动触发测试环境部署）
git push -u origin release/v1.2.0

# 🚀 CI/CD 自动部署到测试环境
# 部署地址：https://staging.tgebrowser.com
# 部署时间：约 10-15 分钟
```

#### 3.2 测试环境验证

```bash
# 4. QA 团队在测试环境进行全面测试
# URL: https://staging.tgebrowser.com

# 测试清单：
# ✅ 功能测试
# ✅ 性能测试
# ✅ 安全测试
# ✅ 兼容性测试
# ✅ 回归测试
# ✅ 用户验收测试（UAT）
```

#### 3.3 修复测试环境发现的问题

```bash
# 5. 如果发现问题，在 release 分支上修复
git checkout release/v1.2.0

# 6. 修复 bug
# 编辑文件...
git add .
git commit -m "fix(auth): resolve login timeout issue in staging"

# 7. 推送（自动重新部署测试环境）
git push

# 8. 同步修复到 develop
git checkout develop
git merge release/v1.2.0 --no-ff
git push origin develop

# 9. 重复测试，直到所有问题解决
```

#### 3.4 最终验收

```bash
# 10. 所有测试通过，准备发布到生产环境

# 验收清单：
# ✅ 所有功能正常
# ✅ 性能达标
# ✅ 无严重 bug
# ✅ 文档已更新
# ✅ 数据库迁移脚本准备好
# ✅ 回滚方案准备好
```

### 阶段四：生产发布（第3周末）

#### 4.1 发布前准备

```bash
# 1. 通知团队准备发布
# 发送邮件/消息：
# "v1.2.0 版本将于今天 20:00 发布到生产环境"

# 2. 备份生产数据库
# 运行备份脚本
./scripts/backup-production-db.sh

# 3. 准备回滚方案
# 记录当前生产版本
git describe --tags
# v1.1.0

# 4. 检查监控系统
# 确保监控和告警正常工作
```

#### 4.2 合并到 main（部署到生产环境）

```bash
# 5. 合并 release 到 main
git checkout main
git pull origin main
git merge release/v1.2.0 --no-ff -m "chore(release): release version 1.2.0

Release Notes:
- User authentication system
- Password reset functionality
- Profile management
- Performance improvements
- Bug fixes

Breaking Changes:
- None

Migration:
- Run database migration: npm run migrate:prod

Rollback:
- git checkout v1.1.0
- npm run deploy:prod"

# 6. 创建版本标签
git tag -a v1.2.0 -m "Release v1.2.0

Features:
- User login and registration
- Password reset
- Profile management

Improvements:
- 30% faster page load
- Better error handling

Bug Fixes:
- Fixed payment timeout issue
- Resolved session expiration bug

Contributors:
- 张三 (@zhangsan)
- 李四 (@lisi)
- 王五 (@wangwu)"

# 7. 推送到远程（自动触发生产环境部署）
git push origin main --tags

# 🚀 CI/CD 自动部署到生产环境
# 部署地址：https://www.tgebrowser.com
# 部署时间：约 15-20 分钟
# 部署策略：蓝绿部署/滚动更新
```

#### 4.3 生产环境验证

```bash
# 8. 监控部署过程
# 查看 CI/CD 日志
# 查看服务器日志
# 查看应用监控面板

# 9. 冒烟测试（Smoke Test）
# 访问 https://www.tgebrowser.com
# 测试关键功能：
# ✅ 首页加载
# ✅ 用户登录
# ✅ 核心功能
# ✅ 支付流程

# 10. 监控关键指标
# - 错误率
# - 响应时间
# - CPU/内存使用率
# - 数据库连接数
# - 用户活跃度
```

#### 4.4 发布后操作

```bash
# 11. 合并 main 到 develop（保持同步）
git checkout develop
git merge main --no-ff
git push origin develop

# 12. 删除 release 分支
git branch -d release/v1.2.0
git push origin --delete release/v1.2.0

# 13. 发布公告
# - 更新 CHANGELOG.md
# - 发布 Release Notes
# - 通知用户

# 14. 持续监控（24-48小时）
# 关注：
# - 错误日志
# - 用户反馈
# - 性能指标
# - 业务指标
```

### 阶段五：发布后监控和维护

#### 5.1 监控指标

```bash
# 关键指标监控（前24小时）

# 1. 技术指标
# - 错误率：< 0.1%
# - 响应时间：< 200ms
# - 可用性：> 99.9%
# - CPU 使用率：< 70%
# - 内存使用率：< 80%

# 2. 业务指标
# - 登录成功率：> 98%
# - 注册转化率：监控变化
# - 支付成功率：> 99%
# - 用户活跃度：监控变化

# 3. 用户反馈
# - 客服工单数量
# - 用户评分
# - 社交媒体反馈
```

#### 5.2 如果需要回滚

```bash
# 发现严重问题，需要回滚

# 方法1：回滚到上一个版本（快速）
git checkout main
git reset --hard v1.1.0
git push --force-with-lease origin main
# 触发自动部署

# 方法2：使用 revert（保留历史）
git checkout main
git revert -m 1 HEAD  # 撤销合并提交
git push origin main
# 触发自动部署

# 方法3：手动部署上一个版本
git checkout v1.1.0
npm run deploy:prod

# 回滚后：
# 1. 通知团队和用户
# 2. 分析问题原因
# 3. 在 develop 分支修复
# 4. 重新测试和发布
```

### 完整时间线示例

```
第1周（开发阶段）
├── 周一：创建 feature 分支，开始开发
├── 周二-周四：持续开发和提交
├── 周五：合并到 develop，部署到开发环境
└── 周末：开发环境测试

第2周（集成测试阶段）
├── 周一-周三：多个功能集成测试
├── 周四：修复集成问题
└── 周五：准备创建 release 分支

第3周（测试和发布阶段）
├── 周一：创建 release 分支，部署到测试环境
├── 周二-周四：QA 全面测试
├── 周五：最终验收
└── 周五晚上 20:00：发布到生产环境

第4周（监控和维护）
├── 周一：持续监控生产环境
├── 周二-周五：收集反馈，规划下一版本
└── 开始新的开发周期
```

### 发布检查清单

#### 发布前检查

```bash
# 代码质量
□ 所有测试通过
□ 代码审查完成
□ 无严重 bug
□ 性能测试通过
□ 安全扫描通过

# 文档
□ CHANGELOG 已更新
□ API 文档已更新
□ 用户文档已更新
□ 部署文档已更新

# 环境准备
□ 数据库备份完成
□ 配置文件已更新
□ 环境变量已设置
□ 依赖包已更新

# 团队协调
□ 团队成员已通知
□ 用户已通知（如需要）
□ 客服团队已准备
□ 运维团队已准备

# 回滚准备
□ 回滚方案已准备
□ 回滚脚本已测试
□ 回滚负责人已确定
```

#### 发布后检查

```bash
# 立即检查（发布后 1 小时内）
□ 部署成功确认
□ 冒烟测试通过
□ 关键功能正常
□ 错误日志正常
□ 监控指标正常

# 短期监控（发布后 24 小时内）
□ 错误率在正常范围
□ 性能指标稳定
□ 用户反馈正常
□ 业务指标正常

# 长期跟踪（发布后 1 周内）
□ 无重大问题报告
□ 用户满意度稳定
□ 业务指标达标
□ 技术债务记录
```

---

## Git 基础命令详解

### 查看状态和历史

#### git status - 查看工作区状态

```bash
# 查看当前工作区状态
git status

# 简洁模式
git status -s
```

**作用**：显示哪些文件被修改、添加或删除，哪些文件在暂存区。

**输出示例**：

```
On branch feature/user-login
Changes not staged for commit:
  modified:   src/auth/login.ts

Untracked files:
  src/auth/register.ts
```

#### git log - 查看提交历史

```bash
# 查看提交历史
git log

# 单行显示
git log --oneline

# 查看最近 5 条
git log -5

# 图形化显示分支
git log --graph --oneline --all

# 查看某个文件的历史
git log -- src/auth/login.ts

# 查看某个作者的提交
git log --author="张三"
```

**作用**：查看项目的提交历史，了解代码变更记录。

#### git diff - 查看差异

```bash
# 查看工作区和暂存区的差异
git diff

# 查看暂存区和最后一次提交的差异
git diff --staged

# 查看两个分支的差异
git diff main develop

# 查看某个文件的差异
git diff src/auth/login.ts

# 查看两个提交之间的差异
git diff abc123 def456
```

**作用**：对比不同版本之间的代码差异。

### 分支操作

#### git branch - 分支管理

```bash
# 查看所有本地分支
git branch

# 查看所有分支（包括远程）
git branch -a

# 查看远程分支
git branch -r

# 创建新分支（不切换）
git branch feature/new-feature

# 删除本地分支
git branch -d feature/old-feature

# 强制删除分支（有未合并的提交）
git branch -D feature/old-feature

# 重命名当前分支
git branch -m new-branch-name

# 查看分支的最后一次提交
git branch -v
```

**作用**：管理项目的分支，创建、删除、重命名分支。

#### git checkout - 切换分支/恢复文件

```bash
# 切换到已存在的分支
git checkout develop

# 创建并切换到新分支
git checkout -b feature/new-feature

# 基于远程分支创建本地分支
git checkout -b feature/new-feature origin/feature/new-feature

# 恢复工作区的文件（丢弃修改）
git checkout -- src/auth/login.ts

# 恢复所有文件
git checkout -- .

# 切换到上一个分支
git checkout -

# 切换到特定提交
git checkout abc123
```

**作用**：切换分支或恢复文件到之前的状态。

#### git switch - 切换分支（推荐）

```bash
# 切换到已存在的分支
git switch develop

# 创建并切换到新分支
git switch -c feature/new-feature

# 切换到上一个分支
git switch -

# 基于远程分支创建本地分支
git switch -c feature/new-feature origin/feature/new-feature
```

**作用**：Git 2.23+ 新命令，专门用于切换分支，比 checkout 更清晰。

### 暂存和提交

#### git add - 添加到暂存区

```bash
# 添加所有修改的文件
git add .

# 添加特定文件
git add src/auth/login.ts

# 添加多个文件
git add src/auth/login.ts src/auth/register.ts

# 添加某个目录下的所有文件
git add src/auth/

# 交互式添加（选择性添加）
git add -p

# 添加所有已跟踪的文件（不包括新文件）
git add -u
```

**作用**：将修改的文件添加到暂存区，准备提交。

#### git commit - 提交更改

```bash
# 提交暂存区的文件
git commit -m "feat(auth): add user login"

# 提交并跳过暂存区（自动 add 已跟踪的文件）
git commit -am "fix(auth): resolve login bug"

# 修改最后一次提交
git commit --amend -m "feat(auth): add user login and registration"

# 修改最后一次提交（不改 message）
git commit --amend --no-edit

# 空提交（用于触发 CI）
git commit --allow-empty -m "chore: trigger CI"
```

**作用**：将暂存区的更改提交到本地仓库。

#### git reset - 重置提交

```bash
# 撤销最后一次提交（保留修改）
git reset --soft HEAD~1

# 撤销最后一次提交（修改回到工作区）
git reset HEAD~1
# 或
git reset --mixed HEAD~1

# 撤销最后一次提交（丢弃所有修改）⚠️
git reset --hard HEAD~1

# 撤销暂存区的文件（不影响工作区）
git reset HEAD src/auth/login.ts

# 重置到特定提交
git reset --hard abc123

# 撤销最近 3 次提交
git reset --soft HEAD~3
```

**作用**：撤销提交或取消暂存。

**三种模式对比**：

- `--soft`：只移动 HEAD，保留暂存区和工作区
- `--mixed`（默认）：移动 HEAD，重置暂存区，保留工作区
- `--hard`：移动 HEAD，重置暂存区和工作区（危险！）

#### git revert - 安全地撤销提交

```bash
# 撤销某个提交（创建新提交）
git revert abc123

# 撤销最后一次提交
git revert HEAD

# 撤销多个提交
git revert abc123 def456

# 撤销但不自动提交
git revert -n abc123
```

**作用**：通过创建新提交来撤销之前的提交，保留历史记录。

**与 reset 的区别**：

- `reset`：删除历史（危险，不推荐用于已推送的提交）
- `revert`：保留历史，创建新提交（安全，推荐）

### 远程操作

#### git remote - 管理远程仓库

```bash
# 查看远程仓库
git remote

# 查看远程仓库详细信息
git remote -v

# 添加远程仓库
git remote add origin https://github.com/user/repo.git

# 删除远程仓库
git remote remove origin

# 重命名远程仓库
git remote rename origin upstream

# 修改远程仓库 URL
git remote set-url origin https://github.com/user/new-repo.git
```

**作用**：管理远程仓库的连接。

#### git fetch - 获取远程更新

```bash
# 获取所有远程分支的更新
git fetch

# 获取特定远程仓库的更新
git fetch origin

# 获取特定分支的更新
git fetch origin main

# 获取并删除远程已删除的分支
git fetch --prune
# 或简写
git fetch -p
```

**作用**：从远程仓库下载更新，但不合并到当前分支。

#### git pull - 拉取并合并

```bash
# 拉取当前分支的远程更新
git pull

# 拉取特定远程分支
git pull origin main

# 使用 rebase 方式拉取（保持线性历史）
git pull --rebase

# 拉取所有远程分支
git pull --all
```

**作用**：从远程仓库拉取更新并自动合并到当前分支。

**等价于**：

```bash
git fetch
git merge origin/current-branch
```

#### git push - 推送到远程

```bash
# 推送当前分支
git push

# 首次推送并设置上游分支
git push -u origin feature/new-feature

# 推送到特定远程分支
git push origin main

# 推送所有分支
git push --all

# 推送标签
git push --tags

# 推送特定标签
git push origin v1.0.0

# 删除远程分支
git push origin --delete feature/old-feature

# 强制推送（危险！）⚠️
git push -f origin feature/my-branch
# 更安全的强制推送
git push --force-with-lease origin feature/my-branch
```

**作用**：将本地提交推送到远程仓库。

### 合并操作

#### git merge - 合并分支

```bash
# 合并指定分支到当前分支
git merge feature/new-feature

# 禁用快进合并（保留分支历史）
git merge --no-ff feature/new-feature

# 只在可以快进时才合并
git merge --ff-only feature/new-feature

# 合并但不自动提交
git merge --no-commit feature/new-feature

# 放弃合并
git merge --abort

# 查看合并冲突
git diff --name-only --diff-filter=U
```

**作用**：将一个分支的更改合并到另一个分支。

**合并策略**：

- 快进合并（Fast-forward）：直接移动指针，不创建合并提交
- 非快进合并（--no-ff）：总是创建合并提交，保留分支历史

#### git rebase - 变基

```bash
# 将当前分支变基到 main
git rebase main

# 交互式变基（修改历史）
git rebase -i HEAD~3

# 继续变基（解决冲突后）
git rebase --continue

# 跳过当前提交
git rebase --skip

# 放弃变基
git rebase --abort
```

**作用**：将一系列提交移动到新的基础提交上，保持线性历史。

**与 merge 的区别**：

- `merge`：保留完整历史，创建合并提交
- `rebase`：重写历史，保持线性，但会改变提交 SHA

### 暂存工作

#### git stash - 暂存当前工作

```bash
# 暂存当前修改
git stash

# 暂存并添加描述
git stash save "work in progress on login feature"

# 查看暂存列表
git stash list

# 应用最近的暂存（保留暂存）
git stash apply

# 应用特定暂存
git stash apply stash@{1}

# 应用并删除最近的暂存
git stash pop

# 删除最近的暂存
git stash drop

# 删除所有暂存
git stash clear

# 查看暂存的内容
git stash show

# 查看暂存的详细差异
git stash show -p
```

**作用**：临时保存当前工作，切换到其他任务。

**使用场景**：

- 需要紧急切换分支修复 bug
- 拉取远程更新前需要清理工作区
- 临时保存未完成的工作

### 标签管理

#### git tag - 管理标签

```bash
# 查看所有标签
git tag

# 查看符合模式的标签
git tag -l "v1.*"

# 创建轻量标签
git tag v1.0.0

# 创建附注标签（推荐）
git tag -a v1.0.0 -m "Release version 1.0.0"

# 为特定提交创建标签
git tag -a v1.0.0 abc123 -m "Release version 1.0.0"

# 查看标签信息
git show v1.0.0

# 删除本地标签
git tag -d v1.0.0

# 删除远程标签
git push origin --delete v1.0.0

# 推送标签到远程
git push origin v1.0.0

# 推送所有标签
git push --tags
```

**作用**：为重要的提交打标签，通常用于版本发布。

---

## 日常开发流程

### 1. 创建功能分支

```bash
# 从 develop 分支创建新的 feature 分支
git checkout develop
git pull origin develop
git checkout -b feature/user-login

# 分支命名规则：
# - feature/功能描述（小写，用连字符分隔）
# - 例如：feature/user-authentication, feature/payment-integration
```

### 2. 开发和提交代码

```bash
# 修改代码后，添加到暂存区
git add .

# 提交代码（会自动触发检查）
git commit -m "feat(auth): add user login functionality"

# 提交格式：<type>(<scope>): <subject>
# - type: 提交类型（必填）
# - scope: 影响范围（可选）
# - subject: 简短描述（必填，10-100字符）
```

### 3. 推送到远程

```bash
# 首次推送
git push -u origin feature/user-login

# 后续推送
git push
```

### 4. 合并到 develop

```bash
# 切换到 develop 分支
git checkout develop
git pull origin develop

# 合并 feature 分支（使用 --no-ff 保留分支历史）
git merge feature/user-login --no-ff

# 推送到远程
git push origin develop

# 删除本地 feature 分支
git branch -d feature/user-login

# 删除远程 feature 分支
git push origin --delete feature/user-login
```

---

## Commit Message 规范

### 基本格式

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type 类型说明

| Type         | 说明                   | 示例                                        |
| ------------ | ---------------------- | ------------------------------------------- |
| **feat**     | 新功能                 | `feat(auth): add user registration`         |
| **fix**      | Bug 修复               | `fix(payment): resolve timeout issue`       |
| **docs**     | 文档更新               | `docs(readme): update installation guide`   |
| **style**    | 代码格式（不影响功能） | `style(button): adjust padding and margins` |
| **refactor** | 重构                   | `refactor(api): simplify error handling`    |
| **perf**     | 性能优化               | `perf(query): optimize database queries`    |
| **test**     | 测试相关               | `test(auth): add unit tests for login`      |
| **chore**    | 构建/工具链            | `chore(deps): update dependencies`          |
| **revert**   | 回滚                   | `revert: revert commit abc123`              |

### 完整示例

#### 简单提交

```bash
git commit -m "feat(auth): add user login functionality"
```

#### 带详细说明的提交

```bash
git commit -m "feat(auth): add user login functionality

- Implement JWT token authentication
- Add login form validation
- Create user session management

Closes #123"
```

#### 破坏性变更

```bash
git commit -m "feat(api): change authentication endpoint

BREAKING CHANGE: The /auth endpoint now requires API version in header"
```

### 中文提交示例

```bash
# 系统支持中文提交
git commit -m "feat(用户): 添加用户登录功能"
git commit -m "fix(支付): 修复支付超时问题"
```

### ❌ 错误示例

```bash
# ❌ 缺少 type
git commit -m "add login feature"

# ❌ subject 太短（少于10个字符）
git commit -m "feat: fix bug"

# ❌ subject 太长（超过100个字符）
git commit -m "feat: this is a very long commit message that exceeds the maximum length..."

# ❌ subject 以句号结尾
git commit -m "feat(auth): add login feature."

# ❌ 不支持的 type
git commit -m "update(auth): add login feature"
```

---

## 分支管理

### 分支命名规范

#### Feature 分支

```bash
# 格式：feature/功能描述
git checkout -b feature/user-profile
git checkout -b feature/payment-gateway
git checkout -b feature/email-notification

# ✅ 正确示例
feature/user-authentication
feature/shopping-cart
feature/data-export

# ❌ 错误示例
feature/UserAuth          # 不能有大写
feature/user auth         # 不能有空格
Feature/user-auth         # Feature 必须小写
user-auth                 # 缺少 feature/ 前缀
```

#### Hotfix 分支

```bash
# 格式：hotfix/问题描述
git checkout -b hotfix/fix-payment-crash
git checkout -b hotfix/security-patch
git checkout -b hotfix/database-connection

# ✅ 正确示例
hotfix/fix-login-error
hotfix/memory-leak
hotfix/api-timeout

# ❌ 错误示例
hotfix/FixBug            # 不能有大写
hotfix/fix bug           # 不能有空格
fix/payment-issue        # 必须是 hotfix/ 前缀
```

### 受保护分支

**main** 和 **develop** 分支受到保护，不能直接提交代码。

```bash
# ❌ 禁止操作
git checkout main
git commit -m "feat: add feature"  # 会被拒绝

git checkout develop
git commit -m "fix: fix bug"       # 会被拒绝（除非是合并操作）

# ✅ 正确操作
# 1. 创建 feature 分支
git checkout -b feature/my-feature

# 2. 在 feature 分支上开发
git commit -m "feat: add my feature"

# 3. 合并到 develop
git checkout develop
git merge feature/my-feature --no-ff
```

### 禁止的操作

```bash
# ❌ 禁止 force push 到受保护分支
git push -f origin main      # 会被拒绝
git push -f origin develop   # 会被拒绝

# ❌ 禁止删除受保护分支
git branch -D main           # 会被拒绝
git push origin --delete main # 会被拒绝
```

---

## Hotfix 流程

Hotfix 用于紧急修复生产环境的问题，必须同时合并到 **main** 和 **develop** 分支。

### 完整 Hotfix 流程

#### 1. 创建 Hotfix 分支

```bash
# 从 main 分支创建 hotfix 分支
git checkout main
git pull origin main
git checkout -b hotfix/fix-payment-crash
```

#### 2. 修复问题并提交

```bash
# 修复代码
git add .
git commit -m "fix(payment): resolve payment gateway crash issue"
```

#### 3. 合并到 main 分支

```bash
git checkout main
git merge hotfix/fix-payment-crash --no-ff
git push origin main
```

#### 4. 合并到 develop 分支（重要！）

```bash
git checkout develop
git pull origin develop
git merge hotfix/fix-payment-crash --no-ff
git push origin develop
```

#### 5. 删除 hotfix 分支

```bash
git branch -d hotfix/fix-payment-crash
git push origin --delete hotfix/fix-payment-crash
```

### ⚠️ 重要提醒

如果 hotfix 只合并到 main 而没有合并到 develop，系统会在下次 push 时发出警告：

```
⚠️  Hotfix 合并未完成

以下 hotfix 分支尚未同时合并到 main 和 develop:

  hotfix/fix-payment-crash
    ✅ 已合并到 main (commit: a1b2c3d4)
    ❌ 未合并到 develop

请尽快完成合并:
  git checkout develop
  git merge hotfix/fix-payment-crash --no-ff
  git push origin develop
```

---

## 版本发布流程

### 1. 准备发布

```bash
# 确保 develop 分支是最新的
git checkout develop
git pull origin develop

# 运行所有测试
npm run test
npm run typecheck
npm run lint
```

### 2. 合并到 main

```bash
# 切换到 main 分支
git checkout main
git pull origin main

# 合并 develop 分支
git merge develop --no-ff -m "chore(release): merge develop for v1.2.0 release"

# 推送到远程
git push origin main
```

### 3. 创建版本 Tag

```bash
# 创建带注释的 tag（必须在 main 分支）
git tag -a v1.2.0 -m "Release v1.2.0: Add user authentication and payment features

Features:
- User login and registration
- Payment gateway integration
- Email notifications

Bug Fixes:
- Fix memory leak in data sync
- Resolve API timeout issues"

# 推送 tag 到远程
git push origin v1.2.0
```

### Tag 命名规范

遵循语义化版本规范（Semantic Versioning）：

```
v主版本.次版本.修订号

例如：v1.2.3
```

#### 版本号规则

- **主版本号（Major）**：不兼容的 API 修改
  - 例如：v1.0.0 → v2.0.0
- **次版本号（Minor）**：向下兼容的功能新增
  - 例如：v1.0.0 → v1.1.0
- **修订号（Patch）**：向下兼容的问题修正
  - 例如：v1.0.0 → v1.0.1

#### ✅ 正确示例

```bash
git tag -a v1.0.0 -m "Release v1.0.0: Initial release"
git tag -a v1.2.3 -m "Release v1.2.3: Bug fixes"
git tag -a v2.0.0 -m "Release v2.0.0: Major API changes"
```

#### ❌ 错误示例

```bash
# ❌ 缺少 'v' 前缀
git tag -a 1.2.0 -m "Release 1.2.0"

# ❌ 格式不正确
git tag -a v1.2 -m "Release v1.2"
git tag -a release-1.2.0 -m "Release 1.2.0"

# ❌ 不在 main 分支创建
git checkout develop
git tag -a v1.2.0 -m "Release v1.2.0"  # 会被拒绝

# ❌ 版本号没有递增
# 当前最新 tag 是 v1.2.0
git tag -a v1.1.0 -m "Release v1.1.0"  # 会被拒绝
git tag -a v1.2.0 -m "Release v1.2.0"  # 会被拒绝（相同版本）

# ❌ 缺少 tag message
git tag v1.2.0  # 会被拒绝（必须使用 -a 和 -m）
```

### 查看版本历史

```bash
# 查看所有 tags
git tag

# 查看 tag 详细信息
git show v1.2.0

# 查看最新的 tag
git describe --tags --abbrev=0
```

---

## 团队协作场景

### 场景1：接手他人的功能分支

**情况**：同事请假，需要你继续完成他的功能。

```bash
# 1. 查看所有远程分支
git fetch
git branch -r

# 2. 检出远程分支到本地
git checkout -b feature/payment origin/feature/payment

# 3. 查看当前进度
git log --oneline -5

# 4. 继续开发
# ... 修改代码 ...

# 5. 提交并推送
git add .
git commit -m "feat(payment): continue payment integration"
git push
```

### 场景2：多人协作同一分支

**情况**：你和同事同时在 develop 分支工作。

```bash
# 1. 开始工作前，先拉取最新代码
git checkout develop
git pull --rebase origin develop

# 2. 创建自己的功能分支
git checkout -b feature/my-feature

# 3. 开发并提交
git add .
git commit -m "feat(feature): add my feature"

# 4. 合并前再次同步 develop
git checkout develop
git pull --rebase origin develop

# 5. 合并自己的分支
git merge feature/my-feature --no-ff

# 6. 推送到远程
git push origin develop
```

### 场景3：解决合并冲突

**情况**：合并时出现冲突。

```bash
# 1. 尝试合并
git merge feature/other-feature

# 输出：
# Auto-merging src/auth/login.ts
# CONFLICT (content): Merge conflict in src/auth/login.ts
# Automatic merge failed; fix conflicts and then commit the result.

# 2. 查看冲突文件
git status

# 3. 查看具体冲突
git diff

# 4. 打开冲突文件，手动解决
# 文件中会看到：
# <<<<<<< HEAD
# 你的代码
# =======
# 他人的代码
# >>>>>>> feature/other-feature

# 5. 编辑文件，删除冲突标记，保留正确代码

# 6. 标记冲突已解决
git add src/auth/login.ts

# 7. 完成合并
git commit -m "merge: resolve conflicts in login.ts"

# 8. 推送
git push
```

**冲突解决技巧**：

```bash
# 使用可视化工具
git mergetool

# 查看冲突的不同版本
git show :1:src/auth/login.ts  # 共同祖先
git show :2:src/auth/login.ts  # 当前分支（HEAD）
git show :3:src/auth/login.ts  # 要合并的分支

# 选择使用某一方的版本
git checkout --ours src/auth/login.ts    # 使用当前分支的版本
git checkout --theirs src/auth/login.ts  # 使用要合并分支的版本
```

### 场景4：代码审查后需要修改

**情况**：提交 PR 后，审查者要求修改。

```bash
# 1. 在原分支上修改
git checkout feature/my-feature

# 2. 修改代码
# ... 修改 ...

# 3. 提交修改
git add .
git commit -m "fix(feature): address code review comments"

# 4. 推送（PR 会自动更新）
git push

# 如果需要合并多个小提交：
# 使用交互式 rebase
git rebase -i HEAD~3

# 在编辑器中，将后续提交改为 'squash' 或 's'
# pick abc123 feat(feature): add feature
# squash def456 fix(feature): fix typo
# squash ghi789 fix(feature): address review

# 保存后，编辑合并后的 commit message
# 强制推送（因为改写了历史）
git push --force-with-lease
```

### 场景5：紧急修复生产问题

**情况**：生产环境出现严重 bug，需要立即修复。

```bash
# 1. 暂存当前工作
git stash save "WIP: current feature development"

# 2. 从 main 创建 hotfix 分支
git checkout main
git pull origin main
git checkout -b hotfix/fix-critical-bug

# 3. 快速修复
# ... 修改代码 ...

# 4. 测试修复
npm run test

# 5. 提交
git add .
git commit -m "fix(critical): resolve production crash issue"

# 6. 合并到 main
git checkout main
git merge hotfix/fix-critical-bug --no-ff
git push origin main

# 7. 合并到 develop
git checkout develop
git pull origin develop
git merge hotfix/fix-critical-bug --no-ff
git push origin develop

# 8. 创建紧急版本标签
git checkout main
git tag -a v1.2.1 -m "Hotfix v1.2.1: Fix critical production bug"
git push origin v1.2.1

# 9. 删除 hotfix 分支
git branch -d hotfix/fix-critical-bug
git push origin --delete hotfix/fix-critical-bug

# 10. 恢复之前的工作
git checkout feature/my-feature
git stash pop
```

### 场景6：同步 Fork 的仓库

**情况**：你 fork 了一个开源项目，需要同步上游更新。

```bash
# 1. 添加上游仓库（只需一次）
git remote add upstream https://github.com/original/repo.git

# 2. 查看远程仓库
git remote -v
# origin    https://github.com/your/fork.git (fetch)
# origin    https://github.com/your/fork.git (push)
# upstream  https://github.com/original/repo.git (fetch)
# upstream  https://github.com/original/repo.git (push)

# 3. 获取上游更新
git fetch upstream

# 4. 切换到主分支
git checkout main

# 5. 合并上游更新
git merge upstream/main

# 6. 推送到你的 fork
git push origin main

# 7. 更新你的功能分支
git checkout feature/my-feature
git rebase main
git push --force-with-lease
```

### 场景7：撤销已推送的错误提交

**情况**：推送后发现提交有严重错误。

```bash
# 方法1：使用 revert（推荐，安全）
# 1. 找到错误的提交
git log --oneline

# 2. 创建反向提交
git revert abc123

# 3. 推送
git push

# 方法2：使用 reset（危险，仅用于个人分支）
# 1. 重置到正确的提交
git reset --hard def456

# 2. 强制推送
git push --force-with-lease

# ⚠️ 注意：只在以下情况使用 force push：
# - 个人功能分支
# - 确认没有其他人基于这个分支工作
# - 使用 --force-with-lease 而不是 -f
```

### 场景8：查找引入 Bug 的提交

**情况**：发现 bug，需要找出是哪次提交引入的。

```bash
# 方法1：使用 git bisect（二分查找）
# 1. 开始二分查找
git bisect start

# 2. 标记当前版本为坏的
git bisect bad

# 3. 标记已知的好版本
git bisect good v1.0.0

# 4. Git 会自动切换到中间的提交，测试后标记
# 如果这个版本有 bug：
git bisect bad
# 如果这个版本正常：
git bisect good

# 5. 重复步骤4，直到找到引入 bug 的提交

# 6. 结束查找
git bisect reset

# 方法2：使用 git log 搜索
# 搜索包含特定代码的提交
git log -S "function_name" --oneline

# 搜索提交信息
git log --grep="login" --oneline

# 查看某个文件的修改历史
git log -p src/auth/login.ts
```

### 场景9：临时切换分支处理紧急任务

**情况**：正在开发功能，突然需要处理紧急任务。

```bash
# 1. 保存当前工作
git stash save "WIP: implementing user profile feature"

# 2. 切换到需要的分支
git checkout develop

# 3. 处理紧急任务
git checkout -b hotfix/urgent-fix
# ... 修改代码 ...
git add .
git commit -m "fix(urgent): resolve urgent issue"

# 4. 合并并推送
git checkout develop
git merge hotfix/urgent-fix --no-ff
git push

# 5. 回到原来的工作
git checkout feature/user-profile
git stash pop

# 如果有多个 stash，可以查看列表
git stash list
# stash@{0}: WIP: implementing user profile feature
# stash@{1}: WIP: previous work

# 应用特定的 stash
git stash apply stash@{0}
```

### 场景10：重命名或移动文件

**情况**：需要重构代码，移动或重命名文件。

```bash
# 使用 git mv（推荐，保留历史）
git mv src/old-name.ts src/new-name.ts
git commit -m "refactor: rename old-name to new-name"

# 移动文件到新目录
git mv src/auth/login.ts src/features/auth/login.ts
git commit -m "refactor: reorganize auth files"

# 如果已经手动移动了文件
# Git 会识别为删除+新增，需要告诉 Git 这是移动
git add -A
git commit -m "refactor: move auth files to features directory"

# 查看文件的移动历史
git log --follow src/features/auth/login.ts
```

---

## Git 最佳实践

### 提交频率和粒度

**好的提交习惯**：

```bash
# ✅ 每个提交只做一件事
git commit -m "feat(auth): add login form validation"
git commit -m "feat(auth): add password encryption"
git commit -m "feat(auth): add session management"

# ❌ 一个提交做太多事
git commit -m "feat(auth): add complete authentication system"
```

**提交时机**：

- 完成一个小功能或修复一个 bug
- 代码可以编译且测试通过
- 逻辑上独立的改动
- 每天工作结束前

### 分支管理策略

**分支生命周期**：

```bash
# 1. 创建分支
git checkout -b feature/new-feature

# 2. 定期同步主分支
git fetch origin
git rebase origin/develop

# 3. 功能完成后合并
git checkout develop
git merge feature/new-feature --no-ff

# 4. 及时删除已合并的分支
git branch -d feature/new-feature
git push origin --delete feature/new-feature
```

**分支命名建议**：

- 使用有意义的描述性名称
- 使用小写字母和连字符
- 包含类型前缀（feature/、hotfix/、bugfix/）
- 可以包含 issue 编号：`feature/123-user-login`

### 保持干净的提交历史

**使用 rebase 保持线性历史**：

```bash
# 在合并前 rebase
git checkout feature/my-feature
git rebase develop

# 解决冲突后
git add .
git rebase --continue

# 推送（需要 force push）
git push --force-with-lease
```

**清理提交历史**：

```bash
# 合并最近的 3 个提交
git rebase -i HEAD~3

# 在编辑器中：
# pick abc123 feat: add feature A
# squash def456 fix: typo in feature A
# squash ghi789 fix: another typo

# 保存后编辑合并后的 commit message
```

### 代码审查最佳实践

**提交 PR 前的检查清单**：

```bash
# 1. 确保代码最新
git fetch origin
git rebase origin/develop

# 2. 运行所有测试
npm run test
npm run lint
npm run typecheck

# 3. 查看所有改动
git diff develop...feature/my-feature

# 4. 确保提交信息规范
git log --oneline develop..feature/my-feature

# 5. 推送到远程
git push -u origin feature/my-feature
```

### 安全操作指南

**危险操作的安全替代**：

```bash
# ❌ 危险：git push -f
# ✅ 安全：git push --force-with-lease
git push --force-with-lease origin feature/my-branch

# ❌ 危险：git reset --hard（丢失所有修改）
# ✅ 安全：先 stash 或 commit
git stash
git reset --hard HEAD~1

# ❌ 危险：直接删除分支
# ✅ 安全：先确认已合并
git branch --merged
git branch -d feature/old-feature

# ❌ 危险：修改已推送的历史
# ✅ 安全：使用 revert
git revert abc123
```

### 性能优化技巧

**加速 Git 操作**：

```bash
# 浅克隆（只获取最近的历史）
git clone --depth 1 https://github.com/user/repo.git

# 只克隆特定分支
git clone -b main --single-branch https://github.com/user/repo.git

# 清理不需要的文件
git gc --aggressive --prune=now

# 查看仓库大小
git count-objects -vH

# 删除远程已删除的分支引用
git fetch --prune
```

### 团队协作规范

**Pull Request 流程**：

```bash
# 1. 创建功能分支
git checkout -b feature/new-feature

# 2. 开发并提交
git add .
git commit -m "feat: add new feature"

# 3. 推送到远程
git push -u origin feature/new-feature

# 4. 在 GitHub/GitLab 创建 PR

# 5. 根据审查意见修改
git add .
git commit -m "fix: address review comments"
git push

# 6. PR 合并后，删除本地分支
git checkout develop
git pull
git branch -d feature/new-feature
```

### 配置优化

**推荐的 Git 配置**：

```bash
# 设置用户信息
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 设置默认编辑器
git config --global core.editor "code --wait"

# 设置默认分支名
git config --global init.defaultBranch main

# 启用颜色输出
git config --global color.ui auto

# 设置 pull 策略为 rebase
git config --global pull.rebase true

# 设置 push 默认行为
git config --global push.default current

# 启用自动纠正
git config --global help.autocorrect 1

# 设置别名
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual 'log --graph --oneline --all'

# 查看所有配置
git config --list
```

### 常用别名配置

```bash
# 添加到 ~/.gitconfig 或使用 git config --global alias.xxx
[alias]
    # 状态和日志
    st = status -sb
    lg = log --graph --pretty=format:'%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)<%an>%Creset' --abbrev-commit

    # 分支操作
    co = checkout
    cob = checkout -b
    br = branch
    brd = branch -d

    # 提交操作
    ci = commit
    ca = commit -am
    amend = commit --amend --no-edit

    # 差异和合并
    df = diff
    dfs = diff --staged
    mg = merge --no-ff

    # 远程操作
    pl = pull --rebase
    ps = push
    psu = push -u origin HEAD

    # 撤销操作
    undo = reset --soft HEAD~1
    unstage = reset HEAD --

    # 清理操作
    cleanup = "!git branch --merged | grep -v '\\*\\|main\\|develop' | xargs -n 1 git branch -d"

    # 查看操作
    last = log -1 HEAD
    who = shortlog -sn --
```

---

## 常见问题处理

### 1. Commit Message 格式错误

**问题**：提交时收到格式错误提示

```
❌ Commit message 格式错误

当前提交信息:
  "修复了登录bug"

错误原因:
  - 缺少 type 前缀
  - subject 长度不足 10 个字符

正确格式:
  <type>(<scope>): <subject>
```

**解决方案**：

```bash
# 修改最后一次提交的 message
git commit --amend -m "fix(auth): resolve login authentication bug"

# 如果已经 push，需要 force push（谨慎使用）
git push -f origin feature/your-branch
```

### 2. 代码质量检查失败

**问题**：提交时 ESLint 或 TypeScript 检查失败

```
❌ 代码质量检查失败

ESLint 错误 (2):
  src/main/service/syncService.ts:42:5
    error  'response' is defined but never used
```

**解决方案**：

```bash
# 自动修复 ESLint 错误
npm run lint:fix

# 手动修复后重新提交
git add .
git commit -m "fix(sync): resolve unused variable issue"
```

### 3. 发现 console.log 或 debugger

**问题**：提交时检测到调试代码

```
⚠️  发现调试代码

src/main/service/syncService.ts:42:5
  warning  发现 console.log 语句
```

**解决方案**：

```bash
# 移除调试代码
# 编辑文件，删除 console.log 或 debugger

# 重新提交
git add .
git commit -m "fix(sync): remove debug code"
```

### 4. 合并冲突未解决

**问题**：提交时检测到冲突标记

```
❌ 发现未解决的合并冲突

src/main/service/syncService.ts:42
  <<<<<<< HEAD
  =======
  >>>>>>> feature/my-branch
```

**解决方案**：

```bash
# 1. 打开文件，手动解决冲突
# 2. 删除冲突标记（<<<<<<<, =======, >>>>>>>）
# 3. 保留正确的代码

# 标记冲突已解决
git add src/main/service/syncService.ts

# 完成合并
git commit -m "merge: resolve conflicts in syncService"
```

### 5. 分支命名不规范

**问题**：推送时分支名称被拒绝

```
❌ 分支名称格式错误

当前分支: Feature/UserLogin

错误原因:
  - 不符合命名规范

正确格式:
  feature/user-login
```

**解决方案**：

```bash
# 重命名分支
git branch -m feature/user-login

# 如果已经推送，需要删除远程旧分支
git push origin --delete Feature/UserLogin
git push -u origin feature/user-login
```

### 6. 尝试直接提交到 main/develop

**问题**：在受保护分支上直接提交被拒绝

```
❌ 禁止直接在 main 分支提交代码

正确流程:
  1. 创建 feature 或 hotfix 分支
  2. 在分支上开发并提交
  3. 合并到 develop 进行测试
  4. 测试通过后合并到 main
```

**解决方案**：

```bash
# 1. 撤销提交（保留修改）
git reset --soft HEAD~1

# 2. 创建新分支
git checkout -b feature/my-feature

# 3. 重新提交
git commit -m "feat(feature): add new feature"

# 4. 推送到远程
git push -u origin feature/my-feature
```

### 7. 紧急情况跳过检查

**仅在极端紧急情况下使用！**

```bash
# 跳过所有检查（非常不推荐）
SKIP_HOOKS=1 git commit -m "emergency fix"

# 只跳过特定检查
SKIP_LINT=1 git commit -m "fix: emergency"
SKIP_COMMIT_MSG=1 git commit -m "quick fix"
```

⚠️ **警告**：跳过检查会在 commit message 中自动添加标记，便于后续审查。

---

## 快速参考

### 常用命令速查表

#### 基础操作

```bash
git status              # 查看状态
git status -s           # 简洁状态
git log --oneline       # 查看历史
git log --graph --all   # 图形化历史
git diff                # 查看差异
git diff --staged       # 查看暂存区差异
```

#### 分支操作

```bash
git branch                          # 查看分支
git branch -a                       # 查看所有分支
git checkout -b feature/xxx         # 创建并切换分支
git switch -c feature/xxx           # 创建并切换分支（新）
git branch -d feature/xxx           # 删除分支
git push origin --delete feature/xxx # 删除远程分支
```

#### 提交操作

```bash
git add .                           # 添加所有文件
git add -p                          # 交互式添加
git commit -m "type: message"       # 提交
git commit --amend                  # 修改最后一次提交
git reset --soft HEAD~1             # 撤销提交（保留修改）
git reset --hard HEAD~1             # 撤销提交（丢弃修改）
git revert abc123                   # 安全撤销提交
```

#### 远程操作

```bash
git fetch                           # 获取远程更新
git pull                            # 拉取并合并
git pull --rebase                   # 拉取并变基
git push                            # 推送
git push -u origin feature/xxx      # 首次推送
git push --force-with-lease         # 安全的强制推送
```

#### 合并操作

```bash
git merge feature/xxx               # 合并分支
git merge --no-ff feature/xxx       # 非快进合并
git merge --abort                   # 放弃合并
git rebase main                     # 变基到 main
git rebase -i HEAD~3                # 交互式变基
git rebase --abort                  # 放弃变基
```

#### 暂存操作

```bash
git stash                           # 暂存当前工作
git stash save "message"            # 暂存并添加描述
git stash list                      # 查看暂存列表
git stash pop                       # 应用并删除暂存
git stash apply                     # 应用暂存（保留）
git stash drop                      # 删除暂存
```

#### 标签操作

```bash
git tag                             # 查看标签
git tag -a v1.0.0 -m "message"      # 创建标签
git push origin v1.0.0              # 推送标签
git push --tags                     # 推送所有标签
git tag -d v1.0.0                   # 删除本地标签
git push origin --delete v1.0.0     # 删除远程标签
```

### 工作流程速查

#### 日常开发

```bash
# 1. 创建功能分支
git checkout develop
git pull origin develop
git checkout -b feature/user-login

# 2. 开发并提交
git add .
git commit -m "feat(auth): add user login functionality"

# 3. 推送到远程
git push -u origin feature/user-login

# 4. 合并到 develop
git checkout develop
git merge feature/user-login --no-ff
git push origin develop

# 5. 删除分支
git branch -d feature/user-login
git push origin --delete feature/user-login
```

#### Hotfix 流程

```bash
# 1. 创建 hotfix 分支
git checkout main
git pull origin main
git checkout -b hotfix/fix-payment-crash

# 2. 修复并提交
git add .
git commit -m "fix(payment): resolve payment gateway crash"

# 3. 合并到 main
git checkout main
git merge hotfix/fix-payment-crash --no-ff
git push origin main

# 4. 合并到 develop
git checkout develop
git merge hotfix/fix-payment-crash --no-ff
git push origin develop

# 5. 删除分支
git branch -d hotfix/fix-payment-crash
git push origin --delete hotfix/fix-payment-crash
```

#### 版本发布

```bash
# 1. 合并到 main
git checkout main
git merge develop --no-ff
git push origin main

# 2. 创建标签
git tag -a v1.2.0 -m "Release v1.2.0"
git push origin v1.2.0
```

### Commit Type 速查

| Type         | 用途     | 示例                            |
| ------------ | -------- | ------------------------------- |
| **feat**     | 新功能   | `feat(auth): add user login`    |
| **fix**      | Bug 修复 | `fix(payment): resolve timeout` |
| **docs**     | 文档     | `docs(readme): update guide`    |
| **style**    | 格式     | `style(button): adjust padding` |
| **refactor** | 重构     | `refactor(api): simplify logic` |
| **perf**     | 性能     | `perf(query): optimize queries` |
| **test**     | 测试     | `test(auth): add unit tests`    |
| **chore**    | 构建     | `chore(deps): update packages`  |
| **revert**   | 回滚     | `revert: revert commit abc123`  |

### 分支命名速查

| 类型          | 格式              | 示例                 |
| ------------- | ----------------- | -------------------- |
| **Feature**   | `feature/描述`    | `feature/user-login` |
| **Hotfix**    | `hotfix/描述`     | `hotfix/fix-crash`   |
| **Bugfix**    | `bugfix/描述`     | `bugfix/fix-typo`    |
| **Protected** | `main`, `develop` | 不能直接提交         |

### 紧急情况处理

#### 误删文件恢复

```bash
# 恢复工作区的文件
git checkout -- filename

# 恢复已删除的文件
git checkout HEAD -- filename

# 从特定提交恢复
git checkout abc123 -- filename
```

#### 误提交敏感信息

```bash
# 1. 从历史中完全删除文件
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch path/to/sensitive-file" \
  --prune-empty --tag-name-filter cat -- --all

# 2. 强制推送（危险！）
git push --force --all

# 3. 通知团队成员重新克隆仓库
```

#### 找回丢失的提交

```bash
# 查看所有操作历史
git reflog

# 恢复到特定提交
git reset --hard abc123

# 或创建新分支保存
git branch recovery-branch abc123
```

### 性能优化命令

```bash
# 清理和优化仓库
git gc --aggressive --prune=now

# 查看仓库大小
git count-objects -vH

# 清理未跟踪的文件
git clean -fd

# 清理未跟踪的文件（包括忽略的文件）
git clean -fdx

# 删除远程已删除的分支引用
git fetch --prune

# 删除所有已合并的本地分支
git branch --merged | grep -v "\*\|main\|develop" | xargs -n 1 git branch -d
```

### 调试命令

```bash
# 查找引入 bug 的提交（二分查找）
git bisect start
git bisect bad                  # 标记当前版本有问题
git bisect good v1.0.0          # 标记已知好版本
# 测试并标记...
git bisect reset                # 结束查找

# 查看文件的每一行最后修改信息
git blame filename

# 查看某个提交的详细信息
git show abc123

# 查看某个文件在某次提交的内容
git show abc123:path/to/file

# 搜索提交信息
git log --grep="keyword"

# 搜索代码变更
git log -S "function_name"

# 查看文件的修改历史
git log -p filename
```

---

## 学习资源

### 官方文档

- [Git 官方文档](https://git-scm.com/doc)
- [Pro Git 书籍](https://git-scm.com/book/zh/v2)（中文版）
- [Git 参考手册](https://git-scm.com/docs)

### 可视化学习

- [Learn Git Branching](https://learngitbranching.js.org/?locale=zh_CN)（交互式教程）
- [Git 图解](https://marklodato.github.io/visual-git-guide/index-zh-cn.html)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

### 进阶主题

- Git Hooks 自动化
- Git Submodules 子模块管理
- Git LFS 大文件存储
- Git Worktree 多工作区
- Git Reflog 恢复丢失的提交

### 推荐工具

- **GUI 工具**：
  - GitKraken
  - SourceTree
  - GitHub Desktop
  - VS Code Git 插件

- **命令行增强**：
  - Oh My Zsh（Git 插件）
  - Git Aliases
  - tig（文本界面）

---

## 获取帮助

### 命令行帮助

```bash
# 查看命令帮助
git help <command>
git <command> --help

# 快速查看命令选项
git <command> -h

# 示例
git help commit
git commit --help
git commit -h
```

### 遇到问题时

1. **查看错误提示**：Git 的错误信息通常包含解决建议
2. **查看状态**：`git status` 会显示当前状态和建议操作
3. **查看历史**：`git reflog` 可以找回几乎所有操作
4. **参考本文档**：查找相关场景和解决方案
5. **联系团队**：向有经验的同事请教

### 常见错误信息

```bash
# "Your branch is ahead of 'origin/main' by X commits"
# 解决：git push

# "Your branch is behind 'origin/main' by X commits"
# 解决：git pull

# "You have unmerged paths"
# 解决：解决冲突后 git add 和 git commit

# "fatal: refusing to merge unrelated histories"
# 解决：git pull --allow-unrelated-histories

# "error: failed to push some refs"
# 解决：git pull --rebase 然后 git push
```

---

## 附录：完整工作流示例

### 示例1：开发新功能（完整流程）

```bash
# ========== 第1天：开始开发 ==========

# 1. 确保 develop 是最新的
git checkout develop
git pull origin develop

# 2. 创建功能分支
git checkout -b feature/user-profile

# 3. 开发功能 - 第一部分
# 编辑 src/components/UserProfile.tsx
git add src/components/UserProfile.tsx
git commit -m "feat(profile): add user profile component structure"

# 4. 开发功能 - 第二部分
# 编辑 src/api/userApi.ts
git add src/api/userApi.ts
git commit -m "feat(profile): add user profile API endpoints"

# 5. 推送到远程（首次）
git push -u origin feature/user-profile

# ========== 第2天：继续开发 ==========

# 6. 拉取可能的更新
git pull origin feature/user-profile

# 7. 继续开发
# 编辑多个文件
git add .
git commit -m "feat(profile): add profile edit functionality"

# 8. 推送更新
git push

# ========== 第3天：准备合并 ==========

# 9. 同步 develop 的最新更改
git fetch origin
git rebase origin/develop

# 如果有冲突，解决后：
git add .
git rebase --continue

# 10. 运行测试
npm run test
npm run lint
npm run typecheck

# 11. 推送（可能需要 force push）
git push --force-with-lease

# 12. 在 GitHub/GitLab 创建 Pull Request

# ========== 第4天：代码审查后 ==========

# 13. 根据审查意见修改
# 编辑文件
git add .
git commit -m "fix(profile): address code review comments"
git push

# ========== 第5天：合并 ==========

# 14. PR 批准后，合并到 develop
git checkout develop
git pull origin develop
git merge feature/user-profile --no-ff
git push origin develop

# 15. 删除功能分支
git branch -d feature/user-profile
git push origin --delete feature/user-profile

# 16. 通知团队成员拉取最新代码
# 发送消息：develop 分支已更新，请拉取最新代码
```

### 示例2：紧急修复生产问题（完整流程）

```bash
# ========== 发现问题 ==========

# 1. 暂存当前工作
git stash save "WIP: user profile feature"

# 2. 从 main 创建 hotfix 分支
git checkout main
git pull origin main
git checkout -b hotfix/fix-payment-timeout

# ========== 修复问题 ==========

# 3. 定位问题
git log --grep="payment" --oneline
git blame src/payment/gateway.ts

# 4. 修复代码
# 编辑 src/payment/gateway.ts
git add src/payment/gateway.ts
git commit -m "fix(payment): increase timeout to 30 seconds

The payment gateway was timing out after 10 seconds,
causing failed transactions. Increased to 30 seconds
to match the gateway's actual response time.

Fixes #456"

# 5. 本地测试
npm run test:payment
npm run test

# 6. 推送 hotfix 分支
git push -u origin hotfix/fix-payment-timeout

# ========== 部署到生产 ==========

# 7. 合并到 main
git checkout main
git merge hotfix/fix-payment-timeout --no-ff
git push origin main

# 8. 创建紧急版本标签
git tag -a v1.2.1 -m "Hotfix v1.2.1: Fix payment timeout issue

- Increased payment gateway timeout from 10s to 30s
- Resolves production payment failures

Fixes #456"
git push origin v1.2.1

# 9. 触发生产部署（根据你的 CI/CD 流程）

# ========== 同步到 develop ==========

# 10. 合并到 develop
git checkout develop
git pull origin develop
git merge hotfix/fix-payment-timeout --no-ff
git push origin develop

# 11. 删除 hotfix 分支
git branch -d hotfix/fix-payment-timeout
git push origin --delete hotfix/fix-payment-timeout

# ========== 恢复工作 ==========

# 12. 回到功能分支
git checkout feature/user-profile

# 13. 恢复之前的工作
git stash pop

# 14. 可选：将 hotfix 合并到当前分支
git merge hotfix/fix-payment-timeout

# 15. 继续开发
```

---

**最后更新**: 2025-12-29  
**版本**: 2.0.0  
**维护者**: TgeBrowser 开发团队

---

## 快速导航

- [返回顶部](#git-提交规范操作指南)
- [Git 基础命令](#git-基础命令详解)
- [日常开发流程](#日常开发流程)
- [团队协作场景](#团队协作场景)
- [最佳实践](#git-最佳实践)
- [快速参考](#快速参考)
