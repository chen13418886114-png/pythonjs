/**
 * 生成应用更新 JSON 配置文件
 *
 * 用于 Electron 自动更新机制，生成包含版本、下载链接、SHA512 等信息的 JSON 文件
 *
 * 使用方法:
 *   node scripts/generate-update-json.js [platform] [version]
 *
 * 示例:
 *   node scripts/generate-update-json.js win 1.1.4
 *   node scripts/generate-update-json.js mac 1.1.4
 *   node scripts/generate-update-json.js  # 自动检测平台和版本
 */

const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

// 配置
const CONFIG = {
  // 发布文件目录
  releaseDir: path.join(__dirname, '../release'),
  // 输出目录
  outputDir: path.join(__dirname, '../release/updates'),
  // package.json 路径
  packageJsonPath: path.join(__dirname, '../package.json'),
  // API 基础 URL
  apiBaseUrl: 'https://dawnload.tgebrowser.com'
}

/**
 * 获取版本号
 */
function getVersion() {
  const argVersion = process.argv[3]
  if (argVersion) {
    return argVersion
  }

  const packageJson = JSON.parse(fs.readFileSync(CONFIG.packageJsonPath, 'utf-8'))
  return packageJson.version
}

/**
 * 获取平台
 */
function getPlatform() {
  const argPlatform = process.argv[2]
  if (argPlatform) {
    // 支持简写映射
    const platformMap = {
      win: 'win32',
      mac: 'darwin',
      win32: 'win32',
      darwin: 'darwin',
      linux: 'linux'
    }
    return platformMap[argPlatform] || argPlatform
  }

  // 自动检测当前平台
  return process.platform // 返回 win32, darwin, linux
}

/**
 * 计算文件 SHA512 哈希（十六进制格式，与 Python hashlib.sha512().hexdigest() 一致）
 */
function calculateSHA512(filePath, encoding = 'hex') {
  const hash = crypto.createHash('sha512')
  const fileBuffer = fs.readFileSync(filePath)
  hash.update(fileBuffer)
  return hash.digest(encoding)
}

/**
 * 确保目录存在
 */
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

/**
 * 查找发布文件
 */
function findReleaseFile(platform, version) {
  const patterns = {
    win32: [`TgeBrowser_x64_${version}.exe`, `TgeBrowser_x64_${version}.zip`],
    darwin: [`TgeBrowser_arm64_${version}.dmg`, `TgeBrowser_arm64_${version}.zip`],
    // Linux: electron-builder 使用不同的 arch 命名
    // AppImage: x86_64 (electron-builder 默认行为)
    // deb/snap: amd64
    linux: [
      `TgeBrowser_x86_64_${version}.AppImage`,
      `tgebrowser_x86_64_${version}.AppImage`, // 小写名称备选
      `TgeBrowser_amd64_${version}.deb`,
      `TgeBrowser_amd64_${version}.snap`
    ]
  }

  const filePatterns = patterns[platform] || patterns.win32

  // 搜索目录：release 根目录 + 子目录 (如 release/mac-arm64/)
  const searchDirs = [CONFIG.releaseDir]
  try {
    const subDirs = fs.readdirSync(CONFIG.releaseDir).filter((d) => {
      const fullPath = path.join(CONFIG.releaseDir, d)
      return fs.statSync(fullPath).isDirectory()
    })
    searchDirs.push(...subDirs.map((d) => path.join(CONFIG.releaseDir, d)))
  } catch {
    // 目录不存在，忽略
  }

  for (const dir of searchDirs) {
    for (const pattern of filePatterns) {
      const filePath = path.join(dir, pattern)
      if (fs.existsSync(filePath)) {
        return filePath
      }
    }
  }

  return null
}

/**
 * 生成更新 JSON
 */
function generateUpdateJson(platform, version, filePath) {
  console.log(`📝 生成更新 JSON 配置...`)

  const fileName = path.basename(filePath)
  const stats = fs.statSync(filePath)
  const sha512 = calculateSHA512(filePath)

  const updateData = {
    version: version,
    time: new Date().toISOString().split('T')[0], // YYYY-MM-DD 格式
    download_url: `${CONFIG.apiBaseUrl}/${fileName}`,
    sha512: sha512,
    file_size: stats.size,
    platform: platform
  }

  // 确保输出目录存在
  ensureDir(CONFIG.outputDir)

  // 生成平台特定的 JSON 文件
  const outputFileName = `update-${platform}-${version}.json`
  const outputPath = path.join(CONFIG.outputDir, outputFileName)
  fs.writeFileSync(outputPath, JSON.stringify(updateData, null, 2))

  console.log('✅ 更新 JSON 已生成')
  console.log('')
  console.log('📋 更新信息:')
  console.log(`   版本: ${version}`)
  console.log(`   平台: ${platform}`)
  console.log(`   文件: ${fileName}`)
  console.log(`   大小: ${(stats.size / 1024 / 1024).toFixed(2)} MB`)
  console.log(`   SHA512: ${sha512.substring(0, 32)}...`)
  console.log(`   下载链接: ${updateData.download_url}`)
  console.log('')

  return { updateData, outputPath }
}

/**
 * 生成 latest.yml (用于 electron-updater)
 */
function generateLatestYml(platform, version, filePath) {
  const fileName = path.basename(filePath)
  const stats = fs.statSync(filePath)

  let ymlContent = ''

  if (platform === 'win32') {
    // Windows: electron-updater 要求 base64 格式的 sha512
    const sha512 = calculateSHA512(filePath, 'base64')
    ymlContent = `version: ${version}
files:
  - url: ${fileName}
    sha512: ${sha512}
    size: ${stats.size}
path: ${fileName}
sha512: ${sha512}
releaseDate: ${new Date().toISOString()}
`
  } else if (platform === 'darwin') {
    // macOS: electron-updater 要求 base64 格式的 sha512
    const sha512 = calculateSHA512(filePath, 'base64')
    ymlContent = `version: ${version}
files:
  - url: ${fileName}
    sha512: ${sha512}
    size: ${stats.size}
path: ${fileName}
sha512: ${sha512}
releaseDate: ${new Date().toISOString()}
`
  }

  if (ymlContent) {
    const ymlFileName = platform === 'win32' ? 'latest.yml' : 'latest-mac.yml'
    const ymlPath = path.join(CONFIG.outputDir, ymlFileName)
    fs.writeFileSync(ymlPath, ymlContent)
    console.log(`✅ ${ymlFileName} 已生成`)
    return ymlPath
  }

  return null
}

/**
 * 主函数
 */
async function main() {
  console.log('')
  console.log('🚀 应用更新 JSON 生成工具')
  console.log('============================')
  console.log('')

  const platform = getPlatform()
  const version = getVersion()

  console.log(`📌 平台: ${platform}`)
  console.log(`📌 版本: ${version}`)
  console.log('')

  // 查找发布文件
  console.log('🔍 查找发布文件...')
  const filePath = findReleaseFile(platform, version)

  if (!filePath) {
    console.error(`❌ 未找到发布文件`)
    console.error(`   平台: ${platform}`)
    console.error(`   版本: ${version}`)
    console.error(`   搜索目录: ${CONFIG.releaseDir}`)
    console.error('')
    console.error('💡 请先运行构建命令:')
    console.error(`   npm run build:${platform}`)
    process.exit(1)
  }

  console.log(`✅ 找到发布文件: ${path.basename(filePath)}`)
  console.log('')

  // 生成更新 JSON
  const { updateData, outputPath } = generateUpdateJson(platform, version, filePath)

  // 生成 latest.yml (用于 electron-updater)
  const ymlPath = generateLatestYml(platform, version, filePath)

  console.log('✅ 生成完成!')
  console.log('')
  console.log('📁 输出文件:')
  console.log(`   ${outputPath}`)
  if (ymlPath) {
    console.log(`   ${ymlPath}`)
  }
  console.log('')
  console.log('📤 下一步:')
  console.log('   1. 将发布文件上传到更新服务器')
  console.log('   2. 将 JSON/YML 文件上传到更新服务器')
  console.log('   3. 更新 dev-app-update.yml 中的 URL')
  console.log('   4. 客户端将自动检测并下载更新')
  console.log('')
}

main().catch((error) => {
  console.error('❌ 生成失败:', error)
  process.exit(1)
})
