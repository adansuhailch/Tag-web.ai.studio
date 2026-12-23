# Tag Web — Interactive HTML, CSS & JavaScript Learning Platform

**Tag Web** is a dark cyber developer learning studio created by **Hafiz Muhammad Adan** ([https://app-tagweb.vercel.app/)}(https://app-tagweb.vercel.app/) for mastering HTML5, CSS3, and modern JavaScript (63 topics) with live interactive playgrounds, downloadable PDF cheatsheets, quizzes, roadmaps, and offline-ready PWA support.

## Core Features

- **Gateway Homepage & Guided Navigator**: Two-stage technology and goal selector linking directly into lessons, playgrounds, cheatsheets, or quizzes.
- **Learning Dashboard & Universal Search (`Ctrl+K`)**: Unified overview of progress, recently viewed topics, quick resume, and instant keyboard-navigable search across HTML, CSS, JavaScript, and cheatsheets.
- **Complete Curriculum**:
  - **HTML Reference**: 10 categories with live examples and attribute tables.
  - **CSS Reference**: 11 categories with syntax, properties, and interactive demonstrations.
  - **JavaScript Learning Hub**: 63 sequential topics across 10 categories with runtime console capture.
- **Live Lesson Editor & Sandboxed Preview**: CodeMirror 6 syntax-highlighted editor paired with an isolated `sandbox="allow-scripts"` preview frame, console log output, knowledge checks, and persistent personal notes.
- **Interactive CSS Playgrounds**: Visual builders for Flexbox, CSS Grid, Box Model Inspector, and Shadows/Filters/Transforms with one-click CSS export.
- **PDF Cheatsheets Library**: 5 interactive reference sheets with instant copy snippets and real downloadable PDFs in `/public/cheatsheets/`.
- **Unified Quiz & Practice Engine**: Multi-technology, category, difficulty, randomized, and practice modes with mistake explanations.
- **Personal Learning Space**: Local browser persistence (`localStorage`) for progress, bookmarks, notes, recent history, JSON backup/export, and restore.
- **Progressive Web App (PWA) & SEO**: Installable offline-first build (`vite-plugin-pwa`), manifest, custom icons, `sitemap.xml`, `robots.txt`, and `netlify.toml` SPA routing.

## Local Development

```bash
npm install
npm run dev
```

Runs the Vite development server on port `3000`.

## Production Build & Verification

```bash
npm run lint
npm run build
```

Generates the static bundle, service worker (`dist/sw.js`), and web manifest (`dist/manifest.webmanifest`) inside `dist/`.

## Optional Contact Form Delivery (EmailJS)

The `/contact` page validates all fields and opens a formatted `mailto:adansuhailch@gmail.com` or clipboard copy fallback by default. To enable direct browser delivery via EmailJS, configure the following optional environment variables (see `.env.example`):

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
- `VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID` (optional confirmation reply template)

## License & Contact

Created by **Hafiz Muhammad Adan** — [adansuhailch@gmail.com](mailto:adansuhailch@gmail.com)
