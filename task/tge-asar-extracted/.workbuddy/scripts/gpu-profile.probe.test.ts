/**
 * gpu-profile.ts 验证探针
 *
 * 目的：在接入调用点之前，先确认
 *   1. 统一后的各平台池大小与既有实现一致（windows 2696 / macos 108 / linux 25 / android 143 / ios 1）
 *   2. Android 机型规则覆盖率与命中后子集大小（≥2 契约）
 *   3. 旗舰机型的子集里不再出现年代荒谬的 GPU（如 Adreno 302 / SwiftShader / Mali-T880）
 *
 * 运行：node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.probe.config.js
 */
import { getGpuPoolForOS, getGpuCandidatesForDevice } from '../../src/shared/gpu-profile'
import devices from '../../src/shared/device-data.json'

type Dev = { name: string; os: number }
const ANDROID = (devices as Dev[]).filter((d) => d.os === 3)

const SAMPLE_DEVICES = [
  'Samsung SM-S942B', // Galaxy S26（Exynos 2600 / Xclipse 960）
  'Samsung Galaxy S26 Ultra', // 三星产品名命名的同一代机型
  'Samsung SM-S928B', // Galaxy S24 Ultra
  'Samsung SM-S901B', // Galaxy S22
  'Samsung SM-A155F', // Galaxy A15（中端）
  'Google Pixel 10', // Tensor G5
  'Google Pixel 9', // Tensor G4
  'Xiaomi 17 Pro Max',
  'Redmi K80',
  'Redmi Note 13',
  'vivo X300',
  'OPPO Find X9',
  'iQOO 13',
  'Honor Magic8 Pro',
  'BLU G91 Pro' // 未命中任何规则的品牌（入门档兜底）
]

/** 明确「不该出现在新旗舰身上」的 GPU 关键词（年代/形态荒谬） */
const ABSURD = [
  'Adreno (TM) 302',
  'Adreno (TM) 330',
  'Adreno (TM) 405',
  'SwiftShader',
  'Mali-T880',
  'Mali-T720',
  'Mali-400'
]

describe('gpu-profile：OS 池', () => {
  it('各平台池大小', () => {
    const sizes = {
      windows: getGpuPoolForOS('Windows').length,
      macos: getGpuPoolForOS('macOS').length,
      linux: getGpuPoolForOS('Linux').length,
      android: getGpuPoolForOS('Android').length,
      android_lower: getGpuPoolForOS('android').length,
      android_mac_alias: getGpuPoolForOS('Mac OS').length,
      ios: getGpuPoolForOS('iOS').length
    }
    console.log('[pool sizes]', sizes)
    expect(sizes.windows).toBe(2696)
    expect(sizes.macos).toBe(108)
    expect(sizes.linux).toBe(25)
    expect(sizes.android).toBe(143)
    expect(sizes.android_lower).toBe(143)
    expect(sizes.android_mac_alias).toBe(108)
    expect(sizes.ios).toBe(1)
  })

  it('Android 池 = 143 条，含 glVendor=Google Inc. 的 3 条（修掉预览路径 140 的漏项）', () => {
    const pool = getGpuPoolForOS('Android')
    const google = pool.filter((g) => g.glVendor === 'Google Inc.')
    console.log('[android google inc]', google.map((g) => g.glRender))
    expect(google.length).toBe(3)
  })
})

describe('gpu-profile：机型配对', () => {
  it('样本机型的子集大小与内容', () => {
    for (const name of SAMPLE_DEVICES) {
      const sub = getGpuCandidatesForDevice('Android', name)
      const hit = sub.length < 143
      const absurd = sub.filter((g) => ABSURD.some((k) => g.glRender.includes(k)))
      console.log(
        `[${name}] size=${sub.length} ${hit ? 'narrowed' : 'FULL-POOL'} absurd=${absurd.length}`,
        sub
          .slice(0, 6)
          .map((g) => g.glRender)
          .join(' | ')
      )
    }
  })

  it('旗舰机型子集内不含年代荒谬的 GPU', () => {
    const flagship = [
      'Samsung SM-S942B',
      'Samsung SM-S928B',
      'Google Pixel 10',
      'Xiaomi 17 Pro Max',
      'Redmi K80',
      'vivo X300',
      'OPPO Find X9',
      'iQOO 13',
      'Honor Magic8 Pro'
    ]
    for (const name of flagship) {
      const sub = getGpuCandidatesForDevice('Android', name)
      const absurd = sub.filter((g) => ABSURD.some((k) => g.glRender.includes(k)))
      expect({ name, absurd: absurd.map((g) => g.glRender) }).toEqual({ name, absurd: [] })
      expect(sub.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('契约：任何 (android 机型) 组合子集都 ≥2 且 ⊂ 全池', () => {
    const full = getGpuPoolForOS('Android')
    const fullSet = new Set(full.map((g) => g.glRender))
    let narrowed = 0
    const sizeHist = new Map<number, number>()
    for (const d of ANDROID) {
      const sub = getGpuCandidatesForDevice('Android', d.name)
      if (sub.length < full.length) narrowed++
      const bad = sub.filter((g) => !fullSet.has(g.glRender))
      if (bad.length) throw new Error(`${d.name} 子集越出全池: ${bad.map((g) => g.glRender)}`)
      if (sub.length < 2) throw new Error(`${d.name} 子集不足 2 项: ${sub.length}`)
      sizeHist.set(sub.length, (sizeHist.get(sub.length) ?? 0) + 1)
    }
    console.log(
      `[coverage] ${ANDROID.length} 台机型中命中规则 ${narrowed} 台 (${((narrowed / ANDROID.length) * 100).toFixed(1)}%)`
    )
    console.log(
      '[子集大小分布]',
      [...sizeHist.entries()].sort((a, b) => a[0] - b[0]).map(([k, v]) => `${k}条:${v}台`).join('  ')
    )
  })

  it('未命中规则的品牌走入门档，不含 2024+ 旗舰 GPU', () => {
    const sub = getGpuCandidatesForDevice('Android', 'BLU G91 Pro')
    console.log(
      '[entry fallback]',
      sub.length,
      sub.map((g) => g.glRender).join(' | ')
    )
    expect(sub.some((g) => g.glRender.includes('Adreno (TM) 84'))).toBe(false)
  })

  it('机型为空 / 非 Android 时退回 OS 全池', () => {
    expect(getGpuCandidatesForDevice('Android', '').length).toBe(143)
    expect(getGpuCandidatesForDevice('Android').length).toBe(143)
    expect(getGpuCandidatesForDevice('Windows', 'Samsung SM-S942B').length).toBe(2696)
    expect(getGpuCandidatesForDevice('iOS', 'iPhone 17 Pro Max').length).toBe(1)
  })

  it('默认档（未命中任何规则）机型分布 —— 用于发现漏配的旗舰线', () => {
    const defKey = getGpuCandidatesForDevice('Android', '__no_such_device__')
      .map((g) => g.glRender)
      .sort()
      .join('|')
    const byBrand = new Map<string, string[]>()
    for (const d of ANDROID) {
      const sub = getGpuCandidatesForDevice('Android', d.name)
      if (sub.map((g) => g.glRender).sort().join('|') !== defKey) continue
      const brand = d.name.split(' ')[0]
      const list = byBrand.get(brand) ?? []
      list.push(d.name)
      byBrand.set(brand, list)
    }
    const total = [...byBrand.values()].reduce((a, b) => a + b.length, 0)
    console.log(
      `[默认档机型] ${total} 台 / ${ANDROID.length}，品牌分布: ` +
        [...byBrand.entries()]
          .sort((a, b) => b[1].length - a[1].length)
          .map(([k, v]) => `${k}:${v.length}`)
          .join('  ')
    )
    const suspicious = [...byBrand.entries()]
      .flatMap(([, list]) => list)
      .filter((n) => /Galaxy (S|Z)|Magic|Find|X\d{2,3}|Pixel|\bK\d0|旗舰|Ultra|Pro Max/i.test(n))
    console.log('[默认档中的可疑旗舰]', suspicious.length, suspicious.slice(0, 30))
  })
})
