/**
 * 纯函数穷举网格：不同 OS × 不同内核 × 不同系统版本
 *
 * 不依赖 HTTP，直接调用 create 路径真实使用的纯函数：
 *   - generateRandomUA（main 侧 constant，UA 生成）
 *   - getRandomDevice（移动机型抽样，受版本约束）
 *   - getGpuPoolForOS（共享层 GPU 池）
 *   - isMobileVersionSupported（机型↔版本兼容，A1 修复点）
 *
 * 逐组合断言：
 *   1. UA 内核版本 == 请求内核（Chrome/${k} / CriOS/${k}）
 *   2. UA 平台 token 与 OS 一致（Windows NT / Macintosh / X11;Linux / Android / iPhone）
 *   3. macOS UA 冻结为 Mac OS X 10_15_7（Chrome 全版本策略）
 *   4. 移动：抽到的机型支持请求的系统版本（A1 回归）
 *
 * 运行：
 *   node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.os-kernel-grid.config.js
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
import { generateRandomUA, getRandomDevice } from '../../src/main/server/constant'
import { getGpuPoolForOS } from '../../src/shared/gpu-profile'
import { isMobileVersionSupported } from '../../src/shared/mobile-version'
import { ALLOWED_KERNELS } from '../../src/main/server/constants/kernel'

const KERNELS = ALLOWED_KERNELS as readonly string[]

// 桌面 UA 忽略 platformVersion，仅取代表版本；移动穷举真实版本
const DESKTOP_VERSION: Record<string, string> = {
  Windows: '11.0.0',
  macOS: '26.1',
  Linux: 'ALL'
}
const MOBILE_VERSIONS: Record<string, string[]> = {
  Android: ['9.0.0', '10.0.0', '11.0.0', '12.0.0', '13.0.0', '14.0.0', '15.0.0', '16.0.0'],
  iOS: ['11.0.0', '12.0.0', '13.0.0', '14.0.0', '15.0.0', '16.0.0', '17.0.0', '18.0.0', '26.0.0']
}

const out: string[] = []
const log = (s = ''): void => {
  out.push(s)
  // eslint-disable-next-line no-console
  console.log(s)
}

const expectUA = (ua: string, os: string, kernel: string): void => {
  if (os === 'iOS') {
    expect(ua).toContain(`CriOS/${kernel}.0.`)
    expect(ua).toContain('iPhone')
    expect(ua).toContain('CPU iPhone OS')
  } else {
    expect(ua).toContain(`Chrome/${kernel}.0.`)
    if (os === 'Windows') expect(ua).toContain('Windows NT 10.0')
    if (os === 'macOS') {
      expect(ua).toContain('Macintosh')
      expect(ua).toContain('Mac OS X 10_15_7') // 冻结策略
    }
    if (os === 'Linux') expect(ua).toContain('X11; Linux x86_64')
    if (os === 'Android') {
      expect(ua).toContain('Android')
      expect(ua).toContain('Mobile Safari')
    }
  }
}

describe('纯函数网格：OS × 内核 × 版本', () => {
  test('桌面 OS × 全部内核：UA 内核版本与平台 token 正确', () => {
    log('== 桌面：Windows/macOS/Linux × 14 内核 ==')
    let n = 0
    for (const os of ['Windows', 'macOS', 'Linux'] as const) {
      const ver = DESKTOP_VERSION[os]
      for (const k of KERNELS) {
        const ua = generateRandomUA(k, os, ver)
        expectUA(ua, os, k)
        n++
      }
    }
    log(`桌面 ${n} 组合：UA 内核==请求内核 & 平台 token 正确 ✓`)
    expect(n).toBe(3 * KERNELS.length)
  })

  test('移动 OS × 版本 × 全部内核：UA 内核落地 + 机型与版本兼容（A1）', () => {
    log('== 移动：Android/iOS × 版本 × 14 内核 ==')
    let n = 0
    let compat = 0
    for (const os of ['Android', 'iOS'] as const) {
      for (const ver of MOBILE_VERSIONS[os]) {
        for (const k of KERNELS) {
          const device = getRandomDevice(os, ver)
          expect(device).toBeTruthy()
          const devName = (device as any)?.name as string
          // A1：抽到的机型必须支持该版本
          expect(isMobileVersionSupported(devName, os, ver)).toBe(true)
          compat++
          const ua = generateRandomUA(k, os, ver, device)
          expectUA(ua, os, k)
          n++
        }
      }
    }
    log(`移动 ${n} 组合：UA 内核落地 ✓；机型×版本兼容 ${compat}/${compat} ✓`)
    expect(n).toBe((MOBILE_VERSIONS.Android.length + MOBILE_VERSIONS.iOS.length) * KERNELS.length)
  })

  test('GPU 池按 OS 隔离（结构）：每 OS 非空，Windows/macOS 互不泄漏 vendor', () => {
    log('== GPU 池按 OS 隔离 ==')
    const pools: Record<string, ReturnType<typeof getGpuPoolForOS>> = {}
    for (const os of ['Windows', 'macOS', 'Linux', 'Android', 'iOS']) {
      pools[os] = getGpuPoolForOS(os)
      expect(pools[os].length).toBeGreaterThan(0)
    }
    const winV = new Set(pools.Windows.map((g) => g.glVendor).filter(Boolean))
    const macV = new Set(pools.macOS.map((g) => g.glVendor).filter(Boolean))
    const winOnly = [...winV].filter((v) => !macV.has(v))
    const macOnly = [...macV].filter((v) => !winV.has(v))
    log(`Windows 专用 vendor=${JSON.stringify(winOnly)}`)
    log(`macOS 专用 vendor=${JSON.stringify(macOnly)}`)
    expect(winOnly.length).toBeGreaterThan(0)
    expect(macOnly.length).toBeGreaterThan(0)
  })

  afterAll(() => {
    try {
      const fs = require('fs')
      fs.mkdirSync('.workbuddy/new-devices', { recursive: true })
      fs.writeFileSync('.workbuddy/new-devices/os-kernel-grid.txt', out.join('\n') + '\n', 'utf-8')
      // eslint-disable-next-line no-console
      console.log('GRID_OUT=.workbuddy/new-devices/os-kernel-grid.txt')
    } catch (e) {
      // eslint-disable-next-line no-console
      console.log('write failed', e)
    }
  })
})
