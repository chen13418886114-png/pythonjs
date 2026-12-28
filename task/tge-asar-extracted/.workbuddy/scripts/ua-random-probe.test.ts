/**
 * 探针：真实调用 GET /api/ua/random，打印返回的设备信息
 * 目的：验收设备库补齐后，随机 UA 接口实际吐出的设备是否为新款/真实机型
 */
import express from 'express'
import http from 'http'
import type { AddressInfo } from 'net'
import uaRouter from '../../src/main/server/routes/ua'
import { deviceAndroid_iOS_v2 } from '../../src/main/server/constant'

let server: http.Server
let base = ''

beforeAll(async () => {
  const app = express()
  app.use(express.json())
  app.use('/api/ua', uaRouter)
  server = http.createServer(app)
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/ua`
})

afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()))
})

const get = (path: string): Promise<{ status: number; body: Record<string, unknown> }> =>
  new Promise((resolve, reject) => {
    http
      .get(`${base}${path}`, (res) => {
        let raw = ''
        res.on('data', (c) => (raw += c))
        res.on('end', () => {
          let body: Record<string, unknown> = {}
          try {
            body = JSON.parse(raw)
          } catch {
            body = { _raw: raw }
          }
          resolve({ status: res.statusCode || 0, body })
        })
      })
      .on('error', reject)
  })

/** body.data 里就是 UA 结果；兼容 success() 包装 */
const unwrap = (body: Record<string, unknown>): Record<string, unknown> =>
  (body.data as Record<string, unknown>) ?? body

const idIndex = new Map<number, (typeof deviceAndroid_iOS_v2)[number]>()
for (const d of deviceAndroid_iOS_v2) idIndex.set(d.id, d)

jest.setTimeout(180000)

describe('随机 UA 接口探针', () => {
  it('打印单条明细', async () => {
    const lines: string[] = []

    for (const qs of [
      'platform=android&type=chrome',
      'platform=android&type=chrome',
      'platform=android&type=chrome',
      'platform=android&type=wechat',
      'platform=android&type=app',
      'platform=android&type=uc',
      'platform=ios&type=safari'
    ]) {
      const { status, body } = await get(`/random?${qs}`)
      const d = unwrap(body)
      const dev = idIndex.get(d.mobileDeviceId as number)
      lines.push(`── GET /random?${qs}  [HTTP ${status}]`)
      lines.push(
        `   mobileDeviceId=${d.mobileDeviceId}  model=${d.model}  osVersion=${d.osVersion}  platform=${d.platform}`
      )
      lines.push(
        `   库内机型名=${dev?.name ?? '(未找到)'}  os=${dev?.os}  resolution=${d.resolution}  ua_resolution=${d.uaResolution}`
      )
      lines.push(`   deviceName=${d.deviceName}  browser=${d.browser ?? d.wechatVersion ?? '-'}`)
      lines.push(`   UA: ${String(d.ua)}`)
      lines.push('')
    }

    console.log('\n' + lines.join('\n'))
    expect(lines.length).toBeGreaterThan(0)
  })

  it('统计 300 次抽样：新机型占比 / 品牌 / 版本', async () => {
    const N = 300
    const rows: {
      id: number
      name: string
      osVersion: string
      res: string
      uaRes: string
      platform: string
    }[] = []

    for (let i = 0; i < N; i++) {
      const { body } = await get('/random?platform=android&type=chrome')
      const d = unwrap(body)
      const dev = idIndex.get(d.mobileDeviceId as number)
      rows.push({
        id: d.mobileDeviceId as number,
        name: dev?.name ?? '(未找到)',
        osVersion: String(d.osVersion),
        res: String(d.resolution),
        uaRes: String(d.uaResolution),
        platform: String(d.platform)
      })
    }

    const cnt = <T extends string | number>(arr: T[]) => {
      const m = new Map<T, number>()
      for (const x of arr) m.set(x, (m.get(x) || 0) + 1)
      return [...m.entries()].sort((a, b) => b[1] - a[1])
    }

    const newOnes = rows.filter((r) => r.id >= 1989)
    const out: string[] = []
    out.push(`\n===== ${N} 次 /random?platform=android 抽样 =====`)
    out.push(`唯一机型数: ${new Set(rows.map((r) => r.id)).size}`)
    out.push(`本轮新增机型(id>=1989) 出现次数: ${newOnes.length} (${((newOnes.length / N) * 100).toFixed(1)}%)`)
    out.push(`  其中不同机型: ${new Set(newOnes.map((r) => r.name)).size} 台`)
    out.push(
      `  样例: ${[...new Set(newOnes.map((r) => r.name))].slice(0, 12).join(' / ')}`
    )
    out.push('')
    out.push(`Android 版本分布:`)
    for (const [v, n] of cnt(rows.map((r) => r.osVersion))) out.push(`   ${v.padEnd(4)} ${n}`)
    out.push('')
    out.push(`品牌分布 (Top 20):`)
    for (const [b, n] of cnt(rows.map((r) => r.name.split(' ')[0])).slice(0, 20))
      out.push(`   ${b.padEnd(12)} ${n}`)
    out.push('')
    out.push(`分辨率抽样:`)
    for (const [r, n] of cnt(rows.map((r) => r.res)).slice(0, 8)) out.push(`   ${r.padEnd(10)} ${n}`)
    out.push('')
    out.push(`最新一代机型抽样(id 最大 10 台):`)
    for (const r of [...rows].sort((a, b) => b.id - a.id).slice(0, 10))
      out.push(`   id=${r.id} ${r.name}  Android ${r.osVersion}  ${r.res}/${r.uaRes}`)

    console.log(out.join('\n'))
    expect(rows.length).toBe(N)
  })
})
