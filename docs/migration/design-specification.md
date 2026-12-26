# Design & Visual Specification — Marta Socha Portfolio Migration

> **Source of truth:** Read-only analysis of the Squarespace 7.1 Fluid Engine backup in `backup/` (`marta socha.html`, `about — marta socha.html`, `photo — marta socha.html`, all 8 project subpages in `backup/podstrony z nagraniami video/`, `site.css`, `static.css`, `custom.css`, image assets, and all 7 desktop screenshots).
>
> **Goal:** Preserve the exact original minimalist dark aesthetic—pure black canvas, deep crimson/red typography, condensed uppercase project/nav labels, and full-bleed looping video previews—with zero redesigns, new colors, or extra components.

---

## 1. Color Palette Tokens

Squarespace defines the site palette in `site.css` `:root[0]` and binds semantic tokens in `:root[1]`. Every page uses the default theme (`data-section-theme=""`), which maps the site background to `--lightAccent-hsl` (**pure black**).

### Authoritative CSS Tokens

| Token | HSL Value | Computed Hex (sRGB) | Usage in Original Site |
| :--- | :--- | :--- | :--- |
| `--lightAccent-hsl` | `0, 0%, 0%` | `#000000` | `--siteBackgroundColor`, global page/header/footer canvas |
| `--accent-hsl` | `0, 100%, 29.41%` | `#960000` | Primary dark crimson; bound via `--safeDarkAccent-hsl` |
| `--safeDarkAccent-hsl` | `0, 100%, 29.41%` | `#960000` | `--siteTitleColor`, `--headingExtraLargeColor`, `--headingLargeColor`, `--headingMediumColor`, `--headingSmallColor` (`h1`–`h4`), `--tertiaryButtonBackgroundColor`, `--portfolio-grid-basic-title-color` |
| `--black-hsl` | `0, 95.12%, 40.2%` | `#C80505` | `--navigationLinkColor`, `--paragraphLargeColor`, `--paragraphMediumColor`, `--paragraphSmallColor`, `--menuOverlayNavigationLinkColor`, `--tweak-gallery-icon-color` |
| `--white-hsl` | `60, 9.09%, 97.84%` | `#FAFAF9` | Unused preset slot on dark canvas (fallback block backgrounds only) |
| `--darkAccent-hsl` | `180, 58.06%, 87.84%` | `#CEF2F2` | Unused Squarespace preset slot |
| `--safeLightAccent-hsl` | `0, 0%, 100%` | `#FFFFFF` | Unused inverse slot |
| `--safeInverseAccent-hsl` | `0, 0%, 100%` | `#FFFFFF` | Inverse text on accent backgrounds |
| `--safeInverseLightAccent-hsl` | `0, 0%, 0%` | `#000000` | Inverse text on light backgrounds |

### Subtle Note: Screenshot Pixel Sampling vs. CSS Hex
Direct RGB sampling of the 7 macOS PNG screenshots returns:
- Background: **`#000000`** (exact match across all 7 screenshots)
- Dark crimson text (e.g. `marta socha`, headings): **`#891A10`** (macOS Display P3 color-space conversion of sRGB `#960000`)
- Brighter red text (e.g. nav links, project links, footer): **`#B7271C`** (macOS Display P3 color-space conversion of sRGB `#C80505`)

**Implementation guidance:** Use the authoritative CSS hex values (`#000000`, `#960000`, `#C80505`) for exact sRGB parity with the original Squarespace site.

---

## 2. Typography System

All fonts are self-hosted Squarespace CDN WOFF2 files (Google Fonts families: **Sansita**, **Oswald**, and **Nunito Sans**). During migration, load these exact three families from Google Fonts or local self-hosted WOFF2 files (with `latin` and `latin-ext` subsets for Polish diacritics like `Ż` in `ŻABKA x PROSTO`).

### Base & Font Family Tokens (`site.css` `:root[2]`)

| Role | CSS Variable | Family | Weight(s) | Style(s) | Line Height | Letter Spacing | Text Transform |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Headings & Site Title** | `--heading-font-*` | `"Sansita"` | `700` | `normal`, `italic` | `1.2em` | `-0.02em` | `none` |
| **Body, Nav & Project Links** | `--body-font-*` | `"Oswald"` | `400`, `700` | `normal` | `1.5em` | `0em` | `none` |
| **Meta & Buttons** | `--meta-font-*` | `"Nunito Sans"` | `400`, `700` | `normal`, `italic` | `1.5em` | `0em` | `none` |

### Type Scale (`--base-font-size: 16px`)

| Element | CSS Variable | Size | Resolved @ `16px` Base |
| :--- | :--- | :--- | :--- |
| `h1` | `--heading-1-size` | `4rem` | `64px` |
| `h2` | `--heading-2-size` | `2.8rem` | `44.8px` |
| `h3` | `--heading-3-size` | `2.2rem` | `35.2px` |
| `h4` (About bio) | `--heading-4-size` | `1.6rem` | `25.6px` |
| Site Title (Desktop) | `--site-title-font-font-size` | `1.5rem` (fluid*) | `24px` base (scales with viewport) |
| Site Title (Mobile) | `--mobile-site-title-font-font-size` | `1rem` (fluid*) | `16px` base |
| Navigation Links | `--site-navigation-font-font-size` | `1rem` | `16px` |
| Large Paragraph (`.sqsrte-large`) | `--large-text-size` | `1rem` | `16px` |
| Normal Paragraph | `--normal-text-size` | `1rem` | `16px` |
| Small Paragraph | `--small-text-size` | `0.9rem` | `14.4px` |
| Buttons (Primary / Secondary) | `--primary-button-font-font-size` | `1rem` | `16px` (`Nunito Sans`, `uppercase`, `1.2em`) |

\* **Fluid Site Title Scaling Formula (from `site.css`):**
```css
font-size: min(
  calc((var(--site-title-font-font-size-value) - 1) * 1.2vw + 1rem),
  max(
    calc((var(--site-title-font-font-size-value) - 1) * 0.012 * var(--maxPageWidth) + 1rem),
    calc(var(--site-title-font-font-size-value) * 1rem)
  )
);
```

### Font File Subsets Used
- `Sansita`: `700` normal & italic (`latin`, `latin-ext`)
- `Oswald`: `400` & `700` normal (`latin`, `latin-ext`)
- `Nunito Sans`: `400` & `700` normal & italic (`latin`, `latin-ext`)

---

## 3. Global Layout, Grid System & Breakpoints

### Global Container Tokens
| Token | Value | Notes |
| :--- | :--- | :--- |
| `--maxPageWidth` | `2000px` | Header/footer max container width |
| `--pagePadding` | `4vw` | Desktop horizontal padding |
| `--sqs-site-max-width` | `1500px` (fallback) | Fluid Engine inner content max width |
| `--sqs-site-gutter` | `4vw` (fallback) | Desktop horizontal section gutter |
| `--sqs-mobile-site-gutter` | `6vw` (fallback) | Mobile horizontal section gutter |
| Fluid Engine Row/Column Gap | `11px` | Both desktop & mobile |
| `--row-height-scaling-factor` | `0.0215` | Desktop FE auto row minimum height (`container-width * 0.0215`) |

### Fluid Engine Grid Definitions
- **Desktop (`>= 768px`):**
  - 24 content columns + 2 outer gutter columns (`minmax(var(--grid-gutter), 1fr)` on each side).
  - `--grid-gutter: calc(var(--sqs-site-gutter, 4vw) - 11px)`
  - `--cell-max-width: calc((var(--sqs-site-max-width, 1500px) - (11px * 23)) / 24)`
- **Mobile (`<= 767px`):**
  - 8 content columns + 2 outer gutter columns.
  - `--grid-gutter: calc(var(--sqs-mobile-site-gutter, 6vw) - 11px)`
  - `--cell-max-width: calc((var(--sqs-site-max-width, 1500px) - (11px * 7)) / 8)`
  - Minimum row height: `24px`.

### Primary Responsive Breakpoint
- **Single major layout breakpoint:** `768px` (`@media (min-width: 768px)` for desktop, `@media (max-width: 767px)` for mobile).
- Screenshots were captured at ~`2628–2686px × 1174–1430px` (Retina `2x`, equivalent to ~`1340px` desktop viewport width).

---

## 4. Header, Navigation & Mobile Menu

Extracted from `<header data-current-styles="...">` and `site.css`:

### Header Configuration
- **Desktop layout:** `navRight` — Site title (`marta socha`) flush left, navigation links flush right.
- **Header style:** `dynamic` (transparent / inherits pure black `#000000` background), `headerOpacity: 100%`, `blurBackground: false`, `dropShadow: false`, `border: false`.
- **Disabled extras:** No button (`showButton: false`), no social icons (`showSocial: false`), no cart (`showCart: false`), no account login (`showAccountLogin: false`), no language picker.
- **Padding:**
  - Desktop: `padding: 1.8vw 4vw` (horizontal uses `--pagePadding`, vertical transitions smoothly via `transition: padding 140ms ease-in-out`).
  - Mobile: `padding: 6vw 6vw` (capped vertically via `min(6vw, 2vmax)`).

### Site Title
- Text: `marta socha` (exact lowercase)
- Font: `Sansita`, weight `700`, letter-spacing `-0.02em`, color `#960000`
- Links to: `/` (`selected works` homepage)

### Navigation Items (Exact Order & Labels)
1. **`selected works`** → `/`
2. **`photo`** → `/photo-4` (or `/photo` in migrated app with redirect from `/photo-4`)
3. **`about`** → `/about`

- Font: `Oswald`, weight `400`, size `1rem` (`16px`), exact lowercase, color `#C80505`
- Spacing: `.header-nav-item { margin-left: 1vw; margin-right: 1vw; }`
- Active state: Solid `1px` underline beneath the active link text (visible on `selected works` in screenshot 1, `about` in screenshot `sekcja about`, and `photo` in screenshot `photo 1`).

### Mobile Menu (`<= 767px`)
- **Layout:** `logoLeftNavRight`
- **Hamburger icon style:** `doubleLineHamburger`, stroke thickness `1px`, color `#C80505`
- **Overlay animation:** `fade`
- **Overlay background:** `#000000`
- **Overlay link color:** `--menuOverlayNavigationLinkColor` (`#C80505`)

---

## 5. Footer

Rendered identically at the bottom of **every page** (Fluid Engine section `6a0e23158fe9a46d91191731`).

### Desktop Layout (`>= 768px`, 24-column FE Grid, 1 row)
| Column | Grid Area | Content | Styling |
| :--- | :--- | :--- | :--- |
| Left-Center | `1/9/2/12` (cols 9–11) | Instagram icon link (`https://www.instagram.com/socha.color/`) | `--social-icons-dimension: 32px`, `--social-icons-border-thickness: 2px`, `--social-icons-gap: 18px`, `--social-icons-justify-content: center`, color `#C80505` |
| Center | `1/12/2/16` (cols 12–15) | `© 2026 MARTA SOCHA` | `Oswald`, `1rem` (`.sqsrte-large`), centered, uppercase, color `#C80505` |
| Right-Center | `1/16/2/20` (cols 16–19) | `socha.post@gmail.com` (`mailto:` / Gmail compose link) | `Oswald`, `1rem` (`.sqsrte-large`), centered, underlined, color `#C80505` |

### Mobile Layout (`<= 767px`, 8-column FE Grid, stacked vertically across 5 rows)
1. Rows `1–3` (`1/2/3/10`): Instagram icon (centered)
2. Rows `3–4` (`3/2/4/10`): `socha.post@gmail.com`
3. Rows `5–6` (`5/2/6/10`): `© 2026 MARTA SOCHA`

---

## 6. Selected Works Homepage (`/`)

The homepage consists of **4 full-bleed Fluid Engine sections** (`full-bleed-section layout-engine-section background-width--full-bleed section-height--medium content-width--wide horizontal-alignment--center vertical-alignment--middle`).

Each section contains a **2-column pair of video previews** (each spanning 12 columns of the 24-column grid: left `2/14`, right `14/26`, with an `11px` gap between them and `4vw` outer gutters) and a centered uppercase bold link label directly underneath each video.

### Exact Section & Project Order

| Section # | Screenshot Reference | Side | Project Label (Exact Text) | Target URL | Link `target` | Desktop Video Grid Area | Desktop Label Grid Area | Embed Type in Backup |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 0 | `selected works 1.png` | Left | `NEW BALANCE` | `/new-balance` | `_blank` | `1/2/11/14` | `11/5/12/11` | Native Video Block |
| 0 | `selected works 1.png` | Right | `PRM` | `/prm` | `_blank` | `1/14/11/26` | `11/17/12/23` | Native Video Block |
| 1 | `selected works 2.png` | Left | `COALS - PIERROT` | `/coals` | `_blank` | `1/2/10/14` | `10/5/11/11` | Native Video Block |
| 1 | `selected works 2.png` | Right | `MASTERCARD` | `/mastercard` | `_blank` | `1/14/11/26` | `10/17/11/23` | Native Video Block |
| 2 | `selected works 4.png` | Left | `JD SPORTS FRIENDS FAMILY` | `/jd-family-1` | `_blank` | `1/2/11/14` | `11/5/12/11` | Code Block (`<video autoplay loop muted playsinline width="100%">`) |
| 2 | `selected works 4.png` | Right | `YOUNG IGI - S.D.A.` | `/igi-sda` | `_blank` | `1/14/11/26` | `11/17/12/23` | Code Block (`<video autoplay loop muted playsinline width="100%">`) |
| 3 | `selected works 3.png` | Left | `OTSOCHODZI - NEW YORK FREESTYLE` | `/ots-nyc` | *(same tab)* | `1/2/11/14` | `11/5/12/11` | Code Block (`<video autoplay loop muted playsinline width="100%">`) |
| 3 | `selected works 3.png` | Right | `ŻABKA x PROSTO` | `/zabka` | `_blank` | `1/14/11/26` | `11/17/12/23` | Code Block (`<video autoplay loop muted playsinline width="100%">`) |

### Mobile Stack Order (`<= 767px`, 8-column FE grid)
Each section stacks vertically:
- First item: Video `1/2/8/10`, Label `7/2/8/10`
- Second item: Video `10/2/17/10` (or `9/2/16/10` in Section 3), Label `16/2/17/10` (or `15/2/16/10` in Section 3)

### Video Preview Styling & Behavior
- **Container:** Rectangular, sharp corners (`border-radius: 0`), no drop shadows, no borders, no play button overlays on homepage previews.
- **Playback:** Auto-playing, continuously looping, muted, inline (`autoplay loop muted playsinline`).
- **Aspect ratio:** Filled cleanly at `width: 100%` matching each video clip's natural frame (~`16:9`).
- **Label styling:** `<p class="sqsrte-large">` (`Oswald`, `1rem`, `font-weight: 700` via `<strong>`), centered, uppercase, underlined, `#C80505`. Note: `ŻABKA x PROSTO` uses a lowercase `x` between uppercase words.

---

## 7. About Section (`/about`)

Captured in `Zrzut ekranu sekcja about.png`. Uses a single centered Fluid Engine section (`section-height--custom`, `content-width--wide`).

### Elements & Exact Placement
| Element | Desktop Grid Area (24-col) | Mobile Grid Area (8-col) | Sizing / Styling |
| :--- | :--- | :--- | :--- |
| Portrait Image (`200017960017POST.jpg`) | `1/10/11/18` (centered 8 cols) | `1/2/7/10` | Natural size `2500×2621px`, native aspect ratio `4284/4492` (`0.954`, nearly square), `object-fit: contain`, `object-position: 50% 50%`, sharp corners (`border-radius: 0`) |
| Bio Text Block | `12/9/15/19` (centered 10 cols) | `7/2/13/10` | Centered `<h4>` elements in `Sansita` `700`, `1.6rem` (`25.6px`), line-height `1.2em`, letter-spacing `-0.02em`, color `#960000` |

### Exact Copy (Preserved Verbatim)
1. `Colorist based in Warsaw, Poland. Work spans commercial and music video work to feature documentaries and short form fiction.`
2. `Feel free to say hi!`

---

## 8. Photo Gallery (`/photo-4`)

Captured in `Zrzut ekranu photo 1.png` and `Zrzut ekranu photo 2.png`. **Important:** This is **not** a masonry or multi-column grid—it is a **single-image slideshow/carousel with a bottom thumbnail strip**.

### Slideshow Configuration (`data-props`)
```json
{
  "transition": "site-default",
  "controlsLocation": "simple",
  "autoplayEnabled": false,
  "slideDurationMs": 5000,
  "galleryHeight": 100,
  "galleryWidth": 75,
  "thumbnailsEnabled": true
}
```

### Visual Layout & Controls
- **Main slide stage:** Centered, `galleryWidth: 75%`, `galleryHeight: 100` (fills viewport height comfortably above thumbnails), images fit cleanly without cropping.
- **Previous / Next Arrows:** Positioned vertically centered at the far left and right edges of the viewport. Thin minimalist chevron `<` and `>` icons in `#C80505`, `opacity: 0.75` resting (`transition: opacity 600ms cubic-bezier(.4, 0, .2, 1)`), `padding: 8px 10px 8px 8px`.
- **Thumbnail strip:** Centered horizontal strip below the main image:
  - Container: `width: 60%` on desktop (`100%` on mobile), `padding: 10px 0`, `overflow: hidden`, `height: 80px`.
  - Individual thumbnail: `width: 80px; height: 80px; margin-left: 5px; margin-right: 5px;` (`10px` gap between thumbnails), square crop (`object-fit: cover`), `transition: opacity 600ms cubic-bezier(.4, 0, .2, 1)`.
  - Visual states in screenshot `photo 2.png`: Active thumbnail (`01.jpg`) is full brightness (`opacity: 1`); inactive thumbnails are visibly dimmed (~`0.35–0.45` opacity). Approximately 9 full thumbnails plus a partial 10th are visible inside the `60%` strip on desktop.

### Complete Gallery Asset Dimensions (12 Images)
| # | File | Dimensions (px) | Aspect Ratio (W/H) | Orientation |
| :---: | :--- | :---: | :---: | :--- |
| 1 | `01.jpg` | `2500 × 3087` | `0.810` | Portrait *(has thin white border baked into the image itself)* |
| 2 | `02.jpg` | `1542 × 1028` | `1.500` | Landscape (3:2) |
| 3 | `03.jpg` | `1928 × 1570` | `1.228` | Landscape (~5:4) |
| 4 | `04.jpg` | `1214 × 809` | `1.501` | Landscape (3:2) |
| 5 | `05.jpg` | `2500 × 1947` | `1.284` | Landscape (~5:4) |
| 6 | `06.jpg` | `1746 × 1475` | `1.184` | Landscape |
| 7 | `07.jpg` | `1578 × 1052` | `1.500` | Landscape (3:2) |
| 8 | `08.jpg` | `2500 × 3143` | `0.795` | Portrait (~4:5) |
| 9 | `09.jpg` | `908 × 1145` | `0.793` | Portrait (~4:5) |
| 10 | `10.jpg` | `2006 × 1733` | `1.158` | Landscape |
| 11 | `11.jpg` | `2500 × 1695` | `1.475` | Landscape (~3:2) |
| 12 | `12.jpg` | `1762 × 1175` | `1.500` | Landscape (3:2) |

---

## 9. Project Subpages (All 8 Pages)

Every project subpage is intentionally ultra-minimal: **only the global header, a single centered full-player video embed, and the global footer**. There are **no** text descriptions, credits, headings, or extra images inside `<main>` on any of the 8 subpages.

| Project Page | HTML Title | Layout Engine | Section Width Class | Desktop FE Grid Area | Mobile Rows | Embed Aspect Ratio (`padding-bottom`) | Equivalent Ratio |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| **COALS** (`/coals`) | `COALS — marta socha` | Fluid Engine | `full-bleed-section content-width--wide` | `1/6/15/22` (16 cols) | `8` | `56.33802816901409%` | ~`16:9` |
| **IGI SDA** (`/igi-sda`) | `IGI SDA — marta socha` | Classic | `content-width--medium` | Centered medium | — | `56.33802816901409%` | ~`16:9` |
| **JD FRIENDS** (`/jd-family-1`) | `JD FRIENDS — marta socha` | Classic | `content-width--medium` | Centered medium | — | `56.33802816901409%` | ~`16:9` |
| **MASTERCARD** (`/mastercard`) | `MASTERCARD — marta socha` | Fluid Engine | `full-bleed-section content-width--wide` | `1/6/15/22` (16 cols) | `8` | `56.33802816901409%` | ~`16:9` |
| **NEW BALANCE** (`/new-balance`) | `NEW BALANCE — marta socha` | Fluid Engine | `full-bleed-section content-width--wide` | `1/6/16/21` (15 cols) | `8` | **`68.57142857142857%`** | **~`1.46:1` (~3:2 / 4:3)** |
| **OTS NYC** (`/ots-nyc`) | `OTS NYC — marta socha` | Classic | `content-width--medium` | Centered medium | — | `56.33802816901409%` | ~`16:9` |
| **PRM** (`/prm`) | `PRM — marta socha` | Fluid Engine | `full-bleed-section content-width--wide` | `1/6/15/22` (16 cols) | `9` | `56.33802816901409%` | ~`16:9` |
| **ŻABKA** (`/zabka`) | `ZABKA — marta socha` | Classic | `content-width--medium` | Centered medium | — | `56.33802816901409%` | ~`16:9` |

> **Important:** Preserve `NEW BALANCE`'s taller `68.57%` (`~1.46:1`) aspect ratio on its subpage instead of forcing `16:9` letterboxing.

---

## 10. Animations, Hover States, Focus States & Scroll Behavior

- **Header padding transition:** `transition: padding 140ms ease-in-out`.
- **Mobile menu overlay:** `fade` animation (`menuOverlayAnimation: "fade"`).
- **Photo gallery controls & thumbnails:** `transition: opacity 600ms cubic-bezier(.4, 0, .2, 1)`. Control arrows rest at `opacity: 0.75` and brighten on hover (`opacity: 1`). Inactive thumbnails dim and smoothly brighten to `opacity: 1` when active/hovered.
- **No heavy scroll parallax / reveal gimmicks:** All sections render cleanly on pure `#000000` with standard vertical scrolling.
- **Links:** Underlined text links in `#C80505` with no background pills or button boxes.
- **Focus indicator:** Accessible thin `1px` rectangular outline in matching red (`#C80505` / `currentColor`) on `:focus-visible`.

---

## 11. Subtle Discrepancies & Artifacts Observed (Screenshots vs. CSS)

1. **`custom.css` contains no real CSS rules:** The file (`backup/marta socha_files/custom.css`, 306 bytes) contains only the Squarespace LESS header comment and two stray concatenated MP4 URLs (`ZABKA_SAJT_NOV+NOV.mp4` and `SDA_SAJT.mp4`). All visual styling comes from Squarespace theme tokens in `site.css`, `static.css`, and page-level Fluid Engine `<style>` tags.
2. **Red rectangle around `NEW BALANCE` (`selected works 1.png`):** No border or button markup exists in HTML or CSS. It is the browser's `:focus` / `:focus-visible` outline triggered when the link was focused/clicked before the screenshot was taken.
3. **Orange dot near `MASTERCARD` (`selected works 2.png`):** Zero occurrences in HTML/CSS (`circle`/`dot` = 0 hits). It is a screen-capture/OS UI artifact, **not** part of the portfolio design.
4. **White border around `01.jpg` (`photo 1.png`, `photo 2.png`):** Also visible inside the first thumbnail's square crop—this thin white frame is baked into the `01.jpg` file itself, not applied via CSS.
5. **Screenshot numbering vs. DOM order:** `selected works 4.png` (JD Sports & Young Igi) is **Section 2** (3rd row), and `selected works 3.png` (Otsochodzi & Żabka above the footer) is **Section 3** (4th/last row).
6. **Display P3 color shift:** macOS screenshots shift `#960000` → `#891A10` and `#C80505` → `#B7271C`. Use the authoritative CSS hex values (`#000000`, `#960000`, `#C80505`) in code.
7. **Inconsistent `target="_blank"` on homepage project links:** 7 of 8 project links open in a new tab (`target="_blank"`), while `OTSOCHODZI - NEW YORK FREESTYLE` opens in the same tab. In the migrated static/SPA app, internal project navigation should be consistent (same tab recommended).
8. **Legacy mixed video embeds on homepage:** Rows 1–2 use Squarespace native Video Blocks; Rows 3–4 use raw `<center><video ...>` Code Blocks. In migration, unify all 8 homepage previews into a single clean responsive HTML5 `<video autoplay loop muted playsinline>` component.
