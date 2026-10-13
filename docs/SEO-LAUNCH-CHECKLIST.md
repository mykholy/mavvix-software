# Mavvix SEO, publishing and conversion launch checklist

This repository ships an initial bilingual editorial and solution-guides hub. **No ranking, indexing, Core Web Vitals score or lead volume is guaranteed by deploying code alone.**

## Production checks (owner action)
1. Confirm the deployment serves `https://mavvix.com/ar` and `https://mavvix.com/en`, and that HTTP → HTTPS / www → canonical hostname redirects are consistent with `NEXT_PUBLIC_SITE_URL`.
2. Confirm `/robots.txt` is accessible and `/sitemap.xml` includes both locales, editorial posts and solution pages. Verify non-200 pages are not submitted.
3. Verify domain ownership in **Google Search Console** and **Bing Webmaster Tools**. Put optional codes in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` and redeploy, or verify through DNS instead.
4. Submit `https://mavvix.com/sitemap.xml` to both properties; use URL Inspection for representative Arabic and English articles. Indexing can take time and is not controlled by a sitemap alone.
5. **Contact form operation:** With `NEXT_PUBLIC_LEADS_API_ENABLED` unset (default), the form opens a prefilled WhatsApp or email draft instead of promising server-side delivery. The visitor must press **Send** in the chosen app. To switch on server-side collection, first set `LEADS_WEBHOOK_URL` to a secure HTTPS endpoint that stores leads durably, test receipt in your destination, then set `NEXT_PUBLIC_LEADS_API_ENABLED=true` and redeploy. Run an end-to-end test with a known inbox and staff notification. The partners form always uses a direct WhatsApp/email handoff.
6. Confirm public company phone, address, office existence, social links and contact email are accurate. Never invent office locations or testimonial/revenue figures.
7. Add a documented GDPR/privacy review if exporting prospect data abroad; update the privacy policy to reflect any analytics, CRM and data processors used in production.
8. Review desktop/mobile in **PageSpeed Insights** and **Google Search Console Core Web Vitals**. Monitor LCP, INP and CLS on real production URLs; avoid claiming scores without testing.
9. Verify organization logo, Facebook page, Google Business Profile (if eligible), and Bing Places details match the website and legal identity.

## Editorial principles
- Every guide has a concrete audience and specific buying/implementation question.
- No fictional clients, fabricated case-study outcomes, made-up customer interviews, fake authors or unsupported success statistics.
- These **solution guides are discovery/requirements content**, not proof that Mavvix has already delivered each industry platform.
- Do not generate 100 near-identical articles by swapping an industry keyword; Google considers mass low-value pages a potential scaled-content abuse issue.
- Check regulatory claims and country-specific laws against primary sources at publication. Keep product/vendor pricing out of evergreen articles unless sourced and dated.
- Where original product screenshots and permission-approved customer case studies become available, replace conceptual artwork with genuine proof.
- Keep a stable byline. If a named author is added, verify they contributed and provide a real biography.
- Ensure accurate article dates; modify `dateModified` only when substantive edits are published.
- Connect related guides to real service pages and provide a non-pushy, relevant CTA.

## Next editorial backlog (research and interview before publishing)
| Priority | Topic cluster | Customer question / differentiating detail |
|---|---|---|
| P1 | Field service maintenance contracts | SLA, recurring visits, renewal schedule, technician evidence |
| P1 | Order management and courier APIs | failed webhook, COD, returns reconciliation |
| P1 | Inventory across multi-branch operations | source of truth, offline reconciliation, permission boundaries |
| P1 | Training academy installments | refund, rescheduling, guardian permissions, cohorts |
| P2 | Gym attendance and renewals | POS integration vs replacing a subscription system |
| P2 | Property management and rent collection | rent ledger, tenancy handoff and local legal boundaries |
| P2 | Building contractors and job costing | approved variations, milestones, project cash flow |
| P2 | Fleet service scheduling | downtime, maintenance reminders and dispatch |
| P2 | Service booking and no-show workflows | consent, cancellation and appointment buffers |
| P2 | White-label technical partnerships | code review, NDA, reserved hours, release ownership |
| P3 | School admin and parent communications | minors' data, permissions and student fee records |
| P3 | Small manufacturing jobs | work order traceability and material variances |

Review Search Console queries and actual inbound leads monthly before prioritizing new content. Useful articles that answer buyer questions matter more than keyword volume.

## SEO automation currently included
- localized static routes for Arabic and English;
- per-page titles/descriptions, canonical and hreflang;
- JSON-LD Organization/ProfessionalService, BreadcrumbList, Service and BlogPosting;
- pre-rendered metadata, optimized Next.js delivery, accessible image alt text;
- XML sitemap and robots; responsive components with reduced-motion support;
- smoke test of important routes and sitemap in GitHub Actions.

## Metrics to record (after real search traffic exists)
- organic impressions/clicks by landing page and language;
- indexed vs discovered/crawled-but-not-indexed URLs;
- queries producing qualified inquiries, not vanity traffic;
- contact/WhatsApp intent clicks and genuine qualified conversations;
- conversion from guide → solution → contact / partnership form;
- crawl and Core Web Vitals regressions after each deployment.
