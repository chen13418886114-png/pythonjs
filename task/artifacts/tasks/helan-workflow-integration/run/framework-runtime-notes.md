# Framework Runtime Notes

- Runtime: Next.js App Router / React Server Components。
- Loader family: Next.js client chunks containing `createServerReference` calls。
- Boundary: route HTML and script chunks expose Server Action identifiers; business requests then use multipart POST。
- Payload mode: numbered `text/x-component` RSC frames carrying JSON status objects。
- Router carrier: `Next-Router-State-Tree` header; caller supplies the current captured tree。
- Hydration scope: UI hydration is outside the protocol artifact; the reproduced boundary starts at Server Action dispatch。
- Module preload: not required by the standalone protocol client because action IDs are discovered from route script sources。
