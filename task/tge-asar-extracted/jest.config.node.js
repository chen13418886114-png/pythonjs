module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/src/main'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.node.json' }]
  },
  moduleFileExtensions: ['ts', 'js', 'json']
}
