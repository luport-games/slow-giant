import { defineConfig } from 'astro/config';

// SG_OUT_DIR lets the tests build a second copy (with fixture posts) next to dist/.
export default defineConfig({
  site: 'https://games.luport.de',
  base: '/slow-giant',
  trailingSlash: 'always',
  build: { format: 'directory' },
  outDir: process.env.SG_OUT_DIR ?? 'dist',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
});
