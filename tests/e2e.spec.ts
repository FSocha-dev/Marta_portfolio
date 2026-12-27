import { test, expect } from '@playwright/test';

const PROJECT_ROUTES = [
  { slug: 'rzucidlo-jewellery', title: 'RZUCIDLO JEWELLERY', vimeoId: '1257981666', openInNewTab: true },
  { slug: 'pezet-sokol-peso', title: 'PEZET SOKÓŁ - PESO', vimeoId: '1257974116', openInNewTab: true },
  { slug: 'new-balance', title: 'NEW BALANCE', vimeoId: '1193492334', openInNewTab: true },
  { slug: 'prm', title: 'PRM', vimeoId: '1186714071', openInNewTab: true },
  { slug: 'coals', title: 'COALS - PIERROT', vimeoId: '1180520396', openInNewTab: true },
  { slug: 'mastercard', title: 'MASTERCARD', vimeoId: '1193638324', openInNewTab: true },
];

test('homepage renders 6 project cards with videos and zero Squarespace requests', async ({ page }) => {
  const squarespaceRequests: string[] = [];
  const consoleErrors: string[] = [];

  page.on('request', (req) => {
    const url = req.url();
    if (url.includes('squarespace.com') || url.includes('squarespace-cdn.com') || url.includes('sqspcdn.com')) {
      squarespaceRequests.push(url);
    }
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  const response = await page.goto('/');
  expect(response?.status()).toBe(200);

  await expect(page.locator('.site-header .site-tagline')).toHaveText('freelance colorist');
  await expect(page.locator('.site-nav__link')).toHaveText([
    'color grading',
    'photography',
    'about',
  ]);
  await expect(page.locator('[data-missing-video]')).toHaveCount(0);
  await expect(page.locator('video.local-video')).toHaveCount(6);
  await expect(page.locator('.project-card__link').nth(0)).toHaveText('RZUCIDLO JEWELLERY');
  await expect(page.locator('.project-card__link').nth(1)).toHaveText('PEZET SOKÓŁ - PESO');

  for (const project of PROJECT_ROUTES) {
    const link = page.getByRole('link', { name: project.title, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', `/${project.slug}`);
    if (project.openInNewTab) {
      await expect(link).toHaveAttribute('target', '_blank');
    } else {
      await expect(link).not.toHaveAttribute('target', '_blank');
    }
  }

  expect(squarespaceRequests).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test('all project subpages load with expected Vimeo iframe', async ({ page }) => {
  for (const project of PROJECT_ROUTES) {
    const response = await page.goto(`/${project.slug}`);
    expect(response?.status()).toBe(200);

    const iframe = page.locator('iframe');
    await expect(iframe).toHaveCount(1);
    const src = await iframe.getAttribute('src');
    expect(src).toContain(`https://player.vimeo.com/video/${project.vimeoId}`);
  }
});

test('about page renders portrait and exact bio copy', async ({ page }) => {
  const response = await page.goto('/about');
  expect(response?.status()).toBe(200);

  await expect(page.locator('.site-header .site-tagline')).toHaveCount(0);
  const portrait = page.locator('img.about-portrait');
  await expect(portrait).toBeVisible();
  await expect(portrait).toHaveAttribute('src', '/images/about/portrait.webp');

  const bio = page.locator('.about-bio p');
  await expect(bio).toBeVisible();
  await expect(bio).toContainText(
    'Independent colorist based in Warsaw, Poland, working internationally across commercials, music videos, fashion films, documentaries and narrative cinema.',
  );
  await expect(bio).toContainText(
    'Available for both remote and in-person grading sessions.',
  );
});

test('photo gallery slideshow navigates via arrows and thumbnails', async ({ page }) => {
  const response = await page.goto('/photo-4');
  expect(response?.status()).toBe(200);

  const slides = page.locator('[data-gallery-slide]');
  await expect(slides).toHaveCount(12);
  await expect(slides.nth(0)).toHaveClass(/is-active/);

  await page.locator('[data-gallery-next]').click();
  await expect(slides.nth(1)).toHaveClass(/is-active/);

  await page.locator('[data-gallery-thumb="5"]').click();
  await expect(slides.nth(5)).toHaveClass(/is-active/);

  await page.locator('[data-gallery-prev]').click();
  await expect(slides.nth(4)).toHaveClass(/is-active/);
});

test('mobile menu opens and closes cleanly', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const toggle = page.locator('#menu-toggle');
  const menu = page.locator('#mobile-menu');
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(menu).toHaveClass(/is-open/);

  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).not.toHaveClass(/is-open/);
});
