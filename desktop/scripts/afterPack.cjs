/**
 * Embeds Midnight Cafe icon & Windows PE version metadata into Midnight Cafe.exe
 * using standalone rcedit-x64.exe (avoids winCodeSign macOS symlink extraction on Windows).
 */

const path = require('node:path');
const fs = require('node:fs');

exports.default = async function afterPack(context) {
  if (context.electronPlatformName !== 'win32') return;

  const { rcedit } = await import('rcedit');
  const productFilename = context.packager.appInfo.productFilename;
  const exePath = path.join(context.appOutDir, `${productFilename}.exe`);
  const iconPath = path.resolve(__dirname, '../build/icon.ico');

  if (!fs.existsSync(exePath)) {
    throw new Error(`[afterPack] Executable not found: ${exePath}`);
  }
  if (!fs.existsSync(iconPath)) {
    throw new Error(`[afterPack] Icon not found: ${iconPath}`);
  }

  console.log(`[afterPack] Embedding custom Midnight Cafe icon & version info into ${path.basename(exePath)}...`);
  await rcedit(exePath, {
    icon: iconPath,
    'file-version': '7.0.0',
    'product-version': '7.0.0',
    'version-string': {
      CompanyName: 'Midnight Cafe Studio',
      FileDescription: 'کافه نیمه‌شب (Midnight Cafe) — بازی دنج باریستای شبانه',
      ProductName: 'Midnight Cafe',
      InternalName: 'MidnightCafe',
      LegalCopyright: 'Copyright © 2026 Midnight Cafe Studio'
    }
  });
  console.log('[afterPack] Embedded EXE icon and PE metadata cleanly.');
};
