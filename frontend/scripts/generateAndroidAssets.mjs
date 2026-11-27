/**
 * Branded Android Launcher Icons, Splash Screens & Manifest Configurator
 * Re-uses the shared pure-Node supersampled renderer from desktop/scripts/cafeBrandRenderer.mjs
 * so Midnight Cafe (کافه نیمه‌شب) shows custom dark-obsidian + golden steaming cup branding
 * instead of default Capacitor assets.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  encodePng,
  renderSupersampledIcon,
  renderSplashPng,
  drawCoffeeEmblem
} from '../../desktop/scripts/cafeBrandRenderer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, '..');
const ANDROID_MAIN_DIR = path.join(FRONTEND_DIR, 'android', 'app', 'src', 'main');
const RES_DIR = path.join(ANDROID_MAIN_DIR, 'res');

function maskCircleRgba(size, srcRgba) {
  const out = new Uint8ClampedArray(srcRgba.length);
  const cx = (size - 1) / 2;
  const cy = (size - 1) / 2;
  const r = size * 0.47;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const dist = Math.hypot(x - cx, y - cy);
      const edge = Math.max(0, Math.min(1, r + 0.8 - dist));
      out[i] = srcRgba[i];
      out[i + 1] = srcRgba[i + 1];
      out[i + 2] = srcRgba[i + 2];
      out[i + 3] = Math.round(srcRgba[i + 3] * edge);
    }
  }
  return out;
}

function renderAdaptiveForegroundPng(size) {
  // Adaptive foreground fits emblem within safe 66% inner zone cleanly
  const ss = size <= 162 ? 2 : 1;
  const w = size * ss;
  const h = size * ss;
  const hi = new Uint8ClampedArray(w * h * 4);
  drawCoffeeEmblem(hi, w, h, w / 2, h / 2, w * 0.30, { drawBadge: false });

  if (ss === 1) return encodePng(size, size, hi);

  const out = new Uint8ClampedArray(size * size * 4);
  const inv = 1 / (ss * ss);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const i = ((y * ss + sy) * w + (x * ss + sx)) * 4;
          r += hi[i];
          g += hi[i + 1];
          b += hi[i + 2];
          a += hi[i + 3];
        }
      }
      const oi = (y * size + x) * 4;
      out[oi] = Math.round(r * inv);
      out[oi + 1] = Math.round(g * inv);
      out[oi + 2] = Math.round(b * inv);
      out[oi + 3] = Math.round(a * inv);
    }
  }
  return encodePng(size, size, out);
}

async function main() {
  try {
    await fs.access(ANDROID_MAIN_DIR);
  } catch {
    throw new Error(`Android project not initialized yet at ${ANDROID_MAIN_DIR}`);
  }

  // 1. Mipmap adaptive launcher icons
  const mipmaps = [
    { dir: 'mipmap-mdpi', iconSize: 48, fgSize: 108 },
    { dir: 'mipmap-hdpi', iconSize: 72, fgSize: 162 },
    { dir: 'mipmap-xhdpi', iconSize: 96, fgSize: 216 },
    { dir: 'mipmap-xxhdpi', iconSize: 144, fgSize: 324 },
    { dir: 'mipmap-xxxhdpi', iconSize: 192, fgSize: 432 }
  ];

  for (const m of mipmaps) {
    const targetDir = path.join(RES_DIR, m.dir);
    await fs.mkdir(targetDir, { recursive: true });
    const squareRgba = renderSupersampledIcon(m.iconSize, { drawBadge: true });
    const roundRgba = maskCircleRgba(m.iconSize, squareRgba);
    await fs.writeFile(path.join(targetDir, 'ic_launcher.png'), encodePng(m.iconSize, m.iconSize, squareRgba));
    await fs.writeFile(path.join(targetDir, 'ic_launcher_round.png'), encodePng(m.iconSize, m.iconSize, roundRgba));
    await fs.writeFile(path.join(targetDir, 'ic_launcher_foreground.png'), renderAdaptiveForegroundPng(m.fgSize));
  }

  // 2. Dark obsidian adaptive background color
  const valuesDir = path.join(RES_DIR, 'values');
  await fs.mkdir(valuesDir, { recursive: true });
  await fs.writeFile(
    path.join(valuesDir, 'ic_launcher_background.xml'),
    `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#090D16</color>\n</resources>\n`,
    'utf8'
  );

  // 3. Persian app_name & activity title
  const stringsPath = path.join(valuesDir, 'strings.xml');
  const stringsXml = `<?xml version='1.0' encoding='utf-8'?>
<resources>
    <string name="app_name">کافه نیمه‌شب</string>
    <string name="title_activity_main">کافه نیمه‌شب</string>
    <string name="package_name">com.midnightcafe.game</string>
    <string name="custom_url_scheme">com.midnightcafe.game</string>
</resources>
`;
  await fs.writeFile(stringsPath, stringsXml, 'utf8');

  // 4. Splash screens across standard & orientation buckets
  const splashTargets = [
    { dir: 'drawable', w: 480, h: 480, dark: true },
    { dir: 'drawable-port-mdpi', w: 320, h: 480, dark: true },
    { dir: 'drawable-port-hdpi', w: 480, h: 800, dark: true },
    { dir: 'drawable-port-xhdpi', w: 720, h: 1280, dark: true },
    { dir: 'drawable-port-xxhdpi', w: 960, h: 1600, dark: true },
    { dir: 'drawable-port-xxxhdpi', w: 1280, h: 1920, dark: true },
    { dir: 'drawable-land-mdpi', w: 480, h: 320, dark: true },
    { dir: 'drawable-land-hdpi', w: 800, h: 480, dark: true },
    { dir: 'drawable-land-xhdpi', w: 1280, h: 720, dark: true },
    { dir: 'drawable-land-xxhdpi', w: 1600, h: 960, dark: true },
    { dir: 'drawable-land-xxxhdpi', w: 1920, h: 1280, dark: true },
    { dir: 'drawable-night', w: 480, h: 480, dark: true }
  ];

  for (const s of splashTargets) {
    const dirPath = path.join(RES_DIR, s.dir);
    try {
      const entries = await fs.readdir(dirPath);
      if (entries.some((f) => f.startsWith('splash'))) {
        await fs.writeFile(path.join(dirPath, 'splash.png'), renderSplashPng(s.w, s.h, s.dark));
      } else if (s.dir === 'drawable') {
        await fs.writeFile(path.join(dirPath, 'splash.png'), renderSplashPng(s.w, s.h, s.dark));
      }
    } catch {
      if (s.dir === 'drawable') {
        await fs.mkdir(dirPath, { recursive: true });
        await fs.writeFile(path.join(dirPath, 'splash.png'), renderSplashPng(s.w, s.h, s.dark));
      }
    }
  }

  // 5. Patch AndroidManifest.xml cleanly for RTL + rotation configChanges
  const manifestPath = path.join(ANDROID_MAIN_DIR, 'AndroidManifest.xml');
  let manifest = await fs.readFile(manifestPath, 'utf8');
  if (!manifest.includes('android:supportsRtl="true"')) {
    manifest = manifest.replace('<application', '<application\n        android:supportsRtl="true"');
  }
  const desiredConfigChanges = 'orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation';
  if (/android:configChanges="[^"]*"/.test(manifest)) {
    manifest = manifest.replace(/android:configChanges="[^"]*"/, `android:configChanges="${desiredConfigChanges}"`);
  }
  await fs.writeFile(manifestPath, manifest, 'utf8');

  console.log('[Android Assets] Branded Midnight Cafe icons, dark obsidian splash screens & RTL manifest updated.');
}

main().catch((err) => {
  console.error('[Android Assets] Failed:', err.message);
  process.exit(1);
});
