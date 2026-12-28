#!/usr/bin/env node
/**
 * UA Generation Regression Test
 *
 * Reads real user UAs from release/真实用户ua(1).txt,
 * parses Android version / device model / Chrome version,
 * and cross-checks against the data tables in ua-data.ts.
 *
 * Also runs structural edge-case checks:
 *   d) Can we generate a UA for each supported Android version (8-16)?
 *   e) Are there duplicate Chrome versions within the same Android version list?
 *   f) Are there gaps in Chrome version sequences?
 */

import { readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

// ==================== Inline data from ua-data.ts ====================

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
    '141.0.7390.122',
    '142.0.7444.131',
    '143.0.7499.112',
    '144.0.7559.100',
    '145.0.7632.120',
    '146.0.7680.155',
    '147.0.7727.119',
    '148.0.7778.200',
    '149.0.7827.90'
  ]
}

const ANDROID_BUILDS = {
  'Android 9': ['PPR1.180610.011', 'PPR1.180905.003', 'PPR2.180905.006', 'PPR2.181005.003'],
  'Android 10': [
    'QP1A.190711.020',
    'QP1A.191005.007',
    'QP1A.191105.003',
    'RD1A.200810.020',
    'RD1A.201105.003'
  ],
  'Android 11': ['RP1A.200720.011', 'RP1A.201005.004', 'RP1A.201105.002'],
  'Android 12': ['SP1A.210812.016', 'SQ3A.220605.009', 'SQ3A.220705.003', 'SQ3A.220705.004'],
  'Android 13': [
    'TP1A.220905.004',
    'TP1A.221005.002',
    'TP1A.221005.003',
    'TP1A.221105.002',
    'TQ3A.230901.001'
  ],
  'Android 14': [
    'UP1A.231005.007',
    'UP1A.231105.001',
    'UP1A.231105.003',
    'UD1A.230803.022',
    'UD1A.231105.004'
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

// Brand-level Android version ranges
const BRAND_VERSIONS = {
  Samsung: [9, 15],
  Google: [9, 16],
  Xiaomi: [9, 15],
  Redmi: [9, 15],
  OnePlus: [9, 15],
  OPPO: [9, 15],
  vivo: [9, 15],
  realme: [9, 15],
  ASUS: [11, 13],
  POCO: [10, 15],
  Motorola: [9, 15],
  Tecno: [9, 14],
  Infinix: [9, 14],
  iQOO: [10, 15],
  Nokia: [9, 14],
  Sony: [9, 13],
  Lenovo: [9, 13],
  Hisense: [9, 13],
  Alcatel: [9, 11],
  itel: [9, 13],
  BLU: [9, 13],
  Nothing: [12, 14]
}

// Device model -> Android version ranges (selected subset for real-ua matching)
const VIVO_MODEL_VERSIONS = {
  V17: [9, 11],
  V18: [9, 11],
  V19: [10, 12],
  V20: [10, 12],
  V21: [11, 13],
  V22: [12, 14],
  V23: [13, 15],
  V24: [14, 15]
}

const XIAOMI_MODEL_VERSIONS = {
  10: [10, 12],
  11: [11, 13],
  12: [12, 14],
  13: [13, 14],
  14: [14, 15],
  15: [14, 15],
  2201: [12, 15],
  2202: [12, 14],
  2203: [12, 14],
  2207: [12, 14],
  2208: [12, 14],
  2210: [12, 14],
  2304: [13, 14],
  2305: [13, 14],
  2306: [13, 14],
  2307: [13, 14],
  2308: [13, 14],
  2309: [13, 14],
  2310: [13, 14],
  2311: [13, 14],
  2312: [13, 14],
  2401: [14, 15],
  2402: [14, 15],
  2403: [14, 15],
  2412: [14, 15],
  2501: [14, 15]
}

const OPPO_MODEL_VERSIONS = {
  CPH1: [9, 10],
  CPH2: [10, 14],
  PGQ: [13, 14],
  PHB: [13, 14],
  RMX1: [9, 11]
}

const REDMI_MODEL_VERSIONS = {
  S2: [9, 9],
  S3: [9, 9],
  5: [9, 10],
  '5A': [9, 10],
  6: [9, 10],
  7: [9, 11],
  8: [9, 11],
  '9A': [9, 11],
  10: [10, 12],
  11: [11, 13],
  12: [12, 14],
  13: [13, 14],
  14: [14, 15],
  'Note 7': [9, 11],
  'Note 8': [9, 11],
  'Note 9': [9, 11],
  'Note 10': [10, 12],
  'Note 11': [11, 13],
  'Note 12': [12, 14],
  'Note 13': [13, 14],
  K20: [9, 11],
  K30: [10, 12],
  K40: [11, 13],
  K50: [12, 14],
  K60: [13, 14],
  K70: [14, 15]
}

const MOTOROLA_MODEL_VERSIONS = {
  'moto e32': [11, 13],
  'moto g32': [12, 14],
  'moto g62': [12, 14],
  'moto g8': [9, 10],
  'moto g7': [9, 10],
  'moto g6': [9, 9],
  'moto g5': [9, 9],
  'moto e5': [8, 9],
  'moto e6': [9, 10],
  'edge 20': [11, 13],
  'edge 30': [12, 14],
  'edge 40': [13, 14],
  'edge 50': [14, 15]
}

const SAMSUNG_MODEL_VERSIONS = {
  G93: [9, 9],
  G95: [9, 9],
  G96: [9, 10],
  G97: [9, 12],
  G98: [10, 12],
  G99: [11, 13],
  S90: [12, 14],
  S91: [13, 15],
  S92: [14, 15],
  S93: [15, 16]
}

const POCO_MODEL_VERSIONS = {
  F3: [11, 13],
  F4: [12, 14],
  F5: [13, 14],
  F6: [14, 15],
  X3: [10, 12],
  X4: [11, 13],
  X5: [12, 14],
  X6: [13, 14],
  M3: [10, 12],
  M4: [11, 13],
  M5: [12, 14],
  M6: [13, 14]
}

const INFINIX_MODEL_VERSIONS = {
  X62: [9, 11],
  X63: [9, 11],
  X64: [9, 11],
  X65: [9, 11],
  X66: [10, 12],
  X67: [11, 13],
  X68: [12, 14],
  X69: [13, 14],
  X70: [14, 15],
  Hot: [9, 13],
  Note: [10, 14],
  Zero: [11, 14]
}

const ONEPLUS_MODEL_VERSIONS = {
  A3000: [9, 10],
  A5000: [9, 10],
  A6000: [9, 11],
  A6010: [9, 11],
  AC2001: [10, 12],
  IN2017: [11, 13],
  LE2123: [12, 14],
  MT2111: [13, 15],
  PHB110: [13, 15],
  CPH2401: [14, 15],
  CPH2409: [14, 15],
  CPH2411: [14, 15]
}

const ANDROID_16_WHITELIST = new Set([
  'Google Pixel 10',
  'Google Pixel 10 Pro',
  'Google Pixel 10 Pro XL',
  'Google Pixel 10a',
  'Samsung Galaxy S25',
  'Samsung Galaxy S25+',
  'Samsung Galaxy S25 Ultra',
  'Samsung SM-S931',
  'Samsung SM-S936',
  'Samsung SM-S938'
])

const PIXEL_MODEL_VERSIONS = {
  'Pixel 2': [9, 9],
  'Pixel 3': [9, 11],
  'Pixel 4': [10, 12],
  'Pixel 4a': [10, 12],
  'Pixel 5': [11, 13],
  'Pixel 5a': [11, 13],
  'Pixel 6': [12, 14],
  'Pixel 6 Pro': [12, 14],
  'Pixel 7': [13, 15],
  'Pixel 7 Pro': [13, 15],
  'Pixel 7a': [13, 15],
  'Pixel 8': [14, 15],
  'Pixel 8 Pro': [14, 15],
  'Pixel 8a': [14, 15],
  'Pixel 9': [14, 15],
  'Pixel 9 Pro': [14, 15],
  'Pixel 9 Pro XL': [14, 15],
  'Pixel 9a': [14, 15],
  'Pixel 10': [16, 16],
  'Pixel 10 Pro': [16, 16],
  'Pixel 10 Pro XL': [16, 16],
  'Pixel 10a': [16, 16]
}

// ==================== Helper functions ====================

function getDeviceBrand(deviceName) {
  const first = deviceName.split(' ')[0]
  const upper = first.toUpperCase()
  if (upper.startsWith('SM-') || upper.startsWith('SAMSUNG-') || upper.startsWith('SC-'))
    return 'Samsung'
  const BRAND_CANONICAL = {
    ONEPLUS: 'OnePlus',
    TECNO: 'Tecno',
    POCO: 'POCO',
    OPPO: 'OPPO',
    VIVO: 'vivo',
    ASUS: 'ASUS',
    LGE: 'LGE',
    HTC: 'HTC',
    SONY: 'Sony',
    NOKIA: 'Nokia',
    ITEL: 'itel',
    NUBIA: 'nubia'
  }
  return BRAND_CANONICAL[upper] ?? first
}

function getAndroidVersionRange(deviceName) {
  const brand = getDeviceBrand(deviceName)
  let range

  if (brand === 'Samsung') {
    range = BRAND_VERSIONS[brand] ?? [9, 15]
    const match = deviceName.match(/SM-([A-Z])(\d{2})/i)
    if (match) {
      const prefix = match[1].toUpperCase() + match[2]
      const modelRange = SAMSUNG_MODEL_VERSIONS[prefix]
      if (modelRange) range = modelRange
    }
    if (deviceName.includes('Galaxy S25')) range = [15, 16]
    else if (deviceName.includes('Galaxy S24')) range = [14, 15]
    else if (deviceName.includes('Galaxy S23')) range = [13, 15]
    else if (deviceName.includes('Galaxy S22')) range = [12, 14]
    else if (deviceName.includes('Galaxy S21')) range = [11, 13]
    else if (deviceName.includes('Galaxy S20')) range = [10, 12]
  } else if (brand === 'Google') {
    range = BRAND_VERSIONS[brand] ?? [9, 16]
    for (const [model, modelRange] of Object.entries(PIXEL_MODEL_VERSIONS)) {
      if (deviceName.includes(model)) {
        range = modelRange
        break
      }
    }
  } else if (brand === 'OnePlus' || brand === 'ONEPLUS') {
    range = BRAND_VERSIONS[brand] ?? [9, 15]
    for (const [model, modelRange] of Object.entries(ONEPLUS_MODEL_VERSIONS)) {
      if (deviceName.includes(model)) {
        range = modelRange
        break
      }
    }
  } else if (brand === 'vivo') {
    range = BRAND_VERSIONS[brand] ?? [9, 15]
    for (const [model, modelRange] of Object.entries(VIVO_MODEL_VERSIONS)) {
      if (deviceName.includes(model)) {
        range = modelRange
        break
      }
    }
  } else if (brand === 'realme') {
    range = BRAND_VERSIONS[brand] ?? [9, 15]
  } else if (brand === 'Motorola') {
    range = BRAND_VERSIONS[brand] ?? [9, 15]
    for (const [model, modelRange] of Object.entries(MOTOROLA_MODEL_VERSIONS)) {
      if (deviceName.toLowerCase().includes(model.toLowerCase())) {
        range = modelRange
        break
      }
    }
  } else if (brand === 'OPPO') {
    range = BRAND_VERSIONS[brand] ?? [9, 15]
    for (const [model, modelRange] of Object.entries(OPPO_MODEL_VERSIONS)) {
      if (deviceName.includes(model)) {
        range = modelRange
        break
      }
    }
  } else if (brand === 'Redmi') {
    range = BRAND_VERSIONS[brand] ?? [9, 15]
    for (const [model, modelRange] of Object.entries(REDMI_MODEL_VERSIONS)) {
      if (deviceName.includes(model)) {
        range = modelRange
        break
      }
    }
  } else if (brand === 'Infinix') {
    range = BRAND_VERSIONS[brand] ?? [9, 14]
    for (const [model, modelRange] of Object.entries(INFINIX_MODEL_VERSIONS)) {
      if (deviceName.includes(model)) {
        range = modelRange
        break
      }
    }
  } else if (brand === 'Xiaomi' || brand === 'Mi') {
    range = BRAND_VERSIONS[brand] ?? [9, 15]
    for (const [model, modelRange] of Object.entries(XIAOMI_MODEL_VERSIONS)) {
      if (deviceName.includes(model)) {
        range = modelRange
        break
      }
    }
  } else if (brand === 'POCO') {
    range = BRAND_VERSIONS[brand] ?? [10, 15]
    for (const [model, modelRange] of Object.entries(POCO_MODEL_VERSIONS)) {
      if (deviceName.includes(model)) {
        range = modelRange
        break
      }
    }
  } else {
    range = BRAND_VERSIONS[brand] ?? [10, 13]
  }

  // Android 16 whitelist check
  const isWhiteListed = Array.from(ANDROID_16_WHITELIST).some((w) => deviceName.includes(w))
  if (isWhiteListed) return [range[0], 16]
  if (range[1] >= 16) return [range[0], 15]
  return range
}

/** Parse a real UA string to extract androidVersion, model, chromeMajor */
function parseUa(ua) {
  const androidMatch = ua.match(/Android\s+([\d.]+);\s+(\S+)/)
  const chromeMatch = ua.match(/Chrome\/([\d.]+)/)
  if (!androidMatch || !chromeMatch) return null
  return {
    androidVersion: androidMatch[1],
    model: androidMatch[2],
    chromeFull: chromeMatch[1],
    chromeMajor: parseInt(chromeMatch[1].split('.')[0])
  }
}

/** Resolve a device name from a UA model code using brand heuristics */
function resolveDeviceName(modelCode) {
  // vivo V-series: V17xx, V18xx, V19xx, V20xx, V21xx, V22xx, V23xx, V24xx
  if (/^V\d/.test(modelCode)) return `vivo ${modelCode}`
  // OPPO PFGM, PGQM, PHB
  if (/^PF/.test(modelCode) || /^PG/.test(modelCode) || /^PHB/.test(modelCode))
    return `OPPO ${modelCode}`
  // Xiaomi numeric codes: 2201122C, 2304FPN6DC
  if (/^\d{4}[A-Z]/.test(modelCode)) return `Xiaomi ${modelCode.substring(0, 4)}`
  // FIO
  if (/^FIO/.test(modelCode)) return `FIO ${modelCode}`
  // HUAWEI MRX-AL09
  if (/^MRX/.test(modelCode)) return `Huawei ${modelCode}`
  // Motorola XT2175-2
  if (/^XT\d/.test(modelCode)) return `Motorola ${modelCode}`
  // Samsung SM-xxx
  if (/^SM-/i.test(modelCode)) return `Samsung ${modelCode}`
  return modelCode
}

// ==================== Load real UAs ====================

const uaFilePath = resolve(ROOT, 'release', '真实用户ua(1).txt')
const uaText = readFileSync(uaFilePath, 'utf-8')
const realUas = uaText.split('\n').filter((line) => line.trim().length > 0)

console.log('='.repeat(80))
console.log('  UA GENERATION REGRESSION TEST')
console.log('='.repeat(80))
console.log(`\nLoaded ${realUas.length} real UA samples from: release/真实用户ua(1).txt\n`)

// Deduplicate UAs for analysis
const uniqueUas = [...new Set(realUas)]
console.log(`Unique UAs: ${uniqueUas.length}\n`)

// ==================== Part 1: Real UA validation ====================

console.log('-'.repeat(80))
console.log('  PART 1: Real UA Cross-Check')
console.log('-'.repeat(80))

const parsedUas = uniqueUas.map(parseUa).filter(Boolean)
const failures = []
const successes = []

for (let i = 0; i < parsedUas.length; i++) {
  const { androidVersion, model, chromeFull, chromeMajor } = parsedUas[i]
  const ua = uniqueUas[i]
  const issues = []

  // (a) Check Chrome version presence
  // Real UAs may have patch versions not in our table; check major version presence
  const androidKey = `Android ${androidVersion.split('.')[0]}`
  const chromeVersions = CHROME_VERSIONS[androidKey]
  if (!chromeVersions) {
    issues.push(`[a] No Chrome versions defined for ${androidKey}`)
  } else {
    // Check if the exact major version exists in the list
    const hasExactMajor = chromeVersions.some((v) => parseInt(v.split('.')[0]) === chromeMajor)
    if (!hasExactMajor) {
      // Check if any adjacent version covers it
      const majors = chromeVersions.map((v) => parseInt(v.split('.')[0]))
      const minMajor = Math.min(...majors)
      const maxMajor = Math.max(...majors)
      if (chromeMajor < minMajor || chromeMajor > maxMajor) {
        issues.push(
          `[a] Chrome ${chromeMajor} outside range ${minMajor}-${maxMajor} for ${androidKey}`
        )
      }
      // Chrome version not exactly present but within range is acceptable
      // (real UAs may have intermediate versions)
    }
  }

  // (b) Check device model prefix in model version map
  const deviceName = resolveDeviceName(model)
  const brand = getDeviceBrand(deviceName)

  // Try to find model prefix match
  let modelMatched = false
  let matchedPrefix = null

  if (brand === 'vivo') {
    // vivo: check V-prefix codes
    const vMatch = model.match(/^V(\d)/)
    if (vMatch) {
      // Try progressively shorter prefixes
      for (let len = 2; len <= 4; len++) {
        const prefix = model.substring(0, len)
        if (VIVO_MODEL_VERSIONS[prefix]) {
          modelMatched = true
          matchedPrefix = prefix
          break
        }
      }
    }
    // Y-series, S-series, T-series, X-series
    if (!modelMatched) {
      const letterMatch = model.match(/^([A-Z]\d+)/)
      if (letterMatch) {
        for (let len = letterMatch[1].length; len >= 2; len--) {
          const prefix = letterMatch[1].substring(0, len)
          if (VIVO_MODEL_VERSIONS[prefix]) {
            modelMatched = true
            matchedPrefix = prefix
            break
          }
        }
      }
    }
    if (!modelMatched) {
      issues.push(`[b] vivo model "${model}" not found in VIVO_MODEL_VERSIONS`)
    }
  } else if (brand === 'Xiaomi' || brand === 'Mi') {
    const numPrefix = model.substring(0, 4)
    if (XIAOMI_MODEL_VERSIONS[numPrefix]) {
      modelMatched = true
      matchedPrefix = numPrefix
    } else if (XIAOMI_MODEL_VERSIONS[model.substring(0, 3)]) {
      modelMatched = true
      matchedPrefix = model.substring(0, 3)
    } else {
      issues.push(`[b] Xiaomi model "${model}" not found in XIAOMI_MODEL_VERSIONS`)
    }
  } else if (brand === 'OPPO') {
    // Check OPPO prefixes
    for (const prefix of ['CPH1', 'CPH2', 'PGQ', 'PHB', 'RMX1']) {
      if (model.startsWith(prefix)) {
        modelMatched = true
        matchedPrefix = prefix
        break
      }
    }
    if (!modelMatched) {
      issues.push(`[b] OPPO model "${model}" not found in OPPO_MODEL_VERSIONS`)
    }
  } else if (brand === 'Motorola') {
    // Motorola: check XT-code
    const xtMatch = model.match(/^XT(\d+)/)
    if (xtMatch) {
      // XT codes are not in the model version map, use brand range
      modelMatched = true
      matchedPrefix = `XT${xtMatch[1]}`
    } else {
      issues.push(`[b] Motorola model "${model}" not found in model version maps`)
    }
  } else if (brand === 'Samsung') {
    const smMatch = model.match(/SM-([A-Z])(\d{2})/i)
    if (smMatch) {
      const prefix = smMatch[1].toUpperCase() + smMatch[2]
      if (SAMSUNG_MODEL_VERSIONS[prefix]) {
        modelMatched = true
        matchedPrefix = prefix
      }
    }
    if (!modelMatched) {
      issues.push(`[b] Samsung model "${model}" not found in SAMSUNG_MODEL_VERSIONS`)
    }
  } else {
    // Unknown brand - just note it
    modelMatched = false
    issues.push(`[b] Brand "${brand}" not in known model version maps (model: "${model}")`)
  }

  // (c) Check Android version within model's assigned range
  if (modelMatched && matchedPrefix) {
    let modelRange = null
    if (brand === 'vivo') modelRange = VIVO_MODEL_VERSIONS[matchedPrefix]
    else if (brand === 'Xiaomi' || brand === 'Mi') modelRange = XIAOMI_MODEL_VERSIONS[matchedPrefix]
    else if (brand === 'OPPO') modelRange = OPPO_MODEL_VERSIONS[matchedPrefix]
    else if (brand === 'Samsung') modelRange = SAMSUNG_MODEL_VERSIONS[matchedPrefix]

    if (modelRange) {
      const verNum = parseInt(androidVersion.split('.')[0])
      if (verNum < modelRange[0] || verNum > modelRange[1]) {
        issues.push(
          `[c] Android ${verNum} outside model range [${modelRange[0]}, ${modelRange[1]}] for prefix "${matchedPrefix}"`
        )
      }
    }
  }

  // Also check if the Android version is supported at all for this brand
  const [minVer, maxVer] = getAndroidVersionRange(deviceName)
  const androidNum = parseInt(androidVersion.split('.')[0])
  if (androidNum < minVer || androidNum > maxVer) {
    issues.push(
      `[c] Android ${androidNum} outside brand range [${minVer}, ${maxVer}] for "${deviceName}" (brand: ${brand})`
    )
  }

  if (issues.length > 0) {
    failures.push({ ua, model, androidVersion, chromeMajor, brand, deviceName, issues })
  } else {
    successes.push({ model, androidVersion, chromeMajor, brand, deviceName })
  }
}

console.log('\n--- Real UA Cross-Check Results ---\n')

if (successes.length > 0) {
  console.log(`PASS: ${successes.length}/${parsedUas.length} unique UAs fully valid`)
  console.log('  Valid samples:')
  for (const s of successes) {
    console.log(
      `    Android ${s.androidVersion} | Chrome ${s.chromeMajor} | ${s.model} (${s.brand})`
    )
  }
}

if (failures.length > 0) {
  console.log(`\nFAIL: ${failures.length}/${parsedUas.length} unique UAs have issues`)
  console.log('  Failed samples:')
  for (const f of failures) {
    console.log(
      `\n    Model: ${f.model} | Android: ${f.androidVersion} | Chrome: ${f.chromeMajor} (${f.brand})`
    )
    console.log(`    Device: ${f.deviceName}`)
    for (const issue of f.issues) {
      console.log(`      ${issue}`)
    }
  }
}

// ==================== Part 2: Structural edge-case checks ====================

console.log('\n' + '-'.repeat(80))
console.log('  PART 2: Structural Edge-Case Checks')
console.log('-'.repeat(80))

// (d) Can we generate a UA for each supported Android version (9-16)?
console.log('\n--- [d] Android Version Coverage ---\n')

const supportedVersions = Object.keys(ANDROID_BUILDS)
for (const ver of supportedVersions) {
  const chromeList = CHROME_VERSIONS[ver]
  const builds = ANDROID_BUILDS[ver]
  if (!chromeList || chromeList.length === 0) {
    console.log(`  FAIL: ${ver} has no Chrome versions defined`)
    continue
  }
  if (!builds || builds.length === 0) {
    console.log(`  FAIL: ${ver} has no build IDs defined`)
    continue
  }
  console.log(`  PASS: ${ver} - ${chromeList.length} Chrome versions, ${builds.length} build IDs`)
}

// Check for versions 8-16 coverage
const expectedVersions = [
  'Android 8',
  'Android 9',
  'Android 10',
  'Android 11',
  'Android 12',
  'Android 13',
  'Android 14',
  'Android 15',
  'Android 16'
]
for (const ver of expectedVersions) {
  if (!CHROME_VERSIONS[ver]) {
    console.log(`  NOTE: ${ver} has no CHROME_VERSIONS entry (may be supported via fallback)`)
  }
}

// (e) Duplicate Chrome versions within the same Android version list
console.log('\n--- [e] Duplicate Chrome Versions Check ---\n')

let hasDuplicates = false
for (const [ver, versions] of Object.entries(CHROME_VERSIONS)) {
  const seen = new Map()
  for (const v of versions) {
    seen.set(v, (seen.get(v) || 0) + 1)
  }
  const dupes = [...seen.entries()].filter(([_, count]) => count > 1)
  if (dupes.length > 0) {
    hasDuplicates = true
    console.log(`  FAIL: ${ver} has duplicate Chrome versions:`)
    for (const [ver, count] of dupes) {
      console.log(`    ${ver} appears ${count} times`)
    }
  }
}
if (!hasDuplicates) {
  console.log('  PASS: No duplicate Chrome versions within any Android version list')
}

// (f) Gaps in Chrome version sequences
console.log('\n--- [f] Chrome Version Gap Analysis ---\n')

for (const [ver, versions] of Object.entries(CHROME_VERSIONS)) {
  const majors = versions.map((v) => parseInt(v.split('.')[0])).sort((a, b) => a - b)
  const gaps = []
  for (let i = 1; i < majors.length; i++) {
    if (majors[i] - majors[i - 1] > 1) {
      for (let g = majors[i - 1] + 1; g < majors[i]; g++) {
        gaps.push(g)
      }
    }
  }
  if (gaps.length > 0) {
    console.log(
      `  GAP: ${ver} missing Chrome versions: ${gaps.join(', ')} (between ${majors[0]}-${majors[majors.length - 1]})`
    )
  } else {
    console.log(`  PASS: ${ver} - contiguous sequence ${majors[0]}-${majors[majors.length - 1]}`)
  }
}

// ==================== Part 3: Cross-version overlap summary ====================

console.log('\n' + '-'.repeat(80))
console.log('  PART 3: Chrome Version Overlap Between Android Versions')
console.log('-'.repeat(80))

const verKeys = Object.keys(CHROME_VERSIONS)
for (let i = 0; i < verKeys.length; i++) {
  for (let j = i + 1; j < verKeys.length; j++) {
    const setA = new Set(CHROME_VERSIONS[verKeys[i]].map((v) => parseInt(v.split('.')[0])))
    const setB = new Set(CHROME_VERSIONS[verKeys[j]].map((v) => parseInt(v.split('.')[0])))
    const overlap = [...setA].filter((x) => setB.has(x))
    if (overlap.length > 0) {
      console.log(
        `  ${verKeys[i]} <-> ${verKeys[j]}: ${overlap.length} overlapping majors (${overlap.join(', ')})`
      )
    }
  }
}

// ==================== Summary ====================

console.log('\n' + '='.repeat(80))
console.log('  SUMMARY')
console.log('='.repeat(80))
console.log(
  `\n  Real UAs tested: ${parsedUas.length} unique (${realUas.length} total including duplicates)`
)
console.log(`  Valid: ${successes.length}  |  Issues: ${failures.length}`)
console.log(`  Android versions supported: ${supportedVersions.length} (9-16)`)
console.log(
  `  Chrome version entries: ${Object.values(CHROME_VERSIONS).reduce((s, v) => s + v.length, 0)}`
)
console.log(
  `  Build ID entries: ${Object.values(ANDROID_BUILDS).reduce((s, v) => s + v.length, 0)}`
)
console.log(`  Duplicates found: ${hasDuplicates ? 'YES' : 'NO'}`)
console.log('')
