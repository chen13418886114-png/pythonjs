const fs = require('fs')
const path = require('path')

const src = path.join(__dirname, '../src/main/native/build/Release/dpapiAddon.node')
const dest1 = path.join(__dirname, '../resources/dpapiAddon.node')
const dest2 = path.join(__dirname, '../dist/resources/dpapiAddon.node')

// 确保目录存在
const resourcesDir = path.dirname(dest1)
if (!fs.existsSync(resourcesDir)) {
  fs.mkdirSync(resourcesDir, { recursive: true })
}

const distResourcesDir = path.dirname(dest2)
if (!fs.existsSync(distResourcesDir)) {
  fs.mkdirSync(distResourcesDir, { recursive: true })
}

// 检查文件是否被占用（尝试以独占写模式打开）
function isFileLocked(filePath) {
  if (!fs.existsSync(filePath)) return false
  try {
    const fd = fs.openSync(filePath, 'r+')
    fs.closeSync(fd)
    return false
  } catch (e) {
    return true
  }
}

// 复制文件
if (fs.existsSync(src)) {
  if (isFileLocked(dest1)) {
    console.warn(`⚠ Skipped resources/dpapiAddon.node (file is in use)`)
  } else {
    fs.copyFileSync(src, dest1)
    console.log(`✓ Copied dpapiAddon.node to resources/`)
  }

  if (isFileLocked(dest2)) {
    console.warn(`⚠ Skipped dist/resources/dpapiAddon.node (file is in use)`)
  } else {
    fs.copyFileSync(src, dest2)
    console.log(`✓ Copied dpapiAddon.node to dist/resources/`)
  }
} else {
  console.error(`✗ Source file not found: ${src}`)
  process.exit(1)
}
