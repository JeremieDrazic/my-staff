import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: {
    server: {
      fs: { allow: [fileURLToPath(new URL('../', import.meta.url))] },
    },
  },
});
