/**
 * 显示浏览器关闭前打开的标签页
 */

const fs = require('fs')

function showOpenTabs(filePath) {
  const buffer = fs.readFileSync(filePath)

  if (buffer.length < 8 || buffer.toString('ascii', 0, 4) !== 'SNSS') {
    console.error('无效的 SNSS 文件')
    return
  }

  console.log(`\n文件: ${filePath}\n`)

  // 第一遍：收集 SetSelectedNavigationIndex (ID=7)
  const selectedNavIndexMap = new Map()
  let offset = 8

  while (offset < buffer.length - 3) {
    const recordSize = buffer.readUInt16LE(offset)
    offset += 2

    if (recordSize === 0 || offset + recordSize > buffer.length) break

    const recordId = buffer.readUInt8(offset)
    offset += 1

    const payloadSize = recordSize - 1
    const recordEnd = offset + payloadSize

    if (recordId === 7) {
      try {
        const payload = buffer.slice(offset, offset + payloadSize)
        if (payload.length >= 8) {
          const tabId = payload.readInt32LE(0)
          const navIndex = payload.readInt32LE(4)
          selectedNavIndexMap.set(tabId, navIndex)
        }
      } catch (e) {
        // 忽略
      }
    }

    offset = recordEnd
  }

  // 检查是否有关闭的标签页 (ID=3)
  offset = 8
  const closedTabs = new Set()

  while (offset < buffer.length - 3) {
    const recordSize = buffer.readUInt16LE(offset)
    offset += 2

    if (recordSize === 0 || offset + recordSize > buffer.length) break

    const recordId = buffer.readUInt8(offset)
    offset += 1

    const payloadSize = recordSize - 1
    const recordEnd = offset + payloadSize

    if (recordId === 3) {
      try {
        const payload = buffer.slice(offset, offset + payloadSize)
        if (payload.length >= 4) {
          const tabId = payload.readInt32LE(0)
          closedTabs.add(tabId)
        }
      } catch (e) {
        // 忽略
      }
    }

    offset = recordEnd
  }

  // 移除已关闭的标签页
  closedTabs.forEach((tabId) => selectedNavIndexMap.delete(tabId))

  // 第二遍：收集导航记录
  offset = 8
  const navigations = []

  while (offset < buffer.length - 3) {
    const recordSize = buffer.readUInt16LE(offset)
    offset += 2

    if (recordSize === 0 || offset + recordSize > buffer.length) break

    const recordId = buffer.readUInt8(offset)
    offset += 1

    const payloadSize = recordSize - 1
    const recordEnd = offset + payloadSize

    if (recordId === 1 || recordId === 6) {
      try {
        const payload = buffer.slice(offset, offset + payloadSize)
        let payloadOffset = 4

        const tabId = payload.readInt32LE(payloadOffset)
        payloadOffset += 4
        const navIndex = payload.readInt32LE(payloadOffset)
        payloadOffset += 4

        const urlLength = payload.readInt32LE(payloadOffset)
        payloadOffset += 4

        if (urlLength > 0 && urlLength < 10000 && payloadOffset + urlLength <= payload.length) {
          const url = payload.toString('utf8', payloadOffset, payloadOffset + urlLength)
          navigations.push({ tabId, navIndex, url })
        }
      } catch (e) {
        // 忽略
      }
    }

    offset = recordEnd
  }

  // 显示当前打开的标签页
  console.log('=== 关闭前打开的标签页 ===\n')

  if (selectedNavIndexMap.size === 0) {
    console.log('没有找到 SetSelectedNavigationIndex 记录')
    console.log('可能是 Tabs 文件，每个标签页的第一个导航记录就是当前打开的\n')

    // 按 Tab ID 分组
    const tabGroups = {}
    navigations.forEach((nav) => {
      if (!tabGroups[nav.tabId]) {
        tabGroups[nav.tabId] = []
      }
      tabGroups[nav.tabId].push(nav)
    })

    let count = 0
    Object.keys(tabGroups).forEach((tabId) => {
      const navs = tabGroups[tabId]
      // 假设索引 0 是当前的
      const currentNav = navs.find((n) => n.navIndex === 0)
      if (currentNav) {
        count++
        console.log(`${count}. ${currentNav.url}`)
      }
    })

    console.log(`\n共 ${count} 个标签页`)
  } else {
    let count = 0
    selectedNavIndexMap.forEach((navIndex, tabId) => {
      const nav = navigations.find((n) => n.tabId === tabId && n.navIndex === navIndex)
      if (nav) {
        count++
        console.log(`${count}. ${nav.url}`)
      }
    })

    console.log(`\n共 ${count} 个标签页`)
  }
}

// 主程序
const args = process.argv.slice(2)

if (args.length === 0) {
  console.log('用法: node show-open-tabs.js "Session文件路径"')
  console.log('示例: node show-open-tabs.js "Session_xxx"')
  process.exit(1)
}

const filePath = args[0]

if (!fs.existsSync(filePath)) {
  console.error('文件不存在:', filePath)
  process.exit(1)
}

showOpenTabs(filePath)
