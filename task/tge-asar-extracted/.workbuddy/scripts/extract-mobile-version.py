# -*- coding: utf-8 -*-
"""
把「机型 ↔ 系统版本兼容」判据从 src/main/server/ua-data.ts 抽到 src/shared/mobile-version.ts。

背景：同一套判据原先只在 main 侧存在，renderer（界面创建/批量导入/编辑）抽机型时
只按 os 过滤、没有版本约束 —— 实测 Android 15 错配 70.8%、iOS 26 错配 62.5%。

做法：
  1. 从 ua-data.ts 抽出两块（iOS 判据 / Android 判据），写入 shared
  2. ua-data.ts 删掉这两块，改为 import + re-export（对外 API 不变）
  3. shared 追加「兼容池过滤 + 版本收敛」API

幂等：若 shared 已存在则直接报错退出，避免重复执行。
"""
import io
import os
import re
import sys

ROOT = 'D:/ant/tgebrowser-client'
UA = os.path.join(ROOT, 'src/main/server/ua-data.ts')
SHARED = os.path.join(ROOT, 'src/shared/mobile-version.ts')

if os.path.exists(SHARED):
    print('ERROR: %s already exists, abort' % SHARED)
    sys.exit(1)

raw = io.open(UA, encoding='utf-8', newline='').read()
EOL = '\r\n' if '\r\n' in raw else '\n'
lines = raw.split(EOL)
print('ua-data.ts: %d lines, EOL=%r' % (len(lines), EOL))


def idx_of(pred, desc):
    for i, l in enumerate(lines):
        if pred(l):
            return i
    print('ERROR: anchor not found -> %s' % desc)
    sys.exit(1)


# ---------- 定位锚点 ----------
i_ios_start = idx_of(
    lambda l: l.startswith('// ==================== iOS 型号映射'), 'iOS block start')
i_ios_next = idx_of(
    lambda l: l.startswith('// ==================== iOS Mobile Build'), 'iOS Mobile Build header')
i_ios_end = i_ios_next - 2  # 跳过空行，落在 IOS_VERSION_MAP 的 for 循环收尾 '}'

i_and_start = idx_of(
    lambda l: l.startswith('// ==================== 设备型号 → 安卓版本映射'), 'Android block start')
# Android 块一直延伸到 canEmitAndroidVersionAtLeast 的收尾：
# isAndroidVersionSupported / canEmitAndroidVersionAtLeast 同属判据，必须与
# getAndroidVersionRange 一起搬到 shared，否则 shared 里引用不到。
i_ce_fn = idx_of(
    lambda l: l.startswith('export function canEmitAndroidVersionAtLeast'),
    'canEmitAndroidVersionAtLeast definition')
k = i_ce_fn
while k < len(lines) and lines[k].strip() != '}':
    k += 1
i_and_end = k

print('iOS  block: %d..%d' % (i_ios_start + 1, i_ios_end + 1))
print('Android block: %d..%d' % (i_and_start + 1, i_and_end + 1))
print('  iOS  start line   : %r' % lines[i_ios_start][:80])
print('  iOS  end   line   : %r' % lines[i_ios_end][:80])
print('  And  start line   : %r' % lines[i_and_start][:80])
print('  And  end   line   : %r' % lines[i_and_end][:80])

# 断言边界正确
assert lines[i_ios_end].strip() == '}', 'iOS block end should be "}"'
assert lines[i_and_end].strip() == '}', 'Android block end should be "}"'
assert lines[i_and_end + 1].strip() == '', 'expect blank line after Android block'

ios_block = lines[i_ios_start:i_ios_end + 1]
and_block = lines[i_and_start:i_and_end + 1]

# ---------- 在抽出的块里补 export ----------
def add_export(block_lines, fn_name):
    pat = re.compile(r'^function %s\(' % re.escape(fn_name))
    for i, l in enumerate(block_lines):
        if pat.match(l):
            block_lines[i] = 'export ' + l
            return True
    return False


for fn in ('getDeviceBrand', 'matchModelRange', 'getAndroidVersionRange'):
    ok = add_export(and_block, fn)
    print('  exported %-26s %s' % (fn, 'ok' if ok else 'MISSING'))

# 确认两块里没有遗留非导出顶层声明导致 TS 报未使用
for name in ('BRAND_VERSIONS', 'ANDROID_16_WHITELIST'):
    hit = any(l.startswith('const %s' % name) for l in and_block)
    print('  internal table %-22s %s' % (name, 'present' if hit else 'MISSING'))

HEADER = '''/**
 * 移动端「机型 ↔ 系统版本」兼容判据（main / renderer 共享层）
 *
 * 为什么需要共享：
 *   同一套判据原先只存在于 main 侧 `src/main/server/ua-data.ts`，而 renderer
 *   （界面创建 / 批量创建 / 批量导入 / 编辑）抽机型时只按 os 过滤、没有版本约束，
 *   于是产出「Android 15 + Xiaomi MI 5」「iOS 26 + iPhone 6」这类真实世界不存在的组合。
 *   实测错配率：Android 15 → 70.8%（1478/2087），iOS 26 → 62.5%（20/32）。
 *
 * 本模块只承载「数据 + 纯函数」，无副作用、不依赖 Electron / Express，
 * 供两侧共用同一份判据，避免出现第三份副本（此为第 2 次同类漂移，第 1 次是 GPU 池）。
 *
 * main 侧 `ua-data.ts` 从这里 import 并原样 re-export，对外 API 不变。
 */

'''

FOOTER = '''

// ==================== 3. 兼容池过滤与「版本服从机型」收敛 ====================

/** 能产出 >= 该版本的 Android 机型才算「够新」（与 main 侧 androidRandomPool 同判据） */
export const ANDROID_MIN_MAJOR_VERSION = 10

/**
 * 取 platformVersion 的主版本号：'15.0.0' → '15'，'26.1' → '26'。
 * 'ALL' / 空 / undefined → ''（视为不做约束）
 */
export function majorOf(platformVersion?: string | number | null): string {
  return String(platformVersion ?? '')
    .split('.')[0]
    .trim()
}

/**
 * 该机型是否真实支持该平台版本。
 *
 * @param deviceName - 机型名（须与 device-data.json 的 name 逐字一致）
 * @param os - 'Android' / 'iOS'
 * @param platformVersion - 内部 platformVersion（'15.0.0'）或主版本号（'15'）
 */
export function isMobileVersionSupported(
  deviceName: string,
  os: string,
  platformVersion?: string | number | null
): boolean {
  const major = majorOf(platformVersion)
  if (!major || major.toUpperCase() === 'ALL') return true

  if (os === 'iOS') {
    const supported = IOS_VERSION_MAP[deviceName]
    if (!supported) return false
    return supported.some((v) => v.replace('iOS ', '').split('.')[0] === major)
  }

  if (os === 'Android') {
    const n = Number.parseInt(major, 10)
    if (!Number.isInteger(n)) return true
    return isAndroidVersionSupported(deviceName, n)
  }

  return true
}

/**
 * 从机型池中筛出「与 platformVersion 兼容」的子集。
 *
 * - 未提供 platformVersion / 未知 OS / 'ALL' → 原样返回（保持旧调用方行为不变）
 * - 筛完为空 → 回退原池（宁可放宽，也不要让上层取到 undefined）
 */
export function filterCompatibleMobileDevices<T extends { name: string }>(
  devices: T[],
  os: string,
  platformVersion?: string | number | null
): T[] {
  const major = majorOf(platformVersion)
  if (!major || major.toUpperCase() === 'ALL') return devices
  if (os !== 'Android' && os !== 'iOS') return devices

  const compatible = devices.filter((d) => isMobileVersionSupported(d.name, os, platformVersion))
  return compatible.length > 0 ? compatible : devices
}

/**
 * 「版本服从机型」：机型已确定时，把请求的版本收敛到该机型真实支持的主版本。
 *
 * 与 main 侧 `constant.ts` 的 resolveAndroidVersionForDevice / resolveIosVersionForDevice
 * 同语义 —— 那两个函数在「调用方自带 UA」时会被短路（routes/browser.ts:1100），
 * 所以 renderer 侧也必须有同一份收敛，否则 UA 里的版本会和机型矛盾。
 */
export function resolveMobileVersionForDevice(
  deviceName: string,
  os: string,
  requestedMajor: string | number
): string {
  const major = majorOf(requestedMajor)
  const n = Number.parseInt(major, 10)

  if (isMobileVersionSupported(deviceName, os, major)) return major

  if (os === 'Android') {
    const [min, max] = getAndroidVersionRange(deviceName)
    if (!Number.isInteger(n)) return String(max)
    return String(Math.min(Math.max(n, min), max))
  }

  if (os === 'iOS') {
    const supported = (IOS_VERSION_MAP[deviceName] || [])
      .map((v) => Number.parseInt(v.replace('iOS ', '').split('.')[0], 10))
      .filter((v) => Number.isInteger(v))
    if (supported.length === 0) return major
    if (!Number.isInteger(n)) return String(supported[supported.length - 1])
    // 取最接近的被支持版本
    return String(
      supported.reduce((best, v) => (Math.abs(v - n) < Math.abs(best - n) ? v : best), supported[0])
    )
  }

  return major
}
'''

# 统一小节标题（原块自带「iOS 型号映射（紧凑格式）」「设备型号 → 安卓版本映射」标题）
ios_block[0] = '// ==================== 1. iOS 机型 → 支持版本范围 ===================='
and_block[0] = '// ==================== 2. Android 机型 → 支持版本范围 ===================='

shared_lines = (HEADER.rstrip(EOL).split(EOL)
                + ios_block
                + ['', '']
                + and_block
                + FOOTER.rstrip(EOL).split(EOL)
                + [''])

io.open(SHARED, 'w', encoding='utf-8', newline='').write(EOL.join(shared_lines))
print('written %s: %d lines' % (SHARED, len(shared_lines)))

# ---------- 从 ua-data.ts 删除两块（从后往前）----------
del lines[i_and_start:i_and_end + 1]
del lines[i_ios_start:i_ios_end + 1]

# 顶部插入 import + re-export（插到文件头注释块之后，即第 4 行 '*/' 之后）
insert_at = 4
import_block = [
    'import {',
    '  IOS_MINOR_VERSIONS,',
    '  genVersions,',
    '  DEVICE_IOS_RANGES,',
    '  IOS_VERSION_MAP,',
    '  getDeviceBrand,',
    '  getAndroidVersionRange,',
    '  isAndroidVersionSupported,',
    '  canEmitAndroidVersionAtLeast',
    "} from '../../shared/mobile-version'",
    '',
    '// 判据实现已迁至 shared 层（renderer 侧需共用同一份），此处 re-export 保持对外 API 不变',
    'export {',
    '  IOS_MINOR_VERSIONS,',
    '  genVersions,',
    '  DEVICE_IOS_RANGES,',
    '  IOS_VERSION_MAP,',
    '  isAndroidVersionSupported,',
    '  canEmitAndroidVersionAtLeast',
    '}',
]
lines[insert_at:insert_at] = import_block

io.open(UA, 'w', encoding='utf-8', newline='').write(EOL.join(lines))
print('rewritten %s: %d lines' % (UA, len(lines)))
