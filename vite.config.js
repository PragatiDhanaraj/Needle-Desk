import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Needledesk/',
  build: {
    rollupOptions: {
      external: ['canvg', 'html2canvas', 'dompurify']
    }
  },
  optimizeDeps: {
    include: ['jspdf']
  }
})