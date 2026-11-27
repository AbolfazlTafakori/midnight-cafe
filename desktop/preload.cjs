/**
 * Hardened CommonJS Preload Script for Midnight Cafe Desktop Edition (sandbox-safe)
 */

const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('midnightCafeDesktop', {
  isDesktop: true,
  platform: process.platform
});
