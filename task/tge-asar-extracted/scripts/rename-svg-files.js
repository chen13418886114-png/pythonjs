/**
 * 重命名 SVG 文件，统一命名规范
 * - 移除空格
 * - 统一使用 PascalCase
 *
 * 使用方法：node scripts/rename-svg-files.js
 */

const fs = require('fs')
const path = require('path')

const iconDir = path.join(__dirname, '../src/renderer/src/assets/icon')

// 需要重命名的文件映射
const renameMap = {
  'Eye Closed.svg': 'EyeClosed.svg',
  'Add Circle.svg': 'AddCircle.svg',
  'Alt Arrow DownClose.svg': 'AltArrowDownClose.svg',
  'Check Read-Active.svg': 'CheckRead-Active.svg',
  'Check Read.svg': 'CheckRead.svg',
  'Content upload 1.svg': 'ContentUpload1.svg',
  'Empty Inbox 1.svg': 'EmptyInbox1.svg',
  'Login 5.svg': 'Login5.svg',
  'Office Apps.svg': 'OfficeApps.svg',
  'Paint Roller.svg': 'PaintRoller.svg',
  'Plate copy.svg': 'PlateCopy.svg',
  'QR Code.svg': 'QRCode.svg',
  'Widget 18.svg': 'Widget18.svg'
}

console.log('🔄 开始重命名 SVG 文件...\n')

let successCount = 0
let skipCount = 0
let errorCount = 0

for (const [oldName, newName] of Object.entries(renameMap)) {
  const oldPath = path.join(iconDir, oldName)
  const newPath = path.join(iconDir, newName)

  try {
    if (!fs.existsSync(oldPath)) {
      console.log(`⏭️  跳过: ${oldName} (文件不存在)`)
      skipCount++
      continue
    }

    if (fs.existsSync(newPath)) {
      console.log(`⚠️  跳过: ${oldName} -> ${newName} (目标文件已存在)`)
      skipCount++
      continue
    }

    fs.renameSync(oldPath, newPath)
    console.log(`✅ ${oldName} -> ${newName}`)
    successCount++
  } catch (error) {
    console.error(`❌ 重命名失败: ${oldName}`)
    console.error(`   错误: ${error.message}`)
    errorCount++
  }
}

console.log('\n' + '='.repeat(60))
console.log(`✅ 重命名完成`)
console.log(`   成功: ${successCount} 个`)
console.log(`   跳过: ${skipCount} 个`)
console.log(`   失败: ${errorCount} 个`)
console.log('='.repeat(60))

if (successCount > 0) {
  console.log('\n⚠️  请手动更新代码中的导入路径！')
  console.log('   搜索并替换以下导入：')
  Object.entries(renameMap).forEach(([oldName, newName]) => {
    console.log(`   "${oldName}" -> "${newName}"`)
  })
}
