// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://thompgt.github.io',
  trailingSlash: 'ignore',
  // Keep old Jekyll URLs working so existing links don't break.
  redirects: {
    '/about': '/',
    '/contact': '/#contact',
    '/cv': '/resume',
    '/skills': '/resume#skills',
    '/portfolio': '/projects',
    '/portfolio/automated-essay-grading': '/projects',
    '/projects/automated-essay-grading': '/projects',
    '/portfolio/career-craft': '/projects/career-craft',
    '/portfolio/fast-f1': '/projects/f1-points-calculator',
    '/projects/fast-f1': '/projects/f1-points-calculator',
    '/portfolio/market-forecasting': '/projects/market-forecasting',
    '/portfolio/mta-congestion-pricing': '/projects/mta-congestion-pricing',
    '/portfolio/slide-quant': '/projects',
    '/projects/slipstream': '/projects',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
