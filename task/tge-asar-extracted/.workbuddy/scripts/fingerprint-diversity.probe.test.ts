/**
 * 指纹多样性探针：一致性修复是否损害了随机生成的多样性（anti-detection 核心）。
 *
 * 方法：每 OS 纯随机抽样 S 次（os / platformVersion / kernel 全部随机，不传任何自定义
 * 指纹字段），统计落库 fingerprint 各维度的 distinct 值、mac 唯一率、GPU/分辨率/机型
 * 池覆盖。对比「修改前」无基线，故用池大小推导合理下限 + 打印真实数字。
 *
 * 运行：
 *   node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.diversity.config.js
 */

import express from 'express'
import fs from 'fs'
import http from 'http'
import type { AddressInfo } from 'net'
import browserRouter from '../../src/main/server/routes/browser'
import { ALLOWED_KERNELS } from '../../src/main/server/constants/kernel'

// 落库路径与预览路径共用的 OS→GPU 池定义，用于推导各 OS 的 glRender 宇宙大小
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { getGpuPoolForOS } = require('../../src/shared/gpu-profile') as {
  getGpuPoolForOS: (os?: string) => Array<{ glRender: string }>
}

/**
 * 每 OS 的 glRender 宇宙（distinct renderer 串数）。
 *
 * 抽样是「池内随机」，因此某 OS 的 distinct 上限即该池的去重串数（Linux=25、macOS=43、
 * Windows=1065）。断言必须以此为上限，否则会把「宇宙本来就小」误判成多样性塌缩。
 * Android 的池按机型收窄、规模依机型而定，这里只记 2（守卫不退化成单值）。
 */
const GPU_RENDER_UNIVERSE: Record<string, number> = {
  iOS: 1,
  Android: 2,
  ...['Windows', 'macOS', 'Linux'].reduce<Record<string, number>>((acc, os) => {
    acc[os] = new Set(getGpuPoolForOS(os).map((g) => g.glRender)).size
    return acc
  }, {})
}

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
  const tag = `div#${++seq}`
  const res = await post('/api/browser/create', { browserName: 'div-probe', remark: tag, fingerprint })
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
const OS_VERSIONS: Record<string, Array<number | string>> = {
  Windows: [10, 11],
  macOS: [11, 14, 15, 26],
  Linux: ['ALL'],
  Android: [9, 10, 11, 12, 13, 14, 15, 16],
  iOS: [11, 12, 13, 14, 15, 16, 17, 18, 26]
}
const OS_LIST = ['Windows', 'macOS', 'Linux', 'Android', 'iOS'] as const
const pick = <T>(a: T[]): T => a[Math.floor(Math.random() * a.length)]
const distinct = (rows: Record<string, any>[], key: string): number =>
  new Set(rows.map((r) => String(r[key] ?? ''))).size

// 字段分类（用于「所有指纹」全量扫描）
// 1) DIVERSITY_CRITICAL：纯随机下应多变（决定 anti-detection），必须断言 distinct 下限
// 2) ENABLE_FLAG：隐私/行为开关，按设计恒定（实际噪声在浏览器运行时生成，非落库值）
// 3) DESIGN_CONSTANT：按既有默认值恒定的字段（含桌面分辨率/window 尺寸塌缩，单独标记）
const ENABLE_FLAGS = new Set([
  'canvas', 'audioContext', 'clientRects', 'speechVoices', 'battery', 'bluetooth',
  'hardwareAcceleration', 'disableSandbox', 'doNotTrack', 'deviceMedia', 'randomFingerprint',
  'disableImages', 'syncCookies', 'clearCacheOnStart', 'clearCachePreserveExtensionsOnStart',
  'clearCookiesOnStart', 'clearHistoryOnStart', 'blockLargeImages', 'disableMediaAutoplay',
  'muteAllMedia', 'disableGoogleTranslate', 'disableSavePasswordPrompt', 'disableNotifications',
  'blockClipboardRead', 'stopOnNetworkIssue', 'stopOnIPChange', 'stopOnCountryChange',
  'syncTabs', 'syncIndexedDb', 'syncLocalStorage', 'syncBookmark', 'syncPasswords',
  'syncHistory', 'syncExtensions', 'syncSessionStorage'
])
const DESIGN_CONSTANT = new Set([
  'browser', 'webrtc', 'language', 'uiLanguage', 'timezone', 'lat', 'lng', 'geolocation',
  'startupParams', 'portScanProtection', 'disableTLS', 'maxImageKB',
  'timezoneBaseIp', 'languageBaseIp', 'uiLanguageBaseIp', 'geolocationBaseIp'
])
const DESKTOP_FLAW = new Set(['resolution', 'windowWidth', 'windowHeight', 'devicePixelRatio'])
const DIVERSITY_CRITICAL = new Set([
  'userAgent', 'kernel', 'platformVersion', 'fonts', 'glVendor', 'glRender',
  'gpuVendor', 'gpuArch', 'cpu', 'ram', 'deviceName', 'macAddress',
  'mobileDeviceName', 'resolution', 'seed'
])

const isDesktop = (os: string): boolean => os === 'Windows' || os === 'macOS' || os === 'Linux'

describe('指纹多样性：每 OS 纯随机抽样（全字段扫描）', () => {
  test('D1 全字段多样性统计 + 分类 + 下限断言', async () => {
    const S = 80

    /**
     * 有界宇宙的统计下限。
     *
     * S 次**均匀**抽样对大小 N 的宇宙，其期望覆盖（distinct）为 N·(1-(1-1/N)^S)。
     * 取期望的 60% 作下限：既远高于采样噪声（避免 S 与 N 同量级时的假失败，如
     * Linux glRender N=25、S=80 → 期望 24，实际常出 23），又能证明「未塌缩」。
     * 再以宇宙上限 N 与通用阈值 ceil(S*0.3) 收敛，保持与其它字段一致的口径。
     */
    const coverageFloor = (N: number): number => {
      if (!Number.isFinite(N) || N <= 1) return 1
      const expected = N * (1 - Math.pow(1 - 1 / N, S))
      return Math.max(2, Math.min(N, Math.ceil(S * 0.3), Math.floor(expected * 0.6)))
    }
    const collected: Record<string, Record<string, any>[]> = {}
    log(`== D1：每 OS 纯随机抽样 S=${S}（os/version/kernel 全随机，不传任何自定义）==`)
    for (const os of OS_LIST) {
      const rows: Record<string, any>[] = []
      for (let i = 0; i < S; i++) {
        const ver = pick(OS_VERSIONS[os])
        const k = pick(KERNELS as readonly string[])
        const fp = await createOnce({ os, platformVersion: ver, kernel: k })
        rows.push(fp)
      }
      collected[os] = rows
    }

    // 全字段扫描：列出落库 fingerprint 的每一个 key 的 distinct 值 + 分类
    for (const os of OS_LIST) {
      const rows = collected[os]
      const keys = new Set<string>()
      rows.forEach((r) => Object.keys(r).forEach((k) => keys.add(k)))
      log(`\n-- ${os} 全字段 (S=${rows.length}) --`)
      const parts: string[] = []
      for (const key of Array.from(keys).sort()) {
        const vals = rows.map((r) => r[key])
        const d = new Set(vals.map((v) => JSON.stringify(v ?? null))).size
        let kind = 'DIVERSE'
        if (ENABLE_FLAGS.has(key)) kind = 'ENABLE_FLAG'
        else if (DESIGN_CONSTANT.has(key)) kind = 'DESIGN_CONSTANT'
        else if (DESKTOP_FLAW.has(key) && isDesktop(os)) kind = 'DESKTOP_FLAW'
        else if (DIVERSITY_CRITICAL.has(key)) kind = 'CRITICAL'
        parts.push(`${key}=${d}[${kind}]`)
      }
      log(parts.join('  '))
    }

    // 下限断言（防回归）：一致性修复不应让任何维度退化成单值。
    for (const os of OS_LIST) {
      const rows = collected[os]
      const macs = rows.map((r) => String(r.macAddress))
      if (new Set(macs).size !== macs.length) log(`${os} mac 非唯一！`)
      expect(new Set(macs).size === macs.length).toBe(true)
      // 多样性关键字段（桌面塌缩字段除外）。下限按字段宇宙分档：
      // - kernel 上限14、platformVersion 每 OS 上限 1~9 → min(宇宙上限, ceil(S*0.3))，防过断言
      // - glVendor/gpuVendor/gpuArch/cpu/ram 有界（厂商/架构/核数/RAM 档数少）→ ≥2，守卫不退化成单一值
      // - glRender render 串候选集大 → ceil(S*0.3)；iOS GPU 生物单一 → 1
      // - 其余大宇宙字段（UA/fonts/deviceName/seed/macAddress/mobileDeviceName/移动 resolution）→ ceil(S*0.3)
      const floorFor = (key: string): number => {
        if (key === 'kernel') return Math.min((ALLOWED_KERNELS as readonly string[]).length, Math.ceil(S * 0.3))
        if (key === 'platformVersion') return Math.min(OS_VERSIONS[os].length, Math.ceil(S * 0.3))
        if (['glVendor', 'gpuVendor', 'gpuArch'].includes(key)) return os === 'iOS' ? 1 : 2
        if (key === 'cpu' || key === 'ram' || key === 'resolution') return 2
        if (key === 'glRender') {
          if (os === 'iOS') return 1
          if (os === 'Android') return 2
          return coverageFloor(GPU_RENDER_UNIVERSE[os] ?? S)
        }
        return Math.ceil(S * 0.3)
      }
      for (const key of DIVERSITY_CRITICAL) {
        if (DESKTOP_FLAW.has(key) && isDesktop(os)) continue
        if (key === 'mobileDeviceName' && isDesktop(os)) continue
        const d = new Set(rows.map((r) => JSON.stringify(r[key] ?? null))).size
        const floor = floorFor(key)
        if (d < floor) log(`!! ${os}.${key} 多样性塌缩 (distinct=${d} < floor=${floor})`)
        expect(d).toBeGreaterThanOrEqual(floor)
      }
      // 桌面塌缩字段单独记录（既有，非本轮引入）
      if (isDesktop(os)) {
        const resD = new Set(rows.map((r) => JSON.stringify(r.resolution ?? null))).size
        const wwD = new Set(rows.map((r) => JSON.stringify(r.windowWidth ?? null))).size
        const whD = new Set(rows.map((r) => JSON.stringify(r.windowHeight ?? null))).size
        const dprD = new Set(rows.map((r) => JSON.stringify(r.devicePixelRatio ?? null))).size
        log(`${os} 桌面塌缩字段：resolution=${resD} windowWidth=${wwD} windowHeight=${whD} dpr=${dprD}`)
      }
    }
    log('D1 全字段扫描 + 关键维度下限断言通过 ✓（桌面 resolution/window/dpr 塌缩为既有行为，已单独标记）')
  }, 1800000)

  afterAll(() => {
    try {
      fs.mkdirSync('.workbuddy/new-devices', { recursive: true })
      fs.writeFileSync('.workbuddy/new-devices/fingerprint-diversity.txt', out.join('\n') + '\n', 'utf-8')
      // eslint-disable-next-line no-console
      console.log('DIVERSITY_OUT=.workbuddy/new-devices/fingerprint-diversity.txt')
    } catch (e) {
      // eslint-disable-next-line no-console
      console.log('write failed', e)
    }
  })
})
