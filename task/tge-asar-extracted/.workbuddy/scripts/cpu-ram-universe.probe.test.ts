/**
 * 探针：打印真实硬件池的 cpu/ram 取值宇宙（用于把 UI 下拉字面量对齐到池）。
 * 运行：node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.probe.config.js
 */
import { getHardwareProfilesForOS } from '../../src/shared/hardware-profile'

const ALL_OS = ['Windows', 'macOS', 'Linux', 'Android', 'iOS'] as const
const uniqSorted = (ns: number[]): number[] => [...new Set(ns)].sort((a, b) => a - b)

test('print cpu/ram universe', () => {
  const perOS: Record<string, { cpu: number[]; ram: number[] }> = {}
  let unionCpu = new Set<number>()
  let unionRam = new Set<number>()
  for (const os of ALL_OS) {
    const profiles = getHardwareProfilesForOS(os)
    const cpu = uniqSorted(profiles.map((p) => p.cpu))
    const ram = uniqSorted(profiles.map((p) => p.ram))
    perOS[os] = { cpu, ram }
    cpu.forEach((c) => unionCpu.add(c))
    ram.forEach((r) => unionRam.add(r))
  }
  const uCpu = uniqSorted([...unionCpu])
  const uRam = uniqSorted([...unionRam])
  // eslint-disable-next-line no-console
  console.log('PER_OS=' + JSON.stringify(perOS, null, 2))
  // eslint-disable-next-line no-console
  console.log('UNION_CPU=' + JSON.stringify(uCpu))
  // eslint-disable-next-line no-console
  console.log('UNION_RAM=' + JSON.stringify(uRam))
  expect(uCpu.length).toBeGreaterThan(0)
  expect(uRam.length).toBeGreaterThan(0)
})
