import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      manifest: {
        name: 'React PWA Demo',
        short_name: 'PWA Demo',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#2563eb',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      },
    workbox: {
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/jsonplaceholder\.typicode\.com\/users/,
            handler: 'NetworkFirst',
            options: { cacheName: 'user-api-cache' },
          },
          {
            urlPattern: /^https:\/\/jsonplaceholder\.typicode\.com\/posts/,
            handler: 'NetworkFirst',
            options: { cacheName: 'post-api-cache' },
          },
        ],
        navigateFallback: '/offline.html', // 👈 fallback when offline
      },
      devOptions: {
        enabled: true,
      },
    }),
  ],
})