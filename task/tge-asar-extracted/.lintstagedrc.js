module.exports = {
  // TypeScript/JavaScript 文件（排除 scripts 目录）
  '*.{ts,tsx,js,jsx}': (files) => {
    const filteredFiles = files.filter((file) => {
      const normalized = file.replace(/\\/g, '/')
      if (normalized.startsWith('scripts/')) return false
      if (normalized.startsWith('resources/assets/web/')) return false
      return true
    })
    if (filteredFiles.length === 0) return []
    return [
      `eslint --fix ${filteredFiles.join(' ')}`,
      `prettier --write ${filteredFiles.join(' ')}`,
      'tsc --noEmit'
    ]
  },

  // scripts 目录单独处理（只格式化，不检查）
  'scripts/**/*.{js,ts}': ['prettier --write'],

  // JSON 文件
  '*.json': ['prettier --write'],

  // Markdown 文件
  '*.md': ['prettier --write'],

  // CSS/SCSS 文件
  '*.{css,scss}': ['prettier --write']
}
