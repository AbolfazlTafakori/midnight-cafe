/**
 * End-to-End Android Offline Build & APK Publisher for Midnight Cafe (کافه نیمه‌شب)
 *
 * Steps:
 * 1. Runs Vite offline build (`VITE_OFFLINE_ENGINE=true vite build`).
 * 2. Initializes `android/` if missing via `npx cap add android`.
 * 3. Runs `npx cap sync android` and stamps Midnight Cafe icons/splash/RTL manifest.
 * 4. Discovers local JDK 17+ and Android SDK (`ANDROID_HOME` / `%LOCALAPPDATA%\Android\Sdk`):
 *    - If both are present & compatible: runs Gradle `assembleDebug` (or signed release)
 *      and copies APK cleanly to `/release/android/Midnight-Cafe.apk`.
 *    - Otherwise prints an unmistakable prerequisite report explaining exact missing tool
 *      while leaving `/frontend/android` 100% synced and CI-ready.
 */

import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(FRONTEND_DIR, '..');
const ANDROID_DIR = path.join(FRONTEND_DIR, 'android');
const RELEASE_DIR = path.join(REPO_ROOT, 'release', 'android');
const RELEASE_APK = path.join(RELEASE_DIR, 'Midnight-Cafe.apk');

function runSync(cmd, args, cwd, extraEnv = {}) {
  const isWin = process.platform === 'win32';
  const result = isWin
    ? spawnSync('cmd.exe', ['/d', '/s', '/c', [cmd, ...args].join(' ')], {
        cwd,
        env: { ...process.env, ...extraEnv },
        stdio: 'inherit'
      })
    : spawnSync(cmd, args, {
        cwd,
        env: { ...process.env, ...extraEnv },
        stdio: 'inherit'
      });
  if (result.status !== 0) {
    throw new Error(`Command "${cmd} ${args.join(' ')}" exited with status ${result.status}`);
  }
}

function getJavaMajorVersion(javaExe) {
  try {
    const out = execFileSync(javaExe, ['-version'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return out;
  } catch (err) {
    const stderr = err?.stderr?.toString?.() || '';
    const stdout = err?.stdout?.toString?.() || '';
    const combined = `${stdout}\n${stderr}`;
    const match = combined.match(/version "([^"]+)"/);
    if (!match) return { raw: combined, major: 0 };
    const ver = match[1];
    const major = ver.startsWith('1.') ? parseInt(ver.split('.')[1], 10) : parseInt(ver.split('.')[0], 10);
    return { raw: ver, major };
  }
}

function parseJavaVersionInfo(javaExe) {
  const res = spawnSync(javaExe, ['-version'], { encoding: 'utf8' });
  const text = `${res.stdout || ''}\n${res.stderr || ''}`;
  const match = text.match(/version "([^"]+)"/);
  if (!match) return { version: '', major: 0 };
  const ver = match[1];
  const major = ver.startsWith('1.') ? parseInt(ver.split('.')[1], 10) : parseInt(ver.split('.')[0], 10);
  return { version: ver, major };
}

function detectJavaHome() {
  const candidates = [];
  if (process.env.JAVA_HOME) candidates.push(process.env.JAVA_HOME);

  if (process.platform === 'win32') {
    const pf = process.env.ProgramFiles || 'C:\\Program Files';
    const local = process.env.LOCALAPPDATA || '';
    const userHome = process.env.USERPROFILE || '';
    candidates.push(
      path.join(pf, 'Android', 'Android Studio', 'jbr'),
      path.join(pf, 'Eclipse Adoptium'),
      path.join(pf, 'Java'),
      path.join(pf, 'Microsoft'),
      path.join(local, 'Programs', 'Android Studio', 'jbr'),
      path.join(userHome, '.jdks')
    );
  }

  const jdks = [];
  for (const base of candidates) {
    if (!base || !fsSync.existsSync(base)) continue;
    const directJava = path.join(base, 'bin', process.platform === 'win32' ? 'java.exe' : 'java');
    if (fsSync.existsSync(directJava)) {
      const info = parseJavaVersionInfo(directJava);
      jdks.push({ home: base, ...info });
    } else {
      try {
        for (const sub of fsSync.readdirSync(base)) {
          const subHome = path.join(base, sub);
          const subJava = path.join(subHome, 'bin', process.platform === 'win32' ? 'java.exe' : 'java');
          if (fsSync.existsSync(subJava)) {
            const info = parseJavaVersionInfo(subJava);
            jdks.push({ home: subHome, ...info });
          }
        }
      } catch {
        // ignore unreadable directories
      }
    }
  }

  // Prefer JDK 17 or 21 first (highest Gradle compatibility), then any >= 17
  const eligible = jdks.filter((j) => j.major >= 17);
  eligible.sort((a, b) => {
    const score = (m) => (m === 21 ? 3 : m === 17 ? 2 : m <= 24 ? 1 : 0);
    return score(b.major) - score(a.major);
  });
  return eligible[0] || null;
}

function detectAndroidSdk() {
  const candidates = [
    process.env.ANDROID_HOME,
    process.env.ANDROID_SDK_ROOT,
    process.platform === 'win32' && process.env.LOCALAPPDATA
      ? path.join(process.env.LOCALAPPDATA, 'Android', 'Sdk')
      : null,
    process.env.HOME ? path.join(process.env.HOME, 'Android', 'Sdk') : null
  ].filter(Boolean);

  for (const dir of candidates) {
    if (fsSync.existsSync(path.join(dir, 'platforms')) && fsSync.existsSync(path.join(dir, 'build-tools'))) {
      return dir;
    }
  }
  return null;
}

async function main() {
  console.log('[Android Build] 1/4 Building offline frontend bundle (VITE_OFFLINE_ENGINE=true)...');
  runSync('npm', ['run', 'build'], FRONTEND_DIR, { VITE_OFFLINE_ENGINE: 'true' });

  if (!fsSync.existsSync(ANDROID_DIR)) {
    console.log('[Android Build] 2/4 Adding Capacitor Android native project...');
    runSync('npx', ['cap', 'add', 'android'], FRONTEND_DIR);
  } else {
    console.log('[Android Build] 2/4 Using existing frontend/android project...');
  }

  console.log('[Android Build] 3/4 Syncing Capacitor plugins & Midnight Cafe branded Android assets...');
  runSync('npx', ['cap', 'sync', 'android'], FRONTEND_DIR);
  runSync('node', ['scripts/generateAndroidAssets.mjs'], FRONTEND_DIR);

  const jdk = detectJavaHome();
  const sdk = detectAndroidSdk();

  console.log('[Android Build] 4/4 Toolchain inspection:');
  console.log(`  - JDK 17+   : ${jdk ? `${jdk.home} (Java ${jdk.version})` : 'NOT FOUND (requires JDK 17–21)'}`);
  console.log(`  - Android SDK: ${sdk ? sdk : 'NOT FOUND (requires Android SDK platforms + build-tools)'}`);

  if (!jdk || !sdk) {
    console.warn('\n[Android Build] Skipping local Gradle APK compilation because JDK 17+ or Android SDK is missing.');
    console.warn('[Android Build] frontend/android is 100% synced & branded and ready for .github/workflows/build-release.yml.');
    return;
  }

  // Write local.properties so Gradle always finds Android SDK cleanly
  const sdkEscaped = sdk.replace(/\\/g, '\\\\');
  await fs.writeFile(path.join(ANDROID_DIR, 'local.properties'), `sdk.dir=${sdkEscaped}\n`, 'utf8');

  const gradlew = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
  const androidEnv = {
    JAVA_HOME: jdk.home,
    ANDROID_HOME: sdk,
    ANDROID_SDK_ROOT: sdk,
    PATH: `${path.join(jdk.home, 'bin')}${path.delimiter}${process.env.PATH || ''}`
  };

  console.log(`[Android Build] Running Gradle assembleDebug with Java ${jdk.version}...`);
  try {
    runSync(gradlew, ['assembleDebug', '--no-daemon'], ANDROID_DIR, androidEnv);
  } catch (err) {
    if (jdk.major >= 25) {
      console.error(
        `\n[Android Build] Detected JDK ${jdk.version}. Gradle 8.x/AGP requires JDK 17 or JDK 21 (JDK 25+ bytecode is too new for Gradle Groovy compiler).`
      );
      console.error(
        '[Android Build] Install Eclipse Temurin JDK 17 or 21, or run GitHub Actions (.github/workflows/build-release.yml).'
      );
      process.exitCode = 1;
      return;
    }
    throw err;
  }

  const builtApk = path.join(ANDROID_DIR, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
  await fs.access(builtApk);
  await fs.mkdir(RELEASE_DIR, { recursive: true });
  await fs.copyFile(builtApk, RELEASE_APK);
  const stat = await fs.stat(RELEASE_APK);
  console.log(`[Release] Published Android APK -> ${RELEASE_APK} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);
}

main().catch((err) => {
  console.error('[Android Build] Error:', err.message);
  process.exit(1);
});
