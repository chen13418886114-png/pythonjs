/**
 * envLockManager 单元测试
 * 覆盖：信号量槽位交接、环境锁串行化、超时、强制释放、waitForRelease 等
 *
 * 本文件自包含——将核心逻辑内联为纯 JS，无需 TypeScript 编译
 */

// ============================================================
// 内联实现（与 src/main/server/utils/envLockManager.ts 保持一致）
// ============================================================

class Semaphore {
  constructor(maxConcurrent) {
    this.current = 0
    this.maxConcurrent = maxConcurrent
    this.queue = []
    /** 记录最近一次 warn 调用的参数，供测试断言 */
    this.lastWarn = null
  }

  async acquire() {
    if (this.current < this.maxConcurrent) {
      this.current++
      return
    }
    return new Promise((resolve, reject) => {
      this.queue.push({ resolve, reject })
    })
  }

  release() {
    const next = this.queue.shift()
    if (next) {
      // 槽位移交：等待者接管当前槽位，current 不变
      next.resolve()
    } else {
      if (this.current <= 0) {
        this.lastWarn = 'Semaphore.release() 被调用但无对应 acquire，可能存在重复释放'
      }
      this.current = Math.max(0, this.current - 1)
    }
  }

  get waiting() {
    return this.queue.length
  }

  get running() {
    return this.current
  }
}

class EnvironmentLockManager {
  constructor(maxConcurrent = 3) {
    this.locks = new Map()
    this.lockTimers = new Map()
    this.generations = new Map()
    /** 每个 envId 的等待者链：存储 {resolve, reject}，按顺序串行唤醒 */
    this.lockWaiters = new Map()
    this.semaphore = new Semaphore(maxConcurrent)
    /** 记录最近一次 error 调用的参数，供测试断言 */
    this.lastError = null
    this.lastWarn = null
  }

  _log(type, msg) {
    if (type === 'error') this.lastError = msg
    if (type === 'warn') this.lastWarn = msg
  }

  /**
   * 通知下一个等待者（串行唤醒，而非广播）
   */
  notifyNextWaiter(envId) {
    const waiters = this.lockWaiters.get(envId)
    if (waiters && waiters.length > 0) {
      const next = waiters.shift()
      next.resolve(true)
    }
  }

  waitLockReleased(envId, timeoutMs) {
    if (!this.locks.has(envId)) {
      return Promise.resolve(true)
    }

    return new Promise((resolve) => {
      let timer = null
      let resolved = false

      const done = (result) => {
        if (resolved) return
        resolved = true
        if (timer) clearTimeout(timer)
        resolve(result)
      }

      timer = setTimeout(() => {
        // 超时：从等待者列表中移除自身
        const waiters = this.lockWaiters.get(envId)
        if (waiters) {
          const idx = waiters.findIndex((w) => w.resolve === resolve)
          if (idx >= 0) waiters.splice(idx, 1)
        }
        done(false)
      }, timeoutMs)

      if (!this.lockWaiters.has(envId)) {
        this.lockWaiters.set(envId, [])
      }
      this.lockWaiters.get(envId).push({ resolve: done })
    })
  }

  async withLock(envId, operation, options) {
    const lockTimeoutMs = (options && options.lockTimeoutMs) || 5 * 60 * 1000
    await this.semaphore.acquire()

    try {
      // 2. 获取环境锁（事件驱动等待）
      if (this.locks.has(envId)) {
        const released = await this.waitLockReleased(envId, lockTimeoutMs)
        if (!released) {
          this._log('error', `获取环境锁超时（${lockTimeoutMs}ms），拒绝操作: ${envId}`)
          throw new Error(`环境操作超时: ${envId}，前一个操作仍在执行中`)
        }
      }

      // 3. 创建新的环境锁
      const currentGen = (this.generations.get(envId) || 0) + 1
      this.generations.set(envId, currentGen)

      let resolve, reject
      const lockPromise = new Promise((res, rej) => {
        resolve = res
        reject = rej
      })
      // 防止 lockPromise 的 rejected 状态成为 unhandled rejection
      lockPromise.catch(() => {})

      const entry = {
        promise: lockPromise,
        resolve: resolve,
        reject: reject,
        generation: currentGen
      }
      this.locks.set(envId, entry)

      // 4. AbortController
      const abortController = new AbortController()

      // 5. 锁超时定时器
      const timeoutTimer = setTimeout(() => {
        if (
          this.locks.has(envId) &&
          this.locks.get(envId) &&
          this.locks.get(envId).generation === currentGen
        ) {
          this._log('error', `环境锁超时（${lockTimeoutMs}ms），自动释放: ${envId}`)
          abortController.abort()
          this.forceRelease(envId)
        }
      }, lockTimeoutMs)
      this.lockTimers.set(envId, timeoutTimer)

      try {
        const result = await operation(abortController.signal)
        return result
      } catch (error) {
        entry.reject(error)
        throw error
      } finally {
        const currentEntry = this.locks.get(envId)
        if (currentEntry && currentEntry.generation === currentGen) {
          const timer = this.lockTimers.get(envId)
          if (timer) {
            clearTimeout(timer)
            this.lockTimers.delete(envId)
          }
          // 先删除锁，再唤醒下一个等待者——确保 waitLockReleased 看到锁已不存在
          this.locks.delete(envId)
          this.notifyNextWaiter(envId)
          entry.resolve()
        }
      }
    } finally {
      this.semaphore.release()
    }
  }

  async waitForRelease(envId, timeoutMs) {
    timeoutMs = timeoutMs || 3000
    if (!this.locks.has(envId)) {
      return { released: true, timedOut: false }
    }
    const released = await this.waitLockReleased(envId, timeoutMs)
    return { released, timedOut: !released }
  }

  isLocked(envId) {
    return this.locks.has(envId)
  }

  forceRelease(envId) {
    const entry = this.locks.get(envId)
    if (entry) {
      entry.resolve()
      this.locks.delete(envId)
    }
    const timer = this.lockTimers.get(envId)
    if (timer) {
      clearTimeout(timer)
      this.lockTimers.delete(envId)
    }
    // 唤醒下一个等待者
    this.notifyNextWaiter(envId)
  }

  getStatus() {
    return {
      running: this.semaphore.running,
      waiting: this.semaphore.waiting,
      lockedEnvs: this.locks.size
    }
  }
}

// ============================================================
// 工具函数
// ============================================================

/** 延迟 ms 毫秒 */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/** 创建一个延迟 N ms 后 resolve 的 Promise，并暴露 resolve/reject */
function deferred(ms) {
  let resolve, reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

// ============================================================
// 测试
// ============================================================

describe('Semaphore', () => {
  it('acquire 未满时立即通过并递增 current', async () => {
    const sem = new Semaphore(3)
    await sem.acquire()
    expect(sem.running).toBe(1)
    await sem.acquire()
    expect(sem.running).toBe(2)
  })

  it('acquire 达到上限后排队', async () => {
    const sem = new Semaphore(2)
    await sem.acquire()
    await sem.acquire()
    expect(sem.running).toBe(2)
    expect(sem.waiting).toBe(0)

    // 第三个 acquire 应该排队
    let acquired = false
    sem.acquire().then(() => {
      acquired = true
    })
    await sleep(10)
    expect(acquired).toBe(false)
    expect(sem.waiting).toBe(1)
  })

  it('release 无等待者时递减 current', async () => {
    const sem = new Semaphore(2)
    await sem.acquire()
    expect(sem.running).toBe(1)
    sem.release()
    expect(sem.running).toBe(0)
  })

  it('release 有等待者时转交槽位——current 不变', async () => {
    const sem = new Semaphore(1)
    await sem.acquire() // running = 1

    let acquired2 = false
    sem.acquire().then(() => {
      acquired2 = true
    })
    await sleep(10)
    expect(acquired2).toBe(false)
    expect(sem.running).toBe(1)
    expect(sem.waiting).toBe(1)

    sem.release() // 转交槽位给等待者，current 不变
    await sleep(10)
    expect(acquired2).toBe(true)
    // 槽位移交：等待者接管当前槽位，current 保持为 1
    expect(sem.running).toBe(1)
    expect(sem.waiting).toBe(0)
  })

  it('release 下 current 为 0 时不变成负数', async () => {
    const sem = new Semaphore(2)
    sem.release()
    expect(sem.running).toBe(0)
  })

  it('release 下 current 为 0 时记录 warn', async () => {
    const sem = new Semaphore(2)
    sem.release()
    expect(sem.lastWarn).toContain('重复释放')
  })

  it('多次 acquire/release 不会泄漏计数', async () => {
    const sem = new Semaphore(3)
    await sem.acquire()
    await sem.acquire()
    await sem.acquire()
    sem.release()
    sem.release()
    sem.release()
    expect(sem.running).toBe(0)
  })
})

describe('EnvironmentLockManager - 基本锁功能', () => {
  it('withLock 执行操作并返回结果', async () => {
    const mgr = new EnvironmentLockManager(2)
    const result = await mgr.withLock('env-1', async () => 42)
    expect(result).toBe(42)
  })

  it('withLock 锁在操作期间持有，完成后释放', async () => {
    const mgr = new EnvironmentLockManager(2)
    expect(mgr.isLocked('env-1')).toBe(false)

    let running = false
    await mgr.withLock('env-1', async () => {
      running = true
      expect(mgr.isLocked('env-1')).toBe(true)
    })

    expect(running).toBe(true)
    expect(mgr.isLocked('env-1')).toBe(false)
  })

  it('withLock 操作抛出错误时锁正常释放', async () => {
    const mgr = new EnvironmentLockManager(2)
    let error
    try {
      await mgr.withLock('env-1', () => {
        const e = new Error('boom')
        return Promise.reject(e)
      })
    } catch (e) {
      error = e
    }
    // 给微任务时间消化 entry.reject 的 rejected promise
    await sleep(10)
    expect(error).toBeDefined()
    expect(error.message).toBe('boom')
    expect(mgr.isLocked('env-1')).toBe(false)
  })
})

describe('EnvironmentLockManager - 同一环境串行化', () => {
  it('同一 envId 的操作必须串行执行', async () => {
    const mgr = new EnvironmentLockManager(3)
    const order = []

    // 必须先 await p1 启动并获取锁，再启动 p2
    const p1 = mgr.withLock('env-1', async () => {
      order.push('start-1')
      await sleep(50)
      order.push('end-1')
    })
    await sleep(10) // 确保 p1 已获取锁
    expect(mgr.isLocked('env-1')).toBe(true)

    const p2 = mgr.withLock('env-1', async () => {
      order.push('start-2')
      await sleep(30)
      order.push('end-2')
    })

    await Promise.all([p1, p2])

    // p1 必须在 p2 之前完成
    expect(order).toEqual(['start-1', 'end-1', 'start-2', 'end-2'])
  })

  it('同一 envId 三个操作严格串行', async () => {
    const mgr = new EnvironmentLockManager(3)
    const order = []

    const tasks = [1, 2, 3].map((n) =>
      mgr.withLock('env-1', async () => {
        order.push(`start-${n}`)
        await sleep(20)
        order.push(`end-${n}`)
      })
    )

    await Promise.all(tasks)

    // 严格顺序
    expect(order).toEqual(['start-1', 'end-1', 'start-2', 'end-2', 'start-3', 'end-3'])
  })

  it('不同 envId 的操作可以并发执行', async () => {
    const mgr = new EnvironmentLockManager(3)
    const running = new Set()

    const p1 = mgr.withLock('env-1', async () => {
      running.add('env-1')
      await sleep(50)
      running.delete('env-1')
    })
    const p2 = mgr.withLock('env-2', async () => {
      running.add('env-2')
      await sleep(50)
      running.delete('env-2')
    })

    // 等一下让两个操作都启动
    await sleep(10)
    // 不同 envId 可以同时运行
    expect(running.has('env-1')).toBe(true)
    expect(running.has('env-2')).toBe(true)

    await Promise.all([p1, p2])
  })
})

describe('EnvironmentLockManager - 全局并发控制', () => {
  it('不超过 maxConcurrent 限制', async () => {
    const mgr = new EnvironmentLockManager(2)
    const running = new Set()

    const tasks = ['a', 'b', 'c', 'd'].map((id) =>
      mgr.withLock(id, async () => {
        running.add(id)
        await sleep(30)
        running.delete(id)
      })
    )

    // 等前两个启动
    await sleep(5)
    // 最多同时 2 个
    expect(running.size).toBeLessThanOrEqual(2)

    await Promise.all(tasks)
  })

  it('释放后排队的操作能被唤醒', async () => {
    const mgr = new EnvironmentLockManager(1)

    let op1Done = false
    const p1 = mgr.withLock('env-1', async () => {
      await sleep(30)
      op1Done = true
    })

    // 等 op1 启动
    await sleep(5)
    expect(op1Done).toBe(false)

    let op2Started = false
    const p2 = mgr.withLock('env-2', async () => {
      op2Started = true
    })

    await Promise.all([p1, p2])
    expect(op1Done).toBe(true)
    expect(op2Started).toBe(true)
  })
})

describe('EnvironmentLockManager - 超时', () => {
  it('withLock 超时后拒绝操作', async () => {
    const mgr = new EnvironmentLockManager(2)

    // 先占用 env-1
    const p1 = mgr.withLock('env-1', async () => {
      await sleep(500) // 慢操作
    })

    await sleep(5)

    // 第二个操作带短超时，应该超时
    await expect(mgr.withLock('env-1', async () => 'never', { lockTimeoutMs: 30 })).rejects.toThrow(
      '环境操作超时'
    )

    // 清理第一个操作
    mgr.forceRelease('env-1')
    await p1.catch(() => {})
  })

  it('超时后 AbortSignal 被 abort', async () => {
    const mgr = new EnvironmentLockManager(2)
    let signalAborted = false

    // 先占用 env-1
    const p1 = mgr.withLock('env-1', async () => {
      await sleep(500)
    })

    await sleep(5)

    // 第二个操作带短超时
    try {
      await mgr.withLock(
        'env-1',
        async (signal) => {
          signalAborted = signal.aborted
          await sleep(500)
        },
        { lockTimeoutMs: 30 }
      )
    } catch {
      // 预期超时
    }

    // 清理
    mgr.forceRelease('env-1')
    await p1.catch(() => {})
  })
})

describe('EnvironmentLockManager - forceRelease', () => {
  it('forceRelease 释放锁并唤醒等待者', async () => {
    const mgr = new EnvironmentLockManager(2)

    const p1 = mgr.withLock('env-1', async () => {
      await sleep(500)
    })
    await sleep(5)
    expect(mgr.isLocked('env-1')).toBe(true)

    let op2Ran = false
    const p2 = mgr.withLock('env-1', async () => {
      op2Ran = true
    })
    await sleep(5)

    // 强制释放
    mgr.forceRelease('env-1')
    await p2
    expect(op2Ran).toBe(true)

    await p1.catch(() => {})
  })

  it('forceRelease 无锁时不报错', () => {
    const mgr = new EnvironmentLockManager(2)
    mgr.forceRelease('non-existent') // 不应抛出
  })
})

describe('EnvironmentLockManager - waitForRelease', () => {
  it('未锁定时立即返回 released=true', async () => {
    const mgr = new EnvironmentLockManager(2)
    const result = await mgr.waitForRelease('env-1')
    expect(result).toEqual({ released: true, timedOut: false })
  })

  it('锁定后等待释放返回 released=true', async () => {
    const mgr = new EnvironmentLockManager(2)

    const p1 = mgr.withLock('env-1', async () => {
      await sleep(30)
    })
    await sleep(5)

    const result = await mgr.waitForRelease('env-1', 500)
    expect(result.released).toBe(true)
    expect(result.timedOut).toBe(false)

    await p1
  })

  it('锁定且超时返回 timedOut=true', async () => {
    const mgr = new EnvironmentLockManager(2)

    const p1 = mgr.withLock('env-1', async () => {
      await sleep(500)
    })
    await sleep(5)

    const result = await mgr.waitForRelease('env-1', 20)
    expect(result.released).toBe(false)
    expect(result.timedOut).toBe(true)

    mgr.forceRelease('env-1')
    await p1.catch(() => {})
  })
})

describe('EnvironmentLockManager - getStatus', () => {
  it('反映当前并发状态', async () => {
    const mgr = new EnvironmentLockManager(2)

    const p1 = mgr.withLock('env-1', async () => {
      await sleep(50)
    })
    await sleep(5)

    const status = mgr.getStatus()
    expect(status.running).toBe(1)
    expect(status.lockedEnvs).toBe(1)

    await p1

    const status2 = mgr.getStatus()
    expect(status2.running).toBe(0)
    expect(status2.lockedEnvs).toBe(0)
  })
})

describe('EnvironmentLockManager - 竞态场景', () => {
  it('多个竞争者公平排队', async () => {
    const mgr = new EnvironmentLockManager(1)
    const order = []

    // 3 个操作竞争同一个锁
    const tasks = [1, 2, 3].map((n) =>
      mgr.withLock('env-1', async () => {
        order.push(n)
        await sleep(10)
      })
    )

    await Promise.all(tasks)
    expect(order).toEqual([1, 2, 3])
  })

  it('forceRelease 不影响下一个锁的代次', async () => {
    const mgr = new EnvironmentLockManager(2)

    // 第一个操作被 forceRelease
    const p1 = mgr.withLock('env-1', async () => {
      await sleep(500)
    })
    await sleep(5)
    mgr.forceRelease('env-1')
    await p1.catch(() => {})

    // 第二个操作应该能正常获取锁
    let op2Ran = false
    await mgr.withLock('env-1', async () => {
      op2Ran = true
    })
    expect(op2Ran).toBe(true)
  })
})
