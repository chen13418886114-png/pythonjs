"use strict";

const { spawnSync } = require("node:child_process");
const { join } = require("node:path");

const python = "C:\\Users\\27137\\AppData\\Local\\Programs\\Python\\Python311\\python.exe";
const result = spawnSync(python, [join(__dirname, "test_protocol.py")], {
  cwd: __dirname,
  encoding: "utf8",
});
process.stdout.write(result.stdout || "");
process.stderr.write(result.stderr || "");
process.exitCode = result.status || 0;
