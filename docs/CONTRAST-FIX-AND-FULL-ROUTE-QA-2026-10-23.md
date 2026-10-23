# Mavvix – Dark/Light Contrast Repair and All-Route QA

Date: 2026-10-23

## Root cause reproduced

A global light-theme CSS rule targeted `html:not([data-theme="dark"]) :is(.bg-surface-primary,.bg-surface-secondary) :is(.text-white,.text-slate-50)` and related selectors. A dark article header is nested under an outer `bg-surface-primary` article. Consequently the browser selected the *light surface override* for the white H1, painting dark navy text on a navy header. The rule also darkened `text-slate-300` and labels under the header.

A local Chromium fixture reproduced the user's screenshots:

| Text on `#081320` header | Before fix | After removing global override |
| --- | ---: | ---: |
| Article H1 | 1.16:1 | 18.68:1 |
| Article intro | 2.55:1 | 12.58:1 |

This is an **isolated reproduction of the CSS cascade**, not a screenshot of the deployed site.

## Source fixes committed directly to main

1. Removed global descendant theme overrides from `src/app/globals.css` rather than adding a risky one-page `!important` patch.
2. Updated `LegalDocumentContent`, `ProcessTimeline`, `MetricsSection`, and `IndustryCard` to use semantic `brand-card`, `var(--foreground)`, `var(--ui-muted)`, and `var(--ui-link)` instead of white or pale text on theme-variable surfaces.
3. Improved contrast of the partner inquiry privacy note inside its genuinely dark form.
4. Added source-level regression assertions to `scripts/content-theme-check.mjs` so broad light-theme descendant overrides cannot be reintroduced accidentally.
5. Added `scripts/browser-theme-audit.mjs`, a Playwright-powered browser audit. It enumerates *every localized sitemap URL*, tests Arabic/English, mobile (390px) and desktop (1440px), both light and dark settings, checks HTTP status, language and computed text-to-solid-background contrast. Text on gradient/image backgrounds is reported as unmeasurable and still requires visual review.

## Independent checks run for this change

- Source checks for all seven base theme color pairs in both themes: **14/14 WCAG AA ≥4.5:1**.
- Verified the dangerous ancestor selectors are absent and the four formerly white-on-light components now use semantic foreground tokens.
- Ran a local isolated Chromium test reproducing the original cascade, measuring title and description colors and contrast before/after.
- Verified the new browser audit code and package entry exist in GitHub.

**Not yet verified:** new website Build; all live routes after deployment; Lighthouse LCP/CLS/INP; complete DOM-based color sweep; manual screenshots on iPhone/Android and desktop; form submission delivery. A GitHub commit is not a successful hosting deployment.

## Run these checks on the actual checked-out project

```bash
npm ci
npm run content:check
npm run editorial:check
npm run analytics:check
npm run seo:check
npm run lint
npx tsc --noEmit
npm run build
node scripts/smoke.mjs
node scripts/site-integrity.mjs

# Requires local/CI Chromium; don't add a runtime server dependency.
npm install --no-save playwright
npx playwright install chromium
SITE_AUDIT_ORIGIN=https://mavvix.com npm run browser:check

# Read-only live HTTP/SEO/image audit
node scripts/live-audit.mjs
```

The browser audit probes all sitemap URLs × 2 themes × 2 viewports. Run it *only after a confirmed production release*. The site integrity test runs against the local compiled Next.js server and verifies sitemap links and images. The user-visible site version can be compared through `https://mavvix.com/api/version`; current expected release identifier is `mavvix-seo-editorial-visuals-2026-10-23`, but a later release may intentionally change it.

## Visual QA focus

- Arabic and English article hero headings, intros, breadcrumb trails and category labels.
- Legal/privacy/terms/refunds cards and step-by-step process page.
- Industry/service detail pages, FAQ, light and dark CTA panels, offers/packages.
- Contact and partner forms (labels, placeholders, error messages), modal menus, consent banner, sticky mobile navigation.
- Image legibility, WhatsApp floating CTA, responsive width, correct `alt` and missing image checks.

Do not mark these manual tests as passed until a browser run against production confirms them.
