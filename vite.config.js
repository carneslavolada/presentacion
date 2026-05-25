import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path requerido para que assets y rutas funcionen en GitHub Pages
// URL final: https://carneslavolada.github.io/presentacion/
export default defineConfig({
  base: '/presentacion/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
  },
  server: {
    host: true,
    port: 5173,
  },
});
