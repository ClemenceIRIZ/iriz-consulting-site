import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Configuration du site IRIZ Consulting
// - i18n natif Astro : routing /fr/, /en/ (FR par défaut sans préfixe)
// - Sortie 100% statique : déployable sur o2switch (simple hébergement HTML)
export default defineConfig({
  site: 'https://www.iriz-consulting.com',
  output: 'static',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'es'],
    routing: {
      prefixDefaultLocale: false, // /a-propos/ (FR) mais /en/about/ (EN)
    },
  },
  integrations: [sitemap()],
});
