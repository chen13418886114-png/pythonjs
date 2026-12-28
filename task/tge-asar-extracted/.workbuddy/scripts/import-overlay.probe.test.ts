/**
 * 导入链路一致性探针（原始 bug 路径）—— 场景矩阵
 *
 * 复现「xlsx 导入后改操作系统」的各类场景，验证 importAndUpdateEnvsFromExcel 是否按新 OS
 * 重新派生 GPU / 分辨率 / 窗口 / 设备名 / 字体 / cpu / ram，从而保证 OS↔指纹同源。
 *
 * 判定口径（无歧义）：
 *   - GPU：结果四元组必须**属于目标 OS 的 GPU 池**（getGpuPoolForOS），而不是旧 OS 残留；
 *   - deviceName：必须命中目标 OS 的前缀（Windows DESKTOP|LAPTOP|WORKSTATION|PC，
 *     macOS MacBook-Pro|MacBook-Air|iMac|Mac-mini|Mac-Studio）；
 *   - fonts：每一个 token 必须属于 getFontsForOS(新 OS) 的集合；
 *   - resolution / window：window ≤ resolution（窗口在屏幕内）；
 *   - 同 OS 导入：GPU / 分辨率 / 设备名 / 字体必须**原样不动**（回归守卫）。
 *
 * 方法：mock 三个 Repository + 重型依赖，实例化 EnvService，用 ExcelJS 构造 xlsx 调真实导入方法，
 * 捕获 save 的落库 fingerprint。
 */
import * as ExcelJS from 'exceljs'

/* eslint-disable @typescript-eslint/no-explicit-any */

const WIN_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
const MAC_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
const ANDROID_UA =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'

const WIN_FP: Record<string, any> = {
  os: 'Windows',
  platformVersion: '11',
  kernel: '131',
  userAgent: WIN_UA,
  glVendor: 'Google Inc. (Intel)',
  gpuVendor: 'Intel',
  glRender:
    'ANGLE (Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0, D3D11)',
  gpuArch: 'turing',
  resolution: '1920x1080',
  windowWidth: 1700,
  windowHeight: 950,
  devicePixelRatio: 1,
  fonts: 'Arial,Calibri,Segoe UI',
  deviceName: 'DESKTOP-WIN01',
  macAddress: 'AA:BB:CC:00:11:22',
  cpu: 8,
  ram: 16
}

const MAC_FP: Record<string, any> = {
  os: 'macOS',
  platformVersion: '14.7.2',
  kernel: '131',
  userAgent: MAC_UA,
  glVendor: 'Apple',
  gpuVendor: 'apple',
  glRender: 'Apple, ANGLE Metal Renderer: Apple M3, Unspecified Version',
  gpuArch: 'apple-m',
  resolution: '2560x1440',
  windowWidth: 1900,
  windowHeight: 1100,
  devicePixelRatio: 2,
  fonts: 'Helvetica,Menlo',
  deviceName: 'MacBook-Pro-A1B2',
  macAddress: '11:22:33:44:55:66',
  cpu: 10,
  ram: 16
}

const ANDROID_FP: Record<string, any> = {
  os: 'Android',
  platformVersion: '13.0.0',
  kernel: '131',
  userAgent: ANDROID_UA,
  glVendor: 'Qualcomm',
  gpuVendor: 'Qualcomm',
  glRender: 'Adreno (TM) 740',
  gpuArch: 'adreno-7xx',
  mobileDeviceName: 'Google Pixel 7',
  mobileDeviceId: 100,
  resolution: '1080x2400',
  windowWidth: 1080,
  windowHeight: 2400,
  devicePixelRatio: 2.6,
  fonts: 'Roboto,Noto Sans',
  deviceName: 'Google Pixel 7',
  macAddress: '77:88:99:AA:BB:CC',
  cpu: 8,
  ram: 8
}

/** 由测试在每次场景前写入；mock 的 findOneBy 读取它 */
let mockCurrentFp: Record<string, any> = { ...WIN_FP }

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
jest.mock('../../src/main/private/database/connection', () => ({
  getDatabase: (): any => ({}),
  transaction: async (fn: any) => fn()
}))
jest.mock('../../src/main/utils/utils', () => ({
  getStore: (): any => ({
    get: (): undefined => undefined,
    has: (): boolean => false,
    set: (): void => undefined
  }),
  getLocalNetWorkAddress: (): string => '127.0.0.1',
  getErrorMessage: (e: unknown): string => (e instanceof Error ? e.message : String(e))
}))
jest.mock('../../src/main/private/utils/response.util', () => ({
  ResponseUtil: {
    badRequest: (m: string): never => {
      throw new Error(m)
    }
  }
}))
jest.mock('../../src/main/private/common/logger/app-logger.service', () => ({
  AppLoggerService: class {
    info(): void {}
    debug(): void {}
    warn(): void {}
    error(): void {}
  }
}))
jest.mock('../../src/main/private/common/crypto.service', () => ({
  CryptoService: class {
    encrypt(s: string): string {
      return `enc:${s}`
    }
    decrypt(s: string): string {
      return s.startsWith('enc:') ? s.slice(4) : s
    }
  }
}))
jest.mock('../../src/main/private/services/user.service', () => ({ UserService: class {} }))
jest.mock('../../src/main/private/services/team.service', () => ({ TeamService: class {} }))
jest.mock('../../src/main/private/services/cache.service', () => ({ CacheService: class {} }))
jest.mock('../../src/main/private/services/cloud-api.service', () => ({
  CloudApiService: class {}
}))
jest.mock('../../src/main/private/repositories/env.repository', () => {
  class EnvRepository {
    findOneBy(where: any): any {
      return {
        id: where?.id ?? 'EV1',
        fingerprint: JSON.parse(JSON.stringify(mockCurrentFp)),
        teamId: 't1',
        proxyId: null
      }
    }
    merge(existing: any, update: any): any {
      return { ...existing, ...update }
    }
    save(entity: any): any {
      ;((globalThis as any).__importCaptured ||= []).push(entity)
      return entity
    }
  }
  return { EnvRepository }
})
jest.mock('../../src/main/private/repositories/proxy.repository', () => ({
  ProxyRepository: class {
    create(): any {
      return { id: 'P1' }
    }
    findOne(): any {
      return undefined
    }
    getMaxUserIndex(): number {
      return 0
    }
    update(): void {}
  }
}))
jest.mock('../../src/main/private/repositories/group.repository', () => ({
  GroupRepository: class {
    findOne(): any {
      return undefined
    }
    create(): any {
      return { id: 'G1' }
    }
    update(): void {}
  }
}))

jest.setTimeout(1800000)

import { EnvService } from '../../src/main/private/services/env.service'
// 与落库路径同一份池定义，用于「GPU 属于新 OS 池」的无歧义断言
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { getGpuPoolForOS } = require('../../src/shared/gpu-profile') as {
  getGpuPoolForOS: (os?: string) => Array<{
    glVendor: string
    glRender: string
    gpuVendor: string
    gpuArch: string
  }>
}
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { getFontsForOS } = require('../../src/main/server/constant') as {
  getFontsForOS: (os?: string) => string[]
}

const DEVICE_NAME_PREFIX: Record<string, RegExp> = {
  Windows: /^(DESKTOP|LAPTOP|WORKSTATION|PC)-/,
  macOS: /^(MacBook-Pro|MacBook-Air|iMac|Mac-mini|Mac-Studio)-/,
  Linux: /^(ubuntu|debian|fedora|archlinux|linux)-/
}

type Scenario = {
  name: string
  existing: Record<string, any>
  headers: string[]
  cells: Array<string | number>
  outOs: string
  /** 期望落库 userAgent（可选：用于「自定义 UA 必须保留」） */
  expectUserAgent?: string
  /** 是否为「同 OS 导入」回归守卫（字段必须原样不动） */
  sameOsNoop?: boolean
}

const SCENARIOS: Scenario[] = [
  {
    name: 'S1 win→macOS（原始 bug 场景）',
    existing: WIN_FP,
    headers: ['ID', '操作系统', '系统版本', 'User-Agent'],
    cells: ['EV1', 'macOS', 14, MAC_UA],
    outOs: 'macOS'
  },
  {
    name: 'S2 macOS→Windows（反向）',
    existing: MAC_FP,
    headers: ['ID', '操作系统', '系统版本', 'User-Agent'],
    cells: ['EV1', 'Windows', 11, WIN_UA],
    outOs: 'Windows'
  },
  {
    name: 'S3 Windows→Android（桌面→移动）',
    existing: WIN_FP,
    headers: ['ID', '操作系统', '系统版本', 'User-Agent'],
    cells: ['EV1', 'Android', 13, ANDROID_UA],
    outOs: 'Android'
  },
  {
    name: 'S4 Android→macOS（移动→桌面）',
    existing: ANDROID_FP,
    headers: ['ID', '操作系统', '系统版本', 'User-Agent'],
    cells: ['EV1', 'macOS', 14, MAC_UA],
    outOs: 'macOS'
  },
  {
    name: 'S5 Windows→Windows（同 OS，不得改动指纹）',
    existing: WIN_FP,
    headers: ['ID', '操作系统', '系统版本', 'User-Agent'],
    cells: ['EV1', 'Windows', 11, WIN_UA],
    outOs: 'Windows',
    sameOsNoop: true
  },
  {
    name: 'S6 win→macOS + 自定义 UA（UA 必须保留）',
    existing: WIN_FP,
    headers: ['ID', '操作系统', '系统版本', 'User-Agent'],
    cells: [
      'EV1',
      'macOS',
      15,
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36'
    ],
    outOs: 'macOS',
    expectUserAgent:
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36'
  }
]

describe('import overlay OS consistency (matrix)', () => {
  it('导入改 OS 后指纹按新 OS 重派生；同 OS 导入不动指纹', async () => {
    const logger = { info() {}, debug() {}, warn() {}, error() {} }
    const crypto = { encrypt: (s: string): string => s, decrypt: (s: string): string => s }
    const svc = new EnvService({} as any, {} as any, logger as any, crypto as any, {} as any, {} as any)

    const report: Record<string, any> = {}
    const failures: string[] = []

    const check = (cond: boolean, msg: string): void => {
      if (!cond) failures.push(msg)
    }

    for (const sc of SCENARIOS) {
      mockCurrentFp = JSON.parse(JSON.stringify(sc.existing))
      ;(globalThis as any).__importCaptured = []

      const wb = new ExcelJS.Workbook()
      const ws = wb.addWorksheet('Sheet1')
      ws.addRow(sc.headers)
      ws.addRow(sc.cells)
      const buf = (await wb.xlsx.writeBuffer()) as Buffer

      const result = await svc.importAndUpdateEnvsFromExcel(buf as any)
      const captured = (globalThis as any).__importCaptured as any[]
      const fp = captured[0]?.fingerprint ?? {}

      const pool = getGpuPoolForOS(sc.outOs)
      const gpuInPool = pool.some(
        (g) =>
          g.glVendor === fp.glVendor &&
          g.glRender === fp.glRender &&
          g.gpuVendor === fp.gpuVendor &&
          g.gpuArch === fp.gpuArch
      )
      const fontSet = new Set(getFontsForOS(sc.outOs))
      const fontTokens = String(fp.fonts ?? '')
        .split(',')
        .map((s: string) => s.trim())
        .filter(Boolean)
      const fontsAllInPool = fontTokens.length > 0 && fontTokens.every((t: string) => fontSet.has(t))

      const [rw] = String(fp.resolution ?? '').split('x').map(Number)
      const windowWithinScreen = Number(fp.windowWidth) <= rw

      const prefixRe = DEVICE_NAME_PREFIX[sc.outOs]
      const deviceNameOk = prefixRe ? prefixRe.test(String(fp.deviceName ?? '')) : true

      const rec: Record<string, any> = {
        updatedCount: result.updatedCount,
        os: fp.os,
        platformVersion: fp.platformVersion,
        glVendor: fp.glVendor,
        gpuVendor: fp.gpuVendor,
        glRender: fp.glRender,
        gpuInPool,
        resolution: fp.resolution,
        windowWidth: fp.windowWidth,
        windowHeight: fp.windowHeight,
        windowWithinScreen,
        deviceName: fp.deviceName,
        deviceNameOk,
        mobileDeviceName: fp.mobileDeviceName,
        fonts: fp.fonts,
        fontsAllInPool,
        cpu: fp.cpu,
        ram: fp.ram,
        userAgent: String(fp.userAgent ?? '').slice(0, 60)
      }
      report[sc.name] = rec

      check(result.updatedCount === 1, `${sc.name}: updatedCount=${result.updatedCount}`)
      check(fp.os === sc.outOs, `${sc.name}: os=${fp.os} 期望 ${sc.outOs}`)

      if (sc.sameOsNoop) {
        // 同 OS 导入：OS 敏感字段必须原样不动（不得误重派生）
        check(fp.glVendor === sc.existing.glVendor, `${sc.name}: glVendor 被误改 ${fp.glVendor}`)
        check(fp.gpuVendor === sc.existing.gpuVendor, `${sc.name}: gpuVendor 被误改 ${fp.gpuVendor}`)
        check(fp.resolution === sc.existing.resolution, `${sc.name}: resolution 被误改 ${fp.resolution}`)
        check(fp.deviceName === sc.existing.deviceName, `${sc.name}: deviceName 被误改 ${fp.deviceName}`)
        check(fp.fonts === sc.existing.fonts, `${sc.name}: fonts 被误改 ${fp.fonts}`)
        check(fp.cpu === sc.existing.cpu, `${sc.name}: cpu 被误改 ${fp.cpu}`)
        check(fp.ram === sc.existing.ram, `${sc.name}: ram 被误改 ${fp.ram}`)
        rec.noopPreserved = true
      } else {
        check(gpuInPool, `${sc.name}: GPU 不在 ${sc.outOs} 池内 -> ${fp.glVendor}/${fp.glRender}`)
        check(fontsAllInPool, `${sc.name}: fonts 含非 ${sc.outOs} 字体 -> ${fp.fonts}`)
        if (prefixRe) {
          check(deviceNameOk, `${sc.name}: deviceName 前缀不符 ${sc.outOs} -> ${fp.deviceName}`)
        }
        check(windowWithinScreen, `${sc.name}: window ${fp.windowWidth} > resolution ${fp.resolution}`)
        if (sc.outOs === 'Android' || sc.outOs === 'iOS') {
          check(!!fp.mobileDeviceName, `${sc.name}: 移动端应有机型名，实际 ${fp.mobileDeviceName}`)
        } else {
          check(!fp.mobileDeviceName, `${sc.name}: 桌面端不应残留机型名 ${fp.mobileDeviceName}`)
        }
      }

      if (sc.expectUserAgent) {
        check(
          fp.userAgent === sc.expectUserAgent,
          `${sc.name}: 自定义 UA 未保留 -> ${String(fp.userAgent).slice(0, 50)}`
        )
      }

      console.log(
        `[${sc.name}] os=${fp.os} gpuInPool=${gpuInPool} deviceName=${fp.deviceName} ` +
          `res=${fp.resolution} win=${fp.windowWidth}x${fp.windowHeight} fontsOk=${fontsAllInPool} ` +
          `mobile=${fp.mobileDeviceName ?? '-'}`
      )
    }

    const fs = require('fs')
    report.__failures = failures
    report.__passed = failures.length === 0
    fs.writeFileSync(
      process.env.IMPORT_OUT ?? '.workbuddy/new-devices/import-overlay.json',
      JSON.stringify(report, null, 2)
    )

    if (failures.length > 0) {
      console.log('IMPORT_MATRIX_FAILURES:\n - ' + failures.join('\n - '))
    }
    console.log('IMPORT_MATRIX_PASSED=', failures.length === 0, 'scenarios=', SCENARIOS.length)
    expect(failures).toEqual([])
  })
})
