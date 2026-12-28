"use strict";

const { spawnSync } = require("node:child_process");
const path = require("node:path");

const artifact = path.join(__dirname, "helanFromInline.modified.py");
const result = spawnSync("python", [artifact, "self-test"], {
  encoding: "utf8",
  env: { ...process.env, PYTHONIOENCODING: "utf-8" },
});
if (result.status !== 0) {
  process.stderr.write(result.stderr || result.stdout || "self-test failed\n");
  process.exit(result.status ?? 1);
}
const report = JSON.parse(result.stdout);
console.log(JSON.stringify({
  transport: "Next.js Server Actions + IMAP OTP",
  offlineReplay: true,
  liveTlscontactCalls: report.live_tlscontact_calls,
  otpFlow: report.registration_and_login_otp,
}, null, 2));
