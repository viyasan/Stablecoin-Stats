import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      // News RSS feeds. Same paths as the api/rss/[feed].ts function in production.
      '/api/rss/coindesk': {
        target: 'https://www.coindesk.com',
        changeOrigin: true,
        rewrite: () => '/arc/outboundfeeds/rss',
      },
      '/api/rss/cointelegraph': {
        target: 'https://cointelegraph.com',
        changeOrigin: true,
        rewrite: () => '/rss',
      },
      '/api/llama-stablecoins': {
        target: 'https://stablecoins.llama.fi',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/llama-stablecoins/, ''),
      },
      '/api/llama-yields': {
        target: 'https://yields.llama.fi',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/llama-yields/, ''),
      },
      '/api/llama': {
        target: 'https://api.llama.fi',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/llama/, ''),
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    coverage: {
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'src/test/'],
    },
  },
})
