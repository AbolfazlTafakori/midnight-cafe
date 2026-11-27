/**
 * Electron Main Process for Midnight Cafe (کافه نیمه‌شب)
 *
 * - Enforces single-instance lock cleanly
 * - Launches embedded Express API + static frontend on free ephemeral 127.0.0.1 port
 * - Persists Windows-safe player database inside app.getPath('userData') (%APPDATA%\Midnight Cafe\data)
 * - Smooth obsidian ready-to-show reveal with zero white flash
 * - Graceful HTTP server shutdown preventing zombie node/electron processes
 */

import { app, BrowserWindow, Menu, shell } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startCafeServer } from './backend-src/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow = null;
let serverHandle = null;
let isQuitting = false;

const gotSingleInstanceLock = app.requestSingleInstanceLock();
if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function getStaticFrontendDir() {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, 'frontend-dist');
  }
  return path.resolve(__dirname, '../frontend/dist');
}

function getWindowIconPath() {
  return path.join(__dirname, 'build', 'icon.ico');
}

async function createWindow() {
  const userDataDir = path.join(app.getPath('userData'), 'data');
  const staticDir = getStaticFrontendDir();

  serverHandle = await startCafeServer({
    port: 0, // Dynamic free ephemeral port on 127.0.0.1 — never conflicts with ports on user PC
    host: '127.0.0.1',
    dataDir: userDataDir,
    staticDir
  });

  const localOrigin = new URL(serverHandle.url).origin;

  Menu.setApplicationMenu(null);

  mainWindow = new BrowserWindow({
    width: 1366,
    height: 820,
    minWidth: 1024,
    minHeight: 680,
    title: 'کافه نیمه‌شب',
    backgroundColor: '#090D16',
    autoHideMenuBar: true,
    show: false,
    icon: getWindowIconPath(),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  // Prevent arbitrary external navigation hijacking inside Electron window
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      if (!url.startsWith(localOrigin)) {
        shell.openExternal(url).catch(() => {});
      }
    }
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, targetUrl) => {
    if (!targetUrl.startsWith(localOrigin)) {
      event.preventDefault();
    }
  });

  mainWindow.once('ready-to-show', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    mainWindow.show();
    mainWindow.focus();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  await mainWindow.loadURL(serverHandle.url);
}

app.whenReady().then(() => {
  if (!gotSingleInstanceLock) return;
  createWindow().catch((err) => {
    console.error('[Desktop] Failed to boot Midnight Cafe:', err);
    app.quit();
  });
});

app.on('before-quit', async (event) => {
  if (isQuitting) return;
  if (serverHandle) {
    event.preventDefault();
    isQuitting = true;
    try {
      await serverHandle.close();
    } catch {
      // Ignore close race errors
    } finally {
      serverHandle = null;
      app.quit();
    }
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
