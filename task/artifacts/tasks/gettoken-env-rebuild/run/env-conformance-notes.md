# Environment conformance notes

- Evidence source: Chrome DevTools MCP baseline plus local fixture execution.
- Modeled surfaces: navigator, screen, location, document, storage, WebCrypto, Performance, and timers.
- Absent inside target context: process, Buffer, require, module, exports, and define.
- Network and navigation are disabled in the local runtime.
- First divergence: proxied Storage method receiver; fixed by binding methods to the original object.
