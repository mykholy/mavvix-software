# Durable lead intake and administration

## Behavior

Contact and agency enquiries are stored before a successful reference is returned. The contact form requires name, phone, service and description; other details are optional. Admin pages at /admin/leads list enquiries, filter/update status and export the current 50-row page as CSV. No email or WhatsApp notification is sent by this feature. A visitor may optionally follow up on WhatsApp.

## Hostinger and durability

Hostinger's Node Web App deployment folders (hbuilds and public_html) are replaced on deploy. Never put SQLite inside them, the source checkout, public files, .next or temporary paths. No private persistent volume was verified for this account: Hostinger required sign-in. Use an external Supabase database for this hosting mode. SQLite support is for a verified private persistent VPS volume.

Reference: https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/

## Recommended setup: Supabase

1. Select/create a project in the user's own account and appropriate region. Review current free-plan limits, inactivity/pause policy and backups. This code does not require a paid plan or promise provider availability.
2. Run database/leads-supabase.sql in that project's SQL editor. It creates dedicated prefixed tables/RPCs, enables RLS and denies anonymous and ordinary authenticated access. It does not drop unrelated tables.
3. Run npm run leads:credentials locally in an interactive terminal. The password is read without echo. Keep the resulting salted hash and random session secret in a password manager. Never paste secrets into chat or source control.
4. Set the following SERVER-ONLY Hostinger environment values:

    NEXT_PUBLIC_SITE_URL=https://mavvix.com
    LEADS_STORAGE=supabase
    LEADS_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
    LEADS_SUPABASE_SECRET_KEY=YOUR-SERVER-SECRET-KEY
    LEADS_ADMIN_PASSWORD_HASH=scrypt:SALT:HASH
    LEADS_SESSION_SECRET=YOUR-RANDOM-SESSION-SECRET
    LEADS_INTAKE_ENABLED=false

Prefer a Supabase sb_secret_... key. Legacy service-role JWTs are supported. These bypass RLS and must never be NEXT_PUBLIC variables, browser code, URLs, logs or Git files.

5. Set LEADS_TRUSTED_IP_HEADER only after verifying the hosting/CDN ingress overwrites it and cannot be bypassed (for example cf-connecting-ip for a verified Cloudflare-only origin). Do not blindly trust X-Forwarded-For. If omitted, a strict site-wide bucket applies (5 new leads / 15 minutes): configure a verified client header and edge protection before ads. Raw IPs are not stored; HMAC actor hashes are used for expiring counters.
6. Deploy and run npm run leads:check with server environment values. This reads readiness/schema/admin configuration; it inserts no records and is not an end-to-end write test.
7. Set LEADS_INTAKE_ENABLED=true and redeploy. GET /api/leads returns enabled only when activation, credentials and storage health succeed.
8. Submit one explicitly labeled test request. Verify its reference in /admin/leads, status update, CSV export and presence after restart/redeploy. Do not declare collection live before that acceptance test.

## SQLite alternative

Use Node >=22.13, built-in node:sqlite, one app instance on a local filesystem supporting SQLite locking, and a verified private durable directory outside deployment releases. Example configuration (the path is a PLACEHOLDER, not a known Hostinger volume):

    LEADS_STORAGE=sqlite
    LEADS_SQLITE_PATH=/ACTUAL-VERIFIED-PRIVATE-DIRECTORY/mavvix-leads.sqlite
    LEADS_SQLITE_DURABLE=true
    LEADS_ADMIN_PASSWORD_HASH=scrypt:SALT:HASH
    LEADS_SESSION_SECRET=YOUR-RANDOM-SESSION-SECRET
    LEADS_INTAKE_ENABLED=true

Production refuses known public, temporary and deployment paths. SQLite uses WAL, FULL synchronous writes, prepared statements and transactions. Keep DB/WAL/SHM private. Use an online SQLite backup or coordinated filesystem snapshot; copying just the live main DB may omit WAL records. Test restore and persistence through redeploy.

## Authentication, privacy and abuse controls

Server-side admin authentication, separate layout without GA4, no-store/noindex and frame denial. Sessions are signed, HttpOnly, SameSite=Strict and eight hours long; production cookies use Secure/__Host. Password/secret rotation invalidates sessions. Logout clears this browser cookie, not a copied stateless token, which expires within eight hours.

Intake validates schema and streamed JSON byte limits, checks browser origins, honeypots and shared durable rate limits. An idempotency UUID plus normalized payload hash gives the same receipt on retry; changed details with the same UUID return 409. Editing creates a fresh key. A new UUID is not silently discarded merely because its contact details match another enquiry.

The previous webhook-only intake is replaced. LEADS_WEBHOOK_URL and LEADS_WEBHOOK_TOKEN no longer enable collection; no old external destination is silently reused.

Only allowlisted UTM fields, initial landing path and referrer origin are recorded. Query strings and referrer paths are excluded. The functional session attribution survives internal navigation. lead_submit_success is emitted only after a valid storage receipt, without customer details or reference IDs. Review GA4 Enhanced Measurement separately for automatic outbound/form tracking.

CSV cells neutralize formula prefixes. Exports contain private contact data and require authentication; export further records by changing pages. There is no public lead list or deletion endpoint. Review stale records under the company's chosen retention policy; this release does not automatically delete customer records.

## Tests and release status

- npm run leads:test: real SQLite persistence through an independent process restart, dedupe/conflict, rate limits, status/pagination, byte limits, origin/CSV safety and session/password rotation.
- npm run leads:test:http: synthetic local Next server on 127.0.0.1:4177; public submission, receipts, retry, auth, CSRF, status, CSV and logout. Keep this port free. It never targets production or sends messages.
- npm run leads:test:sql: isolated PostgreSQL/PGlite test. Install @electric-sql/pglite@0.5.11 in a temporary directory and set PGLITE_MODULE to its dist/index.js file URL. This optional test dependency is intentionally not added to production dependencies.
- npm run lint; npx tsc --noEmit; npm run build.

Before the workspace disconnected: 8 SQLite/auth tests passed on Node 24 and Node 22.23.1; PostgreSQL migration/grants tests passed in PGlite; local development HTTP integration passed; lint, TypeScript and production build passed. Content/analytics/editorial/assets checks passed. Existing SEO-content checks report missing briefs for business-automation/store-setup and six missing llms guide entries; baseline sources were unchanged. Existing smoke also reports the missing business-websites CTA in an article, corroborated on current live main. These are not reported as passing. Original test launchers also required a temporary loopback host binding in the restricted runner.

The workspace then became unavailable during final verification. This branch was recovered through the GitHub connector; final recovered-snapshot build, production HTTP integration and review are NOT verified. No deployed Supabase connection, account credentials, runtime settings, backups or production write/redeploy test has passed. Keep this PR draft until fresh CI/build and configuration checks complete.

The existing main package lock predates its pinned security package versions; no new runtime dependency is introduced here. Regenerate the lock with npm install from a connected checkout before npm ci; Hostinger currently uses npm install.

Database migration is additive. Rollback must preserve stored records. Do not activate intake without tested access, durable storage and a backup/restore procedure.


## Hostinger automatic connection variable aliases

The adapter also accepts SUPABASE_URL and the server-only SUPABASE_API_KEY added by Hostinger, plus SUPABASE_SECRET_KEY / SUPABASE_SERVICE_ROLE_KEY. Explicit LEADS_SUPABASE_* values take precedence. A publishable/anon key is intentionally rejected: the lead tables must remain inaccessible to anonymous clients. Hostinger's database connection alone does not create the required tables or activate intake. No db.js or Supabase SDK dependency is needed because the existing server adapter uses the REST API directly.

## Verified continuation — 24 October 2026

The exact recovered PR files were re-fetched and checked in the restored workspace. Nine storage/auth/environment-alias tests, development HTTP integration, production-build HTTP integration, lint, TypeScript, PostgreSQL/PGlite tests and the production build passed. package-lock.json was regenerated against the existing pinned packages, and npm ci succeeded. No new runtime SDK dependency was needed.

The migration was applied to the user's Supabase project `mavvix` through its SQL Editor. A follow-up query returned schema_ready=true, stored_leads=0, rls_enabled=true, anonymous_read=false and public_user_read=false. This confirms tables/functions and access restrictions, not application-to-database writes.

Hostinger remained on its login page. Its actual environment-variable values, server key type, admin credentials and production write/read/redeploy acceptance are not verified. Live intake remains unconfirmed until those are completed. This continuation supersedes the earlier interrupted-workspace and stale-lock limitations above; existing unrelated SEO-content/smoke findings remain unchanged.
