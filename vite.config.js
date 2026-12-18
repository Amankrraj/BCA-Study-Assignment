import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: ['joyunfcjr9-3000.agent37.app', 'pv-976a3bea5607-a37l-58da2eaa-9750-447e-8636-ff762de672d1.freebuff.site'],
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: ['joyunfcjr9-3000.agent37.app', 'pv-976a3bea5607-a37l-58da2eaa-9750-447e-8636-ff762de672d1.freebuff.site'],
  },
});
