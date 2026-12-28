# Framework runtime notes

- Runtime: Next.js App Router with Turbopack chunks.
- Transport boundary: React Server Actions submitted as multipart/form-data to the current registration route.
- Response carrier: `text/x-component` React Server Components line stream.
- Action references: `sendRegistrationOtp` and `otpRegistration` are created by `createServerReference` in the captured chunk.
- Loader evidence: `registration-actions.js`, copied from the registration page chunk.
- Payload evidence: `req-41-request.txt`, `req-41-response.txt`, `req-42-request.txt`, `req-42-response.txt`, and `req-45-request.txt`.
- Hydration boundary: the registration client component invokes server references; no custom WebSocket or WASM path participates in this flow.
