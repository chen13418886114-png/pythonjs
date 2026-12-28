const fs = require("fs");
const crypto = require("crypto");
const source = fs.readFileSync("D:/pythonPj/task/tge-asar-extracted/dist/main/index.js", "utf8");

function extractFunction(name) {
  const start = source.indexOf(`function ${name}(`);
  if (start < 0) throw new Error(`missing ${name}`);
  const brace = source.indexOf("{", start);
  let depth = 0;
  for (let i = brace; i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}" && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error(`unterminated ${name}`);
}

eval(extractFunction("_0x3b47"));
eval(extractFunction("_0x4efc"));
const rotateStart = source.indexOf("!(function () {\n  const e = _0x3b47");
const rotateEnd = source.indexOf("})();", rotateStart) + 5;
eval(source.slice(rotateStart, rotateEnd));
global._0x5aba4a = _0x3b47;
global._0x8f1fa9 = crypto;
eval(extractFunction("buildObfuscatedKey"));
console.log(buildObfuscatedKey());
