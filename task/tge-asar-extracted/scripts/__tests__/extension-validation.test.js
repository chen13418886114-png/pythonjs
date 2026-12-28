/**
 * 扩展验证逻辑测试（TEXT ID 版本）
 * 覆盖 validateExtensionData 中 teamId、group.id 的验证逻辑
 */

/**
 * 从 extension.ts 提取的 validateExtensionData 中关键验证逻辑
 */
function validateExtensionIds(data) {
  const errors = []

  if (data.teamId !== undefined && data.teamId !== null) {
    const teamIdNum = Number(data.teamId)
    if (!Number.isFinite(teamIdNum) || teamIdNum < 0 || !Number.isInteger(teamIdNum)) {
      errors.push('teamId must be a non-negative integer')
    }
  }

  if (data.groups && Array.isArray(data.groups)) {
    data.groups.forEach((group, index) => {
      if (!group || typeof group !== 'object') {
        errors.push(`groups[${index}] must be an object`)
      } else {
        const groupIdNum = Number(group.id)
        if (!Number.isFinite(groupIdNum) || groupIdNum <= 0 || !Number.isInteger(groupIdNum)) {
          errors.push(`groups[${index}].id must be a positive integer`)
        }
      }
    })
  }

  return errors
}

/**
 * 从 extension.ts 提取的完整 validateExtensionData
 */
function validateExtensionData(data) {
  const errors = []

  if (!data.uniqueId || typeof data.uniqueId !== 'string' || data.uniqueId.trim() === '') {
    errors.push('uniqueId is required and must be a non-empty string')
  }
  if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
    errors.push('name is required and must be a non-empty string')
  }

  if (data.teamId !== undefined && data.teamId !== null) {
    const teamIdNum = Number(data.teamId)
    if (!Number.isFinite(teamIdNum) || teamIdNum < 0 || !Number.isInteger(teamIdNum)) {
      errors.push('teamId must be a non-negative integer')
    }
  }

  if (data.fileUrl && typeof data.fileUrl === 'string' && data.fileUrl.trim() !== '') {
    try {
      new URL(data.fileUrl)
    } catch {
      errors.push('fileUrl must be a valid URL')
    }
  }

  if (data.groups && !Array.isArray(data.groups)) {
    errors.push('groups must be an array')
  }
  if (data.groups && Array.isArray(data.groups)) {
    data.groups.forEach((group, index) => {
      if (!group || typeof group !== 'object') {
        errors.push(`groups[${index}] must be an object`)
      } else {
        const groupIdNum = Number(group.id)
        if (!Number.isFinite(groupIdNum) || groupIdNum <= 0 || !Number.isInteger(groupIdNum)) {
          errors.push(`groups[${index}].id must be a positive integer`)
        }
      }
    })
  }

  return errors
}

describe('validateExtensionIds - teamId', () => {
  it('accepts valid positive number', () => {
    expect(validateExtensionIds({ teamId: 42 })).toHaveLength(0)
  })

  it('accepts valid positive string', () => {
    expect(validateExtensionIds({ teamId: '42' })).toHaveLength(0)
  })

  it('accepts zero (non-negative)', () => {
    expect(validateExtensionIds({ teamId: 0 })).toHaveLength(0)
    expect(validateExtensionIds({ teamId: '0' })).toHaveLength(0)
  })

  it('accepts undefined teamId', () => {
    expect(validateExtensionIds({})).toHaveLength(0)
  })

  it('accepts null teamId', () => {
    expect(validateExtensionIds({ teamId: null })).toHaveLength(0)
  })

  it('rejects negative number', () => {
    expect(validateExtensionIds({ teamId: -1 })).toHaveLength(1)
  })

  it('rejects negative string', () => {
    expect(validateExtensionIds({ teamId: '-1' })).toHaveLength(1)
  })

  it('rejects float', () => {
    expect(validateExtensionIds({ teamId: 1.5 })).toHaveLength(1)
  })

  it('rejects string float', () => {
    expect(validateExtensionIds({ teamId: '1.5' })).toHaveLength(1)
  })

  it('rejects non-numeric string', () => {
    expect(validateExtensionIds({ teamId: 'abc' })).toHaveLength(1)
  })

  it('NOTE: accepts empty string (Number("") = 0, which is valid non-negative)', () => {
    expect(validateExtensionIds({ teamId: '' })).toHaveLength(0)
  })

  it('rejects NaN', () => {
    expect(validateExtensionIds({ teamId: NaN })).toHaveLength(1)
  })

  it('rejects Infinity', () => {
    expect(validateExtensionIds({ teamId: Infinity })).toHaveLength(1)
  })

  it('NOTE: accepts boolean true (Number(true) = 1, valid non-negative)', () => {
    expect(validateExtensionIds({ teamId: true })).toHaveLength(0)
  })
})

describe('validateExtensionIds - group.id', () => {
  it('accepts valid positive number', () => {
    const data = { groups: [{ id: 42 }] }
    const errors = validateExtensionIds(data)
    expect(errors).toHaveLength(0)
  })

  it('accepts valid positive string', () => {
    const data = { groups: [{ id: '42' }] }
    const errors = validateExtensionIds(data)
    expect(errors).toHaveLength(0)
  })

  it('accepts large numeric string (bigint-safe)', () => {
    const data = { groups: [{ id: '9007199254740993' }] }
    const errors = validateExtensionIds(data)
    expect(errors).toHaveLength(0)
  })

  it('rejects zero', () => {
    const data = { groups: [{ id: 0 }] }
    const errors = validateExtensionIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects negative', () => {
    const data = { groups: [{ id: -1 }] }
    const errors = validateExtensionIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects float', () => {
    const data = { groups: [{ id: 1.5 }] }
    const errors = validateExtensionIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects non-numeric string', () => {
    const data = { groups: [{ id: 'abc' }] }
    const errors = validateExtensionIds(data)
    expect(errors).toHaveLength(1)
  })

  it('rejects null id', () => {
    const data = { groups: [{ id: null }] }
    const errors = validateExtensionIds(data)
    expect(errors).toHaveLength(1)
  })

  it('validates multiple groups', () => {
    const data = { groups: [{ id: 1 }, { id: '2' }, { id: 0 }] }
    const errors = validateExtensionIds(data)
    expect(errors).toHaveLength(1) // only id: 0 fails
  })
})

describe('validateExtensionData (full)', () => {
  const validData = {
    uniqueId: 'ext-123',
    name: 'Test Extension'
  }

  it('passes with valid minimal data', () => {
    expect(validateExtensionData(validData)).toHaveLength(0)
  })

  it('requires uniqueId', () => {
    const errors = validateExtensionData({ name: 'Test' })
    expect(errors.some((e) => e.includes('uniqueId'))).toBe(true)
  })

  it('requires name', () => {
    const errors = validateExtensionData({ uniqueId: 'ext-123' })
    expect(errors.some((e) => e.includes('name'))).toBe(true)
  })

  it('validates fileUrl format', () => {
    const errors = validateExtensionData({ ...validData, fileUrl: 'not-a-url' })
    expect(errors.some((e) => e.includes('valid URL'))).toBe(true)
  })

  it('rejects non-array groups', () => {
    const errors = validateExtensionData({ ...validData, groups: 'not-array' })
    expect(errors.some((e) => e.includes('groups must be an array'))).toBe(true)
  })

  it('validates teamId and groups together', () => {
    const errors = validateExtensionData({
      ...validData,
      teamId: -1,
      groups: [{ id: 0 }]
    })
    expect(errors.length).toBe(2) // both teamId and group.id fail
  })
})

describe('teamId string/number compatibility', () => {
  it('String(teamId || "0") produces correct defaults', () => {
    expect(String(0 || '0')).toBe('0')
    expect(String(1 || '0')).toBe('1')
    expect(String(undefined || '0')).toBe('0')
    expect(String(null || '0')).toBe('0')
    expect(String('' || '0')).toBe('0')
  })

  it('String(data.teamId || "0") for various teamId values', () => {
    expect(String(undefined ?? '0')).toBe('0')
    expect(String(null ?? '0')).toBe('0')
    expect(String(0 ?? '0')).toBe('0')
    expect(String(42 ?? '0')).toBe('42')
    expect(String('42' ?? '0')).toBe('42')
  })
})
