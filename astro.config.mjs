import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://swkim777.github.io',
  base: '/web-blog2',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
