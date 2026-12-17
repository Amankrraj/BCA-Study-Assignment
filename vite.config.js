import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import worker from './worker.js';

// In local dev there is no Worker, so run the same /api routes as middleware.
// It reads AI_API_KEY / AI_BASE_URL / AI_MODEL from the shell environment.
const apiDevPlugin = {
  name: 'site-api-dev',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url || !req.url.startsWith('/api/')) return next();
      try {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const headers = new Headers();
        for (const [key, value] of Object.entries(req.headers)) {
          if (typeof value === 'string') headers.set(key, value);
        }
        const body = ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks);
        const request = new Request('http://localhost' + req.url, { method: req.method, headers, body });
        const env = {
          AI_API_KEY: process.env.AI_API_KEY || '',
          AI_BASE_URL: process.env.AI_BASE_URL || '',
          AI_MODEL: process.env.AI_MODEL || '',
        };
        const response = await worker.fetch(request, env);
        res.statusCode = response.status;
        response.headers.forEach((value, key) => res.setHeader(key, value));
        res.end(Buffer.from(await response.arrayBuffer()));
      } catch (err) {
        next(err);
      }
    });
  },
};

export default defineConfig({
  plugins: [react(), apiDevPlugin],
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
