module.exports = {
  testEnvironment: 'node',
  rootDir: 'D:/ant/tgebrowser-client',
  roots: ['<rootDir>/.workbuddy/scripts'],
  testMatch: ['**/import-fp-macos.probe.test.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.web.json', isolatedModules: true }]
  },
  moduleNameMapper: {
    '^@renderer/(.*)$': '<rootDir>/src/renderer/src/$1',
    '^@shared/(.*)$': '<rootDir>/src/shared/$1'
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'json']
}
