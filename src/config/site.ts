import type { NavItem } from '../types/portfolio';

export const siteConfig = {
  title: 'marta socha',
  url: 'https://www.martasocha.com',
  lang: 'en-US',
  description: 'Marta Socha — film colorist and photographer portfolio based in Warsaw, Poland.',
  ogImage: '/images/about/portrait.webp',
  copyright: '© 2026 MARTA SOCHA',
  instagramUrl: 'https://www.instagram.com/socha.color/',
  email: 'socha.post@gmail.com',
  // Matches the original Squarespace footer Gmail compose link; switch to "mailto:socha.post@gmail.com" if preferred.
  emailHref: 'https://mail.google.com/mail/?view=cm&fs=1&to=socha.post@gmail.com',
  nav: [
    {
      label: 'color grading',
      href: '/',
      matchPaths: ['/', '/index.html'],
    },
    {
      label: 'photography',
      href: '/photo-4',
      matchPaths: ['/photo-4', '/photo-4/'],
    },
    {
      label: 'about',
      href: '/about',
      matchPaths: ['/about', '/about/'],
    },
  ] satisfies NavItem[],
} as const;
