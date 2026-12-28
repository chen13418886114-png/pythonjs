import * as fs from 'fs'
import * as path from 'path'
import {
  isAndroidVersionSupported,
  canEmitAndroidVersionAtLeast
} from '../../src/main/server/ua-data'

const DATA = path.resolve(__dirname, '../../src/shared/device-data.json')

function rangeOf(name: string): [number, number] {
  let min = -1
  let max = -1
  for (let v = 8; v <= 18; v++) {
    if (isAndroidVersionSupported(name, v)) {
      if (min === -1) min = v
      max = v
    }
  }
  return [min, max]
}

const all = JSON.parse(fs.readFileSync(DATA, 'utf8')) as Array<{
  id: number
  name: string
  os: number
}>

test('probe: android version ranges (全量 + 抽样)', () => {
  const android = all.filter((d) => d.os === 3)
  const lines: string[] = []

  // 1) 抽样点检：曾经报错的机型 + 新旗舰
  const SAMPLES = [
    'Redmi K50',
    'Redmi K50 Pro',
    'Redmi K50 至尊版',
    'Redmi K60',
    'Redmi K60E',
    'Redmi K70',
    'Redmi K70E',
    'Redmi K80',
    'Redmi K90',
    'Redmi K90 Pro Max',
    'Redmi Note 14 5G',
    'Redmi Note 15',
    'Redmi Turbo 4',
    'Xiaomi MIX Fold 2',
    'Xiaomi MIX Fold 3',
    'Xiaomi MIX Fold 4',
    'Xiaomi 12S',
    'Xiaomi 13 Ultra',
    'Xiaomi 17',
    'Xiaomi 17 Pro Max',
    'Honor Magic4 Pro',
    'Honor Magic6 Pro',
    'Honor Magic8',
    'Honor Magic8 Pro',
    'iQOO 12',
    'iQOO 15',
    'iQOO 15 Ultra',
    'iQOO Neo10 Pro',
    'nubia Z60 Ultra',
    'nubia Z70 Ultra',
    'RedMagic 10 Pro',
    'Meizu 21',
    'OPPO Find X3',
    'OPPO Find X9 Pro',
    'OPPO Reno14',
    'vivo X300',
    'vivo X300 Pro',
    'OnePlus 15',
    'OnePlus Ace 5 Pro',
    'Samsung Galaxy S26',
    'Samsung Galaxy S26 Ultra',
    'Google Pixel 10'
  ]
  lines.push('=== 抽样点检 ===')
  const byName = new Map(android.map((d) => [d.name, d]))
  for (const s of SAMPLES) {
    const d = byName.get(s)
    if (!d) {
      lines.push(`  [缺失] ${s}`)
      continue
    }
    const [mn, mx] = rangeOf(s)
    lines.push(`  id=${String(d.id).padStart(4)}  ${s.padEnd(22)} Android [${mn}, ${mx}]`)
  }

  // 2) 每品牌区间上限分布：上限 <14 说明该品牌新机仍发不出新版本
  lines.push('')
  lines.push('=== 各品牌 range 上限直方图 ===')
  const agg = new Map<string, { n: number; byMax: Record<number, number> }>()
  for (const d of android) {
    const brand = d.name.split(' ')[0]
    const [, mx] = rangeOf(d.name)
    if (!agg.has(brand)) agg.set(brand, { n: 0, byMax: {} })
    const a = agg.get(brand)!
    a.n++
    a.byMax[mx] = (a.byMax[mx] || 0) + 1
  }
  for (const [brand, a] of [...agg.entries()].sort((x, y) => y[1].n - x[1].n).slice(0, 22)) {
    const dist = Object.entries(a.byMax)
      .map(([k, v]) => `${k}:${v}`)
      .join(' ')
    lines.push(`  ${brand.padEnd(12)} n=${String(a.n).padStart(4)}  max分布 ${dist}`)
  }

  // 3) 全局：能产出 Android 16 的机型数 / 落入兜底区间的数量
  const can16 = android.filter((d) => canEmitAndroidVersionAtLeast(d.name, 16))
  const can15 = android.filter((d) => canEmitAndroidVersionAtLeast(d.name, 15))
  const can14 = android.filter((d) => canEmitAndroidVersionAtLeast(d.name, 14))
  lines.push('')
  lines.push('=== 全局 ===')
  lines.push(`  Android 总数 ${android.length}`)
  lines.push(`  可达 Android >=14 : ${can14.length}`)
  lines.push(`  可达 Android >=15 : ${can15.length}`)
  lines.push(`  可达 Android >=16 : ${can16.length}  (${can16.map((d) => d.name).join(', ')})`)

  fs.writeFileSync(
    path.resolve(__dirname, '../new-devices/version-range-probe.txt'),
    lines.join('\n') + '\n'
  )
  console.log(lines.join('\n'))
})
