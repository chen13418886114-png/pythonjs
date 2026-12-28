# -*- coding: utf-8 -*-
"""
第二批：给 create / BatchCreateBrowser / edit 三页的 getRandomMobileDeviceForOS 调用点
补传「当前行的 platformVersion」，使机型池收窄到真实支持该版本的子集。

各处可用的版本变量（已逐一核对上下文）：
  - handleRandomize 的 case 'deviceName' / 'mobileDevice'  → newData.platformVersion
  - refreshFingerprint                                     → currentValues.platformVersion
  - handleOsChange                                         → version（函数参数）
  - OS 选择器 onChange                                     → defaultVersion（versionMap[osName][0].version）
  - BatchCreateBrowser 批量提交循环                        → fingerprintData.platformVersion
"""
import io
import os
import re
import sys

ROOT = 'D:/ant/tgebrowser-client'


def patch(path, repls):
    full = os.path.join(ROOT, path)
    s = io.open(full, encoding='utf-8', newline='').read()
    print('--- %s' % path)
    for desc, old, new, expect in repls:
        n = s.count(old)
        if n != expect:
            print('  ERROR %-44s %d hits (expect %d) -- abort' % (desc, n, expect))
            sys.exit(1)
        s = s.replace(old, new)
        print('  ok    %-44s %d hit(s)' % (desc, n))
    io.open(full, 'w', encoding='utf-8', newline='').write(s)


def patch_re(path, repls):
    full = os.path.join(ROOT, path)
    s = io.open(full, encoding='utf-8', newline='').read()
    print('--- %s (regex)' % path)
    for desc, pattern, new, expect in repls:
        n = len(re.findall(pattern, s))
        if n != expect:
            print('  ERROR %-44s %d hits (expect %d) -- abort' % (desc, n, expect))
            sys.exit(1)
        s = re.sub(pattern, new, s)
        print('  ok    %-44s %d hit(s)' % (desc, n))
    io.open(full, 'w', encoding='utf-8', newline='').write(s)


# ---------------- create/index.tsx ----------------
patch('src/renderer/src/pages/envs/create/index.tsx', [
    (
        'deviceName/mobileDevice randomize',
        'const randomDevice = getRandomMobileDeviceForOS(os_fp)',
        'const randomDevice = getRandomMobileDeviceForOS(os_fp, newData.platformVersion)',
        2
    ),
    (
        'refreshFingerprint',
        'currentValues.mobileDevice || getRandomMobileDeviceForOS(currentValues.os)',
        'currentValues.mobileDevice ||\n          getRandomMobileDeviceForOS(currentValues.os, currentValues.platformVersion)',
        1
    ),
    (
        'os selector onChange',
        'selectedMobileDevice = getRandomMobileDeviceForOS(osName)',
        'selectedMobileDevice = getRandomMobileDeviceForOS(osName, defaultVersion)',
        1
    ),
])
patch_re('src/renderer/src/pages/envs/create/index.tsx', [
    (
        'handleOsChange (avoid selectedMobileDevice)',
        r'(?<!selected)mobileDevice = getRandomMobileDeviceForOS\(osName\)',
        'mobileDevice = getRandomMobileDeviceForOS(osName, version)',
        1
    ),
])

# ---------------- edit/index.tsx ----------------
patch('src/renderer/src/pages/envs/edit/index.tsx', [
    (
        'deviceName/mobileDevice randomize',
        'const randomDevice = getRandomMobileDeviceForOS(os_fp)',
        'const randomDevice = getRandomMobileDeviceForOS(os_fp, newData.platformVersion)',
        2
    ),
    (
        'refreshFingerprint',
        'currentValues.mobileDevice || getRandomMobileDeviceForOS(currentValues.os)',
        'currentValues.mobileDevice ||\n          getRandomMobileDeviceForOS(currentValues.os, currentValues.platformVersion)',
        1
    ),
    (
        'os selector onChange',
        'selectedMobileDevice = getRandomMobileDeviceForOS(osName)',
        'selectedMobileDevice = getRandomMobileDeviceForOS(osName, defaultVersion)',
        1
    ),
])
patch_re('src/renderer/src/pages/envs/edit/index.tsx', [
    (
        'handleOsChange (avoid selectedMobileDevice)',
        r'(?<!selected)mobileDevice = getRandomMobileDeviceForOS\(osName\)',
        'mobileDevice = getRandomMobileDeviceForOS(osName, version)',
        1
    ),
])

# ---------------- BatchCreateBrowser.tsx ----------------
patch('src/renderer/src/pages/envs/create/BatchCreateBrowser.tsx', [
    (
        'userAgent/deviceName/mobileDevice randomize',
        'const randomDevice = getRandomMobileDeviceForOS(os_fp)',
        'const randomDevice = getRandomMobileDeviceForOS(os_fp, newData.platformVersion)',
        3
    ),
    (
        'batch submit loop',
        'selectedMobileDevice = getRandomMobileDeviceForOS(os_fp)',
        'selectedMobileDevice = getRandomMobileDeviceForOS(os_fp, fingerprintData.platformVersion)',
        1
    ),
    (
        'os selector onChange',
        'selectedMobileDevice = getRandomMobileDeviceForOS(osName)',
        'selectedMobileDevice = getRandomMobileDeviceForOS(osName, defaultVersion)',
        1
    ),
])

print('OK')
