import fs from 'fs'

const dev = JSON.parse(fs.readFileSync('src/shared/device-data.json', 'utf8'))
const A = dev.filter((d) => d.os === 3)
const out = []
const p = (s = '') => out.push(s)

p('================ 机型"年代"分布（用型号编码前缀判断） ================')

// Xiaomi/Redmi/POCO 用 YYMM 前缀（2201123G = 2022）
const xiaomi = A.filter((d) => /^(Xiaomi|Redmi|POCO)/i.test(d.name))
const yy = {}
for (const d of xiaomi) {
  const m = d.name.match(/\b(2[0-9])(0[1-9]|1[0-2])\d{2}/)
  if (m) yy[m[1]] = (yy[m[1]] || 0) + 1
}
p('小米系 YYMM 编码年份分布: ' + JSON.stringify(yy))
p(
  '小米系样本: ' +
    xiaomi
      .slice(0, 10)
      .map((d) => d.name)
      .join(' | ')
)

p()
p('================ 2024-2025 主流机型在池中吗 ================')
const probes = [
  'Samsung SM-S928',
  'Samsung SM-S931',
  'Samsung SM-S936',
  'Samsung SM-A566',
  'Redmi Note 13',
  'Redmi Note 14',
  'Redmi 2409',
  'Xiaomi 2409',
  'Xiaomi 2411',
  'POCO 2406',
  'Google Pixel 8',
  'Google Pixel 9',
  'vivo V24',
  'vivo V25',
  'OPPO CPH26',
  'realme RMX38',
  'Infinix X685',
  'Infinix X686',
  'Tecno KJ5',
  'Tecno KL4',
  'itel A70',
  'Motorola moto g24',
  'Honor '
]
for (const q of probes) {
  const hit = A.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()))
  p(`${q.padEnd(18)} → ${String(hit.length).padStart(3)} 台  ${hit.slice(0, 4).map((h) => h.name).join(' | ')}`)
}

p()
p('================ 品牌覆盖 vs 真实市场 ================')
const brand = A.reduce((m, d) => {
  const b = d.name.split(' ')[0]
  m[b] = (m[b] || 0) + 1
  return m
}, {})
const need = ['Samsung', 'Xiaomi', 'Redmi', 'POCO', 'OPPO', 'vivo', 'iQOO', 'realme', 'OnePlus', 'ONEPLUS', 'Motorola', 'Honor', 'Huawei', 'Google', 'Infinix', 'Tecno', 'itel', 'Nokia', 'Sony', 'ASUS', 'ZTE', 'Lenovo']
p(need.map((b) => `${b}=${brand[b] || 0}`).join('  '))

fs.writeFileSync('.workbuddy/android-currency.txt', out.join('\n') + '\n', 'utf8')
console.log(out.join('\n'))
