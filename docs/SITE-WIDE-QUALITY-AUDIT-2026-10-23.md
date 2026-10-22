# Mavvix website — content, theme and SEO release review

Date: 2026-10-23  
Repository: `mykholy/mavvix-software`  
Pull request: https://github.com/mykholy/mavvix-software/pull/20

## Scope and source inventory
- Locales: Arabic RTL and English LTR.
- Services: core plus expanded detail pages; verify runtime paths with the sitemap integrity test.
- Industry solutions: 7 industry guides and their conversion briefs.
- Editorial: 13 long-form buyer and engineering guides.
- Other pages: home, about, contact, offers, packages, partner delivery, FAQ, process, portfolio, legal, interactive lead-flow journey.
- Preserve claims discipline: designs must never be passed off as delivered customer projects, and a browser-only walkthrough must never be represented as an operational CRM.

## Addressed in this pull request
- Removed prominent/repetitive warnings below homepage visual, image galleries, solutions, editorial artwork, portfolio items, agency delivery illustration and cross-service conversion briefs.
- Repositioned the portfolio as industry solutions and introduced more specific Arabic and English SEO titles/descriptions.
- Preserved photographer attribution and the distinction between service capabilities and verified customer deployments without interruptive repeated disclaimers.
- Replaced negative trust messaging with deliverable, acceptance and support standards in the company overview.
- Rebranded browser-only inquiry experience to a polished interactive workflow, retaining one accurate data-usage notice.
- Fixed visible light-mode white-on-white or nearly transparent white cards on the industry solutions index and agency partnership page.
- Centralized palette variables for consistent primary and accent color contrast; updated homepage accents.
- Linked selected editorial guides to relevant image assets, with file existence checks and a safe fallback instead of duplicating an unrelated image.
- Updated sitemap timestamps for affected static, service and industry routes, retaining original published dates for editorial articles.
- Added `scripts/content-theme-check.mjs`, with text contrast checks and copy/SEO guardrails, to the PR validation workflow.

## Shared theme contrast (WCAG 2.2 AA 4.5:1 normal text threshold)
The representative foreground, primary background, card, muted copy, link and accent-label tokens measured in the source passed:
- Light: foreground/background 16.09; muted/card 6.35; link/card 6.16; muted/secondary 5.80; accent/accent surface 7.48.
- Dark: foreground/background 17.24; muted/card 9.39; link/card 6.99; muted/secondary 10.86; accent/accent surface 9.28.
These are token-level checks, not a full rendered WCAG or mobile visual certification.

## SEO and analytics
- Existing title/description, per-route canonical, Arabic/English hreflang including x-default, Organization/ProfessionalService/Service/BlogPosting/Breadcrumb JSON-LD, robots and localized sitemap preserved.
- GA4 consent and measurement ID `G-XFZZ8J7Q4F` preserved. Browser validation and ownership pairing still required.
- Existing domain-level Search Console verification must not be changed without confirming ownership; GSC impressions and indexing are not guaranteed by metadata.
- The integrity script `scripts/site-integrity.mjs` enumerates the built sitemap, loads routes, checks canonical, hreflang, H1, locale, structured data, internal destinations and critical asset HTTP responses.

## Outstanding validation — deployment gate
1. **CI environment**: `Website checks` run #44 and #46 failed almost immediately, without execution steps or retrievable job logs. This is an environment/runner or repository action issue until logs establish otherwise; do not label it a source-code failure or success.
2. Run `npm ci && npm run lint && npx tsc --noEmit && npm run content:check && npm run analytics:check && npm run seo:check && npm run build && node scripts/smoke.mjs && node scripts/site-integrity.mjs` on a working runner.
3. Inspect desktop and mobile screenshots for both Arabic/English and light/dark, including contrast over photographs, focus states, cards, forms and menus.
4. Test live contact form and WhatsApp handoff with a controlled inquiry; do not send real lead personal data through GA4.
5. Verify live analytics consent and one page-view per route, Google Search Console sitemap indexing and redirected URLs.
6. Check live Core Web Vitals, Lighthouse accessibility, visual stability and third-party image loads.
7. Review all structured product/system descriptions for actual availability before describing any as a deployed or immediately purchasable platform.
8. Deploy only after merge and verify the deployment checks, cache revalidation and production runtime again.

## Release status
Code improvements are committed to PR #20 but not merged, deployed, or fully certified. Do not describe the live site as fixed until CI, visual QA and post-deploy checks complete.
