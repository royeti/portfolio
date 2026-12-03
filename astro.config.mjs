import { defineConfig } from 'astro/config';

const pagesUrl = process.env.PAGES_URL ? new URL(process.env.PAGES_URL) : undefined;

export default defineConfig({
  output: 'static',
  site: pagesUrl?.origin,
  base: pagesUrl?.pathname.replace(/\/$/, '') || '/',
  devToolbar: { enabled: false },
});

