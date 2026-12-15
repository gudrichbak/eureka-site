// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://eureka-cg.com',
  // Français à la racine (/), anglais sous /en/
  i18n: { locales: ['fr', 'en'], defaultLocale: 'fr' },
  // Scripts toujours dans des fichiers séparés : la règle de sécurité (public/_headers) bloque le code en ligne
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap({ i18n: { defaultLocale: 'fr', locales: { fr: 'fr', en: 'en' } } })],
});
