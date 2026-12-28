/**
 * 检查 Linux 大小写敏感问题
 * 扫描所有 TSX/TS 文件中的 assets 导入，与实际文件系统对比
 */

const fs = require('fs')
const path = require('path')
const glob = require('glob')

// 递归获取目录下所有文件
function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir)

  files.forEach((file) => {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)

    if (stat.isDirectory()) {
      getAllFiles(filePath, fileList)
    } else {
      fileList.push(filePath)
    }
  })

  return fileList
}

// 获取 assets 目录下所有文件的实际路径（保留大小写）
const assetsDir = path.join(__dirname, '../src/renderer/src/assets')
const actualFiles = getAllFiles(assetsDir).map((f) =>
  f.replace(assetsDir, '').replace(/\\/g, '/').replace(/^\//, '')
)

// 创建大小写不敏感的映射
const fileMap = new Map()
actualFiles.forEach((file) => {
  const lower = file.toLowerCase()
  if (!fileMap.has(lower)) {
    fileMap.set(lower, [])
  }
  fileMap.get(lower).push(file)
})

console.log(`\n找到 ${actualFiles.length} 个 assets 文件\n`)

// 扫描所有 TSX/TS 文件
const srcFiles = glob.sync('src/renderer/src/**/*.{tsx,ts}', {
  ignore: ['**/node_modules/**', '**/*.d.ts']
})

console.log(`扫描 ${srcFiles.length} 个源文件...\n`)

const issues = []

srcFiles.forEach((srcFile) => {
  const content = fs.readFileSync(srcFile, 'utf-8')
  const lines = content.split('\n')

  lines.forEach((line, lineNum) => {
    // 匹配 @renderer/assets/ 导入
    const match = line.match(/from\s+['"]@renderer\/assets\/([^'"]+)['"]/)
    if (match) {
      const importPath = match[1]
      const lowerPath = importPath.toLowerCase()

      // 检查是否存在
      const actualMatches = fileMap.get(lowerPath)

      if (!actualMatches) {
        issues.push({
          file: srcFile,
          line: lineNum + 1,
          imported: importPath,
          issue: '文件不存在',
          actual: null
        })
      } else if (actualMatches.length > 1) {
        issues.push({
          file: srcFile,
          line: lineNum + 1,
          imported: importPath,
          issue: '存在多个大小写变体',
          actual: actualMatches
        })
      } else if (actualMatches[0] !== importPath) {
        issues.push({
          file: srcFile,
          line: lineNum + 1,
          imported: importPath,
          issue: '大小写不匹配',
          actual: actualMatches[0]
        })
      }
    }
  })
})

// 输出结果
if (issues.length === 0) {
  console.log('✅ 没有发现大小写问题！')
} else {
  console.log(`❌ 发现 ${issues.length} 个问题：\n`)

  // 按问题类型分组
  const byIssue = {}
  issues.forEach((issue) => {
    if (!byIssue[issue.issue]) {
      byIssue[issue.issue] = []
    }
    byIssue[issue.issue].push(issue)
  })

  Object.keys(byIssue).forEach((issueType) => {
    console.log(`\n### ${issueType} (${byIssue[issueType].length} 处):\n`)

    byIssue[issueType].forEach((issue) => {
      console.log(`文件: ${issue.file}:${issue.line}`)
      console.log(`  导入: ${issue.imported}`)
      if (issue.actual) {
        if (Array.isArray(issue.actual)) {
          console.log(`  实际: ${issue.actual.join(', ')}`)
        } else {
          console.log(`  实际: ${issue.actual}`)
        }
      }
      console.log('')
    })
  })

  // 生成修复建议
  console.log('\n\n=== 修复建议 ===\n')

  const caseIssues = byIssue['大小写不匹配'] || []
  if (caseIssues.length > 0) {
    console.log(`需要修改 ${caseIssues.length} 处导入语句\n`)

    // 按文件分组
    const byFile = {}
    caseIssues.forEach((issue) => {
      if (!byFile[issue.file]) {
        byFile[issue.file] = []
      }
      byFile[issue.file].push(issue)
    })

    console.log(`涉及 ${Object.keys(byFile).length} 个文件：`)
    Object.keys(byFile).forEach((file) => {
      console.log(`  - ${file} (${byFile[file].length} 处)`)
    })
  }
}

process.exit(issues.length > 0 ? 1 : 0)
