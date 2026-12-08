import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const rootEnv = loadEnv(mode, path.resolve(__dirname, '..'), '');
  const localEnv = loadEnv(mode, __dirname, '');
  const openRouterKey = rootEnv.OPENROUTER_API_KEY || localEnv.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY;

  return {
    plugins: [
      react(),
      {
        name: 'local-netlify-chat-dev',
        configureServer(server) {
          server.middlewares.use('/.netlify/functions/chat', async (req, res, next) => {
            if (req.method !== 'POST') {
              return next();
            }

            if (!openRouterKey) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'OPENROUTER_API_KEY not found in .env' }));
              return;
            }

            try {
              const chunks: Buffer[] = [];
              for await (const chunk of req) {
                chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
              }
              const payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');

              const callOpenRouter = async (model: string) =>
                fetch('https://openrouter.ai/api/v1/chat/completions', {
                  method: 'POST',
                  headers: {
                    Authorization: `Bearer ${openRouterKey}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'https://niyashroff.me',
                    'X-Title': 'Niya Shroff Portfolio',
                  },
                  body: JSON.stringify({
                    model,
                    messages: payload.messages || [],
                  }),
                });

              let response = await callOpenRouter(payload.model || 'openrouter/free');
              if (!response.ok && payload.model !== 'openrouter/free') {
                response = await callOpenRouter('openrouter/free');
              }

              const data = await response.text();
              res.statusCode = response.status;
              res.setHeader('Content-Type', 'application/json');
              res.end(data);
            } catch (error) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Local OpenRouter proxy error' }));
            }
          });
        },
      },
    ],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
  };
});
