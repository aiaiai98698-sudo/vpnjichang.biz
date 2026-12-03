import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vue from '@astrojs/vue';

export default defineConfig({
  site: 'https://vpnjichang.biz',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    vue(),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.endsWith('/search/')
    })
  ],
  build: {
    format: 'directory'
  }
});
