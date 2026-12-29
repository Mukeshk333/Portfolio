import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base '/' for dev; '/Portfolio/' for the production build (GitHub Pages repo path)
export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? '/Portfolio/' : '/',
  server: { host: true, port: 5173, allowedHosts: true }
});
