# N&J Sushi & Steak — Premium Brand Website

A Vercel-ready bilingual (Arabic RTL + English LTR) Next.js website for **N&J Sushi & Steak** in Safita — South Corniche.

## What is included

- Premium responsive public website in Arabic and English.
- Procedural WebGL / Three.js hero: gold orbital forms, fire/sea ribbons and particles — no heavy 3D model downloads required.
- Framer Motion reveals, magnetic CTAs, tilt cards, animated loader, scroll progress, ambient cursor, marquee and glass navigation.
- Full menu explorer: Sushi, Steak, Signature Shrimp, Starters, Sides, Desserts, N&J Coffee and Drinks.
- Visit/reservation request flow that can open WhatsApp once the number is configured.
- N&J Coffee dedicated page.
- Brand story and visual identity pages using the official N&J assets.
- Search/answer page with crawlable FAQ + an on-site N&J Concierge for common questions.
- Search-focused journal pages with direct factual answers in Arabic and English.
- Public JSON endpoints:
  - `/api/health`
  - `/api/knowledge`
  - `/api/menu`
- SEO infrastructure:
  - Next Metadata API
  - localized canonical URLs and language alternates
  - `sitemap.xml`
  - `robots.txt`
  - explicit `OAI-SearchBot` access
  - Restaurant, CafeOrCoffeeShop, WebSite, FAQ, Article and Breadcrumb JSON-LD
  - `llms.txt` as an additional machine-readable summary
  - accessible semantic content and ARIA labels
- Vercel Analytics integration.
- Official brand art, logo system, uniform, menu, coffee packaging and site-progress photos in `/public`.

## Important privacy choice

The **internal N&J Master Business Book is deliberately NOT published inside the website**. It contains partnership/financial/operational information that should not be public. The public site exposes the brand, menu, guest information, factual guides and public restaurant knowledge only.

## 1) Configure before deploying

Copy `.env.example` to `.env.local` and fill in the real values:

```bash
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
NEXT_PUBLIC_WHATSAPP_NUMBER=963XXXXXXXXX
NEXT_PUBLIC_PHONE=+963...
NEXT_PUBLIC_EMAIL=hello@your-domain.com
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/...
NEXT_PUBLIC_FACEBOOK_URL=https://facebook.com/...
NEXT_PUBLIC_TIKTOK_URL=https://tiktok.com/@...
```

`NEXT_PUBLIC_SITE_URL` is especially important because canonical URLs, structured data and the sitemap use it.

## 2) Run locally

```bash
npm install
npm run dev
```

Then open:

- Arabic: `http://localhost:3000/ar`
- English: `http://localhost:3000/en`

Optional code check:

```bash
npm run check
```

## 3) Deploy to Vercel

### Recommended: GitHub

1. Create a new GitHub repository.
2. Push this project.
3. In Vercel choose **Add New → Project** and import the repository.
4. Add the environment variables above in **Project Settings → Environment Variables**.
5. Deploy.
6. Add your custom domain in Vercel and update `NEXT_PUBLIC_SITE_URL` to the final production URL, then redeploy.

### Or with Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

## 4) SEO / ChatGPT search launch checklist

After the final domain is live:

1. Confirm `/robots.txt` loads and explicitly allows `OAI-SearchBot`.
2. Confirm `/sitemap.xml` contains the final domain.
3. Open `/api/knowledge` and confirm the public facts are correct.
4. Add the site to Google Search Console and submit `/sitemap.xml`.
5. Create/complete the restaurant's public local business profiles and keep name, location and opening hours consistent everywhere.
6. Add the real social links and WhatsApp number.
7. When prices or hours change, update `lib/menu.ts` or `lib/site.ts` and redeploy.
8. Continue publishing useful, accurate local pages in `/journal`; do not publish thin keyword-stuffed content.

### OAI crawler configuration

`app/robots.ts` currently does this intentionally:

- `OAI-SearchBot` → **Allow** (supports discoverability in ChatGPT search)
- `GPTBot` → **Disallow** (keeps model-training crawling separate from search visibility)

If the owners explicitly want GPTBot crawling too, change its rule to `allow: '/'`.

## 5) Core content files

- `lib/site.ts` — public restaurant facts, hours, address text, contacts, bilingual site copy.
- `lib/menu.ts` — menu and pricing.
- `lib/articles.ts` — search/answer journal.
- `lib/seo.ts` — structured data.
- `app/globals.css` — the complete premium visual system.
- `components/Hero3D.tsx` — procedural 3D hero.
- `components/ReservationForm.tsx` — booking request flow.
- `components/Concierge.tsx` — local on-site Q&A.

## 6) Menu prices

The prices currently in the code are the **V1 planning values from the N&J study**. Before the public launch, review supplier costings and update final prices in `lib/menu.ts`.

## 7) Performance philosophy

The site keeps the hero 3D procedural instead of downloading a large `.glb` model. WebGL pixel ratio is capped, images use Next Image, text content remains server-rendered for crawling, and CSS respects `prefers-reduced-motion`.

## 8) What to update after opening

On or immediately after opening:

- Remove or rewrite pre-opening language where needed.
- Replace construction photos with professional food/interior photography.
- Update N&J Coffee morning hours once finalized.
- Add the final phone / WhatsApp / social links.
- Update prices from real recipe costing.
- Add the actual map pin / precise business listing URL once the listing exists.

---

**Brand line:** FIRE. SEA. N&J.

## Visual upgrade V2

The public-facing pages no longer use brand-book screenshots or unfinished-site photos as large editorial visuals. V2 uses cinematic food / hospitality photography, layered gradients, native brand UI, richer motion and a more refined premium-casual art direction.

### Editorial photography
The V2 build references free-to-use Unsplash photography in the website experience. Source links are centralized in `lib/media.ts` so they can be replaced later with original N&J photography after the restaurant shoot.

For production after opening, replace stock/editorial mood imagery with original N&J photography while keeping the same crops and visual treatment. This is better for authenticity and local SEO.
