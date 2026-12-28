import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const taskDir = path.resolve(scriptDir, "..");
const taskJsonPath = path.join(taskDir, "task.json");
const closeoutScript = path.join(scriptDir, "closeout.mjs");
const validateOnly = process.argv.includes("--validate-only");
const task = JSON.parse(fs.readFileSync(taskJsonPath, "utf8"));
const fixturesPath = path.join(scriptDir, "fixtures.json");
const fixtures = JSON.parse(fs.readFileSync(fixturesPath, "utf8"));
const preflightFailures = [];

for (const relativePath of fixtures.expectedArtifacts || []) {
  const absolutePath = path.join(taskDir, relativePath.replace(/^run[\\/]/, "run/"));
  if (!fs.existsSync(absolutePath)) {
    preflightFailures.push(`missing artifact: ${relativePath}`);
  }
}

const cataloguePath = path.join(scriptDir, "WORKFLOW_PROTOCOL.md");
const catalogue = fs.readFileSync(cataloguePath, "utf8");
for (const marker of fixtures.expectedProtocolMarkers || []) {
  if (!catalogue.includes(marker)) {
    preflightFailures.push(`protocol marker missing: ${marker}`);
  }
}

const applicantSchema = JSON.parse(
  fs.readFileSync(path.join(scriptDir, "applicant-form-schema.json"), "utf8")
);
if (!Array.isArray(applicantSchema.fields) || applicantSchema.fields.length < 17) {
  preflightFailures.push("applicant schema must retain at least 17 base fields");
}
if (!Array.isArray(applicantSchema.visaGroups) || applicantSchema.visaGroups.length < 5) {
  preflightFailures.push("applicant schema must retain the observed visa groups");
}

const processingPayloads = [954, 955, 956].map((id) =>
  JSON.parse(fs.readFileSync(path.join(scriptDir, "evidence", `processing-${id}.request.bin`), "utf8"))
);
if (processingPayloads[0][1] !== "service_fees") {
  preflightFailures.push("processing-954 payload mismatch");
}
if (processingPayloads[1][1] !== "appointment") {
  preflightFailures.push("processing-955 payload mismatch");
}
if (processingPayloads[2].length !== 2) {
  preflightFailures.push("processing-956 payload mismatch");
}

if (preflightFailures.length > 0) {
  console.error("protocol-preflight: FAILED");
  for (const failure of preflightFailures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}
console.log("protocol-preflight: passed");
const inferredSkillRoot = path.resolve(scriptDir, "..", "..", "..", "..");
const configuredSkillRoot = task.roots?.skillRoot;
const skillRoot = configuredSkillRoot && fs.existsSync(path.join(configuredSkillRoot, "tools", "task", "validation.mjs"))
  ? path.resolve(configuredSkillRoot)
  : inferredSkillRoot;
const configuredWorkspaceRoot = task.roots?.workspaceRoot;
const workspaceRoot = configuredWorkspaceRoot && fs.existsSync(configuredWorkspaceRoot)
  ? path.resolve(configuredWorkspaceRoot)
  : path.resolve(taskDir, "..", "..", "..");

process.env.WEB_REVERSE_SKILL_ROOT = skillRoot;
process.env.WEB_REVERSE_WORKSPACE_ROOT = workspaceRoot;

const validationModule = await import(
  pathToFileURL(path.join(skillRoot, "tools", "task", "validation.mjs")).href
);
const { persistValidation, runFormalValidation } = validationModule;

const result = runFormalValidation(taskDir);
persistValidation(taskDir, result);

if (!result.ok) {
  console.error("verify-once: FAILED");
  for (const finding of result.findings) {
    console.error(`- ${finding}`);
  }
  process.exit(1);
}

console.log("verify-once: passed");

if (!validateOnly) {
  const closeout = spawnSync(process.execPath, [closeoutScript], {
    cwd: scriptDir,
    env: {
      ...process.env,
      WEB_REVERSE_SKILL_ROOT: skillRoot,
      WEB_REVERSE_WORKSPACE_ROOT: workspaceRoot
    },
    stdio: "inherit"
  });
  if (closeout.status !== 0) {
    process.exit(closeout.status ?? 1);
  }
}
