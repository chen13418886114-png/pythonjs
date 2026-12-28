import json, collections, re

p = r'D:\ant\tgebrowser-client\src\shared\device-data.json'
d = json.load(open(p, encoding='utf-8'))

def parse_res(s):
    if not s: return None
    m = re.match(r'^\s*(\d+)\s*[*x×]\s*(\d+)\s*$', str(s))
    if not m: return None
    a, b = int(m.group(1)), int(m.group(2))
    # normalise to (short, long)
    return (min(a, b), max(a, b))

ratios = collections.Counter()
phys_map = collections.defaultdict(collections.Counter)
bad = 0
for e in d:
    if e['os'] != 3: continue
    ph = parse_res(e['ua_resolution'])
    vp = parse_res(e['resolution'])
    if not ph or not vp:
        bad += 1; continue
    r = ph[0] / vp[0] if vp[0] else 0
    # snap to nearest quarter
    q = round(r * 4) / 4
    ratios[q] += 1
    if abs(r - q) < 0.02:
        phys_map[ph][q] += 1

print('unparseable:', bad)
print('ratio distribution (snapped to quarter):')
for k, v in sorted(ratios.items()):
    print('  %.2f -> %d' % (k, v))
print()
print('most common (phys -> dpr):')
for ph, c in sorted(phys_map.items(), key=lambda x: -sum(x[1].values()))[:40]:
    d0 = c.most_common(3)
    print('  %dx%d -> %s' % (ph[0], ph[1], d0))
