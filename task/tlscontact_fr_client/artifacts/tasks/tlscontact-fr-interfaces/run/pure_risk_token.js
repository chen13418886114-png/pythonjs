#!/usr/bin/env node
const fs = require("node:fs");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");
const { JSDOM } = require("jsdom");

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "https://visas-fr.tlscontact.com/en-us/country/cn/vac/cnSZX2fr",
  pretendToBeVisual: true,
});
const define = (object, name, value) => Object.defineProperty(object, name, { value, configurable: true });
define(dom.window.navigator, "userAgent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36");
define(dom.window.navigator, "platform", "Win32");
define(dom.window.navigator, "languages", ["zh-CN", "zh", "en-US", "en"]);
define(dom.window.navigator, "hardwareConcurrency", 16);
define(dom.window.navigator, "deviceMemory", 8);
for (const [name, value] of Object.entries({ width: 1920, height: 1080, availWidth: 1920, availHeight: 1032, colorDepth: 24, pixelDepth: 24 })) define(dom.window.screen, name, value);
for (const [name, value] of Object.entries({
  window: dom.window, document: dom.window.document, navigator: dom.window.navigator,
  location: dom.window.location, screen: dom.window.screen, history: dom.window.history,
  localStorage: dom.window.localStorage, sessionStorage: dom.window.sessionStorage,
  crypto: webcrypto, self: globalThis,
})) Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
for (const name of ["Event", "MouseEvent", "KeyboardEvent", "FormData", "Blob", "File", "XMLHttpRequest"]) {
  globalThis[name] = dom.window[name];
}
globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);
dom.window.HTMLCanvasElement.prototype.getContext = (kind) => new Proxy({}, {
  get: (_, name) => {
    if (name === "measureText") return (text) => ({ width: String(text).length * 7.1 });
    if (name === "getParameter") return (parameter) => ({ 37445: "Google Inc. (NVIDIA)", 37446: "ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Direct3D11 vs_5_0 ps_5_0, D3D11)" }[parameter] || 0);
    if (name === "getSupportedExtensions") return () => ["WEBGL_debug_renderer_info"];
    if (name === "getExtension") return () => ({ UNMASKED_VENDOR_WEBGL: 37445, UNMASKED_RENDERER_WEBGL: 37446 });
    return () => undefined;
  },
  set: () => true,
});
dom.window.HTMLCanvasElement.prototype.toDataURL = () => "data:image/png;base64,";

const modules = {};
globalThis.webpackChunk_N_E = [];
globalThis.webpackChunk_N_E.push = (entry) => Object.assign(modules, entry[1]);
const source = fs.readFileSync(new URL("risk-chunk-1.js", `file://${__dirname}/`), "utf8");
vm.runInThisContext(source, { filename: "risk-chunk-1.js" });

const sdkModule = { exports: {} };
const webpackRequire = (id) => {
  if (id === 81029) return { hp: webcrypto };
  throw new Error(`unsupported webpack module ${id}`);
};
modules[57088](sdkModule, sdkModule.exports, webpackRequire);
const sdk = sdkModule.exports.default || sdkModule.exports;

(async () => {
  const client = sdk.configure({ pk: process.env.TLS_RISK_SDK_KEY });
  await new Promise((resolve) => setTimeout(resolve, Number(process.env.TLS_RISK_WARMUP_MS || 1200)));
  const token = await client.createRequestToken();
  if (!token) throw new Error("risk SDK returned an empty token");
  process.stdout.write(token);
})().catch((error) => {
  console.error(error && error.stack ? error.stack : error);
  process.exitCode = 1;
});
