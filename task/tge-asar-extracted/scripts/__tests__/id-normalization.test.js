/**
 * ID 标准化与类型转换测试
 * 覆盖 normalizeGroupId、String(id) 模式、cache key 处理
 */

/**
 * 从 bookmark/index.ts 提取的 normalizeGroupId
 * 将各种类型的 groupId 统一为 string
 */
const normalizeGroupId = (groupId) => {
  if (groupId === null || groupId === undefined) return groupId
  return String(groupId)
}

/**
 * 从 browserEnv.ts 提取的 cache key 标准化模式
 */
const toCacheKey = (id) => String(id)

/**
 * 从 db.ts 提取的 ID 校验逻辑（用于 TEXT 主键迁移后的新验证）
 */
const isValidTextId = (id) => {
  const str = String(id)
  return str.length > 0
}

/**
 * 从 db.ts 提取的旧版数字 ID 校验（用于对比）
 */
const isValidIntegerId = (id) => {
  const num = Number(id)
  return Number.isFinite(num) && num > 0 && Number.isInteger(num)
}

/**
 * 从 randomBytes(8).toString('hex') 提取的 ID 生成模式
 */
const generateHexId = () => {
  const bytes = new Uint8Array(8)
  for (let i = 0; i < 8; i++) {
    bytes[i] = Math.floor(Math.random() * 256)
  }
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

describe('normalizeGroupId', () => {
  it('returns null for null input', () => {
    expect(normalizeGroupId(null)).toBeNull()
  })

  it('returns undefined for undefined input', () => {
    expect(normalizeGroupId(undefined)).toBeUndefined()
  })

  it('converts number to string', () => {
    expect(normalizeGroupId(42)).toBe('42')
    expect(normalizeGroupId(0)).toBe('0')
    expect(normalizeGroupId(-1)).toBe('-1')
    expect(normalizeGroupId(9999999999999)).toBe('9999999999999')
  })

  it('converts bigint to string', () => {
    expect(normalizeGroupId(42n)).toBe('42')
    expect(normalizeGroupId(0n)).toBe('0')
    expect(normalizeGroupId(9007199254740993n)).toBe('9007199254740993')
  })

  it('keeps string unchanged', () => {
    expect(normalizeGroupId('42')).toBe('42')
    expect(normalizeGroupId('abc')).toBe('abc')
    expect(normalizeGroupId('')).toBe('')
  })

  it('converts float to string', () => {
    expect(normalizeGroupId(3.14)).toBe('3.14')
    expect(normalizeGroupId(1.0)).toBe('1')
  })

  it('handles special number values', () => {
    expect(normalizeGroupId(NaN)).toBe('NaN')
    expect(normalizeGroupId(Infinity)).toBe('Infinity')
    expect(normalizeGroupId(-Infinity)).toBe('-Infinity')
  })
})

describe('toCacheKey (cache key normalization)', () => {
  it('converts number to string key', () => {
    const cache = new Map()
    cache.set(toCacheKey(42), 'value')
    expect(cache.has('42')).toBe(true)
    expect(cache.get('42')).toBe('value')
  })

  it('converts string to string key', () => {
    const cache = new Map()
    cache.set(toCacheKey('42'), 'value')
    expect(cache.has('42')).toBe(true)
  })

  it('ensures consistent keys for mixed types', () => {
    const cache = new Map()
    cache.set(toCacheKey(42), 'from-number')
    cache.set(toCacheKey('42'), 'from-string')
    // String(42) === String('42') === '42', so second write overwrites
    expect(cache.size).toBe(1)
    expect(cache.get('42')).toBe('from-string')
  })

  it('handles bigint keys', () => {
    const cache = new Map()
    cache.set(toCacheKey(42n), 'bigint-value')
    expect(cache.has('42')).toBe(true)
  })

  it('handles undefined and null keys', () => {
    expect(toCacheKey(undefined)).toBe('undefined')
    expect(toCacheKey(null)).toBe('null')
  })
})

describe('isValidTextId', () => {
  it('accepts non-empty strings', () => {
    expect(isValidTextId('abc')).toBe(true)
    expect(isValidTextId('123')).toBe(true)
    expect(isValidTextId('a1b2c3')).toBe(true)
  })

  it('accepts numeric strings', () => {
    expect(isValidTextId('42')).toBe(true)
    expect(isValidTextId('0')).toBe(true)
  })

  it('accepts numbers (converted to string)', () => {
    expect(isValidTextId(42)).toBe(true)
    expect(isValidTextId(0)).toBe(true)
  })

  it('rejects empty string', () => {
    expect(isValidTextId('')).toBe(false)
  })
})

describe('isValidIntegerId (comparison)', () => {
  it('accepts positive integers', () => {
    expect(isValidIntegerId(1)).toBe(true)
    expect(isValidIntegerId(42)).toBe(true)
  })

  it('rejects zero', () => {
    expect(isValidIntegerId(0)).toBe(false)
  })

  it('rejects negative', () => {
    expect(isValidIntegerId(-1)).toBe(false)
  })

  it('rejects non-numeric strings', () => {
    expect(isValidIntegerId('abc')).toBe(false)
  })

  it('rejects float', () => {
    expect(isValidIntegerId(1.5)).toBe(false)
  })
})

describe('generateHexId', () => {
  it('generates 16-character hex string', () => {
    const id = generateHexId()
    expect(id).toMatch(/^[0-9a-f]{16}$/)
  })

  it('generates unique IDs', () => {
    const ids = new Set()
    for (let i = 0; i < 100; i++) {
      ids.add(generateHexId())
    }
    expect(ids.size).toBe(100)
  })

  it('generates IDs that are valid TEXT primary keys', () => {
    for (let i = 0; i < 50; i++) {
      const id = generateHexId()
      expect(isValidTextId(id)).toBe(true)
    }
  })
})

describe('ID type consistency across modules', () => {
  it('String() produces consistent results for bookmark cache keys', () => {
    // Simulate bookmark cache behavior
    const bookmarksCache = new Map()

    // Simulate getAllBookmarks storing IDs
    const dbRows = [{ id: 42 }, { id: '43' }, { id: 9007199254740993n }]
    dbRows.forEach((b) => bookmarksCache.set(String(b.id), b))

    // All retrievable by string key
    expect(bookmarksCache.has('42')).toBe(true)
    expect(bookmarksCache.has('43')).toBe(true)
    expect(bookmarksCache.has('9007199254740993')).toBe(true)
  })

  it('String() produces consistent results for env cache keys', () => {
    const envStatusCache = new Map()

    // Simulate upsertEnvStatus storing IDs
    envStatusCache.set(String(42), { id: '42', openStatus: 1 })
    envStatusCache.set(String('42'), { id: '42', openStatus: 2 })

    // Same key, second write wins
    expect(envStatusCache.size).toBe(1)
    expect(envStatusCache.get('42').openStatus).toBe(2)
  })

  it('BigInt IDs survive String() round-trip', () => {
    const bigId = 9007199254740993n
    const strId = String(bigId)
    expect(strId).toBe('9007199254740993')
    // Can be used as map key
    const cache = new Map()
    cache.set(strId, 'data')
    expect(cache.get('9007199254740993')).toBe('data')
  })
})
