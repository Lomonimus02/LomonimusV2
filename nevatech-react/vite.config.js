import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    // Allow Render domains for dev server
    allowedHosts: ['lomonimusv2.onrender.com', 'lomonimusv2-2.onrender.com', "lomonimusv2-1.onrender.com", "lomonimusv2-3.onrender.com"]
  },
  preview: {
    host: true,
    // Ensure Render preview server accepts the domains
    allowedHosts: ['lomonimusv2.onrender.com', 'lomonimusv2-2.onrender.com', "lomonimusv2-1.onrender.com", "lomonimusv2-3.onrender.com"]
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})