/**
 * 指纹前后对比探针：dump 原始指纹 + 计算一致性/多样性指标。
 * 用 env COMPARE_OUT 指定输出 JSON；在「修改前」(git stash HEAD) 与「修改后」各跑一遍，再 diff。
 */
import express from 'express'
import fs from 'fs'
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

let seq = 0
const CMP_LOG = '.workbuddy/new-devices/compare-run.log'
const clog = (s: string): void => { try { require('fs').appendFileSync(CMP_LOG, s + '\n') } catch {} }
const createOnce = async (fingerprint: Record<string, unknown>): Promise<Record<string, any>> => {
  const tag = `cmp#${++seq}`
  const t0 = Date.now()
  clog(`START#${seq} ${JSON.stringify(fingerprint).slice(0, 120)}`)
  const res = await post('/api/browser/create', { browserName: 'cmp-probe', remark: tag, fingerprint })
  if (res.status !== 200) { clog(`FAIL#${seq} status=${res.status} ms=${Date.now() - t0} body=${JSON.stringify(res.body).slice(0, 200)}`); throw new Error(`create HTTP ${res.status} body=${JSON.stringify(res.body)}`) }
  const env = mockByTag.get(tag)
  if (!env) throw new Error('未捕获落库 payload')
  mockByTag.delete(tag)
  clog(`OK#${seq} ms=${Date.now() - t0} os=${env.fingerprint?.os} glVendor=${env.fingerprint?.glVendor} ua=${(env.fingerprint?.userAgent || '').slice(0, 30)}`)
  return (env.fingerprint ?? {}) as Record<string, any>
}

const KERNELS = ALLOWED_KERNELS as readonly string[]
const OS_VERSIONS: Record<string, Array<number | string>> = {
  Windows: [10, 11], macOS: [11, 14, 15, 26], Linux: ['ALL'],
  Android: [9, 10, 11, 12, 13, 14, 15, 16], iOS: [11, 12, 13, 14, 15, 16, 17, 18, 26]
}
const OS_LIST = ['Windows', 'macOS', 'Linux', 'Android', 'iOS'] as const
const pick = <T>(a: T[]): T => a[Math.floor(Math.random() * a.length)]
const isDesktop = (os: string): boolean => os === 'Windows' || os === 'macOS' || os === 'Linux'

const uaMajorFromUA = (ua: string): number | null => {
  const m = ua.match(/CPU iPhone OS (\d+)_/) || ua.match(/CPU OS (\d+)_/) || ua.match(/OS (\d+)_/)
  if (m) return parseInt(m[1], 10)
  return null
}

const winUA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
const macUA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
const androidUA = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'
const iosUAv18 = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'

describe('指纹前后对比探针', () => {
  test('C1 随机抽样 + 一致性指标 + 场景', async () => {
    const S = Number(process.env.COMPARE_S || 50)
    const random: Record<string, any> = {}
    const fieldDistinct: Record<string, Record<string, number>> = {}
    const glVendorDist: Record<string, Record<string, number>> = {}
    const gpuVendorDist: Record<string, Record<string, number>> = {}
    const iosVersion: Array<{ uaMajor: number | null; platformVersion: any }> = []
    const mobileModelRes: Record<string, Record<string, number>> = {}

    for (const os of OS_LIST) {
      const rows: Record<string, any>[] = []
      for (let i = 0; i < S; i++) {
        const ver = pick(OS_VERSIONS[os])
        const k = pick(KERNELS as readonly string[])
        const fp = await createOnce({ os, platformVersion: ver, kernel: k })
        rows.push(fp)
        if (os === 'iOS') iosVersion.push({ uaMajor: uaMajorFromUA(String(fp.userAgent || '')), platformVersion: fp.platformVersion })
        if (!isDesktop(os)) {
          const m = String(fp.mobileDeviceName || '')
          if (m) { (mobileModelRes[os] ||= {})[m] = (mobileModelRes[os]?.[m] ?? 0) }
        }
      }
      random[os] = rows
      // 全字段 distinct
      const keys = new Set<string>()
      rows.forEach((r) => Object.keys(r).forEach((k) => keys.add(k)))
      const fd: Record<string, number> = {}
      for (const key of Array.from(keys).sort()) {
        fd[key] = new Set(rows.map((r) => JSON.stringify(r[key] ?? null))).size
      }
      fieldDistinct[os] = fd
      // GPU 分布
      const gv: Record<string, number> = {}
      const gpv: Record<string, number> = {}
      rows.forEach((r) => {
        const a = String(r.glVendor ?? '∅'); const b = String(r.gpuVendor ?? '∅')
        gv[a] = (gv[a] ?? 0) + 1; gpv[b] = (gpv[b] ?? 0) + 1
      })
      glVendorDist[os] = gv; gpuVendorDist[os] = gpv
      // 移动 机型→分辨率 一致性
      if (!isDesktop(os)) {
        const map: Record<string, Set<string>> = {}
        rows.forEach((r) => {
          const m = String(r.mobileDeviceName || ''); const res = String(r.resolution ?? '')
          if (m) (map[m] ||= new Set()).add(res)
        })
        const inconsistent = Object.entries(map).filter(([, s]) => s.size > 1).length
        mobileModelRes[os + '#meta'] = { models: Object.keys(map).length, inconsistentModels: inconsistent }
      }
    }

    // 场景：自定义 UA / 自定义分辨率 / 导入
    const scenarios: Record<string, any> = {}
    scenarios.iosCustomUAv18 = await createOnce({ os: 'iOS', userAgent: iosUAv18 })
    scenarios.androidCustomRes = await createOnce({ os: 'Android', userAgent: androidUA, resolution: '1200x2600' })
    scenarios.importMacUA = await createOnce({ os: 'macOS', userAgent: macUA })
    scenarios.partialCustomWin = await createOnce({ os: 'Windows', userAgent: winUA, gpuVendor: 'NVIDIA' })

    const out = {
      S,
      generatedAt: new Date().toISOString(),
      fieldDistinct,
      glVendorDist,
      gpuVendorDist,
      iosVersion,
      iosMismatch: iosVersion.filter((x) => x.uaMajor != null && x.uaMajor !== Number(x.platformVersion)).length,
      mobileModelRes,
      scenarios,
      // 原始样本（前 3 个每 OS）供肉眼核对
      samples: Object.fromEntries(OS_LIST.map((os) => [os, (random[os] || []).slice(0, 3)]))
    }
    const outPath = process.env.COMPARE_OUT || '.workbuddy/new-devices/compare.json'
    fs.mkdirSync(require('path').dirname(outPath), { recursive: true })
    fs.writeFileSync(outPath, JSON.stringify(out, null, 2), 'utf-8')
    // eslint-disable-next-line no-console
    console.log('COMPARE_OUT=' + outPath)
  }, 1800000)
})
