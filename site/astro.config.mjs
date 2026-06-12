import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Site URL is read from config/brand.json at build time via env, with a
// safe default for local builds. Override with SITE_URL when deploying.
const SITE = process.env.SITE_URL || 'https://ledgerskills.pages.dev';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      fs: {
        // Allow the content layer to read the registry outside site/.
        allow: ['..'],
      },
    },
  },
});
