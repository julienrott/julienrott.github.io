import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Site servi à la racine du domaine (repo utilisateur : julienrott.github.io)
export default defineConfig({
  site: 'https://julienrott.fr',
  base: '/',
  output: 'static',
  vite: {
    plugins: [tailwind()],
  },
  integrations: [sitemap()],
});
