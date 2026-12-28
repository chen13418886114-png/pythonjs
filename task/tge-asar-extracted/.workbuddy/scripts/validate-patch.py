import json, re, collections

SRC = r'D:\ant\tgebrowser-client\src\shared\device-data.json'
BAK = r'D:\ant\tgebrowser-client\.workbuddy\new-devices\device-data.json.bak'

new = json.load(open(SRC, encoding='utf-8'))
old = json.load(open(BAK, encoding='utf-8'))
print('entries: %d -> %d' % (len(old), len(new)))

# 1. id / name / key 完整性
ids = [e['id'] for e in new]
print('dup ids:', [k for k, v in collections.Counter(ids).items() if v > 1])
std_bad = [e for e in new if sorted(e.keys()) != ['id', 'name', 'os', 'platform', 'resolution', 'ua_model', 'ua_resolution']]
print('key-shape anomalies:', len(std_bad))

# 2. 只有 android 新增
added = [e for e in new if e not in old]
print('added:', len(added), 'all os=3:', all(e['os'] == 3 for e in added),
      'all platform ok:', all(e['platform'] == 'Linux armv8l' for e in added))

# 3. 分辨率格式
rx = re.compile(r'^\d{3,5}x\d{3,5}$')
rxp = re.compile(r'^\d{3,5}\*\d{3,5}$')
bad_res = [(e['id'], e['name'], e['resolution']) for e in new if e['os'] == 3 and not rx.match(str(e['resolution']))]
bad_ures = [(e['id'], e['name'], e['ua_resolution']) for e in new if e['os'] == 3 and not rxp.match(str(e['ua_resolution'] or ''))]
print('bad resolution:', bad_res[:10], 'bad ua_resolution:', bad_ures[:10])

# 4. name 唯一性
dupname = [k for k, v in collections.Counter(e['name'] for e in new).items() if v > 1]
print('duplicate names in whole file:', dupname)

# 5. 新条目 DPR 自洽性 (物理/视口 应接近整数或 .25/.5/.75)
def pr(s, sep):
    a, b = [int(x) for x in str(s).replace('*', 'x').split('x')]
    return min(a, b), max(a, b)
bad = []
for e in added:
    pw, ph = pr(e['ua_resolution'], '*')
    vw, vh = pr(e['resolution'], 'x')
    r = pw / vw
    if abs(r - round(r * 4) / 4) > 0.02 or not (1.3 <= r <= 4.2):
        bad.append((e['name'], e['resolution'], e['ua_resolution'], round(r, 2)))
print('dpr-inconsistent added:', len(bad))
for b in bad[:20]:
    print('   ', b)

# 6. 敏感品牌新增 ua_model 形态
susp = [(e['name'], e['ua_model']) for e in added if not re.match(r'^[A-Za-z0-9_\-+./ ]{3,20}$', str(e['ua_model']))]
print('suspicious ua_model:', susp[:10])

# 7. 改动条目总览
changed = []
for a, b in zip(old, new[:len(old)]):
    if a != b:
        changed.append((b['id'], a['name'], '->', b['name'], a['ua_model'], '->', b['ua_model']))
print('changed (in-place) count:', len(changed))
