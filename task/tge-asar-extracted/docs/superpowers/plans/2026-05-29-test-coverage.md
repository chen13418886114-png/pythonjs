# Test Coverage Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add unit tests for all pure utility functions across main and renderer processes, expanding from 11 script-only tests to 34 total test files.

**Architecture:** Two separate Jest configurations — `jest.config.node.js` (Node env, main process) and `jest.config.web.js` (jsdom env, renderer process). Tests live in `__tests__/` directories next to source files. Existing `jest.config.js` for scripts unchanged.

**Tech Stack:** Jest, ts-jest, Node.js, jsdom

---

## Task 1: Install ts-jest and Create Jest Configurations

**Files:**

- Create: `jest.config.node.js`
- Create: `jest.config.web.js`
- Modify: `package.json` (add test scripts)

- [ ] **Step 1: Install ts-jest**

Run: `yarn add -D ts-jest`

- [ ] **Step 2: Create jest.config.node.js**

```js
// jest.config.node.js
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/src/main'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.node.json' }]
  },
  moduleFileExtensions: ['ts', 'js', 'json']
}
```

- [ ] **Step 3: Create jest.config.web.js**

```js
// jest.config.web.js
module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src/renderer'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.web.json' }]
  },
  moduleNameMapper: {
    '^@renderer/(.*)$': '<rootDir>/src/renderer/src/$1'
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'json']
}
```

- [ ] **Step 4: Add package.json scripts**

Add to `scripts` in `package.json`:

```json
"test:node": "jest --config jest.config.node.js",
"test:web": "jest --config jest.config.web.js",
"test:all": "jest --config jest.config.node.js && jest --config jest.config.web.js"
```

- [ ] **Step 5: Verify configs work**

Run: `yarn test:node --listTests` and `yarn test:web --listTests`
Expected: both list files correctly (may be empty initially)

- [ ] **Step 6: Commit**

```bash
git add jest.config.node.js jest.config.web.js package.json
git commit -m "test: add dual Jest configuration for main and renderer process tests"
```

---

## Task 2: bigint.ts Tests

**Files:**

- Create: `src/main/utils/__tests__/bigint.test.ts`
- Read: `src/main/utils/bigint.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/utils/__tests__/bigint.test.ts
import {
  bigintReviver,
  safeJsonParse,
  createBigintTransformResponse,
  normalizeId,
  denormalizeIds,
  isIdEqual,
  normalizeRequestData
} from '../bigint'

describe('bigintReviver', () => {
  it('converts "id" key numbers to string', () => {
    expect(bigintReviver('id', 123)).toBe('123')
    expect(bigintReviver('id', 0)).toBe('0')
  })

  it('converts keys ending with "Id" to string', () => {
    expect(bigintReviver('userId', 42)).toBe('42')
    expect(bigintReviver('teamId', 100)).toBe('100')
  })

  it('does NOT convert non-Id numbers', () => {
    expect(bigintReviver('count', 42)).toBe(42)
    expect(bigintReviver('port', 8080)).toBe(8080)
  })

  it('does NOT convert string values', () => {
    expect(bigintReviver('id', 'already-string')).toBe('already-string')
  })

  it('does NOT convert null or boolean', () => {
    expect(bigintReviver('id', null)).toBeNull()
    expect(bigintReviver('userId', false)).toBe(false)
  })
})

describe('safeJsonParse', () => {
  it('parses JSON and converts ID fields', () => {
    const result = safeJsonParse('{"id":123,"name":"test"}') as Record<string, unknown>
    expect(result.id).toBe('123')
    expect(result.name).toBe('test')
  })

  it('converts nested ID fields', () => {
    const result = safeJsonParse('{"data":{"id":99,"userId":55}}') as Record<string, unknown>
    const data = result.data as Record<string, unknown>
    expect(data.id).toBe('99')
    expect(data.userId).toBe('55')
  })

  it('handles empty object', () => {
    expect(safeJsonParse('{}')).toEqual({})
  })
})

describe('createBigintTransformResponse', () => {
  it('transforms JSON string with string IDs', () => {
    const transform = createBigintTransformResponse()
    const result = transform('{"id":123,"name":"test"}') as Record<string, unknown>
    expect(result.id).toBe('123')
  })

  it('returns raw string on invalid JSON', () => {
    const transform = createBigintTransformResponse()
    expect(transform('not-json')).toBe('not-json')
  })
})

describe('normalizeId', () => {
  it('converts null/undefined to empty string', () => {
    expect(normalizeId(null)).toBe('')
    expect(normalizeId(undefined)).toBe('')
  })

  it('converts number to string', () => {
    expect(normalizeId(123)).toBe('123')
    expect(normalizeId(0)).toBe('0')
  })

  it('keeps string unchanged', () => {
    expect(normalizeId('abc')).toBe('abc')
  })
})

describe('denormalizeIds', () => {
  it('converts string ID back to number', () => {
    const result = denormalizeIds({ id: '42', name: 'test' }) as Record<string, unknown>
    expect(result.id).toBe(42)
    expect(result.name).toBe('test')
  })

  it('keeps large number IDs as string', () => {
    const result = denormalizeIds({ id: '9007199254740993' }) as Record<string, unknown>
    expect(result.id).toBe('9007199254740993')
  })

  it('handles arrays', () => {
    const result = denormalizeIds([{ id: '1' }, { id: '2' }]) as Array<Record<string, unknown>>
    expect(result[0].id).toBe(1)
    expect(result[1].id).toBe(2)
  })

  it('handles nested objects', () => {
    const result = denormalizeIds({ data: { id: '10', userId: '20' } }) as Record<string, unknown>
    const data = result.data as Record<string, unknown>
    expect(data.id).toBe(10)
    expect(data.userId).toBe(20)
  })
})

describe('isIdEqual', () => {
  it('compares number and string', () => {
    expect(isIdEqual(123, '123')).toBe(true)
  })

  it('detects inequality', () => {
    expect(isIdEqual(123, '456')).toBe(false)
  })
})

describe('normalizeRequestData', () => {
  it('converts number ID fields to string', () => {
    const result = normalizeRequestData({ id: 42, name: 'test' }) as Record<string, unknown>
    expect(result.id).toBe('42')
  })

  it('converts nested ID fields', () => {
    const result = normalizeRequestData({ data: { id: 10 } }) as Record<string, unknown>
    const data = result.data as Record<string, unknown>
    expect(data.id).toBe('10')
  })

  it('does NOT convert non-ID fields', () => {
    const result = normalizeRequestData({ count: 42, port: 8080 }) as Record<string, unknown>
    expect(result.count).toBe(42)
    expect(result.port).toBe(8080)
  })

  it('does NOT convert non-integer numbers', () => {
    const result = normalizeRequestData({ id: 1.5 }) as Record<string, unknown>
    expect(result.id).toBe(1.5)
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="bigint"`
Expected: All 20 tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/utils/__tests__/bigint.test.ts
git commit -m "test: add bigint utility tests"
```

---

## Task 3: ip-normalizer.ts Tests

**Files:**

- Create: `src/main/utils/__tests__/ip-normalizer.test.ts`
- Read: `src/main/utils/ip-normalizer.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/utils/__tests__/ip-normalizer.test.ts
import {
  normalizeIpResponse,
  isIpCheckSuccess,
  extractProxyInfo,
  NormalizedIpInfo
} from '../ip-normalizer'

describe('normalizeIpResponse', () => {
  it('normalizes ip-api.com response', () => {
    const data = {
      query: '1.2.3.4',
      status: 'success',
      country: 'United States',
      countryCode: 'US',
      regionName: 'California',
      region: 'CA',
      city: 'Los Angeles',
      zip: '90001',
      lat: 34.05,
      lon: -118.25,
      timezone: 'America/Los_Angeles',
      isp: 'Test ISP',
      as: 'AS12345 Test',
      continent: 'North America'
    }
    const result = normalizeIpResponse(data)
    expect(result.ip).toBe('1.2.3.4')
    expect(result.country).toBe('United States')
    expect(result.countryCode).toBe('US')
    expect(result.city).toBe('Los Angeles')
    expect(result.latitude).toBe(34.05)
    expect(result.longitude).toBe(-118.25)
    expect(result.timezone).toBe('America/Los_Angeles')
    expect(result.org).toBe('Test ISP')
  })

  it('normalizes ipinfo.io response', () => {
    const data = {
      ip: '5.6.7.8',
      city: 'New York',
      region: 'NY',
      country: 'US',
      loc: '40.7128,-74.0060',
      org: 'AS67890 TestOrg',
      postal: '10001',
      timezone: 'America/New_York'
    }
    const result = normalizeIpResponse(data)
    expect(result.ip).toBe('5.6.7.8')
    expect(result.city).toBe('New York')
    expect(result.countryCode).toBe('US')
    expect(result.latitude).toBe(40.7128)
    expect(result.longitude).toBe(-74.006)
  })

  it('normalizes ip234.in response', () => {
    const data = {
      ip: '9.10.11.12',
      continent: 'Asia',
      continent_code: 'AS',
      country: 'Japan',
      country_code: 'JP',
      city: 'Tokyo',
      region: 'Tokyo',
      latitude: 35.68,
      longitude: 139.69,
      timezone: 'Asia/Tokyo',
      asn: 'AS2500 NTT',
      org: 'NTT'
    }
    const result = normalizeIpResponse(data)
    expect(result.ip).toBe('9.10.11.12')
    expect(result.country).toBe('Japan')
    expect(result.continent).toBe('Asia')
  })

  it('normalizes iprust.io response', () => {
    const data = {
      ip: '13.14.15.16',
      country_short: 'DE',
      country_long: 'Germany',
      city: 'Berlin',
      region: 'Berlin',
      latitude: 52.52,
      longitude: 13.405,
      timezone: 'Europe/Berlin',
      asn: 'AS3257 Test',
      org: 'TestOrg'
    }
    const result = normalizeIpResponse(data)
    expect(result.ip).toBe('13.14.15.16')
    expect(result.countryCode).toBe('DE')
    expect(result.country).toBe('Germany')
  })

  it('handles unknown API source gracefully', () => {
    const data = { foo: 'bar', baz: 123 }
    const result = normalizeIpResponse(data)
    expect(result.ip).toBe('')
  })

  it('handles null/undefined input', () => {
    const result = normalizeIpResponse(null)
    expect(result.ip).toBe('')
  })

  it('handles string input', () => {
    const result = normalizeIpResponse('not json')
    expect(result.ip).toBe('')
  })
})

describe('isIpCheckSuccess', () => {
  it('returns true when IP is present', () => {
    const data = { ip: '1.2.3.4' } as NormalizedIpInfo
    expect(isIpCheckSuccess(data)).toBe(true)
  })

  it('returns false when IP is empty', () => {
    const data = { ip: '' } as NormalizedIpInfo
    expect(isIpCheckSuccess(data)).toBe(false)
  })
})

describe('extractProxyInfo', () => {
  it('extracts relevant fields', () => {
    const data = {
      ip: '1.2.3.4',
      timezone: 'America/New_York',
      country: 'United States',
      countryCode: 'US',
      location: '40.7128,-74.006'
    } as NormalizedIpInfo
    const result = extractProxyInfo(data)
    expect(result).toEqual({
      ip: '1.2.3.4',
      timezone: 'America/New_York',
      country: 'United States',
      countryCode: 'US',
      location: '40.7128,-74.006'
    })
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="ip-normalizer"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/utils/__tests__/ip-normalizer.test.ts
git commit -m "test: add IP normalizer tests for 4 API providers"
```

---

## Task 4: middleware-utils.ts Tests

**Files:**

- Create: `src/main/utils/__tests__/middleware-utils.test.ts`
- Read: `src/main/utils/middleware-utils.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/utils/__tests__/middleware-utils.test.ts
import {
  isJsonSyntaxError,
  isEncodingError,
  isRequestAbortedError,
  isEntityParseError,
  isSocketError,
  isValidRequestBody
} from '../middleware-utils'

describe('isJsonSyntaxError', () => {
  it('detects JSON syntax error with status 400 and body', () => {
    const err = Object.assign(new SyntaxError('Unexpected token'), { status: 400, body: {} })
    expect(isJsonSyntaxError(err)).toBe(true)
  })

  it('rejects SyntaxError without status 400', () => {
    const err = new SyntaxError('Unexpected token')
    expect(isJsonSyntaxError(err)).toBe(false)
  })

  it('rejects non-SyntaxError', () => {
    expect(isJsonSyntaxError(new Error('test'))).toBe(false)
  })

  it('rejects non-Error values', () => {
    expect(isJsonSyntaxError('not an error')).toBe(false)
  })
})

describe('isEncodingError', () => {
  it('detects decoder.write error', () => {
    expect(isEncodingError(new Error('decoder.write failed'))).toBe(true)
  })

  it('detects iconv-lite error', () => {
    expect(isEncodingError(new Error('iconv-lite error'))).toBe(true)
  })

  it('detects StripBOMWrapper error', () => {
    expect(isEncodingError(new Error('StripBOMWrapper error'))).toBe(true)
  })

  it('detects bom-handling error', () => {
    expect(isEncodingError(new Error('bom-handling error'))).toBe(true)
  })

  it('rejects unrelated errors', () => {
    expect(isEncodingError(new Error('something else'))).toBe(false)
  })

  it('rejects non-Error values', () => {
    expect(isEncodingError(null)).toBe(false)
  })
})

describe('isRequestAbortedError', () => {
  it('detects request aborted error', () => {
    expect(isRequestAbortedError(new Error('request aborted'))).toBe(true)
  })

  it('rejects other errors', () => {
    expect(isRequestAbortedError(new Error('timeout'))).toBe(false)
  })
})

describe('isEntityParseError', () => {
  it('detects entity.parse.failed', () => {
    const err = Object.assign(new Error('parse failed'), { type: 'entity.parse.failed' })
    expect(isEntityParseError(err)).toBe(true)
  })

  it('detects entity.verify.failed', () => {
    const err = Object.assign(new Error('verify failed'), { type: 'entity.verify.failed' })
    expect(isEntityParseError(err)).toBe(true)
  })

  it('detects request.aborted', () => {
    const err = Object.assign(new Error('aborted'), { type: 'request.aborted' })
    expect(isEntityParseError(err)).toBe(true)
  })

  it('rejects unrelated type', () => {
    const err = Object.assign(new Error('other'), { type: 'other' })
    expect(isEntityParseError(err)).toBe(false)
  })
})

describe('isSocketError', () => {
  it('detects socketListenerWrap', () => {
    expect(isSocketError(new Error('socketListenerWrap'))).toBe(true)
  })

  it('detects Cannot read properties of undefined', () => {
    expect(isSocketError(new Error('Cannot read properties of undefined'))).toBe(true)
  })

  it('detects assignSocket', () => {
    expect(isSocketError(new Error('assignSocket'))).toBe(true)
  })

  it('detects parserOnIncoming', () => {
    expect(isSocketError(new Error('parserOnIncoming'))).toBe(true)
  })

  it('rejects unrelated errors', () => {
    expect(isSocketError(new Error('other'))).toBe(false)
  })
})

describe('isValidRequestBody', () => {
  it('accepts plain objects', () => {
    expect(isValidRequestBody({ name: 'test' })).toBe(true)
  })

  it('rejects null', () => {
    expect(isValidRequestBody(null)).toBe(false)
  })

  it('rejects undefined', () => {
    expect(isValidRequestBody(undefined)).toBe(false)
  })

  it('rejects arrays', () => {
    expect(isValidRequestBody([1, 2, 3])).toBe(false)
  })

  it('rejects primitives', () => {
    expect(isValidRequestBody('string')).toBe(false)
    expect(isValidRequestBody(42)).toBe(false)
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="middleware-utils"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/utils/__tests__/middleware-utils.test.ts
git commit -m "test: add middleware utility predicate tests"
```

---

## Task 5: teamRoute.ts Tests

**Files:**

- Create: `src/main/utils/__tests__/teamRoute.test.ts`
- Read: `src/main/utils/teamRoute.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/utils/__tests__/teamRoute.test.ts
import { getTeamRoute, isTeamRouteActive, getActiveTeamRoute, TeamRouteConfig } from '../teamRoute'

describe('getTeamRoute', () => {
  it('returns team route config from store', () => {
    const config: TeamRouteConfig = { enabled: true, healthy: true, deployMode: 'cloud' }
    const store = { get: () => config }
    expect(getTeamRoute(store)).toBe(config)
  })

  it('returns undefined when not set', () => {
    const store = { get: () => undefined }
    expect(getTeamRoute(store)).toBeUndefined()
  })
})

describe('isTeamRouteActive', () => {
  it('returns true when enabled and healthy', () => {
    expect(isTeamRouteActive({ enabled: true, healthy: true })).toBe(true)
  })

  it('returns true when enabled and healthy is undefined', () => {
    expect(isTeamRouteActive({ enabled: true, healthy: undefined as unknown as boolean })).toBe(
      true
    )
  })

  it('returns false when disabled', () => {
    expect(isTeamRouteActive({ enabled: false, healthy: true })).toBe(false)
  })

  it('returns false when unhealthy', () => {
    expect(isTeamRouteActive({ enabled: true, healthy: false })).toBe(false)
  })

  it('returns false for undefined', () => {
    expect(isTeamRouteActive(undefined)).toBe(false)
  })

  it('returns false for null', () => {
    expect(isTeamRouteActive(null)).toBe(false)
  })
})

describe('getActiveTeamRoute', () => {
  it('returns active when team route is enabled and healthy', () => {
    const config: TeamRouteConfig = { enabled: true, healthy: true, deployMode: 'cloud' }
    const store = { get: () => config }
    const result = getActiveTeamRoute(store)
    expect(result.active).toBe(true)
    expect(result.config).toBe(config)
  })

  it('returns inactive when team route is disabled', () => {
    const config: TeamRouteConfig = { enabled: false, healthy: true }
    const store = { get: () => config }
    const result = getActiveTeamRoute(store)
    expect(result.active).toBe(false)
  })

  it('returns inactive when no config', () => {
    const store = { get: () => undefined }
    const result = getActiveTeamRoute(store)
    expect(result.active).toBe(false)
    expect(result.config).toBeUndefined()
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="teamRoute"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/utils/__tests__/teamRoute.test.ts
git commit -m "test: add team route utility tests"
```

---

## Task 6: security.ts Tests

**Files:**

- Create: `src/main/server/utils/__tests__/security.test.ts`
- Read: `src/main/server/utils/security.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/server/utils/__tests__/security.test.ts
import { securityUtils } from '../security'

describe('securityUtils.safeCompare', () => {
  it('returns true for identical strings', () => {
    expect(securityUtils.safeCompare('hello', 'hello')).toBe(true)
  })

  it('returns false for different strings', () => {
    expect(securityUtils.safeCompare('hello', 'world')).toBe(false)
  })

  it('returns false for different lengths', () => {
    expect(securityUtils.safeCompare('abc', 'abcd')).toBe(false)
  })

  it('returns false for non-string inputs', () => {
    expect(securityUtils.safeCompare(null as unknown as string, 'test')).toBe(false)
    expect(securityUtils.safeCompare('test', undefined as unknown as string)).toBe(false)
  })

  it('handles empty strings', () => {
    expect(securityUtils.safeCompare('', '')).toBe(true)
  })
})

describe('securityUtils.secureRandom', () => {
  it('returns integer within range', () => {
    for (let i = 0; i < 100; i++) {
      const result = securityUtils.secureRandom(1, 10)
      expect(result).toBeGreaterThanOrEqual(1)
      expect(result).toBeLessThanOrEqual(10)
      expect(Number.isInteger(result)).toBe(true)
    }
  })

  it('returns min when range is 0', () => {
    const result = securityUtils.secureRandom(5, 5)
    expect(result).toBe(5)
  })
})

describe('securityUtils.sanitizeForLog', () => {
  it('redacts password field', () => {
    const data = { username: 'admin', password: 'secret123' }
    const result = securityUtils.sanitizeForLog(data) as Record<string, unknown>
    expect(result.username).toBe('admin')
    expect(result.password).toBe('[REDACTED]')
  })

  it('redacts token field', () => {
    const data = { token: 'abc123' }
    const result = securityUtils.sanitizeForLog(data) as Record<string, unknown>
    expect(result.token).toBe('[REDACTED]')
  })

  it('redacts apiKey field', () => {
    const data = { apiKey: 'key123' }
    const result = securityUtils.sanitizeForLog(data) as Record<string, unknown>
    expect(result.apiKey).toBe('[REDACTED]')
  })

  it('redacts nested sensitive fields', () => {
    const data = { user: { password: 'secret', name: 'admin' } }
    const result = securityUtils.sanitizeForLog(data) as Record<string, unknown>
    const user = result.user as Record<string, unknown>
    expect(user.password).toBe('[REDACTED]')
    expect(user.name).toBe('admin')
  })

  it('handles non-object input', () => {
    expect(securityUtils.sanitizeForLog('string')).toBe('string')
    expect(securityUtils.sanitizeForLog(null)).toBeNull()
    expect(securityUtils.sanitizeForLog(42)).toBe(42)
  })

  it('does not mutate original object', () => {
    const data = { password: 'secret' }
    securityUtils.sanitizeForLog(data)
    expect(data.password).toBe('secret')
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="server/utils/security"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/server/utils/__tests__/security.test.ts
git commit -m "test: add security utility tests"
```

---

## Task 7: helpers.ts Tests

**Files:**

- Create: `src/main/server/utils/__tests__/helpers.test.ts`
- Read: `src/main/server/utils/helpers.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/server/utils/__tests__/helpers.test.ts
import { randint } from '../helpers'

describe('randint', () => {
  it('returns integer in range', () => {
    const mockRand = () => 0.5
    const result = randint(mockRand, 1, 10)
    expect(result).toBeGreaterThanOrEqual(1)
    expect(result).toBeLessThanOrEqual(10)
    expect(Number.isInteger(result)).toBe(true)
  })

  it('returns min when rand returns 0', () => {
    const mockRand = () => 0
    expect(randint(mockRand, 5, 10)).toBe(5)
  })

  it('returns max when rand returns close to 1', () => {
    const mockRand = () => 0.99999
    expect(randint(mockRand, 5, 10)).toBe(10)
  })

  it('returns same value when min equals max', () => {
    const mockRand = () => 0.5
    expect(randint(mockRand, 7, 7)).toBe(7)
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="server/utils/helpers"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/server/utils/__tests__/helpers.test.ts
git commit -m "test: add server helpers utility tests"
```

---

## Task 8: kernelUtils.ts Tests

**Files:**

- Create: `src/main/server/utils/__tests__/kernelUtils.test.ts`
- Read: `src/main/server/utils/kernelUtils.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/server/utils/__tests__/kernelUtils.test.ts
import { validateAndProcessKernel, getAllowedKernels, isValidKernel } from '../kernelUtils'

describe('validateAndProcessKernel', () => {
  it('accepts valid kernel', () => {
    const result = validateAndProcessKernel('131')
    expect(result.isValid).toBe(true)
    expect(result.value).toBe('131')
  })

  it('returns default for null', () => {
    const result = validateAndProcessKernel(null)
    expect(result.isValid).toBe(true)
    expect(result.value).toBe('143')
  })

  it('returns default for undefined', () => {
    const result = validateAndProcessKernel(undefined)
    expect(result.isValid).toBe(true)
    expect(result.value).toBe('143')
  })

  it('returns default for empty string', () => {
    const result = validateAndProcessKernel('')
    expect(result.isValid).toBe(true)
    expect(result.value).toBe('143')
  })

  it('rejects invalid kernel', () => {
    const result = validateAndProcessKernel('150')
    expect(result.isValid).toBe(false)
    expect(result.error).toContain('150')
  })

  it('accepts all allowed kernels', () => {
    for (const k of getAllowedKernels()) {
      const result = validateAndProcessKernel(k)
      expect(result.isValid).toBe(true)
      expect(result.value).toBe(k)
    }
  })

  it('uses custom default', () => {
    const result = validateAndProcessKernel(null, '137')
    expect(result.value).toBe('137')
  })
})

describe('getAllowedKernels', () => {
  it('returns array of kernel versions', () => {
    const kernels = getAllowedKernels()
    expect(kernels).toContain('131')
    expect(kernels).toContain('147')
    expect(kernels.length).toBe(10)
  })
})

describe('isValidKernel', () => {
  it('returns true for valid kernel', () => {
    expect(isValidKernel('131')).toBe(true)
    expect(isValidKernel('147')).toBe(true)
  })

  it('returns false for invalid kernel', () => {
    expect(isValidKernel('150')).toBe(false)
    expect(isValidKernel('abc')).toBe(false)
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="kernelUtils"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/server/utils/__tests__/kernelUtils.test.ts
git commit -m "test: add kernel version validation tests"
```

---

## Task 9: contant.ts Tests

**Files:**

- Create: `src/main/server/__tests__/contant.test.ts`
- Read: `src/main/server/contant.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/server/__tests__/contant.test.ts
import {
  fonts,
  glDeviceCandidates,
  generateRandomUA,
  generateDesktopDeviceName,
  generateRandomMacAddress,
  seedRandom,
  getRandomDevice
} from '../constant'

describe('fonts', () => {
  it('exports a non-empty array of strings', () => {
    expect(Array.isArray(fonts)).toBe(true)
    expect(fonts.length).toBeGreaterThan(0)
    expect(typeof fonts[0]).toBe('string')
  })
})

describe('glDeviceCandidates', () => {
  it('exports a non-empty array', () => {
    expect(Array.isArray(glDeviceCandidates)).toBe(true)
    expect(glDeviceCandidates.length).toBeGreaterThan(0)
  })

  it('each device has required fields', () => {
    for (const device of glDeviceCandidates) {
      expect(typeof device.glVendor).toBe('string')
      expect(typeof device.glRender).toBe('string')
    }
  })
})

describe('generateRandomUA', () => {
  it('generates a UA string containing Chrome', () => {
    const ua = generateRandomUA(120, 'Windows')
    expect(ua).toContain('Chrome')
    expect(typeof ua).toBe('string')
    expect(ua.length).toBeGreaterThan(20)
  })

  it('generates mobile UA when mobileDevice provided', () => {
    const ua = generateRandomUA(120, 'Android', undefined, { name: 'Pixel 7', os: 'Android' })
    expect(ua).toContain('Mobile')
  })
})

describe('generateDesktopDeviceName', () => {
  it('generates a device name string', () => {
    const name = generateDesktopDeviceName(12345)
    expect(typeof name).toBe('string')
    expect(name.length).toBeGreaterThan(8)
  })

  it('is deterministic with same seed', () => {
    const name1 = generateDesktopDeviceName(42)
    const name2 = generateDesktopDeviceName(42)
    expect(name1).toBe(name2)
  })
})

describe('generateRandomMacAddress', () => {
  it('generates valid MAC address format', () => {
    const mac = generateRandomMacAddress()
    expect(mac).toMatch(/^([0-9A-F]{2}:){5}[0-9A-F]{2}$/)
  })

  it('sets local管理位 in first byte', () => {
    const mac = generateRandomMacAddress()
    const firstByte = parseInt(mac.split(':')[0], 16)
    expect(firstByte % 2).toBe(0) // 单播
    expect((firstByte >> 1) % 2).toBe(1) // 本地管理
  })
})

describe('seedRandom', () => {
  it('returns deterministic generator', () => {
    const rand1 = seedRandom(42)
    const rand2 = seedRandom(42)
    const values1 = Array.from({ length: 10 }, () => rand1())
    const values2 = Array.from({ length: 10 }, () => rand2())
    expect(values1).toEqual(values2)
  })

  it('returns values between 0 and 1', () => {
    const rand = seedRandom(42)
    for (let i = 0; i < 100; i++) {
      const v = rand()
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(1)
    }
  })
})

describe('getRandomDevice', () => {
  it('returns a device from the list', () => {
    const device = getRandomDevice()
    expect(device).toBeDefined()
    expect(typeof device.glVendor).toBe('string')
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="server/contant"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/server/__tests__/contant.test.ts
git commit -m "test: add platform constants and fingerprint generation tests"
```

---

## Task 10: batch-utils.ts Tests

**Files:**

- Create: `src/main/private/utils/__tests__/batch-utils.test.ts`
- Read: `src/main/private/utils/batch-utils.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/private/utils/__tests__/batch-utils.test.ts
import { parseBatchIds } from '../batch-utils'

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

  it('parses JSON array format', () => {
    expect(parseBatchIds('[1,2,3]')).toEqual(['1', '2', '3'])
  })

  it('deduplicates IDs', () => {
    expect(parseBatchIds('1,2,2,3,1')).toEqual(['1', '2', '3'])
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

  it('throws when exceeding maxCount', () => {
    expect(() => parseBatchIds('1,2,3', 2)).toThrow('ids数量不能超过2')
  })

  it('handles large numbers as strings', () => {
    expect(parseBatchIds('9007199254740993')).toEqual(['9007199254740993'])
  })

  it('handles JSON array with strings', () => {
    expect(parseBatchIds('["1","2","3"]')).toEqual(['1', '2', '3'])
  })

  it('throws on invalid JSON array', () => {
    expect(() => parseBatchIds('[invalid')).toThrow('ids参数格式错误')
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="private/utils/batch-utils"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/private/utils/__tests__/batch-utils.test.ts
git commit -m "test: add batch ID parsing utility tests"
```

---

## Task 11: response.util.ts Tests

**Files:**

- Create: `src/main/private/utils/__tests__/response.util.test.ts`
- Read: `src/main/private/utils/response.util.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/private/utils/__tests__/response.util.test.ts
import { ResponseUtil } from '../response.util'
import { HttpException } from '../../common/exceptions/custom.exceptions'

describe('ResponseUtil.badRequest', () => {
  it('throws HttpException with status 400', () => {
    try {
      ResponseUtil.badRequest('Invalid input')
      fail('Should have thrown')
    } catch (e) {
      expect(e).toBeInstanceOf(HttpException)
      expect((e as HttpException).status).toBe(400)
      expect((e as HttpException).message).toBe('Invalid input')
    }
  })
})

describe('ResponseUtil.unauthorized', () => {
  it('throws HttpException with status 401', () => {
    try {
      ResponseUtil.unauthorized()
      fail('Should have thrown')
    } catch (e) {
      expect(e).toBeInstanceOf(HttpException)
      expect((e as HttpException).status).toBe(401)
    }
  })
})

describe('ResponseUtil.forbidden', () => {
  it('throws HttpException with status 403', () => {
    try {
      ResponseUtil.forbidden('No access')
      fail('Should have thrown')
    } catch (e) {
      expect(e).toBeInstanceOf(HttpException)
      expect((e as HttpException).status).toBe(403)
    }
  })
})

describe('ResponseUtil.notFound', () => {
  it('throws HttpException with status 404 and resource message', () => {
    try {
      ResponseUtil.notFound('User', '123')
      fail('Should have thrown')
    } catch (e) {
      expect(e).toBeInstanceOf(HttpException)
      expect((e as HttpException).status).toBe(404)
      expect((e as HttpException).message).toContain('User')
      expect((e as HttpException).message).toContain('123')
    }
  })
})

describe('ResponseUtil.serverError', () => {
  it('throws HttpException with status 500', () => {
    try {
      ResponseUtil.serverError('Internal failure')
      fail('Should have thrown')
    } catch (e) {
      expect(e).toBeInstanceOf(HttpException)
      expect((e as HttpException).status).toBe(500)
    }
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="response.util"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/private/utils/__tests__/response.util.test.ts
git commit -m "test: add response utility exception tests"
```

---

## Task 12: custom.exceptions.ts Tests

**Files:**

- Create: `src/main/private/common/__tests__/custom.exceptions.test.ts`
- Read: `src/main/private/common/exceptions/custom.exceptions.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/private/common/__tests__/custom.exceptions.test.ts
import {
  HttpException,
  ValidationException,
  EncryptionException,
  ConcurrencyException
} from '../exceptions/custom.exceptions'

describe('HttpException', () => {
  it('has correct properties', () => {
    const err = new HttpException(400, 'Bad request', { code: 'BAD_REQUEST' })
    expect(err.status).toBe(400)
    expect(err.message).toBe('Bad request')
    expect(err.name).toBe('HttpException')
    expect(err.response).toEqual({ code: 'BAD_REQUEST' })
  })

  it('is an instance of Error', () => {
    const err = new HttpException(500, 'Error')
    expect(err).toBeInstanceOf(Error)
  })
})

describe('ValidationException', () => {
  it('has field and value properties', () => {
    const err = new ValidationException('email', 'invalid', 'Email is required')
    expect(err.status).toBe(400)
    expect(err.field).toBe('email')
    expect(err.value).toBe('invalid')
    expect(err.name).toBe('ValidationException')
  })

  it('is an instance of HttpException', () => {
    const err = new ValidationException('field', 'val', 'msg')
    expect(err).toBeInstanceOf(HttpException)
  })
})

describe('EncryptionException', () => {
  it('has action and target properties', () => {
    const err = new EncryptionException('encrypt', 'data')
    expect(err.status).toBe(500)
    expect(err.action).toBe('encrypt')
    expect(err.target).toBe('data')
  })

  it('uses custom message', () => {
    const err = new EncryptionException('encrypt', 'data', 'Custom error')
    expect(err.message).toBe('Custom error')
  })
})

describe('ConcurrencyException', () => {
  it('has default message', () => {
    const err = new ConcurrencyException()
    expect(err.status).toBe(409)
    expect(err.message).toBe('Concurrency conflict')
  })

  it('accepts custom message', () => {
    const err = new ConcurrencyException('Lock failed')
    expect(err.message).toBe('Lock failed')
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="custom.exceptions"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/private/common/__tests__/custom.exceptions.test.ts
git commit -m "test: add custom exception class tests"
```

---

## Task 13: cookieParser.ts Tests

**Files:**

- Create: `src/renderer/src/utils/__tests__/cookieParser.test.ts`
- Read: `src/renderer/src/utils/cookieParser.ts`

- [ ] **Step 1: Write tests**

```ts
// src/renderer/src/utils/__tests__/cookieParser.test.ts
import { handlePasteCookie, isHeaderStringFormat } from '../cookieParser'

describe('isHeaderStringFormat', () => {
  it('detects header format', () => {
    expect(isHeaderStringFormat('key=value; key2=value2')).toBe(true)
  })

  it('rejects JSON format', () => {
    expect(isHeaderStringFormat('[{"name":"key"}]')).toBe(false)
  })

  it('rejects plain text', () => {
    expect(isHeaderStringFormat('just text')).toBe(false)
  })
})

describe('handlePasteCookie - JSON format', () => {
  it('parses JSON array of cookies', () => {
    const input = JSON.stringify([
      { name: 'session', value: 'abc123', domain: '.example.com', path: '/' }
    ])
    const result = handlePasteCookie(input)
    const parsed = JSON.parse(result)
    expect(parsed).toHaveLength(1)
    expect(parsed[0].name).toBe('session')
    expect(parsed[0].value).toBe('abc123')
    expect(parsed[0].domain).toBe('.example.com')
  })

  it('handles hostOnly=true by removing leading dot', () => {
    const input = JSON.stringify([
      { name: 'id', value: '1', domain: '.example.com', hostOnly: true }
    ])
    const result = handlePasteCookie(input)
    const parsed = JSON.parse(result)
    expect(parsed[0].domain).toBe('example.com')
  })

  it('handles hostOnly=false by adding leading dot', () => {
    const input = JSON.stringify([
      { name: 'id', value: '1', domain: 'example.com', hostOnly: false }
    ])
    const result = handlePasteCookie(input)
    const parsed = JSON.parse(result)
    expect(parsed[0].domain).toBe('.example.com')
  })

  it('normalizes sameSite "none" to "no_restriction"', () => {
    const input = JSON.stringify([
      { name: 'id', value: '1', domain: '.example.com', sameSite: 'none' }
    ])
    const result = handlePasteCookie(input)
    const parsed = JSON.parse(result)
    expect(parsed[0].sameSite).toBe('no_restriction')
  })

  it('handles sameSite as number', () => {
    const input = JSON.stringify([{ name: 'id', value: '1', domain: '.example.com', sameSite: 1 }])
    const result = handlePasteCookie(input)
    const parsed = JSON.parse(result)
    expect(parsed[0].sameSite).toBe('lax')
  })

  it('detects session cookies', () => {
    const input = JSON.stringify([{ name: 'id', value: '1', domain: '.example.com', expires: 0 }])
    const result = handlePasteCookie(input)
    const parsed = JSON.parse(result)
    expect(parsed[0].session).toBe(true)
  })
})

describe('handlePasteCookie - Header format', () => {
  it('parses header format cookies', () => {
    const input = 'session=abc123; token=xyz789'
    const result = handlePasteCookie(input, 'github')
    const parsed = JSON.parse(result)
    expect(parsed).toHaveLength(2)
    expect(parsed[0].name).toBe('session')
    expect(parsed[0].domain).toBe('.github.com')
  })

  it('uses custom domain for "other" platform', () => {
    const input = 'key=value'
    const result = handlePasteCookie(input, 'other', '.custom.com')
    const parsed = JSON.parse(result)
    expect(parsed[0].domain).toBe('.custom.com')
  })
})

describe('handlePasteCookie - edge cases', () => {
  it('returns empty string for invalid input', () => {
    expect(handlePasteCookie('')).toBe('')
    expect(handlePasteCookie('just text')).toBe('')
  })

  it('returns empty string for malformed JSON', () => {
    expect(handlePasteCookie('[invalid')).toBe('')
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:web --testPathPattern="cookieParser"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/renderer/src/utils/__tests__/cookieParser.test.ts
git commit -m "test: add cookie parser utility tests"
```

---

## Task 14: proxyAddress.ts Tests

**Files:**

- Create: `src/renderer/src/utils/__tests__/proxyAddress.test.ts`
- Read: `src/renderer/src/utils/proxyAddress.ts`

- [ ] **Step 1: Write tests**

```ts
// src/renderer/src/utils/__tests__/proxyAddress.test.ts
import { buildProxyAddress } from '../proxyAddress'

describe('buildProxyAddress', () => {
  it('builds full address with all fields', () => {
    expect(
      buildProxyAddress({ host: '1.2.3.4', port: 8080, username: 'user', password: 'pass' })
    ).toBe('1.2.3.4:8080:user:pass')
  })

  it('builds address with host only', () => {
    expect(buildProxyAddress({ host: '1.2.3.4' })).toBe('1.2.3.4')
  })

  it('builds address with host and port', () => {
    expect(buildProxyAddress({ host: 'proxy.com', port: '3128' })).toBe('proxy.com:3128')
  })

  it('handles empty fields', () => {
    expect(buildProxyAddress({})).toBe('')
  })

  it('skips undefined fields', () => {
    expect(buildProxyAddress({ host: '1.2.3.4', username: 'user' })).toBe('1.2.3.4:user')
  })

  it('trims whitespace', () => {
    expect(buildProxyAddress({ host: '  1.2.3.4  ', port: '  8080  ' })).toBe('1.2.3.4:8080')
  })

  it('handles numeric port', () => {
    expect(buildProxyAddress({ host: '1.2.3.4', port: 3128 })).toBe('1.2.3.4:3128')
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:web --testPathPattern="proxyAddress"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/renderer/src/utils/__tests__/proxyAddress.test.ts
git commit -m "test: add proxy address builder tests"
```

---

## Task 15: planAccess.ts Tests

**Files:**

- Create: `src/renderer/src/utils/__tests__/planAccess.test.ts`
- Read: `src/renderer/src/utils/planAccess.ts`

- [ ] **Step 1: Write tests**

```ts
// src/renderer/src/utils/__tests__/planAccess.test.ts
import { getPlanAccess } from '../planAccess'

describe('getPlanAccess', () => {
  it('returns all false for undefined user', () => {
    const access = getPlanAccess(undefined)
    expect(access.canExportEnv).toBe(false)
    expect(access.canShareEnv).toBe(false)
    expect(access.canDeleteToRecycle).toBe(false)
    expect(access.canPreheatEnv).toBe(false)
    expect(access.planId).toBeUndefined()
  })

  it('returns all true for paid plan with permissions', () => {
    const user = {
      subscriptionInfo: {
        plan: 'pro',
        permissions: {
          canExportEnv: true,
          canShareEnv: true,
          canDeleteToRecycle: true,
          canCreateEnv: true,
          canOpenEnv: true,
          canPreheatEnv: true,
          dailyCreateRemaining: 50,
          dailyCreateLimit: 100,
          dailyOpensRemaining: 200,
          dailyOpensLimit: 500
        }
      }
    }
    const access = getPlanAccess(user as any)
    expect(access.canExportEnv).toBe(true)
    expect(access.canShareEnv).toBe(true)
    expect(access.canCreateEnv).toBe(true)
    expect(access.dailyCreateRemaining).toBe(50)
    expect(access.planId).toBe('pro')
  })

  it('treats free plan as unpaid', () => {
    const user = { subscriptionInfo: { plan: 'free' } }
    const access = getPlanAccess(user as any)
    expect(access.canExportEnv).toBe(false)
    expect(access.canUseSyncer).toBe(false)
  })

  it('calculates daily limits from subscription when no permissions', () => {
    const user = {
      subscriptionInfo: {
        plan: 'pro',
        dailyCreate: { used: 5, limit: 10 },
        dailyOpens: { used: 8, limit: 20 }
      }
    }
    const access = getPlanAccess(user as any)
    expect(access.dailyCreateRemaining).toBe(5)
    expect(access.dailyOpensRemaining).toBe(12)
    expect(access.canCreateEnvToday).toBe(true)
    expect(access.canOpenEnvToday).toBe(true)
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:web --testPathPattern="planAccess"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/renderer/src/utils/__tests__/planAccess.test.ts
git commit -m "test: add plan access permission tests"
```

---

## Task 16: stateManager.ts Tests

**Files:**

- Create: `src/renderer/src/utils/__tests__/stateManager.test.ts`
- Read: `src/renderer/src/utils/stateManager.ts`

- [ ] **Step 1: Write tests**

```ts
// src/renderer/src/utils/__tests__/stateManager.test.ts
import { validateCounts, stateUpdateLock } from '../stateManager'

describe('validateCounts', () => {
  it('returns true for valid non-negative numbers', () => {
    expect(validateCounts(0, 0)).toBe(true)
    expect(validateCounts(5, 10)).toBe(true)
    expect(validateCounts(100.5, 200.5)).toBe(true)
  })

  it('returns false for negative numbers', () => {
    expect(validateCounts(-1, 0)).toBe(false)
    expect(validateCounts(0, -1)).toBe(false)
  })

  it('returns false for NaN', () => {
    expect(validateCounts(NaN, 0)).toBe(false)
    expect(validateCounts(0, NaN)).toBe(false)
  })

  it('returns false for non-numbers', () => {
    expect(validateCounts('5', 0)).toBe(false)
    expect(validateCounts(0, '5')).toBe(false)
    expect(validateCounts(null, 0)).toBe(false)
    expect(validateCounts(undefined, 0)).toBe(false)
  })
})

describe('StateUpdateLock', () => {
  beforeEach(() => {
    stateUpdateLock.release('test-key')
  })

  it('acquires a lock', () => {
    expect(stateUpdateLock.acquire('test-key')).toBe(true)
    expect(stateUpdateLock.isLocked('test-key')).toBe(true)
  })

  it('fails to acquire already held lock', () => {
    stateUpdateLock.acquire('test-key')
    expect(stateUpdateLock.acquire('test-key')).toBe(false)
  })

  it('releases a lock', () => {
    stateUpdateLock.acquire('test-key')
    stateUpdateLock.release('test-key')
    expect(stateUpdateLock.isLocked('test-key')).toBe(false)
  })

  it('different keys are independent', () => {
    stateUpdateLock.acquire('key-a')
    expect(stateUpdateLock.acquire('key-b')).toBe(true)
    stateUpdateLock.release('key-a')
    expect(stateUpdateLock.isLocked('key-b')).toBe(true)
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:web --testPathPattern="stateManager"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/renderer/src/utils/__tests__/stateManager.test.ts
git commit -m "test: add state manager validation and lock tests"
```

---

## Task 17: pxToRem.ts Tests

**Files:**

- Create: `src/renderer/src/utils/scale/__tests__/pxToRem.test.ts`
- Read: `src/renderer/src/utils/scale/pxToRem.ts`

- [ ] **Step 1: Write tests**

```ts
// src/renderer/src/utils/scale/__tests__/pxToRem.test.ts
import { createPxToRem } from '../pxToRem'

// Use createPxToRem to avoid ScaleManager dependency
const convert = createPxToRem(16)

describe('pxToRem (via createPxToRem)', () => {
  it('converts number to rem', () => {
    expect(convert(16)).toBe('1rem')
    expect(convert(32)).toBe('2rem')
    expect(convert(24)).toBe('1.5rem')
  })

  it('converts 0 to 0rem', () => {
    expect(convert(0)).toBe('0rem')
  })

  it('handles negative values', () => {
    expect(convert(-16)).toBe('-1rem')
  })

  it('converts array to space-separated rem', () => {
    expect(convert([16, 32])).toBe('1rem 2rem')
    expect(convert([10, 20, 10, 20])).toBe('0.625rem 1.25rem 0.625rem 1.25rem')
  })

  it('converts string with px values', () => {
    expect(convert('16px')).toBe('1rem')
    expect(convert('10px 20px')).toBe('0.625rem 1.25rem')
  })

  it('handles non-px strings unchanged', () => {
    expect(convert('100%')).toBe('100%')
    expect(convert('auto')).toBe('auto')
  })

  it('handles Infinity', () => {
    expect(convert(Infinity)).toBe('0rem')
    expect(convert(-Infinity)).toBe('0rem')
  })

  it('handles NaN', () => {
    expect(convert(NaN)).toBe('0rem')
  })

  it('returns 0rem for invalid type', () => {
    expect(convert(true as unknown as number)).toBe('0rem')
  })
})

describe('createPxToRem with custom base', () => {
  it('uses custom base size', () => {
    const customConvert = createPxToRem(8)
    expect(customConvert(8)).toBe('1rem')
    expect(customConvert(16)).toBe('2rem')
  })

  it('default base is 16', () => {
    const defaultConvert = createPxToRem()
    expect(defaultConvert(16)).toBe('1rem')
  })
})

describe('precision', () => {
  it('rounds to 4 decimal places', () => {
    const customConvert = createPxToRem(3)
    const result = customConvert(1)
    expect(result).toMatch(/^\d+(\.\d{1,4})?rem$/)
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:web --testPathPattern="pxToRem"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/renderer/src/utils/scale/__tests__/pxToRem.test.ts
git commit -m "test: add px-to-rem conversion utility tests"
```

---

## Task 18: envs/utils.ts Tests

**Files:**

- Create: `src/renderer/src/pages/envs/__tests__/utils.test.ts`
- Read: `src/renderer/src/pages/envs/utils.ts`

- [ ] **Step 1: Write tests**

```ts
// src/renderer/src/pages/envs/__tests__/utils.test.ts
import {
  seedRandom,
  randint,
  randomFonts,
  generateDesktopDeviceName,
  generateRandomMacAddress
} from '../utils'

describe('seedRandom', () => {
  it('is deterministic with same seed', () => {
    const rand1 = seedRandom(42)
    const rand2 = seedRandom(42)
    const v1 = Array.from({ length: 5 }, () => rand1())
    const v2 = Array.from({ length: 5 }, () => rand2())
    expect(v1).toEqual(v2)
  })

  it('produces different sequences for different seeds', () => {
    const rand1 = seedRandom(1)
    const rand2 = seedRandom(2)
    const v1 = rand1()
    const v2 = rand2()
    expect(v1).not.toBe(v2)
  })

  it('returns values in [0, 1)', () => {
    const rand = seedRandom(42)
    for (let i = 0; i < 100; i++) {
      const v = rand()
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(1)
    }
  })
})

describe('randint', () => {
  it('returns integer in range', () => {
    const rand = seedRandom(42)
    for (let i = 0; i < 50; i++) {
      const result = randint(rand, 1, 10)
      expect(result).toBeGreaterThanOrEqual(1)
      expect(result).toBeLessThanOrEqual(10)
      expect(Number.isInteger(result)).toBe(true)
    }
  })
})

describe('randomFonts', () => {
  it('returns comma-separated font string', () => {
    const fonts = randomFonts(42)
    expect(typeof fonts).toBe('string')
    expect(fonts.length).toBeGreaterThan(0)
    expect(fonts).not.toContain(' ')
  })

  it('is deterministic with same seed', () => {
    const f1 = randomFonts(42)
    const f2 = randomFonts(42)
    expect(f1).toBe(f2)
  })

  it('returns multiple fonts', () => {
    const fonts = randomFonts(42).split(',')
    expect(fonts.length).toBeGreaterThan(1)
  })
})

describe('generateDesktopDeviceName', () => {
  it('generates name with dash separator', () => {
    const name = generateDesktopDeviceName(42)
    expect(name).toContain('-')
    expect(name.length).toBeGreaterThan(8)
  })

  it('is deterministic with same seed', () => {
    const n1 = generateDesktopDeviceName(42)
    const n2 = generateDesktopDeviceName(42)
    expect(n1).toBe(n2)
  })
})

describe('generateRandomMacAddress', () => {
  it('generates valid MAC format XX:XX:XX:XX:XX:XX', () => {
    const mac = generateRandomMacAddress()
    expect(mac).toMatch(/^([0-9A-F]{2}:){5}[0-9A-F]{2}$/)
  })

  it('sets local管理 bit in first byte', () => {
    const mac = generateRandomMacAddress()
    const firstByte = parseInt(mac.split(':')[0], 16)
    // 本地管理位: second bit of first byte should be 1
    expect((firstByte >> 1) % 2).toBe(1)
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:web --testPathPattern="envs/utils"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/renderer/src/pages/envs/__tests__/utils.test.ts
git commit -m "test: add environment utility function tests"
```

---

## Task 19: planTiers.ts Tests

**Files:**

- Create: `src/renderer/src/pages/upgrade-plan/__tests__/planTiers.test.ts`
- Read: `src/renderer/src/pages/upgrade-plan/planTiers.ts`

- [ ] **Step 1: Write tests**

```ts
// src/renderer/src/pages/upgrade-plan/__tests__/planTiers.test.ts
import {
  getPlanTierKey,
  getEffectiveEnvLimit,
  getSubscriptionTierKey,
  groupPlansByTier,
  getRecommendedPlanForTier,
  formatPlanNumber,
  PLAN_TIER_ORDER,
  PLAN_TIER_META
} from '../planTiers'

describe('getPlanTierKey', () => {
  it('returns personal for <= 200 browsers', () => {
    expect(getPlanTierKey(0)).toBe('personal')
    expect(getPlanTierKey(100)).toBe('personal')
    expect(getPlanTierKey(200)).toBe('personal')
  })

  it('returns team for 201-5000 browsers', () => {
    expect(getPlanTierKey(201)).toBe('team')
    expect(getPlanTierKey(2500)).toBe('team')
    expect(getPlanTierKey(5000)).toBe('team')
  })

  it('returns enterprise for > 5000 browsers', () => {
    expect(getPlanTierKey(5001)).toBe('enterprise')
    expect(getPlanTierKey(100000)).toBe('enterprise')
  })
})

describe('getEffectiveEnvLimit', () => {
  it('calculates limit minus nonBillable', () => {
    const sub = { env: { limit: 100 }, nonBillable: { env: 20 } }
    expect(getEffectiveEnvLimit(sub)).toBe(80)
  })

  it('returns 0 for undefined subscription', () => {
    expect(getEffectiveEnvLimit(null)).toBe(0)
    expect(getEffectiveEnvLimit(undefined)).toBe(0)
  })

  it('returns limit when no nonBillable', () => {
    const sub = { env: { limit: 50 } }
    expect(getEffectiveEnvLimit(sub)).toBe(50)
  })
})

describe('getSubscriptionTierKey', () => {
  it('returns correct tier based on effective limit', () => {
    expect(getSubscriptionTierKey({ env: { limit: 100 } })).toBe('personal')
    expect(getSubscriptionTierKey({ env: { limit: 1000 } })).toBe('team')
    expect(getSubscriptionTierKey({ env: { limit: 10000 } })).toBe('enterprise')
  })
})

describe('groupPlansByTier', () => {
  it('groups plans by tier', () => {
    const plans = [
      { id: 'a', browsers: 50, employees: 1, price: 10 },
      { id: 'b', browsers: 500, employees: 5, price: 50 },
      { id: 'c', browsers: 10000, employees: 50, price: 500 }
    ]
    const grouped = groupPlansByTier(plans)
    expect(grouped.personal).toHaveLength(1)
    expect(grouped.team).toHaveLength(1)
    expect(grouped.enterprise).toHaveLength(1)
  })

  it('sorts plans within tier by browsers then price', () => {
    const plans = [
      { id: 'a', browsers: 150, employees: 1, price: 30 },
      { id: 'b', browsers: 100, employees: 1, price: 20 },
      { id: 'c', browsers: 150, employees: 1, price: 25 }
    ]
    const grouped = groupPlansByTier(plans)
    expect(grouped.personal[0].id).toBe('b')
    expect(grouped.personal[1].id).toBe('c')
    expect(grouped.personal[2].id).toBe('a')
  })
})

describe('getRecommendedPlanForTier', () => {
  it('returns first plan when no current plan', () => {
    const plans = [
      { id: 'a', browsers: 50, employees: 1, price: 10 },
      { id: 'b', browsers: 150, employees: 1, price: 20 }
    ]
    const result = getRecommendedPlanForTier(plans, 'personal')
    expect(result?.id).toBe('a')
  })

  it('returns null for empty tier', () => {
    const result = getRecommendedPlanForTier([], 'team')
    expect(result).toBeNull()
  })

  it('returns same plan when in same tier', () => {
    const plans = [
      { id: 'a', browsers: 50, employees: 1, price: 10 },
      { id: 'b', browsers: 150, employees: 1, price: 20 }
    ]
    const result = getRecommendedPlanForTier(plans, 'personal', 'a')
    expect(result?.id).toBe('a')
  })
})

describe('formatPlanNumber', () => {
  it('formats number with locale', () => {
    const result = formatPlanNumber(1234567, 'en-US')
    expect(result).toContain('1')
    expect(result).toContain('234')
    expect(result).toContain('567')
  })
})

describe('constants', () => {
  it('PLAN_TIER_ORDER has 3 entries', () => {
    expect(PLAN_TIER_ORDER).toEqual(['personal', 'team', 'enterprise'])
  })

  it('PLAN_TIER_META has all tier keys', () => {
    expect(Object.keys(PLAN_TIER_META)).toEqual(['personal', 'team', 'enterprise'])
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:web --testPathPattern="planTiers"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/renderer/src/pages/upgrade-plan/__tests__/planTiers.test.ts
git commit -m "test: add plan tier classification and recommendation tests"
```

---

## Task 20: fingerprint gen_random_config.ts Tests

**Files:**

- Create: `src/main/fingerprint/__tests__/gen_random_config.test.ts`
- Read: `src/main/fingerprint/gen_random_config.ts`

- [ ] **Step 1: Write tests**

```ts
// src/main/fingerprint/__tests__/gen_random_config.test.ts
import { genRandomConfig, getFixedConfig } from '../gen_random_config'

describe('genRandomConfig', () => {
  it('returns object with expected keys', () => {
    const config = genRandomConfig({
      envId: 'test-1',
      profile_name: 'test',
      timezone: 'America/New_York',
      lang: 'en',
      browser_os: 'Windows'
    })
    expect(config).toHaveProperty('proxy_type')
    expect(config).toHaveProperty('languages')
    expect(config).toHaveProperty('timezone')
    expect(config).toHaveProperty('os')
    expect(config).toHaveProperty('width')
    expect(config).toHaveProperty('height')
    expect(config).toHaveProperty('fonts')
    expect(config).toHaveProperty('gl_vendor')
    expect(config).toHaveProperty('gl_renderer')
    expect(config).toHaveProperty('latitude')
    expect(config).toHaveProperty('longitude')
  })

  it('generates different configs on each call', () => {
    const params = {
      envId: 'test-1',
      profile_name: 'test',
      timezone: 'America/New_York',
      lang: 'en',
      browser_os: 'Windows'
    }
    const config1 = genRandomConfig(params)
    const config2 = genRandomConfig(params)
    // At least some fields should differ (seed is random)
    expect(config1.gl_seed).not.toBe(config2.gl_seed)
  })
})

describe('getFixedConfig', () => {
  it('returns deterministic config for same seed', () => {
    const params = {
      envId: 'test-1',
      profile_name: 'test',
      timezone: 'America/New_York',
      lang: 'en',
      browser_os: 'Windows',
      seed: 42
    }
    const config1 = getFixedConfig(params)
    const config2 = getFixedConfig(params)
    expect(config1.gl_seed).toBe(config2.gl_seed)
    expect(config1.width).toBe(config2.width)
    expect(config1.height).toBe(config2.height)
    expect(config1.fonts).toBe(config2.fonts)
  })

  it('returns different configs for different seeds', () => {
    const base = {
      envId: 'test-1',
      profile_name: 'test',
      timezone: 'America/New_York',
      lang: 'en',
      browser_os: 'Windows'
    }
    const config1 = getFixedConfig({ ...base, seed: 1 })
    const config2 = getFixedConfig({ ...base, seed: 2 })
    expect(config1.gl_seed).not.toBe(config2.gl_seed)
  })

  it('includes valid width/height', () => {
    const config = getFixedConfig({
      envId: 'test-1',
      profile_name: 'test',
      timezone: 'America/New_York',
      lang: 'en',
      browser_os: 'Windows',
      seed: 42
    })
    expect(config.width).toBeGreaterThan(0)
    expect(config.height).toBeGreaterThan(0)
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:node --testPathPattern="fingerprint/gen_random_config"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/main/fingerprint/__tests__/gen_random_config.test.ts
git commit -m "test: add fingerprint config generation tests"
```

---

## Task 21: searchHistory.ts Tests

**Files:**

- Create: `src/renderer/src/utils/__tests__/searchHistory.test.ts`
- Read: `src/renderer/src/utils/searchHistory.ts`

- [ ] **Step 1: Write tests**

```ts
// src/renderer/src/utils/__tests__/searchHistory.test.ts
import {
  getSearchHistory,
  saveSearchHistory,
  deleteSearchHistory,
  clearSearchHistory
} from '../searchHistory'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    }
  }
})()

Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock })

beforeEach(() => {
  localStorageMock.clear()
})

describe('getSearchHistory', () => {
  it('returns empty array when no history', () => {
    expect(getSearchHistory()).toEqual([])
  })

  it('returns parsed history from localStorage', () => {
    const history = [{ id: '1', name: 'test', conditions: [], createTime: '2026-01-01' }]
    localStorageMock.setItem('envs_search_history', JSON.stringify(history))
    expect(getSearchHistory()).toEqual(history)
  })
})

describe('saveSearchHistory', () => {
  it('saves new history entry', () => {
    const result = saveSearchHistory('test search', [{ field: 'name', value: 'test' }])
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('test search')
    expect(result[0].conditions).toEqual([{ field: 'name', value: 'test' }])
  })

  it('prepends new entry to existing history', () => {
    saveSearchHistory('first', [])
    const result = saveSearchHistory('second', [])
    expect(result).toHaveLength(2)
    expect(result[0].name).toBe('second')
    expect(result[1].name).toBe('first')
  })

  it('limits history to 10 entries', () => {
    for (let i = 0; i < 15; i++) {
      saveSearchHistory(`search-${i}`, [])
    }
    const result = getSearchHistory()
    expect(result).toHaveLength(10)
    expect(result[0].name).toBe('search-14')
  })
})

describe('deleteSearchHistory', () => {
  it('deletes entry by id', () => {
    saveSearchHistory('first', [])
    const first = getSearchHistory()[0]
    const result = deleteSearchHistory(first.id)
    expect(result).toHaveLength(0)
  })

  it('does not affect other entries', () => {
    saveSearchHistory('first', [])
    saveSearchHistory('second', [])
    const first = getSearchHistory()[0]
    const result = deleteSearchHistory(first.id)
    expect(result).toHaveLength(1)
    expect(result[0].name).toBe('second')
  })
})

describe('clearSearchHistory', () => {
  it('removes all history', () => {
    saveSearchHistory('test', [])
    clearSearchHistory()
    expect(getSearchHistory()).toEqual([])
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:web --testPathPattern="searchHistory"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/renderer/src/utils/__tests__/searchHistory.test.ts
git commit -m "test: add search history utility tests"
```

---

## Task 22: requestDeduplicator.ts Tests

**Files:**

- Create: `src/renderer/src/utils/__tests__/requestDeduplicator.test.ts`
- Read: `src/renderer/src/utils/requestDeduplicator.ts`

- [ ] **Step 1: Write tests**

```ts
// src/renderer/src/utils/__tests__/requestDeduplicator.test.ts
import { RequestDeduplicator } from '../requestDeduplicator'

describe('RequestDeduplicator', () => {
  let deduplicator: RequestDeduplicator

  beforeEach(() => {
    deduplicator = new RequestDeduplicator()
  })

  it('executes request function', async () => {
    const fn = jest.fn().mockResolvedValue('result')
    const result = await deduplicator.deduplicate('key1', fn)
    expect(result).toBe('result')
    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('deduplicates concurrent requests with same key', async () => {
    let callCount = 0
    const fn = jest.fn().mockImplementation(() => {
      callCount++
      return new Promise((resolve) => setTimeout(() => resolve(callCount), 10))
    })

    const [r1, r2, r3] = await Promise.all([
      deduplicator.deduplicate('key1', fn),
      deduplicator.deduplicate('key1', fn),
      deduplicator.deduplicate('key1', fn)
    ])

    expect(r1).toBe(1)
    expect(r2).toBe(1)
    expect(r3).toBe(1)
    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('allows different keys simultaneously', async () => {
    const fn1 = jest.fn().mockResolvedValue('a')
    const fn2 = jest.fn().mockResolvedValue('b')

    const [r1, r2] = await Promise.all([
      deduplicator.deduplicate('key1', fn1),
      deduplicator.deduplicate('key2', fn2)
    ])

    expect(r1).toBe('a')
    expect(r2).toBe('b')
    expect(fn1).toHaveBeenCalledTimes(1)
    expect(fn2).toHaveBeenCalledTimes(1)
  })

  it('clears all pending requests', () => {
    deduplicator.clear()
    // No error should occur
  })

  it('clears specific key', () => {
    deduplicator.clearKey('key1')
    // No error should occur
  })
})
```

- [ ] **Step 2: Run tests**

Run: `yarn test:web --testPathPattern="requestDeduplicator"`
Expected: All tests pass

- [ ] **Step 3: Commit**

```bash
git add src/renderer/src/utils/__tests__/requestDeduplicator.test.ts
git commit -m "test: add request deduplicator tests"
```

---

## Task 23: Run Full Test Suite

- [ ] **Step 1: Run all node tests**

Run: `yarn test:node`
Expected: All 12 new test files pass

- [ ] **Step 2: Run all web tests**

Run: `yarn test:web`
Expected: All 10 new test files pass

- [ ] **Step 3: Run existing scripts tests**

Run: `yarn test`
Expected: All 11 existing test files still pass

- [ ] **Step 4: Commit any fixes if needed**

```bash
git add -A
git commit -m "test: fix any test failures from full suite run"
```
