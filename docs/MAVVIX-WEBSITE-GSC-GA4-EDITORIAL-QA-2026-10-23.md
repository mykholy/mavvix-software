# Mavvix Website: SEO, Editorial Content, Visuals and Tracking – October 23, 2026

## Completed on feature branch
- Five substantive industry-specific Arabic/English articles (order confirmation and RTO, appointment no-shows, repair tickets, POS inventory, website lead conversion): 10 localized new URLs.
- Eight formerly repeated, generic industry-fit sections rewritten per service, with original pain-led, deliverable-oriented introductions in both languages.
- Unique buyer-intent metadata for twelve service detail pages (title and description per service and locale).
- Per-article social image selection and Article/BlogPosting metadata; relevant service CTAs with prefilled contact routes; paragraph spacing and related guides.
- Homepage lead-pain copy; retained accurate media attribution, removed visible "الصورة:" and “صورة مرخّصة من” phrasing.
- Converted awkward FAQ "sentence.؛ sentence." output to human-readable punctuation.
- Standards-compliant bilingual `/feed.xml` RSS, advertised via HTML `link rel=alternate`, footer and robots.txt. Dynamic sitemap pulls all articles, including newly added slugs, with locale alternates.
- Smoke and integrity test updates cover feed, new articles, service CTAs, restored WebP image files and the 23-image archive's existing prebuild verification; replaced stale demo-copy assertions.
- Refreshed AI-readable navigation index `llms.txt`.

## Risk and validation status
Code review must include `npm ci`, `npm run assets:check`, `npm run lint`, `npx tsc --noEmit`, `npm run content:check`, `npm run seo:check`, `npm run analytics:check`, `npm run build`, `node scripts/smoke.mjs`, and `node scripts/site-integrity.mjs`.
GitHub-hosted Actions for this repository have previously failed before job-step logs became available. **Do not report successful CI, image delivery, live Browser QA, Search Console submission or production deployment without fresh evidence**. The 23 optimized assets are stored in 19 Git-tracked ZIP chunks restored by the npm `prebuild` lifecycle; deployments invoking `next build` directly must run `node scripts/install-mavvix-images.mjs` explicitly before compiling. The integrity test now requests four critical WebP paths from a real local server.

## Google Search Console – user action after deployment
1. Open https://search.google.com/search-console , select already verified **Domain: mavvix.com**.
2. In **Indexing → Sitemaps**, submit `https://mavvix.com/sitemap.xml` once the route returns HTTP 200 with XML. Optional: submit `https://mavvix.com/feed.xml` as RSS sitemap; it complements rather than replaces the canonical XML sitemap.
3. Review the existing submitted `https://gym.mavvix.com/?sitemapindex.xml` entry (Search Console had one error). Remove it only if this subdomain has intentionally been retired; otherwise fix that subdomain's sitemap separately.
4. In **URL inspection**, test `https://mavvix.com/ar`, `https://mavvix.com/ar/insights/ecommerce-order-confirmation-reduce-returns`, and one service page; inspect canonical and indexing availability. Request indexing for priority pages only *after* they return HTTP 200, and do not spam requests.
5. Examine **Pages** (discovered/not indexed, crawled/not indexed, 404, redirects), **Core Web Vitals**, and **Performance** filters for service-specific nonbrand queries. Sitemap submission is not a ranking guarantee.
6. Confirm `https://mavvix.com/ar` and `/en` self-canonical and reciprocal hreflang. The root / redirects to /ar; do not submit duplicates.

## GA4 – user action
1. Open https://analytics.google.com/ → Admin → Property "mavvix" → Data Streams → Web, verify Measurement ID **G-XFZZ8J7Q4F**. Connected analytics property ID was **560174930**.
2. Open the live site in a fresh private window; accept the analytics permission banner. Click internal links in Arabic and English. Watch **Reports → Realtime**. The implementation deliberately denies storage without consent; that can partly explain empty records.
3. Use Tag Assistant or DebugView for `page_view`, `whatsapp_click`, `contact_form_submit`, `contact_handoff_open`. Do NOT count opening WhatsApp or mailto as completed leads. If durable lead intake is connected and verified, use `lead_submit_success` as a GA4 key event.
4. Check browser extensions, consent acceptance, content blockers and the live measurement ID if events remain empty. Windsor.ai returned no GA4 metric rows from 2026-10-01 through 2026-10-22; absence of rows alone does not distinguish a missing tag, no opted-in visitors or a mismatched property.
5. Do not send names, email addresses, phone numbers, lead descriptions or query-string PII into GA4.

## Leads: actual delivery remains a dependency
The form falls back to manually opening WhatsApp/mailto while `NEXT_PUBLIC_LEADS_API_ENABLED` is not `true`. The server `/api/leads` only accepts submissions when a working HTTPS `LEADS_WEBHOOK_URL` is configured. Enabling the flag without end-to-end proof can cause lead loss. A reliable webhook must store leads durably, notify the responsible owner, log failures and return a success only on real acceptance. Test from a second device.

## Production checklist
Verify `/api/version` release marker, `/sitemap.xml`, `/robots.txt`, `/feed.xml`, localized 404 behavior and exact service/article pages. Test all key CTAs, form preference switches, WhatsApp handoff, mobile navigation, dark and light themes across Arabic and English, right-to-left layout, actual WebP URLs, footer, image-fit and photographer credits. Lighthouse mobile and real browser visual QA remain required.
