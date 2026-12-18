import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cinzas-nerd.netlify.app',
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
});
