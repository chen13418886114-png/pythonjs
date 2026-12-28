import json, re

IDX = r'D:\ant\tgebrowser-client\.workbuddy\mm\index.json'
OUT = r'D:\ant\tgebrowser-client\.workbuddy\mm\lookup.txt'
recs = json.load(open(IDX, encoding='utf-8'))

# (query regex on device|label, filter on file)
QUERIES = [
    (r'^小米 1[12345]', r'^xiaomi'), (r'^小米 17', r'^xiaomi'),
    (r'^Xiaomi 1[12345]', r'^xiaomi_(en|md)'), (r'^Xiaomi 17', r'^xiaomi_(en|md)'),
    (r'MIX Fold [234]|MIX Flip|MIX 4', r'^xiaomi'),
    (r'K[456789]0', r'^xiaomi'),
    (r'Note 1[12345]|Turbo', r'^xiaomi'),
    (r'^(vivo X[6789]|vivo X1[0-9]{2}|vivo X2[0-9]{2}|vivo X3[0-9]{2}|X Fold|vivo S1[6-9]|vivo S20)', r'^vivo'),
    (r'^(iQOO \d|iQOO Neo)', r'^vivo'),
    (r'^(Find X[3-9]|Find N[2-5]|Reno 1[0-4]|Reno [9])', r'^oppo'),
    (r'^(OnePlus \d|OnePlus Ace|OnePlus Nord)', r'^oneplus'),
    (r'^(realme GT)', r'^realme'),
    (r'^(Magic[45678]|Magic V|Honor [1-3]00)', r'^honor'),
    (r'^(Mate [567]0|P[56]0|Pura [78]0|nova 1[123]|Mate X[35])', r'^huawei'),
    (r'^(Galaxy S2[356]|Galaxy Z Fold[567]|Galaxy Z Flip[567]|Galaxy A5[456])', r'^samsung'),
    (r'^Pixel [89]', r'^google'),
    (r'^(ROG Phone [789]|Zenfone 1[01])', r'^asus'),
    (r'^(Z[56]0|RedMagic)', r'^nubia'),
    (r'^魅族 2[01]|^Meizu 2[01]', r'^meizu'),
]

lines = []
for pat, fpat in QUERIES:
    rp = re.compile(pat, re.I)
    rf = re.compile(fpat, re.I)
    hits = [x for x in recs if rf.search(x['file']) and (rp.search(x['device'] or '') or rp.search(x['label'] or ''))]
    lines.append('===== %s   (file %s)   hits=%d' % (pat, fpat, len(hits)))
    seen = set()
    for x in hits:
        key = (x['device'], x['code'])
        if key in seen:
            continue
        seen.add(key)
        lines.append('  %-34s | %-22s | code=%s' % ((x['device'] or '')[:34], (x['label'] or '')[:22], x['code']))
    lines.append('')

open(OUT, 'w', encoding='utf-8').write('\n'.join(lines))
print('wrote', OUT, len(lines), 'lines')
