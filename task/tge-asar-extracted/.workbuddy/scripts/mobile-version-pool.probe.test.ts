/**
 * 探针：移动端「机型 ↔ 系统版本」兼容性
 *
 * 目的：量化 renderer 侧（getRandomMobileDeviceForOS，纯按 os 过滤、无版本约束）
 * 与 main 侧（compatibleAndroidPool / compatibleIosPool，按 platformVersion 过滤）
 * 两条路径的机型池差异，确认「导入/界面选机型」是否会产出
 * 「Android 15 + MI 5」「iOS 26 + iPhone 6」这类真实世界不存在的组合。
 */
import deviceData from '../../src/shared/device-data.json'
import {
  isAndroidVersionSupported,
  canEmitAndroidVersionAtLeast,
  IOS_VERSION_MAP
} from '../../src/main/server/ua-data'

type Dev = { id: number; name: string; os: number; resolution: string }

const all = deviceData as unknown as Dev[]
const android = all.filter((d) => d.os === 3)
const ios = all.filter((d) => d.os === 4)

const lines: string[] = []
const w = (...a: unknown[]): void => {
  const s = a.map(String).join(' ')
  lines.push(s)
  // eslint-disable-next-line no-console
  console.log(s)
}

describe('mobile device ↔ platform version compatibility', () => {
  it('量化 renderer 池与 main 兼容池的差异', () => {
    w('=== 池规模 ===')
    w(`Android 全池（renderer 用的池）: ${android.length}`)
    w(`iOS 全池（renderer 用的池）: ${ios.length}`)

    // main 侧的 androidRandomPool：先过滤出"能产出 Android 10+"的机型
    const modern = android.filter((d) => canEmitAndroidVersionAtLeast(d.name, 10))
    w(`Android modern 池（main 侧 androidRandomPool，canEmit>=10）: ${modern.length}`)

    w('')
    w('=== Android：renderer 池 vs main 兼容池 ===')
    w('major | main兼容池 | renderer全池中"不支持该版本"的台数/占比')
    for (const major of [9, 10, 11, 12, 13, 14, 15, 16]) {
      const compatible = modern.filter((d) => isAndroidVersionSupported(d.name, major))
      const bad = android.filter((d) => !isAndroidVersionSupported(d.name, major))
      const pct = ((bad.length / android.length) * 100).toFixed(1)
      w(
        `${String(major).padStart(5)} | ${String(compatible.length).padStart(9)} | ${bad.length}/${android.length} = ${pct}%`
      )
    }

    w('')
    w('=== Android：典型老机型的支持区间（用点查询逐版探测）===')
    const samples = ['Xiaomi MI 5', 'Xiaomi MI 6', 'Redmi Note 4', 'Redmi Note 7', 'Samsung Galaxy S9+']
    for (const name of samples) {
      const supported: number[] = []
      for (let v = 5; v <= 16; v++) if (isAndroidVersionSupported(name, v)) supported.push(v)
      const inPool = android.some((d) => d.name === name)
      w(
        `${inPool ? '[在池中]' : '[不在池]'} ${name} → 支持 Android ${supported.length ? `${supported[0]}-${supported[supported.length - 1]}` : '无'}`
      )
    }

    w('')
    w('=== iOS：renderer 池 vs main 兼容池 ===')
    w('major | main兼容池 | renderer全池中"不支持该版本"的台数/占比')
    for (const major of ['15', '16', '17', '18', '26']) {
      const compatible = ios.filter((d) =>
        (IOS_VERSION_MAP[d.name] || []).some((v) => v.replace('iOS ', '').split('.')[0] === major)
      )
      const bad = ios.filter(
        (d) =>
          !(IOS_VERSION_MAP[d.name] || []).some(
            (v) => v.replace('iOS ', '').split('.')[0] === major
          )
      )
      const pct = ((bad.length / ios.length) * 100).toFixed(1)
      w(
        `${major.padStart(5)} | ${String(compatible.length).padStart(9)} | ${bad.length}/${ios.length} = ${pct}%`
      )
    }

    w('')
    w('=== iOS 26：真实支持 iOS 26 的机型名单（main 兼容池）===')
    const ios26 = ios.filter((d) =>
      (IOS_VERSION_MAP[d.name] || []).some((v) => v.replace('iOS ', '').split('.')[0] === '26')
    )
    w(ios26.map((d) => d.name).join(', ') || '(空)')

    w('')
    w('=== iOS：不支持 iOS 26 但仍在 renderer 池中的机型（会配出 iOS 26 + 老机）===')
    const iosBad26 = ios.filter(
      (d) =>
        !(IOS_VERSION_MAP[d.name] || []).some((v) => v.replace('iOS ', '').split('.')[0] === '26')
    )
    w(iosBad26.map((d) => d.name).join(', ') || '(空)')

    // 落盘
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const fs = require('fs') as typeof import('fs')
      fs.writeFileSync('.workbuddy/new-devices/mobile-version-pool.txt', lines.join('\n') + '\n', {
        encoding: 'utf-8'
      })
    } catch (e) {
      // eslint-disable-next-line no-console
      console.log('write failed', e)
    }
  })
})
