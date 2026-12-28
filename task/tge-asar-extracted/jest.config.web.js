module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/src/renderer'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.web.json' }]
  },
  moduleNameMapper: {
    '^@renderer/(.*)$': '<rootDir>/src/renderer/src/$1',
    '^@shared/(.*)$': '<rootDir>/src/shared/$1'
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'json']
}
