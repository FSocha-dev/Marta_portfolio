# Source Analysis — Marta Socha Portfolio (`www.martasocha.com`)

> Analysis of the read-only Squarespace backup in `backup/` (11 saved HTML pages, 1 WordPress-format XML export, 9 HAR files, and identical `custom.css` files). No tokens, cookies, signed streaming URLs, or session data are included in this document.

---

## 1. Site Structure & Inventory

The live site (`https://www.martasocha.com`) consists of **11 active, linked pages** (all saved as HTML in `backup/`), while the Squarespace XML export (`backup/Squarespace-Wordpress-Export-12-12-2026.xml`, `pubDate: Sat, 06 Dec 2025 15:47:05 +0000`) lists **17 published pages** total (6 unlinked/legacy pages not present as saved HTML).

### Active Linked Pages (11)

| Page ID | Canonical URL / Slug | XML Slug | `<title>` | Type | Saved HTML |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `home` | `/` | `/selected-works` | `marta socha` | Portfolio grid (8 looping video previews) | `backup/marta socha.html` |
| `about` | `/about` | `/about` | `about — marta socha` | Bio + portrait | `backup/about — marta socha.html` |
| `photo` | `/photo-4` | `/photo-4` | `photo — marta socha` | 12-photo grid + lightbox carousel | `backup/photo — marta socha.html` |
| `new-balance` | `/new-balance` | `/new-balance` | `NEW BALANCE — marta socha` | Vimeo embed (`1193492334`) | `backup/podstrony z nagraniami video/NEW BALANCE — marta socha.html` |
| `prm` | `/prm` | `/prm` | `PRM — marta socha` | Vimeo embed (`1186714071`) | `backup/podstrony z nagraniami video/PRM — marta socha.html` |
| `coals` | `/coals` | `/coals` | `COALS — marta socha` | Vimeo embed (`1180520396`) | `backup/podstrony z nagraniami video/COALS — marta socha.html` |
| `mastercard` | `/mastercard` | `/mastercard` | `MASTERCARD — marta socha` | Vimeo embed (`1193638324`) | `backup/podstrony z nagraniami video/MASTERCARD — marta socha.html` |
| `jd-friends` | `/jd-family-1` | `/jd-family-1` | `JD FRIENDS — marta socha` | Vimeo embed (`1151393111`) | `backup/podstrony z nagraniami video/JD FRIENDS — marta socha.html` |
| `igi-sda` | `/igi-sda` | `/igi-sda` | `IGI SDA — marta socha` | Vimeo embed (`1018586586`) | `backup/podstrony z nagraniami video/IGI SDA — marta socha.html` |
| `ots-nyc` | `/ots-nyc` | `/ots-nyc` | `OTS NYC — marta socha` | Vimeo embed (`1151397560`) | `backup/podstrony z nagraniami video/OTS NYC — marta socha.html` |
| `zabka` | `/zabka` | `/zabka` | `ZABKA — marta socha` | Vimeo embed (`1018584066`) | `backup/podstrony z nagraniami video/ZABKA — marta socha.html` |

### Unlinked Published Pages Found Only in XML Export (6)

These pages are marked `publish` in the XML export, but are **not linked** from the header, footer, or homepage:

| XML ID | Slug | Title | Content Summary |
| :--- | :--- | :--- | :--- |
| `2` | `/photo-2` | `photo 2` | Alternate 24-`<img>` lightbox gallery (`View fullsize` labels) |
| `13` | `/photo-1` | `photo 3` | Alternate 11-`<img>` gallery |
| `3` | `/ots-mija` | `OTS MIJA` | Vimeo embed `1104224949` |
| `7` | `/jd-family` | `JD FAMILY` | Vimeo embed `1151392492` (note: homepage links to `/jd-family-1`) |
| `9` | `/ots-blok` | `OTS BLOK` | Vimeo embed `1151395641` |
| `11` | `/showreel` | `showreel` | Vimeo embed `1161841289` |

> **Migration decision needed:** Confirm with the client whether any of the 6 unlinked XML-only pages (especially `/showreel`) should be migrated or intentionally omitted.

---

## 2. Navigation, Social & External Links

Header and footer structure is **identical across all 11 saved pages** (except the accessibility skip link, which correctly targets `<current-path>#page`).

### Header Navigation
- **Skip link:** `Skip to Content` → `<current-path>#page`
- **Brand title:** `marta socha` → `https://www.martasocha.com/`
- **Nav items** (same tab, no `target` attribute):
  1. `selected works` → `https://www.martasocha.com/`
  2. `photo` → `https://www.martasocha.com/photo-4` *(note the `-4` suffix!)*
  3. `about` → `https://www.martasocha.com/about`

### Footer Links & Text
- **Instagram icon link:** `https://www.instagram.com/socha.color/` (`target="_blank"`, `aria-label="Instagram"`)
- **Contact email link:** `socha.post@gmail.com` → `https://mail.google.com/mail/?view=cm&fs=1&to=socha.post@gmail.com` (`target="_blank"`) *(uses Gmail web compose URL rather than `mailto:`)*
- **Copyright:** `© 2026 MARTA SOCHA`

---

## 3. Homepage Projects ↔ Subpage Mappings

The homepage uses a 2-column, 4-row Fluid Engine grid. **None of the `<video>` preview elements are wrapped in `<a>` tags** — only the caption text below each video is clickable.

| Order | Grid Position | Caption Text | Target Slug | `target` Attr | Homepage Preview Implementation | Subpage Vimeo ID & Embed Title |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Row 1, Left | `NEW BALANCE` | `/new-balance` | `_blank` | `sqs-block-video` (HLS UUID `985da6ec-9bba-413e-ac85-9cc8e6c3e6e9`) | `1193492334` — `New Balance` *(iframe `350x240`)* |
| 2 | Row 1, Right | `PRM` | `/prm` | `_blank` | `sqs-block-video` (HLS UUID `af409137-4757-4f4b-ac10-46921d6c9017`) | `1186714071` — `PRM` (`426x240`) |
| 3 | Row 2, Left | `COALS - PIERROT` | `/coals` | `_blank` | `sqs-block-video` (HLS UUID `2a384a29-7d84-4cdb-9070-25dcde76ccea`) | `1180520396` — `COALS - Pierrot` (`426x240`) |
| 4 | Row 2, Right | `MASTERCARD` | `/mastercard` | `_blank` | `sqs-block-video` (HLS UUID `fb19b4da-55f5-4b1c-a5dc-c7f9fa3bddfe`) | `1193638324` — `MATA x MASTERCARD` (`426x240`) |
| 5 | Row 3, Left | `JD SPORTS FRIENDS FAMILY` | `/jd-family-1` | `_blank` | `sqs-block-code` (`JD_SAJT_NOV.mp4` on `static1.squarespace.com`) | `1151393111` — `JD SPORTS CHRISTMAS FAMILY` (`426x240`) |
| 6 | Row 3, Right | `YOUNG IGI - S.D.A.` | `/igi-sda` | `_blank` | `sqs-block-code` (`SDA_SAJT.mp4` on `static1.squarespace.com`) | `1018586586` — `Young Igi - S.D.A.` (`426x240`) |
| 7 | Row 4, Left | `OTSOCHODZI - NEW YORK FREESTYLE` | `/ots-nyc` | **`null` (same tab!)** | `sqs-block-code` (`OTS_NYC_SAJT.mp4` on `static1.squarespace.com`) | `1151397560` — `Otsochodzi - New York Freestyle` (`426x240`) |
| 8 | Row 4, Right | `ŻABKA x PROSTO` | `/zabka` | `_blank` | `sqs-block-code` (`ZABKA_SAJT_NOV+NOV.mp4` on `static1.squarespace.com`) | `1018584066` — `ŻABKA x PROSTO` (`426x240`) |

### Key Discrepancies
1. **Inconsistent link target:** 7 of 8 project caption links open in a new tab (`target="_blank"`), while `OTSOCHODZI - NEW YORK FREESTYLE` (`/ots-nyc`) omits `target` and opens in the same tab.
2. **Mixed homepage video implementations:** The top 4 projects use native Squarespace Video Blocks (HLS streams via `video.squarespace-cdn.com`, rendered as `blob:` URLs in the saved HTML), while the bottom 4 use raw HTML `<video>` tags inside Code Blocks pointing to direct MP4 files on `static1.squarespace.com`.
3. **Subpage iframe aspect ratio discrepancy:** `NEW BALANCE` iframe uses `width="350" height="240"` (~1.46:1), while the other 7 video subpages use `426x240` (16:9).
4. **No credits or descriptions:** None of the 8 video subpages contain any text blocks, credits, or project descriptions—only the Vimeo iframe.

---

## 4. Exact Text Content of Every Page

- **Homepage (`/`):** Only the 8 project caption links listed above.
- **About (`/about`):**
  - `<h4>`: `Colorist based in Warsaw, Poland. Work spans commercial and music video work to feature documentaries and short form fiction.`
  - `<h4>`: `Feel free to say hi!`
  - Image: `200017960017POST.jpg` (`4284x4492`, empty `alt=""`). Local WebP exists at `backup/assets/200017960017POST.webp`.
- **Photo (`/photo-4`):** No editorial text; 12 images (`01.jpg`–`12.jpg`, local WebPs in `backup/assets/`). The saved HTML contains **24 `<img>` elements**:
  - 12 grid thumbnails ordered `02.jpg, 03.jpg, 04.jpg, 05.jpg, 06.jpg, 07.jpg, 08.jpg, 09.jpg, 10.jpg, 11.jpg, 12.jpg, 01.jpg`
  - 12 lightbox/carousel slides ordered `01.jpg` through `12.jpg` (`Slide 1 (current slide)` … `Slide 12`)
- **Video subpages (8):** Zero editorial text blocks in `<main>`. Only the embedded Vimeo player.
- **Footer (all pages):** `socha.post@gmail.com` and `© 2026 MARTA SOCHA`.

---

## 5. SEO & Metadata

- **`<html lang>`:** `en-US` on all 11 saved pages.
- **`<link rel="canonical">` & `og:url`:** Match the URLs in Section 1 (note: homepage `og:url` omits the trailing slash, canonical includes it).
- **`<meta name="description">`:** Empty (`""`) on every single page.
- **`og:image`:** Missing on all pages.
- **`og:type`:** `website` on all pages; `twitter:card`: `summary`.
- **Favicon:** Default Squarespace icon (`https://assets.squarespace.com/universal/default-favicon.ico`).
- **Structured data (`application/ld+json`):** Two generic Squarespace blocks on each page:
  - `WebSite` (`name: "marta socha"`, `url: "https://www.martasocha.com"`, `description: ""`)
  - `LocalBusiness` (empty `address` and `openingHours`)

---

## 6. Essential JavaScript Behavior

When migrating off Squarespace, the site only needs minimal, lightweight JS for:
1. **Mobile navigation menu** (hamburger toggle for the 3 links: `selected works`, `photo`, `about`).
2. **Header height CSS variable** (small inline script in Squarespace sets header height for offset/spacing).
3. **Autoplay looping muted inline videos** on the homepage (`autoplay loop muted playsinline` — native HTML attributes, zero JS required if using MP4/WebM).
4. **Photo gallery lightbox / carousel** on `/photo-4` (click thumbnail to open, next/prev slide controls, keyboard escape/arrow support, slide indicator).
5. **Vimeo embeds** on the 8 video subpages (standard responsive `<iframe>` with `allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"`).

*(Note: `chrome-extension://mooikfkahbdckldjjndioackbalphokd/assets/prompt.js` appears in the saved HTML — this was injected by a browser extension during capture, not part of the website.)*

---

## 7. Squarespace Dependencies & HAR Summary

### External Hosts Observed in HAR Files
From `backup/www.martasocha.com.har` (**403 entries**):
- `assets.squarespace.com` (163) — platform JS/CSS bundles, default favicon
- `definitions.sqspcdn.com` (67) — Squarespace site/component runtime definitions
- `video.squarespace-cdn.com` (66) — HLS playlists (`.m3u8`), `.ts` segments, thumbnails for top 4 homepage videos
- `static1.squarespace.com` (51) — compiled `site.css`, `custom.css`, and the 4 direct `.mp4` preview files
- `file.squarespace-cdn.com` (27) — WOFF2 webfonts
- `www.martasocha.com` (21) — HTML pages, `/api/census/render-batch`, `/universal/svg/social-accounts.svg`
- `images.squarespace-cdn.com` (8) — WebP photos

From the 8 video subpage HAR files (**56–62 entries each**):
- Same Squarespace platform hosts plus `player.vimeo.com`, `f.vimeocdn.com`, and `i.vimeocdn.com` (serving the Vimeo player and thumbnails).

### Fonts Declared in `@font-face` / `site.css`
- **Heading (`--heading-font-font-family`):** `Sansita`
- **Body (`--body-font-font-family`):** `Oswald`
- **Meta & buttons (`--meta-font-font-family`, button/form vars):** `Nunito Sans`
- All loaded as WOFF2 from `file.squarespace-cdn.com` — should be replaced with self-hosted WOFF2 or Google Fonts.

---

## 8. `custom.css` & Inline Styles / Code Injection

- **Exact `custom.css`:** Identical across all 11 saved `*_files/` directories (**306 bytes**, MD5 `703418a7246801c72738da339051926c`):
  ```css
  /*! Squarespace LESS Compiler  (less.js language v1.3.3)  */
  https://static1.squarespace.com/static/69344ff92973be3dd3fbe2fa/t/695ae91c780a38578feb27a3/1767565600705/ZABKA_SAJT_NOV+NOV.mp4https://static1.squarespace.com/static/69344ff92973be3dd3fbe2fa/t/695ab075576647640e75e272/1767551094960/SDA_SAJT.mp4
  ```
  It contains **no valid CSS rules**—only two concatenated Squarespace static MP4 URLs pasted by mistake. It can be discarded during migration.
- **Inline `<style>` tags:** Auto-generated Squarespace Fluid Engine grid layout rules (`#block-*`, `.fe-block-*` `grid-area` definitions, responsive `@media screen and (max-width: 767px)` overrides), `@font-face` declarations, and default header hamburger bar thickness (`height: 1px`).
- **Custom code injections:** Only the 4 `sqs-block-code` `<video>` blocks on the homepage (rows 3–4). No analytics scripts (GA/GTM/Meta Pixel), cookie banners, or custom third-party widgets were detected in the saved HTML or HAR files.

---

## 9. Migration Risks

1. **HLS homepage previews (`video.squarespace-cdn.com`) will break when Squarespace is canceled.** The top 4 homepage preview videos (`NEW BALANCE`, `PRM`, `COALS - PIERROT`, `MASTERCARD`) exist only as Squarespace-hosted HLS streams (`blob:` URLs in the saved HTML), and the bottom 4 `.mp4` files are hosted on `static1.squarespace.com`. All 8 homepage preview videos must be downloaded/exported and self-hosted (or hosted on an independent CDN/object store) before decommissioning Squarespace.
2. **URL preservation (`/photo-4`, `/jd-family-1`):** If switching to cleaner slugs (`/photo`, `/jd-friends`), add 301 redirects from `/photo-4` and `/jd-family-1` (and decide on `/selected-works`).
3. **Vimeo privacy / domain-level embed restrictions:** Verify that all 8 Vimeo videos allow embedding on the new hosting domain and check whether any of the unlinked XML-only Vimeo videos are still needed.
4. **Missing SEO basics:** Empty meta descriptions, missing `og:image`, and Squarespace default favicon should be addressed during migration.
