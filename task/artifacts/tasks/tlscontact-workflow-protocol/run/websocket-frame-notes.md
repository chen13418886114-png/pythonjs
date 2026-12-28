# WebSocket frame notes

## Observation

The captured TLScontact registration and appointment flow did not use a
WebSocket business channel. The observed business transitions were HTTP POST
requests carrying Next.js Server Action multipart form data and returning
React Server Component (`text/x-component`) streams.

## Retained interpretation

- No WebSocket frame is required for the recorded login, applicant, insurance,
  appointment, pay-later, processing, or application-summary transitions.
- The request evidence remains in `run/evidence/` as HTTP request fixtures.
- This file is a negative protocol observation, not a claim that every future
  page or deployment will omit WebSockets; re-check the Network panel when the
  target flow changes.

