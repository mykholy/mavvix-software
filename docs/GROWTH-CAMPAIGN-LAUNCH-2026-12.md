# Growth launch gates — 2026-12-07
## Current
- Black Friday actual delivery off: account spend limit reached, configured ACTIVE. Do not increase account spend limit until campaign intentionally paused and a new budget approved.
- Historical spend EGP 1,929.83, 83 messaging conversations. Tarot contract EGP 7,500; owner confirmed EGP 3,500 collected; attribution to campaign and remaining balance tracked separately.
- Existing /ar/contact uses ContactForm and durable /api/leads when enabled. Public GET returned enabled:true on review; this is not proof of successful submission or notification delivery.
- Existing /ar/partners is agency delivery/white-label, not commission partner recruitment; preserve it.

## New prototype routes
/ar/campaigns/home-care, /ar/campaigns/travel, /ar/campaigns/construction, with English equivalents. Noindex pending review. Reuse existing contact form and attribution. No production writes or test submissions performed. No client branding, screenshots or numerical results until owner-approved. 
## Before release and paid traffic
1. Add consent-cleared real public-site screenshots, mobile captures, and short product walkthroughs. No private admin data. Verify availability, actual functionality and permissions.
2. Approve sector starting price and scope; add explicit budget and timing fields visible/required for campaign use while preserving existing contact route behavior. Include company name and decision-maker role; validate server-side. Keep personal data out of analytics and URL parameters.
3. Run npm install, npm run lint, npx tsc --noEmit, npm run leads:test, npm run build, SEO/content/analytics/brand checks and desktop/mobile RTL/LTR smoke. Test form end-to-end in staging, durable receipt, CRM/admin notification and UTM attribution, deduplication. Do not create dummy production leads.
4. Track verified submission, qualified lead, proposal, cleared deposit, won/lost, collected revenue and fulfillment cost; no synthetic Purchase. Consent-aware CAPI and Pixel deduplication. Keep payment flow disabled until verified.
5. Add separate /ar/referral-partners landing and appropriate partner intake, not the existing agency form; 10% referral and up to 15% closing proposed pending approved terms, commission on eligible collected revenue, no upfront fee or guaranteed earnings, duplicate lead rules, cancellation and payout terms. Do not promise salary. Review Meta employment classification if applicable.
6. Initial paid test proposed: partner higher-intent instant form with two creatives, EGP 100/day for five days (budget subject to approval and account constraints). Separate from customer ads. Measure approved partners and qualified referrals, not raw forms. No spend authorized by this document.
7. Launch only one customer sector campaign at a time after QA, budget approval and follow-up readiness. Use UTM campaign/sector identifiers; measure verified leads and paid contracts. Sales/Purchase campaign only when payment signal is validated.

## Second implementation pass
- Added /[locale]/referral-partners, a separate Arabic/English noindex page and a dedicated commission-only application form. Existing /partners unchanged.
- The application uses the existing contact intake contract with requestedService="Referral partner application", businessType="Referral partner", description prefix REFERRAL_PARTNER_APPLICATION. This is a temporary routing convention, NOT a native partner entity. Verify the remote control API, CRM filters, notifications, reporting separation and storage receipt in staging before advertising. Track referral_application_success only after receipt; do not treat it as generate_lead, a qualified sales lead or Purchase.
- Added a campaign-only qualification flag to ContactForm: business type, budget and timing visible and required on campaign pages; original contact behavior unchanged. This is client-side qualification; server-side validation for campaign context and company/decision-maker fields remain a launch gate.
- No public rates advertised until partner terms are approved. No campaign spend or production deployment authorized.
- Before merge: verify backend remote intake compatibility, test validation, failure/retry/idempotency and event separation, mobile/desktop RTL/LTR, and actual form receipts on staging. Add authorized screenshots and approved price, then confirm real conversion flow. No full partner ledger, accounts or payout automation in this PR.

## Latest UI and QA pass
- Website Checks #110 passed before this UI revision. Growth context server validation and company/decision-role fields are now implemented; HTTP regression tests were added and passed in prior CI.
- Sector hero now renders a real interactive local simulation of website, service selection, request and dashboard using sector-specific content and colors. Clearly labeled synthetic data; no lead submission or customer branding. Referral hero includes service tiles and stronger application CTA.
- Added campaign-browser-audit.mjs and a dedicated pull-request workflow: 8 routes × 4 widths (320/390/768/1440) × 2 themes = 64 scenarios. Checks RTL/LTR, theme, form presence, horizontal overflow, browser errors and the three interactive demo steps. Screenshots for 390/1440 uploaded as CI artifacts. The test blocks lead POSTs; no real records created. Browser checks are not a substitute for visual human review.
- Before publishing: inspect screenshots, confirm latest CI, secure rights to actual project captures, approve pricing/commission, verify real staging CRM receipt and source routing. No paid ads or deployment.
