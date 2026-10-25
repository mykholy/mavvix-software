# Mavvix — Marketing readiness release (25 October 2026)

## What has been changed (this branch)
- A signed, HttpOnly, same-site, 7-day functional cookie is issued on a **healthy** lead-API GET. A normal browser keeps this cookie and receives its own 5-per-15-minute submission bucket if no verifiably trusted reverse-proxy IP header has been configured.
- Invalid cookies share the conservative unidentified-visitor limit; malicious clients that deliberately rotate cookies can still evade browser-level limits. Before scaling spend, add WAF/bot rules or server-verified Turnstile if abuse appears. This is NOT a bot-proof CAPTCHA solution.
- Optionally notify company personnel through Resend, only for the first successfully stored copy of each lead. The summary is minimal, does not include the free-text description, and notification failure never changes a stored lead receipt.
- Added a clearly labeled bilingual **scripted** AI customer-service demonstration, with a truthful explanation that there is no live AI model, booking, or real client integration.
- Customized service-page copy for AI / WhatsApp / CRM; linked 8 high-intent articles to appropriate service enquiry routes.
- Improved lead category selection so AI assistant, CRM, and booking automation enquiries are not collapsed into generic software.
- Sorted guides by their existing publication dates, with dates visible on the blog listing, and added the AI demo to the localized sitemap.
- Added a privacy notice for strictly necessary rate-limiting functionality.

## Required Hostinger env for optional email alerts
- LEADS_NOTIFY_RESEND_KEY: newly generated Resend API key, stored server-side only (never NEXT_PUBLIC).
- LEADS_NOTIFY_FROM: a verified **sender address** on the domain verified with Resend, e.g. alerts@your-verified-domain.example.
- LEADS_NOTIFY_TO: a mailbox your company controls where new-lead summaries should arrive.

Until all three are present, email alerts remain OFF. If company policy requires Zoho SMTP rather than Resend, this adapter must be swapped for an audited SMTP transport before enabling notifications. Do not paste keys into GitHub issues or chat.

Official provider instructions: https://resend.com/docs/send-with-nodejs

## Required external, authenticated, manual steps

1. Confirm the production deployment SHA in https://mavvix.com/release.json matches the intended reviewed commit. Hostinger deployment logs confirm actual build success; GitHub Actions without runner jobs do not.
2. Open Google Search Console, select the **mavvix.com** domain property, and submit **https://mavvix.com/sitemap.xml** under Sitemaps. Review or remove stale gym subdomain sitemap only if no longer maintained; no connector write permission for Search Console was available during this task.
3. Verify URL Inspection → Test Live URL for /ar, /ar/services/ai-agent, /ar/services/whatsapp-automation, /ar/services/landing-pages, and /ar/demos/ai-agent. Request indexing as warranted.
4. In GA4, confirm service-account Viewer access to numeric property 560174930 and correct data stream. Keep the private key server-side and rotate credentials previously shared outside the protected hosting environment.
5. Create campaign URLs with explicit **utm_source**, **utm_medium**, **utm_campaign**, **utm_content**; inspect the saved lead attribution and distinguish CTA click, form attempt, confirmed saved lead, qualified lead, and paying customer.
6. Arrange production-approved case studies. Existing portfolio examples must not be represented as delivered client systems without explicit documentation and permission.
7. Inspect the 3 previously reported high-severity **npm audit** issues in the exact lockfile deployed. Security script only pins selected dependencies and does not establish a clean full audit.
8. Open the demo pages on Android and desktop, test Arabic and English, RTL, keyboard navigation and contrast, and confirm that all AI demo flows are presented as simulated examples.
9. Re-test the public contact and agency forms: successful receipt, deduplicated retry, rate limit, failure fallback, and full Supabase storage before spending on Meta Ads.
10. For per-IP limits, only set LEADS_TRUSTED_IP_HEADER if your reverse proxy overwrites that header from trusted proxy state. Do **not** trust client-supplied X-Forwarded-For directly.

## Regression checks (from the cloned repo)

```bash
npm ci
npm run leads:test
npm run leads:test:http
npm run analytics:check
npm run editorial:check
npm run seo:check
npm run lint
npx tsc --noEmit
npm run build
```

## Don't misinterpret analytics
- Session/channel numbers from GA4 are consent-limited and not proof of real customers or lead source completeness.
- The website does NOT implement personal journey reconstruction, session replay, per-person page duration, or heatmaps.
- /api/leads GET only reports public readiness, never private admin customer data. All admin endpoints remain authenticated.
- Alerts may fail even after persistence; always monitor /admin/leads. Email provider credentials must remain server-only.
