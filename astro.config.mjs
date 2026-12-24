// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://primeestores.pt',
  build: {
    // 'auto' inlines only small stylesheets and links the (large) Tailwind
    // bundle as an external, cacheable file — lighter HTML, faster navigation
    // between pages, and a healthier text/HTML ratio than 'always'.
    inlineStylesheets: 'auto',
  },
  integrations: [
    tailwind(),
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: {
          pt: 'pt-PT',
          en: 'en-GB',
          fr: 'fr-FR',
          es: 'es-ES',
          de: 'de-DE',
          it: 'it-IT',
          ru: 'ru-RU',
          uk: 'uk-UA',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'fr', 'es', 'de', 'it', 'ru', 'uk'],
    routing: {
      prefixDefaultLocale: false,
    }
  }
});
