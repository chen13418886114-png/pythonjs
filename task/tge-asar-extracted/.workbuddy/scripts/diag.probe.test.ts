import express from 'express'
import fs from 'fs'
import http from 'http'
import type { AddressInfo } from 'net'
import browserRouter from '../../src/main/server/routes/browser'
import { ALLOWED_KERNELS } from '../../src/main/server/constants/kernel'

jest.mock('electron', () => ({
  BrowserWindow: Object.assign(class {}, { getAllWindows: (): unknown[] => [], getFocusedWindow: (): null => null }),
  app: { getPath: (): string => '', getName: (): string => 'tge', getVersion: (): string => '0' },
  shell: { openExternal: jest.fn() }, ipcMain: { handle: jest.fn(), on: jest.fn() }, nativeTheme: { shouldUseDarkColors: false }
}))
jest.mock('../../src/main/index', () => ({ getMainWindowForRoute: (): null => null, isEnablePerfLog: (): boolean => false }))
jest.mock('../../src/main/api/apiClient', () => ({ __esModule: true, default: { get: jest.fn(), post: jest.fn() } }))
jest.mock('../../src/main/api/index', () => ({
  getEnvs: jest.fn(async () => ({ data: { data: [] } })), getEnv: jest.fn(async () => ({ data: { data: {} } })),
  getEnvByUserIndex: jest.fn(async () => ({ data: { data: {} } })),
  createEnv: jest.fn(async (payload: any) => { if (typeof payload?.remark === 'string') mockByTag.set(payload.remark, payload); return { data: { data: { id: 2000, userIndex: 1 } } } }),
  getEnvCount: jest.fn(async () => ({ data: { data: { count: 0 } } })), recordEnvCount: jest.fn(async () => ({ status: 204 })),
  deleteEnv: jest.fn(async () => ({ status: 204 })), deleteEnvsBatch: jest.fn(async () => ({ status: 204 })),
  recordEnvOpen: jest.fn(async () => ({ status: 204 })), updateEnvLastOpenTime: jest.fn(async () => ({ status: 204 })),
  updateEnv: jest.fn(async () => ({ status: 204 })), recordEnvironmentCreate: jest.fn(async () => ({ status: 204 })),
  getUserSettings: jest.fn(async () => ({ data: {} }))
}))
jest.mock('../../src/main/db/browserEnv', () => ({ getEnvStatus: jest.fn(() => null), getAllApiOpenEnvs: jest.fn(() => []) }))
jest.mock('../../src/main/fingerprint', () => ({ openWindowApi: jest.fn(async () => ({})), closeWindowApi: jest.fn(async () => ({})), deleteWindowCache: jest.fn(), deleteWindowCaches: jest.fn(), fingerprintManager: { get: jest.fn(), set: jest.fn() }, getAllActivePids: jest.fn(() => []), abortOpenWindow: jest.fn() }))
jest.mock('../../src/main/utils/dpapi-addon', () => ({ loadDpapiAddon: (): null => null }))
jest.mock('../../src/main/utils/logger', () => { const noop = (): void => undefined; const stub = { debug: noop, info: noop, warn: noop, error: noop }; return { createLogger: (): typeof stub => stub } })
jest.mock('../../src/main/utils/utils', () => ({ getStore: (): any => ({ get: (): undefined => undefined, has: (): boolean => false, set: (): void => undefined }), getErrorMessage: (e: unknown): string => (e instanceof Error ? e.message : String(e)) }))
jest.mock('../../src/main/utils/teamRoute', () => ({ isPrivateDeployment: (): boolean => false }))
jest.mock('../../src/main/server/utils/validation', () => ({ validationUtils: { validateProxyId: jest.fn(async () => true), validateGroupId: jest.fn(async () => true) } }))
jest.mock('../../src/main/server/utils/atomic', () => ({ atomicOperations: { checkAndUpdateSubscription: jest.fn(async () => undefined) }, refreshSubscription: jest.fn() }))
jest.mock('../../src/main/server/utils/envLockManager', () => ({ envLockManager: { acquire: jest.fn(), release: jest.fn() } }))
jest.mock('../../src/main/service/localSettingService', () => ({ getGlobalSettingsStore: (): any => ({ get: (): undefined => undefined, has: (): boolean => false }) }))

const mockByTag = new Map<string, any>()
const LOG = '.workbuddy/new-devices/diag.log'
const log = (s: string): void => { try { fs.appendFileSync(LOG, s + '\n') } catch {} }

let server: http.Server; let base = ''
beforeAll(async () => {
  const app = express(); app.use(express.json()); app.use('/api/browser', browserRouter)
  server = http.createServer(app)
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  log('SERVER_UP ' + base)
})
afterAll(async () => { await new Promise<void>((resolve) => server.close(() => resolve())) })

const post = (path: string, body: unknown): Promise<{ status: number; body: any }> =>
  new Promise((resolve, reject) => {
    const payload = JSON.stringify(body)
    const req = http.request(`${base}${path}`, { method: 'POST', headers: { 'content-type': 'application/json', 'content-length': Buffer.byteLength(payload) } }, (res) => {
      let raw = ''; res.on('data', (c) => (raw += c)); res.on('end', () => { try { resolve({ status: res.statusCode as number, body: JSON.parse(raw) }) } catch { resolve({ status: res.statusCode as number, body: { raw } }) } })
    })
    req.setTimeout(25000, () => req.destroy(new Error('post timeout')))
    req.on('error', reject); req.write(payload); req.end()
  })

describe('diag', () => {
  test('single creates', async () => {
    const K = ALLOWED_KERNELS as readonly string[]
    const cases: Array<[string, Record<string, unknown>]> = [
      ['Windows', { os: 'Windows', platformVersion: 11, kernel: K[0] }],
      ['iOS', { os: 'iOS', platformVersion: 18, kernel: K[0] }],
      ['Android', { os: 'Android', platformVersion: 13, kernel: K[0] }]
    ]
    for (const [name, fp] of cases) {
      const t0 = Date.now()
      log(`START ${name} ${JSON.stringify(fp)}`)
      try {
        const res = await post('/api/browser/create', { browserName: 'diag', remark: 'd#' + name, fingerprint: fp })
        const env = mockByTag.get('d#' + name)
        mockByTag.delete('d#' + name)
        log(`END ${name} status=${res.status} ms=${Date.now() - t0} body=${JSON.stringify(res.body).slice(0, 400)}`)
      } catch (e: any) {
        log(`ERR ${name} ms=${Date.now() - t0} ${e?.message || e}`)
      }
    }
  }, 180000)
})
