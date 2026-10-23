# Hostinger production release — Mavvix

## Source of truth

- Repository: `mykholy/mavvix-software` (private)
- Branch: `main`
- Public site: `https://mavvix.com`
- Application: Next.js 15, React 19, Node.js 22
- Current production publish state: **must be verified from Hostinger**; a GitHub merge is not proof of deployment
- GitHub Actions: quota-limited; not a prerequisite for Hostinger's own build pipeline
- Excluded: Lead API/backend wiring, server-side lead delivery, CRM

## 1. Identify the hosting mode, never guess

Open [Hostinger hPanel](https://hpanel.hostinger.com/) → **Websites** → the entry for `mavvix.com`. Confirm whether it is a **Node.js Web App**, **VPS**, or **ZIP/file-upload website**. The instructions below differ by product.

If **Node.js Web App + GitHub**, open **Dashboard** and use its linked repository, deployment history and build logs:
- Ensure private repository **`mykholy/mavvix-software`** and **`main`** are selected. Do **not** use the old clone or a different project.
- Confirm auto-deployment is on for main. Hostinger has its own GitHub integration and builds; **GitHub Actions quota does not block it**.
- Compare the latest deployment to GitHub main SHA. If stale, use **Deployments → Redeploy**, reviewing runtime, build and start commands.
- Prefer Node 22; framework Next.js; build command `npm run build` (or the matching Hostinger detected default) so that **npm prebuild runs** and reconstructs 23 WebP files and `release.json`.
- Verify the deployed build includes `public/images/mavvix/...` as served public assets, not just `.next` artifacts.
- Never change the source repository unless intended: Hostinger warns that it overwrites the deployed target; take backup first.

If **VPS**:
- Determine the exact Mavvix application checkout, service name, process manager and port. Do not guess them.
- Save a rollback release; run the project checks below, then checkout and build the new SHA.
- Restart **only** the Mavvix Node.js service after the successful build. Do not run `pm2 restart all`, which may break other websites on the VPS.
- Check logs, port binding, canonical domain routing and uploaded public assets.

If **ZIP/file upload**:
- Upload a new ZIP of the current source; Hostinger can redeploy an old saved ZIP, which would keep older content.
- Validate that the hosting product actually supports Next.js server routes; a static-only upload is not sufficient for this repository.

Official Hostinger references:
- [Deploy Node.js websites](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)
- [Redeploy a Node.js application](https://www.hostinger.com/support/how-to-redeploy-a-node-js-application/)

## 2. Build without GitHub Actions

Run via the selected hosting deployment build mechanism, or a matching local/staging runner with Node 22:

```bash
npm ci --no-audit --no-fund
npm run lint
npx tsc --noEmit
npm run content:check
npm run analytics:check
npm run editorial:check
npm run seo:check
npm run brand:check
npm run build
npm run assets:check
node scripts/smoke.mjs
node scripts/site-integrity.mjs
```

`npm run build` invokes `prebuild` to install 23 SHA-256-verified WebP images from Git binary chunks and generate `public/release.json`. If Hostinger directly invokes `next build` instead, change to an npm build invocation. Avoid claiming tests passed if they were not run.

## 3. Prove deployment

The public URL `https://mavvix.com/release.json` must contain a genuine 40-character Git SHA and build timestamp. If it says `unknown`, the build did not expose Git metadata. Use Hostinger's deployment SHA as the authoritative source; if needed, provide the real SHA as a build-time `RELEASE_SHA` environment variable and rebuild. Do not fabricate a SHA.

```bash
EXPECTED_COMMIT=<full-main-sha> npm run verify:production
EXPECTED_COMMIT=<full-main-sha> npm run audit:live
```

All these audit steps are read-only: **no Lead API POST**, no fake customers, no production writes. Check sample routes and all public sitemap URLs, the recent article-sharing toolbar, localized footer links, e-commerce hero, RSS and all chosen WebP files.

If content is stale even though Hostinger shows the correct SHA:
1. Inspect Hostinger origin responses and deploy status.
2. Check any Cloudflare/proxy caching rules (only if that CDN is actually in use).
3. Selectively purge cached public **HTML** and `/release.json` paths.
4. Re-run checks with a fresh network and browser on both locales.
5. Never globally disable security or cache API/form responses.

## 4. Final QA

Test Arabic and English, mobile 390px / desktop 1440px, both light and dark. Verify header width, menu, locale switch, links, alt text, social sharing, CTA target, WebP HTTP 200, and readability. Run PSI mobile and desktop on main pages and save **actual** LCP/INP/CLS; review Search Console sitemap/index coverage, do not assume rankings.

### Release acceptance record

Record Hostinger website identifier, deployment ID, published Git SHA, build log result, audit results, screenshots, PageSpeed results, date/time, and rollback release. **Only a verified Hostinger deployment with passed smoke and live audits qualifies as fully released.**
