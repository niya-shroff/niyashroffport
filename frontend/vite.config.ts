import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import {
  MAX_BODY_BYTES,
  SECURITY_HEADERS,
  isAllowedOrigin,
  requestChatCompletion,
  validateChatRequest,
} from './shared/chatPolicy.js';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const rootEnv = loadEnv(mode, path.resolve(__dirname, '..'), '');
  const localEnv = loadEnv(mode, __dirname, '');
  const openRouterKey = rootEnv.OPENROUTER_API_KEY || localEnv.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY;

  const sendJson = (res: any, statusCode: number, body: unknown, extraHeaders: Record<string, string> = {}) => {
    res.statusCode = statusCode;
    for (const [key, value] of Object.entries({ ...SECURITY_HEADERS, ...extraHeaders })) {
      res.setHeader(key, value);
    }
    res.end(JSON.stringify(body));
  };

  return {
    plugins: [
      react(),
      {
        name: 'local-netlify-chat-dev',
        configureServer(server) {
          server.middlewares.use('/.netlify/functions/chat', async (req: any, res: any, next: () => void) => {
            if (req.method !== 'POST') {
              return next();
            }

            if (!isAllowedOrigin(req.headers?.origin, req.headers?.host)) {
              sendJson(res, 403, { error: 'Forbidden origin' });
              return;
            }

            if (!openRouterKey) {
              sendJson(res, 500, { error: 'OPENROUTER_API_KEY not found in .env' });
              return;
            }

            try {
              const chunks: Buffer[] = [];
              let totalBytes = 0;
              for await (const chunk of req) {
                const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
                totalBytes += buf.length;
                if (totalBytes > MAX_BODY_BYTES) {
                  sendJson(res, 413, { error: 'Request payload too large' });
                  return;
                }
                chunks.push(buf);
              }

              const rawBody = Buffer.concat(chunks).toString('utf8');
              const validation = validateChatRequest(rawBody || '{}');
              if (!validation.ok) {
                sendJson(res, validation.status, { error: validation.error });
                return;
              }

              const result = await requestChatCompletion({
                apiKey: openRouterKey,
                model: validation.model,
                messages: validation.messages,
                maxTokens: validation.maxTokens,
              });

              sendJson(res, result.status, result.body);
            } catch {
              sendJson(res, 502, { error: 'Local OpenRouter proxy error' });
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
