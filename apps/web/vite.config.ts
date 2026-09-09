import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const APP_ROOT = dirname(fileURLToPath(import.meta.url));
const REPOSITORY_ROOT = resolve(APP_ROOT, '../..');

export default defineConfig(({ command, mode }) => {
  const environment = loadEnv(mode, REPOSITORY_ROOT, '');
  // The token is intentionally exposed to the browser only for `vite serve`.
  // Production builds always receive an empty value, even if the build process
  // happens to have TREEHOLE_TOKEN in its environment.
  const developmentToken = command === 'serve' ? (environment.TREEHOLE_TOKEN?.trim() ?? '') : '';

  return {
    envDir: REPOSITORY_ROOT,
    define: {
      __TREEHOLE_DEV_TOKEN__: JSON.stringify(developmentToken),
    },
    plugins: [react(), tailwindcss()],
  };
});
