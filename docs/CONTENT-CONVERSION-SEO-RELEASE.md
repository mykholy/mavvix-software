# Mavvix — conversion content, SEO and visual delivery (22 Oct 2026)

## Scope delivered in this branch
1. Detailed bilingual operational conversion briefs for 10 service themes and 7 industry solutions.
2. Eight additional service detail URLs (landing pages, business websites, AI agent, lead management, booking automation, Laravel API, business automation, store setup) in the same Next.js route and sitemap.
3. Six substantial Arabic/English search guides with practical decision checklists. Each guide includes relevant internal links, individual canonical/hreflang/Article schema and publication date.
4. Canonical and title/description bug fixed: every `/services/[service]` now uses its actual URL and its own headline/body, not generic `/services` metadata.
5. Service-specific journey, scope boundaries, deliverables, buyer FAQ with visible source-consistent FAQPage structured data, and qualified contact CTA links.
6. Homepage prioritizes commercial service discovery. `public/llms.txt` gives plain links and source-of-truth policies for AI indexing; it cannot cause guaranteed AI placement.
7. A dynamic local WebP visual slot is provided with a safe, already-deployed fallback for environments where the 23-picture ZIP has not yet been copied.

## Crucial image-asset handoff
The user provided `Mavvix_All_Chat_Images_Codex_Ready_2026-10-22(1).zip`. A compact 23-WebP asset import archive, `Mavvix_Website_23_Optimized_Images_Deploy_2026-10-22.zip`, was generated separately for the repository. **The code changes in this PR DO NOT add binary WebP files** because the connected GitHub writing integration currently only supports UTF-8 file contents. Do not claim that those files have been uploaded to GitHub.

Install the companion ZIP by extracting at repository root. Its `public/images/mavvix/` tree matches every exact asset URL in `src/data/conversion-briefs.ts`, and its verification script checks 23 WebP file signatures. Then rebuild and redeploy; pages will automatically use local images instead of the existing fallback. If no asset pack is installed, the site still serves a known fallback image rather than a 404.

The supplied images depict generated UI demonstrations; they are NOT evidence of completed projects. Some AI-generated screen labels can be imperfect, especially Arabic. Keep visible illustrative captions.

## Production acceptance (do not skip because GitHub Actions is unhealthy)
```bash
npm ci
npm run brand:check
npm run lint
npx tsc --noEmit
npm run build
node scripts/seo-content-check.mjs
node scripts/smoke.mjs
node scripts/site-integrity.mjs
python3 tools/verify_mavvix_images.py # after extracting image ZIP
```
Check /ar and /en for the homepage and new service routes, the 7 sector solutions and all 13 blog posts. On 360, 390, 768 and 1440 pixels, verify light/dark persistence, contrast, navigation and no horizontal overflow. Confirm the Open Graph image and favicon appear when shared in WhatsApp.

Verify `https://mavvix.com/api/version`, `/sitemap.xml`, the two interactive demo routes and 12+ service-detail pages after deployment.

## Form and lead capture release gate
Form fallback intentionally opens WhatsApp/email and does not claim a stored inquiry. **Do not enable** `NEXT_PUBLIC_LEADS_API_ENABLED=true` until production `LEADS_WEBHOOK_URL` is an HTTPS endpoint backed by durable storage, rate-limiting/anti-spam, notification and a tested end-to-end delivery. We cannot claim live inbox delivery from code alone; launch an explicitly labeled synthetic test that actually reaches the team's inbox. Ads should not run to a broken funnel.

## Search and AI discovery realism
Canonical, bilingual hreflang, metadata, structured data, sitemap and readable page content are necessary foundations, not promises of ranking position, rich-result eligibility, PageSpeed 100, guaranteed leads or inclusion in AI answer results. Check Search Console indexing, crawlability, Core Web Vitals and real query impressions after live deployment.

## Future evidence upgrades
Replace stock/AI concepts with client-approved screenshots, genuine project URLs and documented team delivery as available. No invented client results, certifications, ratings, testimonials or guaranteed conversion percentages.
