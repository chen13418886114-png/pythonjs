#!/usr/bin/env node

/**
 * Small offline helper for reviewing a retained request fixture.
 *
 * It intentionally reports protocol shape only. It does not send a request,
 * load cookies, or print applicant values. Use it with a saved evidence file:
 *
 *   node run/protocol-inspector-template.js run/evidence/appointment-book.request.bin
 */

import fs from "node:fs";

const inputPath = process.argv[2];
if (!inputPath) {
  console.error("usage: node protocol-inspector-template.js REQUEST_FIXTURE");
  process.exit(2);
}

const text = fs.readFileSync(inputPath, "utf8");
const lines = text.split(/\r?\n/);
const action = lines.find((line) => /^Next-Action:/i.test(line)) || "";
const contentType = lines.find((line) => /^Content-Type:/i.test(line)) || "";
const responseType = lines.find((line) => /^Accept:/i.test(line)) || "";
const fields = [...text.matchAll(/(?:^|[\r\n])name="([^"]+)"/g)]
  .map((match) => match[1])
  .filter((name, index, all) => all.indexOf(name) === index)
  .filter((name) => !/^_auth|captcha|riskRequestToken|code$/i.test(name));

console.log(JSON.stringify({
  fixture: inputPath,
  transport: "HTTP POST / Next.js Server Action",
  nextActionPresent: Boolean(action),
  contentType: contentType || "not found",
  accept: responseType || "not found",
  fieldNames: fields,
  note: "Review action IDs and session values from the catalogue; do not replay this helper output as credentials."
}, null, 2));

