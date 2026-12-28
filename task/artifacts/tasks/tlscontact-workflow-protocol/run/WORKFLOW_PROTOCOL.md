# TLScontact workflow protocol catalogue

本目录把 TLScontact 页面手动操作对应的 HTTP/Next.js Server Action 协议整理为可复用的接口说明；个人值、cookie 原文和验证码原文均不保存。

本目录把 TLScontact 页面手动操作对应的 HTTP/Next.js Server Action 协议整理为可复用的接口说明；个人值、cookie 原文和验证码原文均不保存。

Scope: `https://app.visas-nl.tlscontact.com`, issuer `cnSZX2nl`.

These calls are Next.js Server Actions. Action IDs below are the values observed in the current build and must be rediscovered from the loaded JavaScript after a deployment.

## Common transport

- Method: `POST`
- Header: `Accept: text/x-component`
- Header: `Next-Action: <discovered action id>`
- Header: `Next-Router-State-Tree: <URL-encoded route state>`
- Body: `multipart/form-data`
- Session: preserve cookies in one HTTP session. Authenticated workflow calls require `_auth_session`.
- Response: React Server Component stream (`text/x-component`).

## Authentication

### Send login OTP

- Route: `/login`
- Action: `sendLoginOtp`
- Observed action ID: `7f1fc8bda51f48fd4b9b51316e9099f99d738b97f9`
- Fields:
  - `_1_email`: account email address.
  - `_1_captchaToken`: CAPTCHA token; the observed successful request accepted an empty value, but treat this as environment/build dependent.
  - `_1_riskRequestToken`: optional risk token when the browser provider returns one.
  - `0`: React action serialization containing the previous action state and `$K1` FormData reference.
- Success: HTTP 200, action payload `status=OK`, UI advances to six-character OTP verification.

### Verify login OTP

- Route: `/login`
- Action: `otpLogin`
- Observed action ID: `7f2e42d9cdfad25698bf9882accaf15fdd830db863`
- Bound argument: email address.
- Fields:
  - `_1_code`: exactly six characters.
  - `_1_captchaToken`: CAPTCHA token; empty in the observed successful request.
  - `_1_riskRequestToken`: optional risk token.
  - `0`: React serialization `[email, previousState, "$K1"]`.
- Success cookies:
  - `_auth_session`: HttpOnly, Secure, SameSite=Lax, one-hour lifetime in the observed response.
  - `_analytics_account_type`
  - `_analytics_workflow_type`
- Success route: `/workflow/applicants-information/{issuer}/{applicationId}`.

### Resend login OTP

- Route: `/login`
- Action: `resendOtp`
- Observed action ID: `7ff6de9c37e341c9cd3ca4735b88b4158f76694b03`
- Bound argument: email address.
- Fields: CAPTCHA token and React action serialization.
- Status: source-derived; live click verification remains pending.

## Applicant workflow

### Create draft applicant(s)

- Route: `/workflow/applicants-information/{issuer}/{applicationId}`
- Action: `createDraftApplicants`
- Observed action ID: `7f5a2e66fc146a31982d5456ec086add331b7ad789`
- Bound argument: `applicationId`.
- Modes exposed by the current client:
  - `alone`: creates one draft applicant; this was the observed path.
  - `group`: adds `numberOfApplicants`, integer enum `2..min(maxMembers, 10)`.
  - `auto-fill`: route mode, only shown when OCR is enabled.
  - `upload-spreadsheet`: route mode, only shown when spreadsheet upload is enabled.
- Observed alone request: no travel-mode field was sent; the mode selects the client path. The action body contained `applicationId`, previous state and `$K1`.
- Success: redirects to `/workflow/applicants-information/{issuer}/{applicationId}/edit/{applicantId}`.

### Update draft and retrieve dynamic form structure

- Route: `/workflow/applicants-information/{issuer}/{applicationId}/edit/{applicantId}`
- Action: `submitDraftApplicationAndGetFormStructure`
- Observed action ID: `7f692b0d283892e0dbcb3ed24850afe9732e8f6840`
- Bound arguments: `applicationId`, `applicantId`.
- Trigger: fields marked `changeForm=true` submit the current FormData on blur/change.
- Purpose: persist draft values and return a new `form.groups[].fields[]` definition. Conditional fields may appear or disappear; for example, nationality `cn` added `f_pers_province`.
- Request fields use the `_1_<field-key>` convention plus React action serialization in `0`.
- The complete sanitized field/enum catalogue is in `applicant-form-schema.json`.

### Submit applicant

- Route: `/workflow/applicants-information/{issuer}/{applicationId}/edit/{applicantId}`
- Action: `submitApplicant`
- Observed action ID: `7fd706fa36b86aa42f63c3c061f52d660ff756e168`
- Live-observed action serialization (`0`): `["{applicationId}","{issuer}","{applicantId}",{"status":"IDLE"},"$K1"]`.
  - The object is the previous `useActionState` state.
  - `$K1` references the complete applicant FormData.
- Body: complete applicant FormData. The observed first-applicant submission contained 22 named applicant/visa fields plus action field `0`.
- Multi-applicant success behavior: HTTP `200` returned `x-action-redirect` pointing to the next draft applicant's `/edit/{nextApplicantId}` route. The submitted applicant changed from `isDraft=true` to `isDraft=false` with no validation errors, while the next applicant remained draft.
- Last-applicant behavior: the UI label becomes `Continue to review`. Live submission used the same action serialization and 22 named form fields, then returned HTTP `200` with `x-action-redirect` to `/workflow/applicants-information/{issuer}/{applicationId}`. This route is the applicant review/list stage.
- Evidence: `evidence/continue-applicant1.request.bin` and `evidence/continue-applicant1.response.txt`.
- Final-branch evidence: `evidence/applicant2-pre-final.request.bin`, `evidence/applicant2-pre-final.response.txt`, `evidence/applicant2-final-submit.request.bin`, and `evidence/applicant2-final-submit.response.txt`.
- Status: live verified for both next-applicant and final-review redirect branches.

### Multi-applicant form reuse

- Each applicant has its own `applicantId` and edit route, but uses the same action IDs, `_1_<field-key>` naming convention, dynamic schema and validation protocol.
- For the observed second applicant, `submitDraftApplicationAndGetFormStructure` used action serialization `["{applicationId}","{secondApplicantId}","$K1"]`.
- Conditional schema behavior is per applicant: the first captured second-applicant request omitted `f_pers_province`; after nationality selected China, the later request included `f_pers_province`, matching applicant 1's dynamic-field behavior.
- The page provides conditional `Same as <previous applicant>` helpers for selected fields. These are form-value copy controls; copied values remain ordinary `_1_<field-key>` values in subsequent draft/submit requests rather than defining a separate applicant-copy endpoint.
- Evidence: `evidence/applicant2-dynamic-first.request.bin`, `evidence/applicant2-dynamic-first.response.txt`, `evidence/applicant2-dynamic-latest.request.bin`, `evidence/applicant2-dynamic-latest.response.txt`, `evidence/applicant2-dynamic-complete.request.bin`, and `evidence/applicant2-dynamic-complete.response.txt`.

### Add another applicant

- Route: `/workflow/applicants-information/{issuer}/{applicationId}/edit/{currentApplicantId}`
- Action: `addNewApplicant`
- Observed action ID: `7f5b28275c4d2ca0f875a36fdf42af65b818d4c2a7`
- Live-observed action serialization (`0`): `["{applicationId}", false, "$undefined", "$K1"]`.
  - The second item is the bound workflow flag.
  - `$undefined` is the initial action state supplied by `useActionState`.
  - `$K1` references the submitted FormData.
- Body: the complete current-applicant form is submitted again, using the same `_1_<field-key>` names as the dynamic draft action. In the observed click it contained 21 applicant/visa fields plus action field `0`.
- Predecessor behavior: immediately before the add action, the current form emitted `submitDraftApplicationAndGetFormStructure` with serialization `["{applicationId}","{currentApplicantId}","$K1"]`; protocol clients should preserve this update-before-add ordering when the form has unsaved dynamic state.
- Live result: HTTP `200` with `x-action-revalidated: 1`; the current page remained on the first applicant and the server-side applicant list changed from one entry to two. The new entry was a draft applicant with a new `applicantId`, inherited visa type `short_stay`, and subtype `visa_type_unselected`.
- UI transition: the primary submit label changed to `Continue to Applicant 2`; the new applicant is edited in sequence rather than replacing the current route immediately.
- Capacity: the live component exposed `maxMembers=50`. The initial `group` selector is separately capped at `min(maxMembers, 10)`, while the add-another flow uses the application member limit.
- Evidence: `evidence/add-applicant-step1.request.bin`, `evidence/add-applicant-step1.response.txt`, and `evidence/add-applicant-step2.request.bin`.
- Status: live verified.

### Delete applicant

- Action: `deleteApplicant`
- Observed action ID: `7f1d571c7368b4ed9ba155ac8095b0209539116308`
- Bound arguments include `applicationId`, `issuer`, `applicantId` and a workflow flag.
- Status: source-derived; live verification remains pending.

### Start submission

- Action: `startSubmission`
- Observed action ID: `7f9a4a8331861d71223109a09147f256216fcfb6fe`
- Used after the applicant review confirmation stage.
- Live result: after the confirmation checkbox was selected and `Continue` was clicked, the browser entered `/workflow/partner-services/{issuer}/{applicationId}` and displayed the `Travel insurance` stage. The review page listed both applicants before the transition.
- The direct action request was outside the retained request queue after the navigation; action ID and bound-argument details remain source-derived, while the route transition and resulting page are live-observed.
- Status: route transition live verified; direct request capture pending if the browser session exposes the action again.

### Travel insurance / partner services

- Route: `/workflow/partner-services/{issuer}/{applicationId}`
- Action: `submitPartnerServices`
- Observed action ID: `7fc38f9aa6f2bcdd399603e592c0f5f4cedb5b0bac`
- Bound arguments: `applicationId`, `issuer`, previous action state.
- Submitted field: `_1_travelInsuranceQuotationId`.
- Current default: radio value `already-insured`, label `I am not interested in purchasing travel insurance`.
- Available radio values observed:
  - `41672dde-542b-49cc-a50d-27274ec01ec5`: ZhongAn International Plus insurance; displayed price `¥928.00`.
  - `8fd1cd88-ecaf-4d83-889b-81ce2b43081a`: ZhongAn International Annual insurance; displayed price `¥8,326.00`.
  - `e9c640e6-e212-4ece-b057-e77bd772ffe9`: ZhongAn international Comprehensive insurance; displayed price `¥594.00`.
  - `already-insured`: no purchase selection.
- Live-observed no-purchase serialization (`0`): `[{applicationId},{issuer},{status:IDLE},$K1]`.
- Live-observed no-purchase field: `_1_travelInsuranceQuotationId=already-insured`.
- Live result: HTTP `200`, followed by navigation to `/workflow/appointment-booking/{issuer}/{applicationId}`.
- Evidence: `evidence/travel-insurance-skip.request.bin`; HTTP `200` and the resulting route were observed in DevTools.
- Status: no-purchase branch live verified. Product-purchase branches retain the same field and use the selected quotation UUID; their downstream checkout behavior remains to be observed separately.

### Appointment booking

- Route: `/workflow/appointment-booking/{issuer}/{applicationId}`
- Action: `bookAppointment`
- Source-observed action ID: `7f2955712080d5db8653125d998687703f3d558053`.
- Bound arguments: `applicationId`, `issuer`, `appointmentProcess`; the current page exposes `appointmentProcess=APPOINTMENT`.
- Selected-slot field: `appointment-slot`.
- Selected-slot value format: `{day}_{time}_{labels-joined}`. A standard example is `2027-01-11_11:00_`; the trailing underscore represents an empty labels suffix.
- Slot object fields:
  - `day`: local appointment date, `YYYY-MM-DD`.
  - `time`: local appointment time, `HH:mm`.
  - `labels`: array of service labels. The client recognizes values including `pta` (prime-time appointment); an ordinary standard slot has no prime-time label.
- UI selection behavior: slot buttons are `type=button`; selecting one updates client state and causes a hidden input named `appointment-slot` to be rendered. The selected label is displayed before submission.
- Availability behavior: disabled/unavailable slots have `aria-disabled=true`; protocol clients should submit only a slot currently enabled in the latest page payload. The observed page contained 17 enabled slots.
- CAPTCHA wrapper: the form uses `useCaptchaAction(book, ...)`; transport may additionally include CAPTCHA/risk fields depending on runtime availability.
- Live-observed request fields:
  - `_1_appointment-slot=2027-01-11_11:00_` for the selected standard slot.
  - `_1_captchaToken=`; empty in this successful observation, but runtime CAPTCHA policy may vary.
  - `0=[{applicationId},{issuer},APPOINTMENT,{status:IDLE},$K1]`.
- Live result: HTTP `200`; the selected appointment was persisted and the browser navigated to `/workflow/order-summary/{issuer}/{applicationId}`. The order page displayed the same appointment date/time.
- Evidence: `evidence/appointment-main-chunk.js` and `evidence/appointment-book.request.bin`; HTTP `200` and the resulting route were observed in DevTools.
- Status: standard appointment branch live verified.

### Payment / order summary

- Route: `/workflow/order-summary/{issuer}/{applicationId}`
- Action: `proceedWithPayment`
- Observed action ID: `7f8a41d363bf2c027287f98709fcfba6f1efe3f7dd`.
- Bound arguments: `applicationId`, page language, previous action state. The observed language was `en-us` and initial state was `{status:IDLE}`.
- Primary field: `paymentGatewayId`; submit the selected gateway object's `id`, not its `code` or label.
- Current gateway option:
  - `id=2`
  - `code=pay_later`
  - `label=Pay Later`
  - `method=pay_later`
  - `isOffline=true`
  - Current UI description: pay later at the application centre.
- Current behavior: because exactly one gateway is available, the client selects it automatically; the live radio is `paymentGatewayId=2` and is already checked.
- Conditional fields declared by the payment client:
  - `paymentOption`: gateway-specific choice such as card/QR where offered.
  - `phoneNumber`: required only by gateways that collect a mobile number.
  - These fields are absent from the current `pay_later` branch.
- Gateway codes recognized by the current client include `bnp`, `cmi`, `pay_later`, `ababank`, `k-bank`, `mvola`, `orange`, `binga`, `omt`, `easypay_offline`, `fawry`, `switch`, `fliggy`, and `payvisa`. Availability is server/configuration driven; do not assume every code is enabled for an issuer.
- Action response may return `charge` and `chargeSubmitType`; online gateways dispatch the returned charge through a client-side gateway adapter.
- Live `pay_later` result: Continue advanced to `/workflow/order-summary/{issuer}/{applicationId}/processing`, completed the processing checks, and then navigated to `/workflow/application-summary/{issuer}/{applicationId}`. The final page showed both `Appointment booked` and `Application submitted`.
- Processing-stage Server Action calls observed after the offline branch:
  - Action ID `7f052eae345afd5241c2c543f4e8d9bb0952fcfc3f`, payload `[applicationId,"service_fees"]`, HTTP `200`.
  - The same action ID, payload `[applicationId,"appointment"]`, HTTP `200`.
  - Action ID `7fc8b750080c68b5d3cd43a19871d68f669b06869a`, payload `[issuer,applicationId]`, HTTP `200`.
  - Treat these action IDs as build-specific. Resolve them from the current processing bundle rather than hard-coding them permanently.
- Processing evidence: `evidence/processing-954.request.bin`, `evidence/processing-955.request.bin`, and `evidence/processing-956.request.bin`; all three HTTP `200` statuses were observed in DevTools.
- Source evidence: `evidence/order-chunk-900.js` and `evidence/order-chunk-902.js`.

### Appointment confirmation PDF

- Route: `/workflow/application-summary/{issuer}/{applicationId}`.
- Control: `Print appointment confirmation` (`data-testid=application-summary-print-button`).
- Client behavior: the click handler is `window.print()`; it does not invoke a TLScontact Server Action or business API.
- PDF output is produced by the browser/operating-system print destination (`Save as PDF`), so there is no TLScontact PDF-download endpoint to reproduce.
- Live verification: after the user saved the PDF, the application-summary state remained unchanged and no new TLScontact business POST was observed. Background requests from the embedded map are unrelated to the appointment workflow.
- Automation note: use browser print-to-PDF support after loading the authenticated application-summary page. Do not model this step as an HTTP API call.

## Session expiry / automatic logout

- Action: `logout`
- Live-observed action ID: `005980ecd24813799756fbd81db13874d0b0173073`
- Trigger: the review route mounted `AutoLogout` after determining that the current session was no longer valid.
- Body: plain-text React action payload `[]`; no applicant fields.
- Response: HTTP `200`, `x-action-revalidated: 1`, and expired `_auth_session`, `_analytics_account_type`, and `_analytics_workflow_type` cookies.
- Result: the page rendered the signed-out `401` state and offered a `/login` link. This request is a session-lifecycle action, not part of applicant submission itself; the preceding final `submitApplicant` had already returned its review-route redirect.
- Evidence: `evidence/post-final-transition.request.bin`. The response body was evicted, but response headers and the live `401` state were observed.

## Form data notes

- Dates use `YYYY-MM-DD`.
- Boolean radio values use `t` / `f`.
- Sex uses `M` / `F`.
- Country and nationality values use site codes such as `cn`, `nl`, `lt`.
- Visa selection is represented by `f_visa_type` and `f_trav_purpose`; current visa groups and their protocol values are retained in `applicant-form-schema.json`.
- Phone values are submitted as one normalized value in `f_pers_mobile_phone`, including the country prefix.
- Do not hard-code the field list: call the draft/form-structure action after every `changeForm=true` field and rebuild the active schema from its response.
