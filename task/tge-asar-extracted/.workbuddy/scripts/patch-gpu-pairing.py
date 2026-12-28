# -*- coding: utf-8 -*-
"""把 renderer 侧能拿到机型的 GPU 抽样点补传 deviceName（字节级替换，保持行尾不变）"""
import os
import sys

BASE = r'D:\ant\tgebrowser-client'

# 顺序调整：GPU 抽样必须发生在机型确定之后
REORDER_OLD = """    const newRandomDevice = getCreateDeviceByOS(currentValues.os || 'Windows')
    const nextMobileDevice =
      currentValues.os === 'Android' || currentValues.os === 'iOS'
        ? currentValues.mobileDevice || getRandomMobileDeviceForOS(currentValues.os)
        : undefined"""

REORDER_NEW = """    const nextMobileDevice =
      currentValues.os === 'Android' || currentValues.os === 'iOS'
        ? currentValues.mobileDevice || getRandomMobileDeviceForOS(currentValues.os)
        : undefined
    // GPU 需在机型确定之后抽样：Android 会按机型收窄到该机型真实 SoC 阵营的 GPU
    const newRandomDevice = getCreateDeviceByOS(
      currentValues.os || 'Windows',
      nextMobileDevice?.name
    )"""

EDITS = [
    ('src/renderer/src/pages/envs/create/BatchCreateBrowser.tsx', [
        (
            'const envRandomDevice = getCreateDeviceByOS(os_fp)',
            'const envRandomDevice = getCreateDeviceByOS(os_fp, selectedMobileDevice?.name)',
        ),
    ]),
    ('src/renderer/src/pages/envs/create/BatchImportBrowser.tsx', [
        (
            'const envRandomDevice = getCreateDeviceByOS(os_fp)',
            'const envRandomDevice = getCreateDeviceByOS(os_fp, selectedMobileDevice?.name)',
        ),
        (
            'const osDevice = getCreateDeviceByOS(osName)',
            'const osDevice = getCreateDeviceByOS(osName, selectedMobileDevice?.name)',
        ),
    ]),
    ('src/renderer/src/pages/envs/edit/index.tsx', [
        (REORDER_OLD, REORDER_NEW),
        (
            'const randomDevice = getCreateDeviceByOS(osName)',
            'const randomDevice = getCreateDeviceByOS(osName, mobileDevice?.name)',
        ),
        (
            'const osDevice = getCreateDeviceByOS(osName)',
            'const osDevice = getCreateDeviceByOS(osName, selectedMobileDevice?.name)',
        ),
    ]),
    ('src/renderer/src/pages/envs/create/index.tsx', [
        (REORDER_OLD, REORDER_NEW),
        (
            'const randomDevice = getCreateDeviceByOS(osName)',
            'const randomDevice = getCreateDeviceByOS(osName, mobileDevice?.name)',
        ),
        (
            'const osDevice = getCreateDeviceByOS(osName)',
            'const osDevice = getCreateDeviceByOS(osName, selectedMobileDevice?.name)',
        ),
    ]),
]

for rel, pairs in EDITS:
    path = os.path.join(BASE, rel)
    with open(path, 'rb') as fh:
        data = fh.read()
    for idx, (old, new) in enumerate(pairs):
        ob, nb = old.encode('utf-8'), new.encode('utf-8')
        count = data.count(ob)
        if count != 1:
            print(f'ABORT {rel} #edit{idx} 命中 {count} 次（要求 1 次）：{old[:60]!r}')
            sys.exit(1)
        data = data.replace(ob, nb)
    with open(path, 'wb') as fh:
        fh.write(data)
    print(f'OK {rel} ({len(pairs)} 处)')

print('DONE')
