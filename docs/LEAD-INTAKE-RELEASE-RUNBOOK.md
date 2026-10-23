# Mavvix website: lead-intake release runbook

Last reviewed: 2026-10-23. Applies to `/ar/contact`, `/en/contact`, and both `/partners` routes.

## What changed
- Both public forms can post validated enquiries to the existing `/api/leads` route, but only if a destination is configured server-side.
- `GET /api/leads` returns `{"enabled":true|false}` with `Cache-Control: no-store`. No secret or destination URL is exposed.
- `POST /api/leads` distinguishes `leadType: "contact" | "partner"`, validates the respective payload, limits request size, creates a request UUID, and delivers to a configured HTTPS webhook.
- Both forms keep *manual handoff* if not configured. Errors never display a false successful submission, and direct WhatsApp/email links are preserved.
- `NEXT_PUBLIC_LEADS_API_ENABLED` is no longer required; server state determines availability at runtime.

## Required production configuration
Set these in the deployed Next.js server environment (never in a public client-side variable):
```env
LEADS_WEBHOOK_URL=https://your-private-lead-receiver.example/lead
LEADS_WEBHOOK_TOKEN=long-random-secret
```
Do not commit real credentials. The token is optional in code for backwards compatibility; a protected endpoint using the token is strongly recommended. When set, the server sends `Authorization: Bearer <token>`.

Never configure a webhook to respond 2xx just because it received an HTTP request. The receiver must **persist the lead durably and enqueue its notification** (or make an equivalent atomic durable acceptance) before returning 2xx. Failure/timeout must return non-2xx. Deduplicate `requestId` and avoid notifying twice after retries. The browser sends a stable UUID in `Idempotency-Key` for retries of one form submission; the server validates and forwards it.

Webhook body:
```json
{
  "source": "mavvix-website",
  "leadType": "contact",
  "requestId": "<UUID>",
  "submittedAt": "<UTC ISO timestamp>",
  "lead": {
    "locale": "ar",
    "...": "validated fields, including attribution"
  }
}
```
For partner enquiries the type is `partner`; partner fields are name, agency, email, website, need, model, timeline, brief, preferredChannel and optional attribution.

## Receiver implementation and abuse controls
1. Authenticate the private webhook request; never expose the token or the receiver URL to the browser.
2. Store the full lead with unique request ID, source, received time and status `new`.
3. Send a notification to the official company inbox/CRM *after* committing the record, with idempotent retries. Monitor failed notifications and dead-letter queues.
4. Add edge/WAF or shared-store IP and bot rate limiting to `/api/leads`. The Next.js handler bounds payload size but **does not by itself provide cross-instance rate limiting or CAPTCHA**.
5. Encrypt/limit access to personal information; define retention/deletion workflow and publish matching privacy terms. Don't send personal information to GA4/Meta.
6. If the receiver cannot be verified, leave the production webhook unset: both public forms will transparently use manual handoff.

## Release acceptance checklist
- `GET https://mavvix.com/api/leads` reports enabled only when a valid destination is configured.
- A synthetic test contact lead returns success **and is visible in durable storage**; alert is received.
- A synthetic partner lead returns success **and is visible in durable storage**; alert is received.
- Failed webhook (502) and missing configuration (503) show truthful fallback UI; users can still manually send.
- Re-submit, double-click, slow connection, mobile browsers, English/Arabic, and invalid fields are tested.
- GA4 DebugView shows `lead_submit_success` after success only, while `contact_handoff_open` and `partner_inquiry_open` denote manual intent rather than a confirmed lead.
- Measure mobile Lighthouse / CWV; verify canonical/hreflang, sitemap, all pages, icons and responsive layouts before declaring production ready.
- Run: `npm run lint && npx tsc --noEmit && npm run analytics:check && npm run seo:check && npm run build && node scripts/smoke.mjs && node scripts/site-integrity.mjs`.

## Operational go/no-go
**Code merge is not proof of delivery.** Confirm the hosting platform deployed the target Git SHA (including `/api/version` when available). Launch large paid campaigns only after the form-to-database-to-alert path and required mobile/analytics checks actually pass.
