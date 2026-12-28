/**
 * 前端热更新包打包脚本（所有平台共用）
 *
 * 使用方法:
 *   node scripts/build-renderer-update.js [version] [options]
 *
 * 示例:
 *   node scripts/build-renderer-update.js 1.2.0       # 打包指定版本
 *   node scripts/build-renderer-update.js             # 使用 package.json 中的版本
 *   node scripts/build-renderer-update.js --skip-build # 跳过构建，直接打包
 *
 * 选项:
 *   --skip-build          跳过构建步骤，直接打包
 *
 * 输出:
 *   release/renderer-update/renderer-{version}.7z
 *   release/renderer-update/manifest.json
 *   release/renderer-update/api-response-{platform}.json (win/mac/linux)
 *   release/renderer-update/API-README.md
 *
 * 说明:
 *   前端热更新包是跨平台的（只包含 HTML/CSS/JavaScript），
 *   所有平台共用同一个 7z 包，无需为每个平台单独打包。
 */

const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const { execSync } = require('child_process')

// 配置
const CONFIG = {
  // 渲染进程构建输出目录
  rendererDistDir: path.join(__dirname, '../dist/renderer'),
  // 热更新包输出目录
  outputDir: path.join(__dirname, '../release/renderer-update'),
  // package.json 路径
  packageJsonPath: path.join(__dirname, '../package.json'),
  // 7zip 路径
  sevenZipDir: path.join(__dirname, '../resources/7zip-bin')
}

/**
 * 获取 7zip 可执行文件路径
 */
function get7zipPath() {
  const platform = process.platform
  const arch = process.arch

  if (platform === 'darwin') {
    return path.join(CONFIG.sevenZipDir, 'mac', arch, '7za')
  } else if (platform === 'win32') {
    return path.join(CONFIG.sevenZipDir, 'win', arch, '7za.exe')
  } else {
    return path.join(CONFIG.sevenZipDir, 'linux', arch, '7za')
  }
}

/**
 * 获取版本号
 */
function getVersion() {
  // 优先使用命令行参数
  const argVersion = process.argv[2]
  if (argVersion && !argVersion.startsWith('--')) {
    return argVersion
  }

  // 否则使用 package.json 中的 rendererVersion 或 version
  const packageJson = JSON.parse(fs.readFileSync(CONFIG.packageJsonPath, 'utf-8'))
  return packageJson.rendererVersion || packageJson.version
}

/**
 * 计算文件 SHA256 哈希
 */
function calculateHash(filePath) {
  const content = fs.readFileSync(filePath)
  return crypto.createHash('sha256').update(content).digest('hex')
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
 * 构建渲染进程
 */
function buildRenderer() {
  console.log('📦 构建渲染进程...')

  try {
    // 只构建渲染进程
    execSync('npx electron-vite build', {
      stdio: 'inherit',
      cwd: path.join(__dirname, '..')
    })
    console.log('✅ 渲染进程构建完成')
  } catch (error) {
    console.error('❌ 渲染进程构建失败:', error.message)
    process.exit(1)
  }
}

/**
 * 打包热更新 7z（所有平台共用）
 */
function createUpdate7z(version) {
  console.log(`📦 打包热更新包 v${version}...`)

  const archiveFileName = `renderer-${version}.7z`
  const archiveFilePath = path.join(CONFIG.outputDir, archiveFileName)

  // 确保输出目录存在
  ensureDir(CONFIG.outputDir)

  // 检查渲染进程构建输出是否存在
  if (!fs.existsSync(CONFIG.rendererDistDir)) {
    console.error('❌ 渲染进程构建输出不存在，请先运行构建')
    console.error(`   期望路径: ${CONFIG.rendererDistDir}`)
    process.exit(1)
  }

  // 检查 index.html 是否存在
  const indexHtml = path.join(CONFIG.rendererDistDir, 'index.html')
  if (!fs.existsSync(indexHtml)) {
    console.error('❌ index.html 不存在')
    process.exit(1)
  }

  // 删除旧的压缩包
  if (fs.existsSync(archiveFilePath)) {
    fs.unlinkSync(archiveFilePath)
  }

  // 使用 7za 压缩
  const sevenZipPath = get7zipPath()
  console.log(`   使用 7zip: ${sevenZipPath}`)

  try {
    // 7za a -t7z -mx=9 output.7z input/*
    // -mx=9 最高压缩率
    execSync(`"${sevenZipPath}" a -t7z -mx=9 "${archiveFilePath}" "${CONFIG.rendererDistDir}/*"`, {
      stdio: 'inherit',
      cwd: path.join(__dirname, '..')
    })
    console.log(`✅ 热更新包已创建: ${archiveFilePath}`)
  } catch (error) {
    console.error('❌ 7z 压缩失败:', error.message)
    process.exit(1)
  }

  return archiveFilePath
}

/**
 * 生成 manifest.json
 */
function generateManifest(version, archiveFilePath) {
  console.log('📝 生成 manifest.json...')

  const hash = calculateHash(archiveFilePath)
  const stats = fs.statSync(archiveFilePath)
  const fileName = path.basename(archiveFilePath)

  const manifest = {
    version,
    fileName,
    hash,
    size: stats.size,
    createdAt: new Date().toISOString(),
    // 这个 URL 需要根据你的 CDN 配置修改
    downloadUrl: `http://cdn-global-version.tgebrowser.com/renderer-updates/${fileName}`
  }

  const manifestPath = path.join(CONFIG.outputDir, 'manifest.json')
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2))

  console.log('✅ manifest.json 已生成')
  console.log('')
  console.log('📋 更新包信息:')
  console.log(`   版本: ${version}`)
  console.log(`   文件: ${fileName}`)
  console.log(`   大小: ${(stats.size / 1024 / 1024).toFixed(2)} MB`)
  console.log(`   SHA256: ${hash}`)
  console.log('')

  return manifest
}

/**
 * 生成服务端 API 响应示例（所有平台共用）
 */
function generateApiResponseExample(manifest) {
  // 为每个平台生成独立的示例文件（内容相同，只是 platform 字段不同）
  const platforms = [
    { name: 'win32', file: 'win32' },
    { name: 'darwin', file: 'darwin' },
    { name: 'linux', file: 'linux' }
  ]

  platforms.forEach(({ name, file }) => {
    const apiResponse = {
      version: manifest.version,
      downloadUrl: manifest.downloadUrl,
      hash: manifest.hash,
      platform: name
    }

    const examplePath = path.join(CONFIG.outputDir, `api-response-${file}.json`)
    fs.writeFileSync(examplePath, JSON.stringify(apiResponse, null, 2))
  })

  // 生成通用示例说明
  const readmePath = path.join(CONFIG.outputDir, 'API-README.md')
  const readmeContent = `# 前端热更新 API 说明

## API 端点

\`\`\`
GET /api/config/app/renderer-update?platform={platform}
\`\`\`

## 平台参数

- \`win32\` - Windows
- \`darwin\` - macOS  
- \`linux\` - Linux

## 说明

前端热更新包是跨平台的（只包含 HTML/CSS/JavaScript），所有平台共用同一个 7z 包。
服务端根据客户端的 platform 参数返回对应的响应，但 downloadUrl 和 hash 都相同。

## 响应示例

所有平台返回相同的更新包，只是 platform 字段不同：

### Windows
参考文件: \`api-response-win32.json\`

### macOS
参考文件: \`api-response-darwin.json\`

### Linux
参考文件: \`api-response-linux.json\`

## 字段说明

- \`version\`: 更新版本号
- \`downloadUrl\`: 下载地址（所有平台相同）
- \`hash\`: SHA256 哈希值，用于校验（所有平台相同）
- \`platform\`: 平台标识 (win32/darwin/linux)
`

  fs.writeFileSync(readmePath, readmeContent)

  console.log('📋 服务端 API 响应示例已生成:')
  platforms.forEach(({ file }) => {
    console.log(`   ${path.join(CONFIG.outputDir, `api-response-${file}.json`)}`)
  })
  console.log(`   ${readmePath}`)
  console.log('')
  console.log('💡 将此响应配置到你的服务端 API:')
  console.log('   GET /api/config/app/renderer-update?platform={platform}')
  console.log('   注意: 所有平台返回相同的 downloadUrl 和 hash')
  console.log('')
}

/**
 * 主函数
 */
async function main() {
  console.log('')
  console.log('🚀 前端热更新包打包工具 (7z)')
  console.log('============================')
  console.log('')

  const version = getVersion()
  console.log(`📌 版本号: ${version}`)
  console.log('')

  // 询问是否需要重新构建
  const skipBuild = process.argv.includes('--skip-build')

  if (!skipBuild) {
    buildRenderer()
  } else {
    console.log('⏭️  跳过构建步骤')
  }

  // 打包 7z（所有平台共用）
  const archiveFilePath = createUpdate7z(version)

  // 生成 manifest
  const manifest = generateManifest(version, archiveFilePath)

  // 生成 API 响应示例（为每个平台生成，但内容相同）
  generateApiResponseExample(manifest)

  console.log('✅ 打包完成!')
  console.log('')
  console.log('📁 输出文件:')
  console.log(`   ${archiveFilePath}`)
  console.log(`   ${path.join(CONFIG.outputDir, 'manifest.json')}`)
  console.log(`   ${path.join(CONFIG.outputDir, 'api-response-win32.json')}`)
  console.log(`   ${path.join(CONFIG.outputDir, 'api-response-darwin.json')}`)
  console.log(`   ${path.join(CONFIG.outputDir, 'api-response-linux.json')}`)
  console.log(`   ${path.join(CONFIG.outputDir, 'API-README.md')}`)
  console.log('')
  console.log('📤 下一步:')
  console.log('   1. 将 7z 文件上传到 CDN')
  console.log('   2. 更新服务端 API 返回的 downloadUrl')
  console.log('   3. 用户启动应用时会自动检测并下载更新')
  console.log('')
  console.log('💡 使用方法:')
  console.log('   打包: node scripts/build-renderer-update.js [version]')
  console.log('   跳过构建: node scripts/build-renderer-update.js --skip-build')
  console.log('')
}

main().catch((error) => {
  console.error('❌ 打包失败:', error)
  process.exit(1)
})
