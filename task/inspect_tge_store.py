import json
import sqlite3

db = sqlite3.connect(r"C:\Users\27137\AppData\Roaming\TgeBrowser\store\store.sqlite")
print(json.dumps(db.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall(), ensure_ascii=False, indent=2))
