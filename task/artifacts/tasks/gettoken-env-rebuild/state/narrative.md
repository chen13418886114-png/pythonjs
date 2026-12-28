# Report Narrative

## Reverse Analysis Process
- Reused the existing VFS login tab through Chrome DevTools MCP and captured the runtime profile, loaded scripts, and request boundaries.
- The business bundle is `main.d99c790abce86169.js` under `webpackChunkLIFT`; Cloudflare Turnstile is loaded by a separate iframe script.
- The `clientsource` value is carried by `lift-apicn.vfsglobal.com` business requests, while Turnstile and `cf_clearance` belong to a separate session chain.
- Selected a minimal closure environment instead of executing the full Angular bundle or Cloudflare iframe in Node.

## Algorithm Explanation
- `pure-env-runtime.cjs` creates an isolated Node `vm` context with window aliases, navigator, screen, location, document, Storage, WebCrypto, Performance, and timers.
- A local extracted script exposes `generate(input)`; the runner injects `__INPUT__` and serializes both the result and a deduplicated property access trace.
- Narrow proxies trace navigator, screen, location, and Storage reads. There is no universal fallback proxy.
- The CLI accepts Base64 JSON to avoid Windows shell quoting changes. The Python bridge handles encoding, process execution, error propagation, and JSON decoding.

## Difficulties And Countermeasures
- The main bundle is a compressed one-line file, so broad text searches generated low-value output. Request boundaries and runtime values were used as higher-semantic entry points.
- Browser and Node globals differ substantially. Only observed or fixture-hit fields are modeled, and the trace guides incremental patches.
- Proxying a Storage instance broke private-field method receivers. Binding methods to the original target fixed the divergence and passed the fixture.
- Remote navigation and fetch are disabled by default so a local closure test cannot silently produce external traffic.

## Call Example
- Node: `node run/pure-env-runtime.cjs run/env-fixture.js eyJ1c2VyIjoibG9jYWxAZXhhbXBsZS50ZXN0In0=`.
- Python: `python run/vfs_env_bridge.py`.
- Integration directory: `D:\pythonPj\back\search\vfs_env_rebuild`.
- The local tuple helper preserves `(token, cf_cookie, proxy, clientsource)` ordering and marks generated test values with `FIXTURE`.
