/**
 * Git Commit Enforcement System Configuration
 *
 * 此配置文件定义了所有 Git 提交规范约束的规则和行为
 */

module.exports = {
  // Commit Message 配置
  commitMessage: {
    enabled: true,
    types: ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'chore', 'revert'],
    subjectMinLength: 10,
    subjectMaxLength: 100,
    allowEmoji: false
  },

  // 分支命名配置
  branchNaming: {
    enabled: true,
    patterns: {
      feature: /^feature\/[a-z0-9-]+$/,
      hotfix: /^hotfix\/[a-z0-9-]+$/
    }
  },

  // 分支保护配置
  branchProtection: {
    enabled: true,
    protectedBranches: ['main', 'develop'],
    allowForcePush: false,
    allowDirectCommit: false
  },

  // 代码质量配置
  codeQuality: {
    enabled: true,
    runESLint: true,
    runPrettier: true,
    runTypeCheck: true,
    autoFix: true
  },

  // 调试代码检查配置
  debugCode: {
    enabled: true,
    checkConsoleLog: true,
    checkDebugger: true,
    checkTodo: false,
    severity: 'warning' // 'error' | 'warning'
  },

  // 性能配置
  performance: {
    maxCheckTime: 5, // 秒
    parallelChecks: true,
    showProgress: true
  }
}
