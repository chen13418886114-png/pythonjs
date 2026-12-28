// scripts/update-font-css.js
// 自动更新字体 CSS 引用

const fs = require('fs')
const path = require('path')

function updateFontCSS() {
  const cssPath = path.join(__dirname, '../src/renderer/src/assets/fonts/fonts.css')

  if (!fs.existsSync(cssPath)) {
    console.log('❌ 未找到 fonts.css')
    return
  }

  let css = fs.readFileSync(cssPath, 'utf-8')

  // 将 .ttf 替换为 .woff2
  css = css.replace(/\.ttf'\) format\('truetype'\)/g, ".woff2') format('woff2')")

  fs.writeFileSync(cssPath, css, 'utf-8')

  console.log('✅ 已更新 fonts.css，将 TTF 引用改为 WOFF2\n')
}

updateFontCSS()
