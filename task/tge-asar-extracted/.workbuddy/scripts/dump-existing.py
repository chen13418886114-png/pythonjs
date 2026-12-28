# -*- coding: utf-8 -*-
"""打印指定既有条目原文（用于决定 跳过/修正/新增）"""
import json
d = json.load(open(r"D:\ant\tgebrowser-client\src\shared\device-data.json", encoding="utf-8"))
keys = ["Redmi K80", "Redmi K90", "Redmi Note 14 Pro", "Redmi Note 15 Pro", "Redmi Note 13",
        "OPPO Find X8", "OPPO Find X9", "OPPO Reno", "iQOO 12", "iQOO 13", "OnePlus 13T",
        "Samsung SM-S91", "Samsung SM-S92", "Samsung SM-F9", "Xiaomi 16", "Xiaomi MIX Fold",
        "Xiaomi MIX Flip", "vivo X300", "vivo X200", "POCO F7", "POCO X7", "realme GT",
        "Samsung SM-S93", "Samsung Galaxy S2", "Samsung Galaxy Z"]
for k in keys:
    hits = [x for x in d if x["os"] == 3 and k.lower() in x["name"].lower()]
    if not hits:
        print(f"--- {k}: (无)")
        continue
    print(f"--- {k} ({len(hits)})")
    for x in hits:
        print(f'    id={x["id"]:<5} {x["name"]:<26} ua_model={str(x["ua_model"]):<16} res={x["resolution"]:<10} ua_res={x["ua_resolution"]}')
