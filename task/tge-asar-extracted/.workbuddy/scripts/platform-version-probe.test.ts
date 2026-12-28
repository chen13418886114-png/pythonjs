/**
 * 平台版本 + UA 一致性探针 —— 真实 POST /api/browser/create
 *
 * 目的（两个待证伪的假设）：
 *  A. `browser.ts resolvePlatformVersion(os, fingerprint.platformVersion)` 只认 map 的
 *     **数字主版本键**（26 / 15 / 14 …），而 UI 与导入发的都是**内部版本串**（'26.1' / '15.0.0'）。
 *     若成立，则任何非默认版本都会被静默改写成该 OS 的 defaultVersion —— 版本选择形同无效。
 *  B. `fingerprint.userAgent` 非空时，main 侧的兼容机型池 / 版本收敛全部被短路。
 *
 * 骨架与 mock 同 gpu-pairing-probe.test.ts（真实 browserRouter，只 mock IO 边界）
 * 运行：node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.version-probe.config.js
 */

import express from 'express'
import fs from 'fs'
import http from 'http'
import type { AddressInfo } from 'net'
import browserRouter from '../../src/main/server/routes/browser'
import { deviceAndroid_iOS_v2 } from '../../src/main/server/constant'
import { getAndroidVersionRange, IOS_VERSION_MAP } from '../../src/shared/mobile-version'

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
  const tag = `ver#${++seq}`
  const res = await post('/api/browser/create', {
    browserName: 'ver-probe',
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

const OUT = '.workbuddy/new-devices/platform-version-probe.txt'
const lines: string[] = []
/** 极简 printf：只支持 %s（jest 的 console.log 不会替我们格式化，因为我们自己收集） */
const fmt = (tpl: string, ...args: unknown[]): string => {
  let i = 0
  return tpl.replace(/%s/g, () => String(args[i++] ?? '-'))
}
const w = (...args: unknown[]): void => {
  const [tpl, ...rest] = args
  lines.push(typeof tpl === 'string' ? fmt(tpl, ...rest) : String(tpl))
}

const androidDevices = deviceAndroid_iOS_v2.filter((d) => d.os === 3)
const iosDevices = deviceAndroid_iOS_v2.filter((d) => d.os === 4)

// 老机：真实支持上限 < 12（用来验证「UA 版本超出机型区间」的收敛）
const lowDevice = androidDevices.find((d) => getAndroidVersionRange(d.name)[1] < 12)
// 新机：明确支持 Android 15
const highDevice = androidDevices.find((d) => getAndroidVersionRange(d.name)[1] >= 15)
// 老 iPhone：不支持 iOS 26
const oldIphone = iosDevices.find(
  (d) => !(IOS_VERSION_MAP[d.name] || []).some((v) => v.startsWith('iOS 26'))
)

test('平台版本与 UA 一致性', async () => {
  w('== 假设 A：UI/导入发的内部版本串会不会被改写成 defaultVersion ==')
  w('deviceIds: low=%s(%s) high=%s(%s) oldIphone=%s(%s)', lowDevice?.id, lowDevice?.name, highDevice?.id, highDevice?.name, oldIphone?.id, oldIphone?.name)
  w('')

  const matrix: Array<[string, number | string, string]> = [
    ['Windows', 11, '15.0.0'],
    ['Windows', 10, '10.0.0'],
    ['macOS', 26, '26.1'],
    ['macOS', 15, '15.7.6'],
    ['macOS', 14, '14.7.2'],
    ['Linux', 'ALL', '6.2.0'],
    ['Android', 15, '15.0.0'],
    ['Android', 12, '12.0.0'],
    ['iOS', 18, '18.0.0'],
    ['macOS', undefined as unknown as number, '26.1']
  ]

  w('os          | 请求主版本 | 落库 platformVersion | 期望(UI 下拉) | 一致? | UA 里的版本')
  w('------------|------------|----------------------|---------------|-------|------------')
  for (const [os, major, expected] of matrix) {
    const stored = await createOnce({ os, platformVersion: major, kernel: '146' })
    const uaVer = String(stored.userAgent || '').match(/(?:Android|iPhone OS) ([0-9_]+)/)?.[1] ?? '-'
    const got = String(stored.platformVersion)
    w(
      '%s | %s | %s | %s | %s | %s',
      os.padEnd(11),
      String(major).padEnd(10),
      got.padEnd(20),
      expected.padEnd(13),
      got === expected ? 'OK' : 'MISMATCH',
      uaVer
    )
  }

  w('')
  w('== 假设 B：自带 UA 时，机型/版本是否被拉回自洽 ==')
  w('case | 传入 | 落库 platformVersion | 落库 mobileDeviceName | UA 里的机型/版本')
  w('-----|------|----------------------|----------------------|------------------')

  const cases: Array<[string, Record<string, unknown>, string]> = [
    [
      'B1 Android 无UA + 指定老机(' + lowDevice?.name + ') + major 15',
      { os: 'Android', platformVersion: 15, kernel: '146', mobileDeviceId: lowDevice?.id },
      '机型真实上限 < 12，请求 15 → 机型与版本矛盾'
    ],
    [
      'B2 Android 带UA(Android 10; Xiaomi MI 5) + 指定新机(' + highDevice?.name + ') + major 15',
      {
        os: 'Android',
        platformVersion: 15,
        kernel: '146',
        mobileDeviceId: highDevice?.id,
        userAgent:
          'Mozilla/5.0 (Linux; Android 10; Xiaomi MI 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7632.84 Mobile Safari/537.36'
      },
      'UA 说 Android 10 / MI 5，却指定了支持 15 的新机'
    ],
    [
      'B3 Android 带UA(Android 15; SM-S928B) + major 15',
      {
        os: 'Android',
        platformVersion: 15,
        kernel: '146',
        userAgent:
          'Mozilla/5.0 (Linux; Android 15; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7632.84 Mobile Safari/537.36'
      },
      'UA 机型应被落库指纹接受'
    ],
    [
      'B4 iOS 带UA(iPhone OS 18_5) + major 26',
      {
        os: 'iOS',
        platformVersion: 26,
        kernel: '146',
        userAgent:
          'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/146.0.7632.84 Mobile/15E148 Safari/604.1'
      },
      'UA 说 iOS 18，请求 26'
    ],
    [
      'B5 iOS 无UA + 指定老 iPhone(' + oldIphone?.name + ') + major 26',
      { os: 'iOS', platformVersion: 26, kernel: '146', mobileDeviceId: oldIphone?.id },
      '老 iPhone 不支持 iOS 26'
    ]
  ]

  for (const [label, fp, note] of cases) {
    const stored = await createOnce(fp)
    const uaTail =
      String(stored.userAgent || '').match(/Android \d+; ([^)]*)\)/)?.[1] ??
      String(stored.userAgent || '').match(/(iPhone OS [0-9_]+)/)?.[1] ??
      '-'
    w(
      '%s | %s | %s | %s | %s',
      label,
      note || '-',
      String(stored.platformVersion),
      String(stored.mobileDeviceName ?? '(空)'),
      uaTail
    )
  }

  fs.writeFileSync(OUT, lines.join('\n') + '\n', 'utf-8')
  // eslint-disable-next-line no-console
  console.log('PROBE_OUT=' + OUT)
}, 1800000)
