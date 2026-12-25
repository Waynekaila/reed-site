import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// L'adresse publique du site, reprise dans les liens de partage et le plan du site.
// Avant de la changer ici, ajoutez-la au projet dans Vercel : Settings, puis Domains.
const adresse = 'https://reed.vercel.app';

export default defineConfig({
  site: adresse,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
