/**
 * 真实创建数据探针 —— 用真数据说话，不做任何"乘法/模拟"
 *
 * 通道：`POST /api/browser/create`（**真实 browserRouter**，只 mock IO 边界：
 *       DB / API / Electron / 模板），落库 payload 由 mock 的 createEnv 捕获。
 *       与 `src/main/server/__tests__/os-fingerprint-sweep-10000.test.ts` 同源同一套 mock。
 *
 * 产出：不是推算，而是 N 次真实创建的落库 fingerprint JSON 的统计。
 *   批次 A：固定 mobileDeviceId=29（Android 14）→ 隔离「指纹轴」
 *   批次 B：不指定机型（随机设备）→ 观测「设备轴 × 指纹轴」
 *   批次 C：同一机型连创 N 次 → 直接测「同一 IP 复用会不会撞车」
 *
 * 运行：
 *   node node_modules/jest/bin/jest.js --config jest.config.node.js
 *     --roots "D:/ant/tgebrowser-client/.workbuddy/scripts"
 *     --testMatch "real-create-data-probe"
 */

import express from 'express'
import http from 'http'
import type { AddressInfo } from 'net'
import browserRouter from '../../src/main/server/routes/browser'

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

type Res = { status: number; body: unknown }

const post = (path: string, body: unknown): Promise<Res> =>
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

/** 真实创建一次，返回落库 fingerprint */
const createOnce = async (fingerprint: Record<string, unknown>): Promise<Record<string, any>> => {
  const tag = `real#${++seq}`
  const res = await post('/api/browser/create', {
    browserName: 'real-data',
    remark: tag,
    fingerprint
  })
  if (res.status !== 200) {
    throw new Error(`create HTTP ${res.status} fp=${JSON.stringify(fingerprint)}`)
  }
  const env = mockByTag.get(tag)
  if (!env) throw new Error(`未捕获落库 payload fp=${JSON.stringify(fingerprint)}`)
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

const tally = (values: unknown[]): string =>
  [...values.reduce((m, v) => m.set(String(v), (m.get(String(v)) ?? 0) + 1), new Map<string, number>())]
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${k}×${v}`)
    .join(', ')

const card = (fps: Record<string, any>[], key: string): number =>
  new Set(fps.map((f) => JSON.stringify(f[key]))).size

const IDENTITY_KEYS = [
  'os',
  'platformVersion',
  'kernel',
  'deviceName',
  'mobileDeviceName',
  'resolution',
  'userAgent',
  'glVendor',
  'glRender',
  'gpuVendor',
  'gpuArch',
  'cpu',
  'ram',
  'fonts',
  'devicePixelRatio',
  'seed',
  'audio',
  'canvas',
  'voice',
  'gl_seed',
  'media_devices_seed',
  'client_rect',
  'network_type'
]

const identity = (f: Record<string, any>): string =>
  JSON.stringify(IDENTITY_KEYS.map((k) => f[k]))

describe('真实创建数据', () => {
  it('批次 A：固定机型 29（Android 14），隔离指纹轴', async () => {
    const N = 4000
    const fps = await runBatch({ os: 'Android', mobileDeviceId: 29, platformVersion: 14 }, N)

    console.log(`\n===== A. 固定 mobileDeviceId=29 / Android 14 / N=${N} =====`)
    console.log(`落库样本数 = ${fps.length}`)
    console.log(`样本 key 清单 = ${Object.keys(fps[0]).sort().join(', ')}`)
    console.log(`\n[样本 1]\n${JSON.stringify(fps[0], null, 1).slice(0, 1600)}`)
    console.log(`\n[样本 2]\n${JSON.stringify(fps[1], null, 1).slice(0, 1600)}`)

    console.log(`\n-- A1 身份去重（${IDENTITY_KEYS.length} 字段全量比对）`)
    console.log(`distinct 身份 = ${new Set(fps.map(identity)).size} / ${fps.length}`)

    console.log(`\n-- A2 逐字段基数（真数据）`)
    for (const k of IDENTITY_KEYS) {
      const distinct = card(fps, k)
      const sample = distinct <= 8 ? `  :: ${tally(fps.map((f) => f[k]))}` : ''
      console.log(`  ${k.padEnd(20)} distinct=${String(distinct).padStart(6)}${sample}`)
    }

    console.log(`\n-- A3 噪声字段是否真的同源（抽样 20 条明细）`)
    for (const f of fps.slice(0, 6)) {
      console.log(
        `  seed=${String(f.seed).padStart(5)} audio=${f.audio} canvas=${f.canvas} voice=${f.voice} ` +
          `gl_seed=${f.gl_seed} client_rect=${f.client_rect} media_devices_seed=${String(f.media_devices_seed)}`
      )
    }

    console.log(`\n-- A4 设备自洽（UA / resolution / deviceName / 机型）`)
    const uaModelMismatch = fps.filter((f) => !String(f.userAgent).includes('TANK2')).length
    console.log(`  UA 不含机型 TANK2 的条数 = ${uaModelMismatch}`)
    console.log(`  UA 含 Build/ 段的条数 = ${fps.filter((f) => /Build\//.test(String(f.userAgent))).length}`)
    console.log(`  resolution 取值 = ${tally(fps.map((f) => f.resolution))}`)
    console.log(`  deviceName 取值 = ${tally(fps.map((f) => f.deviceName)).slice(0, 200)}`)
    console.log(`  mobileDeviceName 取值 = ${tally(fps.map((f) => f.mobileDeviceName))}`)
    console.log(`  width/height 取值 = ${tally(fps.map((f) => `${f.width}x${f.height}`))}`)

    console.log(`\n-- A5 GPU 自洽（glRender⇄gpuVendor）`)
    console.log(`  glVendor  = ${tally(fps.map((f) => f.glVendor))}`)
    console.log(`  glRender  = ${tally(fps.map((f) => f.glRender)).slice(0, 400)}`)
    console.log(`  gpuVendor = ${tally(fps.map((f) => f.gpuVendor))}`)
    console.log(`  gpuArch   = ${tally(fps.map((f) => f.gpuArch))}`)
    console.log(
      `  gpuVendor 为空串的条数 = ${fps.filter((f) => !f.gpuVendor).length} ` +
        `(${((fps.filter((f) => !f.gpuVendor).length / fps.length) * 100).toFixed(2)}%)`
    )

    console.log(`\n-- A6 硬件与字体`)
    console.log(`  cpu  = ${tally(fps.map((f) => f.cpu))}`)
    console.log(`  ram  = ${tally(fps.map((f) => f.ram))}`)
    console.log(`  fonts 条数 = ${tally(fps.map((f) => (Array.isArray(f.fonts) ? f.fonts.length : -1))).slice(0, 300)}`)
    const dupFonts = fps.filter((f) => {
      const l = Array.isArray(f.fonts) ? f.fonts : String(f.fonts).split(',')
      return new Set(l).size !== l.length
    }).length
    console.log(`  字体列表内部有重复的条数 = ${dupFonts}`)
    const placeholder = /^(Proxy \d+|no-real-font-123|system-ui|cursive)$/
    const ph = fps.filter((f) => {
      const l = Array.isArray(f.fonts) ? f.fonts : String(f.fonts).split(',')
      return l.some((x: string) => placeholder.test(String(x).trim()))
    }).length
    console.log(`  含占位字体的条数 = ${ph}`)
  }, 1800000)

  it('批次 B：不指定机型（随机设备），观测 设备轴 × 指纹轴', async () => {
    const N = 4000
    const fps = await runBatch({ os: 'Android', platformVersion: 14 }, N, 40)

    console.log(`\n===== B. 随机机型 / Android 14 / N=${N} =====`)
    console.log(`落库样本数 = ${fps.length}`)
    console.log(`distinct 全身份(23 字段) = ${new Set(fps.map(identity)).size}`)
    console.log(`distinct mobileDeviceName = ${card(fps, 'mobileDeviceName')}`)
    console.log(`distinct (机型) = ${card(fps, 'mobileDeviceName')}`)
    console.log(`distinct (机型,resolution) = ${new Set(fps.map((f) => `${f.mobileDeviceName}|${f.resolution}`)).size}`)
    console.log(`distinct (机型,seed) = ${new Set(fps.map((f) => `${f.mobileDeviceName}|${f.seed}`)).size}`)
    console.log(`distinct seed = ${card(fps, 'seed')}`)
    console.log(`distinct userAgent = ${card(fps, 'userAgent')}`)
    console.log(`distinct 机型池实际命中分布（前 15）= ${tally(fps.map((f) => f.mobileDeviceName)).split(', ').slice(0, 15).join(', ')}`)

    // 机型复用分布：每个机型被抽到几次
    const perModel = new Map<string, number>()
    for (const f of fps) perModel.set(String(f.mobileDeviceName), (perModel.get(String(f.mobileDeviceName)) ?? 0) + 1)
    const counts = [...perModel.values()].sort((a, b) => b - a)
    console.log(
      `  机型命中次数 max=${counts[0]} min=${counts[counts.length - 1]} ` +
        `命中次数=1 的机型数=${counts.filter((c) => c === 1).length}`
    )
  }, 1800000)

  it('批次 C：同一机型连续创建，直接测撞车（同 IP 复用场景）', async () => {
    const N = 3000
    const fps = await runBatch({ os: 'Android', mobileDeviceId: 29, platformVersion: 14 }, N)

    console.log(`\n===== C. 同一设备(29) 连创 ${N} 次：撞车实测 =====`)
    const ids = fps.map(identity)
    const uniq = new Set(ids)
    const idCount = new Map<string, number>()
    for (const v of ids) idCount.set(v, (idCount.get(v) ?? 0) + 1)
    const dupPairs = [...idCount.values()].reduce((s, c) => s + (c * (c - 1)) / 2, 0)
    console.log(`distinct 身份 = ${uniq.size} / ${N}`)
    console.log(`身份撞车对数（实测）= ${dupPairs}   理论均匀生日期望 = ${(((N * (N - 1)) / 2) / 10000).toFixed(1)}`)
    const seeds = fps.map((f) => f.seed)
    console.log(`distinct seed = ${new Set(seeds).size} / ${N}`)
    const seedCount = new Map<number, number>()
    for (const s of seeds) seedCount.set(s, (seedCount.get(s) ?? 0) + 1)
    const dupSeed = [...seedCount].filter(([, c]) => c > 1)
    console.log(`重复出现的 seed 个数 = ${dupSeed.length}  样例 = ${tally(dupSeed.map(([s]) => s)).slice(0, 200)}`)
    console.log(`理论生日期望重复对数 ≈ ${(((N * (N - 1)) / 2) / 10000).toFixed(1)}  实测 = ${dupSeed.reduce((s, [, c]) => s + (c * (c - 1)) / 2, 0)}`)

    // 同样的 seed 落库时，指纹是否完全一致？（复现性）
    const bySeed = new Map<number, Record<string, any>[]>()
    for (const f of fps) {
      const k = Number(f.seed)
      if (!bySeed.has(k)) bySeed.set(k, [])
      bySeed.get(k)!.push(f)
    }
    const dupGroups = [...bySeed].filter(([, arr]) => arr.length > 1)
    console.log(`重复 seed 组数 = ${dupGroups.length} / 涉及样本 ${dupGroups.reduce((s, [, a]) => s + a.length, 0)}`)

    // 组内逐字段比对：到底哪些字段在同一个 seed 下还会变？
    const diffKeys = new Map<string, number>()
    let groupWithDiff = 0
    for (const [, arr] of dupGroups) {
      const keys = new Set<string>()
      for (const k of Object.keys(arr[0])) {
        if (k === 'mobileDeviceId') continue
        if (new Set(arr.map((f) => JSON.stringify(f[k]))).size > 1) keys.add(k)
      }
      if (keys.size > 0) groupWithDiff++
      for (const k of keys) diffKeys.set(k, (diffKeys.get(k) ?? 0) + 1)
    }
    console.log(`同 seed 下仍有差异的组数 = ${groupWithDiff} / ${dupGroups.length}`)
    console.log(
      `同 seed 下会变化的字段（字段→出现组数）= ` +
        [...diffKeys].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}×${v}`).join(', ')
    )

    // 展示一个具体反例：同 seed、同设备，UA 却不同
    const demo = dupGroups[0]
    if (demo) {
      const arr = demo[1]
      console.log(`\n[反例] seed=${demo[0]} 连创 ${arr.length} 次，落库 UA 分别为：`)
      for (const f of arr) console.log(`   ${String(f.userAgent)}`)
      console.log(
        `   glRender: ${arr.map((f) => f.glRender).join(' | ')}\n` +
          `   fonts 前 3 项: ${arr.map((f) => String(f.fonts).split(',').slice(0, 3).join('+')).join(' | ')}`
      )
    }
  }, 1800000)

  it('批次 D：固定机型大样本（20000 次），把每个随机源的支撑集跑到饱和', async () => {
    const N = 20000
    const fps = await runBatch({ os: 'Android', mobileDeviceId: 29, platformVersion: 14 }, N, 60)

    console.log(`\n===== D. 固定设备(29) 连创 ${N} 次：随机源支撑集饱和测量 =====`)
    const sat = (k: string): number => new Set(fps.map((f) => JSON.stringify(f[k]))).size
    const gpuTuple = new Set(
      fps.map((f) => JSON.stringify([f.glVendor, f.glRender, f.gpuVendor, f.gpuArch]))
    )
    const rows: Array<[string, number]> = [
      ['seed', sat('seed')],
      ['userAgent', sat('userAgent')],
      ['glRender', sat('glRender')],
      ['glVendor', sat('glVendor')],
      ['gpuVendor', sat('gpuVendor')],
      ['gpuArch', sat('gpuArch')],
      ['(glVendor,glRender,gpuVendor,gpuArch)', gpuTuple.size],
      ['macAddress', sat('macAddress')],
      ['fonts', sat('fonts')],
      ['cpu', sat('cpu')],
      ['ram', sat('ram')],
      ['resolution', sat('resolution')],
      ['kernel', sat('kernel')],
      ['devicePixelRatio', sat('devicePixelRatio')]
    ]
    for (const [k, v] of rows) console.log(`  ${k.padEnd(40)} distinct=${v}`)

    // 用占位（occupancy）模型反推支撑集，判断哪些轴已饱和
    const infer = (n: number, d: number): number => {
      let lo = d
      let hi = 1e12
      for (let i = 0; i < 200; i++) {
        const mid = (lo + hi) / 2
        const exp = mid * (1 - Math.pow(1 - 1 / mid, n))
        if (exp < d) lo = mid
        else hi = mid
      }
      return (lo + hi) / 2
    }
    console.log(`  seed 支撑集反推 = ${infer(N, sat('seed')).toFixed(0)}  ← 代码常量 secureRandom(1,10000)`)
    console.log(`  userAgent 反推 = ${infer(N, sat('userAgent')).toFixed(0)}  ← 代码 build number randomInt(0,150)=151`)
    console.log(`  glRender 反推 = ${infer(N, sat('glRender')).toFixed(0)}  ← Android GPU 池`)

    const perDevice = 10000 * sat('userAgent') * gpuTuple.size
    console.log(
      `\n  per-device 身份（seed 常量 10,000 × UA × GPU四元组）= 10000 × ${sat('userAgent')} × ` +
        `${gpuTuple.size} = ${perDevice.toExponential(4)}`
    )
    console.log(`  MAC 实测 distinct=${sat('macAddress')}（随机 48 位，不可控，不计入可控身份）`)
  }, 1800000)
})
