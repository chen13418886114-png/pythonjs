import json, re

IDX = r'D:\ant\tgebrowser-client\.workbuddy\mm\index.json'
OUT = r'D:\ant\tgebrowser-client\.workbuddy\mm\lookup2.txt'
recs = json.load(open(IDX, encoding='utf-8'))

QUERIES = [
    (r'(Find X[3-9]|Find N[2-5]|Reno 1[0-4])', r'^oppo'),
    (r'(Magic[45678]|Magic V[2-5]|荣耀 [1-3]00)', r'^honor'),
    (r'(Mate [567]0|P[56]0|Pura [78]0|nova 1[123]|Mate X[2356])', r'^huawei'),
    (r'(Z[567]0|RedMagic|红魔 [6789])', r'^nubia|^blackshark'),
    (r'(realme GT|GT [257]|GT NEO)', r'^realme'),
    (r'^ZTE|Axon', r'^zte'),
    (r'(小米 1[1234]|小米 15|小米 17|MIX)', r'^xiaomi'),
    (r'(vivo X[6789]|vivo X1[0-9]{2}|vivo X2[0-9]{2}|vivo X3[0-9]{2}|X Fold|vivo S1[6-9]|vivo S20)', r'^vivo'),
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
        lines.append('  %-40s | %-26s | code=%s' % ((x['device'] or '')[:40], (x['label'] or '')[:26], x['code']))
    lines.append('')

open(OUT, 'w', encoding='utf-8').write('\n'.join(lines))
print('wrote', OUT, len(lines), 'lines')
