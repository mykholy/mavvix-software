# Mavvix — approved PNG brand and theme release checklist (2026-10-20)

## Delivered on this branch
- Real approved Mavvix image assets from the branded logo kit: logo-light.png, logo-dark.png (with transparent backgrounds), icon-192.png, browser favicon.ico, Apple icon and Next app icon.
- Header switches transparent horizontal PNG logo based on the website's explicit `data-theme` setting; footer always uses the light-on-dark wordmark.
- Manifest and SEO icon URLs use PNG instead of the previous mismatched SVG; Open Graph renderer reads the actual PNG wordmark.
- Contact form warnings, confirmation states, primary/fallback buttons, About cautions, solution pages, service details and article pages use theme-safe surface and text colors.
- /api/version shows release marker `mavvix-png-brand-2026-10-20` without long-lived caching, to diagnose stale deployments.
- `npm run brand:check` checks the actual logo files, ICO header, theme references, OG and manifest.
- `scripts/live-audit.mjs` now checks official PNG assets and the Arabic/English interactive-demo pages.

## Mandatory pre-publish verification
```sh
npm ci
npm run brand:check
npm run lint
npx tsc --noEmit
npm run build
node scripts/smoke.mjs
node scripts/site-integrity.mjs
```
Run live audit only after the new build is **actually deployed**:
```sh
node scripts/live-audit.mjs
```

Visual acceptance:
1. /ar, /en, /ar/contact, /en/contact, /ar/portfolio, /en/portfolio, /ar/solutions/training-centers-management, /en/solutions/training-centers-management, /ar/insights and one Arabic/English article, /ar/demos/lead-flow and /en/demos/lead-flow.
2. Check width 360/390, 768 and 1440 pixels, in both light and dark themes (not just OS default). Refresh to test saved preference.
3. PNG logo in header changes from dark lettering to white lettering on dark mode. Footer always uses dark-background variant. Inspect favicon.ico, /icon.png, /apple-icon.png and /manifest.webmanifest.
4. Verify lead handoff to WhatsApp/email. Do NOT switch on `NEXT_PUBLIC_LEADS_API_ENABLED` without a working HTTPS `LEADS_WEBHOOK_URL` and real durable receipt + notification tests.
5. Test keyboard focus, reduced motion, color contrast, no horizontal overflow, all source images and their license/illustration captions.
6. Confirm Open Graph image responds `image/png` and shows the real approved brand. Use cache-busting in social debuggers after redeploy.

## Deployment troubleshooting
- GitHub branch merge is NOT deployment. The live website previously served the old page and returned 404 for `/ar/demos/lead-flow` even though that route was present on main.
- Ensure the hosting provider pulls the latest `main`, actually builds it, and serves the new artifact; check `https://mavvix.com/api/version` for `mavvix-png-brand-2026-10-20`.
- If it is 404/absent, deployment is still stale. Investigate deployment logs/build destination and Cloudflare caching. Do not purge cache in lieu of verifying the new build exists.
- GitHub Actions previously failed before any job steps due to an unresolved runner or billing provisioning issue; do not misrepresent it as a passing test or a code failure.
- Social preview, accurate support address and client proof must be approved; stock industry photos are illustrative, not claimed client deliveries.

## Asset provenance
Approved PNG brand reference is saved in the user's Library folder `/Mavvix Brand Identity`, including original high-resolution PNGs and the 48-file brand/favicon kit. The website uses compact optimized derivatives.
