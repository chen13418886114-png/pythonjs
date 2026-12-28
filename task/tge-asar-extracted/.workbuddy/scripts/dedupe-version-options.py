"""把 4 个页面里重复定义的「OS → 版本选项」数组统一到 versionOptions.ts

1. 内联的 Windows(2 项) / macOS(7 项) / Linux(1 项) 数组字面量 → 共享常量
2. 切换系统的 versionMap 补上缺失的 Linux 键
   （原实现没有 Linux 键，切到 Linux 时 `versionMap['Linux']?.[0]?.version` 是 undefined，
     表单里的 platformVersion 会被清空）
3. 补 versionOptions 的导入

要求：每处替换前先统计命中数，命中数为 0 的文件直接报错退出，不做静默跳过。
"""
import io
import re
import sys

FILES = [
    'src/renderer/src/pages/envs/create/index.tsx',
    'src/renderer/src/pages/envs/edit/index.tsx',
    'src/renderer/src/pages/envs/create/BatchCreateBrowser.tsx',
    'src/renderer/src/pages/envs/create/BatchImportBrowser.tsx',
]

RE_WIN = re.compile(
    r"\[\s*\{\s*key: '10\.0\.0',\s*label: 'Windows 10',\s*version: '10\.0\.0'\s*\},"
    r"\s*\{\s*key: '15\.0\.0',\s*label: 'Windows 11',\s*version: '15\.0\.0'\s*\}\s*\]"
)
RE_MAC = re.compile(r"\[\s*\{\s*key: '10\.15\.7'[\s\S]{0,900}?version: '26\.1'\s*\}\s*\]")
RE_LIN = re.compile(r"\[\s*\{\s*key: '6\.2\.0',\s*label: 'ALL',\s*version: '6\.2\.0'\s*\}\s*\]")
RE_VM_TAIL = re.compile(r"(iOS: IOS_VERSION_OPTIONS)(,?)(\s*\n(\s*)\})")

IMPORT_OLD = "import { ANDROID_VERSION_OPTIONS, IOS_VERSION_OPTIONS } from '../versionOptions'"
IMPORT_NEW = """import {
  ANDROID_VERSION_OPTIONS,
  IOS_VERSION_OPTIONS,
  LINUX_VERSION_OPTIONS,
  MACOS_VERSION_OPTIONS,
  WINDOWS_VERSION_OPTIONS
} from '../versionOptions'"""

total = 0
for path in FILES:
    src = io.open(path, encoding='utf-8', newline='').read()
    counts = {
        'windows': len(RE_WIN.findall(src)),
        'macos': len(RE_MAC.findall(src)),
        'linux': len(RE_LIN.findall(src)),
        'versionMapTail': len(RE_VM_TAIL.findall(src)),
        'import': src.count(IMPORT_OLD),
    }
    print(path.split('/')[-1], counts)
    if counts['windows'] < 1 or counts['macos'] < 1 or counts['import'] != 1:
        print('  FAIL: 锚点不足，跳过该文件并退出')
        sys.exit(1)

    src = RE_WIN.sub('WINDOWS_VERSION_OPTIONS', src)
    src = RE_MAC.sub('MACOS_VERSION_OPTIONS', src)
    src = RE_LIN.sub('LINUX_VERSION_OPTIONS', src)


    def add_linux(m):
        indent = m.group(4)
        return 'iOS: IOS_VERSION_OPTIONS,\n%sLinux: LINUX_VERSION_OPTIONS\n%s}' % (indent, indent)


    src, n_tail = RE_VM_TAIL.subn(add_linux, src)
    print('  versionMap 补 Linux 键:', n_tail)

    src = src.replace(IMPORT_OLD, IMPORT_NEW, 1)
    io.open(path, 'w', encoding='utf-8', newline='').write(src)
    total += counts['windows'] + counts['macos'] + counts['linux']

print('done, replacements =', total)
