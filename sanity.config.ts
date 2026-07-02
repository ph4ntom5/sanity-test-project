import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemas';

export default defineConfig({
  name: 'default',
  title: 'Ship Studio Blog',
  projectId: import.meta.env.SANITY_PROJECT_ID || '9qfx092a',
  dataset: import.meta.env.SANITY_DATASET || 'production',
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
