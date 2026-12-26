import { test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
];

const PAGES = [
  { name: 'home', path: '/' },
  { name: 'about', path: '/about' },
  { name: 'photo', path: '/photo-4' },
  { name: 'new-balance', path: '/new-balance' },
];

for (const vp of VIEWPORTS) {
  test(`screenshots at ${vp.width}x${vp.height}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    for (const p of PAGES) {
      await page.goto(p.path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(300);
      await page.screenshot({
        path: `test-results/visual/${p.name}-${vp.name}.png`,
        fullPage: true,
      });
    }
  });
}
