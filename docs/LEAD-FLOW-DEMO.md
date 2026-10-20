# Interactive Lead Flow Demo — Acceptance Contract

Routes: `/ar/demos/lead-flow` and `/en/demos/lead-flow`.
Purpose: demonstrate the sequence Inquiry → Qualification → Sample Lead → Status Follow-up **without** pretending there is a deployed customer product.

## Behavior
- Client-side React state only. No network mutation, database writes, cookies or actual customer data.
- Three course selections and two attendance choices; creates one fictitious student inquiry.
- Sample lead number `DEMO-001` appears only after the visitor explicitly creates it.
- Interactive lead status stages: New → Contacted → Qualified → Closed. Reset clears the in-memory sample.
- All copy is localized to Arabic/English. Arabic direction follows the site layout.
- Visual disclaimer: this is not WhatsApp Business Platform, a production CRM, or a live booking backend.
- Prominent contact CTA offers actual scoping and pricing; no false claims of customer wins or conversion uplift.

## Manual QA before merge
1. Build: `npm ci && npm run lint && npx tsc --noEmit && npm run build`.
2. Smoke: `node scripts/smoke.mjs` and `node scripts/site-integrity.mjs`.
3. Check both localizations at 360px, 390px, 768px and 1440px, in Light and Dark.
4. Select each course, move to attendance and back, create sample, change 4 pipeline statuses, reset.
5. Verify every button is keyboard reachable and clearly focusable. Check no sideways scrolling.
6. Verify no XHR/fetch is sent from demo interactions and no real user data is requested.
7. Check sitemap, canonical, hreflang links and homepage/portfolio/footer links.
8. Verify site lead form still truthfully describes whether data is stored before any paid campaigns.

This PR is not production deployment. Keep `main` stable until the checks pass and the deployment preview is reviewed.
