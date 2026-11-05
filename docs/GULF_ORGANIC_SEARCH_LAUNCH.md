# Gulf organic-search launch: SEO / GEO / AEO / measurement

## Scope and editorial guardrails
- Market hub: /ar/markets and /en/markets.
- Expert-reviewed country guides: Saudi Arabia and United Arab Emirates, in Arabic and English.
- The dataset is in src/data/gulf-markets.ts. All new markets MUST have distinct, reviewed buyer questions, practical system examples, an honest service model and useful original content. No automated permutations for cities, keyword synonyms or imagined local branches.
- Service delivery remains **remote from Egypt**. Do not add fake Saudi/UAE addresses, client testimonials, ranking claims, legal compliance claims or fabricated results.
- Country pages answer real questions in visible HTML; JSON-LD Service and FAQPage must match visible content. FAQPage markup does not guarantee a Google FAQ rich result.
- SEO fundamentals also underpin visibility in AI Overviews/AI Mode. There is no guaranteed GEO/AEO shortcut.

## Existing instrumentation — do not add duplicate tags
- Mavvix GA4 measurement ID: G-XFZZ8J7Q4F in src/components/SiteAnalytics.tsx.
- Consent choice: mavvix-analytics-consent-v1; declined visitors do not load optional analytics.
- Event: whatsapp_click (click/handoff intent; NOT a confirmed WhatsApp conversation).
- Dimension: `cta_placement` = gulf_market_saudi-arabia or gulf_market_united-arab-emirates. Legacy source props are normalized to `cta_placement` before they reach gtag; GA4 `source` must remain reserved for actual traffic acquisition.
- Event: contact_form_submit (form attempt) vs generate_lead (only on stored lead receipt); do not equate either with a paid client.
- Microsoft Clarity only loads when NEXT_PUBLIC_MICROSOFT_CLARITY_ID is a real ID AND the visitor accepts analytics. Do not manufacture the ID.
- Do not send names, messages, emails or phone numbers to GA4.

## Checks before merging
1. Run: npm ci && npm run seo:check && npm run analytics:check && npm run lint && npm run build.
2. Verify rendered URLs in ar and en, mobile RTL/LTR layout, internal links, canonical, hreflang, robots, sitemap, schema and all country FAQ answers.
3. Inspect /sitemap.xml and confirm /{ar,en}/markets, /{ar,en}/markets/saudi-arabia, /{ar,en}/markets/united-arab-emirates exist with correctly localized alternates.
4. Ensure /markets URLs return 200 and missing slugs return 404.
5. With analytics consent accepted, verify exactly one page_view per navigation and whatsapp_click with a gulf_market_* source in GA4 DebugView; with declined consent, confirm no optional GA or Clarity loads.
6. Check WhatsApp handoff on mobile and desktop. Clicking a WhatsApp button alone does not prove a prospect sent a message.
7. Verify the new pages do not claim a UAE/Saudi local office or guaranteed compliance/results.

## Manual Search Console launch and KPI workflow
These actions require account access and cannot be inferred from metadata:
1. Confirm mavvix.com property ownership in Google Search Console (Domain property preferred).
2. Submit https://mavvix.com/sitemap.xml.
3. Inspect each of the six new canonical URLs; request indexing if appropriate. **Requesting indexing never guarantees indexing.**
4. Monitor Pages indexing reasons (Discovered/Crawled – currently not indexed, duplicate canonical, robots, soft 404).
5. In Performance, segment **country** = Saudi Arabia / United Arab Emirates and track page, query, impressions, clicks, CTR and position.
6. In GA4, filter new landing paths and compare visits and consented whatsapp_click versus **confirmed qualified leads** from the CRM/leads database. Use a human-reviewed qualification and source record.
7. Assess after 2–4 weeks, then adapt one real segment/service page at a time, not mass-publish generic location pages.

## Current Search Console/GA4 baseline (22 Oct–3 Nov 2026)
- GSC: Saudi Arabia 3 impressions / 0 clicks; UAE 3 impressions / 0 clicks. These are tiny samples, not proof of ranked commercial demand.
- GA4: 13 consented sessions, 10 Unassigned (9 `floating_whatsapp / (not set)` and 1 `contact_form_fallback / (not set)`), 3 Direct. The event field `source` caused attribution pollution and is renamed to `cta_placement`. Historical acquisition reporting is not retroactively repaired.
- 3 `whatsapp_click` events indicate button clicks only, not conversations; there is no confirmed `generate_lead` receipt in that time period.

## Attribution caveats
- Search Console measures search visibility; GA4 measures consented site behavior. Neither alone proves a lead or booking.
- The "gulf_market_*" event label is a CTA placement, not the user's acquisition channel. Use GA4 session source/medium for attribution.
- Review actual Saudi/UAE search queries before deciding whether to expand to Kuwait, Qatar, Bahrain or Oman.
