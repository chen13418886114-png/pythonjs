#!/usr/bin/env node
/**
 * UA 10K 回归测试：生成 10000 条 UA，与真实采集数据统计对比
 */

import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

// ==================== 从 ua-data.ts 提取的核心数据 ====================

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

const ANDROID_BUILDS = {
  'Android 9': ['PPR1.180610.011', 'PPR1.180610.013', 'PPR2.180610.014', 'PPR2.180905.003'],
  'Android 10': [
    'QP1A.190711.020',
    'QP1A.190711.021',
    'QP1A.200720.018',
    'RD1A.200805.019',
    'RD1A.200820.020'
  ],
  'Android 11': ['RP1A.200720.012', 'RP1A.200720.013', 'RP1A.201001.001'],
  'Android 12': [
    'SP1A.210812.016',
    'SQ3A.220605.009.A1',
    'SQ3A.220705.003.A1',
    'SQ3A.220705.003.A2'
  ],
  'Android 13': [
    'TP1A.220624.014',
    'TP1A.220624.018',
    'TP1A.220720.005',
    'TP1A.220905.004',
    'TQ3A.230805.001'
  ],
  'Android 14': [
    'UP1A.231005.007',
    'UP1A.231105.001',
    'UP1A.240305.019',
    'UD1A.231205.004',
    'UD1A.240105.002'
  ],
  'Android 15': [
    'AP1A.240305.019',
    'AP1A.240405.002',
    'AP1A.240505.005',
    'AP2A.240605.024',
    'AP2A.240705.004',
    'AP2A.240805.005',
    'AP2A.240905.003'
  ],
  'Android 16': [
    'BP1A.250305.019',
    'BP1A.250305.020',
    'BP1A.250405.007',
    'BP1A.250505.005',
    'BP2A.250605.031'
  ]
}

const BRAND_VERSIONS = {
  Samsung: [9, 15],
  Google: [9, 16],
  Xiaomi: [9, 15],
  Redmi: [9, 15],
  OnePlus: [9, 15],
  OPPO: [9, 15],
  vivo: [9, 15],
  realme: [9, 15],
  Motorola: [9, 15],
  POCO: [10, 15]
}

// 设备池（从 ua-data.ts 提取的代表性设备）
const DEVICES = [
  // Samsung
  { name: 'Samsung Galaxy S25 Ultra', brand: 'Samsung', range: [15, 16] },
  { name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', range: [14, 16] },
  { name: 'Samsung Galaxy S23 Ultra', brand: 'Samsung', range: [13, 15] },
  { name: 'Samsung Galaxy S22', brand: 'Samsung', range: [12, 14] },
  { name: 'Samsung Galaxy S21', brand: 'Samsung', range: [11, 13] },
  { name: 'Samsung Galaxy S20', brand: 'Samsung', range: [10, 12] },
  { name: 'Samsung SM-S931B', brand: 'Samsung', range: [15, 16] },
  // Google
  { name: 'Google Pixel 10 Pro', brand: 'Google', range: [16, 16] },
  { name: 'Google Pixel 9 Pro', brand: 'Google', range: [14, 16] },
  { name: 'Google Pixel 8 Pro', brand: 'Google', range: [14, 15] },
  { name: 'Google Pixel 7', brand: 'Google', range: [13, 15] },
  { name: 'Google Pixel 6', brand: 'Google', range: [12, 14] },
  { name: 'Google Pixel 5', brand: 'Google', range: [11, 13] },
  // vivo
  { name: 'vivo V2361GA', brand: 'vivo', range: [13, 15] },
  { name: 'vivo V2057A', brand: 'vivo', range: [10, 12] },
  { name: 'vivo V2034A', brand: 'vivo', range: [10, 12] },
  { name: 'vivo V1813A', brand: 'vivo', range: [9, 11] },
  // Xiaomi
  { name: 'Xiaomi 2201122C', brand: 'Xiaomi', range: [12, 15] },
  { name: 'Xiaomi 14', brand: 'Xiaomi', range: [14, 15] },
  { name: 'Redmi Note 12', brand: 'Redmi', range: [12, 14] },
  // OnePlus
  { name: 'OnePlus 13', brand: 'OnePlus', range: [13, 15] },
  { name: 'OnePlus 11', brand: 'OnePlus', range: [12, 15] },
  { name: 'OnePlus 9 Pro', brand: 'OnePlus', range: [12, 14] },
  // OPPO
  { name: 'OPPO CPH2557', brand: 'OPPO', range: [10, 14] },
  { name: 'OPPO PFGM00', brand: 'OPPO', range: [9, 15] },
  // Motorola
  { name: 'Motorola moto g82', brand: 'Motorola', range: [12, 14] },
  { name: 'Motorola Edge 40', brand: 'Motorola', range: [13, 15] },
  // realme
  { name: 'realme RMX3771', brand: 'realme', range: [12, 14] },
  // POCO
  { name: 'POCO M6 Pro', brand: 'POCO', range: [13, 15] }
]

const WECHAT_VERSIONS = ['8.0.57.2820', '8.0.56.2780', '8.0.55.2700', '8.0.54.2640', '8.0.53.2580']

// ==================== 工具函数 ====================

function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
function generateChromePatch() {
  return String(randomInt(1, 260))
}
function generatePixelBuildId(av) {
  const num = parseInt(av)
  if (num >= 16)
    return `BP${randomPick(['1A', '2A'])}.${randomInt(250305, 250605)}.${String(randomInt(1, 31)).padStart(3, '0')}`
  if (num >= 15)
    return `AP${randomPick(['1A', '2A'])}.${randomInt(240305, 240905)}.${String(randomInt(1, 31)).padStart(3, '0')}`
  if (num >= 14)
    return `UP${randomPick(['1A'])}.${randomInt(231005, 240305)}.${String(randomInt(1, 31)).padStart(3, '0')}`
  if (num >= 13)
    return `TP${randomPick(['1A'])}.${randomInt(220624, 230805)}.${String(randomInt(1, 31)).padStart(3, '0')}`
  return `SP1A.${randomInt(210812, 220605)}.${String(randomInt(1, 31)).padStart(3, '0')}`
}
function generateSamsungBuildId(av) {
  const num = parseInt(av)
  const base = randomPick(['S931B', 'S936B', 'S938B', 'S921B', 'S926B'])
  if (num >= 16)
    return `${base}XXS${randomInt(1, 9)}${randomPick(['A', 'B', 'C'])}X${randomPick(['E', 'F', 'G'])}${String(randomInt(1, 31)).padStart(2, '0')}`
  return `${base}XXS${randomInt(1, 9)}${randomPick(['A', 'B'])}XE${String(randomInt(1, 31)).padStart(2, '0')}`
}
function generateVivoBuildId(av) {
  const num = parseInt(av)
  return `PD${randomInt(2301, 2501)}_A_${randomInt(1, 10)}.${String(randomInt(1, 31)).padStart(2, '0')}.${String(randomInt(100, 999))}_user_${randomInt(1000000, 9999999)}`
}
function generateXiaomiBuildId(av) {
  const num = parseInt(av)
  if (num >= 15)
    return `AQ3A.${randomInt(250101, 250706)}.${String(randomInt(1, 99)).padStart(3, '0')}`
  if (num >= 14)
    return `UP1A.${randomInt(231005, 240305)}.${String(randomInt(1, 99)).padStart(3, '0')}`
  return `QP1A.${randomInt(190711, 220720)}.${String(randomInt(1, 99)).padStart(3, '0')}`
}
function generateOnePlusBuildId(av) {
  return `PHB110_14.${randomInt(0, 5)}.${String(randomInt(100, 999))}_USERINT`
}
function generateMotorolaBuildId(av) {
  const num = parseInt(av)
  if (num >= 14)
    return `U${randomPick(['SH', 'TK'])}${randomInt(32, 33)}.${String(randomInt(100, 500))}-${randomInt(1, 29)}`
  return `S${randomPick(['3R', '4T'])}XC${randomInt(32, 34)}.${String(randomInt(100, 500))}-${randomInt(1, 29)}`
}
function generateOppoBuildId(av) {
  const num = parseInt(av)
  if (num >= 14)
    return `CPH${randomInt(2500, 2600)}.14.${String(randomInt(100, 999))}.0${randomInt(1, 9)}`
  return `CPH${randomInt(2400, 2550)}.${num > 12 ? '14' : '13'}.${String(randomInt(100, 999))}.0${randomInt(1, 9)}`
}
function generateBuildId(av, device) {
  if (device.brand === 'Google') return generatePixelBuildId(av)
  if (device.brand === 'Samsung') return generateSamsungBuildId(av)
  if (device.brand === 'vivo') return generateVivoBuildId(av)
  if (device.brand === 'Xiaomi' || device.brand === 'Redmi') return generateXiaomiBuildId(av)
  if (device.brand === 'OnePlus') return generateOnePlusBuildId(av)
  if (device.brand === 'Motorola') return generateMotorolaBuildId(av)
  if (device.brand === 'OPPO') return generateOppoBuildId(av)
  return generatePixelBuildId(av) // fallback
}
function pickChromeVersion(av) {
  const versions = CHROME_VERSIONS[av] || CHROME_VERSIONS['Android 9']
  const base = randomPick(versions)
  return base.replace(/\.\d+$/, `.${generateChromePatch()}`)
}
function generateModelName(device) {
  // 简化：返回设备名中的型号部分
  return device.name.split(' ').pop()
}

// ==================== 生成 10000 条 UA ====================

console.log('正在生成 10000 条 UA...')
const generated = []
for (let i = 0; i < 10000; i++) {
  const device = randomPick(DEVICES)
  const [minVer, maxVer] = device.range
  const androidVer = randomInt(minVer, maxVer)
  const av = `Android ${androidVer}`
  const chromeVer = pickChromeVersion(av)
  const buildId = generateBuildId(av, device)
  const model = generateModelName(device)
  const wechatVer = randomPick(WECHAT_VERSIONS)

  // 微信 UA 格式
  const wechatUA = `Mozilla/5.0 (Linux; ${av}; ${model} Build/${buildId}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chromeVer} MicroMessenger/${wechatVer}.2820 Process/tools NetType/WIFI Language/zh_CN ABI/arm64 MiniProgramEnv/android WeChat/8.0.57.2820 Weixin`

  // App UA 格式
  const appUA = `Mozilla/5.0 (Linux; ${av}; ${model} Build/${buildId}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chromeVer} Mobile Safari/537.36`

  generated.push({
    androidVersion: androidVer,
    chromeMajor: parseInt(chromeVer.split('.')[0]),
    chromeFull: chromeVer,
    brand: device.brand,
    model,
    buildId,
    wechatUA,
    appUA
  })
}

// ==================== 解析真实 UA ====================

const realUAFile = readFileSync(resolve(ROOT, 'release/真实用户ua(1).txt'), 'utf-8')
const realUAs = realUAFile.trim().split('\n').filter(Boolean)

function parseRealUA(ua) {
  const androidMatch = ua.match(/Android ([\d.]+);/)
  const modelMatch = ua.match(/; (\S+) Build\//)
  const chromeMatch = ua.match(/Chrome\/([\d.]+)/)
  return {
    androidVersion: androidMatch ? parseFloat(androidMatch[1]) : null,
    chromeMajor: chromeMatch ? parseInt(chromeMatch[1].split('.')[0]) : null,
    model: modelMatch?.[1],
    isWV: ua.includes('; wv)'),
    hasWeChat: ua.includes('MicroMessenger'),
    hasVersion4: ua.includes('Version/4.0')
  }
}

const parsedReal = realUAs.map(parseRealUA).filter((u) => u.androidVersion && u.chromeMajor)

// ==================== 统计对比 ====================

function distribution(arr, key) {
  const counts = {}
  for (const item of arr) {
    const k = typeof key === 'function' ? key(item) : item[key]
    counts[k] = (counts[k] || 0) + 1
  }
  const total = arr.length
  const sorted = Object.entries(counts).sort((a, b) =>
    a[0].localeCompare(b[0], undefined, { numeric: true })
  )
  return sorted.map(([k, v]) => ({ key: k, count: v, pct: ((v / total) * 100).toFixed(1) }))
}

function printDist(label, generatedDist, realDist, unit = '') {
  console.log(`\n📊 ${label}`)
  console.log('  ' + '-'.repeat(60))
  console.log(`  ${'值'.padEnd(12)} ${'生成(10K)'.padEnd(16)} ${'真实采集'.padEnd(16)} ${'差异'}`)
  console.log('  ' + '-'.repeat(60))

  const allKeys = new Set([...generatedDist.map((d) => d.key), ...realDist.map((d) => d.key)])
  const genMap = Object.fromEntries(generatedDist.map((d) => [d.key, d]))
  const realMap = Object.fromEntries(realDist.map((d) => [d.key, d]))

  for (const key of [...allKeys].sort((a, b) =>
    String(a).localeCompare(String(b), undefined, { numeric: true })
  )) {
    const g = genMap[key]
    const r = realMap[key]
    const gPct = g ? g.pct : '0.0'
    const rPct = r ? r.pct : '0.0'
    const diff = (parseFloat(gPct) - parseFloat(rPct)).toFixed(1)
    const diffStr = diff > 0 ? `+${diff}%` : `${diff}%`
    const marker = Math.abs(parseFloat(diff)) > 10 ? ' ⚠️' : ''
    console.log(
      `  ${String(key).padEnd(12)} ${(gPct + '%').padEnd(16)} ${(rPct + '%').padEnd(16)} ${diffStr}${marker}`
    )
  }
}

console.log('\n' + '='.repeat(70))
console.log('  UA 10K 回归测试：生成数据 vs 真实采集数据')
console.log('='.repeat(70))
console.log(`  生成 UA 数: ${generated.length}`)
console.log(`  真实 UA 数: ${realUAs.length} (${parsedReal.length} 条可解析)`)

// Android 版本分布
const genAndroidDist = distribution(generated, 'androidVersion')
const realAndroidDist = distribution(parsedReal, 'androidVersion')
printDist('Android 版本分布', genAndroidDist, realAndroidDist)

// Chrome 主版本分布（取交集范围）
const genChromeDist = distribution(generated, 'chromeMajor')
const realChromeDist = distribution(parsedReal, 'chromeMajor')
printDist('Chrome 主版本分布', genChromeDist, realChromeDist)

// 品牌分布
const genBrandDist = distribution(generated, 'brand')
// 真实数据中没有品牌字段，跳过品牌对比
console.log('\n📊 品牌分布（仅生成数据）')
console.log('  ' + '-'.repeat(40))
for (const d of genBrandDist) {
  console.log(`  ${d.key.padEnd(14)} ${d.pct}%`)
}

// ==================== 格式验证 ====================

console.log('\n' + '='.repeat(70))
console.log('  格式验证（10000 条）')
console.log('='.repeat(70))

let formatErrors = 0
const issues = []
for (const ua of generated) {
  // 检查 App UA 格式
  const appUA = ua.appUA
  if (!appUA.startsWith('Mozilla/5.0 (Linux;')) issues.push('App UA 缺少 Mozilla/5.0 前缀')
  if (!appUA.includes('; wv)')) issues.push('App UA 缺少 wv 标记')
  if (!appUA.includes('Version/4.0')) issues.push('App UA 缺少 Version/4.0')
  if (!appUA.includes('Mobile Safari/537.36')) issues.push('App UA 缺少 Mobile Safari')
  if (!/Chrome\/\d+\.\d+\.\d+\.\d+/.test(appUA)) issues.push('App UA Chrome 版本格式错误')

  // 检查微信 UA 格式
  const wechatUA = ua.wechatUA
  if (!wechatUA.includes('MicroMessenger/')) issues.push('微信 UA 缺少 MicroMessenger')
  if (!wechatUA.includes('WeChat/')) issues.push('微信 UA 缺少 WeChat 标识')

  // 检查 Chrome 版本一致性
  const appChrome = appUA.match(/Chrome\/([\d.]+)/)?.[1]
  const wcChrome = wechatUA.match(/Chrome\/([\d.]+)/)?.[1]
  if (appChrome !== wcChrome) issues.push('App/微信 UA Chrome 版本不一致')

  // 检查 Android 版本一致性
  const appAndroid = appUA.match(/Android ([\d.]+)/)?.[1]
  if (appAndroid !== String(ua.androidVersion))
    issues.push(`Android 版本不一致: ${appAndroid} vs ${ua.androidVersion}`)

  formatErrors += issues.length
}

if (issues.length === 0) {
  console.log('  ✅ 10000 条 UA 格式全部正确')
} else {
  const uniqueIssues = [...new Set(issues)]
  console.log(`  ❌ 发现 ${issues.length} 个格式问题`)
  for (const issue of uniqueIssues) {
    console.log(`    - ${issue}`)
  }
}

// ==================== Chrome patch 随机化验证 ====================

console.log('\n' + '='.repeat(70))
console.log('  Chrome Patch 随机化验证')
console.log('='.repeat(70))

// 生成 100 条相同主版本的 UA，检查 patch 是否不同
const patchTest = []
for (let i = 0; i < 100; i++) {
  const v = pickChromeVersion('Android 15')
  patchTest.push(v)
}
const uniquePatches = new Set(patchTest)
const patchValues = [...uniquePatches].map((v) => v.split('.').pop())
console.log(`  生成 100 条 Android 15 Chrome 版本，去重后 ${uniquePatches.size} 个`)
console.log(
  `  Patch 值范围: ${Math.min(...patchValues.map(Number))} ~ ${Math.max(...patchValues.map(Number))}`
)
console.log(`  随机化: ${uniquePatches.size > 5 ? '✅ 有效' : '❌ 无效'}`)

// ==================== 最终汇总 ====================

console.log('\n' + '='.repeat(70))
console.log('  最终汇总')
console.log('='.repeat(70))
console.log(`  生成 UA 数: ${generated.length}`)
console.log(`  真实 UA 数: ${realUAs.length}`)
console.log(`  格式验证: ${formatErrors === 0 ? '✅ 通过' : `❌ ${formatErrors} 个问题`}`)
console.log(`  Chrome 随机化: ${uniquePatches.size > 5 ? '✅ 有效' : '❌ 无效'}`)
console.log(`  Android 版本覆盖: ${genAndroidDist.length} 个版本`)
console.log(`  Chrome 版本覆盖: ${genChromeDist.length} 个主版本`)
console.log(`  品牌覆盖: ${genBrandDist.length} 个品牌`)
console.log('='.repeat(70))
