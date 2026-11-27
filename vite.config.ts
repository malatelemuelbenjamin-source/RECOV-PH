import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const allowedHosts = (process.env.RECOVPH_ALLOWED_HOSTS || process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS || '')
  .split(',')
  .map((h) => h.trim())
  .filter(Boolean);

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3003,
    strictPort: false,
    ...(allowedHosts.length ? { allowedHosts } : {}),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
