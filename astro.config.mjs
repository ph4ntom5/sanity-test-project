// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';
import sanity from '@sanity/astro';
import react from '@astrojs/react';

const { SANITY_PROJECT_ID, SANITY_DATASET, SANITY_API_TOKEN } = loadEnv(
  process.env.NODE_ENV || 'development',
  process.cwd(),
  '',
);

// https://astro.build/config
export default defineConfig({
  server: { port: 3000 },
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    sanity({
      projectId: SANITY_PROJECT_ID || 'placeholder',
      dataset: SANITY_DATASET || 'production',
      useCdn: false,
      apiVersion: '2021-06-07',
      token: SANITY_API_TOKEN || undefined,
      studioBasePath: '/admin',
    }),
    react(),
  ],
});