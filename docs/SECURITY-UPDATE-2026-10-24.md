# Production security remediation — 2026-10-24

Scope: public Mavvix website; **no Lead API/backend changes**.

## Confirmed risk

Hostinger's build of the previous release installed `next@15.5.19` and reported **8 npm audit findings** (1 moderate, 6 high, 1 critical). The committed lockfile also held `sharp@0.34.5`. This is unsafe to continue shipping unpatched.

The official 14 October Next.js security release addresses an unauthenticated RCE in Image Optimization (Linux/librsvg) and a high-severity App Router Server Actions DoS. Patched maintenance version: **next@15.5.28**. For Sharp, the advisory requires **0.35.5+**. The published Next.js 15.5.28 optional dependency range still permits older Sharp, therefore we directly pin `sharp@0.35.5`, not just the framework.

- Next.js official: https://nextjs.org/blog/nextjs-security-update-october-14-2026
- Image advisory: https://github.com/advisories/GHSA-2464-fhr4-w9xw
- Server Actions advisory: https://github.com/advisories/GHSA-p3m5-59mp-jv5r

## Applied dependency policy

- `next: 15.5.28`
- `eslint-config-next: 15.5.28` (matched major/patch)
- `sharp: 0.35.5` (explicit, dedupes Next's optional dependency)
- `prebuild` aborts if installed top-level Next/Sharp versions are older, or if Next resolves a nested old Sharp.
- Override transitive `postcss@8.5.31`, `nanoid@3.3.20`, and `source-map-js@1.2.2`. The prior lock had PostCSS 8.4.31 inside Next.js, nanoid 3.3.15 and source-map-js 1.2.1, with publicly documented vulnerabilities. npm overrides prevent Next's older hard-pinned PostCSS from surviving a fresh install.
- No automated `npm audit fix --force` and no blind jump to Next.js 16 (potentially breaking).

**Important reproducibility caveat:** The source `package-lock.json` was generated before these version changes and currently contains the older Next/Sharp/PostCSS/nanoid/source-map-js graph. This session could not access npm's registry to regenerate its integrity hashes. **The lockfile is not yet certified updated**; do not run `npm ci` with it and assume compatibility. Hostinger's existing `npm install` deployment step will resolve `package.json` and update the lockfile in its build workspace, but the authoritative lockfile should be regenerated and committed from a network-enabled checkout as follows:

```sh
npm install --package-lock-only --ignore-scripts --no-audit --no-fund
npm ci --no-audit --no-fund
npm run versions:check
npm run lint
npx tsc --noEmit
npm run content:check
npm run seo:check
npm run analytics:check
npm run editorial:check
npm run brand:check
npm run build
node scripts/smoke.mjs
node scripts/site-integrity.mjs
npm run security:check
npm ls next sharp eslint-config-next postcss nanoid source-map-js --all
```

Commit the refreshed `package-lock.json` *only after* its legitimate registry-generated resolved URLs and integrity data are present. The entire audit command should report **0 vulnerabilities at severity moderate and higher** before claiming all eight are closed. If findings remain, retain the JSON report and triage the precise advisory/dependency paths rather than weakening the security gate. For public builds where dev dependencies are omitted, also review `npm audit --omit=dev` and the optional Sharp binary resolution.

Hostinger runs `npm install` in its managed Node 22 build environment; use the Hostinger build log as evidence. Do not rely on quota-limited GitHub Actions. Once deployed, check `https://mavvix.com/release.json` and use `npm run verify:production`.

This document does **not** assert a clean audit or successful deploy until actual Hostinger logs prove it.
