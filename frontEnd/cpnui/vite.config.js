import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import Sitemap from 'vite-plugin-sitemap';
import { publicSitemapRoutes } from './src/router/routePaths.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      Sitemap({
        hostname: env.VITE_SITE_URL,
        dynamicRoutes: publicSitemapRoutes,
        exclude: ['/admin', '/admin/**'],
        generateRobotsTxt: true,
        robots: [
          {
            userAgent: '*',
            allow: '/',
            disallow: ['/admin', '/admin/'],
          },
        ],
      }),
    ],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
  };
});

