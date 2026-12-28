/**
 * TSX 内联样式迁移脚本
 *
 * 功能：
 * 1. 扫描 tsx 文件中的内联 style={{...}} 属性
 * 2. 将 px 值转换为 rem
 * 3. 生成迁移报告
 *
 * 使用方式：
 *   node scripts/migrate-inline-styles.js [--dry-run] [--module=envs]
 *
 * 参数：
 *   --dry-run    只扫描不修改文件
 *   --module=xxx 只处理指定模块 (envs, settings, proxy, components)
 *   --verbose    显示详细信息
 */

const fs = require('fs')
const path = require('path')

// 解析命令行参数
const args = process.argv.slice(2)
const isDryRun = args.includes('--dry-run')
const isVerbose = args.includes('--verbose')
const moduleArg = args.find((a) => a.startsWith('--module='))
const targetModule = moduleArg ? moduleArg.split('=')[1] : null

// 配置
const config = {
  baseDir: path.join(__dirname, '..', 'src', 'renderer', 'src'),
  modules: {
    envs: 'pages/envs',
    settings: 'pages/settings',
    proxy: 'pages/proxy',
    components: 'components',
    user: 'pages/user',
    extension: 'pages/extension',
    promotion: 'pages/promotion',
    recyclebin: 'pages/recyclebin',
    'upgrade-plan': 'pages/upgrade-plan'
  },
  // 不需要转换的属性
  skipProperties: [
    'borderWidth',
    'borderTopWidth',
    'borderRightWidth',
    'borderBottomWidth',
    'borderLeftWidth',
    'outlineWidth',
    'zIndex',
    'opacity',
    'flex',
    'flexGrow',
    'flexShrink',
    'order',
    'fontWeight'
  ],
  // 需要转换的属性
  convertProperties: [
    'width',
    'height',
    'minWidth',
    'minHeight',
    'maxWidth',
    'maxHeight',
    'fontSize',
    'lineHeight',
    'padding',
    'paddingTop',
    'paddingRight',
    'paddingBottom',
    'paddingLeft',
    'margin',
    'marginTop',
    'marginRight',
    'marginBottom',
    'marginLeft',
    'top',
    'right',
    'bottom',
    'left',
    'gap',
    'rowGap',
    'columnGap',
    'borderRadius',
    'borderTopLeftRadius',
    'borderTopRightRadius',
    'borderBottomLeftRadius',
    'borderBottomRightRadius',
    'inset',
    'flexBasis',
    'textIndent',
    'letterSpacing',
    'wordSpacing'
  ]
}

// 统计
const stats = {
  scannedFiles: 0,
  filesWithInlineStyles: 0,
  totalInlineStyles: 0,
  totalPxValues: 0,
  convertedPxValues: 0,
  modifiedFiles: 0,
  byModule: {}
}

// 结果
const results = []

/**
 * px 转 rem
 */
function pxToRem(px) {
  const num = parseFloat(px)
  if (num === 0) return '0'
  const rem = num / 16
  // 保留最多 4 位小数
  const formatted = parseFloat(rem.toFixed(4))
  return `'${formatted}rem'`
}

/**
 * 转换字符串中的 px 值
 */
function convertPxInString(str) {
  return str.replace(/(\d+(?:\.\d+)?)px/g, (match, num) => {
    const px = parseFloat(num)
    if (px === 0) return '0'
    const rem = px / 16
    const formatted = parseFloat(rem.toFixed(4))
    return `${formatted}rem`
  })
}

/**
 * 检查属性是否需要转换
 */
function shouldConvertProperty(propName) {
  if (config.skipProperties.includes(propName)) return false
  return config.convertProperties.includes(propName)
}

/**
 * 解析并转换内联样式
 */
function convertInlineStyle(styleContent, filePath, lineNum) {
  const conversions = []
  let modified = styleContent

  // 匹配属性: 数字px 或 属性: 数字 (纯数字)
  // 例如: fontSize: 16, width: '400px', padding: '10px 20px'

  // 1. 处理字符串形式的 px 值: 'xxxpx' 或 "xxxpx" (单个值)
  const singlePxRegex = /(['"])(\d+(?:\.\d+)?)px\1/g
  modified = modified.replace(singlePxRegex, (match, quote, num) => {
    const px = parseFloat(num)
    if (px === 0) return `${quote}0${quote}`
    const rem = px / 16
    const formatted = parseFloat(rem.toFixed(4))
    conversions.push({ from: `${num}px`, to: `${formatted}rem` })
    return `${quote}${formatted}rem${quote}`
  })

  // 2. 处理复合字符串中的 px 值: '10px 20px' 或 '0px 0px 0px 4px'
  // 这个正则匹配包含多个 px 值的字符串
  const compoundPxRegex = /(['"])([^'"]*\d+(?:\.\d+)?px[^'"]*)\1/g
  modified = modified.replace(compoundPxRegex, (match, quote, content) => {
    // 检查是否包含 px
    if (!content.includes('px')) return match
    const converted = convertPxInString(content)
    if (converted !== content) {
      conversions.push({ from: content.trim(), to: converted.trim() })
    }
    return `${quote}${converted}${quote}`
  })

  // 3. 处理模板字符串中的 px 值: `${xxx}px`
  const templatePxRegex = /`([^`]*\d+(?:\.\d+)?px[^`]*)`/g
  modified = modified.replace(templatePxRegex, (match, content) => {
    if (!content.includes('px')) return match
    const converted = convertPxInString(content)
    if (converted !== content) {
      conversions.push({ from: content.trim(), to: converted.trim() })
    }
    return `\`${converted}\``
  })

  // 4. 处理纯数字形式（需要根据属性名判断）
  // 匹配: propertyName: 数字 (不带单位的数字，通常是 px)
  const numericRegex = /(\w+):\s*(\d+(?:\.\d+)?)\s*([,}])/g
  modified = modified.replace(numericRegex, (match, prop, num, ending) => {
    // 检查是否是需要转换的属性
    if (shouldConvertProperty(prop)) {
      const px = parseFloat(num)
      if (px === 0) return match
      // 对于纯数字，antd 组件通常期望数字，所以保持不变
      // 但如果是 style 对象，应该转换
      // 这里我们标记但不自动转换，因为可能破坏 antd 组件
      if (isVerbose) {
        console.log(`  ⚠️  发现纯数字样式: ${prop}: ${num} (建议手动检查)`)
      }
    }
    return match
  })

  return { modified, conversions }
}

/**
 * 扫描并处理单个文件
 */
function processFile(filePath, moduleName) {
  stats.scannedFiles++

  const content = fs.readFileSync(filePath, 'utf-8')
  const lines = content.split('\n')
  const relativePath = path.relative(config.baseDir, filePath)

  // 初始化模块统计
  if (!stats.byModule[moduleName]) {
    stats.byModule[moduleName] = { files: 0, styles: 0, pxValues: 0 }
  }

  const fileResults = {
    file: relativePath,
    module: moduleName,
    inlineStyles: [],
    conversions: []
  }

  let hasInlineStyles = false

  // 逐行处理，更可靠
  const modifiedLines = lines.map((line, lineIndex) => {
    // 检查是否包含 style 和 px 值
    if (!line.includes('style') || !line.match(/\d+(?:\.\d+)?px/)) {
      return line
    }

    hasInlineStyles = true
    stats.totalInlineStyles++
    stats.byModule[moduleName].styles++

    const pxMatches = line.match(/\d+(?:\.\d+)?px/g)
    if (!pxMatches) return line

    stats.totalPxValues += pxMatches.length
    stats.byModule[moduleName].pxValues += pxMatches.length

    let modifiedLine = line
    const conversions = []

    // 替换所有字符串中的 px 值: 'xxxpx', "xxxpx", '10px 20px' 等
    modifiedLine = modifiedLine.replace(
      /(['"`])([^'"`]*?)(\d+(?:\.\d+)?)px([^'"`]*?)\1/g,
      (match, quote, before, num, after) => {
        const px = parseFloat(num)
        if (px === 0) {
          const result = `${quote}${before}0${after}${quote}`
          conversions.push({ from: `${num}px`, to: '0' })
          return result
        }
        const rem = px / 16
        const formatted = parseFloat(rem.toFixed(4))
        conversions.push({ from: `${num}px`, to: `${formatted}rem` })
        return `${quote}${before}${formatted}rem${after}${quote}`
      }
    )

    if (conversions.length > 0) {
      stats.convertedPxValues += conversions.length

      fileResults.inlineStyles.push({
        line: lineIndex + 1,
        original: line.trim().substring(0, 100),
        pxCount: pxMatches.length,
        conversions
      })

      if (!isDryRun) {
        return modifiedLine
      }
    }

    return line
  })

  if (hasInlineStyles) {
    stats.filesWithInlineStyles++
    stats.byModule[moduleName].files++
  }

  if (fileResults.inlineStyles.length > 0) {
    results.push(fileResults)

    // 写入修改后的文件
    if (!isDryRun) {
      const newContent = modifiedLines.join('\n')
      if (newContent !== content) {
        fs.writeFileSync(filePath, newContent, 'utf-8')
        stats.modifiedFiles++
        console.log(`  ✅ 已修改: ${relativePath}`)
      }
    }
  }

  return fileResults
}

/**
 * 递归扫描目录
 */
function scanDirectory(dir, moduleName) {
  if (!fs.existsSync(dir)) {
    console.log(`  ⚠️  目录不存在: ${dir}`)
    return
  }

  const items = fs.readdirSync(dir)

  for (const item of items) {
    const fullPath = path.join(dir, item)
    const stat = fs.statSync(fullPath)

    if (stat.isDirectory()) {
      if (!['node_modules', '__tests__', 'dist'].includes(item)) {
        scanDirectory(fullPath, moduleName)
      }
    } else if (stat.isFile() && item.endsWith('.tsx')) {
      processFile(fullPath, moduleName)
    }
  }
}

/**
 * 生成报告
 */
function generateReport() {
  console.log('\n' + '='.repeat(70))
  console.log('📊 TSX 内联样式迁移报告')
  console.log('='.repeat(70))

  console.log(`\n🔧 运行模式: ${isDryRun ? '扫描模式 (--dry-run)' : '迁移模式'}`)

  console.log('\n📁 扫描统计:')
  console.log(`   扫描文件数: ${stats.scannedFiles}`)
  console.log(`   包含内联样式的文件: ${stats.filesWithInlineStyles}`)
  console.log(`   内联样式总数: ${stats.totalInlineStyles}`)
  console.log(`   px 值总数: ${stats.totalPxValues}`)
  console.log(`   已转换 px 值: ${stats.convertedPxValues}`)
  if (!isDryRun) {
    console.log(`   已修改文件: ${stats.modifiedFiles}`)
  }

  console.log('\n📊 按模块统计:')
  for (const [module, data] of Object.entries(stats.byModule)) {
    if (data.files > 0) {
      console.log(
        `   ${module}: ${data.files} 文件, ${data.styles} 处样式, ${data.pxValues} 个 px 值`
      )
    }
  }

  if (results.length > 0 && isVerbose) {
    console.log('\n📝 详细转换记录:')
    console.log('-'.repeat(70))

    for (const result of results) {
      console.log(`\n📄 ${result.file}`)
      for (const style of result.inlineStyles) {
        console.log(`   L${style.line}: ${style.pxCount} 个 px 值`)
        for (const conv of style.conversions) {
          console.log(`      ${conv.from} → ${conv.to}`)
        }
      }
    }
  }

  console.log('\n' + '='.repeat(70))
  console.log('📝 使用说明:')
  console.log('   1. 先运行 --dry-run 查看将要修改的内容')
  console.log('   2. 确认无误后去掉 --dry-run 执行实际迁移')
  console.log('   3. 使用 --module=xxx 只处理特定模块')
  console.log('   4. 使用 --verbose 查看详细转换记录')
  console.log('='.repeat(70) + '\n')
}

// 主函数
function main() {
  console.log('🔍 开始扫描 TSX 内联样式...')
  console.log(`   基础目录: ${config.baseDir}`)

  if (targetModule) {
    console.log(`   目标模块: ${targetModule}`)
    if (config.modules[targetModule]) {
      const moduleDir = path.join(config.baseDir, config.modules[targetModule])
      console.log(`\n📦 处理模块: ${targetModule}`)
      scanDirectory(moduleDir, targetModule)
    } else {
      console.log(`   ❌ 未知模块: ${targetModule}`)
      console.log(`   可用模块: ${Object.keys(config.modules).join(', ')}`)
      process.exit(1)
    }
  } else {
    // 处理所有模块
    for (const [moduleName, modulePath] of Object.entries(config.modules)) {
      const moduleDir = path.join(config.baseDir, modulePath)
      console.log(`\n📦 处理模块: ${moduleName}`)
      scanDirectory(moduleDir, moduleName)
    }
  }

  generateReport()
}

main()
