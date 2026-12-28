import os, re, json, io

DIR = r'D:\ant\tgebrowser-client\.workbuddy\mm'
OUT = r'D:\ant\tgebrowser-client\.workbuddy\mm\index.json'

head_re = re.compile(r'^\*\*(?:\[`([^`]+)`\]\s*)?(.+?)(?:\s*\(`([^`]*)`\))?\s*:\*\*\s*$')
code_re = re.compile(r'^`([^`]+)`\s*[:：]\s*(.*)$')

records = []   # {brand_file, group_code, device, name, code}
for fn in sorted(os.listdir(DIR)):
    if not fn.endswith('.md'):
        continue
    path = os.path.join(DIR, fn)
    lines = io.open(path, encoding='utf-8', errors='replace').read().splitlines()
    cur_device = None
    cur_group = None
    for ln in lines:
        ln = ln.rstrip()
        m = head_re.match(ln.strip())
        if m:
            cur_group = m.group(1)
            dev = m.group(2).strip()
            if not m.group(3):
                # heading without a code -> strip a trailing (xxx) group if present
                dev = re.sub(r'\s*\([^)]*\)\s*$', '', dev).strip()
            cur_device = dev
            continue
        m2 = code_re.match(ln.strip())
        if m2:
            code = m2.group(1).strip()
            label = m2.group(2).strip()
            if not code or len(code) < 3:
                continue
            records.append({'file': fn, 'group': cur_group, 'device': cur_device,
                            'label': label, 'code': code})

print('parsed records:', len(records))
json.dump(records, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('wrote', OUT)
