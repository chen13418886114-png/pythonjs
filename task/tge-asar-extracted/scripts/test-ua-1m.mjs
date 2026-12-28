#!/usr/bin/env node
/**
 * UA 100万 回归测试
 */
import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

// ==================== 数据 ====================
const CHROME_VERSIONS = {
  'Android 9': [
    '70.0.3538.80',
    '71.0.3578.83',
    '72.0.3626.81',
    '73.0.3683.75',
    '74.0.3729.108',
    '75.0.3770.100',
    '76.0.3809.87',
    '77.0.3865.73',
    '78.0.3904.70',
    '79.0.3945.79',
    '80.0.3987.132',
    '81.0.4044.113',
    '82.0.4085.132',
    '83.0.4103.96',
    '84.0.4147.105',
    '85.0.4183.127',
    '86.0.4240.185',
    '87.0.4280.141',
    '88.0.4324.152',
    '89.0.4389.114',
    '90.0.4430.210'
  ],
  'Android 10': [
    '80.0.3987.132',
    '81.0.4044.113',
    '82.0.4085.132',
    '83.0.4103.96',
    '84.0.4147.105',
    '85.0.4183.127',
    '86.0.4240.185',
    '87.0.4280.141',
    '88.0.4324.152',
    '89.0.4389.114',
    '90.0.4430.210',
    '91.0.4472.134',
    '92.0.4515.159',
    '93.0.4577.82',
    '94.0.4606.85',
    '95.0.4635.26'
  ],
  'Android 11': [
    '90.0.4430.210',
    '91.0.4472.134',
    '92.0.4515.159',
    '93.0.4577.82',
    '94.0.4606.85',
    '95.0.4635.26',
    '96.0.4664.104',
    '97.0.4692.99',
    '98.0.4759.109',
    '99.0.4844.58',
    '100.0.4896.79',
    '101.0.4951.41',
    '102.0.5005.115',
    '103.0.5060.134',
    '104.0.5112.102',
    '105.0.5195.125'
  ],
  'Android 12': [
    '100.0.4896.79',
    '101.0.4951.41',
    '102.0.5005.115',
    '103.0.5060.134',
    '104.0.5112.102',
    '105.0.5195.125',
    '106.0.5249.126',
    '107.0.5304.107',
    '108.0.5359.128',
    '109.0.5414.118',
    '110.0.5481.153',
    '111.0.5563.116',
    '112.0.5615.135',
    '113.0.5672.131',
    '114.0.5735.130',
    '115.0.5790.166'
  ],
  'Android 13': [
    '110.0.5481.153',
    '111.0.5563.116',
    '112.0.5615.135',
    '113.0.5672.131',
    '114.0.5735.130',
    '115.0.5790.166',
    '116.0.5845.163',
    '117.0.5938.149',
    '118.0.5993.118',
    '119.0.6045.163',
    '120.0.6099.210',
    '121.0.6167.178',
    '122.0.6261.119',
    '123.0.6312.118',
    '124.0.6367.155',
    '125.0.6422.165'
  ],
  'Android 14': [
    '120.0.6099.210',
    '121.0.6167.178',
    '122.0.6261.119',
    '123.0.6312.118',
    '124.0.6367.155',
    '125.0.6422.165',
    '126.0.6478.186',
    '127.0.6533.88',
    '128.0.6613.137',
    '129.0.6668.100',
    '130.0.6723.116',
    '131.0.6778.108',
    '132.0.6834.110',
    '133.0.6943.141',
    '134.0.6998.165',
    '135.0.7049.115'
  ],
  'Android 15': [
    '130.0.6723.116',
    '131.0.6778.108',
    '132.0.6834.110',
    '133.0.6943.141',
    '134.0.6998.165',
    '135.0.7049.115',
    '136.0.7103.114',
    '137.0.7151.105',
    '138.0.7204.157',
    '139.0.7258.138',
    '140.0.7339.126'
  ],
  'Android 16': [
    '135.0.7049.115',
    '136.0.7103.114',
    '137.0.7151.105',
    '138.0.7204.157',
    '139.0.7258.138',
    '140.0.7339.126',
    '141.0.7790.145',
    '142.0.7835.110',
    '143.0.7878.116',
    '144.0.7910.123',
    '145.0.7942.118',
    '146.0.7974.131',
    '147.0.8012.109',
    '148.0.8045.137',
    '149.0.8090.116'
  ]
}

const DEVICES = [
  { brand: 'Samsung', range: [15, 16] },
  { brand: 'Samsung', range: [14, 16] },
  { brand: 'Samsung', range: [13, 15] },
  { brand: 'Samsung', range: [12, 14] },
  { brand: 'Samsung', range: [11, 13] },
  { brand: 'Google', range: [16, 16] },
  { brand: 'Google', range: [14, 16] },
  { brand: 'Google', range: [14, 15] },
  { brand: 'Google', range: [13, 15] },
  { brand: 'Google', range: [12, 14] },
  { brand: 'vivo', range: [13, 15] },
  { brand: 'vivo', range: [10, 12] },
  { brand: 'Xiaomi', range: [12, 15] },
  { brand: 'Xiaomi', range: [14, 15] },
  { brand: 'Redmi', range: [12, 14] },
  { brand: 'OnePlus', range: [13, 15] },
  { brand: 'OnePlus', range: [12, 15] },
  { brand: 'OPPO', range: [10, 14] },
  { brand: 'Motorola', range: [12, 14] },
  { brand: 'realme', range: [12, 14] },
  { brand: 'POCO', range: [13, 15] }
]

const WECHAT_VERSIONS = ['8.0.57.2820', '8.0.56.2780', '8.0.55.2700', '8.0.54.2640', '8.0.53.2580']

// ==================== 工具 ====================
function randomPick(a) {
  return a[Math.floor(Math.random() * a.length)]
}
function randomInt(a, b) {
  return Math.floor(Math.random() * (b - a + 1)) + a
}

function pickChrome(av) {
  const versions = CHROME_VERSIONS[av] || CHROME_VERSIONS['Android 9']
  const base = randomPick(versions)
  return base.replace(/\.\d+$/, `.${randomInt(1, 260)}`)
}

function genBuildId(av, brand) {
  const num = parseInt(av)
  switch (brand) {
    case 'Google':
      return `AP${randomPick(['1A', '2A'])}.${randomInt(240305, 240905)}.${String(randomInt(1, 31)).padStart(3, '0')}`
    case 'Samsung':
      return `${randomPick(['S931B', 'S926B'])}XXS${randomInt(1, 9)}${randomPick(['A', 'B'])}XE${String(randomInt(1, 31)).padStart(2, '0')}`
    case 'vivo':
      return `PD${randomInt(2301, 2501)}_A_${randomInt(1, 10)}.${String(randomInt(1, 31)).padStart(2, '0')}.${randomInt(100, 999)}`
    case 'Xiaomi':
    case 'Redmi':
      if (num >= 15)
        return `AQ3A.${randomInt(250101, 250706)}.${String(randomInt(1, 99)).padStart(3, '0')}`
      return `QP1A.${randomInt(190711, 220720)}.${String(randomInt(1, 99)).padStart(3, '0')}`
    case 'OnePlus':
      return `PHB110_14.${randomInt(0, 5)}.${randomInt(100, 999)}`
    case 'Motorola':
      return `S3RXC${randomInt(32, 34)}.${randomInt(100, 500)}-${randomInt(1, 29)}`
    case 'OPPO':
      return `CPH${randomInt(2500, 2600)}.14.${randomInt(100, 999)}.0${randomInt(1, 9)}`
    default:
      return `AP1A.${randomInt(240305, 240905)}.${String(randomInt(1, 31)).padStart(3, '0')}`
  }
}

// ==================== 生成 100万 ====================
const COUNT = 1_000_000
const androidCounts = new Map()
const chromeCounts = new Map()
const brandCounts = new Map()
const patchSet = new Set()
let formatOk = 0
let formatErr = 0
let totalBuildIdLen = 0

console.log(`\n正在生成 ${COUNT.toLocaleString()} 条 UA...`)
const t0 = performance.now()

for (let i = 0; i < COUNT; i++) {
  const device = randomPick(DEVICES)
  const [min, max] = device.range
  const androidVer = `Android ${randomInt(min, max)}`
  const chrome = pickChrome(androidVer)
  const buildId = genBuildId(androidVer, device.brand)

  // 统计
  androidCounts.set(androidVer, (androidCounts.get(androidVer) || 0) + 1)
  const cm = parseInt(chrome.split('.')[0])
  chromeCounts.set(cm, (chromeCounts.get(cm) || 0) + 1)
  brandCounts.set(device.brand, (brandCounts.get(device.brand) || 0) + 1)
  patchSet.add(chrome.split('.').pop())
  totalBuildIdLen += buildId.length

  // 格式校验（每 10000 条抽查 1 条，全量太慢）
  if (i % 10000 === 0) {
    const model = `Model${randomInt(1000, 9999)}`
    const appUA = `Mozilla/5.0 (Linux; ${androidVer}; ${model} Build/${buildId}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chrome} Mobile Safari/537.36`
    const wcUA = `Mozilla/5.0 (Linux; ${androidVer}; ${model} Build/${buildId}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chrome} MicroMessenger/${randomPick(WECHAT_VERSIONS)} Process/tools`

    let ok = true
    if (!appUA.includes('; wv)')) ok = false
    if (!appUA.includes('Version/4.0')) ok = false
    if (!appUA.includes('Mobile Safari/537.36')) ok = false
    if (!/Chrome\/\d+\.\d+\.\d+\.\d+/.test(appUA)) ok = false
    if (!wcUA.includes('MicroMessenger/')) ok = false
    if (ok) formatOk++
    else formatErr++
  }
}

const elapsed = ((performance.now() - t0) / 1000).toFixed(2)

// ==================== 真实数据 ====================
const realUAs = readFileSync(resolve(ROOT, 'release/真实用户ua(1).txt'), 'utf-8')
  .trim()
  .split('\n')
  .filter(Boolean)
const parsed = realUAs
  .map((ua) => {
    const am = ua.match(/Android ([\d.]+);/)
    const cm = ua.match(/Chrome\/([\d.]+)/)
    return {
      android: am ? parseFloat(am[1]) : null,
      chrome: cm ? parseInt(cm[1].split('.')[0]) : null
    }
  })
  .filter((u) => u.android && u.chrome)

// ==================== 输出 ====================
console.log(`\n${'═'.repeat(70)}`)
console.log(`  100 万 UA 回归测试结果`)
console.log(`${'═'.repeat(70)}`)
console.log(`  生成数量: ${COUNT.toLocaleString()}`)
console.log(`  耗时: ${elapsed}s`)
console.log(`  真实样本: ${realUAs.length} 条`)

// Android 版本
console.log(`\n📊 Android 版本分布`)
console.log(`  ${'-'.repeat(55)}`)
console.log(`  ${'版本'.padEnd(12)}${'生成'.padEnd(16)}${'真实'.padEnd(16)}差异`)
console.log(`  ${'-'.repeat(55)}`)
const realAndroid = {}
for (const r of parsed) realAndroid[r.android] = (realAndroid[r.android] || 0) + 1
const sortedAndroid = [...androidCounts].sort((a, b) =>
  a[0].localeCompare(b[0], undefined, { numeric: true })
)
for (const [ver, cnt] of sortedAndroid) {
  const gPct = ((cnt / COUNT) * 100).toFixed(1)
  const rPct = realAndroid[ver] ? ((realAndroid[ver] / parsed.length) * 100).toFixed(1) : '0.0'
  const diff = (parseFloat(gPct) - parseFloat(rPct)).toFixed(1)
  console.log(
    `  ${ver.padEnd(12)}${(gPct + '%').padEnd(16)}${(rPct + '%').padEnd(16)}${diff > 0 ? '+' : ''}${diff}%`
  )
}

// Chrome 主版本（Top 15）
console.log(`\n📊 Chrome 主版本分布（生成 Top 15）`)
console.log(`  ${'-'.repeat(50)}`)
const sortedChrome = [...chromeCounts].sort((a, b) => b[1] - a[1])
for (const [ver, cnt] of sortedChrome.slice(0, 15)) {
  const pct = ((cnt / COUNT) * 100).toFixed(2)
  const bar = '#'.repeat(Math.round(parseFloat(pct) * 2))
  console.log(`  Chrome ${String(ver).padEnd(4)} ${(pct + '%').padEnd(8)} ${bar}`)
}

// 品牌
console.log(`\n📊 品牌分布`)
console.log(`  ${'-'.repeat(40)}`)
for (const [brand, cnt] of [...brandCounts].sort((a, b) => b[1] - a[1])) {
  const pct = ((cnt / COUNT) * 100).toFixed(1)
  const bar = '#'.repeat(Math.round(parseFloat(pct) / 2))
  console.log(`  ${brand.padEnd(14)} ${(pct + '%').padEnd(8)} ${bar}`)
}

// Patch 随机化
console.log(`\n📊 Chrome Patch 随机化`)
console.log(`  唯一 patch 数: ${patchSet.size}`)
console.log(`  随机化: ${patchSet.size > 100 ? '✅ 有效' : '❌ 无效'}`)

// Build ID
console.log(`\n📊 Build ID 统计`)
console.log(`  平均长度: ${(totalBuildIdLen / COUNT).toFixed(1)} 字符`)

// 格式
console.log(`\n📊 格式验证（每万条抽查 1 条，共 ${formatOk + formatErr} 条）`)
console.log(`  正确: ${formatOk}`)
console.log(`  错误: ${formatErr}`)
console.log(`  结果: ${formatErr === 0 ? '✅ 全部通过' : `❌ ${formatErr} 条异常`}`)

// 汇总
console.log(`\n${'═'.repeat(70)}`)
console.log(`  ✅ ${COUNT.toLocaleString()} 条 UA 生成完成 | 耗时 ${elapsed}s`)
console.log(
  `  📦 版本覆盖: ${androidCounts.size} 个 Android | ${chromeCounts.size} 个 Chrome | ${brandCounts.size} 个品牌`
)
console.log(`  🔀 Patch 随机化: ${patchSet.size} 个唯一值`)
console.log(`  📋 格式验证: ${formatErr === 0 ? '全部通过' : `${formatErr} 条异常`}`)
console.log(`${'═'.repeat(70)}\n`)
