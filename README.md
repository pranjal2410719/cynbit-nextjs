# Cynbit Technologies — Next.js App Router Website

Production-ready Next.js 16.4.6 (App Router + Turbopack + Tailwind CSS v4) web application for **Cynbit Technologies** (`cynbit.in`), migrated and optimized from the original Vite + React SPA.

---

## Comparison & Changes vs. Original (`https://www.cynbit.in/`)

| Area | Original (`cynbit.in` / Vite SPA) | Local Next.js Version |
| :--- | :--- | :--- |
| **Rendering & Routing** | Client-side hash/SPA routing (`src/router.tsx`) | **Next.js App Router** with clean URLs and **87 statically prerendered (SSG)** pages |
| **SEO & Metadata** | Single static `index.html` title/description | Per-route `metadata` and dynamic `generateMetadata` for all blog, case study, career, and diary slugs |
| **Fonts** | Render-blocking `@import url(...)` in CSS | Self-hosted `Plus_Jakarta_Sans` and `Manrope` via `next/font/google` (`display: swap`) + preconnected Material Symbols |
| **Images** | External Pexels/Unsplash URLs with `<img>` tags | All 15 external images downloaded locally into `public/images/` and served via `next/image` (AVIF/WebP + responsive `sizes`) |
| **Desktop Layout** | Constrained to `max-w-6xl` (`1152px`) | Widened to `max-w-[1440px]` for full-screen desktop breathing room while remaining responsive |
| **Resilience & UX** | Client-side fallback only | Dedicated `not-found.tsx` (404), `error.tsx`, `global-error.tsx`, and `loading.tsx` boundaries |
| **First-Load Caching** | Standard browser cache | Production Service Worker (`public/sw.js`) + immutable asset `Cache-Control` headers |

---

## Key Optimizations

1. **Zero External Image Dependencies**: Eliminated third-party image host latency and broken links (including a 404 Unsplash URL) by hosting all assets locally in `public/images/` and `public/team/`.
2. **Automatic Code Splitting & Prefetching**: Replaced custom hash links with `next/link` for instant client-side transitions and route-level bundle splitting.
3. **Font & CSS Optimization**: Removed render-blocking CSS `@import` and configured Tailwind CSS v4 via `@tailwindcss/postcss`.
4. **Browser Caching & Dev Safety**: `ServiceWorkerRegistrar` registers `/sw.js` in production for fast repeat loads and automatically unregisters stale workers in development.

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

### Push to GitHub

```bash
git init
git add .
git commit -m "feat: Next.js App Router migration and performance optimizations"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Deploy to Netlify

This repository includes `netlify.toml` preconfigured for Next.js (`@netlify/plugin-nextjs`, `.next` publish directory, and `Cache-Control` headers):

1. Connect your GitHub repository in **Netlify → Add new site → Import an existing project**.
2. Netlify will automatically detect `netlify.toml` (`npm run build` / `.next`).
3. Click **Deploy site**.
