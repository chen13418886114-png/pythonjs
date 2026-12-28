/**
 * 生成完整性校验清单
 *
 * 在构建完成后运行，生成关键文件的 SHA512 哈希值
 * 用于运行时完整性验证
 *
 * 使用方法:
 *   node scripts/generate-integrity-manifest.js [platform]
 *
 * 示例:
 *   node scripts/generate-integrity-manifest.js win32
 *   node scripts/generate-integrity-manifest.js darwin
 *   node scripts/generate-integrity-manifest.js  # 自动检测平台
 */

const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

/**
 * 获取平台
 */
function getPlatform() {
  const argPlatform = process.argv[2]
  if (argPlatform) {
    const platformMap = {
      win: 'win32',
      mac: 'darwin',
      win32: 'win32',
      darwin: 'darwin',
      linux: 'linux'
    }
    return platformMap[argPlatform] || argPlatform
  }
  return process.platform
}

/**
 * 获取发布目录
 */
function getReleaseDir(platform) {
  const baseDir = path.join(__dirname, '../release')

  const dirMap = {
    win32: path.join(baseDir, 'win-unpacked/resources'),
    darwin: path.join(baseDir, 'mac/TgeBrowser.app/Contents/Resources'),
    linux: path.join(baseDir, 'linux-unpacked/resources')
  }

  return dirMap[platform] || dirMap.win32
}

/**
 * 递归扫描目录获取所有文件
 */
function getAllFiles(dir, baseDir = dir, fileList = []) {
  const files = fs.readdirSync(dir)

  for (const file of files) {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)

    if (stat.isDirectory()) {
      // 递归扫描子目录
      getAllFiles(filePath, baseDir, fileList)
    } else {
      // 计算相对路径
      const relativePath = path.relative(baseDir, filePath).replace(/\\/g, '/')
      fileList.push(relativePath)
    }
  }

  return fileList
}

// 配置
const platform = getPlatform()
const CONFIG = {
  // 发布文件目录
  releaseDir: getReleaseDir(platform),
  // 输出文件路径
  outputPath: path.join(getReleaseDir(platform), 'integrity-manifest.json'),
  // 是否扫描所有文件（true=所有文件，false=仅关键文件）
  scanAllFiles: false, // 改为 false 只扫描关键文件
  // 关键文件列表（当 scanAllFiles=false 时使用）
  criticalFiles: ['app.asar', 'app-update.yml', ...(platform === 'win32' ? ['elevate.exe'] : [])],
  // 排除的文件模式（正则表达式）
  excludePatterns: [
    /^integrity-manifest\.json$/, // 排除清单文件本身
    /\.log$/, // 排除日志文件
    /\.tmp$/, // 排除临时文件
    /^\.DS_Store$/ // 排除 macOS 系统文件
  ]
}

/**
 * 计算文件 SHA512 哈希
 */
function calculateSHA512(filePath) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha512')
    const stream = fs.createReadStream(filePath)

    stream.on('data', (data) => hash.update(data))
    stream.on('end', () => resolve(hash.digest('hex')))
    stream.on('error', reject)
  })
}

/**
 * 生成完整性清单
 */
async function generateManifest() {
  console.log('')
  console.log('🔒 生成完整性校验清单')
  console.log('============================')
  console.log('')
  console.log(`📌 平台: ${platform}`)
  console.log(`📌 扫描模式: ${CONFIG.scanAllFiles ? '所有文件' : '仅关键文件'}`)
  console.log('')

  // 检查发布目录是否存在
  if (!fs.existsSync(CONFIG.releaseDir)) {
    console.error(`❌ 发布目录不存在: ${CONFIG.releaseDir}`)
    console.error('')
    console.error('💡 请先运行构建命令:')
    console.error(`   npm run build:${platform === 'darwin' ? 'mac' : platform}`)
    process.exit(1)
  }

  const manifest = {
    version: '1.0.0',
    platform: platform,
    generatedAt: new Date().toISOString(),
    scanMode: CONFIG.scanAllFiles ? 'all' : 'critical',
    files: {}
  }

  console.log(`📁 扫描目录: ${CONFIG.releaseDir}`)
  console.log('')

  let successCount = 0
  let failCount = 0
  let skippedCount = 0

  // 获取要处理的文件列表
  let filesToProcess = []

  if (CONFIG.scanAllFiles) {
    // 扫描所有文件
    console.log('🔍 扫描所有文件...')
    filesToProcess = getAllFiles(CONFIG.releaseDir)
    console.log(`📊 找到 ${filesToProcess.length} 个文件`)
    console.log('')
  } else {
    // 仅处理关键文件
    filesToProcess = CONFIG.criticalFiles
  }

  // 处理每个文件
  for (const file of filesToProcess) {
    const filePath = CONFIG.scanAllFiles
      ? path.join(CONFIG.releaseDir, file)
      : path.join(CONFIG.releaseDir, file)

    try {
      // 检查是否应该排除
      const shouldExclude = CONFIG.excludePatterns.some((pattern) => pattern.test(file))
      if (shouldExclude) {
        skippedCount++
        continue
      }

      if (!fs.existsSync(filePath)) {
        console.log(`⚠️  跳过: ${file} (文件不存在)`)
        failCount++
        continue
      }

      const stats = fs.statSync(filePath)
      const hash = await calculateSHA512(filePath)

      manifest.files[file] = {
        sha512: hash,
        size: stats.size,
        modified: stats.mtime.toISOString()
      }

      // 只显示前 20 个文件的详细信息，避免输出过多
      if (successCount < 20) {
        console.log(`✅ ${file}`)
        console.log(`   SHA512: ${hash.substring(0, 32)}...`)
        console.log(`   大小: ${(stats.size / 1024).toFixed(2)} KB`)
        console.log('')
      } else if (successCount === 20) {
        console.log('... 更多文件处理中 ...')
        console.log('')
      }

      successCount++
    } catch (error) {
      console.error(`❌ 处理失败: ${file}`)
      console.error(`   错误: ${error.message}`)
      console.log('')
      failCount++
    }
  }

  // 确保输出目录存在
  const outputDir = path.dirname(CONFIG.outputPath)
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  // 写入清单文件
  fs.writeFileSync(CONFIG.outputPath, JSON.stringify(manifest, null, 2))

  console.log('============================')
  console.log(`✅ 完整性清单已生成: ${CONFIG.outputPath}`)
  console.log(`📊 统计:`)
  console.log(`   成功: ${successCount} 个`)
  console.log(`   失败: ${failCount} 个`)
  console.log(`   跳过: ${skippedCount} 个`)
  console.log(`   总计: ${successCount + failCount + skippedCount} 个`)
  console.log('')

  if (failCount > 0) {
    console.warn('⚠️ 部分文件未能生成哈希，请检查构建输出')
  }
}

/**
 * 主函数
 */
async function main() {
  try {
    await generateManifest()
  } catch (error) {
    console.error('❌ 生成失败:', error)
    process.exit(1)
  }
}

main()
