# LegaC Health Sciences: website

Single-page site for LegaC [Health Sciences], the Swiss health science and longevity
holding group wholly owned by LegaC Capital AG (Zug).

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis · Three.js

## Run

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en
npm run build && npm start
```

Deploys to Vercel as a standard Next.js project with no environment variables.

## Editing content

All copy lives in **`content/en.ts`**. Components never contain user-facing text.
Search for `PLACEHOLDER` to find everything that must be replaced before launch.
German and French routes (`/de`, `/fr`) exist and currently show English; add
`content/de.ts` / `content/fr.ts` with the same shape and register them in `content/index.ts`.

Design rules (palette, type, motion, banned styles) are in **`CLAUDE.md`**.

## Structure

```
app/
  [locale]/layout.tsx        metadata, hreflang, JSON-LD, pre-paint theme/intro script
  [locale]/page.tsx          section order + global chrome
  [locale]/opengraph-image   generated OG image
  sitemap.ts, robots.ts
  globals.css                tokens, grid, type scale, components
components/
  brand/      Mark (compass + helix), Logo
  chrome/     Nav, Footer, Preloader, SmoothScroll, ScrollProgress, Cursor, Grain,
              MotionController, LegalModals, CookieBanner
  sections/   Hero(+Motion), Approach, Companies(+Track), Science(+Grid),
              Presence(+WorldMap, OfficeButton), Ownership, Insights, Contact
  ui/         SectionHead, Clock, ContactForm, HelixStatic, ScienceGlyph
  gl/         helix.ts (WebGL particle field, lazy)
content/      en.ts (all copy), index.ts (locales)
lib/          motion.ts, land-dots.json (map mask; regenerate with scripts/build-land-dots.mjs)
public/brand  logo SVGs (navy, white)
```

## Placeholders to replace

| Item | Where |
|---|---|
| Descriptor ("Health Sciences") and legal name | `content/en.ts` → `brand` |
| Year established | `brand.established`, `hero.meta` |
| Logo / compass mark (drawn from scratch; swap in master artwork) | `components/brand/Mark.tsx`, `public/brand/*.svg`, `public/favicon.svg` |
| Licensed font (Neue Haas Grotesk; Inter Tight is the fallback in use) | add `@font-face` in `app/globals.css`; the stack already lists it first |
| Company names, sectors, jurisdictions, descriptions, URLs | `companies.items` |
| Offices and roles (Munich, Singapore are placeholders) | `presence.offices` |
| Timeline milestones | `approach.timeline` |
| Figures (companies, jurisdictions) | `ownership.figures` |
| Insights articles and links | `insights.items` |
| Registered address, UID, representative, email | `contact`, `legal.imprint` |
| Formspree endpoint | `contact.form.endpoint` (the form shows an error until set) |
| Domain | `meta.siteUrl` |
| Legal texts (privacy, terms, disclaimer): counsel review | `legal` |
| Imagery (none used; all visuals are code-rendered) | n/a |
