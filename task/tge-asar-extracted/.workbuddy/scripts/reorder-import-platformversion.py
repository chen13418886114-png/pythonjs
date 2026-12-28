# -*- coding: utf-8 -*-
"""
BatchImportBrowser：把「platformVersion 计算」整段上移到「机型抽取」之前，
并让导入逐行的机型抽取按该行的 platformVersion 收窄。

原因：原顺序是「先抽机型（getRandomMobileDeviceForOS）→ 再算 platformVersion」，
机型池拿不到版本、无法过滤，于是产出「Android 15 + Xiaomi MI 5」这类组合。
"""
import io
import sys

p = 'D:/ant/tgebrowser-client/src/renderer/src/pages/envs/create/BatchImportBrowser.tsx'
s = io.open(p, encoding='utf-8', newline='').read()

A_START = '        // 获取 platformVersion'
A_END = "        if (userAgentStr === '') {"
TARGET = '        // 判断是否为移动端系统'

for name, a in (('A_START', A_START), ('A_END', A_END), ('TARGET', TARGET)):
    c = s.count(a)
    if c != 1:
        print('ERROR: %s -> %d hits (expect 1) -- abort' % (name, c))
        sys.exit(1)

i0 = s.index(A_START)
i1 = s.index(A_END)
if i1 <= i0:
    print('ERROR: anchor order wrong (%d >= %d)' % (i0, i1))
    sys.exit(1)

block = s[i0:i1]
print('moving %d chars' % len(block))
print('  head:', repr(block[:100]))
print('  tail:', repr(block[-100:]))

s = s[:i0] + s[i1:]
j = s.index(TARGET)
s = s[:j] + block + s[j:]
print('reordered: platformVersion block now before device pick')

# 逐行机型抽取补传 platformVersion
OLD = '          selectedMobileDevice = getRandomMobileDeviceForOS(os_fp)\n'
NEW = '          selectedMobileDevice = getRandomMobileDeviceForOS(os_fp, platformVersion)\n'
c = s.count(OLD)
if c != 1:
    print('ERROR: per-row device pick -> %d hits (expect 1) -- abort' % c)
    sys.exit(1)
s = s.replace(OLD, NEW)
print('patched per-row device pick')

io.open(p, 'w', encoding='utf-8', newline='').write(s)
print('written %s (%d chars)' % (p, len(s)))
