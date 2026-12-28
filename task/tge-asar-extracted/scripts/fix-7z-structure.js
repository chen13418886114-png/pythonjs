/**
 * 修复 .7z 压缩包中多余的目录层级
 *
 * 问题：某些 .7z 文件解压后会多一层目录
 * 例如：huanjing_135.7z 解压后是 huanjing_135/chrome.exe
 * 期望：huanjing_135.7z 解压后直接是 chrome.exe
 *
 * 用法：
 *   node scripts/fix-7z-structure.js <file.7z>
 *   node scripts/fix-7z-structure.js release/core/huanjing_135.7z
 *   node scripts/fix-7z-structure.js release/core/*.7z  (批量处理)
 */

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

// 获取 7zip 可执行文件路径
function get7zipPath() {
  const basePath = path.join(__dirname, '../resources/7zip-bin')

  if (process.platform === 'darwin') {
    return path.join(basePath, 'mac', process.arch, '7za')
  }

  if (process.platform === 'win32') {
    return path.join(basePath, 'win', process.arch, '7za.exe')
  }

  return path.join(basePath, 'linux', process.arch, '7za')
}

/**
 * 检查目录是否只包含一个子目录
 */
function hasSingleSubdirectory(dir) {
  const items = fs.readdirSync(dir)

  if (items.length !== 1) {
    return null
  }

  const itemPath = path.join(dir, items[0])
  const stat = fs.statSync(itemPath)

  if (stat.isDirectory()) {
    return itemPath
  }

  return null
}

/**
 * 递归移动目录内容
 */
function moveDirectoryContents(sourceDir, targetDir) {
  const items = fs.readdirSync(sourceDir)

  for (const item of items) {
    const sourcePath = path.join(sourceDir, item)
    const targetPath = path.join(targetDir, item)

    fs.renameSync(sourcePath, targetPath)
  }
}

/**
 * 递归删除目录
 */
function removeDirectory(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

/**
 * 修复单个 .7z 文件
 */
function fix7zFile(filePath) {
  const sevenZipPath = get7zipPath()
  const fileName = path.basename(filePath, '.7z')
  const fileDir = path.dirname(filePath)
  const tempDir = path.join(fileDir, `_temp_${fileName}_${Date.now()}`)

  console.log(`\n📦 处理: ${path.basename(filePath)}`)

  try {
    // 1. 创建临时目录
    fs.mkdirSync(tempDir, { recursive: true })
    console.log(`   ✅ 创建临时目录: ${path.basename(tempDir)}`)

    // 2. 解压到临时目录
    console.log(`   📂 解压中...`)
    execSync(`"${sevenZipPath}" x "${filePath}" -o"${tempDir}" -y`, {
      stdio: 'pipe'
    })
    console.log(`   ✅ 解压完成`)

    // 3. 检查是否有多余的目录层级
    const singleSubdir = hasSingleSubdirectory(tempDir)

    if (singleSubdir) {
      console.log(`   ⚠️  检测到多余的目录层级: ${path.basename(singleSubdir)}`)

      // 4. 创建新的临时目录用于存放正确的内容
      const fixedDir = path.join(fileDir, `_fixed_${fileName}_${Date.now()}`)
      fs.mkdirSync(fixedDir, { recursive: true })

      // 5. 移动内容到正确位置
      console.log(`   🔧 修复目录结构...`)
      moveDirectoryContents(singleSubdir, fixedDir)

      // 6. 删除旧的临时目录
      removeDirectory(tempDir)

      // 7. 备份原文件
      const backupPath = filePath + '.backup'
      fs.renameSync(filePath, backupPath)
      console.log(`   💾 备份原文件: ${path.basename(backupPath)}`)

      // 8. 重新打包（进入目录内部打包，避免多余层级）
      console.log(`   📦 重新打包...`)

      // 获取所有文件和目录，使用通配符 * 而不是逐个列出
      execSync(`"${sevenZipPath}" a -t7z -mx=9 "${filePath}" *`, {
        cwd: fixedDir,
        stdio: 'pipe'
      })
      console.log(`   ✅ 重新打包完成`)

      // 9. 清理
      removeDirectory(fixedDir)
      console.log(`   🧹 清理临时文件`)

      console.log(`   ✅ 修复完成！原文件已备份为: ${path.basename(backupPath)}`)
      console.log(`   💡 如果确认无误，可以删除备份文件`)

      return true
    } else {
      console.log(`   ✅ 目录结构正常，无需修复`)
      removeDirectory(tempDir)
      return false
    }
  } catch (error) {
    console.error(`   ❌ 处理失败: ${error.message}`)
    // 清理临时目录
    removeDirectory(tempDir)
    return false
  }
}

/**
 * 主函数
 */
function main() {
  const args = process.argv.slice(2)

  if (args.length === 0) {
    console.error('❌ 错误: 请指定要处理的 .7z 文件')
    console.log('\n用法:')
    console.log('  node scripts/fix-7z-structure.js <file.7z>')
    console.log('  node scripts/fix-7z-structure.js release/core/huanjing_135.7z')
    console.log('\n批量处理:')
    console.log('  Windows: node scripts/fix-7z-structure.js release/core/*.7z')
    console.log(
      '  Linux/Mac: find release/core -name "*.7z" -exec node scripts/fix-7z-structure.js {} \\;'
    )
    process.exit(1)
  }

  console.log('🔧 7z 文件结构修复工具')
  console.log('='.repeat(60))

  let totalFiles = 0
  let fixedFiles = 0

  for (const filePath of args) {
    if (!fs.existsSync(filePath)) {
      console.log(`\n⚠️  文件不存在: ${filePath}`)
      continue
    }

    if (!filePath.endsWith('.7z')) {
      console.log(`\n⚠️  跳过非 .7z 文件: ${filePath}`)
      continue
    }

    totalFiles++
    const fixed = fix7zFile(filePath)
    if (fixed) {
      fixedFiles++
    }
  }

  console.log('\n' + '='.repeat(60))
  console.log(`📊 处理完成: 共 ${totalFiles} 个文件，修复 ${fixedFiles} 个`)

  if (fixedFiles > 0) {
    console.log('\n💡 提示:')
    console.log('  - 原文件已备份为 .backup 后缀')
    console.log('  - 请测试新文件是否正常')
    console.log('  - 确认无误后可删除 .backup 文件')
  }
}

// 运行
main()
