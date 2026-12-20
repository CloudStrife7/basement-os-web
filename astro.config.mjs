import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// https://astro.build/config
export default defineConfig({
  site: 'https://basementos.thelowerlevel.dev',
  integrations: [sitemap()],
  redirects: {
    '/businesscards.html': '/businesscards/'
  }
});