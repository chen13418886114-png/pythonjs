/**
 * Deep regression test for the UA generation system.
 *
 * Reads the actual TypeScript source (ua-data.ts), strips type annotations
 * with a context-aware parser, evaluates the resulting JavaScript, and runs
 * comprehensive tests against the real exported and private functions.
 *
 * Usage: node scripts/test-ua-deep.mjs
 */

import { readFileSync, writeFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

// ── Helpers ──────────────────────────────────────────────────────────────────

let passed = 0
let failed = 0
const failures = []

function assert(condition, label, detail) {
  if (condition) {
    passed++
    console.log(`  PASS  ${label}`)
  } else {
    failed++
    const msg = detail ? `  FAIL  ${label}  —  ${detail}` : `  FAIL  ${label}`
    console.log(msg)
    failures.push(label)
  }
}

function section(title) {
  console.log(`\n━━━ ${title} ━━━`)
}

// ── TypeScript Stripping (context-aware, embedded) ───────────────────────────
// This parser tracks context to avoid stripping `:` from object literal properties
// like `Samsung: [9, 15]` while correctly stripping `let range: [number, number]`.

function findTypeEnd(src, start) {
  let i = start
  const len = src.length
  while (i < len && /\s/.test(src[i])) i++
  if (src.substring(i).startsWith('Record<') || src.substring(i).startsWith('Array<')) {
    let depth = 0
    while (i < len) {
      if (src[i] === '<') depth++
      if (src[i] === '>') {
        depth--
        if (depth === 0) {
          i++
          break
        }
      }
      i++
    }
  } else if (src[i] === '[') {
    let depth = 0
    while (i < len) {
      if (src[i] === '[') depth++
      if (src[i] === ']') {
        depth--
        if (depth === 0) {
          i++
          break
        }
      }
      i++
    }
  } else {
    while (i < len && /\w/.test(src[i])) i++
    if (i < len && src[i] === '[' && src[i + 1] === ']') i += 2
  }
  return i
}

function findBlockStart(src, colonPos) {
  let i = colonPos + 1
  const len = src.length
  while (i < len && /\s/.test(src[i])) i++
  if (src.substring(i).startsWith('Record<') || src.substring(i).startsWith('Array<')) {
    let depth = 0
    while (i < len) {
      if (src[i] === '<') depth++
      if (src[i] === '>') {
        depth--
        if (depth === 0) {
          i++
          break
        }
      }
      i++
    }
  } else if (src[i] === '[') {
    let depth = 0
    while (i < len) {
      if (src[i] === '[') depth++
      if (src[i] === ']') {
        depth--
        if (depth === 0) {
          i++
          break
        }
      }
      i++
    }
  } else if (src[i] === '(') {
    let depth = 0
    while (i < len) {
      if (src[i] === '(') depth++
      if (src[i] === ')') {
        depth--
        if (depth === 0) {
          i++
          break
        }
      }
      i++
    }
    if (i < len && src[i] === '=') i += 2
  } else {
    while (i < len && /\w/.test(src[i])) i++
    while (i < len && src[i] === '[') {
      i++
      while (i < len && src[i] !== ']') i++
      i++
    }
    while (i < len && src[i] === '|') {
      i++
      while (i < len && /\s/.test(src[i])) i++
      while (i < len && /\w/.test(src[i])) i++
    }
  }
  while (i < len && /\s/.test(src[i])) i++
  if (i < len && (src[i] === '{' || src[i] === '=')) return i
  return -1
}

function cleanParamList(params) {
  let result = ''
  let i = 0
  const len = params.length
  while (i < len) {
    if (/\s/.test(params[i])) {
      result += params[i]
      i++
      continue
    }
    if (params[i] === '/' && params[i + 1] === '/') {
      const end = params.indexOf('\n', i)
      i = end === -1 ? len : end
      continue
    }
    const paramMatch = params.substring(i).match(/^(\w+)\s*(\?)?/)
    if (paramMatch) {
      result += paramMatch[1]
      i += paramMatch[0].length
      if (i < len && params[i] === ':') {
        i = findTypeEnd(params, i + 1)
      }
      if (i < len && params[i] === ',') {
        result += ','
        i++
      }
      continue
    }
    result += params[i]
    i++
  }
  return result.replace(/,\s*$/, '')
}

function stripTypeScript(src) {
  let result = ''
  let i = 0
  const len = src.length

  while (i < len) {
    if (src[i] === '/' && src[i + 1] === '/') {
      const end = src.indexOf('\n', i)
      result += src.substring(i, end === -1 ? len : end)
      i = end === -1 ? len : end
      continue
    }
    if (src[i] === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2)
      result += src.substring(i, end === -1 ? len : end + 2)
      i = end === -1 ? len : end + 2
      continue
    }
    if (src[i] === "'" || src[i] === '"') {
      const quote = src[i]
      let j = i + 1
      while (j < len && src[j] !== quote) {
        if (src[j] === '\\') j++
        j++
      }
      result += src.substring(i, j + 1)
      i = j + 1
      continue
    }
    if (src[i] === '`') {
      let j = i + 1
      while (j < len && src[j] !== '`') {
        if (src[j] === '\\') {
          j++
          j++
          continue
        }
        if (src[j] === '$' && src[j + 1] === '{') {
          let bd = 1
          j += 2
          while (j < len && bd > 0) {
            if (src[j] === '{') bd++
            if (src[j] === '}') bd--
            j++
          }
          continue
        }
        j++
      }
      result += src.substring(i, j + 1)
      i = j + 1
      continue
    }
    if (/^export\s/.test(src.substring(i))) {
      i += 7
      continue
    }
    if (/^interface\s/.test(src.substring(i))) {
      const braceStart = src.indexOf('{', i)
      if (braceStart !== -1) {
        let depth = 0,
          j = braceStart
        while (j < len) {
          if (src[j] === '{') depth++
          if (src[j] === '}') {
            depth--
            if (depth === 0) {
              i = j + 1
              break
            }
          }
          j++
        }
        if (depth > 0) i = len
        result += '\n'
        continue
      }
    }
    if (/^type\s/.test(src.substring(i))) {
      const end = src.indexOf(';', i)
      i = end === -1 ? len : end + 1
      continue
    }
    const funcMatch = src.substring(i).match(/^function\s+(\w+)/)
    if (funcMatch) {
      const afterName = i + funcMatch[0].length
      const parenStart = src.indexOf('(', afterName)
      if (parenStart === -1) {
        result += src.substring(i, afterName)
        i = afterName
        continue
      }
      result += 'function ' + funcMatch[1]
      i = parenStart
      let depth = 0,
        j = parenStart
      while (j < len) {
        if (src[j] === '(') depth++
        if (src[j] === ')') {
          depth--
          if (depth === 0) break
        }
        if (src[j] === "'" || src[j] === '"') {
          const q = src[j]
          j++
          while (j < len && src[j] !== q) {
            if (src[j] === '\\') j++
            j++
          }
          j++
          continue
        }
        j++
      }
      result += '(' + cleanParamList(src.substring(parenStart + 1, j)) + ')'
      i = j + 1
      if (i < len && src[i] === ':') {
        const bodyStart = findBlockStart(src, i)
        if (bodyStart !== -1) {
          i = bodyStart
          result += ' '
        }
      }
      continue
    }
    const declMatch = src.substring(i).match(/^(const|let|var)\s+(\w+)/)
    if (declMatch) {
      const declEnd = i + declMatch[0].length
      result += src.substring(i, declEnd)
      i = declEnd
      if (i < len && src[i] === ':') {
        const valueStart = findTypeEnd(src, i + 1)
        let nlCount = 0
        for (let k = i; k < valueStart; k++) {
          if (src[k] === '\n') nlCount++
        }
        result += nlCount > 0 ? '\n'.repeat(nlCount) : ' '
        i = valueStart
      }
      continue
    }
    result += src[i]
    i++
  }
  return result
}

// ── Step 1: Strip TypeScript from ua-data.ts ────────────────────────────────

console.log('Reading and stripping TypeScript from ua-data.ts...')
const uaDataRaw = readFileSync(resolve(ROOT, 'src/main/server/ua-data.ts'), 'utf8')

// Track which names were originally exported
const exportedNames = []
const exportRegex = /^export\s+(const|let|var|function)\s+(\w+)/gm
let m
while ((m = exportRegex.exec(uaDataRaw)) !== null) {
  exportedNames.push(m[2])
}

const strippedJs = stripTypeScript(uaDataRaw)

// Add module.exports for all originally-exported names
const exportCode =
  '\n// ── Re-export originally exported symbols ──\n' +
  exportedNames.map((name) => `exports.${name} = ${name};`).join('\n') +
  '\n'

const fullCode = strippedJs + exportCode

// ── Step 2: Evaluate the stripped JavaScript ─────────────────────────────────

console.log('Evaluating stripped JavaScript...')
const fakeExports = {}
const fakeModule = { exports: fakeExports }
const evalFn = eval(`(function(exports, module) { ${fullCode} })`)
evalFn(fakeExports, fakeModule)
console.log(
  `  Loaded ${Object.keys(fakeModule.exports).length} exports: ${Object.keys(fakeModule.exports).join(', ')}`
)

const {
  ANDROID_BUILDS,
  CHROME_VERSIONS,
  IOS_MINOR_VERSIONS,
  IOS_VERSION_MAP,
  IOS_MOBILE_BUILDS,
  DEVICE_IOS_RANGES,
  WECHAT_VERSIONS,
  RECENT_WECHAT_VERSIONS,
  NETWORK_TYPES,
  SAFARI_VERSIONS,
  randomPick,
  randomInt,
  weightedRandom,
  isIpad,
  genVersions,
  generateBuildId,
  pickChromeVersion,
  generateChromePatch,
  pickAndroidVersionForDevice,
  isAndroidVersionSupported
} = fakeModule.exports

// ── Step 3: Extract private functions ────────────────────────────────────────

function extractAllPrivateFns() {
  const privateFnNames = ['getDeviceBrand', 'getAndroidVersionRange']
  const fnSources = []
  for (const name of privateFnNames) {
    const regex = new RegExp(`function\\s+${name}\\s*\\(`)
    const match = fullCode.match(regex)
    if (!match) throw new Error(`Could not find function ${name}`)
    const startIdx = fullCode.indexOf(match[0])
    let depth = 0,
      endIdx = -1
    for (let i = startIdx + match[0].length - 1; i < fullCode.length; i++) {
      if (fullCode[i] === '{') depth++
      if (fullCode[i] === '}') {
        depth--
        if (depth === 0) {
          endIdx = i + 1
          break
        }
      }
    }
    if (endIdx === -1) throw new Error(`Could not find end of function ${name}`)
    fnSources.push(fullCode.substring(startIdx, endIdx))
  }

  const allExports = Object.keys(fakeModule.exports)
    .map((k) => `const ${k} = _e.${k}`)
    .join('\n')

  // Extract private const declarations
  const privateConstRegex = /^const\s+(\w+)\s*=/gm
  const exportedSet = new Set(Object.keys(fakeModule.exports))
  const privateConsts = []
  let cm
  while ((cm = privateConstRegex.exec(fullCode)) !== null) {
    if (!exportedSet.has(cm[1]) && !privateFnNames.includes(cm[1])) {
      const declStart = cm.index
      let depth = 0,
        foundStart = false,
        declEnd = declStart
      for (let i = declStart; i < fullCode.length; i++) {
        if (fullCode[i] === '{' || fullCode[i] === '[' || fullCode[i] === '(') depth++
        if (fullCode[i] === '}' || fullCode[i] === ']' || fullCode[i] === ')') depth--
        if (depth === 0 && foundStart) {
          if (fullCode[i] === ',' || fullCode[i] === '\n') {
            declEnd = i + 1
            break
          }
        }
        if (depth > 0) foundStart = true
        if (depth === 0 && fullCode[i] === '=' && !foundStart) foundStart = true
      }
      if (declEnd === declStart) {
        for (let i = declStart + cm[0].length; i < fullCode.length; i++) {
          if (fullCode[i] === '{' || fullCode[i] === '[' || fullCode[i] === '(') depth++
          if (fullCode[i] === '}' || fullCode[i] === ']' || fullCode[i] === ')') depth--
          if (depth === 0) {
            const rest = fullCode.substring(i).trimStart()
            if (/^(const|let|var|function|\/\*|\/\/)/.test(rest) || rest === '') {
              declEnd = i
              break
            }
          }
        }
      }
      if (declEnd > declStart) privateConsts.push(fullCode.substring(declStart, declEnd).trim())
    }
  }

  const allPrivateFns = fnSources.join('\n')
  const allPrivateConsts = privateConsts.join('\n')

  const result = {}
  for (const name of privateFnNames) {
    const code = `${allExports}\n${allPrivateConsts}\n${allPrivateFns}\nreturn ${name}(deviceName)`
    const wrapper = new Function('_e', 'deviceName', code)
    result[name] = (deviceName) => wrapper(fakeModule.exports, deviceName)
  }
  return result
}

const { getDeviceBrand, getAndroidVersionRange } = extractAllPrivateFns()

// ── Test Data ────────────────────────────────────────────────────────────────

const ANDROID_VERSIONS = [9, 10, 11, 12, 13, 14, 15, 16]
const ANDROID_VERSION_KEYS = ANDROID_VERSIONS.map((v) => `Android ${v}`)

const deviceNames = [
  'Samsung Galaxy S25 Ultra',
  'Google Pixel 9 Pro',
  'OnePlus 13',
  'vivo V2361GA',
  'OPPO CPH2557',
  'Xiaomi 14',
  'Redmi Note 12',
  'Samsung SM-S931B',
  'POCO F5',
  'realme GT',
  'Motorola moto g82',
  'Nokia G42',
  'Sony Xperia 1 V',
  'Tecno Spark 20',
  'Infinix Note 30',
  'Samsung Galaxy S24 Ultra',
  'Google Pixel 10',
  'OnePlus 11',
  'vivo V19',
  'OPPO CPH1937',
  'Xiaomi 10',
  'Redmi 14',
  'Samsung Galaxy Note20',
  'Google Pixel 7 Pro',
  'Nothing Phone (2)',
  'Blackshark 5 Pro',
  'nubia Red Magic 8'
]

// ── A) Build ID Generation Tests ─────────────────────────────────────────────

section('A) Build ID Generation Tests')

for (const ver of ANDROID_VERSION_KEYS) {
  for (let i = 0; i < 10; i++) {
    const id = generateBuildId(ver, 'Google Pixel 9 Pro')
    assert(typeof id === 'string' && id.length > 0, `Pixel BuildId for ${ver} non-empty: ${id}`)
    assert(id.includes('.'), `Pixel BuildId for ${ver} contains dot: ${id}`)
    assert(/^[A-Z]/.test(id), `Pixel BuildId for ${ver} starts with uppercase: ${id}`)
    const parts = id.split('.')
    assert(/^\d+$/.test(parts[parts.length - 1]), `Pixel BuildId last segment numeric: ${id}`)
  }
}

const samsungDevices = [
  'Samsung Galaxy S25 Ultra',
  'Samsung Galaxy S24 Ultra',
  'Samsung Galaxy S23 Ultra',
  'Samsung SM-S931B',
  'Samsung SM-S928B',
  'Samsung Galaxy A55',
  'Samsung Galaxy M34',
  'Samsung Galaxy Note20',
  'Samsung Galaxy Z Fold5'
]
for (const dev of samsungDevices) {
  for (let i = 0; i < 5; i++) {
    const id = generateBuildId('Android 14', dev)
    assert(typeof id === 'string' && id.length > 5, `Samsung BuildId for "${dev}" valid: ${id}`)
    assert(/[A-Z]{3,}/.test(id), `Samsung BuildId for "${dev}" has letter groups: ${id}`)
  }
}

for (let i = 0; i < 5; i++) {
  const id = generateBuildId('Android 14', 'OPPO CPH2557')
  assert(typeof id === 'string' && id.length > 0, `OPPO BuildId non-empty: ${id}`)
  assert(/\(\w+\)/.test(id), `OPPO BuildId has parenthesized suffix: ${id}`)
}

for (let i = 0; i < 5; i++) {
  const id = generateBuildId('Android 14', 'vivo V2361GA')
  assert(typeof id === 'string' && id.length > 0, `vivo BuildId non-empty: ${id}`)
  assert(id.startsWith('PD'), `vivo BuildId starts with PD: ${id}`)
}

for (const ver of ANDROID_VERSION_KEYS) {
  for (const brand of ['Xiaomi 14', 'Redmi Note 12', 'POCO F5']) {
    const id = generateBuildId(ver, brand)
    assert(typeof id === 'string' && id.length > 0, `${brand} BuildId for ${ver} non-empty: ${id}`)
  }
}

for (let i = 0; i < 5; i++) {
  const id = generateBuildId('Android 14', 'OnePlus 13')
  assert(typeof id === 'string' && id.length > 0, `OnePlus BuildId non-empty: ${id}`)
  assert(/\(EX\d+\)/.test(id), `OnePlus BuildId has EX suffix: ${id}`)
}

for (let i = 0; i < 5; i++) {
  const id = generateBuildId('Android 14', 'Motorola moto g82')
  assert(typeof id === 'string' && id.length > 0, `Motorola BuildId non-empty: ${id}`)
  assert(id.startsWith('SREL32.'), `Motorola BuildId starts with SREL32.: ${id}`)
}

for (let i = 0; i < 3; i++) {
  const id = generateBuildId('Android 14', 'realme GT')
  assert(typeof id === 'string' && id.length > 0, `realme BuildId non-empty: ${id}`)
  assert(/\(EX\d+\)/.test(id), `realme BuildId has EX suffix: ${id}`)
}

for (let i = 0; i < 3; i++) {
  const id = generateBuildId('Android 14', 'Nokia G42')
  assert(typeof id === 'string' && id.length > 0, `Nokia BuildId non-empty: ${id}`)
}

for (let i = 0; i < 3; i++) {
  const id = generateBuildId('Android 14', 'Sony Xperia 1 V')
  assert(typeof id === 'string' && id.length > 0, `Sony BuildId non-empty: ${id}`)
  assert(id.includes('.A.'), `Sony BuildId has .A. pattern: ${id}`)
}

for (let i = 0; i < 3; i++) {
  const id = generateBuildId('Android 14', 'Tecno Spark 20')
  assert(typeof id === 'string' && id.length > 0, `Tecno BuildId non-empty: ${id}`)
  assert(id.startsWith('TE'), `Tecno BuildId starts with TE: ${id}`)
}

for (let i = 0; i < 3; i++) {
  const id = generateBuildId('Android 14', 'Infinix Note 30')
  assert(typeof id === 'string' && id.length > 0, `Infinix BuildId non-empty: ${id}`)
}

for (let i = 0; i < 3; i++) {
  const id = generateBuildId('Android 14', 'Nothing Phone (2)')
  assert(typeof id === 'string' && id.length > 0, `Nothing BuildId non-empty: ${id}`)
  assert(id.startsWith('Nothing/'), `Nothing BuildId starts with Nothing/: ${id}`)
}

for (let i = 0; i < 3; i++) {
  const id = generateBuildId('Android 14', 'Huawei MRX-AL09')
  assert(typeof id === 'string' && id.length > 0, `Default BuildId (Huawei) non-empty: ${id}`)
}

// ── B) Device Brand Detection Tests ──────────────────────────────────────────

section('B) Device Brand Detection Tests')

const brandTests = [
  ['Samsung Galaxy S25', 'Samsung'],
  ['Google Pixel 10 Pro', 'Google'],
  ['OnePlus 13', 'OnePlus'],
  ['vivo V2361GA', 'vivo'],
  ['OPPO PFGM00', 'OPPO'],
  ['Xiaomi 2201122C', 'Xiaomi'],
  ['SM-S931B', 'Samsung'],
  ['Huawei MRX-AL09', 'Huawei'],
  ['Samsung SM-S921B', 'Samsung'],
  ['REDMI Note 12', 'REDMI'],
  ['POCO F5', 'POCO'],
  ['realme GT', 'realme'],
  ['Motorola moto g82', 'Motorola'],
  ['Nokia G42', 'Nokia'],
  ['Sony Xperia 1 V', 'Sony'],
  ['Tecno Spark 20', 'Tecno'],
  ['Infinix Note 30', 'Infinix'],
  ['Nothing Phone (2)', 'Nothing'],
  ['Blackshark 5 Pro', 'Blackshark'],
  ['nubia Red Magic 8', 'nubia'],
  ['SC-53E', 'Samsung'],
  ['SAMSUNG-SM-G991B', 'Samsung']
]

for (const [deviceName, expectedBrand] of brandTests) {
  const brand = getDeviceBrand(deviceName)
  assert(
    brand === expectedBrand,
    `getDeviceBrand("${deviceName}") === "${expectedBrand}"`,
    `got "${brand}"`
  )
}

// ── C) Android Version Range Tests ───────────────────────────────────────────

section('C) Android Version Range Tests')

const versionRangeTests = [
  ['Samsung Galaxy S25 Ultra', [15, 16]],
  ['Samsung Galaxy S24 Ultra', [14, 16]],
  ['Samsung Galaxy S23 Ultra', [13, 15]],
  ['Samsung Galaxy S22 Ultra', [12, 14]],
  ['Samsung Galaxy S21 Ultra', [11, 13]],
  ['Samsung Galaxy S20 Ultra', [10, 12]],
  ['Samsung Galaxy Note20', [10, 13]],
  ['Samsung Galaxy Note10', [9, 12]],
  ['Samsung Galaxy Note9', [9, 9]],
  ['Samsung Galaxy Note8', [9, 9]],
  ['Samsung Galaxy Z Fold7', [15, 15]], // Z Fold7 not in A16 whitelist, capped to 15
  ['Samsung Galaxy Z Fold5', [14, 15]],
  ['Samsung Galaxy Z Fold4', [12, 14]],
  ['Samsung Galaxy Z Fold3', [11, 13]],
  ['Samsung Galaxy Z Fold2', [10, 12]],
  ['Samsung Galaxy Z Fold', [9, 11]],
  ['Samsung SM-S931B', [15, 16]],
  ['Samsung SM-G965F', [9, 10]],
  ['Google Pixel 10', [16, 16]],
  ['Google Pixel 10 Pro', [16, 16]],
  ['Google Pixel 9', [14, 16]],
  ['Google Pixel 9 Pro', [14, 16]],
  ['Google Pixel 8 Pro', [14, 15]],
  ['Google Pixel 7 Pro', [13, 15]],
  ['Google Pixel 6', [12, 14]],
  ['Google Pixel 5', [11, 13]],
  ['Google Pixel 4', [10, 12]],
  ['Google Pixel 3', [9, 11]],
  ['Google Pixel 2', [9, 9]],
  ['OnePlus 13', [13, 15]],
  ['OnePlus 12', [13, 15]],
  ['OnePlus 11', [12, 15]],
  ['OnePlus 6', [9, 11]],
  ['OnePlus 5', [9, 15]], // Name match only covers 6-13, falls to brand default
  ['vivo V2361GA', [13, 15]],
  ['vivo V1813A', [9, 11]],
  ['vivo V19', [10, 12]],
  ['OPPO CPH2557', [10, 14]],
  ['OPPO CPH1', [9, 10]],
  ['Xiaomi 14', [14, 15]],
  ['Xiaomi 10', [10, 12]],
  ['realme GT', [12, 14]],
  ['Motorola moto g82', [12, 14]],
  ['ZZZ-123 Unknown', [10, 13]]
]

for (const [device, [expectedMin, expectedMax]] of versionRangeTests) {
  const [min, max] = getAndroidVersionRange(device)
  assert(
    min === expectedMin && max === expectedMax,
    `getAndroidVersionRange("${device}") === [${expectedMin}, ${expectedMax}]`,
    `got [${min}, ${max}]`
  )
}

const unknownRange = getAndroidVersionRange('ZZZ-123')
assert(
  Array.isArray(unknownRange) && unknownRange.length === 2,
  `Unknown device returns 2-element array`,
  `got ${JSON.stringify(unknownRange)}`
)

// ── D) Chrome Version Picking Tests ──────────────────────────────────────────

section('D) Chrome Version Picking Tests')

for (const ver of ANDROID_VERSION_KEYS) {
  const versions = CHROME_VERSIONS[ver]
  if (!versions || versions.length === 0) {
    assert(false, `Chrome versions defined for ${ver}`)
    continue
  }
  assert(versions.length > 0, `${ver} has ${versions.length} Chrome versions`)

  const validMajors = versions.map((v) => parseInt(v.split('.')[0]))
  const minMajor = Math.min(...validMajors)
  const maxMajor = Math.max(...validMajors)

  for (let i = 0; i < 20; i++) {
    const picked = pickChromeVersion(ver)
    assert(typeof picked === 'string', `pickChromeVersion("${ver}") returns string: ${picked}`)
    const pickedMajor = parseInt(picked.split('.')[0])
    assert(
      pickedMajor >= minMajor && pickedMajor <= maxMajor,
      `pickChromeVersion("${ver}") major ${pickedMajor} in [${minMajor}, ${maxMajor}]`,
      `picked: ${picked}`
    )
    const parts = picked.split('.')
    assert(
      parts.length === 4,
      `pickChromeVersion("${ver}") has 4 parts`,
      `got ${parts.length}: ${picked}`
    )
    assert(
      parts.every((p) => /^\d+$/.test(p)),
      `pickChromeVersion("${ver}") all parts numeric: ${picked}`
    )
    assert(parts[1] === '0', `pickChromeVersion("${ver}") second part is 0: ${picked}`)
  }
}

section('D2) Chrome Version with Major Constraint')

for (const ver of ANDROID_VERSION_KEYS) {
  const versions = CHROME_VERSIONS[ver]
  if (!versions || versions.length === 0) continue
  const majors = [...new Set(versions.map((v) => parseInt(v.split('.')[0])))]
  for (const major of majors.slice(0, 3)) {
    let allMatch = true
    for (let i = 0; i < 10; i++) {
      const picked = pickChromeVersion(ver, String(major))
      const pickedMajor = parseInt(picked.split('.')[0])
      if (pickedMajor !== major) {
        allMatch = false
        break
      }
    }
    assert(allMatch, `pickChromeVersion("${ver}", "${major}") always returns major ${major}`)
  }
}

// ── E) Full UA Format Validation ─────────────────────────────────────────────

section('E) Full UA Format Validation (100 random UAs)')

const chromeVersionPattern = /^\d+\.\d+\.\d+\.\d+$/

for (let i = 0; i < 100; i++) {
  const deviceName = deviceNames[i % deviceNames.length]
  const brand = getDeviceBrand(deviceName)
  const androidVer = pickAndroidVersionForDevice(deviceName)
  const chromeVer = pickChromeVersion(androidVer)
  const buildId = generateBuildId(androidVer, deviceName)

  const fields = { deviceName, androidVer, chromeVer, buildId, brand }
  for (const [key, val] of Object.entries(fields)) {
    assert(
      val !== undefined && val !== null && val !== '',
      `UA #${i + 1} field "${key}" not null/undefined/empty`
    )
  }
  assert(/^Android \d+$/.test(androidVer), `UA #${i + 1} android version format: ${androidVer}`)
  assert(chromeVersionPattern.test(chromeVer), `UA #${i + 1} chrome version format: ${chromeVer}`)
  assert(
    typeof buildId === 'string' && buildId.length > 0,
    `UA #${i + 1} buildId non-empty: ${buildId}`
  )

  const verNum = parseInt(androidVer.replace('Android ', ''))
  const [min, max] = getAndroidVersionRange(deviceName)
  assert(
    verNum >= min && verNum <= max,
    `UA #${i + 1} version ${verNum} in [${min}, ${max}] for "${deviceName}"`
  )
}

section('E2) Android WeChat UA String Pattern Validation (50 UAs)')

for (let i = 0; i < 50; i++) {
  const deviceName = deviceNames[i % deviceNames.length]
  const androidVer = pickAndroidVersionForDevice(deviceName)
  const chromeVer = pickChromeVersion(androidVer)
  const buildId = generateBuildId(androidVer, deviceName)
  const model = deviceName

  const ua = `Mozilla/5.0 (Linux; ${androidVer}; ${model} Build/${buildId}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chromeVer} Mobile Safari/537.36`

  assert(ua.startsWith('Mozilla/5.0 (Linux; Android '), `WeChat UA #${i + 1} starts correctly`)
  assert(ua.includes('Build/'), `WeChat UA #${i + 1} contains Build/`)
  assert(ua.includes('; wv)'), `WeChat UA #${i + 1} contains wv marker`)
  assert(ua.includes('Chrome/'), `WeChat UA #${i + 1} contains Chrome/`)
  assert(/Chrome\/\d+\.\d+\.\d+\.\d+/.test(ua), `WeChat UA #${i + 1} Chrome version valid 4-part`)
  assert(ua.endsWith('Safari/537.36'), `WeChat UA #${i + 1} ends with Safari/537.36`)
  assert(ua.includes('Version/4.0'), `WeChat UA #${i + 1} contains Version/4.0`)
  assert(
    ua.includes('wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0'),
    `WeChat UA #${i + 1} correct wv+Version/4.0 sequence`
  )
}

// ── F) Edge Cases ────────────────────────────────────────────────────────────

section('F) Edge Cases')

assert(isAndroidVersionSupported('Samsung Galaxy S25 Ultra', 16) === true, 'S25 Ultra supports 16')
assert(isAndroidVersionSupported('Samsung Galaxy S25 Ultra', 15) === true, 'S25 Ultra supports 15')
assert(
  isAndroidVersionSupported('Samsung Galaxy S25 Ultra', 9) === false,
  'S25 Ultra does not support 9 (range [15,16])'
)
assert(
  isAndroidVersionSupported('Samsung Galaxy S25 Ultra', 8) === false,
  'S25 Ultra does not support 8'
)
assert(
  isAndroidVersionSupported('Samsung Galaxy S25 Ultra', 17) === false,
  'S25 Ultra does not support 17'
)
assert(isAndroidVersionSupported('Google Pixel 10', 16) === true, 'Pixel 10 supports 16')
assert(isAndroidVersionSupported('Google Pixel 10', 15) === false, 'Pixel 10 no support 15')
assert(isAndroidVersionSupported('Google Pixel 10', 14) === false, 'Pixel 10 no support 14')
assert(isAndroidVersionSupported('Google Pixel 10', 17) === false, 'Pixel 10 no support 17')

for (let i = 0; i < 30; i++) {
  const ver = pickAndroidVersionForDevice('Samsung Galaxy S25 Ultra')
  assert(/^Android \d+$/.test(ver), `pickAndroid S25 Ultra format: ${ver}`)
  const num = parseInt(ver.replace('Android ', ''))
  assert(num >= 15 && num <= 16, `pickAndroid S25 Ultra in [15,16]: ${ver}`)
}

for (let i = 0; i < 20; i++) {
  const ver = pickAndroidVersionForDevice('Google Pixel 3')
  const num = parseInt(ver.replace('Android ', ''))
  assert(num >= 9 && num <= 11, `pickAndroid Pixel 3 in [9,11]: ${ver}`)
}

for (const ver of ANDROID_VERSION_KEYS) {
  for (const dev of ['Google Pixel 9 Pro', 'Samsung Galaxy S25', 'Xiaomi 14']) {
    const id = generateBuildId(ver, dev)
    assert(
      typeof id === 'string' && id.length > 0,
      `generateBuildId("${ver}", "${dev}") non-empty: ${id}`
    )
  }
}

for (let i = 0; i < 50; i++) {
  const patch = generateChromePatch()
  const num = parseInt(patch)
  assert(!isNaN(num) && num >= 1 && num <= 260, `generateChromePatch() in 1-260: ${patch}`)
}

for (const ver of ANDROID_VERSION_KEYS) {
  const builds = ANDROID_BUILDS[ver]
  assert(Array.isArray(builds) && builds.length > 0, `ANDROID_BUILDS["${ver}"] non-empty`)
  for (const build of builds) {
    assert(typeof build === 'string' && build.length > 0, `  Build "${build}" for ${ver} non-empty`)
  }
}

for (const ver of ANDROID_VERSION_KEYS) {
  const versions = CHROME_VERSIONS[ver]
  assert(Array.isArray(versions) && versions.length > 0, `CHROME_VERSIONS["${ver}"] non-empty`)
  for (const v of versions) {
    assert(/^\d+\.\d+\.\d+\.\d+$/.test(v), `  Chrome "${v}" for ${ver} valid format`)
  }
}

// ── G) Android 16 Whitelist Tests ────────────────────────────────────────────

section('G) Android 16 Whitelist Tests')

const whitelistDevices = [
  'Google Pixel 9',
  'Google Pixel 9 Pro',
  'Google Pixel 9 Pro XL',
  'Google Pixel 9a',
  'Google Pixel 10',
  'Google Pixel 10 Pro',
  'Google Pixel 10 Pro XL',
  'Google Pixel 10a',
  'Samsung Galaxy S24',
  'Samsung Galaxy S24+',
  'Samsung Galaxy S24 Ultra',
  'Samsung Galaxy S25',
  'Samsung Galaxy S25+',
  'Samsung Galaxy S25 Ultra'
]
for (const dev of whitelistDevices) {
  const [, max] = getAndroidVersionRange(dev)
  assert(max === 16, `Whitelisted "${dev}" max 16`, `got max=${max}`)
}

const nonWhitelistDevices = [
  'Samsung Galaxy S23 Ultra',
  'Google Pixel 8 Pro',
  'OnePlus 13',
  'vivo V2361GA',
  'Xiaomi 14',
  'Redmi Note 12',
  'POCO F5'
]
for (const dev of nonWhitelistDevices) {
  const [, max] = getAndroidVersionRange(dev)
  assert(max <= 15, `Non-whitelisted "${dev}" max <= 15`, `got max=${max}`)
}

// ── H) Consistency Tests ─────────────────────────────────────────────────────

section('H) Consistency Tests')

for (let i = 0; i < 10; i++) {
  const id1 = generateBuildId('Android 14', 'Google Pixel 9 Pro')
  const id2 = generateBuildId('Android 14', 'Google Pixel 9 Pro')
  assert(typeof id1 === 'string' && id1.length > 0, `Consistent buildId ${i + 1}a valid`)
  assert(typeof id2 === 'string' && id2.length > 0, `Consistent buildId ${i + 1}b valid`)
}

for (const ver of ANDROID_VERSION_KEYS) {
  const validMajors = CHROME_VERSIONS[ver].map((v) => parseInt(v.split('.')[0]))
  const minMajor = Math.min(...validMajors)
  const maxMajor = Math.max(...validMajors)
  let allValid = true
  for (let i = 0; i < 50; i++) {
    const picked = pickChromeVersion(ver)
    const major = parseInt(picked.split('.')[0])
    if (major < minMajor || major > maxMajor) {
      allValid = false
      break
    }
  }
  assert(allValid, `All 50 picks for ${ver} within [${minMajor}, ${maxMajor}]`)
}

const brandDeviceSamples = [
  ['Samsung Galaxy S25 Ultra', 15, 16],
  ['Google Pixel 9 Pro', 14, 16],
  ['OnePlus 13', 13, 15],
  ['vivo V2361GA', 13, 15],
  ['Xiaomi 14', 14, 15],
  ['OPPO CPH2557', 10, 14],
  ['Redmi Note 12', 12, 14],
  ['Motorola moto g82', 12, 14]
]
for (const [dev, expMin, expMax] of brandDeviceSamples) {
  let allInRange = true
  for (let i = 0; i < 20; i++) {
    const ver = pickAndroidVersionForDevice(dev)
    const num = parseInt(ver.replace('Android ', ''))
    if (num < expMin || num > expMax) {
      allInRange = false
      break
    }
  }
  assert(allInRange, `pickAndroid("${dev}") all in [${expMin}, ${expMax}]`)
}

// ── Summary ──────────────────────────────────────────────────────────────────

console.log('\n' + '═'.repeat(60))
console.log(`  TOTAL: ${passed + failed}  |  PASSED: ${passed}  |  FAILED: ${failed}`)
console.log('═'.repeat(60))

if (failed > 0) {
  console.log('\nFailed tests:')
  for (const f of failures) {
    console.log(`  - ${f}`)
  }
  process.exit(1)
} else {
  console.log('\nAll tests passed.')
  process.exit(0)
}
