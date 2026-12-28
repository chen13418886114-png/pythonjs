"use strict";

const { spawnSync } = require("node:child_process");
const path = require("node:path");

const artifact = path.join(__dirname, "helanFromInline.modified.py");
const result = spawnSync("python", [artifact, "self-test"], {
  encoding: "utf8",
  env: { ...process.env, PYTHONIOENCODING: "utf-8" },
});
process.stdout.write(result.stdout || "");
process.stderr.write(result.stderr || "");
process.exit(result.status ?? 1);
