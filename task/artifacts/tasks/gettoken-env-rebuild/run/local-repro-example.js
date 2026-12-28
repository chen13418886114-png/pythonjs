"use strict";

const path = require("node:path");
const { runScript } = require("./pure-env-runtime.cjs");

runScript(
  path.join(__dirname, "env-fixture.js"),
  { user: "local@example.test", countryCode: "deu" }
).then(
  output => console.log(JSON.stringify(output, null, 2)),
  error => { console.error(error.stack || error); process.exitCode = 1; }
);
