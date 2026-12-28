/**
 * 并发请求测试脚本 - 环境列表查询
 * 用于测试 /api/envs 接口的并发性能和限流行为
 *
 * 使用方法：
 *   node scripts/test-concurrent-envs.js
 *   node scripts/test-concurrent-envs.js --concurrent 50 --total 200
 *   node scripts/test-concurrent-envs.js --url http://localhost:50326/api/envs
 */

const http = require('http')

// ==================== 配置 ====================

const args = process.argv.slice(2)
const getArg = (name, defaultValue) => {
  const idx = args.indexOf(`--${name}`)
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : defaultValue
}

const CONFIG = {
  // 服务地址
  url: getArg('url', 'http://localhost:50326/api/browser/list'),
  // 并发数
  concurrent: parseInt(getArg('concurrent', '20'), 10),
  // 总请求数
  total: parseInt(getArg('total', '100'), 10),
  // 请求超时（毫秒）
  timeout: parseInt(getArg('timeout', '10000'), 10),
  // 是否需要 API Key
  apiKey: getArg('apiKey', '')
}

// ==================== 统计 ====================

const stats = {
  success: 0,
  failed: 0,
  rateLimited: 0,
  timeout: 0,
  times: [],
  errors: [],
  startTime: Date.now()
}

// ==================== 请求函数 ====================

function makeRequest(id) {
  return new Promise((resolve) => {
    const startTime = Date.now()
    const url = new URL(CONFIG.url)

    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(CONFIG.apiKey ? { Authorization: `Bearer ${CONFIG.apiKey}` } : {})
      },
      timeout: CONFIG.timeout
    }

    const req = http.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => (data += chunk))
      res.on('end', () => {
        const duration = Date.now() - startTime
        stats.times.push(duration)

        if (res.statusCode === 200) {
          stats.success++
        } else if (res.statusCode === 429) {
          stats.rateLimited++
        } else {
          stats.failed++
          stats.errors.push({ id, status: res.statusCode, data: data.substring(0, 100) })
        }

        resolve({ id, status: res.statusCode, duration })
      })
    })

    req.on('error', (err) => {
      const duration = Date.now() - startTime
      stats.times.push(duration)

      if (err.code === 'ETIMEDOUT' || err.code === 'ESOCKETTIMEDOUT') {
        stats.timeout++
      } else if (err.code === 'ECONNREFUSED') {
        stats.failed++
        stats.errors.push({ id, error: `连接被拒绝 - 服务可能未启动 (${err.message})` })
      } else {
        stats.failed++
        stats.errors.push({ id, error: err.message || err.code || '未知错误' })
      }

      resolve({ id, status: 'error', duration, error: err.message })
    })

    req.on('timeout', () => {
      req.destroy()
    })

    req.end()
  })
}

// ==================== 并发控制 ====================

async function runConcurrent() {
  console.log('='.repeat(60))
  console.log('  并发请求测试 - 环境列表查询')
  console.log('='.repeat(60))
  console.log(`目标地址: ${CONFIG.url}`)
  console.log(`并发数: ${CONFIG.concurrent}`)
  console.log(`总请求数: ${CONFIG.total}`)
  console.log(`超时时间: ${CONFIG.timeout}ms`)
  console.log('='.repeat(60))
  console.log('')

  const results = []
  const queue = []
  let index = 0

  // 创建请求队列
  for (let i = 0; i < CONFIG.total; i++) {
    queue.push(i)
  }

  // 并发执行
  const executeBatch = async () => {
    const batch = []
    for (let i = 0; i < CONFIG.concurrent && index < queue.length; i++, index++) {
      batch.push(makeRequest(queue[index]))
    }
    const batchResults = await Promise.all(batch)
    results.push(...batchResults)

    // 打印进度
    const progress = Math.min(index, CONFIG.total)
    const percent = Math.round((progress / CONFIG.total) * 100)
    process.stdout.write(`\r进度: ${progress}/${CONFIG.total} (${percent}%)`)
  }

  // 分批执行
  while (index < CONFIG.total) {
    await executeBatch()
  }

  console.log('\n')
  printResults()
}

// ==================== 结果输出 ====================

function printResults() {
  const totalTime = Date.now() - stats.startTime
  const avgTime =
    stats.times.length > 0 ? stats.times.reduce((a, b) => a + b, 0) / stats.times.length : 0
  const minTime = stats.times.length > 0 ? Math.min(...stats.times) : 0
  const maxTime = stats.times.length > 0 ? Math.max(...stats.times) : 0
  const p50 = getPercentile(stats.times, 50)
  const p95 = getPercentile(stats.times, 95)
  const p99 = getPercentile(stats.times, 99)

  console.log('='.repeat(60))
  console.log('  测试结果')
  console.log('='.repeat(60))
  console.log(`总耗时:     ${totalTime}ms`)
  console.log(`总请求数:   ${CONFIG.total}`)
  console.log('')
  console.log('--- 请求统计 ---')
  console.log(
    `成功:       ${stats.success} (${((stats.success / CONFIG.total) * 100).toFixed(1)}%)`
  )
  console.log(`失败:       ${stats.failed} (${((stats.failed / CONFIG.total) * 100).toFixed(1)}%)`)
  console.log(
    `限流(429):  ${stats.rateLimited} (${((stats.rateLimited / CONFIG.total) * 100).toFixed(1)}%)`
  )
  console.log(
    `超时:       ${stats.timeout} (${((stats.timeout / CONFIG.total) * 100).toFixed(1)}%)`
  )
  console.log('')
  console.log('--- 响应时间 ---')
  console.log(`平均:       ${avgTime.toFixed(0)}ms`)
  console.log(`最小:       ${minTime}ms`)
  console.log(`最大:       ${maxTime}ms`)
  console.log(`P50:        ${p50}ms`)
  console.log(`P95:        ${p95}ms`)
  console.log(`P99:        ${p99}ms`)
  console.log('')
  console.log(`吞吐量:     ${(CONFIG.total / (totalTime / 1000)).toFixed(2)} req/s`)
  console.log('='.repeat(60))

  // 输出错误详情
  if (stats.errors.length > 0) {
    console.log('')
    console.log('--- 错误详情（前10条） ---')
    stats.errors.slice(0, 10).forEach((err) => {
      if (err.error) {
        console.log(`  #${err.id}: ${err.error}`)
      } else {
        console.log(`  #${err.id}: HTTP ${err.status} - ${err.data}`)
      }
    })
  }
}

function getPercentile(arr, p) {
  if (arr.length === 0) return 0
  const sorted = [...arr].sort((a, b) => a - b)
  const idx = Math.ceil((p / 100) * sorted.length) - 1
  return sorted[Math.max(0, idx)]
}

// ==================== 启动 ====================

runConcurrent().catch(console.error)
