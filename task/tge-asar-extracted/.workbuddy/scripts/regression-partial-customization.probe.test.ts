/**
 * 回归：随机生成 + 部分自定义（partial customization）
 *
 * 验证结论：「随机生成」时，每个指纹字段逐字段可选——
 *   - 不传 → 走 OS 一致的随机（getGpuPoolForOS / 版本收敛 / 机型池过滤，由本轮修复保证 OS 自洽）
 *   - 传了 → buildFingerprint 用 hasOwnFingerprintValue 原样保留（不传才回退随机）
 *
 * 本测试针对所有本轮改动（A1 机型版本约束 / A2+B1 自定义 UA 一致性防御 /
 * B2 落库 os 同源 / B3 版本映射统一 / macOS GPU 代际加权 / 共享层抽取）做端到端回归，
 * 重点堵三类老问题：
 *   1. 跨 OS 泄漏：macOS 环境配出 Windows 专用 GPU（原 "Win 电脑导入 Mac" 的根因）
 *   2. 自定义被吞：用户自定义的 UA / GPU / 分辨率 / cpu / ram 被随机值覆盖
 *   3. 自定义+随机混用不自洽：自定义 UA 说 Android 10，落库却是 Android 15 新机
 *
 * 运行（多次回归，每轮 N 次抽样以扑 flaky）：
 *   node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.regression.config.js
 */

import express from 'express'
import fs from 'fs'
import http from 'http'
import type { AddressInfo } from 'net'
import browserRouter from '../../src/main/server/routes/browser'
import { deviceAndroid_iOS_v2 } from '../../src/main/server/constant'
import { getGpuPoolForOS } from '../../src/shared/gpu-profile'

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

// ---- OS GPU 池（用于跨 OS 泄漏判据，由共享层真实计算得出，不硬编码）----
const poolByOS: Record<string, ReturnType<typeof getGpuPoolForOS>> = {
  Windows: getGpuPoolForOS('Windows'),
  macOS: getGpuPoolForOS('macOS'),
  Linux: getGpuPoolForOS('Linux'),
  Android: getGpuPoolForOS('Android'),
  iOS: getGpuPoolForOS('iOS')
}
const vendorSet = (os: string): Set<string> =>
  new Set(poolByOS[os].map((g) => g.glVendor).filter(Boolean))
const renderSet = (os: string): Set<string> =>
  new Set(poolByOS[os].map((g) => g.glRender).filter(Boolean))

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
const createOnce = async (fingerprint: Record<string, unknown>): Promise<Record<string, any>> => {
  const tag = `reg#${++seq}`
  const res = await post('/api/browser/create', {
    browserName: 'reg-probe',
    remark: tag,
    fingerprint
  })
  if (res.status !== 200) {
    throw new Error(`create HTTP ${res.status} body=${JSON.stringify(res.body)}`)
  }
  const env = mockByTag.get(tag)
  if (!env) throw new Error('未捕获落库 payload: ' + JSON.stringify(res.body))
  mockByTag.delete(tag)
  return env.fingerprint as Record<string, any>
}

const OUT = '.workbuddy/new-devices/regression-partial-customization.txt'
const lines: string[] = []
const w = (s = ''): void => {
  lines.push(s)
  // eslint-disable-next-line no-console
  console.log(s)
}

const N = 40 // 每 OS 每轮抽样次数（多次回归 → 扑 seed flaky）

/**
 * 跨 OS 泄漏断言：某 OS 落库的 GPU vendor 不得落在「另一 OS 专用」集合里。
 * 这是原 "Win 电脑导入 Mac → 细节指纹全是 Win" 的根因回归点。
 */
const assertNoCrossOsLeak = (fp: Record<string, any>, os: string): void => {
  const v = String(fp.glVendor || '')
  if (os === 'macOS' && WINDOWS_ONLY.includes(v)) {
    throw new Error(`macOS 环境泄漏 Windows 专用 GPU vendor=${v}`)
  }
  if (os === 'Windows' && MACOS_ONLY.includes(v)) {
    throw new Error(`Windows 环境泄漏 macOS 专用 GPU vendor=${v}`)
  }
  if (!vendorSet(os).has(v)) {
    throw new Error(`${os} 落库 GPU vendor=${v} 不在该 OS 池内`)
  }
}

describe('回归：随机生成 + 部分自定义', () => {
  test('R1 仅传 OS（其余全随机）：无跨 OS 泄漏 & OS 自洽', async () => {
    w('== R1：仅传 os + platformVersion，GPU/resolution 全随机 ==')
    w(`WINDOWS_ONLY vendors=${JSON.stringify(WINDOWS_ONLY)}`)
    w(`MACOS_ONLY vendors=${JSON.stringify(MACOS_ONLY)}`)
    for (const [os, ver] of [
      ['Windows', 11],
      ['macOS', 26],
      ['Linux', 'ALL'],
      ['Android', 15],
      ['iOS', 26]
    ] as Array<[string, number | string]>) {
      for (let i = 0; i < N; i++) {
        const fp = await createOnce({ os, platformVersion: ver, kernel: '146' })
        expect(fp.os).toBe(os)
        assertNoCrossOsLeak(fp, os)
        expect(renderSet(os).has(String(fp.glRender))).toBe(true)
        if (os === 'macOS') {
          // macOS GPU 池 vendor 实际为 Apple(硅) / Intel Inc. / AMD（由共享层算出，不硬编码）
          expect(vendorSet('macOS').has(String(fp.glVendor))).toBe(true)
        }
        if (os === 'iOS') {
          expect(String(fp.glRender)).toBe('Apple GPU')
        }
      }
      w(`os=${os} ver=${ver} 抽样 ${N} 次：GL 全在 OS 池内，无跨 OS 泄漏 ✓`)
    }
  }, 1800000)

  test('R2 自定义字段被保留，未传字段仍随机填充', async () => {
    w('\n== R2：自定义 UA / GPU / 分辨率 / cpu / ram，验证保留 + 其余随机 ==')
    const customUA =
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15'
    const fp = await createOnce({
      os: 'macOS',
      platformVersion: 26,
      kernel: '146',
      userAgent: customUA,
      glVendor: 'CustomVendorXYZ',
      glRender: 'CustomRenderXYZ',
      gpuVendor: 'CustomGPU',
      gpuArch: 'custom',
      resolution: '2222x1111',
      cpu: 8,
      ram: 16
    })
    // 自定义值必须原样保留
    expect(fp.userAgent).toBe(customUA)
    expect(fp.glVendor).toBe('CustomVendorXYZ')
    expect(fp.glRender).toBe('CustomRenderXYZ')
    expect(fp.gpuVendor).toBe('CustomGPU')
    expect(fp.gpuArch).toBe('custom')
    expect(fp.resolution).toBe('2222x1111')
    expect(fp.cpu).toBe(8)
    expect(fp.ram).toBe(16)
    w('自定义 UA/GPU/分辨率/cpu/ram 全部原样保留 ✓')
    // 未传字段仍被自动填充（不是 undefined / 空），证明"自定义一部分 + 其余随机"可以共存
    expect(typeof fp.fonts).toBe('string')
    expect((fp.fonts as string).length).toBeGreaterThan(0)
    expect(typeof fp.deviceName).toBe('string')
    expect((fp.deviceName as string).length).toBeGreaterThan(0)
    expect(/^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/.test(String(fp.macAddress))).toBe(true)
    expect(typeof fp.devicePixelRatio).toBe('number')
    w('未传字段（fonts/deviceName/macAddress/devicePixelRatio）仍自动随机填充 ✓')
  }, 1800000)

  test('R3 混用：自定义 UA + 随机 GPU（用户场景），UA 与 GPU 各自正确', async () => {
    w('\n== R3：自定义 UA（其余随机）==')
    // macOS 桌面自定义 UA → UA 保留，GPU 仍 macOS 一致
    const macUA =
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15'
    const macFp = await createOnce({ os: 'macOS', platformVersion: 26, kernel: '146', userAgent: macUA })
    expect(macFp.userAgent).toBe(macUA)
    assertNoCrossOsLeak(macFp, 'macOS')
    w('macOS + 自定义桌面 UA：UA 保留，GPU 仍为 macOS 池（Apple/Intel/AMD）✓')

    // Android 自定义 UA（SM-S928B, Android 15）+ 不传 GPU → B1 应把机型收敛到 S928B，GPU 仍 Android 池
    const androidUA =
      'Mozilla/5.0 (Linux; Android 15; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7632.84 Mobile Safari/537.36'
    const andFp = await createOnce({ os: 'Android', platformVersion: 15, kernel: '146', userAgent: androidUA })
    expect(andFp.userAgent).toBe(androidUA)
    expect(String(andFp.mobileDeviceName)).toMatch(/S928B/i)
    assertNoCrossOsLeak(andFp, 'Android')
    w(`Android + 自定义 UA(SM-S928B)：机型收敛=${andFp.mobileDeviceName}，GPU 在 Android 池 ✓`)
  }, 1800000)

  test('R4 自定义 UA 驱动版本收敛：老机 UA 不被高版本覆盖', async () => {
    w('\n== R4：Android 自定义 UA(Xiaomi MI 5; Android 10) + 请求 15，应收敛到机型真实上限 ==')
    const oldUA =
      'Mozilla/5.0 (Linux; Android 10; Xiaomi MI 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7632.84 Mobile Safari/537.36'
    const fp = await createOnce({ os: 'Android', platformVersion: 15, kernel: '146', userAgent: oldUA })
    expect(fp.userAgent).toBe(oldUA)
    expect(String(fp.mobileDeviceName)).toMatch(/MI 5/i)
    const major = parseInt(String(fp.platformVersion).split('.')[0], 10)
    expect(major).toBeLessThanOrEqual(10)
    w(`机型=${fp.mobileDeviceName} 平台版本收敛到=${fp.platformVersion}（≤10，未被 15 覆盖）✓`)
  }, 1800000)

  test('R5 iOS 自定义 UA 驱动版本：UA 说 18 则落库 18，不为请求 26', async () => {
    w('\n== R5：iOS 自定义 UA(iPhone OS 18_5) + 请求 26 ==')
    const iosUA =
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/146.0.7632.84 Mobile/15E148 Safari/604.1'
    const fp = await createOnce({ os: 'iOS', platformVersion: 26, kernel: '146', userAgent: iosUA })
    expect(fp.userAgent).toBe(iosUA)
    expect(String(fp.platformVersion)).toBe('18.0.0')
    w(`UA 保留，平台版本由 UA 收敛到=${fp.platformVersion}（非请求的 26）✓`)
  }, 1800000)

  test('R6 B2 落库 os 与指纹同源（不传 mobileDevice 时随机机型也同源）', async () => {
    w('\n== R6：落库 os 与请求 os 同源 ==')
    for (const os of ['Windows', 'macOS', 'Linux', 'Android', 'iOS']) {
      const fp = await createOnce({ os, platformVersion: os === 'iOS' ? 18 : 15, kernel: '146' })
      expect(fp.os).toBe(os)
    }
    // iOS 自定义 UA 的机型必须与 os 一致（不会跳出到 Android）
    const iosUA =
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/146.0.7632.84 Mobile/15E148 Safari/604.1'
    const fp = await createOnce({ os: 'iOS', platformVersion: 18, kernel: '146', userAgent: iosUA })
    expect(fp.os).toBe('iOS')
    w('落库 os 与请求 os 全程同源 ✓')
  }, 1800000)

  afterAll(() => {
    try {
      fs.mkdirSync('.workbuddy/new-devices', { recursive: true })
      fs.writeFileSync(OUT, lines.join('\n') + '\n', 'utf-8')
      // eslint-disable-next-line no-console
      console.log('REGRESSION_OUT=' + OUT)
    } catch (e) {
      // eslint-disable-next-line no-console
      console.log('write failed', e)
    }
  })
})

// 引用以避免未使用告警
void deviceAndroid_iOS_v2
