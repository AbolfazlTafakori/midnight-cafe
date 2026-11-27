/**
 * Generates Windows Packaging Assets (ICO + NSIS BMPs + Installer Include) into desktop/build/
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  encodeIco,
  encodePng,
  renderSupersampledIcon,
  renderNsisSidebar,
  renderNsisHeader
} from './cafeBrandRenderer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BUILD_DIR = path.resolve(__dirname, '../build');

const INSTALLER_NSH = `; Midnight Cafe Custom NSIS Wizard Script
!macro customHeader
  ; Midnight Cafe Installer Customization
!macroend

!macro customInstall
  ; Preserve player AppData save files across upgrades cleanly
  CreateDirectory "$APPDATA\\Midnight Cafe\\data"
!macroend
`;

async function main() {
  await fs.mkdir(BUILD_DIR, { recursive: true });

  const sizes = [256, 128, 64, 48, 32, 16];
  const frames = sizes.map((size) => ({
    size,
    rgba: renderSupersampledIcon(size, { drawBadge: true })
  }));

  const icoBuf = encodeIco(frames);
  await fs.writeFile(path.join(BUILD_DIR, 'icon.ico'), icoBuf);

  const icon512Rgba = renderSupersampledIcon(512, { drawBadge: true });
  const png512Buf = encodePng(512, 512, icon512Rgba);
  await fs.writeFile(path.join(BUILD_DIR, 'icon.png'), png512Buf);

  const sidebarBmp = renderNsisSidebar();
  await fs.writeFile(path.join(BUILD_DIR, 'installerSidebar.bmp'), sidebarBmp);

  const headerBmp = renderNsisHeader();
  await fs.writeFile(path.join(BUILD_DIR, 'installerHeader.bmp'), headerBmp);

  await fs.writeFile(path.join(BUILD_DIR, 'installer.nsh'), INSTALLER_NSH, 'utf8');

  console.log('[Desktop Assets] Generated Midnight Cafe packaging assets in desktop/build/:');
  console.log(`  - icon.ico (${(icoBuf.length / 1024).toFixed(1)} KB)`);
  console.log(`  - icon.png (${(png512Buf.length / 1024).toFixed(1)} KB)`);
  console.log(`  - installerSidebar.bmp (${(sidebarBmp.length / 1024).toFixed(1)} KB)`);
  console.log(`  - installerHeader.bmp (${(headerBmp.length / 1024).toFixed(1)} KB)`);
  console.log('  - installer.nsh');
}

main().catch((err) => {
  console.error('Failed to generate desktop packaging assets:', err);
  process.exit(1);
});
