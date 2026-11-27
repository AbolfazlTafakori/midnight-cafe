/**
 * Windows-Safe Serialized Storage Service for Midnight Cafe (کافه نیمه‌شب)
 *
 * Rules:
 * 1. ZERO fs.rename (causes Windows EPERM collisions).
 * 2. Writes are strictly serialized via an in-memory Promise queue.
 * 3. Direct writes with exponential backoff retry on EPERM, EBUSY, EACCES.
 * 4. Resilient directory auto-creation and safe default migration for existing db.json.
 * 5. Configurable data directory via MIDNIGHT_CAFE_DATA_DIR or setDataDir() for Electron AppData.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_DATABASE_STATE, migrateState } from './stateMigration.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_DB_DIR = path.resolve(__dirname, '../../data');

function resolveDefaultDbPath() {
  const configuredDir = process.env.MIDNIGHT_CAFE_DATA_DIR?.trim();
  const baseDir = configuredDir ? path.resolve(configuredDir) : DEFAULT_DB_DIR;
  return path.resolve(baseDir, 'db.json');
}

export { DEFAULT_DATABASE_STATE };

class StorageService {
  constructor(dbPath = resolveDefaultDbPath()) {
    this.dbPath = path.resolve(dbPath);
    this.dbDir = path.dirname(this.dbPath);
    this.writeQueue = Promise.resolve();
    this.isInitialized = false;
    this.cachedData = null;
  }

  /**
   * Reconfigure storage directory dynamically (used by Electron desktop packager)
   */
  setDataDir(dirPath) {
    if (!dirPath || typeof dirPath !== 'string') return;
    const resolvedDir = path.resolve(dirPath);
    const nextDbPath = path.join(resolvedDir, 'db.json');
    if (this.dbPath === nextDbPath) return;
    this.dbDir = resolvedDir;
    this.dbPath = nextDbPath;
    this.isInitialized = false;
    this.cachedData = null;
  }

  async sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  migrateState(state) {
    return migrateState(state);
  }

  /**
   * Initialize directory, load and safely migrate db.json
   */
  async init() {
    await fs.mkdir(this.dbDir, { recursive: true });

    try {
      const raw = await fs.readFile(this.dbPath, 'utf8');
      const parsed = JSON.parse(raw);
      const { migrated, modified } = this.migrateState(parsed);

      if (modified) {
        await this.directWrite(migrated);
      }
      this.cachedData = migrated;
      this.isInitialized = true;
      return this.cachedData;
    } catch {
      // File missing, empty or corrupted -> initialize with defaults
    }

    const defaultState = JSON.parse(JSON.stringify(DEFAULT_DATABASE_STATE));
    await this.directWrite(defaultState);
    this.cachedData = defaultState;
    this.isInitialized = true;
    return this.cachedData;
  }

  /**
   * Direct file write with exponential backoff on transient Windows file lock codes
   */
  async directWrite(data) {
    const jsonStr = JSON.stringify(data, null, 2);
    const retryDelays = [50, 100, 200, 400, 800];
    const transientErrors = new Set(['EPERM', 'EBUSY', 'EACCES']);

    for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
      try {
        await fs.writeFile(this.dbPath, jsonStr, 'utf8');
        this.cachedData = JSON.parse(jsonStr);
        return this.cachedData;
      } catch (err) {
        const isTransient = transientErrors.has(err.code);
        if (attempt < retryDelays.length && isTransient) {
          const delay = retryDelays[attempt];
          await this.sleep(delay);
          continue;
        }
        throw err;
      }
    }
  }

  /**
   * Get current database state
   */
  async getDb() {
    if (!this.isInitialized) {
      await this.init();
    }
    try {
      const raw = await fs.readFile(this.dbPath, 'utf8');
      const parsed = JSON.parse(raw);
      const { migrated, modified } = this.migrateState(parsed);
      if (modified) {
        await this.directWrite(migrated);
      }
      this.cachedData = migrated;
      return migrated;
    } catch {
      return this.init();
    }
  }

  /**
   * Enqueue a serialized update or write to disk
   */
  async updateDb(updaterFn) {
    if (!this.isInitialized) {
      await this.init();
    }

    const result = new Promise((resolve, reject) => {
      this.writeQueue = this.writeQueue
        .then(async () => {
          const current = await this.getDb();
          const draft = JSON.parse(JSON.stringify(current));
          const updated = await updaterFn(draft);
          const finalState = updated || draft;
          if (finalState?.playerProfile) {
            const rawRep = Number(finalState.playerProfile.reputation);
            finalState.playerProfile.reputation = Number.isFinite(rawRep)
              ? Math.max(0, Math.min(100, Math.round(rawRep)))
              : 100;
          }
          await this.directWrite(finalState);
          resolve(finalState);
        })
        .catch(reject);
    });

    return result;
  }

  async saveDb(data) {
    return this.updateDb(() => data);
  }

  async resetDb() {
    return this.updateDb(() => JSON.parse(JSON.stringify(DEFAULT_DATABASE_STATE)));
  }

  /**
   * Import & sanitize an external backup save safely through migrateState + updateDb
   */
  async importState(rawPayload) {
    const cloned = JSON.parse(JSON.stringify(rawPayload));
    const { migrated } = this.migrateState(cloned);
    return this.updateDb(() => migrated);
  }
}

export const storageService = new StorageService();
export { StorageService };
