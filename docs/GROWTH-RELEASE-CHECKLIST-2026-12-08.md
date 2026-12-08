# Growth release checklist — 2026-12-08

## Confirmed
- PR #36 squash-merged: 74b25310839f81487d76c1be52fa560c3eeb8a38. Post-merge Website checks 48051646219 passed.
- PR #37 head 76d41126: Website checks 48052760021, campaign browser QA 48052759781 passed. 80 responsive/locale/theme scenarios, 40 screenshots (artifact 16163003602), four local persistent browser intake flows, receipt retry and deduplication. Production dependency audit passed.
- Internal preview capture run 48052760252 failed all six navigations. Artifact 16163652412 contains only failure manifest, not project images. Do not present the illustrative gallery as real screenshots.
- Subsequent changes: compact portfolio intro, tighter gallery, suppress floating WhatsApp on portfolio only, regression assertion, more explicit HTTP/redirect diagnostics for preview capture. Latest head must be revalidated.

## P0 — release
- [ ] Latest exact-head Website checks, browser QA, security audit, visual review; then merge PR #37.
- [ ] Verify deployed revision using release.json and read-only growth verification workflow. Check GET /api/leads; capability is not proof of actual persistence.
- [ ] Verify staging lead receipt, actual storage provider, CRM category/filter/CSV and email delivery, including referrals; avoid dummy production leads and storage migration.
- [ ] Capture authorized client project screenshots at desktop/mobile; confirm correct public origin and access. Review each for private data and publication rights. No project media is published by this PR.

## P1 — commercial readiness
- [ ] Approve pricing, scope, and referral eligibility/commission, duplicate/refund/payout terms.
- [ ] Prepare 3 case studies and ad creatives using approved evidence; explicitly label previews and never invent metrics.
- [ ] Build prioritized prospect list, assign follow-up ownership and track qualified leads, offers, contracts and collected payments.
- [ ] Approve limited campaign budget and confirm existing spend-limit status before activation. No automatic spend.
- [ ] Verify consent-aware attribution and actual cleared payment before Purchase tracking.

## P2 — separate scope
- [ ] Native referral accounts, referral ownership, commission ledger and audited payouts; the existing referral intake is a contact classification, not a native ledger.
- [ ] Meta CAPI/Pixel deduplication and real payment integration, after consent and payment verification.
- [ ] Full CRM backend migration only with backup, reconciliation and explicit approval; do not change active storage simply to finish the checklist.
