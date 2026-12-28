/**
 * batch-utils 工具测试
 * parseBatchIds 函数边界测试
 */

const DEFAULT_MAX_BATCH_COUNT = 1000

class ValidationException extends Error {
  constructor(field, value, message) {
    super(message)
    this.name = 'ValidationException'
    this.field = field
    this.value = value
  }
}

function parseBatchIds(ids, maxCount = DEFAULT_MAX_BATCH_COUNT) {
  const raw = typeof ids === 'string' ? ids.trim() : ''
  if (!raw) {
    throw new ValidationException('ids', ids, 'ids参数不能为空')
  }

  let parts
  // 尝试按逗号分割
  if (raw.includes(',')) {
    parts = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  } else {
    // 也支持空格、换行、混合分割
    parts = raw.split(/[,\s]+/).filter(Boolean)
  }

  const result = []
  const seen = new Set()

  for (const part of parts) {
    const strId = String(part).trim()
    if (!strId || !/^\d+$/.test(strId)) {
      throw new ValidationException('ids', ids, 'ids参数格式错误')
    }
    if (seen.has(strId)) continue
    seen.add(strId)
    result.push(strId)
    if (result.length > maxCount) {
      throw new ValidationException('ids', ids, `ids数量不能超过${maxCount}`)
    }
  }

  return result
}

describe('parseBatchIds', () => {
  it('parses comma-separated IDs', () => {
    expect(parseBatchIds('1,2,3')).toEqual(['1', '2', '3'])
  })

  it('parses space-separated IDs', () => {
    expect(parseBatchIds('1 2 3')).toEqual(['1', '2', '3'])
  })

  it('parses newline-separated IDs', () => {
    expect(parseBatchIds('1\n2\n3')).toEqual(['1', '2', '3'])
  })

  it('parses tab-separated IDs', () => {
    expect(parseBatchIds('1\t2\t3')).toEqual(['1', '2', '3'])
  })

  it('deduplicates repeated IDs', () => {
    expect(parseBatchIds('1,2,2,3,1')).toEqual(['1', '2', '3'])
  })

  it('handles whitespace around IDs', () => {
    expect(parseBatchIds(' 1 , 2 , 3 ')).toEqual(['1', '2', '3'])
  })

  it('handles single ID', () => {
    expect(parseBatchIds('42')).toEqual(['42'])
  })

  it('handles large numbers (bigint-safe strings)', () => {
    expect(parseBatchIds('9007199254740993')).toEqual(['9007199254740993'])
  })

  it('throws on empty string', () => {
    expect(() => parseBatchIds('')).toThrow('ids参数不能为空')
  })

  it('throws on whitespace-only string', () => {
    expect(() => parseBatchIds('   ')).toThrow('ids参数不能为空')
  })

  it('throws on non-numeric ID', () => {
    expect(() => parseBatchIds('1,abc,3')).toThrow('ids参数格式错误')
  })

  it('throws on negative number', () => {
    expect(() => parseBatchIds('1,-2,3')).toThrow('ids参数格式错误')
  })

  it('throws on decimal', () => {
    expect(() => parseBatchIds('1,2.5,3')).toThrow('ids参数格式错误')
  })

  it('throws when exceeding maxCount', () => {
    expect(() => parseBatchIds('1,2,3', 2)).toThrow('ids数量不能超过2')
  })

  it('respects custom maxCount', () => {
    expect(parseBatchIds('1,2', 5)).toEqual(['1', '2'])
  })

  it('handles very long ID numbers', () => {
    expect(parseBatchIds('12345678901234567890')).toEqual(['12345678901234567890'])
  })
})
