import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    // Allow Render domain for dev server
    allowedHosts: ['lomonimusv2-2.onrender.com']
  },
  preview: {
    host: true,
    // Ensure Render preview server accepts the domain
    allowedHosts: ['lomonimusv2-2.onrender.com']
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})