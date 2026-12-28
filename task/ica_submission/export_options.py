"""Build searchable option snapshots from captured public form resources."""
import csv
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'options'
OUT.mkdir(exist_ok=True)

def load(name):
    return json.loads((ROOT / name).read_text(encoding='utf-8-sig'))

def save(name, data):
    (OUT / name).write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')

labels = load('options_onload.json')['data']['labels']
translations = load('options_translations_zh.json')
source = (ROOT / 'options_source.js').read_text(encoding='utf-8-sig')
sets = dict(labels)
for name, literal in re.findall(r'(\w+Options)=o\((\[.*?\])\)', source):
    quoted = re.sub(r'([{,])(\w+):', r'\1"\2":', literal)
    values = json.loads(quoted)
    for option in values:
        key = option.get('label')
        if key:
            option['labelKey'] = key
            option['label'] = translations.get(key, key)
    sets[name] = values

# Keep raw backend codes: UI country names are mapped to countryIso2 at submission.
sets['nationalityOptions'] = [
    {'value': x['nationalityCode'], 'label': x['nationality']}
    for x in labels['natCountryMappings']
    if x.get('nationalityCode') and x.get('nationality') and x['nationalityCode'] != 'SGP' and len(x['nationalityCode']) <= 3
]
sets['countryOfBirthOptions'] = [
    {'value': x['countryIso2'], 'label': x['countryOfBirth']}
    for x in labels['natCountryMappings'] if x.get('countryOfBirth') and x.get('countryIso2')
]
sets['dialingCodeOptions'] = [
    {'value': x, 'label': '+' + x}
    for x in sorted({str(x.get('dialingCode','')).strip().lstrip('+') for x in labels['natCountryMappings'] if x.get('dialingCode')}, key=lambda x:(len(x),x))
    if x.isdigit() and len(x) < 4
]
form = load('options_form_zh.json')['data']
save('dynamic_questions_zh.json', form)
save('all_options.json', sets)
index = []
for name, values in sets.items():
    save(name + '.json', values)
    columns = list(dict.fromkeys(k for row in values for k in row))
    with (OUT / (name + '.csv')).open('w', encoding='utf-8-sig', newline='') as stream:
        writer = csv.DictWriter(stream, fieldnames=columns)
        writer.writeheader()
        writer.writerows(values)
    index.append({'name':name,'count':len(values),'json':name+'.json','csv':name+'.csv'})
save('index.json', index)
assert len(sets['hotels']) == len(labels['hotels'])
assert len(sets['cities']) == len(labels['cities'])
assert all(isinstance(row,dict) for values in sets.values() for row in values)
print(json.dumps(index, ensure_ascii=True, indent=2))
