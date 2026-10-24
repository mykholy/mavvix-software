# Mavvix Business Command Center — Hostinger activation

## Routes

- /admin/login — existing scrypt password authentication.
- /admin/dashboard — responsive business metrics and GA4 reports.
- /admin/leads — responsive customer requests, status changes and CSV export.
- /api/admin/insights?days=7|30|90 — authenticated, no-store JSON with Supabase and GA4 data. GA4 statuses: not_configured, unavailable, ready.

No new tracking cookies, public APIs, dependencies or Supabase tables.

## Existing Hostinger server variables (do not change working values)

LEADS_STORAGE=supabase
LEADS_INTAKE_ENABLED=true
LEADS_ADMIN_PASSWORD_HASH=(current scrypt password hash)
LEADS_SESSION_SECRET=(current secret)
SUPABASE_URL=(current project URL)
SUPABASE_API_KEY=(current server secret)

Never put secret values in NEXT_PUBLIC settings or GitHub. Rotate any previously shared secret before production rollout.

## Google Analytics Data API — new server configuration

The public GA4 measurement ID is G-XFZZ8J7Q4F. **It is not the numeric Property ID needed by the Data API.**

1. Google Analytics → Admin → Property details → copy the numeric Property ID of the property containing this website stream.
2. Enable Google Analytics Data API in a Google Cloud project under your control.
3. Google Cloud → IAM & Admin → Service Accounts → create a reporting service account; create a JSON key on your device.
4. Google Analytics → Admin → Property access management → add the service account client_email with **Viewer** role.
5. Set in Hostinger Node.js Web App Environment Variables, server-side:

GA4_PROPERTY_ID=(numeric GA4 property id)
GA4_CLIENT_EMAIL=(service account client_email)
GA4_PRIVATE_KEY_BASE64=(base64-encoded private_key value in JSON)

On your own computer, from the directory containing the JSON key, execute:
node -e "const c=require('./ga4-service-account.json');console.log(Buffer.from(c.private_key).toString('base64'))"

Replace the JSON filename with your actual filename and paste the result ONLY into Hostinger. It is a secret. The GA4_PRIVATE_KEY variable is also supported for PEM, if Hostinger reliably saves multiline values. Never send keys in chat.

Redeploy after changing environment variables. Open /admin/dashboard and check 7, 30, 90 day results.

## Interpretation and privacy

- Leads are read from server-side Supabase. Counts include up to 5000 records; a prominent partial-results warning appears when the limit is reached. Increase scale using server-side aggregate queries, not a browser secret.
- GA4 sessions, active users, new users, page views, engagement, acquisition channels, devices, countries, interaction events, and optionally last-30-minute realtime visitors are read-only aggregate analytics.
- Per-page engagement seconds/view = userEngagementDuration divided by screenPageViews. It is not the precise amount of time any named/individual visitor stayed on a page.
- Existing GA4 tracking is consent-aware. No names, emails, phones, lead descriptions or individual session journeys are sent to this dashboard or to GA4 from this feature.
- GA4 data may not include visitors who refuse analytics, use blockers, or have visits pending processing; Property timezone may differ from lead UTC calendar days. Do not interpret lead count divided by GA sessions as an exact conversion rate.
- User-specific session replay, personal identity or granular per-visitor tracking are deliberately NOT added. Use consent-aware GA4 Path and Funnel Exploration for behavior patterns.

## Acceptance

Run local checks:
npm run lint
npx tsc --noEmit
npm run build
npm run analytics:check
node --test tests/ga4.test.mjs

Verify /api/admin/insights returns HTTP 401 when signed out; with an authenticated session confirm lead totals and export CSV; GA4 disconnected state must show dashes, not fabricated metrics. Validate service-account access and API availability if GA4 reports unavailable. Test responsive RTL display. Recheck Hostinger redeploy version before considering production live. No GA4 runtime API connection has been verified until a real authorized property is connected.

Official docs:
https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart
https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/batchRunReports
