# QA & Production Readiness Report — Marta Socha Portfolio

**Date:** 2026-12-12  
**Build Command:** `npm run build` (`astro build`, static output to `dist/`)  
**Type Check:** `npm run check` (`astro check`) → **0 errors, 0 warnings, 0 hints**

---

## 1. Automated Verification Summary

| Check | Result | Details |
| :--- | :--- | :--- |
| TypeScript & Astro Diagnostics | **PASS** | 22 files checked — 0 errors, 0 warnings, 0 hints |
| Static Production Build | **PASS** | 11 pages built in ~465 ms |
| Cloudflare Pages Size Limit | **PASS** | 52 files in `dist/`, total `5.26 MiB`, largest file `dist/images/photo/08.webp` (`876.3 KiB` ≪ `25 MiB`) |
| Squarespace Dependency Scan | **PASS** | **0** references to `squarespace.com`, `squarespace-cdn.com`, or `sqspcdn.com` in `dist/` |
| Playwright E2E Suite | **PASS** | 5/5 passed (homepage, 8 Vimeo subpages, `/about`, `/photo-4` slideshow, mobile menu) |
| Playwright Visual Suite | **PASS** | 4/4 viewport suites passed (`1440×900`, `1920×1080`, `768×1024`, `390×844`) |

---

## 2. Visual Verification & Fixes Applied

Screenshots captured at `1440×900`, `1920×1080`, `768×1024`, and `390×844` were inspected against the original Squarespace backup:

1. **Fixed `/about` portrait vertical height bug:** Adding `width="2500" height="2621"` HTML attributes without CSS `height: auto` caused the browser to reserve 2621px of vertical space on desktop. Fixed by adding `height: auto;` to `.about-portrait` in `src/styles/layout.css` and confirmed visually in `about-desktop-1440.png`.
2. **Improved `/photo-4` thumbnail strip loading:** Changed thumbnail `<img>` tags from `loading="lazy"` to `loading="eager"` in `src/components/PhotoGallery.astro` so visible thumbnails load immediately without waiting for scroll intersection.
3. **Typography & Polish diacritics:** Verified `Sansita`, `Oswald`, and `Nunito Sans` load locally via `@fontsource/*` (`latin` + `latin-ext`), rendering `ŻABKA x PROSTO` accurately.
4. **Colors & Layout:** Pure `#000000` canvas, `#960000` headings/site title, `#C80505` nav/links/footer, exact 3-column desktop footer (and stacked mobile footer), `doubleLineHamburger` mobile menu overlay, and `NEW BALANCE` non-16:9 Vimeo ratio (`3154 / 2160`) preserved.

---

## 3. Known Pending Items (User Action Required)

1. **8 homepage looping preview MP4s are NOT yet in `public/videos/`:**
   - Currently rendered with clean aspect-ratio placeholders (`data-missing-video`) and zero 404 console errors.
   - Do **not** replace with random stock clips. Place the 8 exported MP4s into `public/videos/` before **2026-12-25** (see [ADDING_PROJECTS.md](./ADDING_PROJECTS.md)) and run `npm run build`.
2. **Vimeo domain-level embed privacy:** Confirm all 8 Vimeo videos allow embedding on `martasocha.com` and `*.pages.dev`.
3. **Optional choices to revisit anytime:**
   - Unify `ots-nyc` `openInNewTab: true` in `src/data/projects.ts` (currently `false` to match original 1:1).
   - Switch footer email link in `src/config/site.ts` from Gmail compose URL to `mailto:socha.post@gmail.com`.
   - Replace placeholder SVG favicon (`public/favicon.svg`) or `og:image` (`/images/about/portrait.webp`) if custom branding assets are desired.

---

## 4. Cloudflare Pages Deployment Checklist (Do NOT Deploy Until Ready)

1. Supply all 8 `.mp4` files in `public/videos/` and verify `npm run build` + `npx playwright test`.
2. Push approved commits to `FSocha-dev/Marta_portfolio` (only with user consent).
3. In Cloudflare Pages: connect GitHub repo, framework preset `Astro`, build command `npm run build`, output directory `dist`.
4. Verify preview URL `*.pages.dev` on desktop Chrome/Safari and mobile iOS Safari (looping muted `playsinline` videos + Vimeo embeds + Photo slideshow).
5. Attach custom domain `martasocha.com` / `www.martasocha.com` and update DNS records **before 2026-12-25**.
