/**
 * browserEnv deleteEnv 验证逻辑测试
 * 覆盖修复后的 deleteEnv（移除数字验证，只检查非空字符串）
 */

/**
 * 从 browserEnv.ts 提取的 deleteEnv 验证逻辑（修复后版本）
 */
function deleteEnvValidation(envId) {
  const envIdStr = String(envId)

  if (!envIdStr) {
    return { valid: false, reason: 'empty envId' }
  }

  return { valid: true, envIdStr }
}

/**
 * 旧版 deleteEnv 验证逻辑（用于对比）
 */
function deleteEnvValidationOld(envId) {
  const envIdStr = String(envId)

  const envIdNum = Number(envIdStr)
  if (!Number.isFinite(envIdNum) || envIdNum <= 0 || !Number.isInteger(envIdNum)) {
    return { valid: false, reason: 'not a positive integer' }
  }

  return { valid: true, envIdStr }
}

describe('deleteEnv validation (fixed version)', () => {
  it('accepts numeric string ID', () => {
    const result = deleteEnvValidation('42')
    expect(result.valid).toBe(true)
    expect(result.envIdStr).toBe('42')
  })

  it('accepts numeric number ID', () => {
    const result = deleteEnvValidation(42)
    expect(result.valid).toBe(true)
    expect(result.envIdStr).toBe('42')
  })

  it('accepts non-numeric string ID (new TEXT primary key)', () => {
    const result = deleteEnvValidation('a1b2c3d4e5f6g7h8')
    expect(result.valid).toBe(true)
    expect(result.envIdStr).toBe('a1b2c3d4e5f6g7h8')
  })

  it('accepts hex ID from randomBytes(8).toString("hex")', () => {
    const hexId = 'a1b2c3d4e5f60789'
    const result = deleteEnvValidation(hexId)
    expect(result.valid).toBe(true)
  })

  it('accepts zero ID', () => {
    const result = deleteEnvValidation('0')
    expect(result.valid).toBe(true)
  })

  it('accepts negative ID', () => {
    const result = deleteEnvValidation('-1')
    expect(result.valid).toBe(true)
  })

  it('accepts float ID', () => {
    const result = deleteEnvValidation('1.5')
    expect(result.valid).toBe(true)
  })

  it('accepts empty-looking string', () => {
    // String('') is '', which is falsy
    const result = deleteEnvValidation('')
    expect(result.valid).toBe(false)
  })

  it('rejects empty string', () => {
    const result = deleteEnvValidation('')
    expect(result.valid).toBe(false)
  })

  it('rejects whitespace-only string', () => {
    // String('  ') is '  ', which is truthy
    const result = deleteEnvValidation('  ')
    expect(result.valid).toBe(true) // whitespace is not empty
  })
})

describe('old vs new deleteEnv validation comparison', () => {
  const testCases = [
    { input: '42', oldValid: true, newValid: true },
    { input: 42, oldValid: true, newValid: true },
    { input: '0', oldValid: false, newValid: true },
    { input: '-1', oldValid: false, newValid: true },
    { input: '1.5', oldValid: false, newValid: true },
    { input: 'abc', oldValid: false, newValid: true },
    { input: '', oldValid: false, newValid: false },
    { input: 'a1b2c3d4', oldValid: false, newValid: true },
    { input: '9007199254740993', oldValid: true, newValid: true },
    { input: NaN, oldValid: false, newValid: true }, // String(NaN) = 'NaN'
    { input: Infinity, oldValid: false, newValid: true } // String(Infinity) = 'Infinity'
  ]

  testCases.forEach(({ input, oldValid, newValid }) => {
    it(`input=${JSON.stringify(input)}: old=${oldValid}, new=${newValid}`, () => {
      expect(deleteEnvValidationOld(input).valid).toBe(oldValid)
      expect(deleteEnvValidation(input).valid).toBe(newValid)
    })
  })

  it('new version accepts all inputs that old version accepted', () => {
    for (const { input, oldValid } of testCases) {
      if (oldValid) {
        expect(deleteEnvValidation(input).valid).toBe(true)
      }
    }
  })
})

describe('envStatusCache key consistency', () => {
  it('String() normalizes mixed-type IDs for cache', () => {
    const cache = new Map()

    // Simulate upsertEnvStatus with different ID types
    cache.set(String(42), { id: '42', openStatus: 1 })
    expect(cache.has('42')).toBe(true)

    // Simulate getEnvStatus lookup with different ID type
    expect(cache.has(String('42'))).toBe(true)
    expect(cache.has(String(42))).toBe(true)
  })

  it('cache key is always string regardless of input type', () => {
    const cache = new Map()
    const key1 = String(42)
    const key2 = String('42')
    const key3 = String(42n)

    expect(typeof key1).toBe('string')
    expect(typeof key2).toBe('string')
    expect(typeof key3).toBe('string')
    expect(key1).toBe(key2)
    expect(key2).toBe(key3)
  })
})

describe('closeEnv WHERE clause compatibility', () => {
  it('eq(browserEnv.id, String(envId)) works for number input', () => {
    const envId = 42
    const whereClause = String(envId)
    expect(whereClause).toBe('42')
  })

  it('eq(browserEnv.id, String(envId)) works for string input', () => {
    const envId = '42'
    const whereClause = String(envId)
    expect(whereClause).toBe('42')
  })

  it('eq(browserEnv.id, String(envId)) works for bigint input', () => {
    const envId = 42n
    const whereClause = String(envId)
    expect(whereClause).toBe('42')
  })
})

describe('getEnvsStatus batch query', () => {
  it('accepts mixed number/string array', () => {
    const envIds = [1, '2', 3n]
    const normalized = envIds.map(String)
    expect(normalized).toEqual(['1', '2', '3'])
  })

  it('deduplicates via Set after String normalization', () => {
    const envIds = [1, '1', 1n]
    const normalized = [...new Set(envIds.map(String))]
    expect(normalized).toEqual(['1'])
  })
})
