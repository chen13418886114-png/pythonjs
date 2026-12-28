/**
 * 书签验证逻辑测试（TEXT ID 版本）
 * 覆盖 validateBookmarkData 中 group.id 的验证逻辑
 */

/**
 * 从 bookmark.ts 提取的 validateBookmarkData 中 group.id 验证逻辑
 */
function validateBookmarkGroupIds(data) {
  const errors = []
  if (data.groups && Array.isArray(data.groups)) {
    data.groups.forEach((group, index) => {
      if (!group || typeof group !== 'object') {
        errors.push(`groups[${index}] must be an object`)
      } else {
        const rawId = group.id
        const groupIdNum = Number(rawId)
        if (!Number.isFinite(groupIdNum) || groupIdNum <= 0 || !Number.isInteger(groupIdNum)) {
          errors.push(`groups[${index}].id must be a positive integer`)
          return
        }
        group.id = String(rawId)
      }
    })
  }
  return errors
}

/**
 * 从 bookmark.ts 提取的完整 validateBookmarkData
 */
function validateBookmarkData(data) {
  const errors = []

  if (!data.title || typeof data.title !== 'string' || data.title.trim() === '') {
    errors.push('title is required and must be a non-empty string')
  }
  if (!data.url || typeof data.url !== 'string' || data.url.trim() === '') {
    errors.push('url is required and must be a non-empty string')
  }

  if (data.url && typeof data.url === 'string' && data.url.trim() !== '') {
    try {
      new URL(data.url)
    } catch {
      errors.push('url must be a valid URL format')
    }
  }

  if (data.title && typeof data.title === 'string' && data.title.length > 255) {
    errors.push('title must not exceed 255 characters')
  }

  if (data.groups && !Array.isArray(data.groups)) {
    errors.push('groups must be an array')
  }
  if (data.groups && Array.isArray(data.groups)) {
    data.groups.forEach((group, index) => {
      if (!group || typeof group !== 'object') {
        errors.push(`groups[${index}] must be an object`)
      } else {
        const rawId = group.id
        const groupIdNum = Number(rawId)
        if (!Number.isFinite(groupIdNum) || groupIdNum <= 0 || !Number.isInteger(groupIdNum)) {
          errors.push(`groups[${index}].id must be a positive integer`)
          return
        }
        group.id = String(rawId)
      }
    })
  }

  return errors
}

describe('validateBookmarkGroupIds', () => {
  it('accepts numeric group id as number', () => {
    const data = { groups: [{ id: 42 }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(0)
    expect(data.groups[0].id).toBe('42') // converted to string
  })

  it('accepts numeric group id as string', () => {
    const data = { groups: [{ id: '42' }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(0)
    expect(data.groups[0].id).toBe('42')
  })

  it('accepts large numeric id as string (bigint-safe)', () => {
    const data = { groups: [{ id: '9007199254740993' }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(0)
    expect(data.groups[0].id).toBe('9007199254740993')
  })

  it('accepts id "1" (minimum valid)', () => {
    const data = { groups: [{ id: '1' }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(0)
  })

  it('rejects id "0"', () => {
    const data = { groups: [{ id: '0' }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
    expect(errors[0]).toContain('positive integer')
  })

  it('rejects negative id', () => {
    const data = { groups: [{ id: -1 }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects float id', () => {
    const data = { groups: [{ id: 1.5 }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects string float id', () => {
    const data = { groups: [{ id: '1.5' }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects non-numeric string id', () => {
    const data = { groups: [{ id: 'abc' }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects empty string id', () => {
    const data = { groups: [{ id: '' }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects null id', () => {
    const data = { groups: [{ id: null }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects undefined id', () => {
    const data = { groups: [{ id: undefined }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects NaN id', () => {
    const data = { groups: [{ id: NaN }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects non-object group', () => {
    const data = { groups: ['invalid'] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1)
    expect(errors[0]).toContain('must be an object')
  })

  it('validates multiple groups', () => {
    const data = { groups: [{ id: 1 }, { id: '2' }, { id: 0 }] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(1) // only id: 0 fails
  })

  it('handles empty groups array', () => {
    const data = { groups: [] }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(0)
  })

  it('handles missing groups field', () => {
    const data = { title: 'test' }
    const errors = validateBookmarkGroupIds(data)
    expect(errors).toHaveLength(0)
  })
})

describe('validateBookmarkData (full)', () => {
  it('passes with valid data', () => {
    const errors = validateBookmarkData({
      title: 'Test Bookmark',
      url: 'https://example.com',
      groups: [{ id: 1 }]
    })
    expect(errors).toHaveLength(0)
  })

  it('requires title', () => {
    const errors = validateBookmarkData({ url: 'https://example.com' })
    expect(errors.some((e) => e.includes('title'))).toBe(true)
  })

  it('requires url', () => {
    const errors = validateBookmarkData({ title: 'Test' })
    expect(errors.some((e) => e.includes('url'))).toBe(true)
  })

  it('validates URL format', () => {
    const errors = validateBookmarkData({ title: 'Test', url: 'not-a-url' })
    expect(errors.some((e) => e.includes('valid URL'))).toBe(true)
  })

  it('enforces title max length', () => {
    const errors = validateBookmarkData({ title: 'x'.repeat(256), url: 'https://example.com' })
    expect(errors.some((e) => e.includes('255 characters'))).toBe(true)
  })

  it('rejects non-array groups', () => {
    const errors = validateBookmarkData({
      title: 'Test',
      url: 'https://example.com',
      groups: 'not-an-array'
    })
    expect(errors.some((e) => e.includes('groups must be an array'))).toBe(true)
  })
})
