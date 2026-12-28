#!/usr/bin/env node

/**
 * 为指定目录中的 .7z 文件生成对应的 JSON 元数据文件
 *
 * 用法: node scripts/generate-version-json.js <directory> [--force]
 * 示例: node scripts/generate-version-json.js release/core
 *       node scripts/generate-version-json.js release/core --force  (强制覆盖已存在的 JSON)
 */

const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

// 从命令行参数获取目录
const args = process.argv.slice(2)
const forceUpdate = args.includes('--force')
const targetDir = args.find((arg) => !arg.startsWith('--'))

if (!targetDir) {
  console.error('❌ 错误: 请指定目标目录')
  console.log('用法: node scripts/generate-version-json.js <directory> [--force]')
  console.log('示例: node scripts/generate-version-json.js release/core')
  console.log('      node scripts/generate-version-json.js release/core --force')
  process.exit(1)
}

// 检查目录是否存在
if (!fs.existsSync(targetDir)) {
  console.error(`❌ 错误: 目录不存在: ${targetDir}`)
  process.exit(1)
}

/**
 * 计算文件的 SHA512 哈希值（流式读取，适合大文件）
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
 * 从文件名解析版本信息
 * 例如: huanjing_135_20260120.7z -> { label: '135', date: '20260120', platform: 'win32' }
 *       huanjing_135_20260119_arm64.7z -> { label: '135', date: '20260119', platform: 'darwin' }
 */
function parseFileName(fileName) {
  const nameWithoutExt = fileName.replace(/\.7z$/, '')
  const parts = nameWithoutExt.split('_')

  // 基本格式: huanjing_VERSION_DATE[_ARCH]
  const label = parts[1] || 'unknown'
  const date = parts[2] || new Date().toISOString().split('T')[0].replace(/-/g, '')
  const arch = parts[3] || null // arm64 或 null (表示 x64)

  // 确定平台
  // arm64 = macOS (darwin)
  // 无 arch 后缀 = Windows (win32)
  let platform = 'win32'
  if (arch === 'arm64') {
    platform = 'darwin'
  }

  return { label, date, arch, platform, nameWithoutExt }
}

/**
 * 生成 JSON 元数据
 */
async function generateJSON(filePath) {
  const fileName = path.basename(filePath)
  const { label, nameWithoutExt, platform } = parseFileName(fileName)

  console.log(`\n📦 处理文件: ${fileName}`)

  // 计算文件大小
  const stats = fs.statSync(filePath)
  const fileSize = stats.size
  console.log(`   文件大小: ${(fileSize / 1024 / 1024).toFixed(2)} MB`)

  // 计算 SHA512
  console.log(`   计算 SHA512...`)
  const sha512 = await calculateSHA512(filePath)
  console.log(`   SHA512: ${sha512.substring(0, 16)}...`)

  // 生成下载 URL
  const cdnBaseUrl =
    process.env.CDN_BASE_URL || 'https://cdn-global-version.tgebrowser.com/core-20260821'
  const downloadUrl = `${cdnBaseUrl}/${fileName}`

  // 生成 JSON 对象
  const jsonData = {
    label: label,
    name: nameWithoutExt,
    value: downloadUrl,
    description: '正式版本',
    recommended: false,
    sha512: sha512,
    file_size: fileSize,
    platform: platform
  }

  // 写入 JSON 文件
  const jsonFilePath = filePath.replace(/\.7z$/, '.json')
  fs.writeFileSync(jsonFilePath, JSON.stringify(jsonData, null, 2), 'utf8')
  console.log(`   ✅ 已生成: ${path.basename(jsonFilePath)}`)

  return jsonFilePath
}

/**
 * 主函数
 */
async function main() {
  console.log(`🔍 扫描目录: ${targetDir}`)

  // 读取目录中的所有文件
  const files = fs.readdirSync(targetDir)

  // 筛选出 .7z 文件
  const sevenZipFiles = files.filter((file) => file.endsWith('.7z'))

  if (sevenZipFiles.length === 0) {
    console.log('⚠️  未找到 .7z 文件')
    return
  }

  console.log(`📋 找到 ${sevenZipFiles.length} 个 .7z 文件`)

  // 为每个 .7z 文件生成 JSON
  let successCount = 0
  let skipCount = 0

  for (const file of sevenZipFiles) {
    const filePath = path.join(targetDir, file)
    const jsonPath = filePath.replace(/\.7z$/, '.json')

    // 检查 JSON 是否已存在
    if (fs.existsSync(jsonPath) && !forceUpdate) {
      console.log(`\n⏭️  跳过 ${file} (JSON 已存在，使用 --force 强制更新)`)
      skipCount++
      continue
    }

    if (fs.existsSync(jsonPath) && forceUpdate) {
      console.log(`\n🔄 强制更新 ${file}`)
    }

    try {
      await generateJSON(filePath)
      successCount++
    } catch (error) {
      console.error(`\n❌ 处理 ${file} 时出错:`, error.message)
    }
  }

  console.log(`\n✨ 完成!`)
  console.log(`   成功: ${successCount} 个`)
  console.log(`   跳过: ${skipCount} 个`)
  console.log(`   总计: ${sevenZipFiles.length} 个`)
}

// 运行主函数
main()
