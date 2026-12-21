import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/sigma-dropdown-auto-selector/',
  server: {
    port: 3000,
    // Loopback only. Never bind the dev server to 0.0.0.0 / `host: true` (CVE-2026-140097).
    host: 'localhost'
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  }
})