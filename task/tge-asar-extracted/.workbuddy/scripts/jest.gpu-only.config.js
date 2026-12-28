module.exports = {
  testEnvironment: 'node',
  rootDir: 'D:/ant/tgebrowser-client',
  roots: ['<rootDir>/.workbuddy/scripts'],
  testMatch: [
    '**/gpu-pairing-probe.test.ts',
    '**/gpu-profile.probe.test.ts',
    '**/mobile-version-pool.probe.test.ts'
  ],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.node.json', isolatedModules: true }]
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'json']
}
