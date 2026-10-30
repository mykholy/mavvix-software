# Mavvix SEO, Search Console, GA4 & Microsoft Clarity — 30 Oct 2026

## Evidence and scope

Audit period: 2026-10-01 through 2026-10-27 for Google Search Console (last complete data available at audit) and 2026-10-01 through 2026-10-29 for GA4. Data was read via the already connected Windsor.ai Google Search Console **domain property sc-domain:mavvix.com** and GA4 property **560174930**. The Search Console domain property covers **subdomains**, not just mavvix.com. These are small samples; do not extrapolate a stable conversion rate or guaranteed rankings.

| Metric | Observed |
|---|---|
| GSC search impressions | 60 (date-level report, 1–27 Oct) |
| GSC search clicks | 6 (4 for mavvix.com, 2 for catalogqa.mavvix.com in page-level report) |
| GSC total CTR | 10%, calculated over tiny site-wide/domain sample; not a reliable target |
| Query: `mavvix` | 4 impressions, 1 click, avg position 1.25 |
| Query: `مافكس` | 12 impressions, 1 click, avg position 2.25 |
| GSC sitemap `https://mavvix.com/sitemap.xml` | 108 submitted, zero errors and warnings, last downloaded 2026-10-29 |
| Other GSC sitemap `https://gym.mavvix.com/?sitemapindex.xml` | 1 error; review only if this subdomain is still maintained |
| GA4 sessions | 12 |
| GA4 page views | 105 |
| GA4 channels | Unassigned 9 sessions, Direct 3 |
| GA4 interaction events | 3 `whatsapp_click`, 1 `contact_form_submit`, 1 `contact_handoff_open` |
| GA4 key events | 0 recorded in source report |

The sitemap and robots.txt currently serve successfully and bilingual routes have hreflang/canonical/structured metadata. Do not rebuild working SEO plumbing just for its own sake. **108 submitted URLs is not a claim that 108 URLs have been indexed.** The available connector does not supply full Pages indexing statuses or URL Inspection results.

## Changes in this PR

1. **GA4 campaign attribution:** manual pageview preserves only short, valid `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_id`, `gclid`, `gbraid`, `wbraid`, `msclkid` values; excludes arbitrary user-entered query strings, emails, and `?service=` values. This addresses a plausible source of `Unassigned` traffic; it does **not** retroactively reclassify previous sessions. Consent remains required.
2. **Real lead measurement:** emits GA4 recommended `generate_lead` only after the lead API returns a confirmed durable receipt, for both standard and partnership forms. Does not mark WhatsApp clicks, mailto opens or handoff as confirmed customer leads. Existing event `lead_submit_success` retained for compatibility.
3. **Clarity setup:** optional `NEXT_PUBLIC_MICROSOFT_CLARITY_ID` project ID; does not load without both a valid project ID and accepted analytics consent. Uses Clarity Consent V2 (analytics granted, ads denied).
4. **Privacy:** masks contact/partner forms in Clarity and removes PII-bearing WhatsApp/email draft URLs from rendered DOM href attributes; adds bilingual Microsoft Clarity privacy disclosure. Withdrawing consent sends Clarity denial/erase signals and reloads to remove the script.
5. **Regression guards:** expands the existing analytics static checks for consent gating, campaign filtering, masked forms, and absence of sensitive draft URLs from DOM anchors.

## Actions still required outside GitHub

- **Microsoft Clarity:** Create or select the Mavvix project at https://clarity.microsoft.com/. Copy its actual Project ID to the Hostinger production environment variable `NEXT_PUBLIC_MICROSOFT_CLARITY_ID` and rebuild. Enable **Consent Mode** in Clarity project settings and use **Strict masking** or audit the site's sensitive surfaces; confirm recordings contain no personal details, URLs, drafts, or confidential content. No Clarity project/account was connected to this session, so its actual dashboard was **not** audited.
- **GA4:** In property 560174930, confirm the production data stream ID `G-XFZZ8J7Q4F`; in Admin mark **only `generate_lead`** as a lead key event after an end-to-end successful stored-lead test. Do not mark `contact_form_submit` or `whatsapp_click` as a sale. Verify pageviews and attribution in Realtime / DebugView after opting into analytics, using a test UTM URL.
- **GA4 traffic quality:** Investigate whether Oct 23's 88 pageviews and 6 sessions were QA traffic. Add an internal-traffic filter after validating source IP rules; do not discard real traffic indiscriminately.
- **GSC:** Sitemap is already submitted with 0 errors. Inspect live URLs `/ar`, `/ar/services/whatsapp-automation`, `/ar/services/ai-agent`, `/ar/services/landing-pages`, `/ar/insights/whatsapp-automation-for-small-businesses` and compare **Page indexing** reasons (discovered / crawled but not indexed / duplicate). Request indexing only after confirming eligible pages. Review old gym sitemap if that subdomain is retired. Search Console indexing/crawl reports cannot be modified via the connected read-only account.
- **Technical QA:** Run `npm ci && npm run analytics:check && npm run seo:check && npm run lint && npx tsc --noEmit && npm run build` against this PR on a workstation or Hostinger staging; this task's connected GitHub interface cannot execute repo builds.
- **Speed:** Measure production Core Web Vitals (LCP, INP, CLS) and Lighthouse **mobile** on representative service, article, and home URLs with PageSpeed Insights / Search Console. No reproducible live PSI score was available during this run; do not claim a current score or improvement.
- **Business trust signals:** Verify the published Mavvix office address and legal organization details before making local-business schema changes. Obtain real, authorized case studies and relevant industry referrals/backlinks. Prioritize unique solution content that answers buying intent; do not publish mass near-duplicate content to chase keywords.

## Rollout and acceptance

1. Review PR diff and deploy to staging; do not merge blindly.
2. Incognito browser without consent: confirm **no request to clarity.ms/tag**. After accept with ID configured: see the Clarity script, correct consent in Clarity metadata and recording without sensitive fields.
3. On contact and partners pages: inspect HTML for no `href` containing the visitor's phone, email, or message; ensure manual WhatsApp/email draft handoff still works.
4. Successful stored lead: `lead_submit_success` and `generate_lead` fire at most once per confirmed receipt; failed API/handoff never generates a lead. Confirm via GA4 DebugView. Note GA4 visibility is consent-limited.
5. Test attribution with `?utm_source=facebook&utm_medium=paid_social&utm_campaign=mavvix_growth`, and test `?service=...&email=...` never gets forwarded as a GA4 `page_location` query.
6. Check next production deployment SHA and actual smoke tests after Hostinger finishes a successful deploy.

## Important distinctions

**Submitted** is not the same as **indexed**, **average Google position** over 60 impressions is not a durable rank for commercial terms, **click intent** is not a received enquiry, and **new code in a PR** is not a live deployment. Google and Microsoft dashboard writes/verification require account-level actions not available through this task's connectors.
