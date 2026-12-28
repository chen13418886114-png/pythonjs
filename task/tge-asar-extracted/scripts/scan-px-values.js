/**
 * px 值扫描脚本
 * 扫描 src/renderer 目录下的所有 .tsx/.ts/.css 文件
 * 输出包含 px 值的文件列表和行号
 *
 * 使用方式：node scripts/scan-px-values.js
 */

const fs = require('fs')
const path = require('path')

// 配置
const config = {
  // 扫描目录
  scanDir: path.join(__dirname, '..', 'src', 'renderer', 'src'),
  // 文件扩展名
  extensions: ['.tsx', '.ts', '.css'],
  // 排除的目录
  excludeDirs: ['node_modules', '.git', 'dist', '__tests__'],
  // 排除的文件模式
  excludeFiles: ['.d.ts'],
  // 允许的 px 值（不需要转换）
  allowedPatterns: [
    /border(-\w+)?:\s*1px/i, // border: 1px
    /border-width:\s*1px/i, // border-width: 1px
    /outline:\s*\d+px/i, // outline
    /height:\s*[23]px/i, // 很小的高度值（如 ink-bar）
    /\/\*.*\d+px.*\*\//, // 注释中的 px 值
    /\/\/.*\d+px/ // 单行注释中的 px 值
  ]
}

// 统计
const stats = {
  totalFiles: 0,
  filesWithPx: 0,
  totalPxOccurrences: 0,
  byExtension: {}
}

// 结果
const results = []

/**
 * 递归扫描目录
 */
function scanDirectory(dir) {
  const items = fs.readdirSync(dir)

  for (const item of items) {
    const fullPath = path.join(dir, item)
    const stat = fs.statSync(fullPath)

    if (stat.isDirectory()) {
      if (!config.excludeDirs.includes(item)) {
        scanDirectory(fullPath)
      }
    } else if (stat.isFile()) {
      const ext = path.extname(item)
      if (config.extensions.includes(ext) && !config.excludeFiles.some((p) => item.endsWith(p))) {
        scanFile(fullPath)
      }
    }
  }
}

/**
 * 扫描单个文件
 */
function scanFile(filePath) {
  stats.totalFiles++

  const content = fs.readFileSync(filePath, 'utf-8')
  const lines = content.split('\n')
  const relativePath = path.relative(config.scanDir, filePath)
  const ext = path.extname(filePath)

  // 初始化扩展名统计
  if (!stats.byExtension[ext]) {
    stats.byExtension[ext] = { files: 0, occurrences: 0 }
  }

  const fileResults = []

  lines.forEach((line, index) => {
    // 匹配 px 值（数字后跟 px）
    const pxMatches = line.match(/\d+px/g)

    if (pxMatches) {
      // 检查是否是允许的模式
      const isAllowed = config.allowedPatterns.some((pattern) => pattern.test(line))

      if (!isAllowed) {
        fileResults.push({
          line: index + 1,
          content: line.trim(),
          matches: pxMatches
        })
      }
    }
  })

  if (fileResults.length > 0) {
    stats.filesWithPx++
    stats.byExtension[ext].files++

    const occurrences = fileResults.reduce((sum, r) => sum + r.matches.length, 0)
    stats.totalPxOccurrences += occurrences
    stats.byExtension[ext].occurrences += occurrences

    results.push({
      file: relativePath,
      occurrences,
      details: fileResults
    })
  }
}

/**
 * 生成报告
 */
function generateReport() {
  console.log('\n' + '='.repeat(60))
  console.log('📊 px 值扫描报告')
  console.log('='.repeat(60))

  console.log('\n📁 扫描统计:')
  console.log(`   总文件数: ${stats.totalFiles}`)
  console.log(`   包含 px 值的文件: ${stats.filesWithPx}`)
  console.log(`   总 px 出现次数: ${stats.totalPxOccurrences}`)

  console.log('\n📊 按文件类型统计:')
  for (const [ext, data] of Object.entries(stats.byExtension)) {
    if (data.files > 0) {
      console.log(`   ${ext}: ${data.files} 文件, ${data.occurrences} 处`)
    }
  }

  if (results.length > 0) {
    console.log('\n⚠️  需要检查的文件:')
    console.log('-'.repeat(60))

    // 按出现次数排序
    results.sort((a, b) => b.occurrences - a.occurrences)

    for (const result of results) {
      console.log(`\n📄 ${result.file} (${result.occurrences} 处)`)

      // 只显示前 5 个详情
      const showDetails = result.details.slice(0, 5)
      for (const detail of showDetails) {
        console.log(
          `   L${detail.line}: ${detail.content.substring(0, 80)}${detail.content.length > 80 ? '...' : ''}`
        )
      }

      if (result.details.length > 5) {
        console.log(`   ... 还有 ${result.details.length - 5} 处`)
      }
    }
  } else {
    console.log('\n✅ 未发现需要转换的 px 值!')
  }

  console.log('\n' + '='.repeat(60))
  console.log('📝 说明:')
  console.log('   - border: 1px 等边框宽度已自动排除')
  console.log('   - 注释中的 px 值已自动排除')
  console.log('   - 转换公式: rem = px / 16')
  console.log('='.repeat(60) + '\n')
}

// 执行扫描
console.log('🔍 开始扫描 px 值...')
console.log(`   目录: ${config.scanDir}`)

scanDirectory(config.scanDir)
generateReport()

// 返回退出码
process.exit(stats.filesWithPx > 0 ? 1 : 0)
