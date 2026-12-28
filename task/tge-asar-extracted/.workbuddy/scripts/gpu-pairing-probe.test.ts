/**
 * GPU 配对探针 —— 真实 POST /api/browser/create，看「机型 ↔ GPU」是否自洽
 *
 * 背景：`browser.ts:1065 getDefaultGpuDeviceByOS(os)` 只传 OS、不传机型，
 *       CPU/RAM 走的是 hardware-profile.ts 的「机型条件收窄」，GPU 没有。
 * 目的：用真实落库 payload 量化「2024+ 新机型被配到老 GPU」的比例。
 *
 * 骨架与 mock 同 real-create-data-probe.test.ts（真实 browserRouter，只 mock IO 边界）
 * 运行：node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.gpu-probe.config.js
 */

import express from 'express'
import http from 'http'
import type { AddressInfo } from 'net'
import browserRouter from '../../src/main/server/routes/browser'
import { deviceAndroid_iOS_v2 } from '../../src/main/server/constant'

/* eslint-disable @typescript-eslint/no-explicit-any */

const mockByTag = new Map<string, any>()

const mockStore = {
  get: (k: string): unknown => (k === 'currentTeamId' ? 't1' : undefined),
  has: (): boolean => false,
  set: (): void => undefined
}

jest.mock('electron', () => ({
  BrowserWindow: Object.assign(class {}, {
    getAllWindows: (): unknown[] => [],
    getFocusedWindow: (): null => null
  }),
  app: { getPath: (): string => '', getName: (): string => 'tge', getVersion: (): string => '0' },
  shell: { openExternal: jest.fn() },
  ipcMain: { handle: jest.fn(), on: jest.fn() },
  nativeTheme: { shouldUseDarkColors: false }
}))

jest.mock('../../src/main/index', () => ({
  getMainWindowForRoute: (): null => null,
  isEnablePerfLog: (): boolean => false
}))

jest.mock('../../src/main/api/apiClient', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn() }
}))

jest.mock('../../src/main/api/index', () => ({
  getEnvs: jest.fn(async () => ({ data: { data: [] } })),
  getEnv: jest.fn(async () => ({ data: { data: {} } })),
  getEnvByUserIndex: jest.fn(async () => ({ data: { data: {} } })),
  createEnv: jest.fn(async (payload: any) => {
    if (typeof payload?.remark === 'string') mockByTag.set(payload.remark, payload)
    return { data: { data: { id: 2000, userIndex: 1 } } }
  }),
  getEnvCount: jest.fn(async () => ({ data: { data: { count: 0 } } })),
  recordEnvCount: jest.fn(async () => ({ status: 204 })),
  deleteEnv: jest.fn(async () => ({ status: 204 })),
  deleteEnvsBatch: jest.fn(async () => ({ status: 204 })),
  recordEnvOpen: jest.fn(async () => ({ status: 204 })),
  updateEnvLastOpenTime: jest.fn(async () => ({ status: 204 })),
  updateEnv: jest.fn(async () => ({ status: 204 })),
  recordEnvironmentCreate: jest.fn(async () => ({ status: 204 })),
  getUserSettings: jest.fn(async () => ({ data: {} }))
}))

jest.mock('../../src/main/db/browserEnv', () => ({
  getEnvStatus: jest.fn(() => null),
  getAllApiOpenEnvs: jest.fn(() => [])
}))

jest.mock('../../src/main/fingerprint', () => ({
  openWindowApi: jest.fn(async () => ({})),
  closeWindowApi: jest.fn(async () => ({})),
  deleteWindowCache: jest.fn(),
  deleteWindowCaches: jest.fn(),
  fingerprintManager: { get: jest.fn(), set: jest.fn() },
  getAllActivePids: jest.fn(() => []),
  abortOpenWindow: jest.fn()
}))

jest.mock('../../src/main/utils/dpapi-addon', () => ({ loadDpapiAddon: (): null => null }))

jest.mock('../../src/main/utils/logger', () => {
  const noop = (): void => undefined
  const stub = { debug: noop, info: noop, warn: noop, error: noop }
  return { createLogger: (): typeof stub => stub }
})

jest.mock('../../src/main/utils/utils', () => ({
  getStore: (): any => mockStore,
  getErrorMessage: (e: unknown): string => (e instanceof Error ? e.message : String(e))
}))

jest.mock('../../src/main/utils/teamRoute', () => ({ isPrivateDeployment: (): boolean => false }))

jest.mock('../../src/main/server/utils/validation', () => ({
  validationUtils: {
    validateProxyId: jest.fn(async () => true),
    validateGroupId: jest.fn(async () => true)
  }
}))

jest.mock('../../src/main/server/utils/atomic', () => ({
  atomicOperations: { checkAndUpdateSubscription: jest.fn(async () => undefined) },
  refreshSubscription: jest.fn()
}))

jest.mock('../../src/main/server/utils/envLockManager', () => ({
  envLockManager: { acquire: jest.fn(), release: jest.fn() }
}))

jest.mock('../../src/main/service/localSettingService', () => ({
  getGlobalSettingsStore: (): any => ({
    get: (): undefined => undefined,
    has: (): boolean => false
  })
}))
/* eslint-enable @typescript-eslint/no-explicit-any */

jest.setTimeout(1800000)

let server: http.Server
let base = ''

beforeAll(async () => {
  const app = express()
  app.use(express.json())
  app.use('/api/browser', browserRouter)
  server = http.createServer(app)
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
})

afterAll(async () => {
  mockByTag.clear()
  await new Promise<void>((resolve) => server.close(() => resolve()))
})

const post = (path: string, body: unknown): Promise<{ status: number; body: unknown }> =>
  new Promise((resolve, reject) => {
    const payload = JSON.stringify(body)
    const req = http.request(
      `${base}${path}`,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'content-length': Buffer.byteLength(payload)
        }
      },
      (res) => {
        let raw = ''
        res.on('data', (c) => (raw += c))
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode as number, body: JSON.parse(raw) })
          } catch {
            resolve({ status: res.statusCode as number, body: { raw } })
          }
        })
      }
    )
    req.on('error', reject)
    req.write(payload)
    req.end()
  })

let seq = 0

const createOnce = async (
  fingerprint: Record<string, unknown>
): Promise<Record<string, any>> => {
  const tag = `gpu#${++seq}`
  const res = await post('/api/browser/create', {
    browserName: 'gpu-pair',
    remark: tag,
    fingerprint
  })
  if (res.status !== 200) {
    throw new Error(`create HTTP ${res.status} fp=${JSON.stringify(fingerprint)}`)
  }
  const env = mockByTag.get(tag)
  if (!env) throw new Error('未捕获落库 payload')
  mockByTag.delete(tag)
  return env.fingerprint as Record<string, any>
}

const runBatch = async (
  fingerprint: Record<string, unknown>,
  n: number,
  concurrency = 40
): Promise<Record<string, any>[]> => {
  const out: Record<string, any>[] = []
  let issued = 0
  while (issued < n) {
    const batch = Math.min(concurrency, n - issued)
    const tasks: Promise<void>[] = []
    for (let i = 0; i < batch; i++) {
      tasks.push(createOnce(fingerprint).then((fp) => void out.push(fp)))
    }
    await Promise.all(tasks)
    issued += batch
  }
  return out
}

// ==================== GPU 世代分类 ====================

const norm = (r: string): string =>
  r
    .replace(/^ANGLE \((.+?)\) on .*$/, '$1')
    .replace(/\(TM\)/g, ' ')
    .replace(/\(R\)/g, ' ')
    .trim()

type Era = 'software(非真机)' | 'legacy(<=2019)' | '2020-2021' | '2022-2023' | '2024+'

/**
 * GPU 世代判定。注意 Mali 必须**提取编号后比较**，
 * 否则 `Mali-G710` 会被 `Mali-G71` 前缀命中而误判成 2019。
 */
const gpuEra = (raw: string): Era => {
  const s = norm(raw)

  // 软件渲染器：真机仅出现在驱动崩溃/虚拟机，不应进常规池
  if (/SwiftShader|llvmpipe|Software Rasterizer/i.test(s)) return 'software(非真机)'

  const ad = /Adreno\s*(\d{3})/.exec(s)
  if (ad) {
    const n = Number(ad[1])
    if (n < 600) return 'legacy(<=2019)' // 3xx/4xx/5xx = 2017-2019
    if (n < 650) return '2020-2021' // 610-644 骁龙 7xx/8xx(2020)
    if (n < 700) return '2022-2023' // 650/660/662 骁龙 865-888+
    if (n < 800) return '2022-2023' // 7xx 骁龙 8 Gen1/Gen2/8s
    return '2024+' // 8xx 骁龙 8 Gen3 起
  }

  const m = /Mali-G(\d+)/.exec(s)
  if (m) {
    const n = Number(m[1])
    // G1-Ultra / G2-Ultra（2025-2026）必须**先判**，否则会被 n<=78 截获成 2019
    if (n === 1 || n === 2) return '2024+'
    if (n <= 78) return n === 57 || n === 68 || n === 77 || n === 78 ? '2020-2021' : 'legacy(<=2019)'
    if (n === 310 || n === 510) return '2022-2023'
    if (n >= 610 && n <= 715) return '2022-2023'
    if (n >= 720) return '2024+'
  }
  if (/Mali-(\d{3}|T\d{3})/.test(s)) return 'legacy(<=2019)' // Mali-400 / T7xx / T8xx

  const im = /Immortalis-G(\d+)/.exec(s)
  if (im) {
    const n = Number(im[1])
    if (n <= 715) return '2022-2023'
    return '2024+' // G720 / G925
  }

  const xc = /Xclipse\s*(\d+)/.exec(s)
  if (xc) {
    const n = Number(xc[1])
    if (n >= 950) return '2024+' // Exynos 2500 / 2600
    return '2022-2023' // 530 / 920 / 940
  }

  if (/PowerVR Rogue/.test(s)) return 'legacy(<=2019)'
  if (/PowerVR B-Series/.test(s)) return '2020-2021'
  if (/PowerVR (D|C)-Series/.test(s)) return '2024+'
  return 'legacy(<=2019)'
}

const ERAS: Era[] = ['software(非真机)', 'legacy(<=2019)', '2020-2021', '2022-2023', '2024+']

/** 2024 年及以后上市的机型（用于判定「新机型配老 GPU」） */
const RECENT_2024 = [
  /^Xiaomi (14|15|17|MIX Fold 4|MIX Flip)/,
  /^Redmi (K70|K80|K90|Turbo (3|4)|Note 1[45])/,
  /^POCO (F6|F7|F8|X6|X7|X8|M6)/,
  /^vivo X(100|200|300)/,
  /^iQOO (12|13|15|Neo9|Neo10|Z9|Z10)/,
  /^OPPO (Find X7|Find X8|Find X9|Reno1[1234])/,
  /^ONEPLUS (12|13|15|Ace)/,
  /^OnePlus (12|13|15|Ace)/,
  /^Honor Magic[6-8]/,
  /^Samsung Galaxy S(24|25|26)/,
  /^Google Pixel (8|9|10|11)/,
  /^nubia Z(60|70) Ultra/,
  /^RedMagic (9|10) Pro/,
  /^realme GT(6|7)/,
  /^Meizu 21/,
  /^SONY Xperia 1 V?I?/,
  /^ASUS ROG Phone (8|9)/
]

const isRecent = (name: string): boolean => RECENT_2024.some((re) => re.test(name))

const idIndex = new Map<number, (typeof deviceAndroid_iOS_v2)[number]>()
for (const d of deviceAndroid_iOS_v2) idIndex.set(d.id, d)

const tally = <T extends string | number>(arr: T[]): [T, number][] => {
  const m = new Map<T, number>()
  for (const x of arr) m.set(x, (m.get(x) || 0) + 1)
  return [...m.entries()].sort((a, b) => b[1] - a[1])
}

describe('GPU × 机型 配对探针', () => {
  it('批次 A：随机机型 500 次 —— GPU 世代 vs 机型世代', async () => {
    const rows: {
      id: number
      name: string
      gpu: string
      era: Era
      recent: boolean
      pv: string
      vendor: string
      arch: string
    }[] = []

    const fps = await runBatch({ os: 'Android' }, 500)
    for (const f of fps) {
      const id = Number(f.mobileDeviceId)
      const dev = idIndex.get(id)
      rows.push({
        id,
        name: String(f.mobileDeviceName ?? f.deviceName ?? dev?.name ?? '?'),
        gpu: String(f.glRender ?? ''),
        era: gpuEra(String(f.glRender ?? '')),
        recent: isRecent(String(f.mobileDeviceName ?? dev?.name ?? '')),
        pv: String(f.platformVersion ?? ''),
        vendor: String(f.gpuVendor ?? ''),
        arch: String(f.gpuArch ?? '')
      })
    }

    const out: string[] = []
    out.push('\n===== 批次 A: 随机机型 500 次（POST /api/browser/create，无指定机型）=====')
    out.push(`唯一机型 ${new Set(rows.map((r) => r.id)).size} 台`)
    out.push('')
    out.push('GPU 世代分布:')
    for (const [e, n] of tally(rows.map((r) => r.era)))
      out.push(`   ${e.padEnd(16)} ${String(n).padStart(3)}  (${((n / rows.length) * 100).toFixed(1)}%)`)
    out.push('')

    const recent = rows.filter((r) => r.recent)
    const legacyOnRecent = recent.filter((r) => r.era !== '2024+')
    out.push(`机型世代 × GPU 世代 交叉表:`)
    out.push(`${''.padEnd(16)}${ERAS.map((e) => e.padStart(15)).join('')}`)
    for (const grp of [
      { label: '2024+ 机型', set: recent },
      { label: '2024 前机型', set: rows.filter((r) => !r.recent) }
    ]) {
      const cells = ERAS.map((e) => String(grp.set.filter((r) => r.era === e).length).padStart(15))
      out.push(`${grp.label.padEnd(16)}${cells.join('')}   (n=${grp.set.length})`)
    }
    out.push('')
    out.push(
      `★ 2024+ 机型抽到非 2024+ GPU: ${legacyOnRecent.length} / ${recent.length} = ` +
        `${recent.length ? ((legacyOnRecent.length / recent.length) * 100).toFixed(1) : '0'}%`
    )
    out.push(
      `★ 全部 500 次抽到 legacy(<=2019) GPU 的比例: ` +
        `${((rows.filter((r) => r.era === 'legacy(<=2019)').length / rows.length) * 100).toFixed(1)}%`
    )
    const sw = rows.filter((r) => r.era === 'software(非真机)')
    out.push(
      `★ 抽到软件渲染器 SwiftShader: ${sw.length} 次 (${((sw.length / rows.length) * 100).toFixed(1)}%)`
    )
    const emptyVA = rows.filter((r) => !r.vendor || !r.arch)
    out.push(
      `★ gpuVendor 或 gpuArch 落库为空: ${emptyVA.length} 次 (${((emptyVA.length / rows.length) * 100).toFixed(1)}%)`
    )
    out.push('')
    out.push('错配实例（2024+ 机型 + 老 GPU，前 20）:')
    for (const r of legacyOnRecent.slice(0, 20))
      out.push(`   id=${String(r.id).padStart(4)} ${r.name.padEnd(24)} ${r.gpu}   [Android ${r.pv}]`)

    console.log(out.join('\n'))
    expect(rows.length).toBe(500)
  })

  it('批次 B：锁定 2024+ 机型各 30 次 —— GPU 是否随机型变化', async () => {
    // 取最新一批新补机型（含用户本轮补齐的 2024-2026 旗舰）
    const recentDevices = deviceAndroid_iOS_v2
      .filter((d) => d.os === 3 && isRecent(d.name))
      .sort((a, b) => b.id - a.id)
      .slice(0, 14)

    const out: string[] = []
    out.push('\n===== 批次 B: 锁定机型各 30 次 =====')
    out.push(`样本机型 ${recentDevices.length} 台（按 id 从新到旧）`)
    out.push('')

    const crossAll: { name: string; gpu: string; era: Era }[] = []

    for (const d of recentDevices) {
      const fps = await runBatch({ os: 'Android', mobileDeviceId: d.id }, 30)
      const rows = fps.map((f) => ({
        name: String(f.mobileDeviceName ?? d.name),
        gpu: String(f.glRender ?? ''),
        era: gpuEra(String(f.glRender ?? '')),
        vendor: String(f.gpuVendor ?? ''),
        arch: String(f.gpuArch ?? ''),
        glv: String(f.glVendor ?? '')
      }))
      crossAll.push(...rows.map((r) => ({ name: r.name, gpu: r.gpu, era: r.era })))

      const distinct = new Set(rows.map((r) => r.gpu)).size
      const bad = rows.filter((r) => r.era !== '2024+').length
      out.push(
        `── id=${d.id}  ${d.name}  （${distinct} 种 GPU / 30 次，非 2024+ 占 ${bad}/30）`
      )
      for (const [g, n] of tally(rows.map((r) => r.gpu)))
        out.push(`     ${String(n).padStart(2)}× ${g}  → ${gpuEra(g)}`)
      const emptyVendor = rows.filter((r) => !r.vendor || !r.arch).length
      if (emptyVendor > 0) out.push(`     ⚠ gpuVendor/gpuArch 为空: ${emptyVendor}/30`)
      out.push('')
    }

    const tot = crossAll.length
    const good = crossAll.filter((r) => r.era === '2024+').length
    out.push(`★ 锁定机型总计 ${tot} 次，GPU 落在 2024+ 世代: ${good} (${((good / tot) * 100).toFixed(1)}%)`)
    out.push('')
    out.push('★ 错配分解（2024+ 机型应配 2024+ GPU）:')
    for (const e of ERAS) {
      if (e === '2024+') continue
      const n = crossAll.filter((r) => r.era === e).length
      out.push(`   ${e.padEnd(18)} ${String(n).padStart(3)}  (${((n / tot) * 100).toFixed(1)}%)`)
    }
    out.push('')
    out.push('全批次 GPU 世代分布:')
    for (const [e, n] of tally(crossAll.map((r) => r.era))) out.push(`   ${e.padEnd(16)} ${n}`)
    out.push('')
    out.push('全批次 GPU Top 12:')
    for (const [g, n] of tally(crossAll.map((r) => r.gpu)).slice(0, 12))
      out.push(`   ${String(n).padStart(3)}× ${g}`)

    console.log(out.join('\n'))
    expect(recentDevices.length).toBeGreaterThan(0)
  })
})
