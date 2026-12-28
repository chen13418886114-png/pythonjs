module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/scripts'],
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: [
    'scripts/**/*.js',
    '!scripts/**/*.test.js',
    '!scripts/**/index.js',
    '!scripts/copy-native.js',
    '!scripts/generate-dmg-background.js',
    '!scripts/migrate-inline-styles.js',
    '!scripts/scan-px-values.js',
    '!scripts/test-hooks.js'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
}
