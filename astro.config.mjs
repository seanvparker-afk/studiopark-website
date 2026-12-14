// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  output: 'static',

  // The six festival case studies were combined into one page.
  // Old links keep working by sending visitors to the new page.
  redirects: {
    '/work/calgary-stampede': '/work/festival-circuit',
    '/work/abf': '/work/festival-circuit',
    '/work/harvest-house': '/work/festival-circuit',
    '/work/rose-disco': '/work/festival-circuit',
    '/work/scream': '/work/festival-circuit',
    '/work/the-cup': '/work/festival-circuit',
  },

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: vercel()
});