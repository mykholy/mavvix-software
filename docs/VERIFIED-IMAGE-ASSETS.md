# Production-ready Mavvix visual assets

The 23 optimized WebP illustrations supplied by the owner are stored as 19 Git-tracked binary ZIP parts under assets/mavvix-image-archive. This avoids unreliable third-party image URLs. No external dependency is used to restore them.

On npm run build, the npm prebuild lifecycle runs node scripts/install-mavvix-images.mjs, reconstructs the archive, validates every SHA256 against ASSET_INTEGRITY.json, and writes 23 WebPs under public/images/mavvix.

Run npm run assets:check to validate the source archive without writing files. Hosting that invokes next build directly must run node scripts/install-mavvix-images.mjs before the build instead; otherwise the illustrative image sections will use their existing fallback. Images are demos / conceptual examples, not actual customer deployments.

Quality gates: npm ci, npm run assets:check, npm run lint, npx tsc --noEmit, npm run build, node scripts/smoke.mjs and node scripts/site-integrity.mjs. Local extractor verification against the exact submitted archive succeeded with all 23 WebPs restored and checksums matching. Browser QA, actual production deployment and API lead delivery require separate verification.
