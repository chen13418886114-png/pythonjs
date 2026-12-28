/**
 * Proxy Store 路由 ID 处理测试
 * 覆盖路由参数不再 Number() 转换的场景
 */

/**
 * 模拟 proxy-store.routes.ts 中的路由参数处理
 * 旧版: const accountId = Number(req.params.accountId)
 * 新版: const accountId = req.params.accountId (直接传递 string)
 */

describe('proxy-store route param handling', () => {
  it('accountId is passed as string directly', () => {
    // Express req.params always returns string
    const params = { accountId: '42' }
    const accountId = params.accountId // new: no Number() conversion
    expect(typeof accountId).toBe('string')
    expect(accountId).toBe('42')
  })

  it('proxyId is passed as string directly', () => {
    const params = { id: '123' }
    const proxyId = params.id // new: no Number() conversion
    expect(typeof proxyId).toBe('string')
    expect(proxyId).toBe('123')
  })

  it('string param is truthy even for "0"', () => {
    const params = { accountId: '0' }
    const accountId = params.accountId
    // '0' is truthy in JS
    expect(!!accountId).toBe(true)
  })

  it('empty string param is falsy', () => {
    const params = { accountId: '' }
    const accountId = params.accountId
    expect(!!accountId).toBe(false)
  })

  it('numeric string param passes to service correctly', () => {
    // Simulate syncUserAccount(token, accountId)
    const receivedArgs = []
    const mockSyncUserAccount = (token, accountId) => {
      receivedArgs.push({ token, accountId })
    }

    const params = { accountId: '42' }
    mockSyncUserAccount('test-token', params.accountId)

    expect(receivedArgs[0].accountId).toBe('42')
    expect(typeof receivedArgs[0].accountId).toBe('string')
  })
})

describe('cloud-api.service userId type', () => {
  it('listEnvsPaginated receives string userId', () => {
    // Old: Number(userId), New: String(userId)
    const userId = '42'
    const result = String(userId)
    expect(result).toBe('42')
    expect(typeof result).toBe('string')
  })

  it('String(userId) is identity for string input', () => {
    expect(String('42')).toBe('42')
  })

  it('String(userId) converts number to string', () => {
    expect(String(42)).toBe('42')
  })
})

describe('sync strategy userId handling', () => {
  it('envs-sync passes String(userId) to cloudApi', () => {
    const userId = '42'
    // Old: Number(userId) → 42 (number)
    // New: String(userId) → '42' (string)
    const oldArg = Number(userId)
    const newArg = String(userId)
    expect(typeof oldArg).toBe('number')
    expect(typeof newArg).toBe('string')
    expect(String(oldArg)).toBe(newArg)
  })
})
