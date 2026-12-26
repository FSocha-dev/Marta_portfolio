# Marta Portfolio — Implementation Plan (Squarespace → Cloudflare Pages)

**Date:** 2026-12-12  
**Target Domain:** `https://www.martasocha.com/`  
**Hosting Deadline:** Squarespace expires **2026-12-25**  
**Goal:** Pixel-accurate, zero-Squarespace-dependency static recreation hosted on Cloudflare Pages.

---

## 1. Phase 1 Audit References

All planning decisions are grounded in the Phase 1 deliverables:

- [source-analysis.md](./source-analysis.md) — Site structure, URLs, copy, SEO, JS behavior, Squarespace dependencies, and `custom.css` findings.
- [pages-manifest.json](./pages-manifest.json) — Structured manifest of 3 active core pages, 8 active video subpages, and 6 unlinked XML-only pages.
- [media-manifest.json](./media-manifest.json) — Complete media map (images, 8 homepage loop sources, 8 subpage Vimeo IDs, fonts, sizes).
- [missing-assets-report.md](./missing-assets-report.md) — Missing local assets, Cloudflare Pages limit checks, and export instructions.
- [design-specification.md](./design-specification.md) — Colors, typography, layout grids, header/footer, Photo slideshow, subpage aspect ratios, and responsive breakpoints.

---

## 2. Key Audit Discoveries & Risk Summary

1. **All 8 homepage looping previews are hosted on Squarespace (0 on Vimeo):**
   - Top 4 (`NEW BALANCE`, `PRM`, `COALS - PIERROT`, `MASTERCARD`) use Squarespace Video Library HLS streams (`video.squarespace-cdn.com`, Alexandria).
   - Bottom 4 (`JD SPORTS FRIENDS FAMILY`, `YOUNG IGI - S.D.A.`, `OTSOCHODZI - NEW YORK FREESTYLE`, `ŻABKA x PROSTO`) use direct static MP4s on `static1.squarespace.com`.
   - **Risk (HIGH):** None of these 8 `.mp4` files exist locally in `backup/` yet. All 8 must be exported/supplied before Squarespace expires on **2026-12-25**.
   - **Good news:** Estimated total size of all 8 loops is ~25.7 MiB, and the largest single file is ~4.91 MiB — well under Cloudflare Pages' **25 MiB per-file limit**.
   - Note: `PRM` loop carries an AAC audio track on Squarespace; strip audio (or keep `muted`) for optimal playback and smaller size.
   - Note: Rename `ZABKA_SAJT_NOV+NOV.mp4` without `+` (e.g., `zabka-loop.mp4`) for clean URLs.
2. **All 8 full-length project videos on subpages are Vimeo embeds:**
   - None use a privacy hash (`h=`).
   - `NEW BALANCE` (`1193492334`) has a **3154×2160 (~1.46:1)** aspect ratio (`68.57%` padding); the other 7 are `1920×1080` (`16:9`).
   - **Risk (MEDIUM):** Verify Vimeo domain-level embed permissions allow `martasocha.com` and `*.pages.dev` (plus `localhost` for testing).
3. **6 extra published-but-unlinked pages exist in XML:**
   - `/photo-2`, `/photo-1`, `/ots-mija` (Vimeo `1104224949`), `/jd-family` (Vimeo `1151392492`), `/ots-blok` (Vimeo `1151395641`), `/showreel` (Vimeo `1161841289`).
   - Needs explicit user decision: migrate, omit, or add later.
4. **Fonts are currently served from `file.squarespace-cdn.com`:**
   - `Sansita` (700 normal & italic), `Oswald` (400/700), `Nunito Sans` (400/700 normal & italic).
   - Solution: Self-host via `@fontsource` (or local `.woff2` files in `public/fonts/`) with **both `latin` and `latin-ext`** subsets to properly render Polish diacritics (e.g. `Ż` in `ŻABKA x PROSTO`).
5. **`custom.css` contains no CSS rules:**
   - Only two accidentally pasted MP4 URLs. Safe to discard.
6. **Subtle original quirks to confirm:**
   - 7 of 8 homepage caption links use `target="_blank"`; `OTSOCHODZI - NEW YORK FREESTYLE` (`/ots-nyc`) omits it.
   - Footer email (`socha.post@gmail.com`) uses a Gmail web compose URL (`https://mail.google.com/mail/?view=cm&fs=1&to=socha.post@gmail.com`, `_blank`) rather than `mailto:`.
   - `backup/assets/` already contains optimized WebP versions of all 12 gallery photos (`01.webp`–`12.webp`) and the About portrait (`200017960017POST.webp`). Note that `01.jpg`/`01.webp` has a thin white border baked into the image itself.
   - Photo gallery (`/photo-4`) is a **slideshow/carousel with a centered 80×80px thumbnail strip**, NOT a masonry grid.
   - Empty `<meta name="description">`, missing `og:image`, and default Squarespace favicon exist on the current site.

---

## 3. Tech Stack & Architecture

- **Static Site Generator:** Astro (output mode: `static`)
- **Language:** TypeScript (strict typing for project/media config)
- **Markup & Styling:** HTML5 + CSS3 (design tokens via CSS custom properties, no Tailwind/React/CSS-in-JS bloat)
- **Client JavaScript:** Minimal vanilla JS only for:
  - Mobile hamburger menu overlay toggle + `aria-expanded` / Escape key
  - Header dynamic height variable (if needed for hero spacing)
  - Photo gallery slideshow navigation (prev/next arrows, thumbnail click, keyboard arrows, touch swipe)
- **Fonts:** `@fontsource/sansita`, `@fontsource/oswald`, `@fontsource/nunito-sans` (self-hosted, zero external CDN dependency)
- **Testing:** Playwright (functional + visual regression screenshots across 4 viewports)
- **Deployment Target:** Cloudflare Pages (pure static `dist/` output, zero SSR, zero DB, zero backend)

---

## 4. Directory Structure

```text
Marta_portfolio/
├── .gitignore                      # Preserved (keeps backup/ and *.har ignored)
├── astro.config.mjs                # Static output, trailingSlash config, site URL
├── package.json
├── tsconfig.json
├── public/
│   ├── _headers                    # Cloudflare Pages caching & security headers
│   ├── _redirects                  # Optional URL redirects (if approved)
│   ├── robots.txt
│   ├── favicon.svg / favicon.ico   # Custom favicon (or placeholder until supplied)
│   ├── images/
│   │   ├── about/
│   │   │   └── portrait.webp       # Copied from backup/assets/200017960017POST.webp
│   │   └── photo/
│   │       ├── 01.webp ... 12.webp # Copied from backup/assets/
│   └── videos/
│       ├── new-balance-loop.mp4    # User-supplied local MP4s (all 8)
│       ├── prm-loop.mp4
│       ├── coals-loop.mp4
│       ├── mastercard-loop.mp4
│       ├── jd-family-loop.mp4
│       ├── igi-sda-loop.mp4
│       ├── ots-nyc-loop.mp4
│       └── zabka-loop.mp4
├── src/
│   ├── config/
│   │   └── site.ts                 # Site title, nav links, footer links, SEO defaults
│   ├── data/
│   │   ├── projects.ts             # Typed array of all film projects (single source of truth)
│   │   └── photos.ts               # Typed array of 12 gallery photos (src, alt, width, height)
│   ├── types/
│   │   └── portfolio.ts            # TypeScript interfaces (Project, PhotoItem, NavItem)
│   ├── styles/
│   │   ├── tokens.css              # Color palette, font stacks, spacing, breakpoints
│   │   ├── global.css              # Reset, typography, focus-visible, utility classes
│   │   └── layout.css              # Header, footer, container grids
│   ├── layouts/
│   │   └── BaseLayout.astro        # HTML shell, font imports, SEO meta, Header, Footer
│   ├── components/
│   │   ├── Header.astro            # Site title (left) + desktop nav (right) + mobile toggle
│   │   ├── Navigation.astro        # Nav link list with active underline state
│   │   ├── MobileMenu.astro        # Full-screen fade overlay mobile menu
│   │   ├── Footer.astro            # 3-column centered footer (Instagram SVG, copyright, email)
│   │   ├── ProjectCard.astro       # Looping video preview + caption link below
│   │   ├── LocalVideo.astro        # <video autoplay loop muted playsinline preload="metadata">
│   │   ├── VimeoVideo.astro        # Responsive Vimeo iframe with per-project aspect ratio
│   │   └── PhotoGallery.astro      # Slideshow stage + edge arrows + 80×80 thumbnail strip
│   └── pages/
│       ├── index.astro             # Selected Works (2×4 grid driven by projects.ts)
│       ├── about.astro             # Portrait + centered Sansita bio
│       ├── photo-4.astro           # 12-photo slideshow gallery
│       └── [slug].astro            # Dynamic static generation for all active project subpages
├── tests/
│   ├── e2e.spec.ts                 # Functional, URL, media, zero-Squarespace checks
│   └── visual.spec.ts              # Playwright screenshots at 1440×900, 1920×1080, 768×1024, 390×844
└── docs/
    └── migration/
        ├── source-analysis.md
        ├── pages-manifest.json
        ├── media-manifest.json
        ├── missing-assets-report.md
        ├── design-specification.md
        ├── IMPLEMENTATION_PLAN.md
        ├── qa-report.md            # Created in Phase 4
        └── ADDING_PROJECTS.md      # Created in Phase 5
```

---

## 5. Typed Data Model (`src/types/portfolio.ts`)

Adding a new project in the future will only require:
1. Adding its looping `.mp4` to `public/videos/`.
2. Adding one object to `src/data/projects.ts`.

```ts
export interface Project {
  /** URL slug, e.g. "new-balance", "jd-family-1" */
  slug: string;
  /** Exact uppercase caption displayed under the homepage preview */
  title: string;
  /** Display order on the homepage (1..8) */
  order: number;
  /** Path to local looping preview MP4 under /videos/ */
  previewVideo: string;
  /** Optional poster image shown before video first frame */
  posterImage?: string;
  /** Aspect ratio of the homepage preview container (e.g. "16 / 9") */
  previewAspectRatio: string;
  /** Full-length Vimeo video ID */
  vimeoId: string;
  /** Optional Vimeo privacy hash (h=...) if unlisted in the future */
  vimeoHash?: string;
  /** Aspect ratio CSS padding/ratio for subpage embed (e.g. "350 / 240" or "16 / 9") */
  subpageAspectRatio: string;
  /** Subpage width tier matching original Squarespace layout ("wide" | "medium") */
  subpageWidth: 'wide' | 'medium';
  /** Whether caption link opens in a new tab */
  openInNewTab: boolean;
  /** Whether this project appears on the homepage */
  published: boolean;
}
```

### Active 8 Projects Mapping

| Order | Slug | Title | Local Loop Path | Vimeo ID | Subpage Ratio | Width Tier |
|---:|---|---|---|---|---|---|
| 1 | `new-balance` | `NEW BALANCE` | `/videos/new-balance-loop.mp4` | `1193492334` | `3154 / 2160` (~1.46:1) | `wide` |
| 2 | `prm` | `PRM` | `/videos/prm-loop.mp4` | `1186714071` | `16 / 9` | `wide` |
| 3 | `coals` | `COALS - PIERROT` | `/videos/coals-loop.mp4` | `1180520396` | `16 / 9` | `wide` |
| 4 | `mastercard` | `MASTERCARD` | `/videos/mastercard-loop.mp4` | `1193638324` | `16 / 9` | `wide` |
| 5 | `jd-family-1` | `JD SPORTS FRIENDS FAMILY` | `/videos/jd-family-loop.mp4` | `1151393111` | `16 / 9` | `medium` |
| 6 | `igi-sda` | `YOUNG IGI - S.D.A.` | `/videos/igi-sda-loop.mp4` | `1018586586` | `16 / 9` | `medium` |
| 7 | `ots-nyc` | `OTSOCHODZI - NEW YORK FREESTYLE` | `/videos/ots-nyc-loop.mp4` | `1151397560` | `16 / 9` | `medium` |
| 8 | `zabka` | `ŻABKA x PROSTO` | `/videos/zabka-loop.mp4` | `1018584066` | `16 / 9` | `medium` |

---

## 6. Design Fidelity Summary

- **Background:** `#000000`
- **Site title & Headings (`h1`–`h4`):** `#960000` (`Sansita` 700, `line-height: 1.2em`, `letter-spacing: -0.02em`)
- **Nav, Body, Project Links, Footer:** `#C80505` (`Oswald` 400/700, `line-height: 1.5em`)
- **Meta / Buttons:** `Nunito Sans` 400/700
- **Desktop grid:** `>= 768px`, max-width `1500px` (`--maxPageWidth: 2000px`), `4vw` outer gutters, `11px` internal gap.
- **Mobile grid:** `<= 767px`, `6vw` outer gutters, stacked 1-column cards.
- **Header:** Transparent dynamic bar, `marta socha` left, `selected works` / `photo` / `about` right with active underline, `doubleLineHamburger` fade overlay on mobile.
- **Footer:** 3-column desktop center layout: standalone Instagram SVG (`32px`, `2px` border), `© 2026 MARTA SOCHA`, `socha.post@gmail.com`.
- **No redesign:** Preserve exact aesthetic, spacing, and minimal subpages.

---

## 7. Implementation Phases (After Approval)

### Phase 3 — Implementation
1. Initialize Astro + TypeScript + `@fontsource/*` in the existing repository (preserving `.git`, `.gitignore`, `backup/`, `docs/`).
2. Copy the 13 optimized WebP images from `backup/assets/` into `public/images/about/` and `public/images/photo/`.
3. Implement `tokens.css`, `global.css`, `layout.css`, `BaseLayout.astro`, `Header.astro`, `Navigation.astro`, `MobileMenu.astro`, `Footer.astro`.
4. Implement `src/data/projects.ts`, `src/data/photos.ts`, `LocalVideo.astro`, `VimeoVideo.astro`, `ProjectCard.astro`, `PhotoGallery.astro`.
5. Implement `index.astro`, `about.astro`, `photo-4.astro`, and `[slug].astro`.
6. Integrate the 8 local MP4 preview loops once supplied into `public/videos/` (if not yet provided, build with clear missing-file placeholders ONLY in dev verification or wait for files—never substitute random videos).

### Phase 4 — Testing & Visual Comparison
1. Install Playwright and run `astro build` + preview server.
2. Run automated E2E checks:
   - All 11 routes return HTTP 200.
   - Navigation & mobile menu open/close/keyboard accessibility.
   - Zero JS console errors / page errors.
   - Zero network requests to `squarespace.com` or `squarespace-cdn.com`.
   - All local `<video>` elements have `autoplay`, `loop`, `muted`, `playsinline`, and load valid MP4 media.
   - All 8 Vimeo iframes load with exact IDs and aspect ratios.
   - Photo gallery transitions smoothly via arrows, thumbnails, and keyboard.
3. Capture Playwright screenshots at `1440×900`, `1920×1080`, `768×1024`, and `390×844`.
4. Compare visually against the 7 reference screenshots in `backup/` and refine CSS spacing/typography to match.
5. Write `docs/migration/qa-report.md`.

### Phase 5 — Production Readiness
1. Verify clean static `astro build` into `dist/`.
2. Check every file in `dist/` is `< 25 MiB` (Cloudflare Pages limit).
3. Configure `public/_headers` (long-term cache for immutable fonts/images/videos, basic security headers) and `public/_redirects` (if approved).
4. Write `docs/migration/ADDING_PROJECTS.md` and Cloudflare Pages deployment checklist.
5. **Stop before deploying publicly, pushing to GitHub, or modifying DNS.**

---

## 8. Cloudflare Pages Deployment Plan (Post-Approval Only)

1. Connect private GitHub repo `FSocha-dev/Marta_portfolio` to Cloudflare Pages.
2. Build settings:
   - Framework preset: `Astro`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Node version: `22` (or `20` LTS)
3. Verify preview deployment on `*.pages.dev` (including Vimeo embeds & mobile Safari playback).
4. Add custom domain `martasocha.com` and `www.martasocha.com` in Cloudflare Pages.
5. Update DNS records after verifying preview works; keep Squarespace live until DNS propagation completes and everything is double-checked well before **2026-12-25**.

---

## 9. Open Decisions Required Before Starting Phase 3

1. **8 homepage looping MP4 videos:** All 8 (4 HLS + 4 static MP4) need to be supplied locally in `public/videos/` (or confirm if you want help exporting the 4 static MP4s and HLS streams from Squarespace before expiration).
2. **Original URL slugs:** Keep exact original `/photo-4` and `/jd-family-1`, or normalize to `/photo` and `/jd-family` with `301` redirects from the old slugs?
3. **`OTS NYC` link target:** Keep original same-tab behavior, or unify all 8 project links to `target="_blank"`?
4. **Footer email link:** Keep Gmail web compose URL (`https://mail.google.com/mail/?view=cm&fs=1&to=socha.post@gmail.com`), or change to standard `mailto:socha.post@gmail.com`?
5. **6 unlinked XML-only pages (`/photo-1`, `/photo-2`, `/ots-mija`, `/jd-family`, `/ots-blok`, `/showreel`):** Omit from migration or include any of them (e.g., `/showreel`)?
6. **Favicon & `og:image` / meta description:** Provide custom assets/copy, or leave minimal defaults (we can use the About portrait or a clean SVG favicon as placeholder if desired).
