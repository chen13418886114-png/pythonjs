# -*- coding: utf-8 -*-
"""
给 renderer 的 getRandomMobileDeviceForOS 调用点补传「当前行的 platformVersion」。

以此把机型池收窄到「真实支持该版本」的子集（判据见 @shared/mobile-version）。
每处替换要求唯一命中，否则整体中止（不做部分写入）。
"""
import io
import sys
import os

ROOT = 'D:/ant/tgebrowser-client'


def patch(path, repls):
    full = os.path.join(ROOT, path)
    s = io.open(full, encoding='utf-8', newline='').read()
    NL = '\r\n' if '\r\n' in s else '\n'
    print('--- %s (EOL=%r) ---' % (path, NL))
    for desc, old, new in repls:
        old = old.replace('\n', NL)
        new = new.replace('\n', NL)
        n = s.count(old)
        if n != 1:
            print('  ERROR: %-28s -> %d hits (expect 1), abort' % (desc, n))
            sys.exit(1)
        s = s.replace(old, new)
        print('  patched %-28s ok' % desc)
    io.open(full, 'w', encoding='utf-8', newline='').write(s)
    print('  written %s' % path)


# BatchImportBrowser：弹窗内联动 4 处 + 导入逐行 1 处（逐行那处需重排，单独处理）
patch('src/renderer/src/pages/envs/create/BatchImportBrowser.tsx', [
    (
        'randomize deviceName',
        """          const randomDevice = getRandomMobileDeviceForOS(os_fp)
          if (randomDevice) {
            newData.mobileDevice = randomDevice
            newData.deviceName = {""",
        """          const randomDevice = getRandomMobileDeviceForOS(os_fp, newData.platformVersion)
          if (randomDevice) {
            newData.mobileDevice = randomDevice
            newData.deviceName = {"""
    ),
    (
        'randomize mobileDevice',
        """          const randomDevice = getRandomMobileDeviceForOS(os_fp)
          if (randomDevice) {
            newData.mobileDevice = randomDevice
            newData.resolution = {""",
        """          const randomDevice = getRandomMobileDeviceForOS(os_fp, newData.platformVersion)
          if (randomDevice) {
            newData.mobileDevice = randomDevice
            newData.resolution = {"""
    ),
    (
        'handleOSChange',
        "          mobileDevice = getRandomMobileDeviceForOS(osName)\n",
        "          mobileDevice = getRandomMobileDeviceForOS(osName, version)\n"
    ),
    (
        'os selector onChange',
        "                            selectedMobileDevice = getRandomMobileDeviceForOS(osName)\n",
        "                            selectedMobileDevice = getRandomMobileDeviceForOS(osName, defaultVersion)\n"
    ),
])

print('OK')
