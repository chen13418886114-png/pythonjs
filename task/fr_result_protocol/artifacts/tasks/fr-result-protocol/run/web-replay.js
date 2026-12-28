"use strict";

const { join } = require("node:path");

console.log(JSON.stringify({
  entrypoint: join(__dirname, "pure_fr_result_protocol.py"),
  taskApiEnvironment: "FR_TASK_API_URL",
  taskStatusEnvironment: "FR_TASK_BOOK_STATUS",
  cloudflareTtlEnvironment: "FR_CF_TTL_SECONDS",
  loginTtlEnvironment: "FR_LOGIN_TTL_SECONDS",
  protocolSteps: ["login", "group lookup", "slot query", "booking", "payment QR"],
}, null, 2));
