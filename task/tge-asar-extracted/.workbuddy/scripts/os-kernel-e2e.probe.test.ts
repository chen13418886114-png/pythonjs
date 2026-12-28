/**
 * 端到端全矩阵：不同 OS × 不同内核 × 各种场景
 *
 * 走真实 POST /api/browser/create（express mock），验证 buildFingerprint 把
 *   kernel / os / platformVersion / 自定义字段 全部正确接线。
 *
 * 场景：
 *   S1 随机（每 OS × 每内核 × N 次）：fp.kernel==请求内核；UA 内核落地；os 同源；无跨 OS GPU 泄漏
 *   S2 移动版本矩阵（Android/iOS × 版本 × 内核）：fp.platformVersion 收敛到请求版本且机型兼容
 *   S3 部分自定义：自定义分辨率/cpu/ram → 原样保留，其余随机
 *   S4 自定义桌面 UA：macOS Safari UA → UA 保留，GPU 仍 macOS 池
 *   S5 导入 UA（移动）：老机 UA → 机型/版本收敛，UA 保留
 *
 * 运行：
 *   node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.os-kernel-e2e.config.js
 */

import express from 'express'
import fs from 'fs'
import http from 'http'
import type { AddressInfo } from 'net'
import browserRouter from '../../src/main/server/routes/browser'
import { getGpuPoolForOS } from '../../src/shared/gpu-profile'
import { ALLOWED_KERNELS } from '../../src/main/server/constants/kernel'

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

jest.setTimeout(1800000)

const poolByOS: Record<string, ReturnType<typeof getGpuPoolForOS>> = {
  Windows: getGpuPoolForOS('Windows'),
  macOS: getGpuPoolForOS('macOS'),
  Linux: getGpuPoolForOS('Linux'),
  Android: getGpuPoolForOS('Android'),
  iOS: getGpuPoolForOS('iOS')
}
const vendorSet = (os: string): Set<string> =>
  new Set(poolByOS[os].map((g) => g.glVendor).filter(Boolean))
const WINDOWS_ONLY = [...vendorSet('Windows')].filter((v) => !vendorSet('macOS').has(v))
const MACOS_ONLY = [...vendorSet('macOS')].filter((v) => !vendorSet('Windows').has(v))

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

const post = (path: string, body: unknown): Promise<{ status: number; body: any }> =>
  new Promise((resolve, reject) => {
    const payload = JSON.stringify(body)
    const req = http.request(
      `${base}${path}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'content-length': Buffer.byteLength(payload) }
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
const createOnce = async (fingerprint: Record<string, unknown>): Promise<Record<string, any>> => {
  const tag = `e2e#${++seq}`
  const res = await post('/api/browser/create', { browserName: 'e2e-probe', remark: tag, fingerprint })
  if (res.status !== 200) throw new Error(`create HTTP ${res.status} body=${JSON.stringify(res.body)}`)
  const env = mockByTag.get(tag)
  if (!env) throw new Error('未捕获落库 payload')
  mockByTag.delete(tag)
  return env.fingerprint as Record<string, any>
}

const out: string[] = []
const log = (s = ''): void => {
  out.push(s)
  // eslint-disable-next-line no-console
  console.log(s)
}

const KERNELS = ALLOWED_KERNELS as readonly string[]
const N = 4
const assertKernelInUA = (fp: Record<string, any>, os: string, kernel: string): void => {
  if (os === 'iOS') expect(String(fp.userAgent)).toContain(`CriOS/${kernel}.0.`)
  else expect(String(fp.userAgent)).toContain(`Chrome/${kernel}.0.`)
}
const assertNoCrossOsLeak = (fp: Record<string, any>, os: string): void => {
  const v = String(fp.glVendor || '')
  if (os === 'macOS' && WINDOWS_ONLY.includes(v)) throw new Error(`macOS 泄漏 Windows GPU ${v}`)
  if (os === 'Windows' && MACOS_ONLY.includes(v)) throw new Error(`Windows 泄漏 macOS GPU ${v}`)
  if (!vendorSet(os).has(v)) throw new Error(`${os} GPU vendor=${v} 不在池内`)
}

const OS_VERSIONS: Record<string, Array<number | string>> = {
  Windows: [10, 11],
  macOS: [26, 15, 14, 11],
  Linux: ['ALL'],
  Android: [9, 10, 11, 12, 13, 14, 15, 16],
  iOS: [11, 12, 13, 14, 15, 16, 17, 18, 26]
}

describe('端到端全矩阵：OS × 内核 × 场景', () => {
  test('S1 随机：每 OS × 每内核 × N 次 → kernel/UA/os 同源 & 无跨 OS 泄漏', async () => {
    log('== S1：随机，5 OS × 14 内核 × N=' + N + ' ==')
    let total = 0
    for (const os of ['Windows', 'macOS', 'Linux', 'Android', 'iOS'] as const) {
      for (const k of KERNELS) {
        for (let i = 0; i < N; i++) {
          const ver = OS_VERSIONS[os][i % OS_VERSIONS[os].length]
          const fp = await createOnce({ os, platformVersion: ver, kernel: k })
          expect(fp.os).toBe(os)
          expect(fp.kernel).toBe(k)
          assertKernelInUA(fp, os, k)
          assertNoCrossOsLeak(fp, os)
          total++
        }
      }
    }
    log(`S1 共 ${total} 组合：fp.kernel==请求内核 & UA 内核落地 & os 同源 & 无跨 OS GPU 泄漏 ✓`)
  }, 1800000)

  test('S2 移动版本矩阵：Android/iOS × 版本 × 内核 → 版本收敛且机型兼容', async () => {
    log('== S2：移动版本矩阵 ==')
    for (const os of ['Android', 'iOS'] as const) {
      for (const ver of OS_VERSIONS[os] as number[]) {
        for (const k of KERNELS) {
          const fp = await createOnce({ os, platformVersion: ver, kernel: k })
          expect(fp.os).toBe(os)
          expect(fp.kernel).toBe(k)
          const major = parseInt(String(fp.platformVersion).split('.')[0], 10)
          expect(major).toBe(ver)
          assertKernelInUA(fp, os, k)
        }
      }
    }
    log(
      `S2 Android(${OS_VERSIONS.Android.length})×iOS(${OS_VERSIONS.iOS.length})×${KERNELS.length} 内核：fp.platformVersion 收敛到请求版本 & UA 内核落地 ✓`
    )
  }, 1800000)

  test('S3 部分自定义：自定义分辨率/cpu/ram 保留，其余随机', async () => {
    log('== S3：部分自定义 ==')
    for (const os of ['Windows', 'macOS', 'Linux', 'Android', 'iOS'] as const) {
      const fp = await createOnce({
        os,
        platformVersion: os === 'iOS' ? 18 : 15,
        kernel: '146',
        resolution: '2222x1111',
        cpu: 8,
        ram: 16
      })
      expect(fp.resolution).toBe('2222x1111')
      expect(fp.cpu).toBe(8)
      expect(fp.ram).toBe(16)
      // 未传字段仍随机填充
      expect(/^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/.test(String(fp.macAddress))).toBe(true)
    }
    log('S3 五 OS：自定义分辨率/cpu/ram 保留，未传字段随机填充 ✓')
  }, 1800000)

  test('S4 自定义桌面 UA：macOS Safari UA 保留，GPU 仍 macOS 池', async () => {
    log('== S4：自定义桌面 UA ==')
    const macUA =
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15'
    const fp = await createOnce({ os: 'macOS', platformVersion: 26, kernel: '146', userAgent: macUA })
    expect(fp.userAgent).toBe(macUA)
    assertNoCrossOsLeak(fp, 'macOS')
    log('S4 macOS + 自定义 Safari UA：UA 保留，GPU 仍为 macOS 池 ✓')
  }, 1800000)

  test('S5 导入 UA（移动）：老机 UA → 机型/版本收敛', async () => {
    log('== S5：导入 UA（移动）==')
    const oldAndroidUA =
      'Mozilla/5.0 (Linux; Android 10; Xiaomi MI 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7632.84 Mobile Safari/537.36'
    const afp = await createOnce({ os: 'Android', platformVersion: 15, kernel: '146', userAgent: oldAndroidUA })
    expect(afp.userAgent).toBe(oldAndroidUA)
    expect(String(afp.mobileDeviceName)).toMatch(/MI 5/i)
    expect(parseInt(String(afp.platformVersion).split('.')[0], 10)).toBeLessThanOrEqual(10)

    const iosUA =
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/146.0.7632.84 Mobile/15E148 Safari/604.1'
    const ifp = await createOnce({ os: 'iOS', platformVersion: 26, kernel: '146', userAgent: iosUA })
    expect(ifp.userAgent).toBe(iosUA)
    expect(String(ifp.platformVersion)).toBe('18.0.0')
    log('S5 Android(Xiaomi MI5→≤10) / iOS(UA 18→落库 18) 机型与版本收敛 ✓')
  }, 1800000)

  afterAll(() => {
    try {
      fs.mkdirSync('.workbuddy/new-devices', { recursive: true })
      fs.writeFileSync('.workbuddy/new-devices/os-kernel-e2e.txt', out.join('\n') + '\n', 'utf-8')
      // eslint-disable-next-line no-console
      console.log('E2E_OUT=.workbuddy/new-devices/os-kernel-e2e.txt')
    } catch (e) {
      // eslint-disable-next-line no-console
      console.log('write failed', e)
    }
  })
})
