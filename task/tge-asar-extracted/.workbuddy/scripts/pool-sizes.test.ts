import deviceData from '../../src/shared/device-data.json'
import {
  isAndroidVersionSupported,
  canEmitAndroidVersionAtLeast
} from '../../src/main/server/ua-data'

type Dev = (typeof deviceData)[number]

describe('device-data.json 实际可用池', () => {
  it('池规模与品牌分布', () => {
    const all = deviceData as Dev[]
    const android = all.filter((d) => d.os === 3)
    const ios = all.filter((d) => d.os === 4)
    console.log(`\n===== device-data.json =====`)
    console.log(`总条数 = ${all.length}   Android(os=3) = ${android.length}   iOS(os=4) = ${ios.length}`)

    const modern = android.filter((d) => canEmitAndroidVersionAtLeast(d.name, 10))
    console.log(`canEmit>=10（进 androidRandomPool）= ${modern.length}`)
    console.log(`未进池（出厂即 11+ 的新机型被区间上界捞回）= ${modern.length - android.filter((d) => isAndroidVersionSupported(d.name, 10)).length}`)

    console.log(`\n-- 各版本 compatibleAndroidPool 实际大小`)
    for (const v of [10, 11, 12, 13, 14, 15, 16]) {
      const m = modern.filter((d) => isAndroidVersionSupported(d.name, v)).length
      const a = android.filter((d) => isAndroidVersionSupported(d.name, v)).length
      console.log(`   Android ${v}:  modern=${String(m).padStart(4)}   all=${String(a).padStart(4)}   回退=${m > 0 ? '否' : '是'}`)
    }

    const brand = new Map<string, number>()
    for (const d of android) {
      const b = d.name.split(' ')[0]
      brand.set(b, (brand.get(b) ?? 0) + 1)
    }
    console.log(`\n-- 品牌数 = ${brand.size}`)
    console.log(
      [...brand]
        .sort((x, y) => y[1] - x[1])
        .slice(0, 20)
        .map(([k, v]) => `${k}:${v}`)
        .join(', ')
    )
    const noBrand = ['Honor', 'Huawei', 'ZTE', 'Nokia', 'Sony', 'Asus', 'OnePlus', 'OPPO', 'vivo']
    console.log(
      '\n关键品牌覆盖: ' +
        noBrand.map((b) => `${b}=${brand.get(b) ?? 0}`).join(', ')
    )

    console.log(`\n-- 分辨率`)
    const res = new Set(android.map((d) => d.resolution))
    console.log(`unique resolution = ${res.size}`)

    console.log(`\n-- ua_model`)
    const withUa = android.filter((d) => d.ua_model)
    const uaSet = new Set(withUa.map((d) => d.ua_model as string))
    console.log(`非空 ua_model = ${withUa.length}, unique = ${uaSet.size}, 空/无 = ${android.length - withUa.length}`)
    const byUa = new Map<string, number>()
    for (const d of withUa) byUa.set(d.ua_model as string, (byUa.get(d.ua_model as string) ?? 0) + 1)
    console.log(
      '重复最多的 ua_model: ' +
        [...byUa]
          .filter(([, c]) => c > 1)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 12)
          .map(([k, c]) => `${k}×${c}`)
          .join(', ')
    )
    console.log(`ua_model 重复条目总数 = ${[...byUa.values()].reduce((s, c) => s + (c > 1 ? c : 0), 0)}`)
  })
})
