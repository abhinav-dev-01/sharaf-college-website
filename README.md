# Sharaf Arts & Science College Website (`frontend`)

Static, SEO-optimized, responsive React + Vite + Tailwind CSS website for **Sharaf Arts & Science College, Padanna, Kasaragod, Kerala** (Affiliated to Kannur University).

## Tech Stack
- **React 18** + **Vite**
- **Tailwind CSS** (Modern Green & White Academic Theme)
- **React Router DOM** (route-level `React.lazy()` code splitting)
- **React Helmet Async** (per-page `<title>`, meta descriptions, canonical URLs, Open Graph, Twitter Card, JSON-LD structured data)
- **Lucide React** & **Framer Motion**
- **Build-Time Static Prerendering** (`scripts/prerender.mjs`) generating full HTML for all routes, plus `sitemap.xml` and `robots.txt`

## Local Development & Build

```bash
npm install
npm run dev
```

To create a production build with prerendered static HTML for every route:

```bash
npm run build
npm run preview
```

## Configuration & Placeholders
1. **Domain & Analytics Placeholders**:
   - Configure `VITE_SITE_URL`, `VITE_GSC_VERIFICATION`, and `VITE_GA4_MEASUREMENT_ID` in `.env` (see `.env.example`) and uncomment the Search Console / GA4 tags in `index.html` when ready for launch.
2. **Forms (Google Apps Script / Sheets)**:
   - Set `VITE_GOOGLE_APPS_SCRIPT_URL` in `.env` to enable online submission. If left unset, forms will never display a fake success message and instead guide visitors to send via email (`mailto:`) or phone (`0467-2277959`).
3. **Institutional Content & Photos**:
   - Replace representative WebP images in `public/images/` with official campus photography while preserving filenames or updating `src/data/`.
   - Update `[Principal Name — To Be Updated]` in `src/data/collegeInfo.js`, confirm active-session courses in `src/data/courses.js`, and update notices in `src/data/events.js`.
