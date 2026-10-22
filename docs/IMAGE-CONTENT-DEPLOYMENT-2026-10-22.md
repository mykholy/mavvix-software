# Mavvix high-intent content and image deployment

## Source image bundle
The uploaded archive `Mavvix_All_Chat_Images_Codex_Ready_2026-10-22(1).zip` includes 23 individually named, optimized WebP illustrations and a machine-readable image manifest. The files MUST be copied to `public/images/mavvix/<group>/<image>.webp`.

The 17 existing bilingual `ConversionBrief` entries already reference exact paths under `/images/mavvix/`. Until the files exist on disk, `ConversionDetail` deliberately shows a fallback illustration. This is the most immediate missing dependency: **the images are not committed in this private repo**.

Do not merge a branch that promises images while the file tree lacks these binaries. Copy the bundle into the checkout and commit the binary assets. Then perform the QA below.

## Practical placement
- Home hero: 00-homepage/home-hero-egypt-business-team.webp
- Main homepage deliverables: 00-homepage/home-real-product-deliverables-showcase.webp
- Homepage service categories: 00-homepage/home-solutions-four-categories.webp
- WhatsApp automation: 01-whatsapp-automation/whatsapp-automation-hero-inquiry-workflow.webp and whatsapp-automation-lead-intake-chat-crm.webp
- Lead qualification CRM example: 02-lead-management/lead-management-detailed-pipeline-dashboard.webp and lead-management-kanban-and-messaging-demo.webp
- AI agent and knowledge-base handoff: 03-ai-chatbot-agent/ai-agent-hero-customer-conversation-workflow.webp and ai-agent-knowledge-retrieval-human-handoff.webp
- Landing pages: 04-landing-pages/landing-pages-hero-responsive-lead-form.webp and landing-pages-homepage-versus-focused-page.webp
- Business websites: 05-business-websites/business-websites-hero-desktop-mobile.webp and business-websites-pages-and-responsive-views.webp
- E-commerce: 06-ecommerce/ecommerce-orders-fulfillment-dashboard.webp, with careful review of ecommerce-hero-storefront-cart-checkout.webp, whose first two panels are website imagery
- Laravel/API: 07-laravel-api/laravel-api-hero-development-workspace.webp and laravel-api-architecture-and-integrations.webp
- Appointment booking: 08-booking-automation/booking-automation-hero-customer-to-calendar.webp and booking-automation-admin-calendar-dashboard.webp
- Training center: 09-training-centers/training-centers-hero-admissions-inquiries.webp and training-centers-students-courses-payments-dashboard.webp
- Clinics: 10-clinics-appointments/clinics-hero-patient-booking-and-routing.webp and clinics-appointments-front-desk-dashboard.webp

## Every service or solution page must answer
1. **Who is it for?** Qualify the business by stage and main operational pain, not broad marketing language.
2. **What breaks today?** Name real workflow failure and its evidence.
3. **What will the user click?** Specific journey from public form/message to administrative processing and reporting.
4. **What is delivered?** Pages, fields, roles, state changes, notifications, QA, training, analytics and explicitly excluded integrations.
5. **What must customer provide?** Product catalog, workflows, pricing, provider accounts, policies and credentials supplied securely.
6. **What is the next low-friction action?** A single qualifying CTA with service-prefill context, plus WhatsApp option.
7. **What is illustrative?** Label every generated screen as a UI concept, never a real customer dashboard.

## Priority fixes for paid traffic
- Ensure `/api/leads` is connected to durable lead storage and a tested staff notification OR transparently keep the WhatsApp/email handoff and check if it opens.
- Do not enable `NEXT_PUBLIC_LEADS_API_ENABLED=true` without successfully testing `LEADS_WEBHOOK_URL`; otherwise visitor submits may fail.
- Use proper email/phone/business-specific form error messages and offer a prefilled WhatsApp fallback without claiming delivery.
- Confirm full website deployment marker via `/api/version`, verify sitemap contains new routes, image URLs return image/webp, and check both light/dark + Arabic/English.
- Run `npm ci && npm run lint && npx tsc --noEmit && npm run build && node scripts/smoke.mjs && node scripts/site-integrity.mjs && node scripts/live-audit.mjs`. Some historical GitHub Actions failed before jobs executed; CI status is not code QA.
- Implement or verify a real GA4 installation (or GTM), Consent and Meta Pixel events only where lawful. `dataLayer` alone is not GA4.
- Use screenshots of real delivered work only with permission; no invented logos/testimonials or unsupported improvement metrics.

## Honest SEO and AI discovery
- `public/llms.txt` is an optional human-readable LLM-oriented navigation index, not an official ranking directive. Verify the server exposes it with status 200.
- Existing pages have bilingual canonical/hreflang metadata, structured data, XML sitemap and articles. Test the generated HTML; do not promise rank 1 or Lighthouse 100 without measurement.
- Page-specific Article/Service/Organization/Breadcrumb structured data must match visible, factual content; do not mark illustrative screenshots as verified case studies.
- A frequently updated article must have an editorial date and real substance; create useful decision guides (e.g., clinic booking vs complete EMR, 5 steps before WhatsApp chatbot, Laravel API handoff checklist), not near-duplicate SEO landing pages.
- Avoid spam FAQPage markup assuming guaranteed Google rich results; only use FAQ schema for questions answered visibly.

## Acceptance
This release is NOT considered complete until all 23 WebP assets are physically available inside the deployed repo and representative routes return the correct images without 404, text remains readable on light/dark, both languages render, and a test lead demonstrably reaches the team.
