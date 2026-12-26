# Adding a New Project or Photo

This portfolio separates all project/photo data from presentation templates. You never need to duplicate HTML to add a new entry.

## Add a New Film Project

1. **Export a short looping preview MP4** (recommended: H.264, muted / no audio track, 2–5 seconds, 1080p, under **25 MiB** for Cloudflare Pages).
2. **Save the MP4** inside `public/videos/`, for example:
   ```text
   public/videos/my-project-loop.mp4
   ```
3. **Add one object to `src/data/projects.ts`:**
   ```ts
   {
     slug: 'my-project',
     title: 'MY PROJECT',
     pageTitle: 'MY PROJECT',
     order: 9,
     previewVideo: '/videos/my-project-loop.mp4',
     previewAspectRatio: '16 / 9',
     vimeoId: '1234567890',
     // vimeoHash: 'abcdef1234', // only if the Vimeo video is unlisted with a hash
     vimeoTitle: 'My Project',
     subpageAspectRatio: '16 / 9',
     subpageWidth: 'medium', // 'wide' | 'medium'
     openInNewTab: true,
     published: true,
   }
   ```
4. **Build and verify:**
   ```bash
   npm run build
   ```
   Astro automatically adds the card to `/` and generates the static subpage `/my-project/`.

## Add the 8 Missing Homepage Loop Videos

Place these exact filenames into `public/videos/` (exported from Squarespace before **2026-12-25**):

- `new-balance-loop.mp4`
- `prm-loop.mp4`
- `coals-loop.mp4`
- `mastercard-loop.mp4`
- `jd-family-loop.mp4`
- `igi-sda-loop.mp4`
- `ots-nyc-loop.mp4`
- `zabka-loop.mp4`

Once present, `LocalVideo.astro` automatically switches from the placeholder container to `<video autoplay loop muted playsinline preload="metadata">` on the next `npm run build`.

## Add a New Photo to `/photo-4`

1. Optimize the photo to WebP and save it to `public/images/photo/` (e.g. `13.webp`).
2. Add one entry to `src/data/photos.ts` with its `index`, `src`, `alt`, `width`, and `height`.
3. Rebuild with `npm run build`.
