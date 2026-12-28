/**
 * 移动端 UA 全类型组合空间统计
 *
 * UA 有 6 个 type 参数（wechat/chrome/safari/uc/qq/app），落到 9 个模板：
 *   Android: wechat / app / chrome / uc / qq   （app 仅 Android）
 *   iOS:     wechat / safari / uc / qq
 *
 * 每个模板 = 结构性骨架（机型×系统版本×浏览器版本） × 若干「随机槽」。
 * 本脚本把二者分开计数 —— 因为随机槽在真机上是恒定的，不是"合法性维度"。
 *
 * 运行：node --experimental-strip-types .workbuddy/scripts/ua-space.ts
 */
import fs from 'fs'
import path from 'path'
import * as ua from '../../src/main/server/ua-data.ts'

const ROOT = process.cwd()
const L: string[] = []
const say = (s = '') => L.push(s)
const n = (x: number) => x.toLocaleString()
const exp = (x: number) => x.toExponential(2)

const devAll = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/shared/device-data.json'), 'utf8'))
const ANDROID = devAll.filter((d: any) => d.os === 3)
const IOS = devAll.filter((d: any) => d.os === 4)

// ---------- Android 结构骨架 ----------
let androidStruct = 0
let devVerPairs = 0
for (const d of ANDROID) {
  for (let v = 10; v <= 16; v++) {
    if (!ua.isAndroidVersionSupported(d.name, v)) continue
    const c = ua.CHROME_VERSIONS[`Android ${v}`]
    androidStruct += c ? c.length : 0
    devVerPairs += 1
  }
}

// ---------- iOS 结构骨架 ----------
let iosStruct = 0
const iosVerSet = new Set<string>()
let iosDevicesWithVersions = 0
for (const d of IOS) {
  const vs = ua.IOS_VERSION_MAP[d.name] || []
  if (vs.length > 0) iosDevicesWithVersions += 1
  iosStruct += vs.length
  vs.forEach((v) => iosVerSet.add(v))
}

// ---------- 各随机槽基数 ----------
const SLOT = {
  // 微信
  wechatVerVariants: ua.RECENT_WECHAT_VERSIONS.length, // randomPick(RECENT_WECHAT_VERSIONS)
  wechatBuild: 9999 - 1000 + 1, // randomInt(1000, 9999)
  xweb: 9999 - 1000 + 1, // chromeMajor*10000 + randomInt(1000,9999) → 固定 major 后 9000 档
  mmwebsdk: 10, // randomPick(10 个固定日期)
  mmwebid: 9999 - 1000 + 1, // randomInt(1000, 9999)
  network: ua.NETWORK_TYPES.length, // 5G/4G/WIFI/3G
  // UC (Android)
  ucAndroid: 500 * (900 * 90 * 90) * (900 * 90 * 90),
  // UC (iOS)
  ucIos: (10 * 10 * 90) * (10 * 10 * 90 * 90),
  // QQ (Android / iOS 同构)
  qq: 3 * 10 * 2501 * 500,
  // iOS Safari
  safariVer: 6 // {iosMajor}.{0..5}
}

say('================ UA 模板清单（type 参数 6 种 → 9 个模板）================')
say('  Android: wechat · app · chrome · uc · qq')
say('  iOS:     wechat · safari · uc · qq          （app 仅 Android，iOS 无 WebView 专有格式）')

say('')
say('================ 结构性骨架（机型 × 系统版本 × 浏览器版本）================')
say(`Android 机型                  = ${n(ANDROID.length)}（有效 ${n(ANDROID.length - 60)}）`)
say(`Android 机型 × 可用版本       = ${n(devVerPairs)} 对`)
say(`Android 骨架（× Chrome 版本）  = ${n(androidStruct)}`)
say(`iOS 机型                      = ${n(IOS.length)}（有版本映射 ${n(iosDevicesWithVersions)}）`)
say(`iOS 唯一系统版本数            = ${n(iosVerSet.size)}`)
say(`iOS 骨架（机型 × 系统版本）    = ${n(iosStruct)}`)

say('')
say('================ 各模板的随机槽基数 ================')
say(`[微信] 微信版本 randomPick(RECENT_WECHAT_VERSIONS)   = ${n(SLOT.wechatVerVariants)}`)
say(`[微信] 微信 build  randomInt(1000,9999)             = ${n(SLOT.wechatBuild)}`)
say(`[微信] XWEB       chromeMajor*10000 + rand(1000,9999) = ${n(SLOT.xweb)}`)
say(`[微信] MMWEBSDK   randomPick(10 个日期)              = ${n(SLOT.mmwebsdk)}`)
say(`[微信] MMWEBID    randomInt(1000,9999)              = ${n(SLOT.mmwebid)}`)
say(`[通用] NetType    weightedRandom(4)                 = ${n(SLOT.network)}`)
say(`[UC·Android] UCBS/UCBrowser/UCTurbo 三段随机          = ${exp(SLOT.ucAndroid)}`)
say(`[UC·iOS]     UCBS/UCBrowser 两段随机                 = ${exp(SLOT.ucIos)}`)
say(`[QQ]         {13-15}.{0-9}.{0-2500}.{500-999}        = ${n(SLOT.qq)}`)
say(`[Safari·iOS] {iosMajor}.{0-5}                       = ${n(SLOT.safariVer)}`)
say(`[全部]       Build 固件号 generateBuildId           = 每次现摇（品牌分支，数百 ~ 10^11 档）`)

say('')
say('================ 各模板 UA 字符串空间 ================')
const wechatAndroidSlots =
  SLOT.wechatVerVariants * SLOT.wechatBuild * SLOT.xweb * SLOT.mmwebsdk * SLOT.mmwebid * SLOT.network
const wechatIosSlots = SLOT.wechatVerVariants * SLOT.wechatBuild * SLOT.network
const rows: Array<[string, number, string]> = [
  ['Android chrome', androidStruct, '骨架 × Build'],
  ['Android app', androidStruct, '骨架 × Build'],
  ['Android wechat', androidStruct * wechatAndroidSlots, `骨架 × ${exp(wechatAndroidSlots)} 随机槽`],
  ['Android uc', androidStruct * SLOT.ucAndroid, `骨架 × ${exp(SLOT.ucAndroid)}`],
  ['Android qq', androidStruct * SLOT.qq, `骨架 × ${n(SLOT.qq)}`],
  ['iOS wechat', iosStruct * wechatIosSlots, `骨架 × ${exp(wechatIosSlots)} 随机槽`],
  ['iOS safari', iosStruct * SLOT.safariVer, `骨架 × ${n(SLOT.safariVer)}`],
  ['iOS uc', iosStruct * SLOT.ucIos, `骨架 × ${exp(SLOT.ucIos)}`],
  ['iOS qq', iosStruct * SLOT.qq, `骨架 × ${n(SLOT.qq)}`]
]
for (const [name, val, note] of rows) say(`  ${name.padEnd(18)} = ${exp(val).padStart(10)}   (${note})`)

const wechatTotal = androidStruct * wechatAndroidSlots + iosStruct * wechatIosSlots
say('')
say(`微信 UA（Android + iOS）合计   = ${exp(wechatTotal)}`)
say(`※ 以上均未计 Build 固件号的随机分支；计入后每个模板再 ×10^2 ~ 10^11。`)

say('')
say('================ 真机对照 ================')
say('真机上这些槽是恒定的：')
say('  · MicroMessenger 版本      = 用户安装的微信版本，升级才变')
say('  · 微信 build(0x28004b8a)   = 随版本固定，同一版本全球一致')
say('  · MMWEBID                  = 设备级唯一标识，永久固定')
say('  · XWEB / MMWEBSDK          = 随微信版本固定')
say('  · Build 固件号              = 随 OTA 固定，同型号同版本只有少数几个')
say('  · NetType                  = 随当前网络变化（唯一真会变的）')
say('→ 现实现把上面 5 项都做成了「每次请求重摇」，所以同一台"设备"每次 UA 都不同。')

fs.writeFileSync(path.join(ROOT, '.workbuddy/ua-space.txt'), L.join('\n'), 'utf8')
console.log('WROTE .workbuddy/ua-space.txt')
