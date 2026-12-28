# challenge route notes

- 记录 challenge 类型、触发条件、状态迁移、token carrier、fallback。
## CHE eForm completion trace (2026-12-03)

- Final endpoint: `POST /v1/api/additional-details/submit-additional-details`.
- Frontend source: lazy chunk `chunk-EPO6KIH3.js`, `saveApplicantModule()`.
- Final stage must be `ReceivedAtAC`; the frontend sends raw form values plus `isDraft=false`.
- Verified master codes: applicant pays `AHH`, cash `CASH`, Switzerland `CHE`.
- Verified final response: HTTP 200, status `ADDED`, callback to the VFS `your-details` page.
- Resume source: `GET /v1/api/dashboard/get-applications?requestType=INPROGRESS`; match by `webRefNo`, then continue from `statusName` with existing `applicationAlphId` and `applicantGroupAlphId`.
