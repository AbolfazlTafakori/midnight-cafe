/**
 * Stages backend/src cleanly inside desktop/backend-src before packaging
 * so Express/CORS resolve directly from desktop/node_modules inside app.asar.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DESKTOP_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(DESKTOP_DIR, '..');
const SOURCE_BACKEND = path.join(REPO_ROOT, 'backend', 'src');
const TARGET_BACKEND = path.join(DESKTOP_DIR, 'backend-src');
const FRONTEND_DIST = path.join(REPO_ROOT, 'frontend', 'dist', 'index.html');

async function main() {
  try {
    await fs.access(FRONTEND_DIST);
  } catch {
    throw new Error(`Missing built frontend bundle at ${FRONTEND_DIST}. Run "npm run build" first.`);
  }

  await fs.rm(TARGET_BACKEND, { recursive: true, force: true });
  await fs.cp(SOURCE_BACKEND, TARGET_BACKEND, { recursive: true });
  console.log(`[Desktop Runtime] Staged backend/src -> ${TARGET_BACKEND}`);
}

main().catch((err) => {
  console.error('[Desktop Runtime] Failed:', err.message);
  process.exit(1);
});
