/**
 * Android「指纹 + 设备信息」组合空间 —— 全维度枚举统计
 *
 * 目的：把 Android 侧一个窗口的完整身份拆成「独立变量」与「派生量」，
 *       对每个独立维度数出真实基数，最终给出组合总数。
 *
 * 运行：
 *   node --experimental-strip-types .workbuddy/scripts/android-fingerprint-space.ts
 */
import fs from 'fs'
import path from 'path'
import * as ua from '../../src/main/server/ua-data.ts'
import { getHardwareProfilesForOS } from '../../src/shared/hardware-profile.ts'
import { filterFontsForOS } from '../../src/shared/font-os.ts'

const ROOT = process.cwd()
const L: string[] = []
const say = (s = '') => L.push(s)

// ---------- 数据源 ----------
const devAll = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/shared/device-data.json'), 'utf8'))
const ANDROID = devAll.filter((d: any) => d.os === 3)

const gpuAll = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/shared/gpu-data.json'), 'utf8'))

// 字体池：从生成器源码里取真实候选（与运行时同源）
const genSrc = fs.readFileSync(path.join(ROOT, 'src/main/fingerprint/gen_random_config.ts'), 'utf8')
const fontsBlock = genSrc.slice(
  genSrc.indexOf('const random_fonts_candidates = ['),
  genSrc.indexOf('\n]', genSrc.indexOf('const random_fonts_candidates = ['))
)
const FONTS_POOL: string[] = fontsBlock
  .split('\n')
  .map((l) => l.trim().replace(/,$/, ''))
  .filter((l) => /^'.*'$/.test(l))
  .map((l) => l.slice(1, -1))

// ---------- 1. 设备信息维度 ----------
say('================ 1. 设备信息维度（device-data.json, os=3）================')
say(`Android 机型总数            = ${ANDROID.length}`)
say(`唯一 resolution 数          = ${new Set(ANDROID.map((d: any) => d.resolution)).size}`)
say(`唯一 ua_model 数            = ${new Set(ANDROID.map((d: any) => d.ua_model)).size}`)
say(`唯一 platform 数            = ${new Set(ANDROID.map((d: any) => d.platform)).size}`)
const brands = new Set(ANDROID.map((d: any) => String(d.name).split(' ')[0]))
say(`品牌数                      = ${brands.size}`)

// ---------- 2. 结构性身份：机型 × Android版本 × Chrome版本 ----------
let devVerPairs = 0
let structIdentity = 0
const zeroVerDevices: string[] = []
const verHistogram: Record<number, number> = {}

for (const d of ANDROID) {
  let n = 0
  for (let v = 10; v <= 16; v++) {
    if (!ua.isAndroidVersionSupported(d.name, v)) continue
    const chrome = ua.CHROME_VERSIONS[`Android ${v}`]
    const c = chrome ? chrome.length : 0
    n += c
    structIdentity += c
    devVerPairs += 1
  }
  if (n === 0) zeroVerDevices.push(d.name)
  verHistogram[n === 0 ? 0 : Object.keys(ua.CHROME_VERSIONS).length - 6] =
    (verHistogram[n === 0 ? 0 : 0] || 0) + 0 // 占位
}

// 版本数直方图（每机型可支持几个 Android 版本）
const verCountHist: Record<number, number> = {}
for (const d of ANDROID) {
  let k = 0
  for (let v = 10; v <= 16; v++) if (ua.isAndroidVersionSupported(d.name, v)) k++
  verCountHist[k] = (verCountHist[k] || 0) + 1
}

say('')
say('================ 2. 结构性身份（机型 × 系统版本 × Chrome版本）================')
say(`机型 × 可用Android版本 对   = ${devVerPairs.toLocaleString()}`)
say(`机型 × 版本 × Chrome版本    = ${structIdentity.toLocaleString()}   ← 结构性身份空间`)
say(`零可用版本的机型            = ${zeroVerDevices.length}`)
say(`有效机型（≥1 版本）         = ${ANDROID.length - zeroVerDevices.length}`)
say(`每机型可支持版本数直方图    = ${JSON.stringify(verCountHist)}`)
say('')
say('各 Android 版本的 Chrome 版本池大小：')
for (const [k, arr] of Object.entries(ua.CHROME_VERSIONS)) {
  say(`  ${k.padEnd(12)} -> ${arr.length}`)
}

// ---------- 3. GPU 池（Android 过滤后） ----------
const androidGpu = gpuAll.filter((d: any) =>
  ['ARM', 'Qualcomm', 'Imagination', 'Samsung', 'Adreno', 'Mali'].some((v) =>
    String(d.glVendor || '').includes(v)
  )
)
const androidGpuUnique = new Set(androidGpu.map((d: any) => `${d.glVendor}|${d.glRender}`))
say('')
say('================ 3. GPU 池（getGLDeviceByOS 的 android 分支）================')
say(`GPU 全池                    = ${gpuAll.length.toLocaleString()}`)
say(`Android 过滤后条目          = ${androidGpu.length.toLocaleString()}`)
say(`Android 过滤后唯一(glVendor|glRender) = ${androidGpuUnique.size}`)
const gpuVendorHist: Record<string, number> = {}
for (const g of androidGpu) gpuVendorHist[g.gpuVendor] = (gpuVendorHist[g.gpuVendor] || 0) + 1
say(`按 gpuVendor 分布           = ${JSON.stringify(gpuVendorHist)}`)

// ---------- 4. 硬件配对池（Android） ----------
const hwProfiles = getHardwareProfilesForOS('Android', undefined)
const hwPairs = new Set(hwProfiles.map((p: any) => `${p.cpu}c/${p.ram}g`))
say('')
say('================ 4. CPU/RAM 配对池（Android）================')
say(`配对档位数                  = ${hwPairs.size}`)
say(`配对内容                    = ${[...hwPairs].join(' , ')}`)

// ---------- 5. 字体池 ----------
const fontsForAndroid = filterFontsForOS(FONTS_POOL, 'Android')
say('')
say('================ 5. 字体池 ================')
say(`候选字体池总量              = ${FONTS_POOL.length}`)
say(`Android 过滤后              = ${fontsForAndroid.length}`)
say(`抽取数量区间                = seed%23 .. 50  → 26 ~ 50 个/窗口`)

// ---------- 6. seed 空间 ----------
say('')
say('================ 6. 噪声 seed 空间 ================')
say(`seed 取值                   = 0..9999  → 10,000 种`)
say(`同由该 seed 派生的字段：`)
say(`  gl_seed          = 38 + seed`)
say(`  media_devices_seed = 41 + seed`)
say(`  audio            = 17 + seed`)
say(`  canvas           = 94 + seed`)
say(`  voice            = 3 + seed`)
say(`  client_rect      = 87 + seed`)
say(`  network_type     = seed % 2  → wifi|cellular`)
say(`  fonts            = seedRandom(seed) 抽样（受 seed 唯一决定）`)
say(`  GPU              = filtered[seed % N]`)
say(`  cpu/ram          = seedRandom(seed) 定位到配对池`)

// ---------- 7. buildId 空间（UA 内） ----------
const buildCounts: Record<string, number> = {}
for (const [k, arr] of Object.entries(ua.ANDROID_BUILDS)) buildCounts[k] = arr.length
say('')
say('================ 7. Build 固件号池（ANDROID_BUILDS）================')
for (const [k, v] of Object.entries(buildCounts)) say(`  ${k.padEnd(12)} -> ${v}`)
say(`  ※ 实测 generateBuildId 每次调用还会带随机分支（randomPick + Math.random()<0.3），`)
say(`    实际产出是「每次重摇」，不受身份约束 —— 这是随机源而非枚举维度。`)

// ---------- 8. 组合计算 ----------
const SEED = 10000
const out = (x: number) => x.toLocaleString()
say('')
say('================ 8. 组合空间 ================')
say(`结构性身份（机型×版本×Chrome）        = ${out(structIdentity)}`)
say(`× 噪声 seed                            = ${out(SEED)}`)
say(`= 指纹全组合（设备信息 + 指纹噪声）    = ${out(structIdentity * SEED)}`)
say('')
say(`对照：日 IP 量 400w`)
say(`  400w ÷ 结构性身份 ${out(structIdentity)}  = ${(4_000_000 / structIdentity).toFixed(1)} 倍复用`)
say(`  400w ÷ 全组合     ${out(structIdentity * SEED)} = ${(4_000_000 / (structIdentity * SEED)).toExponential(3)} 倍复用`)

fs.writeFileSync(path.join(ROOT, '.workbuddy/android-fingerprint-space.txt'), L.join('\n'), 'utf8')
console.log('WROTE .workbuddy/android-fingerprint-space.txt')
