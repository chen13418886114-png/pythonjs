/**
 * 指纹身份空间探针 —— 回答「现有指纹原料能支撑多少个稳定窗口」
 *
 * 用法（在仓库根目录执行）：
 *   node --experimental-strip-types .workbuddy/scripts/fingerprint-space-probe.ts
 * 输出：.workbuddy/fingerprint-space-report.txt
 *
 * 口径：一个「身份」= 机型 × 系统版本 × 浏览器版本（+ buildId 等衍生物）。
 * 用途：每次扩充/收窄机型池、版本池后重跑，确认身份空间与目标 IP 量级的匹配度，
 *       并检查是否有「机型无可用版本」这类数据缺口。
 */
import fs from 'fs'
import path from 'path'
import * as ua from '../../src/main/server/ua-data.ts'
import { getHardwareProfilesForOS } from '../../src/shared/hardware-profile.ts'

const ROOT = process.cwd()
const out: string[] = []
const push = (s = ''): void => {
  out.push(s)
}

interface DeviceRow {
  name: string
  resolution: string
  ua_model: string | null
  ua_resolution: string
  platform: string
  os: number
  id: number
}

const dev = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/shared/device-data.json'), 'utf8')
) as DeviceRow[]

const iosDevices = dev.filter((d) => d.os === 4)
const androidDevices = dev.filter((d) => d.os === 3)
const ANDROID_VERSIONS = Object.keys(ua.CHROME_VERSIONS)

push('================ 原料规模 ================')
push(`Android 机型=${androidDevices.length}  iOS 机型=${iosDevices.length}`)
push(`Android 版本档=${ANDROID_VERSIONS.length} : ${ANDROID_VERSIONS.join(', ')}`)
push(
  `唯一 resolution=${new Set(dev.map((d) => d.resolution)).size}  唯一 ua_resolution=${new Set(dev.map((d) => d.ua_resolution)).size}`
)

push()
push('================ iOS 身份空间 ================')
let iosPairs = 0
const iosDetail: Array<{ name: string; versions: number }> = []
for (const d of iosDevices) {
  const r = ua.DEVICE_IOS_RANGES[d.name]
  const versions = r ? ua.genVersions(r[0], r[1], r[2], r[3]) : []
  iosPairs += versions.length
  iosDetail.push({ name: d.name, versions: versions.length })
}
push(`(机型 × iOS版本) 组合数 = ${iosPairs}`)
push(
  `每机型版本数区间: ${Math.min(...iosDetail.map((x) => x.versions))} ~ ${Math.max(...iosDetail.map((x) => x.versions))}`
)

push()
push('================ Android 身份空间 ================')
let androidPairs = 0
let androidUaStrings = 0
const zeroDevices: string[] = []
for (const d of androidDevices) {
  let vc = 0
  let uaCount = 0
  for (const v of ANDROID_VERSIONS) {
    const major = Number(v.replace('Android ', ''))
    if (ua.isAndroidVersionSupported(d.name, major)) {
      vc++
      uaCount += (ua.CHROME_VERSIONS[v] || []).length
    }
  }
  if (vc === 0) zeroDevices.push(d.name)
  androidPairs += vc
  androidUaStrings += uaCount
}
push(`(机型 × Android版本) 组合数 = ${androidPairs}`)
push(`(机型 × Android版本 × Chrome版本) 组合数 = ${androidUaStrings}`)
push(`>>> 数据缺口：零可用版本机型 = ${zeroDevices.length}`)
push(`    ${zeroDevices.slice(0, 20).join(' | ')}`)

push()
push('================ 合计身份空间 ================')
push(`合计 = ${iosPairs + androidUaStrings}`)

push()
push('================ buildId 是否收敛（真机同型号同版本应只有少数几个） ================')
for (const name of ['Samsung SM-S918B', 'Google Pixel 7', 'Tecno CH6h', 'Xiaomi 2201123G']) {
  if (!androidDevices.some((d) => d.name === name)) {
    push(`${name}: 不在机型池中，跳过`)
    continue
  }
  const ver = ua.pickAndroidVersionForDevice(name)
  const seen = new Set<string>()
  for (let i = 0; i < 400; i++) seen.add(ua.generateBuildId(ver, name))
  push(`${name} @ ${ver}: 400 次生成 → ${seen.size} 个不同 build（越接近 400 越不真实）`)
}

push()
push('================ 硬件配对池（UA 与硬件配套用） ================')
for (const os of ['iOS', 'Android', 'macOS', 'Windows', 'Linux']) {
  const pool = getHardwareProfilesForOS(os)
  push(
    `${os}: 池=${pool.length}  cpu={${[...new Set(pool.map((p) => p.cpu))].sort((a, b) => a - b).join(',')}}  ram={${[...new Set(pool.map((p) => p.ram))].sort((a, b) => a - b).join(',')}}`
  )
}

const reportPath = path.join(ROOT, '.workbuddy', 'fingerprint-space-report.txt')
fs.writeFileSync(reportPath, out.join('\n') + '\n', 'utf8')
console.log(out.join('\n'))
console.log(`\n[written] ${reportPath}`)
