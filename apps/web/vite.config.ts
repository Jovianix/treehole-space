import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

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
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'prompt',
        devOptions: { enabled: false },
        manifest: {
          id: '/',
          name: '亦可赛艇 Web',
          short_name: '亦可赛艇',
          description: '亦可赛艇论坛兼容客户端',
          lang: 'zh-CN',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          theme_color: '#3867d6',
          background_color: '#f7f7f8',
          icons: [
            { src: '/icons/treehole-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/treehole-512.png', sizes: '512x512', type: 'image/png' },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,png,svg,ico,woff2}'],
          navigateFallback: 'index.html',
          cleanupOutdatedCaches: true,
          // RPC requests and remote content always use the network.
          runtimeCaching: [],
        },
      }),
    ],
  };
});
