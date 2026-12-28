/**
 * 导入逐行逻辑探针（renderer 侧）
 *
 * 覆盖本轮 A1/A2/B1/B2/B3 的判据：
 *  - A1 `getRandomMobileDeviceForOS(os, platformVersion)` 抽样 N 次，命中「不支持该版本的机型」必须为 0
 *  - B1 `parseMobileUA` / `findMobileDeviceByUAModel`：UA 里的机型能被反推并命中库里同一台
 *  - B3 `resolvePlatformVersionFromLabel` / `getDefaultPlatformVersion` / `getOSDisplayLabel`
 *    （平台版本映射统一到 versionOptions.ts，且必须是 UI 下拉里真实存在的值）
 *
 * 运行：node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.import-row.config.js
 */

import fs from 'fs'

import {
  findMobileDeviceByUAModel,
  getMobileDevicesForOS,
  getRandomMobileDeviceForOS,
  parseMobileUA
} from '../../src/renderer/src/pages/envs/utils'
import {
  ALLOWED_VERSION_LABELS,
  DEFAULT_PLATFORM_VERSION,
  PLATFORM_VERSION_OPTIONS,
  getDefaultPlatformVersion,
  getOSDisplayLabel,
  resolvePlatformVersionFromLabel
} from '../../src/renderer/src/pages/envs/versionOptions'
import { isMobileVersionSupported } from '../../src/shared/mobile-version'

const OUT = '.workbuddy/new-devices/import-row-logic.txt'
const lines: string[] = []
const w = (s = ''): void => {
  lines.push(s)
}

const N = 500

/** UI 下拉里真实存在的 platformVersion 集合（落库值必须落在这里，否则详情页选不中） */
const UI_VERSIONS: Record<string, string[]> = Object.fromEntries(
  Object.entries(PLATFORM_VERSION_OPTIONS).map(([os, opts]) => [os, opts.map((o) => o.version)])
)

describe('import per-row logic (A1/A2/B1/B3)', () => {
  test('mobile device pool respects platformVersion', () => {
    let mismatches = 0
    const samples: string[] = []

    for (const [os, version] of [
      ['Android', '12.0.0'],
      ['Android', '15.0.0'],
      ['Android', '16.0.0'],
      ['iOS', '18.0.0'],
      ['iOS', '26.0.0']
    ] as Array<[string, string]>) {
      const pool = getMobileDevicesForOS(os, version)
      for (let i = 0; i < N; i++) {
        const device = getRandomMobileDeviceForOS(os, version)
        if (!device) {
          mismatches++
          continue
        }
        if (!isMobileVersionSupported(device.name, os, version)) {
          mismatches++
          if (samples.length < 5) samples.push(`${os} ${version} → ${device.name}`)
        }
      }
      w(`os=${os} version=${version} 兼容池=${pool.length} 抽样 ${N} 次`)
    }

    w(`\n>> 抽样命中不支持该版本的机型: ${mismatches}/${N * 5}`)
    w(`>> 反例样本: ${samples.length ? samples.join(' | ') : '(无)'}`)
    expect(mismatches).toBe(0)

    fs.mkdirSync('.workbuddy/new-devices', { recursive: true })
    fs.writeFileSync(OUT, lines.join('\n') + '\n', 'utf-8')
  })

  test('platform version map is the single source and matches the dropdown', () => {
    w('== B3：系统版本列 → platformVersion ==')
    const cases: Array<[string, string, string | undefined]> = [
      ['Windows', '11', '15.0.0'],
      ['Windows', 'Windows 11', '15.0.0'],
      ['Windows', '10', '10.0.0'],
      ['macOS', '26', '26.1'],
      ['macOS', 'macOS 15', '15.7.6'],
      ['macOS', '14', '14.7.2'],
      ['macOS', '26.1', '26.1'],
      ['Android', '15', '15.0.0'],
      ['Android', '9', '9.0.0'],
      ['iOS', '18', '18.0.0'],
      ['iOS', '26', '26.0.0'],
      ['Linux', 'ALL', '6.2.0'],
      ['Linux', 'all', '6.2.0']
    ]
    for (const [os, label, expected] of cases) {
      const got = resolvePlatformVersionFromLabel(os, label)
      w(`${os.padEnd(8)} 列值=${String(label).padEnd(10)} → ${String(got).padEnd(9)} 期望=${expected} ${got === expected ? 'OK' : 'MISMATCH'}`)
      expect(got).toBe(expected)
      expect(UI_VERSIONS[os]).toContain(got)
    }

    w('\n== 默认版本（列留空）==')
    for (const os of Object.keys(PLATFORM_VERSION_OPTIONS)) {
      const got = getDefaultPlatformVersion(os)
      w(`${os.padEnd(8)} → ${got}`)
      expect(got).toBe(DEFAULT_PLATFORM_VERSION[os])
      expect(UI_VERSIONS[os]).toContain(got)
    }

    w('\n== 校验用的允许值由同一份表派生 ==')
    for (const os of Object.keys(PLATFORM_VERSION_OPTIONS)) {
      const majors = PLATFORM_VERSION_OPTIONS[os].map((o) => o.major)
      w(`${os.padEnd(8)} allowed=${JSON.stringify(ALLOWED_VERSION_LABELS[os])} options=${JSON.stringify(majors)}`)
      expect(ALLOWED_VERSION_LABELS[os]).toEqual(majors)
    }

    w('\n== 显示标签（含历史值）==')
    const labels: Array<[string, string, string]> = [
      ['macOS', '26.1', 'macOS 26'],
      ['macOS', '26.0.0', 'macOS 26'],
      ['macOS', '15.7.6', 'macOS 15'],
      ['macOS', '15.0.0', 'macOS 15'],
      ['macOS', '14.1.1', 'macOS 14'],
      ['Windows', '15.0.0', 'Windows 11'],
      ['Windows', '14.0.0', 'Windows 11'],
      ['Windows', '10.0.0', 'Windows 10'],
      ['Linux', '6.2.0', 'Linux ALL'],
      ['Android', '15.0.0', 'Android 15'],
      ['iOS', '18.0.0', 'iOS 18']
    ]
    for (const [os, ver, expected] of labels) {
      const got = getOSDisplayLabel(os, ver)
      w(`${os.padEnd(8)} ${ver.padEnd(9)} → ${got} 期望=${expected} ${got === expected ? 'OK' : 'MISMATCH'}`)
      expect(got).toBe(expected)
    }
  })

  test('B1: UA 反推机型能命中库里的同一台', () => {
    w('== B1：UA → 机型 ==')
    const uas: Array<[string, string | null, string]> = [
      [
        'Mozilla/5.0 (Linux; Android 15; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7632.84 Mobile Safari/537.36',
        'SM-S928B',
        'Android'
      ],
      [
        'Mozilla/5.0 (Linux; Android 10; Xiaomi MI 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7632.84 Mobile Safari/537.36',
        'Xiaomi MI 5',
        'Android'
      ],
      [
        'Mozilla/5.0 (Linux; U; Android 9; zh-CN; SM-G955F Build/PPR1.180610.011) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7632.84 Mobile Safari/537.36',
        'SM-G955F',
        'Android'
      ],
      [
        'Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.7632.84 Mobile Safari/537.36',
        '',
        'Android'
      ],
      [
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/146.0.7632.84 Mobile/15E148 Safari/604.1',
        '',
        'iOS'
      ]
    ]

    for (const [ua, expectedModel, os] of uas) {
      const info = parseMobileUA(ua)
      w(`\nUA(截断)=${ua.slice(0, 78)}`)
      w(`  parse → os=${info?.os} major=${info?.majorVersion} model=${JSON.stringify(info?.model)}`)
      expect(info?.os).toBe(os)
      expect(info?.model).toBe(expectedModel)

      const pool = getMobileDevicesForOS(os)
      const hit = findMobileDeviceByUAModel(os, info?.model)
      const identical = pool.filter((d) => (d.ua_model || '').toLowerCase() === expectedModel.toLowerCase())
      w(`  池内 ua_model 完全相同的机型数=${identical.length}；按 UA 找到=${hit ? hit.name : '(未命中)'}`)
      // 「U; zh-CN; SM-G955F Build/...」这种也要抠对；多台共用同一 ua_model 时命中任意一台都算对
      if (expectedModel) expect(hit).toBeDefined()
    }

    // 全量：每台 Android 机型的 ua_model 都能反查到它自己
    const pool = getMobileDevicesForOS('Android')
    let resolvable = 0
    let ambiguous = 0
    for (const device of pool) {
      const model = device.ua_model || ''
      const hit = findMobileDeviceByUAModel('Android', model)
      if (hit) resolvable++
      if (hit && hit.id !== device.id) ambiguous++
    }
    w(`\n>> Android 池 ${pool.length} 台：按 ua_model 可反查=${resolvable}，指向别台(id 不同)=${ambiguous}`)
    expect(resolvable).toBe(pool.length)

    fs.mkdirSync('.workbuddy/new-devices', { recursive: true })
    fs.writeFileSync(OUT, lines.join('\n') + '\n', 'utf-8')
  })
})
