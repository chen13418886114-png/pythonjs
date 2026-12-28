# Test Coverage Expansion Design

## Goal

Expand test coverage for all pure utility functions across the TgeBrowser codebase. Currently only `scripts/__tests__/` has tests (11 files). This design adds 22 new test files covering main process and renderer process pure functions.

## Approach: Dual Jest Configuration

Two separate Jest configs to handle different environments:

- **`jest.config.node.js`** — Node environment for `src/main/` pure functions
- **`jest.config.web.js`** — jsdom environment for `src/renderer/` pure functions

Existing `jest.config.js` (scripts tests) remains unchanged.

## Jest Configurations

### jest.config.node.js

```js
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/src/main'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.node.json' }]
  },
  moduleFileExtensions: ['ts', 'js', 'json']
}
```

### jest.config.web.js

```js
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

### package.json Scripts

```json
"test:node": "jest --config jest.config.node.js",
"test:web": "jest --config jest.config.web.js",
"test:all": "jest --config jest.config.node.js && jest --config jest.config.web.js"
```

## Test Files — Main Process (12 files)

### 1. `src/main/utils/__tests__/bigint.test.ts`

Source: `src/main/utils/bigint.ts`

- `bigintReviver`: converts `id` and `*Id` keys from number to string, preserves non-Id numbers
- `safeJsonParse`: parses JSON with bigint reviver, handles nested objects, arrays
- `normalizeId`: null/undefined → empty string, number → string
- `denormalizeIds`: restores string IDs back to numbers for API requests
- `isIdEqual`: cross-type comparison (number vs string)
- `normalizeRequestData`: recursively normalizes request body IDs

### 2. `src/main/utils/__tests__/ip-normalizer.test.ts`

Source: `src/main/utils/ip-normalizer.ts`

- Normalize responses from 4 providers: ip-api.com, ipinfo.io, ip234.in, iprust.io
- `isIpCheckSuccess`: validates normalized response has required fields
- `extractProxyInfo`: extracts proxy-related fields from normalized data
- Edge cases: missing fields, null values, partial responses

### 3. `src/main/utils/__tests__/middleware-utils.test.ts`

Source: `src/main/utils/middleware-utils.ts`

- `isJsonSyntaxError`: detects JSON parse errors vs other errors
- `isEncodingError`: detects encoding-related errors
- `isEntityParseError`: detects HTTP entity parse errors
- `isSocketError`: detects socket hangup errors
- `isValidRequestBody`: validates request body structure

### 4. `src/main/utils/__tests__/teamRoute.test.ts`

Source: `src/main/utils/teamRoute.ts`

- `getTeamRoute`: returns team route config from store
- `isTeamRouteActive`: checks if team route is enabled and healthy
- `getActiveTeamRoute`: returns active route or null

### 5. `src/main/server/utils/__tests__/security.test.ts`

Source: `src/main/server/utils/security.ts`

- `timingSafeCompare`: correct comparison, handles different lengths, edge cases
- `generateNonce`: returns random string of expected length
- `redactSensitiveFields`: masks passwords, tokens, API keys in logs

### 6. `src/main/server/utils/__tests__/helpers.test.ts`

Source: `src/main/server/utils/helpers.ts`

- `randint`: returns integer in range, edge cases (min === max)
- `handlePasteCookie`: parses JSON array format, header string format (`name=value; name2=value2`), handles malformed input

### 7. `src/main/server/utils/__tests__/kernelUtils.test.ts`

Source: `src/main/server/utils/kernelUtils.ts`

- `validateKernelVersion`: accepts versions 131-147, rejects out-of-range, handles empty input (returns default)

### 8. `src/main/server/__tests__/contant.test.ts`

Source: `src/main/server/contant.ts`

- `PLATFORM_URL_MAP`: all expected platforms present, URLs are valid
- `PLATFORM_KEYS`: matches map keys

### 9. `src/main/private/utils/__tests__/batch-utils.test.ts`

Source: `src/main/private/utils/batch-utils.ts`

- `parseBatchIds`: comma/space/newline splitting, deduplication, max count enforcement, error on empty/invalid

### 10. `src/main/private/utils/__tests__/response.util.test.ts`

Source: `src/main/private/utils/response.util.ts`

- `badRequest`, `unauthorized`, `forbidden`, `notFound`, `serverError`: each throws correct HttpException with status code

### 11. `src/main/private/common/__tests__/custom.exceptions.test.ts`

Source: `src/main/private/common/exceptions/custom.exceptions.ts`

- `HttpException`: message, statusCode, name properties
- `ValidationException`: field, value properties

### 12. `src/main/fingerprint/__tests__/gen_random_config.test.ts`

Source: `src/main/fingerprint/gen_random_config.ts`

- `genRandomConfig`: returns object with expected keys (userAgent, screen, fonts, etc.)
- `getFixedConfig`: returns deterministic config for same input

## Test Files — Renderer Process (10 files)

### 1. `src/renderer/src/utils/__tests__/cookieParser.test.ts`

Source: `src/renderer/src/utils/cookieParser.ts`

- JSON array parsing: valid cookies, missing fields, invalid sameSite
- Header string format: `name=value; name2=value2`, edge cases
- Platform domain mapping
- `isHeaderStringFormat`: detects format type

### 2. `src/renderer/src/utils/__tests__/proxyAddress.test.ts`

Source: `src/renderer/src/utils/proxyAddress.ts`

- `buildProxyAddress`: with/without auth, with/without port, various formats

### 3. `src/renderer/src/utils/__tests__/planAccess.test.ts`

Source: `src/renderer/src/utils/planAccess.ts`

- `getPlanAccess`: returns correct feature flags for each subscription tier
- Edge cases: null subscription, expired plan, trial

### 4. `src/renderer/src/utils/__tests__/searchHistory.test.ts`

Source: `src/renderer/src/utils/searchHistory.ts`

- CRUD operations with mocked localStorage
- 10-entry cap enforcement
- Duplicate handling

### 5. `src/renderer/src/utils/__tests__/requestDeduplicator.test.ts`

Source: `src/renderer/src/utils/requestDeduplicator.ts`

- Deduplication within time window
- New request after window expires
- Concurrent requests with same key

### 6. `src/renderer/src/utils/__tests__/stateManager.test.ts`

Source: `src/renderer/src/utils/stateManager.ts`

- `validateCounts`: valid/invalid count combinations
- `updateUserSubscription`: limit enforcement, immutable updates
- `StateUpdateLock`: acquire/release/timeout

### 7. `src/renderer/src/utils/scale/__tests__/pxToRem.test.ts`

Source: `src/renderer/src/utils/scale/pxToRem.ts`

- `pxToRem`: number input, string input, array input
- `createPxToRem`: custom base size
- Precision (4 decimal places)

### 8. `src/renderer/src/pages/envs/__tests__/utils.test.ts`

Source: `src/renderer/src/pages/envs/utils.ts`

- `seedRandom`: deterministic output for same seed
- `randomFonts`: returns correct count, all from valid list
- `generateDesktopDeviceName`: format includes OS and random component
- `generateRandomMacAddress`: valid MAC format
- `getRandomDevice` / `getRandomDeviceByOS`: returns valid device for OS
- `getReasonableHardwareProfile`: returns CPU/RAM/GPU combo
- `generateRandomUserAgent`: valid UA string format
- `isMobileOS`: correct classification
- `getResolutionOptionsForOS`: returns resolutions for OS
- `generateRandomLocation`: valid lat/lng within bounds

### 9. `src/renderer/src/pages/envs/__tests__/constants.test.ts`

Source: `src/renderer/src/pages/envs/constants.ts`

- `generateAndroidUA`: valid Android UA string
- `generateiOSUA`: valid iOS UA string
- `getLanguagesByTimezone`: returns languages for timezone
- `getAndroidConfigByDeviceName`: returns config for device
- `getiOSConfigByDeviceName`: returns config for device

### 10. `src/renderer/src/pages/upgrade-plan/__tests__/planTiers.test.ts`

Source: `src/renderer/src/pages/upgrade-plan/planTiers.ts`

- `getPlanTierKey`: correct tier for browser count
- `getEffectiveEnvLimit`: returns limit from subscription
- `groupPlansByTier`: groups plans correctly
- `formatPlanNumber`: locale-aware formatting

## Implementation Order

1. Install ts-jest: `yarn add -D ts-jest`
2. Create jest.config.node.js and jest.config.web.js
3. Add package.json scripts
4. Write main process tests (12 files) in parallel
5. Write renderer process tests (10 files) in parallel
6. Run full test suite and verify all pass
7. Commit

## Success Criteria

- All 22 new test files pass
- No regressions in existing scripts tests
- `yarn test:node` and `yarn test:web` both pass
- Coverage for tested modules > 80% branch/function/line/statement
