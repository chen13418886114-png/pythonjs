describe('getOSDisplayLabel', () => {
  let getOSDisplayLabel

  beforeAll(async () => {
    ;({ getOSDisplayLabel } = await import('../../src/renderer/src/pages/envs/osVersionLabel.js'))
  })

  it('maps Linux 6.2.0 to Linux ALL', () => {
    expect(getOSDisplayLabel('Linux', '6.2.0')).toBe('Linux ALL')
  })

  it('maps common OS versions to friendly labels', () => {
    expect(getOSDisplayLabel('Windows', '15.0.0')).toBe('Windows 11')
    expect(getOSDisplayLabel('macOS', '14.1.1')).toBe('macOS 14')
    expect(getOSDisplayLabel('Android', '15.0.0')).toBe('Android 15')
    expect(getOSDisplayLabel('iOS', '18.0.0')).toBe('iOS 18')
  })

  it('falls back to the original version when unknown', () => {
    expect(getOSDisplayLabel('Linux', '5.15.0')).toBe('Linux 5.15.0')
  })
})
