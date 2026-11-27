/**
 * Pure Platform-Agnostic State Schema & Safe Migration for Midnight Cafe (کافه نیمه‌شب)
 *
 * Shared by BOTH Node StorageService (Windows .exe / Web server)
 * and Capacitor/Browser OfflineStorage (standalone Android .apk).
 * Zero Node built-ins (no fs, path, url, process).
 */

import { CHARACTER_IDS } from '../data/characters/index.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { RECIPES } from '../data/recipes.js';
import { UPGRADES } from '../data/upgrades.js';
import { WELCOME_GIFTS } from '../data/gifts.js';

export const CANONICAL_LEVEL_RANKS = [
  { level: 1, minXp: 0, titleFa: 'کارآموز کافه' },
  { level: 2, minXp: 150, titleFa: 'باریستای تازه‌کار' },
  { level: 3, minXp: 380, titleFa: 'باریستای نیمه‌شب' },
  { level: 4, minXp: 700, titleFa: 'استاد لاته و عطر' },
  { level: 5, minXp: 1100, titleFa: 'طراح طعم‌های اصیل' },
  { level: 6, minXp: 1600, titleFa: 'کیمیاگر قهوه و دمنوش' },
  { level: 7, minXp: 2200, titleFa: 'باریستای ارشد شبستان' },
  { level: 8, minXp: 2900, titleFa: 'استاد اعظم پیشخوان' },
  { level: 9, minXp: 3700, titleFa: 'معمار شب‌های دنج' },
  { level: 10, minXp: 4600, titleFa: 'ساحر طعم‌های زعفرانی' },
  { level: 11, minXp: 5600, titleFa: 'نگهبان چراغ‌های کیوسک' },
  { level: 12, minXp: 6800, titleFa: 'قهرمان کوچه نیمه‌شب' },
  { level: 13, minXp: 8200, titleFa: 'رقیب‌شکن قهوه‌های زنجیره‌ای' },
  { level: 14, minXp: 9800, titleFa: 'همنشین افسانه‌ای بی‌خواب‌ها' },
  { level: 15, minXp: 11600, titleFa: 'اسطوره و مالک کافه نیمه‌شب' }
];

export function computeRankForXp(xp) {
  let rank = CANONICAL_LEVEL_RANKS[0];
  for (const r of CANONICAL_LEVEL_RANKS) {
    if (xp >= r.minXp) rank = r;
  }
  return rank;
}

export const DEFAULT_NIGHT_STARS = Object.fromEntries(
  Array.from({ length: 30 }, (_, idx) => [String(idx + 1), 0])
);

export const DEFAULT_CUSTOMER_BONDS = Object.fromEntries(
  CHARACTER_IDS.map((charId) => [charId, { points: 0, level: 1 }])
);

export const DEFAULT_DATABASE_STATE = {
  playerProfile: {
    baristaName: 'باریستای نیمه‌شب',
    coins: 0,
    totalLifetimeCoins: 0,
    totalServed: 0,
    perfectStreak: 0,
    bestStreak: 0,
    highestNight: 1,
    reputation: 100,
    unlockedUpgrades: [],
    equippedUpgrades: [],
    introSeen: false,
    seenStoryMilestones: [],
    ownedCafeDeed: false,
    metCharacters: [],
    giftedCharacters: {},
    characterVisits: {},
    characterOrderMemory: {},
    diaryEntries: [],
    lifeMilestonesClaimed: [],
    // V7.0 Gold Master Progression & Achievements Fields
    unlockedAchievements: [],
    servedRecipeIds: [],
    successfulChats: 0,
    totalPerfectServes: 0,
    endlessBestStreak: 0,
    endlessBestCoins: 0,
    // 2.0 Progression Fields
    xp: 0,
    level: 1,
    rankTitle: 'کارآموز کافه',
    unlockedNight: 1,
    nightStars: { ...DEFAULT_NIGHT_STARS },
    customerBonds: { ...DEFAULT_CUSTOMER_BONDS }
  },
  shiftHistory: [],
  leaderboard: []
};

/**
 * Migrate and sanitize persisted save state without losing existing progress
 */
export function migrateState(state) {
  let modified = false;
  const defaults = JSON.parse(JSON.stringify(DEFAULT_DATABASE_STATE));

  if (!state || typeof state !== 'object') {
    return { migrated: defaults, modified: true };
  }

  if (!state.playerProfile || typeof state.playerProfile !== 'object') {
    state.playerProfile = defaults.playerProfile;
    modified = true;
  } else {
    const p = state.playerProfile;
    const defP = defaults.playerProfile;

    if (!Array.isArray(p.unlockedUpgrades)) {
      p.unlockedUpgrades = [];
      modified = true;
    } else {
      const cleanUnlocked = [...new Set(p.unlockedUpgrades.filter((id) => Boolean(UPGRADES[id])))];
      if (cleanUnlocked.length !== p.unlockedUpgrades.length) {
        p.unlockedUpgrades = cleanUnlocked;
        modified = true;
      }
    }
    if (!Array.isArray(p.equippedUpgrades)) {
      p.equippedUpgrades = [...p.unlockedUpgrades];
      modified = true;
    } else {
      const ownedSet = new Set(p.unlockedUpgrades);
      const filtered = [...new Set(p.equippedUpgrades.filter((id) => ownedSet.has(id)))];
      if (filtered.length !== p.equippedUpgrades.length) {
        p.equippedUpgrades = filtered;
        modified = true;
      }
    }

    const validCharacterSet = new Set(CHARACTER_IDS);
    if (!Array.isArray(p.metCharacters)) {
      const inferredMet = [];
      if (p.customerBonds && typeof p.customerBonds === 'object') {
        for (const [cid, bondVal] of Object.entries(p.customerBonds)) {
          if (validCharacterSet.has(cid) && ((bondVal?.points || 0) > 0 || (bondVal?.level || 1) > 1)) {
            inferredMet.push(cid);
          }
        }
      }
      p.metCharacters = inferredMet;
      modified = true;
    } else {
      const sanitizedMet = [...new Set(p.metCharacters.filter((cid) => validCharacterSet.has(cid)))];
      if (sanitizedMet.length !== p.metCharacters.length) {
        p.metCharacters = sanitizedMet;
        modified = true;
      }
    }

    if (p.totalPerfectServes === undefined) {
      const memPerfects = p.characterOrderMemory && typeof p.characterOrderMemory === 'object'
        ? Object.values(p.characterOrderMemory).reduce((acc, m) => acc + (Number(m?.totalPerfects) || 0), 0)
        : 0;
      const histPerfects = Array.isArray(state.shiftHistory)
        ? state.shiftHistory.reduce((acc, s) => acc + (Number(s?.perfectCount) || 0), 0)
        : 0;
      p.totalPerfectServes = Math.max(memPerfects, histPerfects);
      modified = true;
    }
    if (!Array.isArray(p.servedRecipeIds)) {
      const inferredRecipes = new Set();
      if (p.characterOrderMemory && typeof p.characterOrderMemory === 'object') {
        for (const m of Object.values(p.characterOrderMemory)) {
          if (Array.isArray(m?.lovedRecipeIds)) {
            for (const rid of m.lovedRecipeIds) {
              if (RECIPES[rid]) inferredRecipes.add(rid);
            }
          }
        }
      }
      p.servedRecipeIds = [...inferredRecipes];
      modified = true;
    }

    for (const [key, val] of Object.entries(defP)) {
      if (p[key] === undefined) {
        p[key] = JSON.parse(JSON.stringify(val));
        modified = true;
      }
    }

    if (!p.giftedCharacters || typeof p.giftedCharacters !== 'object' || Array.isArray(p.giftedCharacters)) {
      p.giftedCharacters = {};
      modified = true;
    } else {
      const cleanGifted = {};
      let giftModified = false;
      for (const [cid, entry] of Object.entries(p.giftedCharacters)) {
        if (
          validCharacterSet.has(cid) &&
          entry &&
          typeof entry === 'object' &&
          !Array.isArray(entry) &&
          WELCOME_GIFTS[entry.giftId]
        ) {
          cleanGifted[cid] = entry;
        } else {
          giftModified = true;
          modified = true;
        }
      }
      if (giftModified) {
        p.giftedCharacters = cleanGifted;
      }
    }
    if (!p.characterVisits || typeof p.characterVisits !== 'object' || Array.isArray(p.characterVisits)) {
      p.characterVisits = {};
      modified = true;
    }
    if (!p.characterOrderMemory || typeof p.characterOrderMemory !== 'object' || Array.isArray(p.characterOrderMemory)) {
      p.characterOrderMemory = {};
      modified = true;
    } else {
      const cleanOrderMem = {};
      for (const [cid, mem] of Object.entries(p.characterOrderMemory)) {
        if (validCharacterSet.has(cid) && mem && typeof mem === 'object' && !Array.isArray(mem)) {
          cleanOrderMem[cid] = {
            lastRecipeId: mem.lastRecipeId && RECIPES[mem.lastRecipeId] ? mem.lastRecipeId : null,
            lovedRecipeIds: Array.isArray(mem.lovedRecipeIds)
              ? [...new Set(mem.lovedRecipeIds.filter((rid) => Boolean(RECIPES[rid])))].slice(-6)
              : [],
            totalPerfects: Number.isFinite(Number(mem.totalPerfects))
              ? Math.max(0, Math.round(Number(mem.totalPerfects)))
              : 0
          };
        } else {
          modified = true;
        }
      }
      p.characterOrderMemory = cleanOrderMem;
    }
    if (!Array.isArray(p.diaryEntries)) {
      p.diaryEntries = [];
      modified = true;
    } else {
      const cleanDiary = p.diaryEntries.filter((e) => e && typeof e === 'object' && !Array.isArray(e));
      if (cleanDiary.length !== p.diaryEntries.length) {
        p.diaryEntries = cleanDiary;
        modified = true;
      }
    }
    if (!Array.isArray(p.lifeMilestonesClaimed)) {
      p.lifeMilestonesClaimed = [];
      modified = true;
    }

    const rawName = typeof p.baristaName === 'string' ? p.baristaName.trim() : '';
    const validName = rawName.length >= 2 && rawName.length <= 24 ? rawName : 'باریستای نیمه‌شب';
    if (p.baristaName !== validName) {
      p.baristaName = validName;
      modified = true;
    }

    for (const numField of ['coins', 'xp', 'totalServed', 'perfectStreak', 'bestStreak', 'successfulChats', 'totalPerfectServes', 'endlessBestStreak', 'endlessBestCoins']) {
      const parsed = Number(p[numField]);
      const cleanVal = Number.isFinite(parsed) ? Math.max(0, Math.round(parsed)) : 0;
      if (p[numField] !== cleanVal) {
        p[numField] = cleanVal;
        modified = true;
      }
    }

    if (!Array.isArray(p.unlockedAchievements)) {
      p.unlockedAchievements = [];
      modified = true;
    } else {
      const cleanAch = [...new Set(p.unlockedAchievements.filter((id) => Boolean(ACHIEVEMENTS[id])))];
      if (cleanAch.length !== p.unlockedAchievements.length) {
        p.unlockedAchievements = cleanAch;
        modified = true;
      }
    }

    if (!Array.isArray(p.servedRecipeIds)) {
      p.servedRecipeIds = [];
      modified = true;
    } else {
      const cleanRecipes = [...new Set(p.servedRecipeIds.filter((id) => Boolean(RECIPES[id])))];
      if (cleanRecipes.length !== p.servedRecipeIds.length) {
        p.servedRecipeIds = cleanRecipes;
        modified = true;
      }
    }

    const rankInfo = computeRankForXp(p.xp);
    if (p.level !== rankInfo.level || p.rankTitle !== rankInfo.titleFa) {
      p.level = rankInfo.level;
      p.rankTitle = rankInfo.titleFa;
      modified = true;
    }

    const historyCoins = Array.isArray(state.shiftHistory)
      ? state.shiftHistory.reduce((acc, s) => acc + (Number(s?.totalCoinsEarned) || 0), 0)
      : 0;
    const inferredLifetime = Math.max(Number(p.totalLifetimeCoins) || 0, Number(p.coins) || 0, historyCoins);
    if (p.totalLifetimeCoins !== inferredLifetime) {
      p.totalLifetimeCoins = inferredLifetime;
      modified = true;
    }

    const parsedRep = Number(p.reputation);
    if (Number.isFinite(parsedRep)) {
      const clampedRep = Math.max(0, Math.min(100, Math.round(parsedRep)));
      if (clampedRep !== p.reputation) {
        p.reputation = clampedRep;
        modified = true;
      }
    } else {
      p.reputation = 100;
      modified = true;
    }

    const parsedUnlocked = Number.isFinite(Number(p.unlockedNight)) ? Math.round(Number(p.unlockedNight)) : 1;
    const parsedHighest = Number.isFinite(Number(p.highestNight)) ? Math.round(Number(p.highestNight)) : 1;
    const maxNight = Math.min(30, Math.max(1, parsedUnlocked, parsedHighest));
    if (p.unlockedNight !== maxNight || p.highestNight !== maxNight) {
      p.unlockedNight = maxNight;
      p.highestNight = maxNight;
      modified = true;
    }

    if (typeof p.introSeen !== 'boolean') {
      p.introSeen = Boolean(p.totalServed > 0 || p.unlockedNight > 1);
      modified = true;
    }
    if (!Array.isArray(p.seenStoryMilestones)) {
      p.seenStoryMilestones = [];
      modified = true;
    }
    if (typeof p.ownedCafeDeed !== 'boolean') {
      p.ownedCafeDeed = Boolean((p.nightStars?.['30'] || 0) >= 1);
      modified = true;
    }

    if (!p.customerBonds || typeof p.customerBonds !== 'object' || Array.isArray(p.customerBonds)) {
      p.customerBonds = defP.customerBonds;
      modified = true;
    } else {
      const cleanBonds = {};
      for (const charId of CHARACTER_IDS) {
        const entry = p.customerBonds[charId];
        if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
          cleanBonds[charId] = { points: 0, level: 1 };
          modified = true;
        } else {
          const pts = Number.isFinite(Number(entry.points)) ? Math.max(0, Math.round(Number(entry.points))) : 0;
          const calcLevel = Math.min(5, Math.max(1, 1 + Math.floor(pts / 2)));
          if (entry.points !== pts || entry.level !== calcLevel) {
            modified = true;
          }
          cleanBonds[charId] = { points: pts, level: calcLevel };
        }
      }
      if (Object.keys(p.customerBonds).length !== CHARACTER_IDS.length) {
        modified = true;
      }
      p.customerBonds = cleanBonds;
    }

    if (!p.nightStars || typeof p.nightStars !== 'object' || Array.isArray(p.nightStars)) {
      p.nightStars = { ...DEFAULT_NIGHT_STARS };
      modified = true;
    } else {
      const cleanStars = {};
      for (let i = 1; i <= 30; i++) {
        const n = String(i);
        const rawStar = Number(p.nightStars[n]);
        const clampedStar = Number.isFinite(rawStar) ? Math.max(0, Math.min(3, Math.round(rawStar))) : 0;
        if (p.nightStars[n] !== clampedStar) {
          modified = true;
        }
        cleanStars[n] = clampedStar;
      }
      if (Object.keys(p.nightStars).length !== 30) {
        modified = true;
      }
      p.nightStars = cleanStars;
    }
  }

  if (!Array.isArray(state.shiftHistory)) {
    state.shiftHistory = [];
    modified = true;
  } else {
    const cleanHistory = state.shiftHistory.filter((sh) => sh && typeof sh === 'object' && !Array.isArray(sh));
    if (cleanHistory.length !== state.shiftHistory.length) {
      state.shiftHistory = cleanHistory;
      modified = true;
    }
    for (const sh of state.shiftHistory) {
      if (sh && typeof sh === 'object' && sh.timeoutCount > 0) {
        const pCount = sh.perfectCount || 0;
        const cCount = sh.closeCount || 0;
        const wCount = sh.wrongCount || 0;
        const tCount = sh.timeoutCount || 0;
        if (pCount + cCount + wCount > 4 && wCount >= tCount) {
          sh.wrongCount = wCount - tCount;
          modified = true;
        }
      }
    }
  }

  if (!Array.isArray(state.leaderboard)) {
    state.leaderboard = [];
    modified = true;
  } else {
    const cleanBoard = state.leaderboard.filter((b) => b && typeof b === 'object' && !Array.isArray(b));
    if (cleanBoard.length !== state.leaderboard.length) {
      state.leaderboard = cleanBoard;
      modified = true;
    }
  }

  return { migrated: state, modified };
}
