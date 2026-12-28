"use strict";

const { spawnSync } = require("node:child_process");
const path = require("node:path");

const script = path.join(__dirname, "verify_registration_api.py");
const result = spawnSync("python", [script], {
  cwd: __dirname,
  encoding: "utf8",
  timeout: 25000,
});

process.stdout.write(result.stdout || "");
process.stderr.write(result.stderr || "");
process.exit(result.status ?? 1);
