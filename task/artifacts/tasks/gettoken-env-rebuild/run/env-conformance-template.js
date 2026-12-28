"use strict";

const path = require("node:path");
const { runScript } = require("./pure-env-runtime.cjs");

module.exports = input => runScript(path.join(__dirname, "env-fixture.js"), input);
