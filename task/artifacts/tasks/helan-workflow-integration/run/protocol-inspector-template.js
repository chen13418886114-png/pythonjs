"use strict";

function inspectProtocol(text) {
  const frames = String(text)
    .split(/\r?\n/)
    .map((line) => line.match(/^\d+:(.*)$/)?.[1])
    .filter(Boolean)
    .flatMap((payload) => {
      try { return [JSON.parse(payload)]; } catch { return []; }
    });
  return {
    transport: "next-server-action-rsc",
    frameCount: frames.length,
    statuses: frames.map((frame) => frame?.status).filter(Boolean),
  };
}

module.exports = { inspectProtocol };

