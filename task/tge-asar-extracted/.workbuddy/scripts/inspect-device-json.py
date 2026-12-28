# -*- coding: utf-8 -*-
"""查看 device-data.json 真实结构与字段分布（只读）"""
import json, collections, io, sys

P = r"D:\ant\tgebrowser-client\src\shared\device-data.json"
raw = open(P, encoding="utf-8").read()
print("file bytes:", len(raw))
d = json.loads(raw)
print("type:", type(d).__name__, "len:", len(d))
print("keys:", sorted({k for x in d for k in x}))
print("sample[0]:", json.dumps(d[0], ensure_ascii=False))
print("sample[1]:", json.dumps(d[1], ensure_ascii=False))
print("os counts:", dict(collections.Counter(x.get("os") for x in d)))
print("id range:", min(x["id"] for x in d), "-", max(x["id"] for x in d))
bad = [x for x in d if not isinstance(x.get("id"), int)]
print("non-int id:", len(bad))
# 每平台样例
for osv in sorted({x.get("os") for x in d}):
    s = [x for x in d if x.get("os") == osv][:2]
    print(f"--- os={osv} sample:", json.dumps(s, ensure_ascii=False))
