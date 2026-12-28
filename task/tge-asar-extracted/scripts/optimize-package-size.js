// scripts/optimize-package-size.js
// 打包体积优化脚本

const fs = require('fs')
const path = require('path')

/**
 * 检查并报告资源文件大小
 */
function analyzeResourceSize() {
  console.log('\n📊 资源文件大小分析\n')
  console.log('='.repeat(60))

  const resourcesDir = path.join(__dirname, '../resources')
  const results = []

  function scanDirectory(dir, prefix = '') {
    const items = fs.readdirSync(dir)

    for (const item of items) {
      const fullPath = path.join(dir, item)
      const stat = fs.statSync(fullPath)

      if (stat.isDirectory()) {
        scanDirectory(fullPath, prefix + item + '/')
      } else {
        const sizeMB = (stat.size / (1024 * 1024)).toFixed(2)
        if (stat.size > 1024 * 1024) {
          // 只显示大于 1MB 的文件
          results.push({
            path: prefix + item,
            size: parseFloat(sizeMB)
          })
        }
      }
    }
  }

  scanDirectory(resourcesDir)

  // 按大小排序
  results.sort((a, b) => b.size - a.size)

  console.log('\n大文件列表 (>1MB):\n')
  results.forEach((file) => {
    console.log(`  ${file.size.toFixed(2).padStart(8)} MB  ${file.path}`)
  })

  const totalSize = results.reduce((sum, file) => sum + file.size, 0)
  console.log('\n' + '='.repeat(60))
  console.log(`总计: ${totalSize.toFixed(2)} MB`)
  console.log('='.repeat(60) + '\n')

  return results
}

/**
 * 检查字体文件
 */
function analyzeFonts() {
  console.log('\n🔤 字体文件分析\n')
  console.log('='.repeat(60))

  const fontsDir = path.join(__dirname, '../resources/assets/web/fonts')

  if (!fs.existsSync(fontsDir)) {
    console.log('字体目录不存在')
    return
  }

  const fonts = fs.readdirSync(fontsDir)
  let totalSize = 0

  console.log('\n字体文件:\n')
  fonts.forEach((font) => {
    const fontPath = path.join(fontsDir, font)
    const stat = fs.statSync(fontPath)
    const sizeMB = (stat.size / (1024 * 1024)).toFixed(2)
    totalSize += stat.size
    console.log(`  ${sizeMB.padStart(8)} MB  ${font}`)
  })

  console.log('\n' + '='.repeat(60))
  console.log(`字体总计: ${(totalSize / (1024 * 1024)).toFixed(2)} MB`)
  console.log('='.repeat(60) + '\n')

  console.log('💡 优化建议:')
  console.log('  1. 使用系统字体，删除所有 PingFang 字体文件')
  console.log('  2. 或只保留 PingFangSC-Regular.ttf')
  console.log('  3. 或使用字体子集化工具压缩字体\n')
}

/**
 * 检查 node_modules 大小
 */
function analyzeNodeModules() {
  console.log('\n📦 node_modules 分析\n')
  console.log('='.repeat(60))

  const nodeModulesDir = path.join(__dirname, '../node_modules')

  if (!fs.existsSync(nodeModulesDir)) {
    console.log('node_modules 目录不存在')
    return
  }

  const modules = fs.readdirSync(nodeModulesDir)
  const results = []

  for (const module of modules) {
    if (module.startsWith('.')) continue

    const modulePath = path.join(nodeModulesDir, module)
    const stat = fs.statSync(modulePath)

    if (stat.isDirectory()) {
      const size = getDirectorySize(modulePath)
      if (size > 5 * 1024 * 1024) {
        // 只显示大于 5MB 的模块
        results.push({
          name: module,
          size: size / (1024 * 1024)
        })
      }
    }
  }

  results.sort((a, b) => b.size - a.size)

  console.log('\n大型依赖 (>5MB):\n')
  results.slice(0, 20).forEach((module) => {
    console.log(`  ${module.size.toFixed(2).padStart(8)} MB  ${module.name}`)
  })

  console.log('\n' + '='.repeat(60) + '\n')
}

/**
 * 获取目录大小
 */
function getDirectorySize(dirPath) {
  let size = 0

  try {
    const items = fs.readdirSync(dirPath)

    for (const item of items) {
      const fullPath = path.join(dirPath, item)
      try {
        const stat = fs.statSync(fullPath)

        if (stat.isDirectory()) {
          size += getDirectorySize(fullPath)
        } else {
          size += stat.size
        }
      } catch (error) {
        // 忽略无法访问的文件
      }
    }
  } catch (error) {
    // 忽略无法访问的目录
  }

  return size
}

/**
 * 生成优化建议
 */
function generateRecommendations() {
  console.log('\n💡 优化建议总结\n')
  console.log('='.repeat(60))

  console.log('\n【高优先级】立即可实施:\n')
  console.log('  1. 字体优化 (预计减少 60+ MB)')
  console.log('     - 修改 CSS 使用系统字体')
  console.log('     - 删除 resources/assets/web/fonts/PingFang*.ttf')
  console.log('     - 更新 electron-builder.yml 排除字体文件\n')

  console.log('  2. 图片压缩 (预计减少 1-2 MB)')
  console.log('     - 将 PNG 转换为 WebP 格式')
  console.log('     - 压缩背景图片\n')

  console.log('  3. 文档优化 (预计减少 4+ MB)')
  console.log('     - 将文档移到在线托管')
  console.log('     - 或实现按需下载\n')

  console.log('【中优先级】需要测试:\n')
  console.log('  4. 依赖优化 (预计减少 5-10 MB)')
  console.log('     - 运行 npx depcheck 检查未使用的依赖')
  console.log('     - 考虑替换大型依赖\n')

  console.log('【低优先级】长期优化:\n')
  console.log('  5. 缓存管理')
  console.log('     - 实现自动缓存清理')
  console.log('     - 限制缓存大小\n')

  console.log('  6. 监控体积')
  console.log('     - 在 CI/CD 中添加体积检查')
  console.log('     - 每次构建报告体积变化\n')

  console.log('='.repeat(60))
  console.log('\n预期总减少: 70-80 MB (约 24%)\n')
}

// 主函数
function main() {
  console.log('\n' + '='.repeat(60))
  console.log('  Electron 打包体积优化分析')
  console.log('='.repeat(60))

  analyzeResourceSize()
  analyzeFonts()
  analyzeNodeModules()
  generateRecommendations()

  console.log('✅ 分析完成！详细报告请查看: docs/electron-package-size-optimization.md\n')
}

main()
