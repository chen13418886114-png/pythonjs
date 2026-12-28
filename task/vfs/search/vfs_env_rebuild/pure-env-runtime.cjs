"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { performance } = require("node:perf_hooks");
const { TextDecoder, TextEncoder } = require("node:util");

class MemoryStorage {
  #data = new Map();
  get length() { return this.#data.size; }
  clear() { this.#data.clear(); }
  getItem(key) { return this.#data.has(String(key)) ? this.#data.get(String(key)) : null; }
  key(index) { return [...this.#data.keys()][index] ?? null; }
  removeItem(key) { this.#data.delete(String(key)); }
  setItem(key, value) { this.#data.set(String(key), String(value)); }
}

function makeEventTarget() {
  const listeners = new Map();
  return {
    addEventListener(type, listener) {
      if (typeof listener !== "function") return;
      const group = listeners.get(type) ?? new Set();
      group.add(listener);
      listeners.set(type, group);
    },
    removeEventListener(type, listener) { listeners.get(type)?.delete(listener); },
    dispatchEvent(event) {
      for (const listener of listeners.get(event?.type) ?? []) listener.call(this, event);
      return !event?.defaultPrevented;
    }
  };
}

function traceObject(name, value, trace) {
  return new Proxy(value, {
    get(target, property, receiver) {
      if (typeof property === "string") trace.push(`${name}.${property}`);
      const result = Reflect.get(target, property, target);
      return typeof result === "function" ? result.bind(target) : result;
    }
  });
}

function createDocument(location, trace) {
  const elementsByName = new Map();
  const document = {
    ...makeEventTarget(),
    body: { ...makeEventTarget(), appendChild() {}, removeChild() {} },
    head: { ...makeEventTarget(), appendChild() {}, removeChild() {} },
    documentElement: { clientWidth: 929, clientHeight: 917 },
    visibilityState: "visible",
    hidden: false,
    readyState: "complete",
    characterSet: "UTF-8",
    compatMode: "CSS1Compat",
    referrer: "",
    location,
    cookie: "",
    createElement(tagName) {
      return { ...makeEventTarget(), tagName: String(tagName).toUpperCase(), style: {}, children: [], appendChild() {} };
    },
    getElementsByName(name) { return elementsByName.get(String(name)) ?? []; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    __setNamedElement(name, element) { elementsByName.set(String(name), [element]); }
  };
  return traceObject("document", document, trace);
}

function createEnvironment(profile = {}) {
  const trace = [];
  const url = new URL(profile.href ?? "https://visa.vfsglobal.com/chn/zh/deu/login");
  const location = traceObject("location", {
    href: url.href, origin: url.origin, protocol: url.protocol, host: url.host,
    hostname: url.hostname, port: url.port, pathname: url.pathname,
    search: url.search, hash: url.hash,
    assign(next) { throw new Error(`navigation blocked: ${next}`); },
    replace(next) { throw new Error(`navigation blocked: ${next}`); },
    reload() {}
  }, trace);
  const navigator = traceObject("navigator", {
    userAgent: profile.userAgent ?? "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
    language: "zh-CN", languages: Object.freeze(["zh-CN", "zh"]), platform: "Win32",
    hardwareConcurrency: 16, deviceMemory: 8, maxTouchPoints: 0,
    cookieEnabled: true, webdriver: false, vendor: "Google Inc.", onLine: true
  }, trace);
  const screen = traceObject("screen", {
    width: 1920, height: 1080, availWidth: 1920, availHeight: 1032,
    colorDepth: 24, pixelDepth: 24
  }, trace);
  const context = {
    ...makeEventTarget(), navigator, screen, location,
    document: createDocument(location, trace),
    localStorage: traceObject("localStorage", new MemoryStorage(), trace),
    sessionStorage: traceObject("sessionStorage", new MemoryStorage(), trace),
    crypto: crypto.webcrypto, performance, TextEncoder, TextDecoder,
    URL, URLSearchParams, Blob, AbortController, structuredClone, console,
    setTimeout, clearTimeout, setInterval, clearInterval, queueMicrotask,
    innerWidth: 929, innerHeight: 917, outerWidth: 945, outerHeight: 1012,
    devicePixelRatio: 1, isSecureContext: true, crossOriginIsolated: false,
    fetch() { throw new Error("network disabled in local environment runtime"); }
  };
  context.window = context;
  context.self = context;
  context.top = context;
  context.parent = context;
  context.globalThis = context;
  return { context: vm.createContext(context), trace };
}

async function runScript(scriptPath, input = {}, profile = {}) {
  const absolutePath = path.resolve(scriptPath);
  const source = fs.readFileSync(absolutePath, "utf8");
  const { context, trace } = createEnvironment(profile);
  context.__INPUT__ = structuredClone(input);
  const wrapped = `${source}\n;globalThis.__RESULT__ = typeof generate === "function" ? generate(globalThis.__INPUT__) : globalThis.__RESULT__;`;
  new vm.Script(wrapped, { filename: absolutePath }).runInContext(context, { timeout: 5000 });
  return { result: await context.__RESULT__, trace: [...new Set(trace)] };
}

module.exports = { createEnvironment, runScript };

if (require.main === module) {
  const [scriptPath, encodedInput = "e30="] = process.argv.slice(2);
  if (!scriptPath) throw new Error("usage: node pure-env-runtime.cjs SCRIPT.js [INPUT_BASE64_JSON]");
  const inputJson = Buffer.from(encodedInput, "base64").toString("utf8");
  runScript(scriptPath, JSON.parse(inputJson)).then(
    output => process.stdout.write(`${JSON.stringify(output)}\n`),
    error => { console.error(error.stack || error); process.exitCode = 1; }
  );
}
