# Content & Assets Checklist — Ancient Art Gallery (Baba Enterprises)

This checklist records all provisional visual assets, editable placeholders and business details that **Baba Enterprises** should review, confirm or supply prior to full commercial launch.

No contact numbers, email addresses, product dimensions, provenance claims, founding dates, testimonials or client logos have been fabricated in this build.

---

## 1. Brand Logo & Identity Assets
- [ ] **Primary Wordmark / Emblem (`SVG` & transparent `PNG`):** Currently rendered via refined Noto Serif Display editorial typography. Supply vector SVG marks (light version for dark backgrounds / hero overlay, dark charcoal version for ivory headers) and configure `siteConfig.assets.logoMark` in [`src/config/site.ts`](src/config/site.ts).
- [ ] **Favicon / App Icon:** Supply a simplified square monogram (`512×512` PNG / `favicon.ico`) for browser tabs and mobile bookmarks.

## 2. Business Contact & Location Details
Configure in `.env.local` / Netlify Environment Variables or [`src/config/site.ts`](src/config/site.ts):
- [ ] **Verified Business Email:** (`NEXT_PUBLIC_GALLERY_EMAIL`)
- [ ] **Verified Business Telephone:** (`NEXT_PUBLIC_GALLERY_PHONE`)
- [ ] **Optional WhatsApp Business Link:** (`NEXT_PUBLIC_GALLERY_WHATSAPP`)
- [ ] **Exact Street Number & Landmark (if applicable):** Currently confirmed as `Othavadai Street, Mahabalipuram, Tamil Nadu, India`.
- [ ] **Verified Opening Hours & Exact Map Pin (Optional):** Not included until supplied by Baba Enterprises. Update `siteConfig.address.mapsSearchUrl` or add verified coordinates only after checking the exact pin on Google Maps.

## 3. Social Media Profiles
Configure in `.env.local` / Netlify Environment Variables or [`src/config/site.ts`](src/config/site.ts) (unconfigured links remain hidden):
- [ ] Instagram URL (`NEXT_PUBLIC_SOCIAL_INSTAGRAM`)
- [ ] LinkedIn URL (`NEXT_PUBLIC_SOCIAL_LINKEDIN`)
- [ ] Pinterest / Editorial channel URL (`NEXT_PUBLIC_SOCIAL_PINTEREST`)

## 4. Hero Image & Video Requirements
Current files in `public/images/hero/` and `public/videos/` are bespoke studio-style placeholder visuals created for layout, lighting and atmospheric direction. Replace with genuine commissioned photography / video when available:
- [ ] **Slide 1 Video (`public/videos/hero-heritage.mp4`):** Replace with compressed 1080p silent looping gallery/stonework film (target < 4 MB MP4, plus `.webp` poster image `public/images/hero/slide-1-heritage.webp`).
- [ ] **Hero Slides 1–4 (`1920×1080` or `2400×1350`, landscape 16:9):**
  - `slide-1-heritage.webp` — Monumental Indian heritage/stone architectural scene
  - `slide-2-craftsmanship.webp` — Close-up carving / bronze detail
  - `slide-3-objects.webp` — Gallery interior / curated pieces on plinths
  - `slide-4-mahabalipuram.webp` — Mahabalipuram architectural / coastal gallery context

## 4B. Background Music Asset (Required Before Audio Playback Activates)
- [ ] **Legally Licensed Track:** Supply an officially licensed MP3/audio file for *"Eid Aaye Rache Rache Eidgah Wechwoo Eidgah Wachvoo"* by Faheem Abdullah and place it at `public/audio/eid-aaye-faheem-abdullah.mp3` (or set `NEXT_PUBLIC_BACKGROUND_AUDIO_SRC`). The audio player (`BackgroundAudioPlayer`) automatically activates low-volume (12%) playback with discreet Play/Pause and Mute/Unmute controls once supplied.

## 5. Business & Editorial Photographs
Replace provisional images in `public/images/editorial/`:
- [ ] `brand-gallery-space.webp` (4:5 vertical) — Real interior view of Ancient Art Gallery on Othavadai Street, Mahabalipuram.
- [ ] `mahabalipuram-shore.webp` (4:5 vertical) — Commissioned architectural view of Mahabalipuram shoreline/monuments.
- [ ] `stone-carving-detail.webp` (4:3 horizontal) — Authentic craft process detail (if photography of partner workshops is authorised).
- [ ] `trade-hospitality-interior.webp` (16:10 horizontal) — Real architectural interior or collector installation featuring your pieces.

## 6. Collection Cover Photographs (`public/images/collections/`)
Recommended minimum `1200×1500` (4:5 vertical `.webp` or `.jpg`):
- [ ] `sculptural-objects.webp` — Sculptural Objects
- [ ] `heritage-decorative-arts.webp` — Heritage & Decorative Arts
- [ ] `indian-craft-artistry.webp` — Indian Craft & Artistry
- [ ] `kashmiri-heritage.webp` — Kashmiri Heritage
- [ ] `jewellery-collectibles.webp` — Jewellery & Collectibles
- [ ] `souvenirs-keepsakes.webp` — Souvenirs & Keepsakes

## 7. Individual Object Photographs (`public/images/objects/` & `src/data/objects.ts`)
Current 12 entries in `src/data/objects.ts` are representative editorial studies (`isRepresentativePlaceholder: true`). Replace with real inventory photography:
- [ ] Primary elevation photo (`4:5` vertical, clean natural lighting on limestone, travertine or linen) for each real piece.
- [ ] 2–4 additional angles/macro texture photographs per piece (`galleryImages` array).
- [ ] Update titles, `referenceCode`, `shortDescription`, and `editorialDescription` in `src/data/objects.ts`.

## 8. Product Specifications & Legal Classification
For every real piece added to `src/data/objects.ts`:
- [ ] **Classification:** Confirm whether each piece is `Contemporary Decorative Object`, `Heritage-Inspired Sculptural Piece`, `Heritage-Inspired Reproduction`, or `Traditional Decorative Craft`.
- [ ] **Verified Material:** (e.g. specific granite type, sandstone, brass/bronze alloy, seasoned wood species).
- [ ] **Verified Dimensions & Weight:** (`H × W × D` in `cm` / `inches`).
- [ ] **Verified Finish & Edition Notes:** (e.g. patinated finish, made to order, single piece).
- [ ] **Legal / Export Verification:** Ensure no item is described as an antique, antiquity, archaeological artefact or export-cleared historical work without legal documentation.

## 9. Catalogue PDF Files
- [ ] **General Catalogue PDF:** Place final compressed PDF inside `public/catalogues/` and configure `NEXT_PUBLIC_MAIN_CATALOGUE_PDF` in environment variables or `src/config/site.ts`.
- [ ] **Per-Collection PDFs (Optional):** Place category-specific PDFs in `public/catalogues/` and assign `cataloguePdf` inside `src/data/collections.ts`.

## 10. "Our Story" Information Requiring Confirmation (`src/app/our-story/page.tsx`)
Currently displays an explicit editable placeholder block where unverified details were omitted:
- [ ] **Founding Year & Story of Baba Enterprises:** Supply verified history, founders' vision, or leadership notes.
- [ ] **Team / Curatorial Contacts:** Optional portrait & biography if desired.
- [ ] **Trade & Export Capabilities:** Confirm exact wholesale MOQ, crating/logistics practices or trade portal needs before adding any factual claims to `/trade`.

## 11. Journal Content Requiring Specialist Fact-Checking (`content/journal/*.mdx`)
All 10 initial articles are structured in `content/journal/` as `editorialStatus: "draft-editorial"`:
- [ ] **Verified Historical Dates Already Grounded in UNESCO / ASI:** Group of Monuments at Mahabalipuram (UNESCO 1984), Pallava dynasty timeline (c. 3rd century–897 CE; peak Mahabalipuram monuments 7th–8th centuries CE under Mahendravarman I c. 600–630 CE, Narasimhavarman I r. 630–668 CE, Narasimhavarman II r. 700–728 CE), Pancha Rathas, Shore Temple, and Descent of the Ganges (~27 × 9 m).
- [ ] **Pending Review Before Setting `editorialStatus: "verified"`:**
  1. Academic review and expanded source citations across all 10 articles.
  2. Regional craft technique details in articles #6, #8, #9, and #10 once Baba Enterprises confirms exact regional craft traditions represented in its portfolio.
  3. Replacement of provisional cover photos with commissioned Mahabalipuram & craft photography.

## 12. Legal Pages Review (`src/app/privacy-policy/page.tsx` & `src/app/terms/page.tsx`)
- [ ] Have legal counsel review the **Privacy Policy** and **Terms & Conditions** for compliance with Indian IT/data-protection rules and international B2B trade standards.
- [ ] Configure **Netlify Form Notifications** after deploying so enquiries from `/contact`, `/trade`, and `/catalogue` deliver directly to Baba Enterprises' official inbox.
