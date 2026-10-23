# Mavvix — verified production release procedure

This repository is a **Next.js server application**, not an automatically deployed static GitHub Pages site. GitHub merges do not prove that the actual origin at `https://mavvix.com` was updated. The authoritative hosting/project and its deployment access must be identified in the hosting account; do not guess a Forge site, Vercel project or server IP.

## Release checklist (non-Lead API)

1. Locate the actual origin/deployment project serving `mavvix.com` behind Cloudflare and check its connected Git repository, deploy branch, deployed SHA, build logs, and Node runtime. Check that the repository is `mykholy/mavvix-software` on `main`.
2. Confirm the GitHub Actions billing/runner problem tracked at issue #14 is fixed. A `validate` job that fails with no steps and no logs is **not evidence that code tests ran**.
3. Use **Node.js 22**. From the repository directory on the staging/build runner, with environment variables set only in hosting secrets:
   ```sh
   npm ci --no-audit --no-fund
   npm run lint
   npx tsc --noEmit
   npm run content:check
   npm run analytics:check
   npm run seo:check
   npm run editorial:check
   npm run build
   node scripts/smoke.mjs
   node scripts/site-integrity.mjs
   ```
   `prebuild` restores and SHA256-verifies 23 approved WebP assets from the Git-tracked archive and generates `public/release.json` with a Git SHA and build timestamp; a deployment missing this file is incomplete.
4. Deploy this already-tested build to the actual hosting origin using that platform's safe release/rollback process. For an existing PM2/systemd application, restart **only the actual Mavvix service** after the new build is activated; do not restart unrelated processes. For managed hosting, promote the successful project deployment. Keep the previous known-good release for rollback.
5. Confirm the deployed revision using:
   ```sh
   EXPECTED_COMMIT=<40-character-full-main-sha> npm run verify:production
   ```
   This runs read-only checks against `https://mavvix.com`: both locales, page links, article share controls, sector illustration, duplicate CTA absence, XML sitemap directive, RSS and the Git SHA at `/release.json`. A short SHA is insufficient.
6. If the new revision is live at the origin but public users still see an older revision, inspect Cloudflare cache rules and selectively purge affected HTML paths and `/release.json`, not the entire zone unless required. Check with a cache-busting query from multiple networks. Never cache user-specific/API responses.
7. Open Arabic/English home, one service, one sector, packages, contact, partners, an article and the demo at **390px mobile and 1440px desktop**, each in light and dark appearance. Exercise keyboard nav, locale switching, main icons, images, cards, FAQ, sharing and route transitions.
8. Run PageSpeed Insights separately on `/ar`, `/en` and two conversion pages (mobile/desktop). Record real LCP, INP, CLS and Lighthouse findings, not estimated scores. Verify GSC/Bing indexing separately.
9. Leave the **Lead API/backend** implementation out of this website release; preserve the current manual WhatsApp/email handoff without claiming a submitted lead.

## Release proof

- GitHub commit SHA from `main`
- Origin deployment ID + deployed SHA or release marker contents
- GitHub Actions or equivalent verified CI logs
- Production audit command result
- AR/EN desktop/mobile screenshots and PageSpeed results
- Rollback reference

If the current ChatGPT session lacks hosting credentials, committing and merging to `main` **must never be reported as a completed live deployment**. Only the hosting dashboard / release marker / independent live page verification proves publication.
