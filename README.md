# Get The Glow Girl

Handmade organic hair-mask brand site — Next.js (App Router) + TypeScript, statically generated for SEO and Core Web Vitals.

Migrated from a static HTML/CSS/JS build (archived in `legacy-static/` for reference — not part of the deployed app).

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build (also runs during Vercel deploys)
npm run start      # serve the production build locally
npm run lint       # ESLint (next/core-web-vitals + TypeScript rules)
npm run typecheck  # tsc --noEmit
```

## Editing content

Everything editorial lives in `src/content/` as plain typed objects/arrays — no component code needs to change to update copy, products, or media:

| File | What it holds |
| --- | --- |
| `profile.ts` | Instagram handle, bio, follower/post counts, WhatsApp number |
| `products.ts` | Shop categories + products. Each product's `id` doubles as its `/products/[id]` URL — add a product here and its page is generated automatically at build time. |
| `ingredients.ts` | Hero orbit chips + the Ingredients grid |
| `reels.ts` / `feed.ts` / `reviews.ts` | Reels carousel, Instagram feed grid, testimonials |
| `site-copy.ts` | All section headings/body copy/labels (`CONTENT` object) |

Images/videos live in `public/assets/...` — reference them with a leading `/` (e.g. `/assets/feed/04.jpg`).

## SEO

- Per-page metadata (title/description/canonical/Open Graph/Twitter cards) via the Next.js Metadata API — see `src/app/layout.tsx` (site-wide defaults) and `src/app/products/[slug]/page.tsx` (per-product overrides).
- JSON-LD: `Organization`/`WebSite` in the root layout, `Product` (with `offers`) on every product page.
- `src/app/sitemap.ts` and `src/app/robots.ts` generate `/sitemap.xml` and `/robots.txt` automatically from `PRODUCTS` — no manual XML to maintain.
- Favicon is `src/app/icon.svg` (Next's auto-favicon convention).

Before launch: set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the real production domain if it ever changes, and swap the placeholder Formspree endpoint in `src/components/sections/CtaBand.tsx` (`action="https://formspree.io/f/your-form-id"`) for a real form ID, or the waitlist signup will silently no-op.

## Deploying (Vercel)

1. Push this repo to GitHub/GitLab/Bitbucket.
2. [Import the repo in Vercel](https://vercel.com/new) — no build config needed, Next.js is auto-detected.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL=https://gettheglow.in` in Vercel → Project Settings → Environment Variables.
4. In Vercel → Domains, add `gettheglow.in` and follow the DNS instructions from your registrar.

## Architecture notes

- **Cart/checkout** is entirely client-side (React Context + `localStorage`, see `src/lib/cart-context.tsx`) — checkout builds a pre-filled WhatsApp message rather than going through a payment backend, matching how the brand actually takes orders today.
- **Fonts** are self-hosted and subset automatically via `next/font/google` (`src/lib/fonts.ts`) — no external font requests.
- **Images** use `next/image` throughout (automatic AVIF/WebP + responsive sizing + lazy loading); reel/story videos are plain `<video preload="none">`, only fetched once a visitor presses play.
- The scroll fade-in animation (`.reveal`) runs on a small `IntersectionObserver` hook (`src/components/ui/RevealOnScroll.tsx`) rather than GSAP + ScrollTrigger, which the original static site pulled in for that one effect.
