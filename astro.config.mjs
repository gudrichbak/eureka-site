// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://eureka-cg.com',
  // Français à la racine (/), anglais sous /en/
  i18n: { locales: ['fr', 'en'], defaultLocale: 'fr' },
  integrations: [sitemap({ i18n: { defaultLocale: 'fr', locales: { fr: 'fr', en: 'en' } } })],
});
