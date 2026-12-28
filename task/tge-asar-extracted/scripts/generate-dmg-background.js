/**
 * 生成 macOS DMG 安装背景图
 * 运行: node scripts/generate-dmg-background.js
 *
 * 需要先安装依赖: npm install canvas
 */

const fs = require('fs')
const path = require('path')

async function generateBackground() {
  let createCanvas, loadImage

  try {
    const canvas = require('canvas')
    createCanvas = canvas.createCanvas
    loadImage = canvas.loadImage
  } catch (e) {
    console.log('canvas 库未安装，请运行: npm install canvas')
    console.log('或者手动创建背景图 (926x530 像素)')
    return
  }

  const width = 926
  const height = 530
  const canvas = createCanvas(width, height)
  const ctx = canvas.getContext('2d')

  // 白色背景
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, width, height)

  // 尝试加载波浪背景
  try {
    const waveBg = await loadImage(
      path.join(__dirname, '../src/renderer/src/assets/images/wave-bg.svg')
    )
    ctx.globalAlpha = 0.3
    ctx.drawImage(waveBg, -418, -178, 1445, 1079)
    ctx.globalAlpha = 1
  } catch (e) {
    console.log('波浪背景加载失败，使用纯色背景')
  }

  // 标题 - TgeBrowser
  ctx.fillStyle = '#000000'
  ctx.font = '600 40px -apple-system, BlinkMacSystemFont, SF Pro, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('TgeBrowser', width / 2, 130)

  // 副标题 - for Mac
  ctx.font = '400 20px -apple-system, BlinkMacSystemFont, SF Pro, sans-serif'
  ctx.fillText('for Mac', width / 2, 160)

  // 底部说明文字
  ctx.fillStyle = '#b4b4b4'
  ctx.font = '400 15px -apple-system, BlinkMacSystemFont, SF Pro, sans-serif'
  ctx.fillText('Drag app to the Applications folder to install.', width / 2, 450)
  ctx.fillText('Compatible with macOS 14.6 and later versions.', width / 2, 470)
  ctx.fillText('Recommended 16GB + RAM', width / 2, 495)

  // 保存图片
  const buffer = canvas.toBuffer('image/png')
  const outputPath = path.join(__dirname, '../build/background.png')
  fs.writeFileSync(outputPath, buffer)

  console.log(`背景图已生成: ${outputPath}`)
  console.log(`尺寸: ${width}x${height}`)
}

generateBackground().catch(console.error)
