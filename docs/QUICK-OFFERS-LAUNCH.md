# Quick-offer launch and lead intake checklist

This branch adds bilingual `/ar/offers` and `/en/offers` with scoped, **starting** prices and modifies the contact form to route every contact preference through the existing intake API **only when intake has been verified**.

## Production configuration: do this before paid traffic

The website currently has no built-in persistent database. `POST /api/leads` forwards validated data to an HTTPS receiver. A 200 response alone is not proof of durable storage unless the receiver contract guarantees it.

1. Provision a private receiver for `LEADS_WEBHOOK_URL` that persists leads, assigns a lead ID and notifies the sales owner. This can be an existing internal CRM/API. Never place secrets or CRM tokens in client-side environment variables or Git.
2. Verify receiver authentication and abuse controls (server-side secret/auth in receiver integration, rate limiting/WAF, spam filtering, encrypted storage, retention and restricted operator access). The current route itself does not implement persistent storage or rate limiting.
3. Configure server-only `LEADS_WEBHOOK_URL=https://...` in deployment secrets. A non-2xx response causes the website to report a failure rather than claim successful delivery.
4. Submit one synthetic end-to-end lead in a staging environment; verify the exact lead was saved, timestamped, source attributed and an operator notified. Check WhatsApp-preference, email-preference and failure cases.
5. Only **after that test** set the build-time flag `NEXT_PUBLIC_LEADS_API_ENABLED=true`. Rebuild/redeploy Next.js: `NEXT_PUBLIC_*` values are included at build time. If the flag is absent, the form uses explicit manual WhatsApp/email handoff rather than falsely claiming storage.
6. Test production from mobile with consented synthetic contact details and verify alerting/ownership of follow-up. Never use a real client number for routine synthetic tests without consent.

### Lead payload

`POST /api/leads` expects `contactLeadSchema` fields and optional `attribution`: `landingPage`, `referrer`, `utmSource`, `utmMedium`, `utmCampaign`, `utmContent`, `utmTerm`. The receiver gets `{source:"mavvix-website",submittedAt,lead}`.

The frontend's `dataLayer` is **not** by itself a configured GA4/Meta Pixel connection. Validate analytics tag installation, consent requirements and actual event receipt separately.

## Offer accuracy

Offers are test prices, not guaranteed acceptance, fixed quotations, or evidence of existing production deployments.
- Landing Page Starter: from EGP 3,900; up to five sections using a customizable template, mobile layout, WhatsApp CTA, basic SEO title/description and two revision rounds; content supplied by client.\n- Landing Page Business: from EGP 5,900; up to seven sections, copy structure and an existing lead destination with basic analytics where available.\n- Landing Page Conversion Pro: from EGP 8,900; tailored page, basic event tracking and one existing CRM integration, subject to scoping.
- Lead Intake: starting EGP 7,900; scoped forms, destination and follow-up. Official WhatsApp message automations, BSP fees and AI usage are separately scoped.
- Laravel/API pilot: starting EGP 5,000; one reviewed ticket and agreed acceptance criteria.

No fake screenshots, fabricated social proof or assumed project ROI. Timelines start only after the scope and required inputs are approved.

## Prelaunch acceptance

- [ ] `npm run lint`
- [ ] `npx tsc --noEmit`
- [ ] `npm run build`
- [ ] `node scripts/smoke.mjs`
- [ ] `node scripts/site-integrity.mjs`
- [ ] Check `/ar/offers`, `/en/offers`, mobile layouts, and canonical/hreflang/sitemap.
- [ ] Verify production lead intake, mobile WhatsApp handoff and CRM/email notifications.
- [ ] Review copy and pricing with Mavvix owner before merging.
- [ ] Publish only after passing checks and confirming deployment source and host.

## Sales launch

The next sale-first sequence is: send the quick-offer page to 10 prior qualified leads and agency prospects where relevant; deliver permission-based personalized outreach with one observable problem per prospect; follow up only where appropriate; request a 50% project deposit against an agreed statement of work; record cash collected and delivery hours.
