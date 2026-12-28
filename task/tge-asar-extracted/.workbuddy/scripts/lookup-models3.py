import json, re

IDX = r'D:\ant\tgebrowser-client\.workbuddy\mm\index.json'
OUT = r'D:\ant\tgebrowser-client\.workbuddy\mm\lookup3.txt'
recs = json.load(open(IDX, encoding='utf-8'))

QUERIES = [
    (r'POCO (F[3-8]|X[3-7])', r'^xiaomi'),
    (r'Reno ?1[0-4]', r'^oppo'),
    (r'(红魔 1[0-9]|Z[78]0)', r'^nubia'),
    (r'realme GT ?[5-8]', r'^realme'),
    (r'(Mate ?70|nova ?1[3-4])', r'^huawei'),
    (r'(Galaxy S2[456]|SM-S9[24])', r'^samsung'),
    (r'(iQOO 1[0-9]|iQOO Neo ?1[0-9])', r'^vivo'),
    (r'(S1[89]|S20|X3[0-9]{2}|X ?Fold)', r'^vivo'),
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
        lines.append('  %-42s | %-28s | code=%s | %s' % ((x['device'] or '')[:42], (x['label'] or '')[:28], x['code'], x['file']))
    lines.append('')

open(OUT, 'w', encoding='utf-8').write('\n'.join(lines))
print('wrote', OUT, len(lines), 'lines')
