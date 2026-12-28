const Module = require("module");
const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === "electron") return {};
  return originalLoad.call(this, request, parent, isMain);
};
const Store = require("D:/pythonPj/task/tge-asar-extracted/node_modules/electron-store");
const store = new Store({
  cwd: "C:/Users/27137/AppData/Roaming/TgeBrowser",
  name: "config",
  encryptionKey: "99248df4cf4c91b6c4ef89175a2a36cb915dd11194a738e84989c9d5e159ceb5",
});
console.log(JSON.stringify(store.store, null, 2));
