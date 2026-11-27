/**
 * Offline Persistent Storage Adapter for Midnight Cafe (کافه نیمه‌شب)
 *
 * Mirrors the exact schema, auto-migration & serialized write queue of StorageService
 * using @capacitor/preferences (native Android SharedPreferences) + localStorage fallback.
 */

import { DEFAULT_DATABASE_STATE, migrateState } from '../../../backend/src/services/stateMigration.js';

const STORAGE_KEY = 'midnight_cafe_offline_db_v1';

async function getCapacitorPreferences() {
  if (typeof window === 'undefined') return null;
  try {
    const mod = await import('@capacitor/preferences');
    return mod?.Preferences || null;
  } catch {
    return null;
  }
}

export class OfflineStorage {
  constructor({ storageKey = STORAGE_KEY, customDriver = null } = {}) {
    this.storageKey = storageKey;
    this.customDriver = customDriver;
    this.memoryFallback = new Map();
    this.writeQueue = Promise.resolve();
    this.isInitialized = false;
    this.cachedData = null;
  }

  readLocalRaw() {
    if (this.customDriver?.getItem) {
      return this.customDriver.getItem(this.storageKey);
    }
    try {
      if (typeof globalThis.localStorage !== 'undefined') {
        return globalThis.localStorage.getItem(this.storageKey);
      }
    } catch {
      // Ignore WebView localStorage access restrictions
    }
    return this.memoryFallback.get(this.storageKey) ?? null;
  }

  writeLocalRaw(jsonStr) {
    if (this.customDriver?.setItem) {
      this.customDriver.setItem(this.storageKey, jsonStr);
      return;
    }
    try {
      if (typeof globalThis.localStorage !== 'undefined') {
        globalThis.localStorage.setItem(this.storageKey, jsonStr);
      }
    } catch {
      // Ignore quota / incognito storage restrictions
    }
    this.memoryFallback.set(this.storageKey, jsonStr);
  }

  async readRawSerialized() {
    const prefs = await getCapacitorPreferences();
    if (prefs && !this.customDriver) {
      try {
        const res = await prefs.get({ key: this.storageKey });
        if (res?.value) {
          this.writeLocalRaw(res.value);
          return res.value;
        }
      } catch {
        // Fallback to localStorage below
      }
    }
    return this.readLocalRaw();
  }

  async writeRawSerialized(jsonStr) {
    this.writeLocalRaw(jsonStr);
    const prefs = await getCapacitorPreferences();
    if (prefs && !this.customDriver) {
      try {
        await prefs.set({ key: this.storageKey, value: jsonStr });
      } catch {
        // Non-fatal fallback; localStorage/memory already holds updated JSON
      }
    }
  }

  migrateState(state) {
    return migrateState(state);
  }

  async init() {
    try {
      const raw = await this.readRawSerialized();
      if (raw) {
        const parsed = JSON.parse(raw);
        const { migrated, modified } = this.migrateState(parsed);
        if (modified) {
          await this.directWrite(migrated);
        } else {
          this.cachedData = migrated;
        }
        this.isInitialized = true;
        return this.cachedData;
      }
    } catch {
      // Corrupted or unreadable state -> recreate clean defaults safely
    }

    const defaultState = JSON.parse(JSON.stringify(DEFAULT_DATABASE_STATE));
    await this.directWrite(defaultState);
    this.isInitialized = true;
    return this.cachedData;
  }

  async directWrite(data) {
    const jsonStr = JSON.stringify(data);
    await this.writeRawSerialized(jsonStr);
    this.cachedData = JSON.parse(jsonStr);
    return this.cachedData;
  }

  async getDb() {
    if (!this.isInitialized || !this.cachedData) {
      return this.init();
    }
    return this.cachedData;
  }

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

  async importState(rawPayload) {
    const cloned = JSON.parse(JSON.stringify(rawPayload));
    const { migrated } = this.migrateState(cloned);
    return this.updateDb(() => migrated);
  }
}

export const offlineStorage = new OfflineStorage();
export default offlineStorage;
