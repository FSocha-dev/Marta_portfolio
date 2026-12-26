# Missing Assets Report — Marta Socha Portfolio Migration

This report lists all media, font, and metadata assets required to migrate `https://www.martasocha.com` off Squarespace onto static hosting (Cloudflare Pages), comparing what is already in `backup/` against what is missing locally.

## Key Finding: Homepage Loop Sources

> **Correction of earlier hypothesis:** The homepage does **not** use 4 Vimeo + 4 Squarespace videos.
> **All 8** homepage looping videos are hosted on Squarespace (zero Vimeo requests in `backup/www.martasocha.com.har`).
> - **4 projects** use Squarespace Video Library (Alexandria / signed HLS segments).
> - **4 projects** use direct MP4 files uploaded to `static1.squarespace.com`.
> - **All 8** project subpages use external Vimeo iframe embeds (with **no** privacy hash `h=` parameter).

Every individual file size identified in the HAR files is well under **Cloudflare Pages' 25 MiB per-file static asset limit** (largest loop ≈ 4.91 MiB).

---

## 1. Missing Local Homepage Looping Videos (8 MP4s — CRITICAL)

There are **zero** `.mp4`, `.mov`, or `.webm` files anywhere in `backup/`. All 8 looping preview videos must be supplied locally before Squarespace is cancelled.

### A. Squarespace Video Library (Alexandria / HLS — 4 projects)

These were delivered as signed HLS `.m3u8` + `.ts` streams (`Expires`/`Signature` parameters expire and are omitted here). They cannot be re-hosted directly as HLS URLs without re-encoding or exporting originals from the Squarespace asset library / source project files.

| # | Project | Slug | Alexandria Asset ID | Duration | Res / Ratio | Codec | Est. Size (1080p) | Action Needed |
|---|---|---|---|---:|---|---|---:|---|
| 1 | NEW BALANCE | `/new-balance` | `985da6ec-9bba-413e-ac85-9cc8e6c3e6e9` | 4.12 s | 1920×1080 (16:9) | H.264 | 4.91 MiB | Supply local silent MP4 (+ poster frame) |
| 2 | PRM | `/prm` | `af409137-4757-4f4b-ac10-46921d6c9017` | 4.68 s | 1920×1080 (16:9) | H.264 + **AAC audio** | 4.07 MiB | Supply local silent MP4 (strip AAC audio) (+ poster frame) |
| 3 | COALS - PIERROT | `/coals` | `2a384a29-7d84-4cdb-9070-25dcde76ccea` | 4.08 s | 1920×1080 (16:9) | H.264 | 3.66 MiB | Supply local silent MP4 (+ poster frame) |
| 4 | MASTERCARD | `/mastercard` | `fb19b4da-55f5-4b1c-a5dc-c7f9fa3bddfe` | 2.00 s | 1920×1080 (16:9) | H.264 | 1.32 MiB | Supply local silent MP4 (+ poster frame) |

*Note:* Their Squarespace thumbnail posters (`/thumbnail`, WebP, 22–126 KB each) are also not saved locally in `backup/`. Supply poster frames or generate them from the local MP4s with `ffmpeg`.

### B. Direct Squarespace Static MP4s (4 projects)

These were uploaded directly as `.mp4` files and referenced via `<video autoplay loop muted playsinline><source src="..."></video>`.

| # | Project | Slug | Original Filename | Exact Size | Action Needed |
|---|---|---|---|---:|---|
| 5 | JD SPORTS FRIENDS FAMILY | `/jd-family-1` | `JD_SAJT_NOV.mp4` | 2.82 MiB (2,958,340 B) | Download/supply MP4 locally; remove `?autoplay=1&loop=1&autopause=0` |
| 6 | YOUNG IGI - S.D.A. | `/igi-sda` | `SDA_SAJT.mp4` | 1.29 MiB (1,347,642 B) | Download/supply MP4 locally; remove `?autoplay=1&loop=1&autopause=0` |
| 7 | OTSOCHODZI - NEW YORK FREESTYLE | `/ots-nyc` | `OTS_NYC_SAJT.mp4` | 4.06 MiB (4,258,723 B) | Download/supply MP4 locally; remove `?autoplay=1&loop=1&autopause=0` |
| 8 | ŻABKA x PROSTO | `/zabka` | `ZABKA_SAJT_NOV+NOV.mp4` | 3.79 MiB (3,977,904 B) | Download/supply MP4 locally and **rename without `+`** (e.g. `zabka-loop.mp4`) |

> **Cleanup note:** `backup/marta socha_files/custom.css` contains two raw concatenated URLs (`ZABKA_SAJT_NOV+NOV.mp4` and `SDA_SAJT.mp4`) with no CSS selector or property. Do not copy this into the new site.

---

## 2. Fonts (0 Local `.woff2` Files — MEDIUM)

All three custom font families are currently loaded from `file.squarespace-cdn.com` (Squarespace's mirror). No `.woff2` / `.ttf` / `.otf` files exist in `backup/`.

| Family | Weights & Styles Used | Subsets Needed | Migration Recommendation |
|---|---|---|---|
| **Nunito Sans** | 400 normal, 400 italic, 700 normal, 700 italic | `latin`, `latin-ext` | Self-host via `@fontsource/nunito-sans` or Google Fonts |
| **Oswald** | 400 normal, 700 normal | `latin`, `latin-ext` | Self-host via `@fontsource/oswald` or Google Fonts |
| **Sansita** | 700 normal, 700 italic | `latin`, `latin-ext` | Self-host via `@fontsource/sansita` or Google Fonts |

> **Polish diacritics:** Be sure to include the `latin-ext` subset so titles like `ŻABKA x PROSTO` render properly.

---

## 3. Favicon, Social Share Image & Brand Icons (MISSING — LOW/MEDIUM)

| Asset | Current State on Squarespace | Action Needed |
|---|---|---|
| **Favicon** | Uses Squarespace default (`https://assets.squarespace.com/universal/default-favicon.ico`, 6,518 B) | Create a custom `favicon.svg` / `favicon.ico` / `apple-touch-icon.png` (no Squarespace branding) |
| **Open Graph / Social Share Image (`og:image`)** | None configured on homepage, `/about`, or `/photo-4` | Export a 1200×630 JPG/WebP preview image and set `og:image` + `twitter:card` meta tags |
| **Site Logo** | Text-only (`marta socha`) | No image asset needed |
| **Instagram Social Icon** | Inline Squarespace SVG sprite | Replace with a clean standalone Instagram SVG icon |

---

## 4. Subpage Full-Length Vimeo Videos (Verified External — No Missing File)

All 8 project subpages embed public Vimeo videos via `https://player.vimeo.com/video/<id>?app_id=122963` (no `h=` privacy hash required):

- **NEW BALANCE** (`/new-balance`): `1193492334` — **3154×2160 (aspect ratio ~1.46:1, iframe 350×240)**, 47 s — *preserve non-16:9 aspect ratio!*
- **PRM** (`/prm`): `1186714071` — 1920×1080 (16:9), 32 s
- **COALS - PIERROT** (`/coals`): `1180520396` — 1920×1080 (16:9), 212 s
- **MASTERCARD** (`/mastercard`): `1193638324` — 1920×1080 (16:9), 6 s
- **JD SPORTS FRIENDS FAMILY** (`/jd-family-1`): `1151393111` — 1920×1080 (16:9), 30 s
- **YOUNG IGI - S.D.A.** (`/igi-sda`): `1018586586` — 1920×1080 (16:9), 175 s
- **OTSOCHODZI - NEW YORK FREESTYLE** (`/ots-nyc`): `1151397560` — 1920×1080 (16:9), 137 s
- **ŻABKA x PROSTO** (`/zabka`): `1018584066` — 1920×1080 (16:9), 15 s

*Thumbnails:* Only tiny `80×45` (and `80×55` for New Balance) blurred JPEG placeholder files exist locally inside `backup/podstrony z nagraniami video/*_files/`. Full-resolution posters are served dynamically from `i.vimeocdn.com` (see `media-manifest.json`).

### Extra Published Pages Found in XML Export (Unlinked on Homepage)

Four additional pages with Vimeo embeds exist in `backup/Squarespace-Wordpress-Export-12-12-2026.xml`:
- `OTS MIJA` (`/ots-mija`) — Vimeo `1104224949`
- `JD FAMILY` (`/jd-family`) — Vimeo `1151392492`
- `OTS BLOK` (`/ots-blok`) — Vimeo `1151395641`
- `showreel` (`/showreel`) — Vimeo `1161841289`

Confirm with the site owner whether these should be redirected, migrated, or archived.

---

## 5. Assets Already Ready Locally (No Action Needed)

All **13 photography/portrait images** are already converted to WebP in `backup/assets/` with **exact matching pixel dimensions** to the `.jpg` originals saved in `backup/photo — marta socha_files/` and `backup/about — marta socha_files/` (11.8%–55.7% file-size reduction, max size 876.3 KB — well below 25 MiB):
- `01.webp`–`12.webp` (`/photo-4` gallery)
- `200017960017POST.webp` (`/about` portrait)

See `docs/migration/media-manifest.json` for exact byte sizes, dimensions, and URLs.
