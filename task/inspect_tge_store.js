const Database = require("D:/pythonPj/task/tge-asar-extracted/node_modules/better-sqlite3");
const db = new Database("C:/Users/27137/AppData/Roaming/TgeBrowser/store/store.sqlite", { readonly: true });
console.log(JSON.stringify(db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all(), null, 2));
