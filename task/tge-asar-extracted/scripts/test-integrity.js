/**
 * 完整性校验测试工具
 * 
 * 用于测试打包后的应用完整性校验功能
 * 
 * 使用方法:
 *   node scripts/test-integrity.js [test-type]
 * 
 * 测试类型:
 *   delete-asar    - 删除 app.asar 文件（模拟杀毒软件删除）
 *   modify-asar    - 修改 app.asar 文件（模拟文件篡改）
 *   delete-yml     - 删除 app-update.yml 文件
 *   modify-yml     - 修改 app-update.yml 文件
 *   delete-manifest - 删除完整性清单文件（测试无清单情况）
 *   restore        - 恢复所有备份文件
 *   backup         - 仅备份文件（不破坏）
 *   status         - 显示当前状态
 * 
 * 测试流程:
 *   1. npm run build:win              # 打包应用
 *   2. node scripts/test-integrity.js delete-asar  # 删除文件
 *   3. 启动 release/win-unpacked/TgeBrowser.exe   # 测试
 *   4. node scripts/test-integrity.js restore      # 恢复
 * 
 * 示例:
 *   node scripts/test-integrity.js delete-asar
 *   node scripts/test-integrity.js restore
 */

const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

// 配置
const CONFIG = {
  // 打包后的应用目录
  appDir: path.join(__dirname, '../release/win-unpacked'),
  resourcesDir: path.join(__dirname, '../release/win-unpacked/resources'),
  // 备份目录
  backupDir: path.join(__dirname, '../release/.integrity-test-backup')
}

// 关键文件列表
const FILES = {
  asar: path.join(CONFIG.resourcesDir, 'app.asar'),
  yml: path.join(CONFIG.resourcesDir, 'app-update.yml'),
  manifest: path.join(CONFIG.resourcesDir, 'integrity-manifest.json')
}

/**
 * 检查应用是否已打包
 */
function checkAppExists() {
  if (!fs.existsSync(CONFIG.appDir)) {
    console.error('❌ 未找到打包后的应用')
    console.error(`   路径: ${CONFIG.appDir}`)
    console.error('')
    console.error('💡 请先运行构建命令:')
    console.error('   npm run build:win')
    process.exit(1)
  }

  if (!fs.existsSync(FILES.asar)) {
    console.error('❌ 未找到 app.asar 文件')
    console.error(`   路径: ${FILES.asar}`)
    process.exit(1)
  }

  console.log('✅ 找到打包后的应用')
  console.log(`   路径: ${CONFIG.appDir}`)
  console.log('')
}

/**
 * 备份文件
 */
function backupFiles() {
  console.log('📦 备份关键文件...')
  
  if (!fs.existsSync(CONFIG.backupDir)) {
    fs.mkdirSync(CONFIG.backupDir, { recursive: true })
  }

  let backupCount = 0

  for (const [name, filePath] of Object.entries(FILES)) {
    if (fs.existsSync(filePath)) {
      const backupPath = path.join(CONFIG.backupDir, path.basename(filePath))
      
      // 如果备份已存在，跳过
      if (fs.existsSync(backupPath)) {
        console.log(`⚠️  备份已存在，跳过: ${name}`)
        continue
      }

      fs.copyFileSync(filePath, backupPath)
      console.log(`✅ 已备份: ${name}`)
      backupCount++
    }
  }

  console.log('')
  console.log(`📊 备份完成: ${backupCount} 个文件`)
  console.log(`📁 备份位置: ${CONFIG.backupDir}`)
  console.log('')
}

/**
 * 恢复文件
 */
function restoreFiles() {
  console.log('🔄 恢复备份文件...')

  if (!fs.existsSync(CONFIG.backupDir)) {
    console.error('❌ 未找到备份目录')
    console.error('   请先运行测试创建备份')
    process.exit(1)
  }

  let restoreCount = 0

  for (const [name, filePath] of Object.entries(FILES)) {
    const backupPath = path.join(CONFIG.backupDir, path.basename(filePath))
    
    if (fs.existsSync(backupPath)) {
      fs.copyFileSync(backupPath, filePath)
      console.log(`✅ 已恢复: ${name}`)
      restoreCount++
    }
  }

  console.log('')
  console.log(`📊 恢复完成: ${restoreCount} 个文件`)
  console.log('')
}

/**
 * 删除文件（模拟杀毒软件删除）
 */
function deleteFile(fileKey) {
  const filePath = FILES[fileKey]
  const fileName = path.basename(filePath)

  console.log(`🗑️  删除文件: ${fileName}`)
  console.log(`   路径: ${filePath}`)
  console.log('')

  if (!fs.existsSync(filePath)) {
    console.error('❌ 文件不存在')
    process.exit(1)
  }

  // 先备份
  backupFiles()

  // 删除文件
  fs.unlinkSync(filePath)
  console.log('✅ 文件已删除')
  console.log('')
  console.log('🧪 测试准备完成！')
  console.log('')
  console.log('📝 下一步:')
  console.log('   1. 启动应用: release/win-unpacked/TgeBrowser.exe')
  console.log('   2. 观察完整性校验提示')
  console.log('   3. 测试完成后运行: node scripts/test-integrity.js restore')
  console.log('')
}

/**
 * 修改文件（模拟文件篡改）
 */
function modifyFile(fileKey) {
  const filePath = FILES[fileKey]
  const fileName = path.basename(filePath)

  console.log(`✏️  修改文件: ${fileName}`)
  console.log(`   路径: ${filePath}`)
  console.log('')

  if (!fs.existsSync(filePath)) {
    console.error('❌ 文件不存在')
    process.exit(1)
  }

  // 先备份
  backupFiles()

  // 读取文件
  const content = fs.readFileSync(filePath)
  
  // 在文件末尾添加随机数据（破坏哈希）
  const tamperedContent = Buffer.concat([
    content,
    Buffer.from(`\n// Tampered at ${new Date().toISOString()}\n`)
  ])

  // 写回文件
  fs.writeFileSync(filePath, tamperedContent)
  
  console.log('✅ 文件已修改（添加了篡改标记）')
  console.log('')
  console.log('🧪 测试准备完成！')
  console.log('')
  console.log('📝 下一步:')
  console.log('   1. 启动应用: release/win-unpacked/TgeBrowser.exe')
  console.log('   2. 观察完整性校验提示')
  console.log('   3. 测试完成后运行: node scripts/test-integrity.js restore')
  console.log('')
}

/**
 * 显示当前状态
 */
function showStatus() {
  console.log('📊 当前状态')
  console.log('============================')
  console.log('')

  for (const [name, filePath] of Object.entries(FILES)) {
    const exists = fs.existsSync(filePath)
    const backupPath = path.join(CONFIG.backupDir, path.basename(filePath))
    const hasBackup = fs.existsSync(backupPath)

    console.log(`${name}:`)
    console.log(`  文件: ${exists ? '✅ 存在' : '❌ 不存在'}`)
    console.log(`  备份: ${hasBackup ? '✅ 存在' : '⚠️  不存在'}`)
    
    if (exists) {
      const stats = fs.statSync(filePath)
      console.log(`  大小: ${(stats.size / 1024).toFixed(2)} KB`)
    }
    console.log('')
  }
}

/**
 * 主函数
 */
function main() {
  const testType = process.argv[2]

  console.log('')
  console.log('🧪 完整性校验测试工具')
  console.log('============================')
  console.log('')

  if (!testType) {
    console.log('使用方法:')
    console.log('  node scripts/test-integrity.js [test-type]')
    console.log('')
    console.log('测试类型:')
    console.log('  delete-asar     - 删除 app.asar（模拟杀毒软件删除）')
    console.log('  modify-asar     - 修改 app.asar（模拟文件篡改）')
    console.log('  delete-yml      - 删除 app-update.yml')
    console.log('  modify-yml      - 修改 app-update.yml')
    console.log('  delete-manifest - 删除完整性清单（测试无清单情况）')
    console.log('  restore         - 恢复所有备份文件')
    console.log('  backup          - 仅备份文件（不破坏）')
    console.log('  status          - 显示当前状态')
    console.log('')
    console.log('完整测试流程:')
    console.log('  1. npm run build:win')
    console.log('  2. node scripts/test-integrity.js delete-asar')
    console.log('  3. 启动 release/win-unpacked/TgeBrowser.exe')
    console.log('  4. 观察完整性校验提示')
    console.log('  5. node scripts/test-integrity.js restore')
    console.log('')
    console.log('示例:')
    console.log('  node scripts/test-integrity.js delete-asar')
    console.log('  node scripts/test-integrity.js restore')
    console.log('')
    process.exit(0)
  }

  // 检查应用是否存在（除了 restore 命令）
  if (testType !== 'restore' && testType !== 'status') {
    checkAppExists()
  }

  switch (testType) {
    case 'delete-asar':
      deleteFile('asar')
      break

    case 'modify-asar':
      modifyFile('asar')
      break

    case 'delete-yml':
      deleteFile('yml')
      break

    case 'modify-yml':
      modifyFile('yml')
      break

    case 'delete-manifest':
      deleteFile('manifest')
      break

    case 'backup':
      checkAppExists()
      backupFiles()
      console.log('✅ 备份完成')
      console.log('')
      break

    case 'restore':
      restoreFiles()
      console.log('✅ 恢复完成')
      console.log('')
      console.log('📝 现在可以重新测试正常启动')
      console.log('')
      break

    case 'status':
      showStatus()
      break

    default:
      console.error(`❌ 未知的测试类型: ${testType}`)
      console.error('')
      console.error('运行 node scripts/test-integrity.js 查看帮助')
      process.exit(1)
  }
}

main()
