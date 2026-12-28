import deviceData from '../../src/shared/device-data.json'

type Dev = { name: string; resolution: string; ua_model: string | null; os: number; id: number }

const src = (deviceData as Dev[]).filter((d) => d.os === 3)

const top = (label: string, re: RegExp, n = 12): void => {
  const rows: { name: string; v: string }[] = []
  for (const d of src) {
    const m = d.name.match(re)
    if (m) rows.push({ name: d.name, v: m[1] })
  }
  rows.sort((a, b) => (a.v === b.v ? 0 : a.v < b.v ? 1 : -1))
  const uniq: string[] = []
  for (const r of rows) if (!uniq.includes(r.name)) uniq.push(r.name)
  console.log(`\n## ${label}  (命中 ${rows.length} 条)  最大代号 = ${rows[0]?.v ?? '-'}`)
  console.log('   ' + uniq.slice(0, n).join(' | '))
}

describe('四大品牌代号最大值', () => {
  it('提取最大代号', () => {
    top('小米系 YYMM（Xiaomi 2xxx）', /^Xiaomi (2\d{3})/)
    top('Redmi YYMM', /^Redmi (2\d{3})/)
    top('POCO YYMM', /^POCO (2\d{3})/)
    top('vivo V#### 代号', /^vivo V(\d{4})/)
    top('vivo 纯数字型号', /^vivo ((?:17|18|19|20|21|22)\d{2})$/)
    top('OPPO CPH####', /^OPPO CPH(\d+)/, 14)
    top('realme RMX####', /^realme RMX(\d+)/, 10)
    top('ONEPLUS 代号', /^ONEPLUS [A-Z]{2}(\d+)/, 10)

    console.log('\n## 营销名旗舰（含代际数字）')
    const flagships = src
      .filter((d) => /^(Xiaomi|Redmi|POCO|vivo|iQOO|OPPO|realme|ONEPLUS) /.test(d.name))
      .filter((d) => !/ \d{4}/.test(d.name) && !/^(RMX|CPH|[A-Z]{2}\d)/.test(d.name.split(' ')[1] ?? ''))
      .map((d) => d.name)
    console.log('   ' + flagships.sort().join(' | '))

    console.log('\n## 可疑 / 非真机条目')
    const suspicious = src.filter(
      (d) =>
        /redroid|coral|Pixel|GPhone|sdk|emulator|test|unknown/i.test(d.name) ||
        (d.ua_model && /^[A-Z]{1,3}$/.test(d.ua_model))
    )
    for (const d of suspicious) console.log(`   id=${d.id}  name="${d.name}"  ua_model="${d.ua_model}"  res=${d.resolution}`)
  })
})
