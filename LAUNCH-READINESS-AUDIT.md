# Velox Logistics — Launch Readiness Audit

**Audit date:** 2026-12-29  
**Audit branch:** `launch-readiness-audit`  
**Baseline:** `rebrand-velox-logistics`  
**Scope:** Repository review, Supabase project checks, Edge Function inspection, and launch-risk triage.

## Executive status

**Launch status: NOT CLEARED.** This is an initial technical audit, not a completed end-to-end browser or penetration test. No production data, schema, Edge Functions, DNS, or live customer-facing workflows were changed during this audit.

## Confirmed findings

### P1 — Customer support intake has no effective per-IP rate limit
File: `supabase/functions/customer-enquiry/index.ts`

The handler checks `recentRequests` before routing, but support actions return from `handleSupportAction` before the map is updated. The map is updated later in the standard contact/quote/shipment flow. Consequently, `create_ticket`, `customer_message`, and related support actions do not populate the per-IP limiter. The limiter is also in-memory and instance-local, so it would not be a robust production control even after moving the update.

**Required:** Add durable rate limiting (e.g. database/Redis-backed counters with time windows), apply it to every public support action, and add abuse controls for ticket creation and customer replies. Verify limits across multiple Edge Function instances.

### P1 — Shipment tracking RPC is publicly executable as SECURITY DEFINER
Database function: `public.track_shipment(p_tracking_number text)`

Supabase security checks flag execution by both `anon` and `authenticated`. The function currently has a fixed search path and returns a deliberately limited tracking projection (tracking number, origin/destination countries, weight, service, status, and location history), not customer names or email addresses. Public execution appears consistent with the website's unauthenticated tracking feature, so do not simply revoke access or disable tracking.

**Required:** Keep public tracking intentional and narrowly scoped. Review the exposed fields against a documented public-data allowlist; confirm tracking references are sufficiently unguessable; consider a dedicated private schema/API boundary or a carefully constrained function design. Add request throttling and abuse monitoring. Re-run Supabase security checks after any change.

### P2 — Brand system is inconsistent across core pages
- `index.html`: primary `#0B2348`, secondary `#C51F32` (navy/red).
- `tracking.html`: primary and secondary `#C8102E` (red-only).
- `ship.html`: primary `#1268C4`, secondary `#F28C28` (blue/orange).
- `admin.html`: uses a separate navy/red admin palette.

**Required:** Confirm the official logo and approved brand palette, then standardize customer-facing pages, admin interface, status colours, buttons, focus states, and generated documents. Do not assume the tracking page's red-only palette or the shipment page's blue/orange palette is authoritative.

### P2 — Leaked-password protection is disabled
Supabase Auth security advisor reports leaked-password protection is disabled.

**Required:** Enable leaked-password protection in Supabase Auth settings, then verify password sign-up/reset behaviour and administrator access. This setting change was not made during the audit.

### P2 — Production-origin policy needs review
The customer-enquiry Edge Function allows `https://raw.githack.com` as an origin alongside the production domain. That preview host is shared infrastructure, not a dedicated Velox origin.

**Required:** Remove shared preview origins from production after preview testing is complete; use a dedicated controlled preview origin if preview submissions are needed. Verify production and preview behaviour separately.

### P3 — Supabase security advisor reports an unused support index
The advisor reports `support_tickets_last_message_idx` as unused. This is not a launch blocker. Review query plans and usage before removing it; do not delete an index based only on a fresh/low-volume project's usage counters.

## Positive controls verified

- Supabase project status: `ACTIVE_HEALTHY`.
- RLS is enabled on all seven inspected public tables: `shipments`, `claims`, `complaints`, `audit_logs`, `admin_users`, `support_tickets`, and `support_messages`.
- Admin table policies use membership in `admin_users` and `auth.uid()`.
- Support ticket access uses a random 32-byte token; the database stores its SHA-256 hash rather than the raw token.
- The shipment-notification Edge Function verifies the bearer token with Supabase Auth and checks membership in `admin_users` before allowing administrative notification actions.
- Both `customer-enquiry` and `shipment-notification` Edge Functions are active.
- `robots.txt` points to the site's sitemap and the CNAME targets `veloxlogist.com`.

## Tests not yet performed

- Live customer form submissions and real email delivery/receipt checks.
- Support ticket creation, customer reply, admin reply, status update, and invalid-token tests in a controlled test environment.
- Unauthenticated/low-privilege/admin authorization tests against production data.
- Browser-based iPhone/Android/tablet/desktop layout testing and Safari/Chrome/Firefox/Edge checks.
- Accessibility keyboard/screen-reader checks, broken-link crawl, console/network error review, and document-download/print checks.
- DNS, TLS/SSL, production deployment and rollback verification.

Live tests must use designated test records and test inboxes; do not submit invented customer details into production or send unsolicited emails.

## Release gates

1. Resolve or formally accept the P1 security findings with documented compensating controls.
2. Standardize the approved brand system across all pages.
3. Leaked-password protection remains disabled by user decision; record as an accepted residual risk and reassess if plan/settings change. Do not treat it as an active work item unless the user reopens it.
4. Restrict production CORS origins.
5. Run controlled end-to-end form, support, email, and admin permission tests.
6. Complete device/browser/accessibility checks.
7. Verify production deployment, domain, TLS, monitoring, backups, and rollback.
8. Re-run Supabase security/performance/health checks and record evidence before release.

**No production release is approved by this report.**


## Follow-up implementation prepared on the audit branch

The customer-enquiry rate-limit remediation has now been prepared in source control on `launch-readiness-audit`:

- Replaced the Edge Function's instance-local in-memory limiter with a database-backed RPC call.
- Added separate 10-minute limits for public ticket creation (4), customer replies (12), thread reads (60), and each public contact/quote/shipment form (5), keyed by a SHA-256 digest of the client IP and action category.
- The Edge Function fails closed with HTTP 503 if the limiter cannot be reached or a client IP cannot be determined; over-limit requests receive HTTP 429.
- Added migration `supabase/migrations/20261229090000_customer_enquiry_rate_limits.sql`, which creates a private rate-limit table and an atomic upsert RPC. The RPC is executable only by `service_role`; the private table is not granted to `anon` or `authenticated`.

**Deployment status: NOT DEPLOYED.** The migration has not been applied to Supabase and the Edge Function has not been deployed. Apply the migration first, deploy the matching Edge Function second, then test allowed requests, threshold behavior, window reset, and fail-closed behavior in a controlled environment. Do not deploy the Edge Function before the RPC exists.

The limiter table requires periodic cleanup of expired buckets. Configure an approved scheduled cleanup after deployment and monitor table growth.



## Public shipment tracking RPC review

Reviewed the live definition and grants for `public.track_shipment(text)`:

- It is `SECURITY DEFINER` and executable by `anon` and `authenticated`, which is why the Supabase advisor flags it.
- The function uses a fixed search path and explicitly reads `public.shipments`.
- It returns a narrow projection: tracking number, origin/destination countries, weight, service, status, and location-history city/country/timestamp/event. It does not return customer name, email, phone, or the raw shipment JSON.
- The `shipments` table has RLS enabled and its only inspected policy grants row access to authenticated users who are members of `admin_users`. Direct table grants were present for `authenticated` and `service_role`, not `anon`.
- Neither `anon` nor `authenticated` can create objects in the `public` schema.

**Decision:** Do not blindly revoke public execution: unauthenticated tracking appears to be an intentional customer-facing feature, and doing so may break the website. Keep the narrow RPC projection, but verify tracking-number unpredictability/entropy, prevent sensitive location-history values from being stored, and add request throttling/monitoring at the edge. Revisit whether `authenticated` needs execute separately. The RPC has not been changed.



## Tracking-number issuance review

The admin shipment-creation flow requires an operator to type the tracking number manually. It checks that the value is non-empty and not duplicated in the currently loaded client-side shipment list, but it does not enforce a minimum length, a high-entropy format, or a server-side uniqueness constraint in this flow. No automatic secure tracking-number generator was found in the reviewed creation path.

**Risk:** If operators use short or sequential values (for example, the illustrative `VX123456` format shown elsewhere in the interface), public tracking lookups may be enumerable. The duplicate check in the browser is not a security control against concurrent inserts or direct API writes.

**Recommended gate before launch:** Adopt a server-side issuance process using a cryptographically secure random identifier with sufficient entropy (target at least 96 bits), enforce uniqueness in the database, and ensure admin creation uses that process rather than relying on manually chosen identifiers. Keep public tracking output narrowly allowlisted and add edge/WAF throttling plus monitoring. This is a recommendation only; no live issuance behavior or database constraint has been changed.



## Supabase Auth password-security gate

The current Supabase security checks still report **Leaked Password Protection Disabled**. Supabase documents this as an Auth setting that checks candidate passwords against known compromised passwords using the Pwned Passwords service. Supabase states this protection is available on Pro plans and above.

The connected Supabase project tools available in this workflow do not expose a supported Auth password-settings update operation, so this setting has not been changed. Do not claim it is enabled.

**User decision (29 December 2026):** Leave this setting unchanged for now. Record it as an accepted residual security risk, not an active task. Do not change the setting or block the remaining audit work on it unless the user later reopens this decision. The finding remains visible in the security record and should be reconsidered during a future security review.

Current security issue list continues to flag the public `track_shipment(text)` SECURITY DEFINER RPC for both `anon` and `authenticated`; this remains an intentional public-tracking design under review, not an item to blindly revoke.



## Shipment-request acknowledgement reliability review

Static inspection of `ship.html` and `supabase/functions/customer-enquiry/index.ts` found that the billing notification email is sent first, then a customer acknowledgement is attempted. If the acknowledgement failed, the Edge Function still returned a generic success response and the page promised the customer an email within a few minutes.

**Prepared correction on the audit branch (not deployed):**
- The Edge Function now returns an explicit `customerAcknowledgementSent` result for shipment requests.
- The shipment page now distinguishes a sent acknowledgement from a failed acknowledgement and tells the customer to contact `billing@veloxlogist.com` if the request was received but the email confirmation could not be sent.
- This does not change billing review, payment, booking, or tracking behavior.

The source was inspected statically only. No production form submission or email was sent. The change requires controlled test-inbox verification before deployment.

## 29 December 2026 — launch-audit progress addendum

This addendum supersedes earlier statements in this report where later evidence is available.

### Shipment email test
The user confirmed that a clearly labelled test shipment request was submitted and that both the customer acknowledgement reached the supplied test inbox and the Billing notification reached `billing@veloxlogist.com`. Record this as **passed by user confirmation**; it was not independently inspected by the assistant. This confirms that the tested live shipment email path worked at that time. It does not establish that every form path or support workflow is tested.

### Support and rate-limit changes prepared on the audit branch
- New support access links have a 30-day expiry; existing links receive a 30-day grace period when the migration is applied.
- Customer ticket creation and reply responses expose email-delivery confirmation flags; the support widget displays warnings when delivery cannot be confirmed.
- The customer-enquiry function now uses a database-backed rate-limit RPC rather than an in-memory map. The corresponding migration is not applied to production.

- Support email transport exceptions are now caught and reported as an unconfirmed delivery result, so a transient Resend/network failure does not unnecessarily turn an already-created ticket into an opaque failed request. This is static source verification only.
- Static review found the support widget polls the thread every six seconds. The thread-read allowance was raised from 60 to 150 requests per 10 minutes to avoid normal polling exhausting the limit. This is a source-level correction only; no runtime load test has been performed.

### Production/live status
The live Supabase `customer-enquiry` Edge Function was inspected and remains version 7, with the older in-memory limiter and without the new support token expiry and delivery-status behavior. The audit-branch changes are not live. The rate-limit and support-expiry migrations have not been applied, and no updated Edge Function has been deployed.

### Remaining verification
Customer support end-to-end tests, migration tests, rate-limit threshold/window-reset/fail-closed tests, browser/mobile checks, authorization checks, and the full launch review remain outstanding. **Release status remains NOT CLEARED.** No production deployment is authorized by this addendum.

## Tracking-number issuance improvement — audit branch only

- The inspected Supabase schema reports `public.shipments.tracking_number` as a unique column. This provides a database-level duplicate guard for inserts.
- The admin shipment form no longer accepts a manually typed tracking number. It generates a `VX` reference using 16 cryptographically random bytes (128 bits) and renders the field read-only. If secure browser randomness is unavailable, generation fails rather than falling back to a predictable value.
- The admin still performs its existing client-side duplicate check; the database unique constraint remains the authoritative collision guard.
- This is a client-side secure-random generation improvement, not a server-side issuance service. No database change or production deployment was made. The change needs browser testing and a controlled collision/error-path test before release.


## Support workflow UX hardening — audit branch only

Two additional support-interface improvements have been committed:

- The admin support inbox now catches rejected network/function calls for status changes and replies, restores the previous status selection after a failed status update, and presents a clear reply failure message. After a successful admin reply, the inbox refresh preserves the customer-email delivery result so the warning is not lost when the conversation re-renders.
- The customer support widget checks the locally stored access-token expiry before starting its polling session. If the stored expiry has passed, it clears the expired browser session and presents the new-ticket form with an explanation that the customer can start a new conversation or contact Velox Support. Server-side token expiry enforcement remains authoritative.

**Verification:** Both modified JavaScript files passed JavaScript syntax parsing and targeted source assertions. This is static verification only; no browser interaction, live ticket, email-delivery, expiry-boundary, or mobile test has been performed. Changes are on `launch-readiness-audit` only and are not deployed.


## Support follow-up reliability batch — audit branch only

- Admin ticket status update failures now remain visible inline in the support inbox; the selected status is restored without replacing the entire inbox view.
- If a customer support link expires or is rejected while the conversation is open and polling, the widget now stops polling, clears the expired local session, and returns to the new-conversation form with an explanatory message. Server-side expiry checks remain authoritative.
- Both `admin-support.js` and `support-widget.js` passed JavaScript syntax parsing and targeted source assertions after these changes.

**Limitations:** Static verification only. No live API, database, browser, email, or mobile tests were performed. These changes remain on `launch-readiness-audit` and are not deployed.

## Rate-limit client IP trust hardening — audit branch only

- The customer-enquiry Edge Function now derives the rate-limit key only from the Cloudflare-provided `cf-connecting-ip` header. It no longer falls back to client-supplied `x-forwarded-for`, which could allow a caller to rotate spoofed values and evade per-IP throttling if that header is not overwritten by the trusted proxy.
- If the trusted header is absent, rate-limited public actions fail closed with HTTP 503 rather than using an untrusted address.
- **Verification still required:** confirm the deployed Supabase/Cloudflare Edge runtime supplies `cf-connecting-ip` on real requests before deploying this change. No live function was deployed and no production request was made.

## Rate-limit storage maintenance — audit branch only

- Added an indexed `updated_at` column path and a restricted `prune_customer_enquiry_rate_limits()` maintenance RPC to the rate-limit migration. It deletes buckets inactive for more than 24 hours and returns the deleted-row count.
- Execution is restricted to `service_role`; public, anonymous, and authenticated roles are explicitly revoked.
- **Operational gate:** configure and verify an approved scheduled invocation after the migration is applied. The migration and function are not applied to production, and no cleanup job is scheduled or tested.

## Shipment acknowledgement resilience batch — audit branch only

- The shipment page now uses warning styling when the request was received but the customer acknowledgement email could not be confirmed. The request remains treated as received, so the form can reset without misleading the customer into thinking the shipment request itself failed.
- The Edge Function now catches a network/transport exception specifically around the customer acknowledgement attempt. If Billing's notification was already accepted, an acknowledgement transport failure is reported as `customerAcknowledgementSent: false` rather than falling into the outer handler and returning a generic submission failure that could cause duplicate resubmissions.
- **Verification:** source-level change only. No live shipment request, email, browser test, or production deployment was performed. Controlled test-inbox verification remains required.

## Admin shipment creation and script integrity batch — audit branch only

- New shipment IDs now use the highest existing numeric ID plus one rather than the current array length, avoiding accidental ID reuse after records have been removed.
- Shipment issuance now uses a direct database `INSERT` rather than the general synchronization helper. This is important because the helper updates an existing row when it finds a matching tracking number; a direct insert preserves the database unique constraint as a collision guard and cannot silently overwrite another shipment.
- If the database reports unique-constraint violation `23505`, the admin form generates a fresh cryptographically random tracking reference and retries, up to three attempts. The generated reference field is updated to match the value being saved.
- Admin feedback now distinguishes a shipment successfully saved from a shipment whose email notification could not be confirmed.
- Fixed an embedded invoice-template `</script>` closing tag that prematurely terminated the admin page's inline script during HTML parsing. The full inline admin script now passes a JavaScript syntax parse check after this correction.
- **Verification:** static source inspection and JavaScript syntax parsing only. No browser interaction, Supabase insert/collision test, notification delivery test, or production deployment has been performed. Release remains NOT CLEARED pending controlled verification.
- The same invoice-print template issue was found on the shipment page: nested script closing tags inside the template string could terminate the page's main inline script early. Those embedded closing tags are now escaped. The complete main shipment-page inline script passes JavaScript syntax parsing after the repair.

## Tracking lookup, shipment timeline and database synchronization batch — audit branch only

- Public tracking lookup now rejects malformed tracking references before calling Supabase (3–64 uppercase letters, digits or hyphens) and checks that the Supabase client is initialized. The existing public RPC remains the source of tracking data; its reviewed response contains only the approved tracking fields and ordered location-history fields.
- Admin shipment synchronization now uses a single database upsert on the unique `shipments.tracking_number` constraint for shipment updates. This replaces the previous read-then-update/insert path for shipment rows and avoids a race between checking for a row and writing it. New shipment creation remains insert-only so a duplicate tracking reference is rejected and retried rather than overwriting an existing shipment.
- Status changes now wait for the cloud save before showing success or refreshing the table. Failed saves restore the previous status, approval flags, customs fields and complete prior timeline.
- Quick timeline events now wait for the cloud save before showing success or clearing the form. On failure, the added event is rolled back and the user is asked to retry.
- Status rollback now handles older records whose `locationHistory` is missing or malformed by restoring a safe prior array.
- **Static verification:** the admin inline script and both tracking-page inline scripts pass JavaScript syntax parsing after these edits. The existing `track_shipment(text)` database function was read-only inspected; its response is a JSON object with a narrowly selected field allowlist and location-history entries ordered by their original array position.
- **Not yet verified:** no real browser/mobile interaction, no authenticated admin save, no tracking lookup against a test shipment, no live collision test, and no email delivery test. No database migration or live deployment was performed. Release remains NOT CLEARED pending controlled end-to-end testing.


## Shipment operations and public tracking integrity — audit branch only

- Shipment edits now keep the issued tracking reference read-only, validate required sender/recipient contact details, validate weight, optional charge and currency, and wait for the shipment upsert to succeed before reporting success. Failed cloud saves restore the previous in-memory and local copy.
- Shipment timeline edits/deletions and manual location additions now save the shipment record to Supabase before confirming success; failed writes restore the prior timeline. Timeline display values and edit-form values are HTML-escaped before rendering.
- Permanent shipment deletion now requires the operator to type the exact tracking reference and rechecks that the selected shipment is still present before deleting the matching database row. Existing database row-count verification remains in place.
- Customs hold/release actions now await the cloud status update before showing success. The public tracking page now preserves the database's stored event order rather than re-sorting by potentially inconsistent manually entered timestamps, and ignores malformed non-object timeline entries.

**Verification:** Inline scripts in `admin.html` and `tracking.html` compile successfully in a JavaScript parser (1/1 and 2/2). No real browser session, admin login/permission test, database mutation, shipment creation/collision test, live tracking query, or production deployment was performed. Those operational tests remain release gates; changes are limited to `launch-readiness-audit`.

### Shipment creation, authorization and audit-trail review — audit branch only

- Shipment creation now refuses to proceed until the authenticated cloud dataset is ready and validates positive numeric weight, optional non-negative charge, and a three-letter currency code before inserting.
- Creation continues to use a 128-bit cryptographically random `VX` reference, direct insert-only database writes, the database unique constraint, and up to three retries for SQLSTATE `23505`. No update/upsert is used for new shipment issuance.
- Source review confirms the admin login and restored-session paths query `admin_users` for the authenticated user and sign out accounts without a matching membership. Existing Supabase RLS remains an independent server-side authorization boundary.
- Shipment status and location/timeline writes now wait for queued synchronization to finish before writing the latest shipment record, reducing the risk of an older queued snapshot overwriting a newer operator update.
- Shipment activity continues to be written to the audit log through the existing `addLog`/`audit_logs` synchronization path. The code path is present, but successful audit-row persistence still requires an authenticated end-to-end test.

**Batch 1 verification status:** Source checks passed for edit validation and rollback, immutable tracking references, typed delete confirmation, status/timeline save ordering, location rollback, customs save feedback, creation validation, cryptographic reference generation, database unique-collision retry, admin-membership checks, and audit-log wiring. `admin.html` inline JavaScript: 1/1 compiled; `tracking.html`: 2/2 compiled. No live create/edit/delete/status operation, real tracking lookup, collision simulation, login/role test, audit-row verification, or browser/mobile test was run. Batch 1 is source-remediated but not operationally certified. Release remains **NOT CLEARED**.

## Batch 2 — customer tracking accuracy and reliability — audit branch only

- Fixed the homepage tracking redirect: both the static-preview path and animated production transition now navigate to the computed `tracking.html?track=...` target instead of an undefined `destination` variable.
- Fixed the tracking section embedded in the homepage: its Track button and Enter key now validate the reference and route to the dedicated tracking page, rather than calling a `runTracking()` function that was not defined on the homepage.
- Hardened the short-lived session prefetch cache: a cached positive result is accepted only when its returned tracking reference matches the requested reference (including the existing `VX`-prefix fallback); malformed or mismatched cached data falls back to a fresh server lookup.
- Corrected timeline status interpretation so `Status changed from <old> to <new>` events are mapped using the destination status, not an earlier status mentioned in the same event. Underscore/hyphen status spellings are normalized. Targeted checks passed for processing, delivered, out-for-delivery, customs hold, and customs release.
- Public tracking continues to call the narrow `track_shipment` RPC and render only operational fields. The read-only RPC check confirmed a known reference returned a matching record and an 18-event array, unknown and blank references returned no record, and the RPC response did not include sender/recipient contact details, customer identity, or billing/payment fields.
- Tracking map rendering now requires all four coordinates to be numeric and within geographic bounds; route labels and map popup text are escaped, and the map safely skips rendering if Leaflet is unavailable.

**Batch 2 verification:** `index.html` executable inline scripts: 4/4 compiled; `tracking.html`: 2/2 compiled. Read-only database checks confirmed the current dataset contains one shipment record with a non-empty reference, a valid history array and status. The known-reference RPC test passed. No real browser session, customer device test, network-failure simulation, or live end-user journey was run.

**Security item carried to Batch 4:** `public.track_shipment(text)` is a `SECURITY DEFINER` function executable by `anon` and `authenticated`. Its current response is narrowly allowlisted and the read-only test did not expose customer/contact or billing fields. Do not revoke public execution without breaking the intended public tracking feature; Batch 4 must review rate limiting/abuse controls, grants, and monitoring.

**Release remains NOT CLEARED.** Batch 2 source remediation is complete; operational browser and mobile certification remains part of Batch 5.

## Batch 3 — customer support and email workflow remediation — audit branch only

- The customer support widget now distinguishes a customer reply saved to the ticket from a support-team email notification confirmed by the email provider. A failed/unconfirmed notification no longer produces the misleading generic “Message sent” confirmation.
- The main Support page now checks the customer acknowledgement and internal support-notification delivery flags returned by ticket creation. If the customer acknowledgement is not confirmed, the page directs the customer to contact `support@veloxlogist.com` and quote the generated ticket reference instead of telling them to check an email that may not arrive.
- Reconnected the legacy Support page chat input to the secure support widget: typed chat text is transferred into the new-ticket message field or the active conversation reply field. If the secure widget is unavailable, the control falls back to the support email address.
- Hardened the admin ticket-status action: it now requests the updated ticket reference and returns a not-found response if the database did not update exactly one ticket, instead of reporting success after a no-op update.
- Source review reconfirmed that administrator replies and status changes pass through the authenticated-user and `admin_users` membership check; customer thread reads/replies require a matching SHA-256 token hash and a non-expired server-side timestamp. Support email transport exceptions are caught and surfaced as unconfirmed delivery rather than silently treated as successful delivery.
- The audit branch includes the 30-day support-token expiry migration and the durable database-backed rate-limit migration. Neither migration has been applied to production. The live Supabase `customer-enquiry` function remains version 7; the updated branch function has not been deployed. Resend remains the transactional email sender; this does not replace Zoho Mail mailbox hosting or inbound customer replies.

**Static verification:** `support-widget.js`, `admin-support.js`, and all 3 inline scripts in `support.html` compiled in a JavaScript parser. Targeted source assertions passed for customer email-result handling, support-page acknowledgement handling, legacy chat message transfer, admin ticket-update row verification, admin membership checks, server-side token expiry, and caught support-email transport errors.

**Not tested:** no real ticket creation, customer reply, admin reply/status change, email delivery/receipt, expiry boundary, rate-limit threshold, multi-instance abuse scenario, browser/device journey, or live database mutation was performed. Idempotent retry protection for a customer message after an ambiguous network timeout remains an operational risk to test and, if needed, address in a later hardening pass. Preview-origin removal and trusted Cloudflare client-IP verification remain pre-deployment gates. No migration was applied and no Edge Function was deployed.

**Batch 3 source remediation is complete; operational certification is not. Release remains NOT CLEARED.**


## Batch 4 — Supabase database and security review — audit branch only

### Live read-only findings (29 December 2026)
- Project `msuoujruonzugtojukkq` is `ACTIVE_HEALTHY` on PostgreSQL 17.11.0.018.
- RLS is enabled on all seven inspected application tables: `shipments`, `claims`, `complaints`, `audit_logs`, `admin_users`, `support_tickets`, and `support_messages`. The policies inspected restrict application rows to authenticated administrator membership; `admin_users` has an authenticated self-membership SELECT policy.
- **High-priority privilege finding:** live grants gave `anon` all table privileges on `admin_users`, `support_tickets`, and `support_messages`, including `TRUNCATE`. `authenticated` also had `TRUNCATE` on those and the other application tables. RLS does not apply to TRUNCATE, so RLS alone is not a sufficient defence. Anonymous row operations were blocked by the absence of anon RLS policies, but the TRUNCATE grant bypasses that row policy boundary.
- The public `track_shipment(text)` RPC is `SECURITY DEFINER`, owned by postgres, and intentionally executable by `anon` and `authenticated`. Its inspected SQL returns only tracking reference, origin/destination countries, weight, service, status, and a limited location-history projection; it does not return sender/recipient contact or billing fields. Anonymous and authenticated roles cannot CREATE objects in `public`. Public tracking was preserved rather than broken by revoking the RPC.
- The live tracking RPC previously used `search_path = public, pg_temp`. The new audit migration pins it to `pg_catalog, public, pg_temp` and explicitly re-grants only the intended tracking RPC access.
- PostgreSQL default privileges for objects created by the `postgres` owner in `public` were broad for `anon` and `authenticated`. The new audit migration removes those default table, sequence and function grants for future objects, requiring explicit grants for any future public API.
- Live `customer-enquiry` remains Edge Function version 7 and still uses the older in-memory rate limiter; the new durable database rate limiter, trusted Cloudflare IP-only logic, server-side support-token expiry and improved delivery flags exist only in the audit branch. The preview origin `https://raw.githack.com` is still in the live CORS allowlist and must be removed before production release.
- Live `shipment-notification` is version 21 with platform JWT verification disabled, but its code manually validates the bearer token with Supabase Auth and checks the authenticated user's `admin_users` membership before notification actions. It uses environment secrets rather than a literal service-role key in the inspected source.
- Supabase security advisors also report leaked-password protection disabled. This remains an accepted residual risk per the prior user decision; it was not changed. The unused `support_tickets_last_message_idx` advisory was not acted on without query evidence.
- Supabase migration history currently lists only `20261229123002_create_support_ticket_and_chat_system`, while the audit branch contains separate rate-limit, token-expiry and new hardening migration files. The migration history/source mismatch needs reconciliation before a controlled deployment; the applied support-system migration's source SQL was not found in the branch migration directory.

### Audit-branch security migration prepared (not applied)
- Added `20261229110000_harden_public_table_grants.sql`: revokes all anonymous privileges from the seven application tables; revokes `TRUNCATE` from authenticated users; removes broad default table/sequence/function grants for future objects created by postgres in `public`; hardens the tracking RPC search path; and explicitly preserves its intended `anon`, `authenticated`, and `service_role` EXECUTE grants.
- This is a prepared migration only. It has not been applied to the live project. No production table grants, RLS policies, Auth settings, or Edge Functions were changed.

**Static verification:** targeted source assertions passed for all seven table revocations, authenticated TRUNCATE removal, future default-privilege hardening, explicit public tracking RPC grants, safe tracking search path, and the audit-branch customer-enquiry database rate-limit/trusted-IP/token-expiry/delivery-status changes.

**Remaining security gates:** apply and verify the migration only after an approved maintenance plan; test normal authenticated admin CRUD after grant changes; confirm anonymous table operations fail and public tracking still works; reconcile migration history/source; configure rate-limit pruning; verify Cloudflare supplies `cf-connecting-ip`; remove preview CORS origin; add upstream rate limiting/abuse monitoring for public tracking RPC; test deployed Edge Function versions and secrets; and run the full browser/mobile/E2E review. Leaked-password protection remains an accepted residual risk. No production changes were made. **Release remains NOT CLEARED.**


## AI customer-care assistant — deployment update (29 December 2026)

- The audit-branch `supabase/functions/customer-enquiry/index.ts` includes the `ai_chat` action, calls Vercel AI Gateway using the configured `AI_GATEWAY_API_KEY`, and pins requests to `nvidia/nemotron-3.5-lightning-free` (currently listed at $0 input/output; provider availability and rate limits may change).
- The function was deployed to Supabase project `msuoujruonzugtojukkq` as **customer-enquiry version 10**, with its existing `verify_jwt=false` setting preserved. A post-deployment read confirmed version 10 is ACTIVE and the deployed source contains the AI chat handler, free model ID, and secret lookup.
- The user confirmed the replacement `AI_GATEWAY_API_KEY` value was saved in Supabase Function Secrets. The key value is not stored in GitHub or this report.
- The existing `support-widget.js` provides the AI chat interface, sends `action: ai_chat`, renders replies as escaped text, and offers tracking and secure support-ticket paths. Its syntax check passed. The supporting CSS file exists. All 30 non-admin HTML pages in the branch reference the shared widget; `admin.html` intentionally does not.
- Targeted static checks passed for the Supabase endpoint, AI action, reply handling, escaped message rendering, ticket fallback, widget CSS presence, customer-page script references, and the required 7M+/50+ metrics.
- **Not yet verified:** no successful AI chat request has been recorded against version 10, so gateway authentication, model response, and customer-facing end-to-end behavior remain unproven. Existing function logs inspected after deployment only showed requests against version 7 from before version 10 was activated.
- The latest website branch is `launch-readiness-audit` at `5b63545308952b75fd0201b05f52253b34f398f9`. The updated widget is present in GitHub, but no new Vercel website deployment has been made. The previously encountered Vercel Hobby daily deployment limit blocked a fresh preview; production was not deployed.
- **Next release gates:** after the Vercel deployment quota resets, create a preview from the current audit branch; test the AI chat from the preview on desktop and mobile; confirm a real AI reply and review Supabase function logs for version 10; test support-ticket handoff and shipment tracking; then complete the remaining Batch 1–5 browser/E2E checks. No production deployment or branch merge is authorized by this update.

**Current status: backend deployed; customer-facing AI assistant not yet end-to-end verified; website preview deployment and full launch certification remain pending. Release remains NOT CLEARED.**

## Batch 4 — security remediation and live verification update (30 December 2026)

**Completed and verified**
- Confirmed the applied `harden_public_table_grants` migration is present in Supabase migration history.
- Verified that `anon` has no table privileges on the seven application tables and that `authenticated` has no `TRUNCATE` privilege. Admin CRUD remains governed by the existing administrator-membership RLS policies.
- Verified that the public tracking RPC remains executable by `anon`, while `authenticated` no longer has EXECUTE. The narrow customer tracking response is preserved; the remaining Supabase SECURITY DEFINER warning is intentional because anonymous customer tracking depends on this RPC.
- Verified the private rate-limit table remains RLS-enabled with no public policies, and its rate-limit RPC is executable by `service_role` only.
- Removed the shared `https://raw.githack.com` origin from the customer-enquiry Edge Function CORS allowlist. Updated the `launch-readiness-audit` branch and deployed the matching function to Supabase as **version 16**. Post-deployment verification confirmed ACTIVE status, production domains retained, and the shared preview origin absent.
- Verified the deployed customer-enquiry function uses the database-backed rate limiter and the trusted `cf-connecting-ip` header.

**Residual limitations / release gates**
- Leaked-password protection cannot be enabled on this Free-plan organization; Supabase documents that it is Pro and above. No paid-plan upgrade was made or authorized. The Auth warning therefore remains open until the organization is upgraded and the setting is enabled.
- The public tracking SECURITY DEFINER warning is an intentional exception, not a defect to suppress by breaking public tracking. Continue to monitor abuse and retain the restricted output projection.
- The private rate-limit table's no-policy informational finding is intentional. The SQL environment does not currently expose a `cron.job` relation, so scheduled pruning was not configured in this pass; monitor table growth and add a supported scheduled cleanup before sustained high-volume operation.
- The live Supabase security advisor now reports only the intentional public tracking warning, the Free-plan leaked-password warning, and the private-table informational notice. No broad RLS relaxation was introduced.
- Browser-based admin CRUD, public tracking, support rate-limit threshold/reset, and email delivery still require controlled end-to-end testing. The website branch has not been deployed to Vercel, and no Vercel deployment was attempted.

**Batch 4 status:** Database privilege hardening and production CORS cleanup are completed and verified. Batch 4 is technically remediated except for the plan-gated leaked-password setting and the documented operational monitoring/cleanup items. Overall launch remains subject to final controlled customer/admin journey and device/browser checks.
