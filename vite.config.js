import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Otomatis menggunakan '/Portofolio/' jika di-build di GitHub Actions (GitHub Pages),
// dan menggunakan '/' jika di-deploy di Vercel / Netlify / Localhost.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/Portofolio/' : '/',
  server: {
    port: 3000,
  },
});
