import { defineConfig } from 'astro/config';

// Adresse du site. Pour un nom de domaine personnalisé : SITE_URL=https://exemple.com et BASE_PATH=/
export default defineConfig({
  site: process.env.SITE_URL || 'https://commercialvoomstore-beep.github.io',
  base: process.env.BASE_PATH || '/Voomenglishacademy',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
