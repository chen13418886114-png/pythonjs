import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const python = "C:\\Users\\27137\\AppData\\Local\\Programs\\Python\\Python311\\python.exe";
const script = join(here, "pure_fr_result_protocol.py");
const result = spawnSync(python, ["-m", "py_compile", script], {
  cwd: here,
  encoding: "utf8",
});

if (result.status !== 0) {
  process.stderr.write(result.stderr || result.stdout);
  process.exit(result.status || 1);
}

const tests = spawnSync(python, [join(here, "test_protocol.py")], {
  cwd: here,
  encoding: "utf8",
});

if (tests.status !== 0) {
  process.stderr.write(tests.stderr || tests.stdout);
  process.exit(tests.status || 1);
}

process.stdout.write(tests.stdout);
console.log("PASS: protocol worker compiles successfully");
