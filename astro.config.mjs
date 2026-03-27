import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      // Only include actually-used packages
      noExternal: ['lucide-react', 'embla-carousel-react', 'embla-carousel-autoplay'],
    },
    server: {
      watch: {
        usePolling: true,
      },
    },
    optimizeDeps: {
      // Pre-bundle critical dependencies for faster startup
      include: ['react', 'react-dom', 'motion', 'framer-motion', 'lucide-react'],
      exclude: ['@radix-ui/*'], // Don't optimize unused radix-ui
    },
  },
});