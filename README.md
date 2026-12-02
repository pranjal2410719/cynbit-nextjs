# Cynbit Technologies — Next.js App Router Website

Production-ready **Next.js 16.4.6 (App Router + Turbopack + Tailwind CSS v4)** web application for **Cynbit Technologies** (`cynbit.in`), engineered for maximum browser performance, SEO, asset reliability, and seamless Netlify deployment.

---

## Deep Comparison: Original (`https://www.cynbit.in/`) vs. Local Next.js Build

| Dimension | Original Website (`cynbit.in` / Vite SPA) | Local Next.js 16 App Router Build | Impact |
| :--- | :--- | :--- | :--- |
| **Rendering Architecture** | Client-side Single Page Application (SPA); browser downloads JS bundle first, then renders DOM | **Static Site Generation (SSG)** across all **87 routes** (`generateStaticParams` + Server Components) | Instant First Contentful Paint (FCP) and zero blank-screen flash |
| **Routing & URLs** | Hash/client-side router (`src/router.tsx`) | Native **Next.js App Router** (`src/app/`) with clean, crawlable URLs and `next/link` prefetching | Better search engine indexing and instant client-side transitions |
| **SEO & Social Metadata** | Single static `index.html` `<title>` and `<meta>` shared across all views | Per-route `metadata` and dynamic `generateMetadata()` for every `/blog/[slug]`, `/case-studies/[slug]`, `/careers/[slug]`, and `/diaries/[slug]` | Accurate OpenGraph, Twitter cards, and search snippets per page |
| **Typography Loading** | Render-blocking CSS `@import url("https://fonts.googleapis.com/...")` | Self-hosted `Plus_Jakarta_Sans` and `Manrope` via `next/font/google` (`display: swap`) + preconnected Material Symbols | Eliminates font-blocking network round-trips and Cumulative Layout Shift (CLS) |
| **Image Pipeline** | External Pexels/Unsplash URLs via raw `<img>` tags (including a broken 404 Unsplash URL) | All **15 external images** downloaded locally into `public/images/` and served via `next/image` (AVIF/WebP + responsive `sizes`) | Zero third-party host failures, automatic format negotiation, and smaller payloads |
| **Desktop Viewport & Responsiveness** | Content constrained to `max-w-6xl` (`1152px`), leaving large unused margins on desktop | Widened to `max-w-[1440px]` across all 49 layout containers with responsive padding | Full-screen desktop breathing room while preserving mobile/tablet responsiveness |
| **Error & Loading Resilience** | Generic client-side fallback only | Dedicated `not-found.tsx` (404), `error.tsx`, `global-error.tsx`, and `loading.tsx` boundaries | Graceful recovery and clear user feedback on network/runtime errors |
| **Caching & Offline Readiness** | Standard HTTP cache headers only | Production Service Worker (`public/sw.js`, `cynbit-v2`) + immutable `Cache-Control` headers in `netlify.toml` | Near-instant repeat visits and offline core-asset resilience |

---

## Detailed Performance & Browser Optimizations

1. **Zero External Image Dependencies (`public/images/` + `next/image`)**
   - Replaced all 13 Unsplash case-study URLs and 2 Pexels sky-background URLs with local assets under `public/images/` and `public/team/`.
   - Fixed the broken `fintech-payments-evolution.jpg` asset (which returned HTTP 404 from Unsplash).
   - Configured `next.config.ts` with `images.formats: ["image/avif", "image/webp"]` and `compress: true` so browsers receive the smallest supported format.

2. **Eliminated Render-Blocking CSS & Fonts**
   - Removed the external `@import url(...)` from `src/app/globals.css`.
   - Loaded `Plus_Jakarta_Sans` and `Manrope` at build time with `next/font/google` and CSS variables (`--font-jakarta`, `--font-manrope`), and added `<link rel="preconnect">` for Google Fonts icons.

3. **Route-Level Code Splitting & Prefetching**
   - Replaced custom anchor/hash navigation with `next/link`, enabling automatic viewport prefetching and per-route JavaScript chunking.
   - Moved interactive client views to `src/views/` while keeping `src/app/` route entry points as lightweight Server Components.

4. **Production Service Worker & Dev-Safe Cache Hygiene**
   - `public/sw.js` (`CACHE_VERSION = "cynbit-v2"`) caches core assets on first load in production.
   - `ServiceWorkerRegistrar` (`src/components/ServiceWorkerRegistrar.tsx`) registers `/sw.js` only in `production` and automatically unregisters stale workers and clears `caches` in `development` (`next dev`) to prevent hydration mismatches.

5. **Netlify Edge & Asset Headers (`netlify.toml`)**
   - Configured `@netlify/plugin-nextjs` with `npm run build` and `.next` publish directory.
   - Set `Cache-Control: public, max-age=0, must-revalidate` on `/sw.js` and `Cache-Control: public, max-age=31536000, immutable` on `/images/*` and `/team/*`.

---

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run start
```

---

## GitHub & Netlify Deployment

- **GitHub Repository**: `https://github.com/pranjal2410719/cynbit-nextjs.git` (`main` branch)
- **Netlify**: Connect the repository in **Netlify → Add new site → Import an existing project**; `netlify.toml` configures the build and headers automatically.
