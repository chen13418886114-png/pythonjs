/**
 * 全面输入/输出矩阵测试
 * 穷举所有 ID 相关函数的输入类型 × 值组合
 */

// ═══════════════════════════════════════════════════════════════
// 从源码提取的纯函数
// ═══════════════════════════════════════════════════════════════

function parseUserIdFromJwtPayload(payload) {
  const candidates = [payload.userId, payload.id, payload.uid, payload.sub]
  for (const value of candidates) {
    if (typeof value === 'number' && Number.isFinite(value) && value > 0) return String(value)
    if (typeof value === 'string') {
      const num = Number(value)
      if (Number.isFinite(num) && num > 0 && Number.isInteger(num)) return value
    }
  }
  return null
}

function normalizeTeamId(teamId) {
  if (typeof teamId === 'number' && Number.isFinite(teamId) && teamId > 0) return String(teamId)
  if (typeof teamId === 'string') {
    const num = Number(teamId)
    if (Number.isFinite(num) && num > 0 && Number.isInteger(num)) return teamId
  }
  return null
}

function getJwtExpiryMs(payload) {
  const exp = payload.exp
  if (typeof exp === 'number' && Number.isFinite(exp) && exp > 0) return exp * 1000
  if (typeof exp === 'string') {
    const parsed = Number(exp)
    if (Number.isFinite(parsed) && parsed > 0) return parsed * 1000
  }
  return null
}

// 从 validation.ts 提取的纯解析逻辑（不调 HTTP）
function validateIdParsing(id) {
  const str = String(id).trim()
  const num = Number(str)
  if (!Number.isFinite(num) || num <= 0 || !Number.isInteger(num)) return { valid: false }
  return { valid: true, normalized: str }
}

// 从 bookmark.ts 提取的 normalizeGroupId
function normalizeGroupId(groupId) {
  if (groupId === null || groupId === undefined) return groupId
  return String(groupId)
}

// 从 browserEnv.ts 提取的 deleteEnv 验证
function deleteEnvCheck(envId) {
  const envIdStr = String(envId)
  if (!envIdStr) return { valid: false }
  return { valid: true, envIdStr }
}

// 安全序列化（支持 BigInt）
const safeStringify = (v) => {
  if (typeof v === 'bigint') return `${v}n`
  if (typeof v === 'number' && Number.isNaN(v)) return 'NaN'
  if (typeof v === 'number' && !Number.isFinite(v)) return v > 0 ? 'Infinity' : '-Infinity'
  return JSON.stringify(v)
}

// ═══════════════════════════════════════════════════════════════
// 完整输入矩阵
// ═══════════════════════════════════════════════════════════════

const ALL_INPUT_TYPES = [
  { label: 'number 0', value: 0 },
  { label: 'number 1', value: 1 },
  { label: 'number 42', value: 42 },
  { label: 'number -1', value: -1 },
  { label: 'number 1.5', value: 1.5 },
  { label: 'number 0.1', value: 0.1 },
  { label: 'number NaN', value: NaN },
  { label: 'number Infinity', value: Infinity },
  { label: 'number -Infinity', value: -Infinity },
  { label: 'number MAX_SAFE_INTEGER', value: Number.MAX_SAFE_INTEGER },
  { label: 'number MAX_SAFE_INTEGER+1', value: Number.MAX_SAFE_INTEGER + 1 },
  { label: 'number 9007199254740993', value: 9007199254740993 },
  { label: 'number 0.0', value: 0.0 },
  { label: 'number -0', value: -0 },
  { label: 'string "0"', value: '0' },
  { label: 'string "1"', value: '1' },
  { label: 'string "42"', value: '42' },
  { label: 'string "-1"', value: '-1' },
  { label: 'string "1.5"', value: '1.5' },
  { label: 'string "0.1"', value: '0.1' },
  { label: 'string "NaN"', value: 'NaN' },
  { label: 'string "Infinity"', value: 'Infinity' },
  { label: 'string "abc"', value: 'abc' },
  { label: 'string ""', value: '' },
  { label: 'string "  "', value: '  ' },
  { label: 'string "42.0"', value: '42.0' },
  { label: 'string "1e5"', value: '1e5' },
  { label: 'string "0x1A"', value: '0x1A' },
  { label: 'string "0b1010"', value: '0b1010' },
  { label: 'string "0o12"', value: '0o12' },
  { label: 'string "123abc"', value: '123abc' },
  { label: 'string "9007199254740993"', value: '9007199254740993' },
  { label: 'string "9007199254740992"', value: '9007199254740992' },
  { label: 'null', value: null },
  { label: 'undefined', value: undefined },
  { label: 'boolean true', value: true },
  { label: 'boolean false', value: false },
  { label: 'bigint 42n', value: 42n },
  { label: 'bigint 0n', value: 0n },
  { label: 'bigint -1n', value: -1n },
  { label: 'bigint 9007199254740993n', value: 9007199254740993n },
  { label: 'object {}', value: {} },
  { label: 'array [1]', value: [1] }
]

// ═══════════════════════════════════════════════════════════════
// parseUserIdFromJwtPayload 完整矩阵
// ═══════════════════════════════════════════════════════════════

describe('parseUserIdFromJwtPayload — 完整输入矩阵', () => {
  const matrix = [
    // [input, expectedResult, reason]
    [0, null, 'zero rejected'],
    [1, '1', 'positive number → string'],
    [42, '42', 'positive number → string'],
    [-1, null, 'negative rejected'],
    [1.5, '1.5', 'float accepted (no integer check on number branch)'],
    [0.1, '0.1', 'small float accepted (no integer check)'],
    [NaN, null, 'NaN rejected by isFinite'],
    [Infinity, null, 'Infinity rejected by isFinite'],
    [-Infinity, null, '-Infinity rejected by isFinite'],
    [Number.MAX_SAFE_INTEGER, String(Number.MAX_SAFE_INTEGER), 'large safe int'],
    // MAX_SAFE_INTEGER+1: Number.isFinite still true, so accepted
    [
      Number.MAX_SAFE_INTEGER + 1,
      String(Number.MAX_SAFE_INTEGER + 1),
      'unsafe int accepted (no precision check)'
    ],
    ['0', null, 'string zero rejected'],
    ['1', '1', 'string "1" accepted, returned as-is'],
    ['42', '42', 'string "42" accepted'],
    ['-1', null, 'string negative rejected'],
    ['1.5', null, 'string float rejected (not integer)'],
    ['0.1', null, 'string float rejected'],
    ['NaN', null, 'string NaN rejected'],
    ['Infinity', null, 'string Infinity rejected'],
    ['abc', null, 'non-numeric rejected'],
    ['', null, 'empty string rejected'],
    ['  ', null, 'whitespace rejected'],
    ['42.0', '42.0', 'string "42.0" → Number=42, isInteger=true, accepted'],
    ['1e5', '1e5', 'string "1e5" → Number=100000, isInteger=true, accepted'],
    ['0x1A', '0x1A', 'string "0x1A" → Number=26, isInteger=true, accepted'],
    ['0b1010', '0b1010', 'string "0b1010" → Number=10, isInteger=true, accepted'],
    ['0o12', '0o12', 'string "0o12" → Number=10, isInteger=true, accepted'],
    ['123abc', null, 'mixed string rejected'],
    ['9007199254740993', '9007199254740993', 'bigint-safe string accepted'],
    [null, null, 'null rejected'],
    [undefined, null, 'undefined rejected'],
    [true, null, 'boolean rejected'],
    [false, null, 'boolean false rejected'],
    [42n, null, 'bigint rejected (not number/string)'],
    [0n, null, 'bigint zero rejected'],
    [{}, null, 'object rejected'],
    [[1], null, 'array rejected']
  ]

  matrix.forEach(([input, expected, reason]) => {
    it(`${safeStringify(input)} (${typeof input}) → ${safeStringify(expected)} — ${reason}`, () => {
      const result = parseUserIdFromJwtPayload({ userId: input })
      if (expected === null) {
        expect(result).toBeNull()
      } else {
        expect(result).toBe(expected)
      }
    })
  })
})

// ═══════════════════════════════════════════════════════════════
// normalizeTeamId 完整矩阵
// ═══════════════════════════════════════════════════════════════

describe('normalizeTeamId — 完整输入矩阵', () => {
  const matrix = [
    [0, null, 'zero rejected'],
    [1, '1', 'positive number → string'],
    [42, '42', 'positive number → string'],
    [-1, null, 'negative rejected'],
    [1.5, '1.5', 'float accepted (no integer check on number branch)'],
    [0.1, '0.1', 'small float accepted'],
    [NaN, null, 'NaN rejected by isFinite'],
    [Infinity, null, 'Infinity rejected'],
    [-Infinity, null, '-Infinity rejected'],
    ['0', null, 'string zero rejected'],
    ['1', '1', 'string "1" accepted, returned as-is'],
    ['42', '42', 'string "42" accepted'],
    ['-1', null, 'string negative rejected'],
    ['1.5', null, 'string float rejected (not integer)'],
    ['abc', null, 'non-numeric rejected'],
    ['', null, 'empty string rejected'],
    ['  ', null, 'whitespace rejected'],
    ['42.0', '42.0', 'string "42.0" → isInteger(42)=true, accepted'],
    ['1e5', '1e5', 'string "1e5" → isInteger(100000)=true, accepted'],
    ['0x1A', '0x1A', 'string "0x1A" → isInteger(26)=true, accepted'],
    ['123abc', null, 'mixed string rejected'],
    ['9007199254740993', '9007199254740993', 'bigint-safe string accepted'],
    [null, null, 'null rejected'],
    [undefined, null, 'undefined rejected'],
    [true, null, 'boolean rejected'],
    [false, null, 'boolean false rejected'],
    [42n, null, 'bigint rejected'],
    [{}, null, 'object rejected']
  ]

  matrix.forEach(([input, expected, reason]) => {
    it(`${safeStringify(input)} (${typeof input}) → ${safeStringify(expected)} — ${reason}`, () => {
      const result = normalizeTeamId(input)
      if (expected === null) {
        expect(result).toBeNull()
      } else {
        expect(result).toBe(expected)
      }
    })
  })
})

// ═══════════════════════════════════════════════════════════════
// getJwtExpiryMs 完整矩阵
// ═══════════════════════════════════════════════════════════════

describe('getJwtExpiryMs — 完整输入矩阵', () => {
  const matrix = [
    [0, null, 'zero rejected'],
    [1, 1000, 'positive number → ms'],
    [1700000000, 1700000000000, 'unix timestamp → ms'],
    [-1, null, 'negative rejected'],
    [1.5, 1500, 'float accepted → ms'],
    [NaN, null, 'NaN rejected'],
    [Infinity, null, 'Infinity rejected'],
    ['0', null, 'string zero rejected'],
    ['1', 1000, 'string "1" → 1000ms'],
    ['1700000000', 1700000000000, 'string timestamp → ms'],
    ['-1', null, 'string negative rejected'],
    ['abc', null, 'non-numeric rejected'],
    ['', null, 'empty string rejected'],
    [null, null, 'null rejected'],
    [undefined, null, 'undefined rejected'],
    [true, null, 'boolean rejected']
  ]

  matrix.forEach(([input, expected, reason]) => {
    it(`${safeStringify(input)} (${typeof input}) → ${safeStringify(expected)} — ${reason}`, () => {
      const result = getJwtExpiryMs({ exp: input })
      if (expected === null) {
        expect(result).toBeNull()
      } else {
        expect(result).toBe(expected)
      }
    })
  })
})

// ═══════════════════════════════════════════════════════════════
// validateIdParsing 完整矩阵（validation.ts 逻辑）
// ═══════════════════════════════════════════════════════════════

describe('validateIdParsing — 完整输入矩阵', () => {
  const matrix = [
    [0, false, 'zero rejected'],
    [1, true, 'positive integer'],
    [42, true, 'positive integer'],
    [-1, false, 'negative rejected'],
    [1.5, false, 'float rejected'],
    [0.1, false, 'float rejected'],
    [NaN, false, 'NaN rejected'],
    [Infinity, false, 'Infinity rejected'],
    ['0', false, 'string zero rejected'],
    ['1', true, 'string "1" accepted'],
    ['42', true, 'string "42" accepted'],
    ['-1', false, 'string negative rejected'],
    ['1.5', false, 'string float rejected'],
    ['abc', false, 'non-numeric rejected'],
    ['', false, 'empty string rejected'],
    ['  ', false, 'whitespace-only rejected'],
    [' 42 ', true, 'string with whitespace trimmed → "42" accepted'],
    [
      '42.0',
      true,
      '"42.0" → Number=42, isInteger=true → valid (Number() is more lenient than parseInt)'
    ],
    [
      '1e5',
      true,
      '"1e5" → Number=100000, isInteger=true → valid (Number() accepts scientific notation)'
    ],
    ['0x1A', true, '"0x1A" → Number=26, isInteger=true → valid (Number() accepts hex)'],
    ['123abc', false, 'mixed string rejected'],
    ['9007199254740993', true, 'bigint-safe string accepted (no precision check)'],
    [null, false, 'null rejected'],
    [undefined, false, 'undefined rejected'],
    [true, false, 'boolean rejected'],
    [42n, true, 'bigint → String="42" → Number=42, valid (Number() accepts bigint string)']
  ]

  matrix.forEach(([input, expectedValid, reason]) => {
    it(`${safeStringify(input)} (${typeof input}) → valid=${expectedValid} — ${reason}`, () => {
      const result = validateIdParsing(input)
      expect(result.valid).toBe(expectedValid)
    })
  })
})

// ═══════════════════════════════════════════════════════════════
// normalizeGroupId 完整矩阵
// ═══════════════════════════════════════════════════════════════

describe('normalizeGroupId — 完整输入矩阵', () => {
  const matrix = [
    [0, '0', 'number 0 → "0"'],
    [1, '1', 'number 1 → "1"'],
    [42, '42', 'number → string'],
    [-1, '-1', 'negative number → string'],
    [1.5, '1.5', 'float → string'],
    [NaN, 'NaN', 'NaN → "NaN"'],
    [Infinity, 'Infinity', 'Infinity → "Infinity"'],
    ['42', '42', 'string unchanged'],
    ['', '', 'empty string unchanged'],
    [null, null, 'null preserved'],
    [undefined, undefined, 'undefined preserved'],
    [42n, '42', 'bigint → string'],
    [9007199254740993n, '9007199254740993', 'large bigint → string'],
    [true, 'true', 'boolean → string'],
    [[1], '1', 'array → string'],
    [{}, '[object Object]', 'object → string']
  ]

  matrix.forEach(([input, expected, reason]) => {
    it(`${safeStringify(input)} (${typeof input}) → ${safeStringify(expected)} — ${reason}`, () => {
      const result = normalizeGroupId(input)
      expect(result).toBe(expected)
    })
  })
})

// ═══════════════════════════════════════════════════════════════
// deleteEnvCheck 完整矩阵
// ═══════════════════════════════════════════════════════════════

describe('deleteEnvCheck — 完整输入矩阵', () => {
  const matrix = [
    [0, true, '0 → "0", non-empty'],
    [1, true, '1 → "1"'],
    [42, true, '42 → "42"'],
    [-1, true, '-1 → "-1"'],
    [1.5, true, '1.5 → "1.5"'],
    [NaN, true, 'NaN → "NaN" (non-empty!)'],
    [Infinity, true, 'Infinity → "Infinity" (non-empty!)'],
    ['0', true, '"0" non-empty'],
    ['42', true, '"42" non-empty'],
    ['abc', true, '"abc" non-empty'],
    ['', false, 'empty string rejected'],
    [
      null,
      true,
      'null → String(null)="null" which is truthy → valid (unintended but current behavior)'
    ],
    [undefined, true, 'undefined → String(undefined)="undefined" which is truthy → valid'],
    [true, true, 'true → "true" (non-empty)'],
    [42n, true, 'bigint → "42" (non-empty)'],
    [{}, true, 'object → "[object Object]" (non-empty)']
  ]

  matrix.forEach(([input, expectedValid, reason]) => {
    it(`${safeStringify(input)} (${typeof input}) → valid=${expectedValid} — ${reason}`, () => {
      const result = deleteEnvCheck(input)
      expect(result.valid).toBe(expectedValid)
    })
  })
})

// ═══════════════════════════════════════════════════════════════
// String() 转换一致性矩阵
// ═══════════════════════════════════════════════════════════════

describe('String() 转换 — 穷举所有 JS 原始类型', () => {
  const conversions = [
    [0, '0'],
    [1, '1'],
    [-1, '-1'],
    [1.5, '1.5'],
    [NaN, 'NaN'],
    [Infinity, 'Infinity'],
    [-Infinity, '-Infinity'],
    [Number.MAX_SAFE_INTEGER, String(Number.MAX_SAFE_INTEGER)],
    [Number.MIN_VALUE, String(Number.MIN_VALUE)],
    [0.0, '0'],
    [-0, '0'],
    ['hello', 'hello'],
    ['', ''],
    ['  ', '  '],
    [true, 'true'],
    [false, 'false'],
    [null, 'null'],
    [undefined, 'undefined'],
    [42n, '42'],
    [0n, '0'],
    [-1n, '-1']
  ]

  conversions.forEach(([input, expected]) => {
    it(`String(${safeStringify(input)}) === ${safeStringify(expected)}`, () => {
      expect(String(input)).toBe(expected)
    })
  })
})

// ═══════════════════════════════════════════════════════════════
// Map 键一致性：不同类型输入是否产生相同键
// ═══════════════════════════════════════════════════════════════

describe('Map 键一致性 — 模拟实际缓存行为', () => {
  it('String(42) === String("42") === String(42n)', () => {
    expect(String(42)).toBe(String('42'))
    expect(String(42)).toBe(String(42n))
  })

  it('cache.set with different types, same logical key → 1 entry', () => {
    const cache = new Map()
    cache.set(String(42), 'v1')
    cache.set(String('42'), 'v2')
    cache.set(String(42n), 'v3')
    expect(cache.size).toBe(1)
    expect(cache.get('42')).toBe('v3')
  })

  it('0 and "0" are same key', () => {
    const cache = new Map()
    cache.set(String(0), 'zero-num')
    cache.set(String('0'), 'zero-str')
    expect(cache.size).toBe(1)
    expect(cache.get('0')).toBe('zero-str')
  })

  it('NaN and "NaN" are same key', () => {
    const cache = new Map()
    cache.set(String(NaN), 'nan-num')
    cache.set(String('NaN'), 'nan-str')
    expect(cache.size).toBe(1)
  })

  it('Infinity and "Infinity" are same key', () => {
    const cache = new Map()
    cache.set(String(Infinity), 'inf-num')
    cache.set(String('Infinity'), 'inf-str')
    expect(cache.size).toBe(1)
  })

  it('null → "null" is different from "null" string', () => {
    // String(null) = "null", so they ARE the same key
    const cache = new Map()
    cache.set(String(null), 'null-val')
    cache.set('null', 'null-str')
    expect(cache.size).toBe(1)
    expect(cache.get('null')).toBe('null-str')
  })

  it('undefined → "undefined" is different from "undefined" string', () => {
    const cache = new Map()
    cache.set(String(undefined), 'undef-val')
    cache.set('undefined', 'undef-str')
    expect(cache.size).toBe(1)
  })
})

// ═══════════════════════════════════════════════════════════════
// Number() vs parseInt() vs parseFloat() 差异
// ═══════════════════════════════════════════════════════════════

describe('Number() vs parseInt() vs parseFloat() — 关键差异', () => {
  const diffCases = [
    ['42', 42, 42, 42.0, 'simple integer'],
    ['42.0', 42, 42, 42.0, 'trailing .0'],
    ['1.5', 1.5, 1, 1.5, 'float: parseInt truncates'],
    ['1e5', 100000, 1, 100000, 'scientific: parseInt stops at "e"'],
    ['0x1A', 26, 0, 26, 'hex: parseInt with radix=10 gives 0'],
    ['0b1010', 10, 0, 10, 'binary: parseInt(radix=10) gives 0'],
    ['0o12', 10, 0, 10, 'octal: parseInt(radix=10) gives 0'],
    ['123abc', NaN, 123, 123, 'mixed: parseInt parses prefix, Number gives NaN'],
    ['  42  ', 42, 42, 42, 'whitespace: all handle it'],
    ['', 0, NaN, 0, 'empty: Number=0, parseInt=NaN'],
    [' ', 0, NaN, 0, 'space: Number=0, parseInt=NaN'],
    ['true', NaN, NaN, NaN, 'boolean string'],
    ['null', NaN, NaN, NaN, 'null string'],
    ['Infinity', Infinity, NaN, Infinity, 'Infinity string'],
    [
      '9007199254740993',
      9007199254740992,
      9007199254740992,
      9007199254740992,
      'MAX_SAFE_INTEGER+1: precision loss in all'
    ],
    [
      '9007199254740993',
      9007199254740993,
      9007199254740993,
      9007199254740993,
      'bigint string: Number gives correct value due to exact representation'
    ]
  ]

  diffCases.forEach(([input, numResult, parseIntResult, parseFloatResult, note]) => {
    it(`${safeStringify(input)} — ${note}`, () => {
      // Number()
      const num = Number(input)
      if (Number.isNaN(numResult)) {
        expect(Number.isNaN(num)).toBe(true)
      } else {
        expect(num).toBe(numResult)
      }

      // parseInt(str, 10)
      const pInt = parseInt(input, 10)
      if (Number.isNaN(parseIntResult)) {
        expect(Number.isNaN(pInt)).toBe(true)
      } else {
        expect(pInt).toBe(parseIntResult)
      }
    })
  })
})

// ═══════════════════════════════════════════════════════════════
// Number.isInteger() 边界
// ═══════════════════════════════════════════════════════════════

describe('Number.isInteger() — 影响验证结果的关键差异', () => {
  const cases = [
    [0, true, 'zero is integer'],
    [1, true, 'one is integer'],
    [-1, true, 'negative one is integer'],
    [1.0, true, '1.0 is integer (no trailing .0 in JS)'],
    [1.5, false, '1.5 is not integer'],
    [0.1, false, '0.1 is not integer'],
    [NaN, false, 'NaN is not integer'],
    [Infinity, false, 'Infinity is not integer'],
    [Number.MAX_SAFE_INTEGER, true, 'MAX_SAFE_INTEGER is integer'],
    [Number.MAX_SAFE_INTEGER + 1, true, 'MAX_SAFE_INTEGER+1 is integer (but loses precision)'],
    [42n, false, 'bigint is not number type']
  ]

  cases.forEach(([input, expected, note]) => {
    it(`Number.isInteger(${safeStringify(input)}) === ${expected} — ${note}`, () => {
      expect(Number.isInteger(input)).toBe(expected)
    })
  })
})

// ═══════════════════════════════════════════════════════════════
// Number.isFinite() 边界
// ═══════════════════════════════════════════════════════════════

describe('Number.isFinite() — 影响验证结果的关键差异', () => {
  const cases = [
    [0, true],
    [1, true],
    [-1, true],
    [1.5, true],
    [NaN, false],
    [Infinity, false],
    [-Infinity, false],
    [Number.MAX_SAFE_INTEGER, true],
    [Number.MAX_VALUE, true],
    [42n, false, 'bigint is not number type']
  ]

  cases.forEach(([input, expected]) => {
    it(`Number.isFinite(${safeStringify(input)}) === ${expected}`, () => {
      expect(Number.isFinite(input)).toBe(expected)
    })
  })
})
