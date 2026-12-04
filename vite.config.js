import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

const LOCAL_DB_PATH = resolve(import.meta.dirname, 'local-db.json');

function localSyncApiPlugin() {
  return {
    name: 'wardenclyffe-local-sync-api',
    configureServer(server) {
      server.middlewares.use('/api/db', (req, res) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        res.setHeader('Content-Type', 'application/json; charset=utf-8');

        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          res.end();
          return;
        }

        if (req.method === 'GET') {
          if (fs.existsSync(LOCAL_DB_PATH)) {
            res.end(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'));
          } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ empty: true }));
          }
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body);
              fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(parsed, null, 2), 'utf-8');
              res.end(JSON.stringify({ ok: true }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }

        res.statusCode = 405;
        res.end(JSON.stringify({ error: 'Method not allowed' }));
      });
    },
  };
}

export default defineConfig({
  root: '.',
  plugins: [localSyncApiPlugin()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
      },
    },
  },
  server: {
    port: 5173,
    strictPort: true,
    open: false,
  },
});
