module.exports = {
  testEnvironment: 'node',
  rootDir: 'D:/ant/tgebrowser-client',
  roots: ['<rootDir>/.workbuddy/scripts'],
  testMatch: ['**/regression-partial-customization.probe.test.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.node.json', isolatedModules: true }]
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'json']
}
