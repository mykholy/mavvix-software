# Mavvix Software

Bilingual Next.js company website for Arabic and English: services, sector-specific solutions, packages, articles, contact paths and illustrative portfolio.

## Development & build

**Runtime: Node.js 22**, npm.

```bash
npm install --no-audit --no-fund
npm run versions:check
npm run security:check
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

**Security release Oct 24, 2026:** Next.js 15.5.28 and Sharp 0.35.5 are pinned; `npm run build` refuses to publish older installed versions. Regenerate and commit `package-lock.json` from a network-enabled checkout before using `npm ci`; see [security update](docs/SECURITY-UPDATE-2026-10-24.md). Hostinger currently runs `npm install`, which resolves the patched versions during its build.

Always use `npm run build` (not bare `next build`). Its prebuild hook restores 23 SHA-256-verified WebP images from committed archive chunks and writes the non-secret public `/release.json` revision marker.

## Production — Hostinger

Production domain: `https://mavvix.com`. Confirm the actual **Hostinger website and hosting product** before changing any deployment configuration:

- **Node.js Web App + connected GitHub:** Hostinger hPanel → Websites → Mavvix → Dashboard → Deployments (or Settings & Redeploy). Verify the source repository `mykholy/mavvix-software`, branch `main`, auto-deploy, Node.js 22, last successful build and deployment log. If changes are not deployed, use Hostinger's **Redeploy**, which fetches the currently selected GitHub branch. Hostinger deployment builds do not consume GitHub Actions minutes.
- **Hostinger VPS:** use the actual server's checkout and process manager. Build first, then reload **only** the Mavvix service. Do not restart unrelated processes, and keep a rollback release.
- **ZIP upload:** upload updated source; redeploying the previously uploaded archive will not pick up a new GitHub commit.

On Hostinger Node.js Web Apps, npm build commands execute within Hostinger's managed deployment process; SSH npm is not available on some web hosting plans. Changing a connected repository can overwrite existing site files, so back up first.

To verify production from a network that can access the site:

```bash
EXPECTED_COMMIT=<40-character-full-main-sha> npm run verify:production
npm run audit:live
```

These tests are read-only and do not submit contact forms or invoke the separate Lead API. The release marker's `commit` must match the actual full Git SHA. If it says `unknown`, the build environment lacks repository Git metadata: check the Hostinger deployment commit, or pass a **real** `RELEASE_SHA` build variable and redeploy. Never invent a commit SHA. If the correct version is already active at the origin but old content persists, inspect CDN / Cloudflare caching and selectively purge affected HTML paths.

GitHub Actions quota exhaustion is **not** proof that a Hostinger build failed or passed. Use Hostinger's deployment logs.

See [Hostinger release procedure](docs/HOSTINGER-DEPLOYMENT.md) and [release checklist](docs/VERIFIED-PRODUCTION-RELEASE.md).

## Environment

Store environment variables in Hostinger, never Git:

- `NEXT_PUBLIC_SITE_URL=https://mavvix.com`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_CONTACT_EMAIL`
- Optional Google/Bing verification variables
- Optional `RELEASE_SHA` (full, true commit SHA when Git metadata is absent)

The Lead API/backend is outside this website release. The UI can open a WhatsApp/email draft, but this is **not** confirmation that the visitor sent a message.

## Main scripts

| Script | Purpose |
|---|---|
| `npm run build` | WebP restoration, revision marker, Next.js production build |
| `npm run verify:production` | Targeted deployment SHA and bilingual UI checks |
| `npm run audit:live` | Whole-site public sitemap and image verification |
| `npm run browser:check` | Browser rendering checks when a supported browser is available |

Do not confuse a GitHub merge with a verified public release.
