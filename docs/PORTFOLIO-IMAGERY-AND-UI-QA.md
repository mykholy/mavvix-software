# Mavvix — UI/UX & Portfolio Imagery

Date: 2026-10-20.

## Verified live baseline (before this PR)
- `https://mavvix.com/ar`, `/en`, `/ar/portfolio`, `/ar/offers` responded with the deployed redesigned site's metadata.
- The logo SVG was rendered by the browser and had nonzero natural dimensions.
- Site carries two localizations and persistent theme controls.
- Portfolio case tiles reused the same two generic SVG graphics and included poorly themed content under light surfaces.

## Changes
- Use validated Unsplash free-license photos from individually reviewed photo pages. Images are a visual representation of the INDUSTRY, not proof of Mavvix delivery. Source links and photographer names are displayed.
- Added Next image optimization remote pattern for `images.unsplash.com`, AVIF/WebP formats, responsive sizes.
- Portfolio filter and cards now use semantic light/dark design tokens; focus and selection states are accessible.
- Home has real-photo editorial inspiration section, and hero uses a photographed modern office with a concise illustrative workflow overlay.
- Brand in header enlarged, breakpoint shifts to xl to avoid desktop navigation crowding.
- Adjusted FAQ, add-on, solution/service and About cards for both themes.
- Added portfolio checks for both languages to the smoke suite.

## No invented projects
Do NOT re-label reference photos as work performed by Mavvix. A genuine case needs a source screenshot of the running deliverable, signed-off public company/project name, scope delivered, role/permission to publish, verified live/demo link and clear limitations.

## Licensed imagery source pages
- Fashion boutique: https://unsplash.com/es/fotos/ropa-colgada-en-el-perchero-vFcfeKAKGlg
- Clinic: https://unsplash.com/photos/hospital-lobby-reception-with-signage-nMyM7fxpokE
- Restaurant: https://unsplash.com/photos/elegant-restaurant-dining-area-with-set-tables-and-plush-seating-vfdeITtcEJI
- Service business: https://unsplash.com/photos/a-modern-office-space-with-stylish-decor-cFJcDGUWnes
- SaaS/business operations visual: https://unsplash.com/photos/modern-office-interior-with-glass-walls-and-walkways-V_yQ8IyCmYY
- Business website: https://unsplash.com/photos/modern-glass-office-buildings-against-a-pale-sky-yha3K_xFLqk

License: https://unsplash.com/license ; usable commercially as photographs subject to personality/property/trademark rights. Do not imply that a photographed business is our customer.

## Premerge QA
- npm ci && npm run lint && npx tsc --noEmit && npm run build
- node scripts/smoke.mjs && node scripts/site-integrity.mjs
- Ensure Next image optimization can fetch all Unsplash images on staging and no 400 image URLs.
- Run browser visual acceptance with 390x844 and 1440x900 for /ar, /en, /ar/portfolio, /en/portfolio, /ar/contact, /ar/services, /en/services and in light/dark.
- Ensure filter contrast, active tab, card text and source credit remain legible.
- Verify responsive nav, logo, hero photo, horizontal overflow, URLs, lead capture fallback, keyboard focus and missing images.
- Do not enable paid traffic or merge if production lead capture is unverified.
