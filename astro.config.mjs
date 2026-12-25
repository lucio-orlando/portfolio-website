import { defineConfig } from 'astro/config';

/* The deployment sets SITE and BASE_PATH to where GitHub Pages serves the page, with or without the own domain. */
export default defineConfig({
  site: process.env.SITE || 'https://lucio-orlando.ch',
  base: process.env.BASE_PATH || '/',
});
