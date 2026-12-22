// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // ~3 KB gzipped in total: cheaper inline than as a render-blocking request
  build: { inlineStylesheets: 'always' },
  integrations: [
    react({
      experimentalReactChildren: true,
    }),
  ],
});
