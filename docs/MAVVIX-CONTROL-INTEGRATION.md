# Mavvix Control — staged integration (not switched on)

## Architecture

- Existing public Next.js forms keep POSTing **same-origin** to `/api/leads`.
- Optional remote provider `LEADS_STORAGE=remote_api` forwards server-to-server to `https://dash.mavvix.com/api/v1/leads`.
- `MAVVIX_CONTROL_TOKEN` is read **on the Next.js server only** and must never use `NEXT_PUBLIC_`.
- Laravel dashboard persists in MySQL and owns the live CRM only **after cutover**.
- The old provider remains active when `LEADS_STORAGE` is `supabase` or `sqlite` (no behavior change).

## Required private Next.js environment variables (staging only)

```dotenv
LEADS_INTAKE_ENABLED=true
LEADS_STORAGE=remote_api
MAVVIX_CONTROL_URL=https://dash.mavvix.com/
MAVVIX_CONTROL_TOKEN=<raw-32-byte-plus-secret>
LEADS_SESSION_SECRET=<existing-secret-for-actor-hash>
```

Laravel must use `MAVVIX_INGEST_TOKEN_SHA256` = SHA256 of the *raw token*. Ensure the dashboard is deployed with DB migrations, an admin account, TLS and mandatory 2FA before opting in.

## Must-pass acceptance tests before flipping production

1. `GET https://dash.mavvix.com/api/v1/health` verifies DB readiness and returns `ok:true`. It must return 503 if DB is unavailable.
2. From the **staging** public contact form, submit synthetic details. Expect the same accepted `MV-...` receipt and inspect the row in Laravel CRM.
3. Repeat with same idempotency key: expect no second record. Change payload with same key: expect 409. Validate rate limiting by actor, and 401 for missing/wrong Bearer.
4. Test partner enquiry, admin lead status change, history, backups, and persistence across deployment.
5. Verify GA4 `generate_lead` fires only after durable receipt; no duplicate key-event on retry.
6. Export/reconcile existing Supabase leads separately; the old `mavvix.com/admin` dashboard lists only the *old* provider while `remote_api` is active. Use `dash.mavvix.com/admin` for new leads after cutover.
7. Rollback: restore the old `LEADS_STORAGE` and its original configuration; consider any leads received during cutover before restoring older storage to avoid missed records.

**Never merge/deploy without full runtime tests and a deployed dashboard.** Source-only integration does not imply a working production CRM.
