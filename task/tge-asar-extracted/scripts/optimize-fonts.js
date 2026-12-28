// scripts/optimize-fonts.js
// 字体子集化优化脚本

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

/**
 * 常用汉字列表（约 3500 个常用字）
 * 包括：一级常用字 (3500) + 标点符号 + 数字 + 英文字母
 */
const COMMON_CHARS = `
的一是在不了有和人这中大为上个国我以要他时来用们生到作地于出就分对成会可主发年动同工也能下过子说产种面而方后多定行学法所民得经十三之进着等部度家电力里如水化高自二理起小物现实加量都两体制机当使点从业本去把性好应开它合还因由其些然前外天政四日那社义事平形相全表间样与关各重新线内数正心反你明看原又么利比或但质气第向道命此变条只没结解问意建月公无系军很情者最立代想已通并提直题党程展五果料象员革位入常文总次品式活设及管特件长求老头基资边流路级少图山统接知较将组见计别她手角期根论运农指几九区强放决西被干做必战先回则任取据处队南给色光门即保治北造百规热领七海口东导器压志世金增争济阶油思术极交受联什认六共权收证改清己美再采转更单风切打白教速花带安场身车例真务具万每目至达走积示议声报斗完类八离华名确才科张信马节话米整空元况今集温传土许步群广石记需段研界拉林律叫且究观越织装影算低持音众书布复容儿须际商非验连断深难近矿千周委素技备半办青省列习响约支般史感劳便团往酸历市克何除消构府称太准精值号率族维划选标写存候毛亲快效斯院查江型眼王按格养易置派层片始却专状育厂京识适属圆包火住调满县局照参红细引听该铁价严龙飞
0123456789
abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ
，。！？；：""''（）【】《》、·—…
`

/**
 * 检查是否安装了 fonttools
 */
function checkFontTools() {
  try {
    execSync('pyftsubset --help', { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
}

/**
 * 使用 pyftsubset 进行字体子集化
 */
function subsetFont(inputPath, outputPath, text) {
  const textFile = path.join(__dirname, 'font-chars.txt')
  fs.writeFileSync(textFile, text, 'utf-8')

  try {
    const cmd = `pyftsubset "${inputPath}" --output-file="${outputPath}" --text-file="${textFile}" --flavor=woff2 --layout-features="*" --no-hinting`

    console.log(`  执行: ${cmd}`)
    execSync(cmd, { stdio: 'inherit' })

    // 清理临时文件
    fs.unlinkSync(textFile)

    return true
  } catch (error) {
    console.error(`  错误: ${error.message}`)
    if (fs.existsSync(textFile)) {
      fs.unlinkSync(textFile)
    }
    return false
  }
}

/**
 * 优化字体文件
 */
function optimizeFonts() {
  console.log('\n' + '='.repeat(60))
  console.log('  字体子集化优化')
  console.log('='.repeat(60) + '\n')

  // 检查 fonttools
  if (!checkFontTools()) {
    console.log('❌ 未安装 fonttools')
    console.log('\n请先安装 fonttools:')
    console.log('  pip install fonttools brotli')
    console.log('\n或使用 conda:')
    console.log('  conda install -c conda-forge fonttools brotli\n')
    return
  }

  const fontsDir = path.join(__dirname, '../src/renderer/src/assets/fonts')
  const backupDir = path.join(__dirname, '../src/renderer/src/assets/fonts-backup')

  if (!fs.existsSync(fontsDir)) {
    console.log('❌ 字体目录不存在:', fontsDir)
    return
  }

  // 创建备份目录
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true })
  }

  const fonts = fs
    .readdirSync(fontsDir)
    .filter((f) => f.startsWith('PingFang') && f.endsWith('.ttf'))

  if (fonts.length === 0) {
    console.log('❌ 未找到 PingFang 字体文件')
    return
  }

  console.log(`找到 ${fonts.length} 个字体文件:\n`)

  let totalOriginalSize = 0
  let totalOptimizedSize = 0

  for (const font of fonts) {
    const inputPath = path.join(fontsDir, font)
    const backupPath = path.join(backupDir, font)
    const outputPath = path.join(fontsDir, font.replace('.ttf', '.woff2'))

    // 备份原文件
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(inputPath, backupPath)
    }

    const originalSize = fs.statSync(inputPath).size
    totalOriginalSize += originalSize

    console.log(`处理: ${font}`)
    console.log(`  原始大小: ${(originalSize / 1024 / 1024).toFixed(2)} MB`)

    // 子集化
    const success = subsetFont(inputPath, outputPath, COMMON_CHARS)

    if (success && fs.existsSync(outputPath)) {
      const optimizedSize = fs.statSync(outputPath).size
      totalOptimizedSize += optimizedSize

      console.log(`  优化后: ${(optimizedSize / 1024 / 1024).toFixed(2)} MB`)
      console.log(`  减少: ${(((originalSize - optimizedSize) / originalSize) * 100).toFixed(1)}%`)

      // 删除原 TTF 文件
      fs.unlinkSync(inputPath)
      console.log(`  ✅ 已替换为 WOFF2 格式\n`)
    } else {
      console.log(`  ❌ 优化失败，保留原文件\n`)
    }
  }

  console.log('='.repeat(60))
  console.log(`总原始大小: ${(totalOriginalSize / 1024 / 1024).toFixed(2)} MB`)
  console.log(`总优化后: ${(totalOptimizedSize / 1024 / 1024).toFixed(2)} MB`)
  console.log(
    `总减少: ${(((totalOriginalSize - totalOptimizedSize) / totalOriginalSize) * 100).toFixed(1)}%`
  )
  console.log('='.repeat(60))

  console.log('\n✅ 优化完成！')
  console.log(`\n备份文件保存在: ${backupDir}`)
  console.log('\n⚠️  注意: 需要更新 CSS 中的字体引用')
  console.log('运行以下命令更新 CSS:')
  console.log('  npm run update-font-css\n')
}

/**
 * 恢复备份
 */
function restoreBackup() {
  const fontsDir = path.join(__dirname, '../src/renderer/src/assets/fonts')
  const backupDir = path.join(__dirname, '../src/renderer/src/assets/fonts-backup')

  if (!fs.existsSync(backupDir)) {
    console.log('❌ 备份目录不存在')
    return
  }

  const backups = fs.readdirSync(backupDir)

  console.log(`\n恢复 ${backups.length} 个字体文件...\n`)

  for (const file of backups) {
    const backupPath = path.join(backupDir, file)
    const targetPath = path.join(fontsDir, file)

    fs.copyFileSync(backupPath, targetPath)
    console.log(`✅ 已恢复: ${file}`)

    // 删除 WOFF2 文件
    const woff2Path = path.join(fontsDir, file.replace('.ttf', '.woff2'))
    if (fs.existsSync(woff2Path)) {
      fs.unlinkSync(woff2Path)
    }
  }

  console.log('\n✅ 恢复完成！\n')
}

// 主函数
const args = process.argv.slice(2)

if (args.includes('--restore')) {
  restoreBackup()
} else {
  optimizeFonts()
}
