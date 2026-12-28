/**
 * 导入路径指纹一致性探针
 *
 * 复现 BatchImportBrowser.handleCreate 里 per-row 的指纹推导（os 取自 Excel「操作系统」列），
 * 检查 macOS 行拿到的 GPU / CPU / RAM / 分辨率 / 字体是否真的按 macOS 取值，
 * 还是残留了 Windows 特征（Direct3D 串、Windows 字体、Windows 分辨率等）。
 *
 * 运行：node node_modules/jest/bin/jest.js --config .workbuddy/scripts/jest.import-fp.config.js
 */

import fs from 'fs'

import {
  getCreateDeviceByOS,
  generateRandomDeviceNameForOS,
  getRandomResolutionForOS,
  getReasonableHardwareProfile,
  randomFonts,
  getResolutionOptionsForOS
} from '../../src/renderer/src/pages/envs/utils'
import { macosResolutions, resolutions, windowsResolutions } from '../../src/renderer/src/pages/envs/constants'

const N = 400
const OUT = '.workbuddy/new-devices/import-fp-macos.txt'
const lines: string[] = []
const w = (s = ''): void => {
  lines.push(s)
}

const tally = (arr: string[]): Array<[string, number]> => {
  const m = new Map<string, number>()
  arr.forEach((v) => m.set(v, (m.get(v) ?? 0) + 1))
  return [...m.entries()].sort((a, b) => b[1] - a[1])
}

/** 各平台**专属**面板（剔除两侧都有的外接显示器/16:10 档位），用于跨平台错配检测 */
const PC_ONLY = windowsResolutions.filter((r) => !macosResolutions.includes(r))
const MAC_ONLY = macosResolutions.filter((r) => !windowsResolutions.includes(r))

describe('import path fingerprint consistency', () => {
  test('desktop per-row derivation by excel OS column', () => {
    w(`windowsResolutions (${windowsResolutions.length}): ${JSON.stringify(windowsResolutions)}`)
    w(`macosResolutions   (${macosResolutions.length}): ${JSON.stringify(macosResolutions)}`)
    w(`resolutions 并集   (${resolutions.length}): 去重后 = 并集: ${new Set(resolutions).size === resolutions.length}`)
    w(`macOS 选项 === macosResolutions: ${JSON.stringify(getResolutionOptionsForOS('macOS')) === JSON.stringify(macosResolutions)}`)
    w(`Windows 选项 === windowsResolutions: ${JSON.stringify(getResolutionOptionsForOS('Windows')) === JSON.stringify(windowsResolutions)}`)
    w(`Linux 选项 === windowsResolutions: ${JSON.stringify(getResolutionOptionsForOS('Linux')) === JSON.stringify(windowsResolutions)}`)
    w(`未传 OS 时退回并集: ${JSON.stringify(getResolutionOptionsForOS()) === JSON.stringify(resolutions)}`)

    for (const os of ['macOS', 'Windows']) {
      const gpuRender: string[] = []
      const gpuVendor: string[] = []
      const res: string[] = []
      const cpuRam: string[] = []
      const devNames: string[] = []

      for (let i = 0; i < N; i++) {
        const deviceName = generateRandomDeviceNameForOS(os)
        const g = getCreateDeviceByOS(os, undefined)
        const hw = getReasonableHardwareProfile(os, undefined, deviceName)
        devNames.push(deviceName)
        gpuVendor.push(g.glVendor)
        gpuRender.push(g.glRender)
        res.push(getRandomResolutionForOS(os))
        cpuRam.push(`${hw.cpu}C/${hw.ram}G`)
      }

      w(`\n===== os=${os} (n=${N}) =====`)
      w(`deviceName 样本: ${devNames.slice(0, 4).join(' | ')}`)
      w(`glVendor 分布: ${JSON.stringify(tally(gpuVendor))}`)
      w(`glRender top8: ${JSON.stringify(tally(gpuRender).slice(0, 8))}`)
      w(`resolution 分布: ${JSON.stringify(tally(res))}`)
      w(`cpu/ram 分布: ${JSON.stringify(tally(cpuRam))}`)
      w(`fonts[0]: ${randomFonts(undefined, os).slice(0, 120)}`)

      const d3d = gpuRender.filter((r) => r.includes('Direct3D')).length
      const silicon = gpuRender.filter((r) => /Apple M\d/.test(r)).length
      // macOS 行不该出现 PC 专属面板；Windows 行不该出现 Mac 专属面板
      const badResolution = res.filter((r) =>
        (os === 'macOS' ? PC_ONLY : MAC_ONLY).includes(r)
      ).length
      w(`>> Direct3D 命中: ${d3d}/${N}`)
      if (os === 'macOS') w(`>> Apple Silicon 占比: ${((silicon / N) * 100).toFixed(1)}%`)
      w(`>> 跨平台分辨率错配: ${badResolution}/${N}`)
    }

    fs.mkdirSync('.workbuddy/new-devices', { recursive: true })
    fs.writeFileSync(OUT, lines.join('\n') + '\n', 'utf-8')
  })
})
