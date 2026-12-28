import deviceData from '../../src/shared/device-data.json'

type Dev = { name: string; resolution: string; ua_model: string | null; os: number; id: number }

describe('四大品牌最新机型覆盖', () => {
  it('按品牌列出机型名', () => {
    const android = (deviceData as Dev[]).filter((d) => d.os === 3)
    const brands = ['Xiaomi', 'Redmi', 'POCO', 'vivo', 'iQOO', 'OPPO', 'realme', 'ONEPLUS']
    for (const b of brands) {
      const list = android.filter((d) => d.name.split(' ')[0] === b).map((d) => d.name)
      console.log(`\n### ${b} (${list.length})`)
      console.log(list.sort().join(' | '))
    }

    const codeNames = android.filter((d) => /^\d{4}[A-Z]/.test(d.name)).map((d) => d.name)
    console.log(`\n### 纯代号机型 YYMM起步 (${codeNames.length})`)
    console.log(codeNames.sort().join(' | '))

    const vivoCode = android.filter((d) => /^V\d{4}/.test(d.name)).map((d) => d.name)
    console.log(`\n### vivo V#### 代号 (${vivoCode.length})`)
    console.log(vivoCode.sort().join(' | '))

    const oppoCode = android.filter((d) => /^CPH\d+/.test(d.name)).map((d) => d.name)
    console.log(`\n### OPPO CPH#### (${oppoCode.length})`)
    console.log(oppoCode.sort().join(' | '))

    console.log(`\n### 各品牌首词分布`)
    const byFirst = new Map<string, number>()
    for (const d of android) byFirst.set(d.name.split(' ')[0], (byFirst.get(d.name.split(' ')[0]) ?? 0) + 1)
    console.log(
      [...byFirst]
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => `${k}:${v}`)
        .join(', ')
    )
  })
})
