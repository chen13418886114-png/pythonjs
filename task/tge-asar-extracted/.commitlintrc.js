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
    // Subject 大小写规则 - 禁用以支持中文
    'subject-case': [0],
    // Body 最大行长度
    'body-max-line-length': [1, 'always', 100],
    // 必填字段
    'subject-empty': [2, 'never'],
    'type-empty': [2, 'never'],
    // Header 最大长度（type + scope + subject）
    'header-max-length': [2, 'always', 120]
  },
  prompt: {
    messages: {
      type: '选择你要提交的类型:',
      scope: '选择一个 scope (可选):',
      customScope: '请输入自定义的 scope:',
      subject: '填写简短精炼的变更描述:\n',
      body: '填写更加详细的变更描述 (可选)。使用 "|" 换行:\n',
      breaking: '列举非兼容性重大的变更 (可选)。使用 "|" 换行:\n',
      footerPrefixesSelect: '选择关联issue前缀 (可选):',
      customFooterPrefix: '输入自定义issue前缀:',
      footer: '列举关联issue (可选) 例如: #31, #I3244:\n',
      confirmCommit: '是否提交或修改commit?'
    },
    types: [
      { value: 'feat', name: 'feat:     新功能', emoji: '✨' },
      { value: 'fix', name: 'fix:      修复Bug', emoji: '🐛' },
      { value: 'docs', name: 'docs:     文档变更', emoji: '📝' },
      { value: 'style', name: 'style:    代码格式（不影响功能）', emoji: '💄' },
      { value: 'refactor', name: 'refactor: 代码重构', emoji: '♻️' },
      { value: 'perf', name: 'perf:     性能优化', emoji: '⚡️' },
      { value: 'test', name: 'test:     添加或修改测试', emoji: '✅' },
      { value: 'chore', name: 'chore:    构建过程或辅助工具的变动', emoji: '🔧' },
      { value: 'revert', name: 'revert:   回退', emoji: '⏪' }
    ],
    useEmoji: false,
    emojiAlign: 'center',
    allowCustomScopes: true,
    allowEmptyScopes: true,
    customScopesAlign: 'bottom',
    emptyScopesAlias: 'empty',
    upperCaseSubject: false,
    allowBreakingChanges: ['feat', 'fix']
  }
}
