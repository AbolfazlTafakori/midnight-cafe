/**
 * Midnight Cafe (کافه نیمه‌شب) - Backend Application Entrypoint & Portable Server Factory
 */

import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import cafeRoutes from './routes/cafeRoutes.js';
import { storageService } from './services/storageService.js';

export function createCafeApp({ staticDir } = {}) {
  const appInstance = express();

  appInstance.use(cors());
  appInstance.use(express.json({ limit: '512kb' }));

  // Request logging outside test mode
  appInstance.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      if (process.env.NODE_ENV !== 'test') {
        console.log(`[API] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
      }
    });
    next();
  });

  // API Routes
  appInstance.use('/api', cafeRoutes);

  // Health check
  appInstance.get('/health', (req, res) => {
    res.json({ status: 'ok', name: 'کافه نیمه‌شب', version: '2.0.0' });
  });

  // Ensure unmatched /api/* endpoints always return JSON 404 instead of SPA HTML
  appInstance.use('/api', (req, res) => {
    res.status(404).json({ success: false, error: 'مسیر API مورد نظر یافت نشد.' });
  });

  // Optional static bundle serving + SPA fallback (used by Electron Desktop production build)
  const resolvedStaticDir = staticDir ? path.resolve(staticDir) : null;
  if (resolvedStaticDir && fs.existsSync(resolvedStaticDir)) {
    appInstance.use(express.static(resolvedStaticDir, { index: 'index.html' }));
    const indexHtmlPath = path.join(resolvedStaticDir, 'index.html');
    appInstance.get('*', (req, res, next) => {
      if (!fs.existsSync(indexHtmlPath)) return next();
      res.sendFile(indexHtmlPath);
    });
  }

  // Fallback 404 handler
  appInstance.use((req, res) => {
    res.status(404).json({ success: false, error: 'مسیر مورد نظر یافت نشد.' });
  });

  // Global error handler (handles malformed JSON, oversized payloads, and internal errors cleanly)
  appInstance.use((err, req, res, next) => {
    if (err?.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400 && 'body' in err)) {
      return res.status(400).json({
        success: false,
        error: 'فرمت JSON بدنه درخواست نامعتبر است.'
      });
    }
    if (err?.type === 'entity.too.large' || err?.status === 413) {
      return res.status(413).json({
        success: false,
        error: 'حجم فایل یا داده ارسالی بیش از حد مجاز (۵۱۲ کیلوبایت) است.'
      });
    }

    console.error('[Error]', err);
    res.status(err.statusCode || err.status || 500).json({
      success: false,
      error: err.message || 'خطای داخلی سرور'
    });
  });

  return appInstance;
}

export const app = createCafeApp();

/**
 * Start Midnight Cafe HTTP server cleanly for both CLI web server and embedded Electron desktop app.
 */
export async function startCafeServer({
  port = process.env.PORT !== undefined ? Number(process.env.PORT) : 5000,
  host,
  dataDir,
  staticDir
} = {}) {
  if (dataDir) {
    process.env.MIDNIGHT_CAFE_DATA_DIR = path.resolve(dataDir);
    storageService.setDataDir(dataDir);
  }

  await storageService.init();
  if (process.env.NODE_ENV !== 'test') {
    console.log(`[Storage] Windows-safe database initialized at ${storageService.dbPath}`);
  }

  const serverApp = staticDir ? createCafeApp({ staticDir }) : app;

  if (process.env.NODE_ENV === 'test' && port === 5000 && !staticDir && !host) {
    return { app: serverApp, server: null, port, url: `http://127.0.0.1:${port}`, close: async () => {} };
  }

  const server = await new Promise((resolve, reject) => {
    const srv = host ? serverApp.listen(port, host) : serverApp.listen(port);
    srv.once('listening', () => resolve(srv));
    srv.once('error', reject);
  });

  const addr = server.address();
  const actualPort = typeof addr === 'object' && addr ? addr.port : port;
  const boundHost = host || 'localhost';
  const url = `http://${boundHost}:${actualPort}`;

  if (process.env.NODE_ENV !== 'test') {
    console.log(`☕ کافه نیمه‌شب (Midnight Cafe) running on ${url}`);
  }

  return {
    app: serverApp,
    server,
    port: actualPort,
    host: boundHost,
    url,
    close: () =>
      new Promise((resolve) => {
        if (!server.listening) return resolve();
        server.closeAllConnections?.();
        server.close(() => resolve());
      })
  };
}

// Auto-start only when executed directly as standalone Node server
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('backend/src/index.js')) {
  startCafeServer().catch((err) => {
    console.error('Fatal initialization error:', err);
    process.exit(1);
  });
}

export default app;
