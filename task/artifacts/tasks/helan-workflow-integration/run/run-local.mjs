import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const runDir = path.dirname(fileURLToPath(import.meta.url));
const artifact = path.join(runDir, "helanFromInline.modified.py");
const result = spawnSync("python", [artifact, "self-test"], {
  encoding: "utf8",
  env: { ...process.env, PYTHONIOENCODING: "utf-8" },
  stdio: "inherit",
});
process.exit(result.status ?? 1);
