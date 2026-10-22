# Mavvix GA4 and Search Console release notes

Date: 2026-10-22

## Confirmed connected accounts
- Windsor.ai GA4: account 560174930, name mavvix.
- Windsor.ai Search Console: sc-domain:mavvix.com.
- Measurement ID supplied by site owner: G-XFZZ8J7Q4F.
- Search Console DNS verification records already exist. Do not replace DNS verification with guessed tokens.
- The separate string z1tgj7ku7n was not installed as a verification token because its origin and verification method were not established. GA4 ownership and measurement stream pairing must be checked in Analytics Admin.

## Implementation
- Loads gtag.js once via next/script, and configures G-XFZZ8J7Q4F with send_page_view false.
- Implements Analytics Consent Mode: analytics denied until accepted, and all ad consent fields denied.
- Manual page_view events on Next App Router URL changes; language locale included, no raw URL query.
- WhatsApp / CTA clicks and form milestones are recorded with fixed, non-personal dimensions only. Do not mark a click on WhatsApp or open mailto as a completed lead.
- Contact handoff has a visible WhatsApp/email link even if a browser blocks window.open.
- Do not activate NEXT_PUBLIC_LEADS_API_ENABLED without working durable LEADS_WEBHOOK_URL and an end-to-end proof of receipt.

## GA4 and Search Console QA
1. Verify the Admin > Data streams measurement ID G-XFZZ8J7Q4F is the stream under connected GA4 account 560174930.
2. In an incognito browser allow analytics, navigate between /ar and /en and verify exactly one page_view per route in DebugView/Realtime.
3. Test whatsapp_click, contact_form_submit, contact_handoff_open, lead_submit_success only when real successful submission is confirmed.
4. Ensure no phone, email, customer message or query strings are included in analytics payloads.
5. In Search Console inspect domain property mavvix.com and submit sitemap at https://mavvix.com/sitemap.xml, check Pages indexing and top nonbrand queries.
6. Existing Search Console data observed 2026-10-19 and 2026-10-20: two branded queries only; no evidence of nonbrand visibility yet.
7. Test performance, Core Web Vitals and accessibility on live mobile devices; no guaranteed 100% score or first position.
