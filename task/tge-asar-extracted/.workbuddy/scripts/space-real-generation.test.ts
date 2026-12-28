/**
 * 真实生成空间探针（可重跑）
 *
 * 用途：不改任何产品代码，真调 UA/指纹生成器，实测 Android 侧「UA + 设备信息」的可达组合数。
 *       与"读源码做乘法"不同 —— 每一项都来自真实调用的返回值去重。
 *
 * 运行方式（jest roots 默认只收 src/main，所以要显式指定 --roots）：
 *   cd D:\ant\tgebrowser-client
 *   npx jest --config jest.config.node.js --roots "<本文件所在目录的绝对路径>" --testPathPatterns "space-real-generation"
 *
 * 上次实测结果（2026-09-14）：
 *   - 结构枚举 82,429 次调用全部可达，0 空串；按 ua_model 去重后对外可区分身份 = 79,656
 *   - pickChromeVersion('Android 14') 饱和值 = 4,160（= 池 16 × patch 260）
 *   - generateBuildId 饱和值：Pixel 风格 3,605 / Samsung SM-S918B 146,502 / Xiaomi 2,700
 *   - 指纹 seed 空间 = 10,000（5 个噪声字段同步平移，实测独立值 9,475 → 饱和）
 *   - 创建路径 generateRandomUA 的 Chrome UA 每单元仅 151 种（只有 build number 槽，模板无 Build/ 段）
 *
 *   2026-09-14 追加（微信 UA 轴，固定 device=8849 TANK2 + Android 14，150,000 次真调，unmatched=0）：
 *   - 微信 UA 走的是另一条模板 generateAndroidUA，**完全不在 79,656 里**（79,656 是纯 Chrome 模板口径）
 *   - 槽位实测：chromeVer=4,160 / buildId=3,605 / MMWEBSDK=10 / MMWEBID=9,000 / 微信主版本=16 /
 *     微信 build=9,000 / NetType=4；WeChat/arm64 与 ABI 固定
 *   - xweb = chromeMajor*10000 + randomInt(1000,9999) → 实测 93,266 distinct 是「16 个 chromeMajor ×
 *     9000」在 150,000 采样下的占位覆盖（理论 1-e^(-9375/9000)≈0.647 完全吻合），真实 support=144,000，
 *     但 16 个 major 已含在 chromeVer 里 → 对新增身份的贡献只有 9,000
 *   - ⇒ 每 (机型, Android版本) 单元微信 UA = 4160×3605×9000×10×9000×16×9000×4 ≈ **6.999e21**
 *
 *   2026-09-14 追加（设备信息 × 指纹 组合轴，真枚举）：
 *   - 指纹轴 = **10,000 精确**：seed 0..9999 全量枚举 → distinctConfig=10000、单射、同 seed 1000 次抽样
 *     复算 0 mismatch。字段级：client_rect/audio/canvas/gl_seed/fonts 各 10,000（单射）；voice=15；
 *     network_type=2；proc_num=4；os_mem=7；gl_vendor=4；gl_renderer=124；width/height/DPR 恒为常量。
 *   - 设备轴 = **82,429** 原始三元组 / **79,656** 按 ua_model 去重 / **81,875** 加 resolution 区分
 *   - 组合 = 82,429 × 10,000 = **824,290,000（8.24 亿）**，对 400w/天 = 206 倍余量
 *   - ⚠️ `genRandomConfig` **完全忽略传入的 seed**（`_originalGenRandomConfig` 解构列表里没有 seed，
 *     内部 L533 `Math.floor(Math.random()*10000)` 自摇）；且它输出的 config **不含 seed 字段** →
 *     随机指纹路径生成的指纹无法复现。
 *   - ⚠️ 两条入口对同一 seed 不一致：`voice` 随机路径 = `3+seed`（10,000 值）、固定路径 = `3+(seed%15)`
 *     （15 值）。实测 seed=42：genRandom 得 client_rect 2955 / gl_seed 2906 / voice 2871，
 *     getFixed 得 129 / 80 / 15。
 *
 * 最重要的方法论告警：**不要用生日反推估计空间**。
 *   generateBuildId 有 `if (Math.random() < 0.3) return prefix` 的偏斜分支，
 *   30% 概率质量压在 5 个裸前缀上，导致碰撞率远高于均匀假设，
 *   生日反推会把 1.5e7 的空间报成 2.7e5（低估 55 倍）。必须用饱和枚举。
 */
import http from 'http'
import express from 'express'
import type { AddressInfo } from 'net'
import uaRouter from '../../src/main/server/routes/ua'
import { deviceAndroid_iOS_v2, generateRandomUA } from '../../src/main/server/constant'
import { CHROME_VERSIONS, generateBuildId, isAndroidVersionSupported, pickChromeVersion } from '../../src/main/server/ua-data'
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { genRandomConfig, getFixedConfig } = require('../../src/main/fingerprint/gen_random_config')

let server: http.Server
let base = ''

const canon = (v: unknown): string => {
  if (v === null || typeof v !== 'object') return JSON.stringify(v)
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']'
  const o = v as Record<string, unknown>
  return '{' + Object.keys(o).sort().map((k) => JSON.stringify(k) + ':' + canon(o[k])).join(',') + '}'
}

const get = (path: string): Promise<any> =>
  new Promise((resolve, reject) => {
    http
      .get(`${base}${path}`, (res) => {
        let raw = ''
        res.on('data', (c) => (raw += c))
        res.on('end', () => {
          try {
            resolve(JSON.parse(raw))
          } catch {
            reject(new Error('bad json: ' + raw.slice(0, 200)))
          }
        })
      })
      .on('error', reject)
  })

const collectItems = async (query: string, target: number): Promise<any[]> => {
  const out: any[] = []
  while (out.length < target) {
    const res = await get(`/api/ua/generate?${query}&count=100`)
    const arr = (res?.data?.userAgents || []) as any[]
    if (!Array.isArray(arr) || arr.length === 0) break
    out.push(...arr)
    if (arr.length < 100) break
  }
  return out.slice(0, target)
}

beforeAll(async () => {
  const app = express()
  app.use(express.json())
  app.use('/api/ua', uaRouter)
  server = http.createServer(app)
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
}, 30000)

afterAll(async () => {
  await new Promise<void>((r) => server.close(() => r()))
})

describe('真实生成空间', () => {
  test('结构枚举：机型 × 可用版本 × Chrome版本（逐项真调）', () => {
    const android = deviceAndroid_iOS_v2.filter((d) => d.os === 3)
    const versions = Object.keys(CHROME_VERSIONS).map((k) => parseInt(k.replace('Android ', ''), 10))
    let calls = 0
    let empty = 0
    const triples = new Set<string>()
    const uas = new Set<string>()
    let zero = 0
    for (const dev of android) {
      let cnt = 0
      for (const v of versions) {
        if (!isAndroidVersionSupported(dev.name, v)) continue
        for (const k of CHROME_VERSIONS[`Android ${v}`] || []) {
          const ua = generateRandomUA(k, 'Android', `${v}.0.0`, dev as never)
          calls++
          cnt++
          if (!ua) empty++
          triples.add(`${dev.ua_model || dev.name}|${v}|${k}`)
          uas.add(ua)
        }
      }
      if (cnt === 0) zero++
    }
    console.log(
      `STRUCT devices=${android.length} calls=${calls} empty=${empty} ` +
        `distinctTriples=${triples.size} distinctUA=${uas.size} zeroVersionDevices=${zero}`
    )
    expect(calls).toBeGreaterThan(0)
  }, 900000)

  test('创建路径 UA 单元噪声（固定 device+版本+kernel）', () => {
    const dev = deviceAndroid_iOS_v2.find((d) => d.os === 3)!
    const N = 30000
    for (const [v, k] of [
      ['14', '145'],
      ['13', '136']
    ] as const) {
      const s = new Set<string>()
      for (let i = 0; i < N; i++) s.add(generateRandomUA(k, 'Android', `${v}.0.0`, dev as never))
      console.log(`CREATEPATH_UA v${v}|k${k}: sampled=${N} distinct=${s.size}`)
    }
    expect(true).toBe(true)
  }, 300000)

  test('接口路径槽位饱和枚举（精确值集）', () => {
    const SAT = 300000
    const cv = new Set<string>()
    for (let i = 0; i < SAT; i++) cv.add(pickChromeVersion('Android 14'))
    console.log(`SLOT |pickChromeVersion('Android 14')|=${cv.size}`)
    for (const name of [deviceAndroid_iOS_v2.find((d) => d.os === 3 && d.id === 29)!.name, 'Samsung SM-S918B', 'Xiaomi 2201123G']) {
      const b = new Set<string>()
      for (let i = 0; i < SAT; i++) b.add(generateBuildId('Android 14', name))
      console.log(`SLOT |generateBuildId('Android 14','${name}')|=${b.size}`)
    }
    expect(cv.size).toBeGreaterThan(0)
  }, 600000)

  test('指纹 seed 空间：5 个噪声字段是否同步平移', () => {
    const N = 30000
    const seeds = new Set<number>()
    const ts = new Set<number>()
    let allAligned = true
    for (let i = 0; i < N; i++) {
      const c = genRandomConfig({ browser_os: 'Android', platformVersion: '14.0.0' }) as any
      const ds = [c.audio - 17, c.gl_seed - 38, c.canvas - 94, c.client_rect - 87, c.voice - 3]
      if (new Set(ds).size !== 1) allAligned = false
      seeds.add(ds[0])
      ts.add(c.timestamp)
    }
    console.log(
      `SEED calls=${N} allFieldsAligned=${allAligned} distinctSeed=${seeds.size} distinctTimestamp=${ts.size}`
    )
    expect(allAligned).toBe(true)
  }, 300000)

  test('微信 UA 轴：固定机型+版本，槽位饱和枚举（含精确乘积）', async () => {
    // 固定 device=29 / Android 14，只让模板槽位随机 → 观察每个槽位真实可达值
    const items = await collectItems(
      'platform=android&type=wechat&mobileDeviceId=29&androidVersion=14',
      150000
    )
    const slot = {
      build: new Set<string>(),
      chrome: new Set<string>(),
      xweb: new Set<string>(),
      sdk: new Set<string>(),
      webid: new Set<string>(),
      wxBase: new Set<string>(),
      wxBuild: new Set<string>(),
      net: new Set<string>(),
      arm: new Set<string>()
    }
    const uas = new Set<string>()
    let unmatched = 0
    // Build/{buildId}; wv) … Chrome/{chromeVer} Mobile Safari/537.36 XWEB/{xweb} MMWEBSDK/{sdk}
    //   MMWEBID/{webid} MicroMessenger/{base}.{build}(0x{hex}) WeChat/arm64 Weixin NetType/{net} … ABI/{arm}
    const re =
      /Build\/([^;]+); wv\) AppleWebKit\/537\.36 \(KHTML, like Gecko\) Version\/4\.0 Chrome\/([\d.]+) Mobile Safari\/537\.36 XWEB\/(\d+) MMWEBSDK\/(\d+) MMWEBID\/(\d+) MicroMessenger\/([\d.]+?)\.(\d+)\(0x[0-9a-f]+\) WeChat\/(\w+) Weixin NetType\/(\w+) Language\/zh_CN ABI\/(\w+)/
    for (const it of items) {
      const ua = String(it?.ua ?? '')
      uas.add(ua)
      const m = re.exec(ua)
      if (!m) {
        unmatched++
        continue
      }
      slot.build.add(m[1])
      slot.chrome.add(m[2])
      slot.xweb.add(m[3])
      slot.sdk.add(m[4])
      slot.webid.add(m[5])
      slot.wxBase.add(m[6])
      slot.wxBuild.add(m[7])
      slot.arm.add(m[8])
      slot.net.add(m[9])
    }
    console.log(
      `WX_SLOTS sampled=${items.length} unmatched=${unmatched} distinctUA=${uas.size} | ` +
        `build=${slot.build.size} chrome=${slot.chrome.size} xweb=${slot.xweb.size} ` +
        `sdk=${slot.sdk.size} webid=${slot.webid.size} wxBase=${slot.wxBase.size} ` +
        `wxBuild=${slot.wxBuild.size} arm=${slot.arm.size} net=${slot.net.size}`
    )
    console.log(
      `WX_SAMPLE minmax webid=${Math.min(...[...slot.webid].map(Number))}~${Math.max(...[...slot.webid].map(Number))} ` +
        `xweb=${[...slot.xweb].map(Number).sort((a, b) => a - b)[0]}~${[...slot.xweb].map(Number).sort((a, b) => b - a)[0]}`
    )

    // 交叉验证：UA 里出现的 chromeVer / buildId 是否与独立饱和枚举一致
    const devName = deviceAndroid_iOS_v2.find((d) => d.os === 3 && d.id === 29)!.name
    const SAT = 400000
    const cv = new Set<string>()
    const bd = new Set<string>()
    for (let i = 0; i < SAT; i++) {
      cv.add(pickChromeVersion('Android 14'))
      bd.add(generateBuildId('Android 14', devName))
    }
    console.log(`WX_XCHECK dev=${devName} |pickChromeVersion|=${cv.size} |generateBuildId|=${bd.size}`)

    // ⚠️ 采样受限的量不能直接进乘积。
    // xweb = chromeMajor*10000 + randomInt(1000,9999)，chromeMajor 由 chromeVer 决定 → 真实 support
    //   = |chromeMajor| × 9000，但 |chromeMajor| 这一维已经算在 chromeVer（4160 = 16×260）里，
    //   所以 xweb 对「新增身份」的贡献只有 9000（= randomInt 尾段），不是 slot.xweb.size（采样值）。
    const xwebNewEntropy = 9000
    const sampledProduct =
      slot.chrome.size *
      slot.build.size *
      slot.xweb.size *
      slot.sdk.size *
      slot.webid.size *
      slot.wxBase.size *
      slot.wxBuild.size *
      slot.net.size
    const perUnit =
      slot.chrome.size *
      slot.build.size *
      xwebNewEntropy *
      slot.sdk.size *
      slot.webid.size *
      slot.wxBase.size *
      slot.wxBuild.size *
      slot.net.size
    console.log(
      `WX_PER_UNIT(sampled,偏大仅供参考) = ${sampledProduct.toExponential(3)} ` +
        `(xweb 用了采样值 ${slot.xweb.size}，真实 support=${slot.chrome.size / 260}×9000)`
    )
    console.log(
      `WX_PER_UNIT(正确) = ${slot.chrome.size} × ${slot.build.size} × ${xwebNewEntropy} × ${slot.sdk.size} × ` +
        `${slot.webid.size} × ${slot.wxBase.size} × ${slot.wxBuild.size} × ${slot.net.size} = ` +
        `${perUnit.toExponential(4)}   ← 每 (机型, Android版本) 单元的微信 UA 数`
    )
    console.log(
      `WX_VS_CHROME 微信支 ${perUnit.toExponential(3)} / Chrome 创建路径 151 = ` +
        `${(perUnit / 151).toExponential(3)} 倍`
    )
    expect(items.length).toBeGreaterThan(0)
  }, 1800000)

  test('设备信息 × 指纹 组合轴：指纹全 seed 真枚举 × 设备三元组', () => {
    // 波动字段（每次创建必然不同 / 由使用者指定），不进身份
    const VOLATILE = new Set([
      'timestamp',
      'envId',
      'profile_name',
      'timezone',
      'lang',
      'languages',
      'proxy_type',
      'proxy_host',
      'proxy_port'
    ])
    const ident = (c: Record<string, unknown>): string => {
      const o: Record<string, unknown> = {}
      for (const k of Object.keys(c).sort()) if (!VOLATILE.has(k)) o[k] = c[k]
      return JSON.stringify(o)
    }

    const base = {
      envId: 'probe',
      profile_name: 'probe',
      timezone: 'Asia/Shanghai',
      lang: 'zh-CN',
      browser_os: 'Android',
      platformVersion: '14.0.0'
    }

    // ── 1) 指纹轴：真枚举全部 seed 0..9999（不采样，直接走满）
    const WATCH = [
      'client_rect',
      'audio',
      'canvas',
      'voice',
      'gl_seed',
      'media_devices_seed',
      'network_type',
      'proc_num',
      'os_mem',
      'fonts',
      'gl_vendor',
      'gl_renderer',
      'device_scale_factor',
      'width',
      'height'
    ]
    const distinct = new Set<string>()
    const fieldSets = new Map<string, Set<string>>(WATCH.map((f) => [f, new Set<string>()]))
    let reproBad = 0
    const REPRO_SAMPLE = 1000
    for (let s = 0; s < 10000; s++) {
      const c = getFixedConfig({ ...base, seed: s }) as unknown as Record<string, unknown>
      distinct.add(ident(c))
      for (const f of WATCH) fieldSets.get(f)!.add(JSON.stringify(c[f]))
      if (s % 10 === 0 && s / 10 < REPRO_SAMPLE) {
        const c2 = getFixedConfig({ ...base, seed: s }) as unknown as Record<string, unknown>
        if (ident(c2) !== ident(c)) reproBad++
      }
    }
    console.log(
      `FP_AXIS seeds=10000 distinctConfig=${distinct.size} reproMismatch=${reproBad}/${REPRO_SAMPLE} ` +
        `injective=${distinct.size === 10000}`
    )
    console.log(
      `FP_FIELD_CARDINALITY ${WATCH.map((f) => `${f}=${fieldSets.get(f)!.size}`).join(' ')}`
    )

    // ── 2) 设备轴：真枚举（机型 × 可用版本 × Chrome主版本）
    const android = deviceAndroid_iOS_v2.filter((d) => d.os === 3)
    const versions = Object.keys(CHROME_VERSIONS).map((k) => parseInt(k.replace('Android ', ''), 10))
    const triples = new Set<string>()
    const uaModelTriples = new Set<string>()
    const withRes = new Set<string>()
    let calls = 0
    for (const dev of android) {
      for (const v of versions) {
        if (!isAndroidVersionSupported(dev.name, v)) continue
        for (const k of CHROME_VERSIONS[`Android ${v}`] || []) {
          calls++
          triples.add(`${dev.name}|${v}|${k}`)
          uaModelTriples.add(`${dev.ua_model || dev.name}|${v}|${k}`)
          withRes.add(`${dev.ua_model || dev.name}|${dev.resolution}|${v}|${k}`)
        }
      }
    }
    console.log(
      `DEV_AXIS calls=${calls} rawTriples=${triples.size} uaModelTriples=${uaModelTriples.size} ` +
        `withResolution=${withRes.size} distinctResolution=${new Set(android.map((d) => d.resolution)).size}`
    )

    // ── 3) 组合
    const FP = distinct.size
    const combos = [
      ['ua_model 去重口径（与 79,656 同口径）', uaModelTriples.size],
      ['原始三元组口径', triples.size],
      ['加 resolution 区分口径', withRes.size]
    ] as const
    for (const [label, devN] of combos) {
      const total = devN * FP
      console.log(
        `COMBO[${label}] ${devN} × ${FP} = ${total} ≈ ${total.toExponential(3)} ` +
          `| 对 400w/天 = ${(devN * FP / 4000000).toExponential(3)} 倍 margin`
      )
    }
    expect(distinct.size).toBeGreaterThan(0)
  }, 1800000)

  test('两条入口对同一 seed 是否一致（随机指纹 vs 固定指纹）', () => {
    const base = {
      envId: 'probe',
      profile_name: 'probe',
      timezone: 'Asia/Shanghai',
      lang: 'zh-CN',
      browser_os: 'Android',
      platformVersion: '14.0.0'
    }
    // genRandomConfig 是否尊重传入的 seed？
    const out = new Set<number>()
    for (let i = 0; i < 50; i++) {
      const c = genRandomConfig({ ...base, seed: 42 }) as unknown as Record<string, number>
      out.add(c.seed)
    }
    console.log(`ENTRY_SEED_IGNORED calls=50 seedIn=42 distinctSeedOut=${out.size}`)

    const a = genRandomConfig({ ...base, seed: 42 }) as unknown as Record<string, number>
    const b = getFixedConfig({ ...base, seed: 42 }) as unknown as Record<string, number>
    console.log(
      `ENTRY_SAME_SEED getFixed.seed=${b.seed} voice: genRandom=${a.voice} getFixed=${b.voice} ` +
        `media_devices_seed: genRandom=${a.media_devices_seed} getFixed=${b.media_devices_seed}`
    )
    // 同 seed 下两条入口的字段差异清单
    const diff: string[] = []
    for (const k of Object.keys(b).sort()) {
      if (k === 'timestamp') continue
      if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) diff.push(`${k}: ${a[k]} vs ${b[k]}`)
    }
    console.log(`ENTRY_DIFF_COUNT=${diff.length} :: ${diff.slice(0, 12).join(' | ')}`)
    expect(true).toBe(true)
  }, 120000)

  test('接口路径整项实测（固定机型+版本）', async () => {
    for (const q of [
      'platform=android&type=chrome&mobileDeviceId=29&androidVersion=14',
      'platform=android&type=wechat&mobileDeviceId=29&androidVersion=14'
    ]) {
      const items = await collectItems(q, 20000)
      const uas = new Set(items.map((it) => String(it?.ua ?? '')))
      const full = new Set(items.map(canon))
      console.log(`${q}: sampled=${items.length} distinctUA=${uas.size} distinctFullItem=${full.size}`)
    }
    expect(true).toBe(true)
  }, 900000)
})
