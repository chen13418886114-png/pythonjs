module.exports = {
  testEnvironment: 'node',
  rootDir: 'D:/ant/tgebrowser-client',
  roots: ['<rootDir>/.workbuddy/scripts'],
  testMatch: ['**/ua-random-probe.test.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.node.json', isolatedModules: true }]
  },
  moduleFileExtensions: ['ts', 'js', 'json']
}
