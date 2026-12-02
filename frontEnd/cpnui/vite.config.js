import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import Sitemap from 'vite-plugin-sitemap';
import { publicSitemapRoutes } from './src/router/routePaths.js';

export default defineConfig({
  plugins: [
    react(),
    Sitemap({
      hostname: import.meta.env.VITE_SITE_URL,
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
});

