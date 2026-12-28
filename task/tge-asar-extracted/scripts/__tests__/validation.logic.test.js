/**
 * validation.ts 解析逻辑测试
 * 测试 ensurePositiveInt / validateProxyId / validateGroupId 中的 ID 验证逻辑
 * 不涉及 HTTP 调用（仅测试纯解析逻辑）
 */

/**
 * 从 browser.ts 提取的 ensurePositiveInt 逻辑
 */
function ensurePositiveInt(v) {
  if (typeof v === 'number' && Number.isInteger(v) && v >= 1) return v
  if (typeof v === 'string') {
    const n = parseInt(v, 10)
    if (!isNaN(n) && n >= 1 && String(n) === v.trim()) return n
  }
  return null
}

/**
 * 从 validation.ts 提取的验证逻辑（实际调用时还有 try/catch）
 */
function idValidationPass(id) {
  const strId = String(id).trim()
  const parsed = parseInt(strId, 10)
  return parsed > 0 && String(parsed) === strId
}

describe('ensurePositiveInt', () => {
  it('accepts valid positive integers (number)', () => {
    expect(ensurePositiveInt(1)).toBe(1)
    expect(ensurePositiveInt(100)).toBe(100)
    expect(ensurePositiveInt(999999)).toBe(999999)
  })

  it('accepts valid positive integers (string)', () => {
    expect(ensurePositiveInt('1')).toBe(1)
    expect(ensurePositiveInt('100')).toBe(100)
  })

  it('rejects zero', () => {
    expect(ensurePositiveInt(0)).toBeNull()
    expect(ensurePositiveInt('0')).toBeNull()
  })

  it('rejects negative numbers', () => {
    expect(ensurePositiveInt(-1)).toBeNull()
    expect(ensurePositiveInt('-1')).toBeNull()
  })

  it('rejects floats', () => {
    expect(ensurePositiveInt(1.5)).toBeNull()
    expect(ensurePositiveInt('1.5')).toBeNull()
  })

  it('rejects non-numeric strings', () => {
    expect(ensurePositiveInt('abc')).toBeNull()
    expect(ensurePositiveInt('')).toBeNull()
  })

  it('rejects strings with leading zeros', () => {
    // parseInt('01') = 1, String(1) = '1', '1' !== '01' => null
    expect(ensurePositiveInt('01')).toBeNull()
  })

  it('rejects strings with trailing non-numeric', () => {
    // parseInt('123abc', 10) = 123, String(123) = '123', '123' !== '123abc' => null
    expect(ensurePositiveInt('123abc')).toBeNull()
  })

  it('rejects null and undefined', () => {
    expect(ensurePositiveInt(null)).toBeNull()
    expect(ensurePositiveInt(undefined)).toBeNull()
  })

  it('rejects booleans', () => {
    expect(ensurePositiveInt(true)).toBeNull()
    expect(ensurePositiveInt(false)).toBeNull()
  })

  it('rejects objects', () => {
    expect(ensurePositiveInt({})).toBeNull()
    expect(ensurePositiveInt([])).toBeNull()
  })
})

describe('idValidationPass（validateProxyId/validateGroupId 中的验证逻辑）', () => {
  it('accepts valid numeric string', () => {
    expect(idValidationPass('42')).toBe(true)
    expect(idValidationPass('1')).toBe(true)
    expect(idValidationPass('999999')).toBe(true)
  })

  it('accepts valid number (the original bug: .trim() on number)', () => {
    // 这是原来会崩溃的情况：String(5).trim() = "5", 正常执行
    expect(idValidationPass(42)).toBe(true)
    expect(idValidationPass(1)).toBe(true)
  })

  it('rejects invalid inputs', () => {
    expect(idValidationPass('0')).toBe(false)
    expect(idValidationPass('-1')).toBe(false)
    expect(idValidationPass('abc')).toBe(false)
    expect(idValidationPass('')).toBe(false)
    expect(idValidationPass(0)).toBe(false)
    expect(idValidationPass(-1)).toBe(false)
  })

  it('rejects zero-padded strings', () => {
    expect(idValidationPass('01')).toBe(false)
  })

  it('rejects mixed content', () => {
    expect(idValidationPass('123abc')).toBe(false)
  })

  it('handles null/undefined gracefully', () => {
    // String(null) = "null", parseInt("null") = NaN, NaN > 0 = false
    expect(idValidationPass(null)).toBe(false)
    // String(undefined) = "undefined"
    expect(idValidationPass(undefined)).toBe(false)
  })
})
