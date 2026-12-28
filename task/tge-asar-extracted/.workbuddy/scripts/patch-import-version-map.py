"""BatchImportBrowser.tsx：把导入的「系统版本」解析统一到 versionOptions.ts

1. 删除逐行循环里的 versionMaps 字面量 + 局部 getPlatformVersion 函数
   （它对 Linux 无键、macOS 值是 26.0.0/15.0.0/14.1.1，与下拉不一致）
2. 用 resolvePlatformVersionFromLabel / getDefaultPlatformVersion 替代
3. 落库 os 改用 os_fp（原先恒 'Windows'，与整套指纹不同源）
4. platformVersion 兜底改为按 OS 取默认值（原先恒 '15.0.0'）

要求每处替换唯一命中，否则整体不落盘。
"""
import io
import sys

PATH = 'src/renderer/src/pages/envs/create/BatchImportBrowser.tsx'

src = io.open(PATH, encoding='utf-8', newline='').read()
orig = src


def replace_once(text, old, new, label):
    count = text.count(old)
    if count != 1:
        print('FAIL [%s] 命中 %d 次（要求 1 次）' % (label, count))
        sys.exit(1)
    print('OK   [%s]' % label)
    return text.replace(old, new, 1)


# ---------- 1. 删掉 versionMaps 与局部 getPlatformVersion ----------
start_marker = '        // 获取 platformVersion\n        const versionMaps'
end_marker = '        let platformVersion: string | undefined\n'
i = src.find(start_marker)
j = src.find(end_marker)
if i < 0 or j < 0 or j <= i:
    print('FAIL [删除 versionMaps 块] 定位失败 i=%d j=%d' % (i, j))
    sys.exit(1)

new_block = '''        // 解析本行的 platformVersion（映射统一在 versionOptions.ts）：
        //   - 该行填了「系统版本」→ 解析（识别 '11' / 'Windows 11' / '15.0.0' 三种写法）
        //   - 该行未填「操作系统」→ 沿用表单当前值
        //   - 其余 → 该 OS 的默认版本
        // 原实现在这里内联了一份 versionMaps：没有 Linux 键（Linux 行拿不到版本），
        // 且 macOS 用 26.0.0/15.0.0/14.1.1，与详情页下拉的 26.1/15.7.6/14.7.2 对不上。
        let platformVersion: string | undefined
'''
src = src[:i] + new_block + src[j + len(end_marker):]
print('OK   [删除 versionMaps 块]')

# ---------- 2. 替换 platformVersion 的解析分支 ----------
old_resolve = '''        if (excelOsVersion) {
          platformVersion = getPlatformVersion(os_fp, excelOsVersion)
        } else if (!excelOs && fingerprintData.platformVersion) {
          platformVersion = fingerprintData.platformVersion
        } else {
          platformVersion = getPlatformVersion(os_fp, undefined)
        }
'''
new_resolve = '''        if (excelOsVersion) {
          platformVersion = resolvePlatformVersionFromLabel(os_fp, excelOsVersion)
        } else if (!excelOs && fingerprintData.platformVersion) {
          platformVersion = fingerprintData.platformVersion
        }
        if (!platformVersion) {
          platformVersion = getDefaultPlatformVersion(os_fp)
        }
'''
src = replace_once(src, old_resolve, new_resolve, 'platformVersion 解析分支')

# ---------- 3. 落库 os 与 platformVersion 兜底 ----------
old_store = """            os: item['操作系统'] || 'Windows',
            platformVersion: platformVersion || '15.0.0',"""
new_store = """            // os 必须与按 os_fp 生成的整套指纹一致：
            // 「操作系统」列留空时 os_fp 取的是表单当前 os，这里再兜 'Windows' 会让
            // 指纹是 macOS/Android 而 os 写 Windows。
            os: os_fp,
            platformVersion: platformVersion || getDefaultPlatformVersion(os_fp) || '15.0.0',"""
src = replace_once(src, old_store, new_store, '落库 os / platformVersion')

# ---------- 4. 更新导入 ----------
old_import = "import { ANDROID_VERSION_OPTIONS, IOS_VERSION_OPTIONS } from '../versionOptions'"
new_import = """import {
  ANDROID_VERSION_OPTIONS,
  IOS_VERSION_OPTIONS,
  getDefaultPlatformVersion,
  resolvePlatformVersionFromLabel
} from '../versionOptions'"""
src = replace_once(src, old_import, new_import, 'versionOptions 导入')

assert src != orig
io.open(PATH, 'w', encoding='utf-8', newline='').write(src)
print('written', PATH)
