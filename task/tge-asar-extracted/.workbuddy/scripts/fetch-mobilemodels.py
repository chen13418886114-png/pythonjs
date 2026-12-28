import os, urllib.request, sys

OUT = r'D:\ant\tgebrowser-client\.workbuddy\mm'
os.makedirs(OUT, exist_ok=True)

BRANDS = [
    'xiaomi.md', 'xiaomi_cn.md', 'xiaomi_en.md',
    'vivo_cn.md', 'vivo_global_en.md',
    'oppo_cn.md', 'oppo_global_en.md',
    'honor_cn.md', 'honor_global_en.md',
    'huawei_cn.md', 'huawei_global_en.md',
    'samsung_cn.md', 'samsung_global_en.md',
    'oneplus.md', 'oneplus_en.md',
    'realme_cn.md', 'realme_global_en.md',
    'nubia.md', 'blackshark.md', 'meizu.md', 'meizu_en.md',
    'asus_cn.md', 'asus_en.md', 'zte_cn.md', 'google.md', 'nothing.md',
    'sony.md', 'sony_cn.md', 'motorola_cn.md',
]
BASE = 'https://raw.githubusercontent.com/gatieme/MobileModels/master/brands/'
ok, fail = [], []
for b in BRANDS:
    dst = os.path.join(OUT, b)
    if os.path.exists(dst) and os.path.getsize(dst) > 200:
        ok.append((b, os.path.getsize(dst), 'cached')); continue
    try:
        with urllib.request.urlopen(BASE + b, timeout=30) as r:
            data = r.read()
        open(dst, 'wb').write(data)
        ok.append((b, len(data), 'downloaded'))
    except Exception as e:
        fail.append((b, str(e)[:100]))

for b, n, how in ok:
    print('OK  %-24s %8d  %s' % (b, n, how))
print('--- failures ---')
for b, e in fail:
    print('FAIL', b, e)
