# -*- coding: utf-8 -*-
"""设备库现状盘点：品牌分布、分辨率比、重点品牌区间的已有/缺失（只读）"""
import json, collections, re

P = r"D:\ant\tgebrowser-client\src\shared\device-data.json"
d = json.load(open(P, encoding="utf-8"))
out = []
def w(s=""): out.append(str(s))

# 1. 品牌分布
brands = collections.Counter(x["name"].split(" ")[0] for x in d if x["os"] == 3)
w("=== Android 品牌分布（全部 %d 条）===" % sum(brands.values()))
for b, c in brands.most_common():
    w(f"{b:16s} {c}")

# 2. 分辨率比（physical/viewport 的宽高比）
def phys(x):
    m = re.match(r"(\d+)\*(\d+)", x.get("ua_resolution") or "")
    return (int(m.group(1)), int(m.group(2))) if m else None
def vp(x):
    m = re.match(r"(\d+)x(\d+)", x.get("resolution") or "")
    return (int(m.group(1)), int(m.group(2))) if m else None
ratios = collections.Counter()
for x in d:
    p, v = phys(x), vp(x)
    if p and v and v[0]:
        ratios[round(p[0] / v[0], 2)] += 1
w("\n=== physical/viewport 宽度比分布 ===")
for r, c in ratios.most_common(12):
    w(f"  {r}: {c}")

# 3. 重点品牌已有机型（看命名/ua_model 约定）
focus = ["Xiaomi", "Redmi", "vivo", "iQOO", "OPPO", "OnePlus", "POCO", "realme",
         "Motorola", "Honor", "Huawei", "ZTE", "Asus", "nubia", "Meizu", "Nothing", "Samsung", "Google"]
w("\n=== 重点品牌条目明细 ===")
for b in focus:
    xs = [x for x in d if x["os"] == 3 and x["name"].split(" ")[0] == b]
    w(f"\n--- {b} ({len(xs)}) ---")
    for x in sorted(xs, key=lambda y: y["id"]):
        w(f'  id={x["id"]:<5} name={x["name"]:<38} ua_model={str(x["ua_model"]):<18} res={x["resolution"]:<10} ua_res={x["ua_resolution"]}')

# 4. id 空缺段（可用于插入新设备）
ids = sorted(x["id"] for x in d)
w("\n=== id 使用情况 ===")
w(f"  min={ids[0]} max={ids[-1]} count={len(ids)}")
w(f"  ios ids: {sorted(x['id'] for x in d if x['os']==4)}")
used = set(ids)
free = [i for i in range(0, max(ids) + 1) if i not in used]
w(f"  0..{max(ids)} 未占用 id 数={len(free)}  前 40 个: {free[:40]}")

open(r"D:\ant\tgebrowser-client\.workbuddy\device-inventory.txt", "w", encoding="utf-8").write("\n".join(out))
print("lines:", len(out))
