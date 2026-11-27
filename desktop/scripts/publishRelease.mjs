/**
 * Copies built Windows NSIS installer into /release/windows/Midnight-Cafe-Setup.exe
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DESKTOP_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(DESKTOP_DIR, 'dist');
const RELEASE_DIR = path.resolve(DESKTOP_DIR, '../release/windows');
const TARGET_EXE = path.join(RELEASE_DIR, 'Midnight-Cafe-Setup.exe');

async function main() {
  const entries = await fs.readdir(DIST_DIR);
  const setupExeName = entries.find(
    (name) => name.endsWith('.exe') && name.toLowerCase().includes('setup')
  );

  if (!setupExeName) {
    throw new Error(`No Windows Setup .exe found in ${DIST_DIR}. Found: ${entries.join(', ')}`);
  }

  const srcExe = path.join(DIST_DIR, setupExeName);
  await fs.mkdir(RELEASE_DIR, { recursive: true });
  await fs.copyFile(srcExe, TARGET_EXE);
  const stat = await fs.stat(TARGET_EXE);
  console.log(
    `[Release] Published Windows Installer -> ${TARGET_EXE} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`
  );
}

main().catch((err) => {
  console.error('[Release] Failed to publish Windows installer:', err.message);
  process.exit(1);
});
