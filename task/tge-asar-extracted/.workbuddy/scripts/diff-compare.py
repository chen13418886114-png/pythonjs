#!/usr/bin/env python3
import json, sys

def load(p):
    return json.load(open(p, encoding='utf-8'))

before = load(sys.argv[1])
after = load(sys.argv[2])
OS = ['Windows', 'macOS', 'Linux', 'Android', 'iOS']
CRIT = ['userAgent','kernel','platformVersion','fonts','glVendor','glRender','gpuVendor','gpuArch','cpu','ram','deviceName','macAddress','mobileDeviceName','resolution','seed']

L = []
def line(s=''): L.append(s)

line('# 指纹 修改前 vs 修改后 对比报告')
line()
line(f"- 抽样量 S={after.get('S')} / OS（每 OS 纯随机，os·version·kernel 全随机，不传自定义字段）")
line(f"- 修改后生成时间: {after.get('generatedAt')}")
line(f"- 修改前生成时间: {before.get('generatedAt')}")
line()

line('## 1. 字段多样性 distinct 值（修改前 → 修改后）')
line()
line('| OS | ' + ' | '.join(CRIT) + ' |')
line('|' + '---|'*(len(CRIT)+1))
for os in OS:
    bf = before['fieldDistinct'].get(os, {})
    af = after['fieldDistinct'].get(os, {})
    cells = []
    for k in CRIT:
        b = bf.get(k, '—'); a = af.get(k, '—')
        if b == a: cells.append(f'{a}')
        else: cells.append(f'{b} → {a}')
    line(f'| {os} | ' + ' | '.join(cells) + ' |')
line()
line('> 说明：仅显示变化（→）。未变化只列单值。桌面 resolution/window/dpr 为既有塌缩（非本轮引入），见第 3 节。')
line()

line('## 2. OS↔GPU 一致性（glVendor 分布）')
line()
for os in OS:
    bg = before['glVendorDist'].get(os, {})
    ag = after['glVendorDist'].get(os, {})
    bstr = ', '.join(f'{k}={v}' for k,v in sorted(bg.items(), key=lambda x:-x[1]))
    astr = ', '.join(f'{k}={v}' for k,v in sorted(ag.items(), key=lambda x:-x[1]))
    changed = bstr != astr
    line(f'- **{os}**: ' + (f'`{bstr}` → `{astr}`' if changed else f'`{astr}`'))
line()

line('## 3. iOS 版本自洽（UA 版本 vs platformVersion）')
line()
bi = before.get('iosMismatch', 0); ai = after.get('iosMismatch', 0)
line(f'- 修改前 iOS 版本不一致数: **{bi}** / {len(before.get('iosVersion', []))} 样本')
line(f'- 修改后 iOS 版本不一致数: **{ai}** / {len(after.get('iosVersion', []))} 样本')
line()

line('## 4. 移动 机型↔分辨率 一致性')
line()
for os in ['Android','iOS']:
    bm = before.get('mobileModelRes',{}).get(os+'#meta',{})
    am = after.get('mobileModelRes',{}).get(os+'#meta',{})
    line(f'- **{os}**: 机型数 前={bm.get('models','?')} 后={am.get('models','?')}；机型对应多分辨率(不一致)数 前={bm.get('inconsistentModels','?')} 后={am.get('inconsistentModels','?')}')
line()

line('## 5. 关键场景（修改前 → 修改后）')
line()
def scen(name, key):
    b = before.get('scenarios',{}).get(key,{})
    a = after.get('scenarios',{}).get(key,{})
    def pick(fp, fields):
        return {f: fp.get(f) for f in fields}
    fields = ['os','platformVersion','kernel','glVendor','gpuVendor','glRender','mobileDeviceName','resolution','userAgent']
    bs = pick(b, fields); as_ = pick(a, fields)
    line(f'### {name}')
    line(f'- 修改前: `{json.dumps(bs, ensure_ascii=False)}`')
    line(f'- 修改后: `{json.dumps(as_, ensure_ascii=False)}`')
    line()
scen('iOS 自定义 UA (版本 18)', 'iosCustomUAv18')
scen('Android 自定义分辨率 1200x2600', 'androidCustomRes')
scen('导入 mac UA（不传 os）', 'importMacUA')
scen('Windows 部分自定义（UA + gpuVendor=NVIDIA）', 'partialCustomWin')

line('## 6. 结论')
line()
# 自动结论
diverse_ok = all(
    before['fieldDistinct'].get(os,{}).get(k) == after['fieldDistinct'].get(os,{}).get(k)
    for os in OS for k in CRIT if k in ('fonts','deviceName','seed','macAddress','userAgent','kernel')
)
line(f'- 多样性：修改前/后 关键多样性字段（UA/fonts/deviceName/seed/macAddress/kernel）distinct 值 ' + ('完全一致，未受损 ✓' if diverse_ok else '有变化（见上表）'))
line(f'- iOS 版本自洽：{bi} → {ai}（修复 {"✓" if ai==0 else "仍有 "+str(ai)}）' if bi>0 else f'- iOS 版本修改前后均自洽（{ai}）')
line(f'- GPU 一致性：见第 2 节分布变化')
line()
open(sys.argv[3], 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('REPORT=' + sys.argv[3])
print('\n'.join(L))
