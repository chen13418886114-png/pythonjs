# -*- coding: utf-8 -*-
"""新机型 vs 既有库 的重叠与冲突分析（只读，输出报告）"""
import json, re, os

BASE = r"D:\ant\tgebrowser-client\.workbuddy"
DEV = r"D:\ant\tgebrowser-client\src\shared\device-data.json"
d = json.load(open(DEV, encoding="utf-8"))
android = [x for x in d if x["os"] == 3]
existing_names = {x["name"] for x in android}
existing_ua = {}
for x in android:
    existing_ua.setdefault(x["ua_model"], []).append(x["name"])

files = ["xiaomi.json", "vivo.json", "oppo.json", "others.json"]
new = []
for f in files:
    p = os.path.join(BASE, "new-devices", f)
    j = json.load(open(p, encoding="utf-8"))
    for x in j["devices"]:
        x["_file"] = f
        new.append(x)

def fullname(x):
    n = x["name"]
    b = x["brand"]
    if n.lower().startswith(b.lower() + " "):
        return n
    return f"{b} {n}"

def phys(x):
    s = str(x.get("ua_resolution", ""))
    s = s.split("/")[0].split("，")[0].strip()
    m = re.match(r"(\d+)\s*[*xX×]\s*(\d+)", s)
    if not m:
        return None
    a, b = int(m.group(1)), int(m.group(2))
    return (a, b) if a <= b else (b, a)   # 统一成 竖屏 (宽<高)

out = []
def w(s=""): out.append(str(s))

w(f"既有安卓条目 = {len(android)}   新增候选 = {len(new)}")
w(f"既有 name 数 = {len(existing_names)}   既有 ua_model 数 = {len(existing_ua)}")

# 1) 名字冲突
w("\n=== A. 名字已存在（重复录入，建议跳过）===")
dupname = []
for x in new:
    fn = fullname(x)
    if fn in existing_names:
        dupname.append((fn, x["ua_model"], x["_file"]))
for r in dupname:
    w(f"  {r[0]:<32} ua_model={r[1]:<16} ({r[2]})")
w(f"  小计 = {len(dupname)}")

# 2) ua_model 冲突
w("\n=== B. ua_model 已存在于库中（同一实体的另一条记录）===")
dupua = []
for x in new:
    um = str(x["ua_model"])
    if um in existing_ua:
        dupua.append((fullname(x), um, existing_ua[um]))
for r in dupua:
    w(f"  {r[0]:<32} ua_model={r[1]:<16} 已存在条目: {r[2]}")
w(f"  小计 = {len(dupua)}")

# 3) 新增内部 ua_model 冲突
w("\n=== C. 新增集合内部 ua_model 重复 ===")
seen = {}
for x in new:
    um = str(x["ua_model"])
    seen.setdefault(um, []).append(fullname(x))
for um, names in seen.items():
    if len(names) > 1:
        w(f"  {um}: {names}")

# 4) 可疑 ua_model 形态
w("\n=== D. ua_model 形态异常（含 / 或多段、长度异常）===")
for x in new:
    um = str(x["ua_model"])
    if "/" in um or " " in um or len(um) > 18 or len(um) < 3:
        w(f"  {fullname(x):<32} ua_model={um!r}")

# 5) 生成 viewport 预览
w("\n=== E. viewport 推算（round(物理/DPR)）与既有库口径对比 ===")
def vp(x):
    p = phys(x)
    if not p:
        return None
    dpr = float(x.get("devicePixelRatio") or 0) or 3.0
    return (round(p[0] / dpr), round(p[1] / dpr))
bad = 0
for x in new:
    v = vp(x)
    if not v:
        w(f"  !! 无法解析分辨率: {fullname(x)} {x.get('ua_resolution')!r}")
        bad += 1
# 既有库：纯数字分辨率 与 物理/DPR 的吻合度抽样
match = 0
tot = 0
for x in android:
    p = phys({"ua_resolution": x["ua_resolution"]})
    m = re.match(r"(\d+)x(\d+)", x["resolution"] or "")
    if p and m:
        tot += 1
        vw = int(m.group(1))
        r = p[0] / vw
        if abs(r - round(r * 4) / 4) < 1e-9 and 1.3 <= r <= 4.1:
            match += 1
w(f"  既有库可解析 {tot} 条，其中 物理/视口 落在 [1.3,4.1] 且近似 1/4 整数倍 = {match}")
w(f"  新增无法解析分辨率数 = {bad}")

# 6) 汇总每品牌新增条数
w("\n=== F. 新增（去掉名字冲突后）按品牌 ===")
keep = [x for x in new if fullname(x) not in existing_names]
from collections import Counter
c = Counter(fullname(x).split(" ")[0] for x in keep)
for k, v in c.most_common():
    w(f"  {k:<12} {v}")
w(f"  合计 = {len(keep)}")

# 7) 输出可直接用的候选（含 viewport / id 占位）
ids = sorted(x["id"] for x in d)
nid = ids[-1] + 1
proposed = []
for x in keep:
    p = phys(x)
    dpr = x.get("devicePixelRatio") or 3
    v = vp(x) or (0, 0)
    proposed.append({
        "id": nid,
        "name": fullname(x),
        "os": 3,
        "platform": "Linux armv8l",
        "resolution": f"{v[0]}x{v[1]}",
        "ua_model": str(x["ua_model"]),
        "ua_resolution": f"{p[0]}*{p[1]}" if p else str(x["ua_resolution"]),
        "brand": x["brand"],
        "launch_android": x.get("launch_android"),
        "max_android": x.get("max_android"),
        "dpr": dpr,
        "src": x["_file"],
    })
    nid += 1
json.dump(proposed, open(os.path.join(BASE, "new-devices", "proposed.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
w(f"\n候选已写 proposed.json（{len(proposed)} 条，id {proposed[0]['id']}..{proposed[-1]['id']}）")

open(os.path.join(BASE, "new-devices", "reconcile.txt"), "w", encoding="utf-8").write("\n".join(out))
print("\n".join(out[:120]))
