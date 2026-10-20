# Mavvix Website — Brand Redesign

Updated: 2026-10-20.

Brand: Mavvix Software, newly reconstructed vector ribbon M, blue #1667F5, cyan #0BBFC7, ink #0B1220. Neutral light surfaces and deep-navy dark surfaces. Restraint over synthetic robots, fake graphs or client claims.

The homepage demo is marked illustrative. No fictional contacts, locations, proof or ROI from visual mockups were used. Existing siteConfig contact details remain the source of truth.

Routes: /ar and /en remain stable, with RTL/LTR and shared content structure. Theme follows OS preference until the visitor chooses light or dark; chosen mode persists locally. Header includes keyboard-accessible menu, theme switch and alternate language link.

Prelaunch acceptance: npm ci; npm run lint; npx tsc --noEmit; npm run build; node scripts/smoke.mjs; node scripts/site-integrity.mjs; verify both themes at 360/390/768/1440px in Arabic and English. Confirm production lead delivery and notifications before any paid acquisition.

Do not mark deployed until the host/build and live routes are verified. The existing API requires a configured LEADS_WEBHOOK_URL plus tested durable storage; NEXT_PUBLIC_LEADS_API_ENABLED is only enabled after confirmation.
