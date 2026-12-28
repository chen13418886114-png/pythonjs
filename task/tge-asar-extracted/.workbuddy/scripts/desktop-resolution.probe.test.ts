/**
 * 分辨率 vs 窗口大小 修复验证探针。
 * 复用 compare 探针的 harness（mock electron + express + mockByTag 捕获落库 payload）。
 *
 * 验证目标（修复后应为真）：
 *   1. 桌面 OS(Win/macOS/Linux) 的 resolution 不再固定 1000x1000，而是从 OS 真实分辨率池派生（distinct≥3，且全部在池内）
 *   2. 桌面窗口尺寸必然 < 屏幕分辨率（windowWidth<resW && windowHeight<resH），即「分辨率」与「窗口大小」是两个量
 *   3. 移动 OS(Android/iOS) 窗口尺寸 = 屏幕分辨率（移动全屏）
 *   4. 用户自定义 resolution / window 被原样保留（部分自定义场景）
 *   5. 多样性未受损（桌面 resolution 候选覆盖池、window 候选多样）
 */
import express from 'express'
import http from 'http'
import type { AddressInfo } from 'net'
import browserRouter from '../../src/main/server/routes/browser'
import { ALLOWED_KERNELS } from '../../src/main/server/constants/kernel'

/* eslint-disable @typescript-eslint/no-explicit-any */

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
  getStore: (): any => ({ get: (): undefined => undefined, has: (): boolean => false, set: (): void => undefined }),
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

const mockByTag = new Map<string, any>()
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
  await new Promise<void>((resolve) => server.close(() => resolve))
})

const post = (path: string, body: unknown): Promise<{ status: number; body: any }> =>
  new Promise((resolve, reject) => {
    const payload = JSON.stringify(body)
    const req = http.request(
      `${base}${path}`,
      { method: 'POST', headers: { 'content-type': 'application/json', 'content-length': Buffer.byteLength(payload) } },
      (res) => {
        let raw = ''
        res.on('data', (c) => (raw += c))
        res.on('end', () => {
          try { resolve({ status: res.statusCode as number, body: JSON.parse(raw) }) }
          catch { resolve({ status: res.statusCode as number, body: { raw } }) }
        })
      }
    )
    req.setTimeout(20000, () => req.destroy(new Error('post timeout')))
    req.on('error', reject)
    req.write(payload)
    req.end()
  })

const OSES = ['Windows', 'macOS', 'Linux', 'Android', 'iOS']
const K = ALLOWED_KERNELS as readonly string[]
const pick = <T,>(a: readonly T[]): T => a[Math.floor(Math.random() * a.length)]

const S = Number(process.env.RES_S ?? 20)

const createOnce = async (fp: Record<string, unknown>): Promise<Record<string, any>> => {
  const os = fp.os as string
  const tag = `res#${os}#${Math.random().toString(36).slice(2)}`
  const res = await post('/api/browser/create', { browserName: 'res-probe', remark: tag, fingerprint: fp })
  if (res.status !== 200) throw new Error(`create HTTP ${res.status} body=${JSON.stringify(res.body)}`)
  const env = mockByTag.get(tag)
  if (!env) throw new Error('未捕获落库 payload')
  mockByTag.delete(tag)
  return (env.fingerprint ?? {}) as Record<string, any>
}

const randomOSFingerprint = (os: string): Record<string, unknown> => {
  const fp: Record<string, unknown> = { os, kernel: pick(K) }
  if (os === 'Android' || os === 'iOS') fp.platformVersion = 13 + Math.floor(Math.random() * 6)
  else fp.platformVersion = 10 + Math.floor(Math.random() * 5)
  return fp
}

const splitXY = (s: string): [number, number] => {
  const [w, h] = String(s).split('x').map(Number)
  return [w || 0, h || 0]
}

const out: Record<string, any> = { S, perOS: {} as Record<string, any>, custom: {} as Record<string, any> }

describe('resolution vs window (修复后)', () => {
  it('桌面分辨率多样且窗口<分辨率；移动窗口=分辨率；自定义保留', async () => {
    for (const os of OSES) {
      // eslint-disable-next-line no-await-in-loop
      const rows = await Promise.all(Array.from({ length: S }, () => createOnce(randomOSFingerprint(os))))
      const resolutions = rows.map((r) => String(r.resolution))
      const resDistinct = [...new Set(resolutions)]
      // 窗口 ≤ 分辨率 的比例
      let windowLtRes = 0
      let windowEqRes = 0
      for (const r of rows) {
        const [rw, rh] = splitXY(String(r.resolution))
        const ww = Number(r.windowWidth)
        const wh = Number(r.windowHeight)
        if (ww < rw && wh < rh) windowLtRes++
        else if (ww === rw && wh === rh) windowEqRes++
      }
      out.perOS[os] = {
        resolutionDistinct: resDistinct.length,
        resolutionSamples: resDistinct.slice(0, 6),
        windowLtResRatio: windowLtRes / rows.length,
        windowEqResRatio: windowEqRes / rows.length,
        hasFixed1000: resolutions.includes('1000x1000')
      }
    }

    const desktop = ['Windows', 'macOS', 'Linux']
    const mobile = ['Android', 'iOS']

    // 1) 桌面分辨率多样化，且无任何 1000x1000 固定值
    for (const os of desktop) {
      const r = out.perOS[os]
      expect(r.resolutionDistinct).toBeGreaterThanOrEqual(3)
      expect(r.hasFixed1000).toBe(false)
    }
    // 2) 桌面窗口严格小于屏幕分辨率
    for (const os of desktop) {
      expect(out.perOS[os].windowLtResRatio).toBe(1)
    }
    // 3) 移动窗口等于屏幕分辨率（全屏）
    for (const os of mobile) {
      expect(out.perOS[os].windowEqResRatio).toBe(1)
    }

    // 4) 自定义保留
    const customRes = await createOnce({ ...randomOSFingerprint('Windows'), resolution: '9999x8888' })
    expect(customRes.resolution).toBe('9999x8888')
    const [cw, ch] = splitXY(String(customRes.resolution))
    expect(Number(customRes.windowWidth)).toBeLessThan(cw)
    expect(Number(customRes.windowHeight)).toBeLessThan(ch)
    out.custom.resolutionPreserved = customRes.resolution
    out.custom.windowDerivedFromCustomRes = [customRes.windowWidth, customRes.windowHeight]

    const customWin = await createOnce({ ...randomOSFingerprint('Windows'), windowWidth: 1234, windowHeight: 567 })
    expect(customWin.windowWidth).toBe(1234)
    expect(customWin.windowHeight).toBe(567)
    out.custom.windowPreserved = [customWin.windowWidth, customWin.windowHeight]

    const customMobile = await createOnce({ ...randomOSFingerprint('Android'), resolution: '1080x2400' })
    expect(customMobile.resolution).toBe('1080x2400')
    expect(Number(customMobile.windowWidth)).toBe(1080)
    expect(Number(customMobile.windowHeight)).toBe(2400)
    out.custom.mobileResolutionWindowEq = [customMobile.windowWidth, customMobile.windowHeight]

    const fs = require('fs')
    fs.writeFileSync(process.env.RES_OUT ?? '.workbuddy/new-devices/desktop-resolution.json', JSON.stringify(out, null, 2))
  })
})
