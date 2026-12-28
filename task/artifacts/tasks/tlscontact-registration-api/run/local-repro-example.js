"use strict";

const { spawnSync } = require("node:child_process");
const path = require("node:path");

const script = path.join(__dirname, "pure_tlscontact_registration.py");
const result = spawnSync("python", [script, "self-test"], {
  cwd: __dirname,
  encoding: "utf8",
  timeout: 20000,
});

process.stdout.write(result.stdout || "");
process.stderr.write(result.stderr || "");
process.exit(result.status ?? 1);
