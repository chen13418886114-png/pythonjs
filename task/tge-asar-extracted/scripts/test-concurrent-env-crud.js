/**
 * 并发请求测试脚本 - 创建和删除环境
 *
 * 使用方法：
 *   node scripts/test-concurrent-env-crud.js
 *   node scripts/test-concurrent-env-crud.js --concurrent 10 --iterations 5
 *   node scripts/test-concurrent-env-crud.js --url http://localhost:50327 --mode create-only
 */

const http = require('http')

// ==================== 配置 ====================

const args = process.argv.slice(2)
const getArg = (name, defaultValue) => {
  const idx = args.indexOf(`--${name}`)
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : defaultValue
}

const CONFIG = {
  baseUrl: getArg('url', 'http://localhost:50326'),
  concurrent: parseInt(getArg('concurrent', '5'), 10),
  iterations: parseInt(getArg('iterations', '3'), 10),
  timeout: parseInt(getArg('timeout', '30000'), 10),
  apiKey: getArg('apiKey', ''),
  mode: getArg('mode', 'create-delete'), // create-delete | create-only | delete-only
  prefix: getArg('prefix', 'TEST_CONCURRENT'), // 环境名称前缀
}

// ==================== 统计 ====================

const stats = {
  create: { success: 0, failed: 0, times: [], errors: [] },
  delete: { success: 0, failed: 0, times: [], errors: [] },
  startTime: Date.now(),
}

// ==================== 请求函数 ====================

function makeRequest(method, path, body) {
  return new Promise((resolve, reject) => {
    const startTime = Date.now()
    const url = new URL(path, CONFIG.baseUrl)

    const postData = body ? JSON.stringify(body) : null

    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(CONFIG.apiKey ? { Authorization: `Bearer ${CONFIG.apiKey}` } : {}),
        ...(postData ? { 'Content-Length': Buffer.byteLength(postData) } : {}),
      },
      timeout: CONFIG.timeout,
    }

    const req = http.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => (data += chunk))
      res.on('end', () => {
        const duration = Date.now() - startTime
        try {
          const json = JSON.parse(data)
          resolve({ status: res.statusCode, data: json, duration })
        } catch {
          resolve({ status: res.statusCode, data: data, duration })
        }
      })
    })

    req.on('error', (err) => {
      const duration = Date.now() - startTime
      reject({ error: err.message, duration })
    })

    req.on('timeout', () => {
      req.destroy()
      reject({ error: '请求超时', duration: CONFIG.timeout })
    })

    if (postData) {
      req.write(postData)
    }
    req.end()
  })
}

// ==================== 创建环境 ====================

async function createEnv(index) {
  const browserName = `${CONFIG.prefix}_${Date.now()}_${index}`

  const body = {
    browserName,
    remark: `并发测试环境 #${index}`,
    fingerprint: {
      os: 'Windows',
      resolution: '1920x1080',
      randomFingerprint: true,
    },
    proxy: {
      protocol: 'direct', // 直连，不需要代理
    },
  }

  try {
    const result = await makeRequest('POST', '/api/browser/create', body)
    if (result.status === 200 && result.data?.success) {
      stats.create.success++
      stats.create.times.push(result.duration)
      // API 返回 { envId: "...", userIndex: ... }，需要提取 envId
      const envId = result.data.data?.envId || result.data.data
      return { success: true, envId, browserName, duration: result.duration }
    } else {
      stats.create.failed++
      stats.create.times.push(result.duration)
      stats.create.errors.push({
        index,
        status: result.status,
        message: result.data?.message || '未知错误',
        duration: result.duration,
      })
      return { success: false, duration: result.duration }
    }
  } catch (err) {
    stats.create.failed++
    stats.create.times.push(err.duration || 0)
    stats.create.errors.push({ index, error: err.error, duration: err.duration })
    return { success: false, duration: err.duration }
  }
}

// ==================== 删除环境 ====================

async function deleteEnv(envId, index) {
  try {
    const result = await makeRequest('POST', '/api/browser/delete', { envId, permanent: true })
    if (result.status === 200 && result.data?.success) {
      stats.delete.success++
      stats.delete.times.push(result.duration)
      return { success: true, duration: result.duration }
    } else {
      stats.delete.failed++
      stats.delete.times.push(result.duration)
      stats.delete.errors.push({
        index,
        envId,
        status: result.status,
        message: result.data?.message || '未知错误',
        duration: result.duration,
      })
      return { success: false, duration: result.duration }
    }
  } catch (err) {
    stats.delete.failed++
    stats.delete.times.push(err.duration || 0)
    stats.delete.errors.push({ index, envId, error: err.error, duration: err.duration })
    return { success: false, duration: err.duration }
  }
}

// ==================== 测试流程 ====================

async function runCreateDeleteTest() {
  console.log('='.repeat(60))
  console.log('  并发测试 - 创建和删除环境')
  console.log('='.repeat(60))
  console.log(`服务地址:   ${CONFIG.baseUrl}`)
  console.log(`并发数:     ${CONFIG.concurrent}`)
  console.log(`迭代次数:   ${CONFIG.iterations}`)
  console.log(`测试模式:   ${CONFIG.mode}`)
  console.log('='.repeat(60))
  console.log('')

  for (let iter = 0; iter < CONFIG.iterations; iter++) {
    console.log(`--- 第 ${iter + 1}/${CONFIG.iterations} 轮测试 ---`)

    // 并发创建
    if (CONFIG.mode === 'create-delete' || CONFIG.mode === 'create-only') {
      console.log(`  创建 ${CONFIG.concurrent} 个环境...`)
      const createPromises = []
      for (let i = 0; i < CONFIG.concurrent; i++) {
        createPromises.push(createEnv(iter * CONFIG.concurrent + i))
      }
      const results = await Promise.all(createPromises)
      const envIds = results.filter((r) => r.success).map((r) => r.envId)
      console.log(`  创建完成: ${results.filter((r) => r.success).length}/${CONFIG.concurrent} 成功`)

      // 等待一小段时间
      await new Promise((r) => setTimeout(r, 500))

      // 并发删除
      if (CONFIG.mode === 'create-delete' && envIds.length > 0) {
        console.log(`  删除 ${envIds.length} 个环境...`)
        const deletePromises = envIds.map((envId, idx) => deleteEnv(envId, idx))
        const deleteResults = await Promise.all(deletePromises)
        console.log(
          `  删除完成: ${deleteResults.filter((r) => r.success).length}/${envIds.length} 成功`
        )
      }
    }

    // 仅删除模式
    if (CONFIG.mode === 'delete-only') {
      console.log(`  删除 ${CONFIG.concurrent} 个环境...`)
      const deletePromises = []
      for (let i = 0; i < CONFIG.concurrent; i++) {
        deletePromises.push(deleteEnv(null, i)) // 需要先获取环境列表
      }
    }

    // 轮次间隔
    if (iter < CONFIG.iterations - 1) {
      await new Promise((r) => setTimeout(r, 1000))
    }
  }

  console.log('')
  printResults()
}

// ==================== 结果输出 ====================

function printResults() {
  const totalTime = Date.now() - stats.startTime

  const calcStats = (s) => {
    const total = s.success + s.failed
    const avg = s.times.length > 0 ? s.times.reduce((a, b) => a + b, 0) / s.times.length : 0
    const min = s.times.length > 0 ? Math.min(...s.times) : 0
    const max = s.times.length > 0 ? Math.max(...s.times) : 0
    const sorted = [...s.times].sort((a, b) => a - b)
    const p50 = sorted[Math.floor(sorted.length * 0.5)] || 0
    const p95 = sorted[Math.floor(sorted.length * 0.95)] || 0
    return { total, avg, min, max, p50, p95 }
  }

  const createStats = calcStats(stats.create)
  const deleteStats = calcStats(stats.delete)

  console.log('='.repeat(60))
  console.log('  测试结果')
  console.log('='.repeat(60))
  console.log(`总耗时:       ${totalTime}ms (${(totalTime / 1000).toFixed(2)}s)`)
  console.log('')

  console.log('--- 创建环境 ---')
  console.log(`成功:         ${stats.create.success}`)
  console.log(`失败:         ${stats.create.failed}`)
  console.log(`平均耗时:     ${createStats.avg.toFixed(0)}ms`)
  console.log(`最小:         ${createStats.min}ms`)
  console.log(`最大:         ${createStats.max}ms`)
  console.log(`P50:          ${createStats.p50}ms`)
  console.log(`P95:          ${createStats.p95}ms`)
  if (stats.create.success > 0) {
    console.log(`吞吐量:       ${(stats.create.success / (totalTime / 1000)).toFixed(2)} env/s`)
  }
  console.log('')

  console.log('--- 删除环境 ---')
  console.log(`成功:         ${stats.delete.success}`)
  console.log(`失败:         ${stats.delete.failed}`)
  console.log(`平均耗时:     ${deleteStats.avg.toFixed(0)}ms`)
  console.log(`最小:         ${deleteStats.min}ms`)
  console.log(`最大:         ${deleteStats.max}ms`)
  console.log(`P50:          ${deleteStats.p50}ms`)
  console.log(`P95:          ${deleteStats.p95}ms`)
  if (stats.delete.success > 0) {
    console.log(`吞吐量:       ${(stats.delete.success / (totalTime / 1000)).toFixed(2)} env/s`)
  }
  console.log('='.repeat(60))

  // 输出错误详情
  const allErrors = [...stats.create.errors, ...stats.delete.errors]
  if (allErrors.length > 0) {
    console.log('')
    console.log(`--- 错误详情（前 ${Math.min(10, allErrors.length)} 条） ---`)
    allErrors.slice(0, 10).forEach((err) => {
      if (err.error) {
        console.log(`  #${err.index}: ${err.error} (${err.duration}ms)`)
      } else {
        console.log(
          `  #${err.index}: HTTP ${err.status} - ${err.message} (${err.duration}ms)`
        )
      }
    })
  }
}

// ==================== 启动 ====================

runCreateDeleteTest().catch(console.error)
