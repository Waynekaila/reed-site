import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel donne ici l'adresse finale du site, sans « https:// ».
const domaine = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: domaine ? `https://${domaine}` : 'http://localhost:4321',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
