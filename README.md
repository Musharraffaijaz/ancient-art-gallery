# Ancient Art Gallery — Baba Enterprises

A luxury heritage art house website for **Ancient Art Gallery** (**Baba Enterprises**), based on **Othavadai Street, Mahabalipuram, Tamil Nadu, India**. Designed for international trade partners, art galleries, interior designers, architects, hospitality groups and private collectors.

This website is built as an editorial gallery showcase and enquiry platform—never an online retail shopping cart.

---

## Architecture & Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`)
- **Typography:** Noto Serif Display + Montserrat (`next/font/google`)
- **Motion:** Motion (`motion/react`) with full `prefers-reduced-motion` support
- **Journal CMS:** File-based MDX (`content/journal/*.mdx`) parsed via `gray-matter` and rendered server-side via `next-mdx-remote/rsc` + `remark-gfm`
- **Deployment & Forms:** Static Next.js export (`output: "export"` → `out/`) compatible with Netlify (`netlify.toml` + `public/__forms.html` for Netlify Forms), Netlify Drop, Vercel, Cloudflare Pages, GitHub Pages, and standard static web hosts

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Production Verification

```bash
npm run typecheck
npm run lint
npm run build
npx serve out
```

---

## Editable Business Configuration & Content

All core brand copy, configurable contact fields and navigation live in central data modules:

- **Business Identity, Contact Info, Hero Slides & Copy:** [`src/config/site.ts`](src/config/site.ts)
- **Collection Categories & Per-Collection PDF Catalogues:** [`src/data/collections.ts`](src/data/collections.ts)
- **Object Studies & Verified Specifications:** [`src/data/objects.ts`](src/data/objects.ts)

### Environment Variables

See [`.env.example`](.env.example). Configure these in Netlify Site Settings (or `.env.local` locally):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g. `https://ancientartgallery.in`) used in canonical tags, OpenGraph, `sitemap.xml`, and `robots.txt`. |
| `NEXT_PUBLIC_GALLERY_EMAIL` | Official business email address displayed in the footer, Contact and Trade pages. |
| `NEXT_PUBLIC_GALLERY_PHONE` | Official business telephone number. |
| `NEXT_PUBLIC_GALLERY_WHATSAPP` | Optional WhatsApp link (`https://wa.me/...`). |
| `NEXT_PUBLIC_SOCIAL_INSTAGRAM` | Optional Instagram profile URL. |
| `NEXT_PUBLIC_SOCIAL_LINKEDIN` | Optional LinkedIn company URL. |
| `NEXT_PUBLIC_SOCIAL_PINTEREST` | Optional Pinterest profile URL. |
| `NEXT_PUBLIC_MAIN_CATALOGUE_PDF` | Path or URL to the main PDF catalogue (e.g. `/catalogues/ancient-art-gallery-catalogue.pdf`). Leave empty to show "Request Our Catalogue" until supplied. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional custom form submission endpoint; defaults to `/__forms.html` for Netlify Forms. |
| `NEXT_PUBLIC_BACKGROUND_AUDIO_SRC` | Optional path or URL to the legally supplied ambient background track (defaults to `/audio/eid-aaye-faheem-abdullah.mp3`). |

### Background Music Setup
The persistent audio controller ([BackgroundAudioPlayer.tsx](src/components/layout/BackgroundAudioPlayer.tsx)) plays at low ambient volume (`12%`) across page transitions without restarting, respects browser autoplay policies, and provides discreet play/pause and mute/unmute controls:
1. Place the legally licensed MP3 file for *"Eid Aaye Rache Rache Eidgah Wechwoo Eidgah Wachvoo"* by Faheem Abdullah at `public/audio/eid-aaye-faheem-abdullah.mp3` (or configure `NEXT_PUBLIC_BACKGROUND_AUDIO_SRC`).
2. Rebuild/deploy—playback automatically enables once the file is present.

---

## How to Publish a New Journal Article

You can publish new articles without modifying any page components or redesigning the website:

1. Create a new `.mdx` file inside `content/journal/`, named after your clean URL slug (for example: `content/journal/pallava-relief-craftsmanship.mdx`).
2. Add the YAML frontmatter block at the top of the file:

```yaml
---
title: "Your Article Headline"
slug: "pallava-relief-craftsmanship"
date: "2026-12-31"
updatedAt: "2026-12-31"
category: "Mahabalipuram Heritage" # Or: Indian Architecture, Sculpture & Craftsmanship, Indian Art & Culture, Regional Heritage, Behind the Collection
excerpt: "A concise 1–2 sentence editorial summary shown on cards and journal listings."
coverImage: "/images/editorial/stone-carving-detail.webp"
coverAlt: "Descriptive alt text for accessibility and SEO"
seoTitle: "Custom SEO Title | 50–60 Characters Recommended"
metaDescription: "Compelling 140–155 character search snippet description."
editorialStatus: "verified" # Use "draft-editorial" for drafts awaiting fact-check
sources:
  - "Archaeological Survey of India (ASI)"
  - "UNESCO World Heritage Centre"
relatedCollections:
  - "sculptural-objects"
  - "heritage-decorative-arts"
---
```

3. Write the article body below the `---` delimiter using standard Markdown headings (`##`, `###`), paragraphs, lists, blockquotes (`>`), and internal links (e.g. `[Sculptural Objects](/collections/sculptural-objects)`).
4. Place any new cover images inside `public/images/journal/` (`.webp` recommended) and reference them via `/images/journal/filename.webp`.
5. Rebuild or redeploy (`git push` to Netlify). The new post automatically appears on `/journal`, category archive pages, the homepage preview, and `/sitemap.xml`.

---

## Adding Verified Object Specifications & PDF Catalogues

### Object Specifications (`src/data/objects.ts`)
Representative works initially omit unverified physical dimensions, materials and origin fields (`specifications: {}`) so no unverified specification is ever published. Once Baba Enterprises verifies a piece, fill in only confirmed attributes:

```ts
specifications: {
  material: "Carved black granite",
  dimensions: "48 × 22 × 18 cm",
  finish: "Hand-honed matte finish",
  origin: "Mahabalipuram, Tamil Nadu, India",
  edition: "Made to order / Curated edition",
}
```

### PDF Catalogues
1. Place the verified PDF file under `public/catalogues/` (e.g., `public/catalogues/ancient-art-gallery-catalogue.pdf`).
2. Set `NEXT_PUBLIC_MAIN_CATALOGUE_PDF=/catalogues/ancient-art-gallery-catalogue.pdf` (or set `cataloguePdf` per collection in `src/data/collections.ts`).
3. Every `Request Catalogue` button across collection and object pages automatically switches to **View PDF Catalogue** (new tab) + **Download**.

---

## Netlify & Multi-Platform Deployment

This site exports cleanly as static HTML/CSS/JS into the `out/` directory (`output: "export"` in `next.config.ts`), so it deploys reliably on **Netlify** (Git-connected or Netlify Drop), **Vercel**, **Cloudflare Pages**, **GitHub Pages**, and standard static servers.

### Netlify (Git Deployment)

1. Connect the repository to Netlify with an empty **Base directory**. Netlify builds `npm run build` and publishes `out/` using `NETLIFY_NEXT_PLUGIN_SKIP = "true"` as configured in `netlify.toml`.
2. Add environment variables (`NEXT_PUBLIC_SITE_URL`, gallery contact info, etc.) under **Site configuration → Environment variables**.
3. Enable **Forms** in the Netlify dashboard under **Forms → Usage and configuration → Form detection**. Static schemas in `public/__forms.html` (copied to `out/__forms.html`) register three forms automatically on deploy:
   - `contact-enquiry` (`/contact`)
   - `trade-enquiry` (`/trade`)
   - `catalogue-request` (`/catalogue`)
4. Configure Netlify Form email notifications to forward submissions to Baba Enterprises' inbox.

> **Local preview note:** In local preview mode (outside Netlify Edge), submitting a form returns `404`/`405` from the static HTML file and displays an honest error message rather than faking submission success.
