import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Expose NEXT_PUBLIC_* (in addition to VITE_*) to import.meta.env so the
  // learning-app URL from .env reaches the client bundle.
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  build: {
    // No source maps in production output.
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split heavy vendors into cacheable chunks so the initial payload
        // (and each route chunk) stays smaller.
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
})
