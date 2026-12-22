import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { productionBoundary } from './scripts/production-boundary.mjs';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: {
    plugins: [productionBoundary()],
    server: {
      fs: { allow: [fileURLToPath(new URL('../', import.meta.url))] },
    },
  },
});
