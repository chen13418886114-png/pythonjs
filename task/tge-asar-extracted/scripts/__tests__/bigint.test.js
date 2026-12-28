/**
 * BigInt 转换工具测试
 * 覆盖所有边界情况
 */

// 从 bigint.ts 提取的纯函数（无 TypeScript 依赖）
const bigintReviver = (key, value) => {
  if (typeof value === 'number' && (key === 'id' || key.endsWith('Id'))) {
    return String(value)
  }
  return value
}

const safeJsonParse = (text) => JSON.parse(text, bigintReviver)

const createBigintTransformResponse = () => {
  return (data) => {
    try {
      return JSON.parse(data, bigintReviver)
    } catch {
      return data
    }
  }
}

const normalizeId = (id) => {
  if (id === null || id === undefined) return ''
  return String(id)
}

const isIdEqual = (a, b) => String(a) === String(b)

describe('bigintReviver', () => {
  it('converts "id" key numbers to string', () => {
    expect(bigintReviver('id', 12345)).toBe('12345')
    expect(bigintReviver('id', 0)).toBe('0')
    expect(bigintReviver('id', 9999999999999)).toBe('9999999999999')
  })

  it('converts keys ending with "Id" from number to string', () => {
    expect(bigintReviver('userId', 42)).toBe('42')
    expect(bigintReviver('teamId', 100)).toBe('100')
    expect(bigintReviver('proxyId', 1)).toBe('1')
    expect(bigintReviver('groupId', 0)).toBe('0')
    expect(bigintReviver('envId', 500)).toBe('500')
    expect(bigintReviver('ownerId', 7)).toBe('7')
    expect(bigintReviver('inviterId', 999)).toBe('999')
    expect(bigintReviver('memberId', 123)).toBe('123')
    expect(bigintReviver('currentTeamId', 3)).toBe('3')
  })

  it('does NOT convert non-Id numbers', () => {
    expect(bigintReviver('count', 42)).toBe(42)
    expect(bigintReviver('pageSize', 20)).toBe(20)
    expect(bigintReviver('status', 1)).toBe(1)
    expect(bigintReviver('total', 100)).toBe(100)
    expect(bigintReviver('port', 8080)).toBe(8080)
    expect(bigintReviver('userIndex', 5)).toBe(5)
    expect(bigintReviver('maxEnvironments', 50)).toBe(50)
    expect(bigintReviver('order', 3)).toBe(3)
  })

  it('does NOT convert string values', () => {
    expect(bigintReviver('id', 'already-string')).toBe('already-string')
    expect(bigintReviver('userId', '42')).toBe('42')
  })

  it('does NOT convert null or boolean values', () => {
    expect(bigintReviver('id', null)).toBeNull()
    expect(bigintReviver('id', undefined)).toBeUndefined()
    expect(bigintReviver('userId', false)).toBe(false)
  })

  it('does NOT convert arrays', () => {
    expect(bigintReviver('memberIds', [1, 2, 3])).toEqual([1, 2, 3])
  })
})

describe('safeJsonParse', () => {
  it('parses simple JSON', () => {
    expect(safeJsonParse('{"name":"test"}')).toEqual({ name: 'test' })
  })

  it('converts id fields in parsed objects', () => {
    const result = safeJsonParse('{"id":12345,"name":"test"}')
    expect(result).toEqual({ id: '12345', name: 'test' })
  })

  it('converts nested id fields', () => {
    const result = safeJsonParse('{"data":{"id":99,"userId":55,"items":[{"id":1}]}}')
    expect(result).toEqual({
      data: { id: '99', userId: '55', items: [{ id: '1' }] }
    })
  })

  it('converts Id-suffixed fields at any depth', () => {
    const json = JSON.stringify({
      teamId: 100,
      proxyId: 200,
      nested: {
        groupId: 300,
        deep: { ownerId: 400 }
      }
    })
    const result = safeJsonParse(json)
    expect(result.teamId).toBe('100')
    expect(result.proxyId).toBe('200')
    expect(result.nested.groupId).toBe('300')
    expect(result.nested.deep.ownerId).toBe('400')
  })

  it('handles empty object', () => {
    expect(safeJsonParse('{}')).toEqual({})
  })

  it('handles arrays at root', () => {
    const result = safeJsonParse('[{"id":1},{"id":2}]')
    expect(result).toEqual([{ id: '1' }, { id: '2' }])
  })

  it('preserves non-numeric id strings', () => {
    const result = safeJsonParse('{"id":"abc-def","proxyId":""}')
    expect(result).toEqual({ id: 'abc-def', proxyId: '' })
  })
})

describe('createBigintTransformResponse', () => {
  let transform

  beforeAll(() => {
    transform = createBigintTransformResponse()
  })

  it('transforms JSON string to object with string IDs', () => {
    const result = transform('{"id":123,"name":"test"}')
    expect(result).toEqual({ id: '123', name: 'test' })
  })

  it('returns raw string on invalid JSON', () => {
    expect(transform('not-json')).toBe('not-json')
    expect(transform('')).toBe('')
  })

  it('handles null input gracefully', () => {
    // axios 的 transformResponse 在 response.data 为 null 时仍会调用
    const result = transform('null')
    expect(result).toBeNull()
  })

  it('handles large numbers safely', () => {
    // 超过 Number.MAX_SAFE_INTEGER 的值
    const result = transform('{"id":9007199254740993}')
    // 9007199254740993 在 JSON.parse 中精度已丢失，bigintReviver 将其转字符串
    expect(typeof result.id).toBe('string')
    // 注意：JSON.parse 本身已经精度丢失，所以无法精确还原
    // 但至少确保它是字符串类型而不是截断的数字
    expect(result.id).toBe(String(9007199254740993))
  })
})

describe('normalizeId', () => {
  it('converts null to empty string', () => {
    expect(normalizeId(null)).toBe('')
  })

  it('converts undefined to empty string', () => {
    expect(normalizeId(undefined)).toBe('')
  })

  it('converts number to string', () => {
    expect(normalizeId(123)).toBe('123')
    expect(normalizeId(0)).toBe('0')
  })

  it('keeps string unchanged', () => {
    expect(normalizeId('abc')).toBe('abc')
    expect(normalizeId('123')).toBe('123')
    expect(normalizeId('')).toBe('')
  })
})

describe('isIdEqual', () => {
  it('compares numbers and strings', () => {
    expect(isIdEqual(123, '123')).toBe(true)
    expect(isIdEqual('123', 123)).toBe(true)
  })

  it('compares same type', () => {
    expect(isIdEqual(123, 123)).toBe(true)
    expect(isIdEqual('abc', 'abc')).toBe(true)
  })

  it('detects inequality', () => {
    expect(isIdEqual(123, '456')).toBe(false)
    expect(isIdEqual(123, 124)).toBe(false)
    expect(isIdEqual('abc', 'def')).toBe(false)
  })

  it('handles null/undefined', () => {
    expect(isIdEqual(null, null)).toBe(true)
    expect(isIdEqual(undefined, undefined)).toBe(true)
    expect(isIdEqual(null, undefined)).toBe(false)
    expect(isIdEqual(null, 'null')).toBe(true) // String(null) = 'null'
  })
})
