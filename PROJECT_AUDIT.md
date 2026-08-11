# N&J Website V2 — project audit

## Visual direction
- Public pages no longer depend on brand-book screenshots or unfinished-site photos as the main visual language.
- Cinematic premium food / hospitality photography is centralized in `lib/media.ts`.
- Hero combines editorial photography, 3D fire/sea composition, gradients, noise, glow and motion.
- Signature cards are photographic and use controlled luxury overlays.
- Story page renders the identity natively in HTML/CSS rather than showing screenshots of the brand book.
- N&J Coffee has a dedicated cinematic visual treatment.
- Menu has a photographic hero and category-specific visual banner.

## Brand / UX
- Gold remains an accent rather than a large background color.
- Charcoal/black, brass, fire burgundy, sea teal and warm ivory remain the core visual system.
- RTL Arabic and LTR English architecture is retained.
- Navigation, loader, page framing, ambient backgrounds and section hierarchy were refined.

## SEO / product architecture retained
- Localized metadata and canonical/hreflang structure.
- Restaurant / breadcrumb / article JSON-LD.
- robots.ts, sitemap.ts, llms.txt and knowledge/menu APIs.
- Ask N&J concierge and reservation flow retained.

## Validation
- TypeScript parser check shows no JSX/syntax errors in the V2 changes.
- A pre-existing strict-null issue in the Journal article route was corrected.
- Full dependency build should be run after `npm install` locally or by Vercel.
