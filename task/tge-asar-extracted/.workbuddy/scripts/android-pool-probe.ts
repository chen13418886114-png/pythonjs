import fs from 'fs'
import * as ua from '../../src/main/server/ua-data.ts'

const dev = JSON.parse(fs.readFileSync('src/shared/device-data.json', 'utf8'))
const A = dev.filter((d) => d.os === 3)
const I = dev.filter((d) => d.os === 4)
const out = []
const p = (s = '') => out.push(s)

p('Android机型=' + A.length + '  iOS机型=' + I.length + '  合计=' + dev.length)
p(
  'os 分布=' +
    JSON.stringify(
      dev.reduce((m, d) => {
        m[d.os] = (m[d.os] || 0) + 1
        return m
      }, {})
    )
)
p(
  'Android platform 分布=' +
    JSON.stringify(
      A.reduce((m, d) => {
        m[d.platform] = (m[d.platform] || 0) + 1
        return m
      }, {})
    )
)

const brand = A.reduce((m, d) => {
  const b = d.name.split(' ')[0]
  m[b] = (m[b] || 0) + 1
  return m
}, {})
const sorted = Object.entries(brand).sort((a, b) => b[1] - a[1])
p('Android 品牌数=' + sorted.length)
p('Top30: ' + sorted.slice(0, 30).map(([k, v]) => k + ':' + v).join(' '))
p('尾部(<=2台)品牌数=' + sorted.filter(([, v]) => v <= 2).length)
p('唯一 resolution 数=' + new Set(A.map((d) => d.resolution)).size)
p('唯一 ua_model 数=' + new Set(A.map((d) => d.ua_model)).size)

p()
p('================ 版本支持分布 ================')
const ANDROID_VERSIONS = Object.keys(ua.CHROME_VERSIONS)
p('版本档: ' + ANDROID_VERSIONS.join(', '))
const perDevice = A.map((d) => {
  let vc = 0
  let cv = 0
  for (const v of ANDROID_VERSIONS) {
    const major = Number(v.replace('Android ', ''))
    if (ua.isAndroidVersionSupported(d.name, major)) {
      vc++
      cv += (ua.CHROME_VERSIONS[v] || []).length
    }
  }
  return { name: d.name, vc, cv }
})
const hist = {}
for (const x of perDevice) hist[x.vc] = (hist[x.vc] || 0) + 1
p('每机型可支持版本数分布: ' + JSON.stringify(hist))
p('可支持版本数=0 的机型: ' + perDevice.filter((x) => x.vc === 0).length)
p(
  '可支持版本数最多: ' +
    perDevice
      .slice()
      .sort((a, b) => b.vc - a.vc)
      .slice(0, 5)
      .map((x) => x.name + '(' + x.vc + ')')
      .join(' ')
)
p('机型x版本 合计=' + perDevice.reduce((s, x) => s + x.vc, 0))
p('机型x版本xChrome 合计=' + perDevice.reduce((s, x) => s + x.cv, 0))

p()
p('================ 主流机型是否在池中 ================')
const probes = [
  'Samsung SM-S928',
  'Samsung SM-S918',
  'Samsung SM-A546',
  'Xiaomi 2312',
  'Xiaomi 2211',
  'Redmi Note 13',
  'vivo V231',
  'OPPO CPH25',
  'realme RMX3',
  'OnePlus CPH25',
  'Infinix X683',
  'Tecno KI5',
  'itel A66',
  'Google Pixel 8',
  'motorola moto g'
]
for (const q of probes) {
  const hit = A.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()))
  p(`${q}: ${hit.length} 台  ${hit.slice(0, 3).map((h) => h.name).join(' | ')}`)
}

fs.writeFileSync('.workbuddy/android-probe.txt', out.join('\n') + '\n', 'utf8')
console.log(out.join('\n'))
