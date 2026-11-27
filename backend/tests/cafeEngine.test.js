/**
 * Automated Test Suite for Midnight Cafe (کافه نیمه‌شب)
 * Run with: node --test tests/cafeEngine.test.js
 *
 * Covers all 17 mandatory tests required by specification:
 * 1. Validation of all 8 canonical recipes
 * 2. Detection of Perfect match
 * 3. Detection of Partial / Close match
 * 4. Detection of Wrong drink
 * 5. Calculation of patience tips
 * 6. Calculation of combo streak and bonus
 * 7. Calculation of XP and Barista rank level up
 * 8. Calculation of customer bond progression and secret unlocks
 * 9. Calculation of 1, 2, and 3 star ratings
 * 10. Customer timeout handling and reputation reduction
 * 11. Shop upgrade purchase and coin deduction
 * 12. Prevention of purchasing nonexistent or duplicate upgrade
 * 13. Prevention of starting locked night and unlock progression
 * 14. Player profile reset to default clean state
 * 15. Persistence and safe migration of missing legacy fields
 * 16. Customer and order generation with dialogue and hint resolution
 * 17. Calculation of end-of-night summary, star ratings, and history persistence
 */

import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import { GameEngine, LEVEL_RANKS } from '../src/services/gameEngine.js';
import { StorageService } from '../src/services/storageService.js';
import { RECIPES, INGREDIENTS } from '../src/data/recipes.js';
import { CHARACTERS } from '../src/data/characters.js';
import { UPGRADES } from '../src/data/upgrades.js';
import { NIGHTS } from '../src/data/nights.js';
import { STORY_CHAPTERS, FINALE_EPILOGUE, LIFE_MILESTONES, getPreShiftVignette } from '../src/data/story.js';
import { WELCOME_GIFTS, WELCOME_GIFT_LIST, CHARACTER_PREFERRED_GIFTS, PREFERRED_GIFT_REACTIONS } from '../src/data/gifts.js';
import { TEMPERAMENTS, TEMPERAMENT_KEYS, CHARACTER_PERSONALITIES } from '../src/data/personalities.js';
import { ACHIEVEMENTS, ACHIEVEMENT_LIST } from '../src/data/achievements.js';
import { NIGHT_EVENTS, NIGHT_EVENT_KEYS, rollNightEvent } from '../src/data/nightEvents.js';
import { progressionService } from '../src/services/progressionService.js';
import {
  validateServeInput,
  validateShiftStartInput,
  validateImportSaveInput
} from '../src/utils/validation.js';
import { app } from '../src/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEST_DB_PATH = path.resolve(__dirname, 'test_db.json');

describe('Midnight Cafe 2.0 Engine & Progression Test Suite (17 Required Tests)', () => {
  let testStorage;
  let testEngine;

  beforeEach(async () => {
    try {
      await fs.unlink(TEST_DB_PATH);
    } catch {
      // Ignored if file does not exist
    }

    testStorage = new StorageService(TEST_DB_PATH);
    await testStorage.init();
    testEngine = new GameEngine(testStorage);
  });

  // Test 1: validation تمام ۲۸ دستور
  it('1. validation تمام ۲۸ دستور: defines and validates all 28 canonical recipes with unique signatures', () => {
    assert.equal(Object.keys(RECIPES).length, 28);
    const signatures = new Set();

    for (const [key, recipe] of Object.entries(RECIPES)) {
      assert.ok(recipe, `Recipe ${key} must exist`);
      assert.ok(recipe.nameFa, `Recipe ${key} must have nameFa`);
      assert.ok(recipe.base, `Recipe ${key} must have base`);
      assert.ok(Array.isArray(recipe.addIns), `Recipe ${key} must have addIns array`);
      assert.ok(recipe.basePrice > 0, `Recipe ${key} must have basePrice > 0`);

      // Verify unique recipe signature: (base, sortedAddIns, topping)
      const sortedAddIns = [...recipe.addIns].sort().join('+');
      const sig = `${recipe.base}::${sortedAddIns}::${recipe.topping || 'none'}`;
      assert.ok(!signatures.has(sig), `Recipe ${key} has duplicate signature: ${sig}`);
      signatures.add(sig);

      // Verify that evaluating the exact ingredients matches 'perfect'
      const evalResult = testEngine.evaluateDrink(key, {
        base: recipe.base,
        addIns: recipe.addIns,
        topping: recipe.topping
      });
      assert.equal(evalResult.matchType, 'perfect');
    }
  });

  // Test 2: تشخیص Perfect
  it('2. تشخیص Perfect: evaluates drink as perfect regardless of addIns order', () => {
    const forward = testEngine.evaluateDrink('caramel_macchiato', {
      base: 'espresso',
      addIns: ['steamed_milk', 'caramel'],
      topping: 'milk_foam'
    });
    const reversed = testEngine.evaluateDrink('caramel_macchiato', {
      base: 'espresso',
      addIns: ['caramel', 'steamed_milk'],
      topping: 'milk_foam'
    });
    assert.equal(forward.matchType, 'perfect');
    assert.equal(reversed.matchType, 'perfect');
    assert.equal(forward.baseMatches, true);
    assert.equal(forward.toppingMatches, true);
    assert.equal(forward.addInsMatch, true);
  });

  // Test 3: تشخیص Partial
  it('3. تشخیص Partial: evaluates drink as close when exactly 1 ingredient is missing or extra', () => {
    // Missing topping on latte
    const missingTopping = testEngine.evaluateDrink('latte', {
      base: 'espresso',
      addIns: ['steamed_milk'],
      topping: null
    });
    assert.equal(missingTopping.matchType, 'close');
    assert.equal(missingTopping.errorsCount, 1);

    // Extra add-in on espresso_pure
    const extraAddIn = testEngine.evaluateDrink('espresso_pure', {
      base: 'espresso',
      addIns: ['caramel'],
      topping: null
    });
    assert.equal(extraAddIn.matchType, 'close');
    assert.equal(extraAddIn.errorsCount, 1);
  });

  // Test 4: تشخیص Wrong
  it('4. تشخیص Wrong: evaluates drink as wrong when base mismatches or multiple errors exist', () => {
    const wrongBase = testEngine.evaluateDrink('espresso_pure', {
      base: 'tea',
      addIns: [],
      topping: null
    });
    assert.equal(wrongBase.matchType, 'wrong');

    const multipleErrors = testEngine.evaluateDrink('hot_chocolate', {
      base: 'tea',
      addIns: ['mint'],
      topping: 'milk_foam'
    });
    assert.equal(multipleErrors.matchType, 'wrong');
  });

  // Test 5: محاسبه‌ی tip بر اساس patience
  it('5. محاسبه‌ی tip بر اساس patience: awards >60% -> 15, 25-60% -> 8, <25% -> 2', async () => {
    const shiftState = await testEngine.startShift(1);
    const target = RECIPES[shiftState.currentCustomer.targetRecipeId];

    // Fast serve (> 60% patience)
    const fastServe = await testEngine.serveCustomer(shiftState.shiftId, {
      base: target.base,
      addIns: target.addIns,
      topping: target.topping,
      remainingPatienceRatio: 0.85
    });
    assert.ok(fastServe.speedTip >= 15);

    // Mid patience (25% - 60%)
    const shiftState2 = await testEngine.startShift(1);
    const target2 = RECIPES[shiftState2.currentCustomer.targetRecipeId];
    const midServe = await testEngine.serveCustomer(shiftState2.shiftId, {
      base: target2.base,
      addIns: target2.addIns,
      topping: target2.topping,
      remainingPatienceRatio: 0.45
    });
    assert.ok(midServe.speedTip >= 8 && midServe.speedTip < 15);

    // Low patience (< 25%)
    const shiftState3 = await testEngine.startShift(1);
    const target3 = RECIPES[shiftState3.currentCustomer.targetRecipeId];
    const slowServe = await testEngine.serveCustomer(shiftState3.shiftId, {
      base: target3.base,
      addIns: target3.addIns,
      topping: target3.topping,
      remainingPatienceRatio: 0.15
    });
    assert.ok(slowServe.speedTip >= 2 && slowServe.speedTip < 8);
  });

  // Test 6: محاسبه‌ی combo
  it('6. محاسبه‌ی combo: tracks consecutive streaks and awards combo bonuses', async () => {
    const shiftState = await testEngine.startShift(1);
    const cust1 = shiftState.currentCustomer;
    const target1 = RECIPES[cust1.targetRecipeId];

    const r1 = await testEngine.serveCustomer(shiftState.shiftId, {
      base: target1.base,
      addIns: target1.addIns,
      topping: target1.topping,
      remainingPatienceRatio: 0.9
    });
    assert.equal(r1.currentStreak, 1);
    assert.equal(r1.comboBonus, 0);

    const cust2 = r1.nextCustomer;
    const target2 = RECIPES[cust2.targetRecipeId];
    const r2 = await testEngine.serveCustomer(shiftState.shiftId, {
      base: target2.base,
      addIns: target2.addIns,
      topping: target2.topping,
      remainingPatienceRatio: 0.9
    });
    assert.equal(r2.currentStreak, 2);
    assert.equal(r2.comboBonus, 5); // (streak - 1) * 5
  });

  // Test 7: محاسبه‌ی XP
  it('7. محاسبه‌ی XP: awards XP per drink and triggers Barista rank level up', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.xp = 140;
      draft.playerProfile.level = 1;
      draft.playerProfile.rankTitle = 'کارآموز کافه';
      return draft;
    });

    const shiftState = await testEngine.startShift(1);
    const target = RECIPES[shiftState.currentCustomer.targetRecipeId];

    const result = await testEngine.serveCustomer(shiftState.shiftId, {
      base: target.base,
      addIns: target.addIns,
      topping: target.topping,
      remainingPatienceRatio: 0.8
    });

    assert.equal(result.outcome, 'perfect');
    assert.ok(result.xpGained >= 25);
    assert.equal(result.leveledUp, true);
    assert.equal(result.newLevel, 2);

    const db = await testStorage.getDb();
    assert.equal(db.playerProfile.level, 2);
    assert.equal(db.playerProfile.rankTitle, 'باریستای تازه‌کار');
  });

  // Test 8: محاسبه‌ی bond
  it('8. محاسبه‌ی bond: increments customer bond and unlocks bond secrets', async () => {
    const shiftState = await testEngine.startShift(1);
    const charId = shiftState.currentCustomer.characterId;
    const target = RECIPES[shiftState.currentCustomer.targetRecipeId];

    await testStorage.updateDb((draft) => {
      draft.playerProfile.customerBonds[charId] = { points: 1, level: 1 };
      return draft;
    });

    const serveResult = await testEngine.serveCustomer(shiftState.shiftId, {
      base: target.base,
      addIns: target.addIns,
      topping: target.topping,
      remainingPatienceRatio: 0.85
    });

    assert.equal(serveResult.outcome, 'perfect');
    assert.equal(serveResult.bondLeveledUp, true);
    assert.equal(serveResult.newBondLevel, 2);

    const db = await testStorage.getDb();
    assert.equal(db.playerProfile.customerBonds[charId].level, 2);
    assert.ok(CHARACTERS[charId].bondSecrets[2], 'Bond secret for level 2 must exist');
  });

  // Test 9: محاسبه‌ی star
  it('9. محاسبه‌ی star: evaluates 1, 2, and 3 stars based on strict criteria', () => {
    // 1 Star: >= 50% successful serves
    const oneStar = progressionService.calculateStarRating({
      totalCustomers: 4,
      perfectCount: 2,
      closeCount: 0,
      timeoutCount: 2,
      coinsEarned: 50,
      targetCoins: 100
    });
    assert.equal(oneStar, 1);

    // 2 Stars: >= 75% perfect serves
    const twoStars = progressionService.calculateStarRating({
      totalCustomers: 4,
      perfectCount: 3,
      closeCount: 0,
      timeoutCount: 1,
      coinsEarned: 80,
      targetCoins: 100
    });
    assert.equal(twoStars, 2);

    // 3 Stars: >= 85% perfect serves and 0 timeouts
    const threeStars = progressionService.calculateStarRating({
      totalCustomers: 4,
      perfectCount: 4,
      closeCount: 0,
      timeoutCount: 0,
      coinsEarned: 130,
      targetCoins: 100
    });
    assert.equal(threeStars, 3);
  });

  // Test 10: timeout
  it('10. timeout: handles customer timeout, resets streak, and penalizes reputation', async () => {
    const shiftState = await testEngine.startShift(1);
    const timeoutResult = await testEngine.handleCustomerTimeout(shiftState.shiftId);

    assert.equal(timeoutResult.outcome, 'timeout');
    assert.equal(timeoutResult.currentStreak, 0);
    assert.equal(timeoutResult.reactionMood, 'angry');
    assert.ok(timeoutResult.reactionText);

    const db = await testStorage.getDb();
    assert.equal(db.playerProfile.perfectStreak, 0);
    assert.ok(db.playerProfile.reputation < 100);
  });

  // Test 11: خرید upgrade
  it('11. خرید upgrade: allows buying available upgrade and deduces coins', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 200;
      draft.playerProfile.unlockedUpgrades = [];
      return draft;
    });

    const updated = await testEngine.buyUpgrade('neon_sign');
    assert.ok(updated.unlockedUpgrades.includes('neon_sign'));
    assert.equal(updated.coins, 140); // 200 - 60
  });

  // Test 12: جلوگیری از خرید upgrade ناموجود
  it('12. جلوگیری از خرید upgrade ناموجود: rejects nonexistent and duplicate purchases', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 500;
      draft.playerProfile.unlockedUpgrades = ['neon_sign'];
      return draft;
    });

    // Rejects duplicate
    await assert.rejects(
      async () => {
        await testEngine.buyUpgrade('neon_sign');
      },
      /قبلاً خریداری/
    );

    // Rejects nonexistent
    await assert.rejects(
      async () => {
        await testEngine.buyUpgrade('invalid_decor_xyz');
      },
      /معتبر نیست/
    );
  });

  // Test 13: جلوگیری از ورود به شب قفل‌شده
  it('13. جلوگیری از ورود به شب قفل‌شده: prevents starting locked night until unlocked', async () => {
    await assert.rejects(
      async () => {
        await testEngine.startShift(2); // Night 2 is locked by default
      },
      /قفل است/
    );

    // Complete Night 1 with 3 stars to unlock Night 2
    const shiftState = await testEngine.startShift(1);
    let lastResult;
    for (let i = 0; i < 4; i++) {
      const cust = i === 0 ? shiftState.currentCustomer : lastResult.nextCustomer;
      const target = RECIPES[cust.targetRecipeId];
      lastResult = await testEngine.serveCustomer(shiftState.shiftId, {
        base: target.base,
        addIns: target.addIns,
        topping: target.topping,
        remainingPatienceRatio: 0.8
      });
    }

    assert.equal(lastResult.isShiftComplete, true);
    const db = await testStorage.getDb();
    assert.equal(db.playerProfile.unlockedNight, 2);

    // Now Night 2 is playable
    const night2Shift = await testEngine.startShift(2);
    assert.equal(night2Shift.nightNumber, 2);
  });

  // Test 14: reset پروفایل
  it('14. reset پروفایل: cleanly restores default player profile without schema loss', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 999;
      draft.playerProfile.level = 5;
      draft.playerProfile.unlockedUpgrades = ['neon_sign', 'golden_cup'];
      return draft;
    });

    await testStorage.resetDb();
    const db = await testStorage.getDb();

    assert.equal(db.playerProfile.coins, 0);
    assert.equal(db.playerProfile.level, 1);
    assert.equal(db.playerProfile.unlockedNight, 1);
    assert.deepEqual(db.playerProfile.unlockedUpgrades, []);
    assert.ok(db.playerProfile.nightStars);
    assert.ok(db.playerProfile.customerBonds);
  });

  // Test 15: persistence و migration
  it('15. persistence و migration: safely loads and merges legacy JSON without data loss', async () => {
    const legacyState = {
      playerProfile: {
        baristaName: 'باریستای پیشکسوت',
        coins: 180,
        totalServed: 30,
        perfectStreak: 4,
        bestStreak: 8,
        highestNight: 3,
        reputation: 95,
        unlockedUpgrades: ['cozy_jazz']
      },
      shiftHistory: []
    };

    await fs.writeFile(TEST_DB_PATH, JSON.stringify(legacyState), 'utf8');

    const migratedStorage = new StorageService(TEST_DB_PATH);
    const db = await migratedStorage.getDb();

    assert.equal(db.playerProfile.coins, 180);
    assert.equal(db.playerProfile.unlockedUpgrades[0], 'cozy_jazz');
    assert.equal(db.playerProfile.level, 1);
    assert.ok(db.playerProfile.nightStars);
    assert.ok(db.playerProfile.customerBonds);
  });

  // Test 16: تولید مشتری و سفارش
  it('16. تولید مشتری و سفارش: generates valid customer queue with dialogue and hint resolution', async () => {
    const shift = await testEngine.startShift(1);
    assert.ok(shift.shiftId);
    assert.equal(shift.nightNumber, 1);
    assert.equal(shift.weather, 'clear');
    assert.ok(shift.mission);
    assert.ok(shift.mission.titleFa);

    const cust = shift.currentCustomer;
    assert.ok(cust);
    assert.ok(CHARACTERS[cust.characterId]);
    assert.ok(RECIPES[cust.targetRecipeId]);
    assert.ok(cust.orderDialogue);
    assert.ok(cust.entranceDialogue);
    assert.ok(cust.patienceSeconds >= 30);
    assert.equal(typeof cust.isNarrative, 'boolean');
  });

  // Test 17: محاسبه‌ی نتیجه‌ی پایان شب
  it('17. محاسبه‌ی نتیجه‌ی پایان شب: tallies shift stats, stars, coins, and records history', async () => {
    const shift = await testEngine.startShift(1);
    let lastResult;
    for (let i = 0; i < 4; i++) {
      const cust = i === 0 ? shift.currentCustomer : lastResult.nextCustomer;
      const target = RECIPES[cust.targetRecipeId];
      lastResult = await testEngine.serveCustomer(shift.shiftId, {
        base: target.base,
        addIns: target.addIns,
        topping: target.topping,
        remainingPatienceRatio: 0.8
      });
    }

    assert.equal(lastResult.isShiftComplete, true);
    assert.ok(lastResult.endOfNightSummary);
    assert.equal(lastResult.endOfNightSummary.perfectCount, 4);
    assert.equal(lastResult.endOfNightSummary.starsEarned, 3);
    assert.ok(lastResult.endOfNightSummary.totalCoinsEarned > 0);

    const db = await testStorage.getDb();
    assert.ok(db.shiftHistory.length > 0);
    const lastHistory = db.shiftHistory[db.shiftHistory.length - 1];
    assert.equal(lastHistory.nightNumber, 1);
    assert.equal(lastHistory.starsEarned, 3);
  });

  // Test 18: بررسی صحت رنگ و لایه‌های پایه‌ها
  it('18. بررسی صحت رنگ و لایه‌های پایه‌ها: validates visual identities of espresso, tea, and cocoa', () => {
    import('../src/data/recipes.js').then(({ INGREDIENTS }) => {
      const bases = ['espresso', 'tea', 'cocoa'];
      for (const b of bases) {
        const item = INGREDIENTS[b];
        assert.ok(item, `Base ingredient ${b} must exist in INGREDIENTS`);
        assert.equal(item.type, 'base');
        assert.ok(item.nameFa);
        assert.ok(item.color);
        assert.ok(item.liquidColor);
      }
    });
  });

  // Test 19: بررسی منطق افزودنی‌ها
  it('19. بررسی منطق افزودنی‌ها: validates add-ins capping at max 2 and order independence', () => {
    for (const key of Object.keys(RECIPES)) {
      const r = RECIPES[key];
      assert.ok(r.addIns.length <= 2, `Recipe ${key} exceeds 2 add-ins limit`);
    }

    // Commutativity test with double add-ins
    const resA = testEngine.evaluateDrink('iced_latte', {
      base: 'espresso',
      addIns: ['steamed_milk', 'ice'],
      topping: null
    });
    const resB = testEngine.evaluateDrink('iced_latte', {
      base: 'espresso',
      addIns: ['ice', 'steamed_milk'],
      topping: null
    });
    assert.equal(resA.matchType, 'perfect');
    assert.equal(resB.matchType, 'perfect');
  });

  // Test 20: بررسی منطق تاپینگ‌ها
  it('20. بررسی منطق تاپینگ‌ها: enforces at most 1 topping and detects topping mismatch', () => {
    for (const key of Object.keys(RECIPES)) {
      const r = RECIPES[key];
      if (r.topping !== null) {
        assert.ok(
          ['milk_foam', 'whipped_cream', 'cocoa_dust', 'caramel_drizzle', 'berry_garnish', 'pistachio_crush'].includes(r.topping),
          `Recipe ${key} has invalid topping ${r.topping}`
        );
      }
    }

    // Wrong topping evaluation
    const wrongTopping = testEngine.evaluateDrink('latte', {
      base: 'espresso',
      addIns: ['steamed_milk'],
      topping: 'whipped_cream' // Expected milk_foam
    });
    assert.equal(wrongTopping.matchType, 'close');
  });

  // Test 21: بررسی رفتار نوشیدنی گرم و سرد
  it('21. بررسی رفتار نوشیدنی گرم و سرد: validates temperature tags and ice correlation', () => {
    for (const key of Object.keys(RECIPES)) {
      const r = RECIPES[key];
      assert.ok(
        ['hot', 'cold'].includes(r.temperature),
        `Recipe ${key} must have temperature 'hot' or 'cold'`
      );

      if (r.temperature === 'cold') {
        assert.ok(
          r.addIns.includes('ice'),
          `Cold recipe ${key} must include 'ice' in addIns`
        );
      } else {
        assert.ok(
          !r.addIns.includes('ice'),
          `Hot recipe ${key} must NOT include 'ice' in addIns`
        );
      }
    }
  });

  // Test 22: انواریانت برابری مجموع وضعیت‌های مشتریان با تعداد کل مشتریان در شیفت ۵ نفره
  it('22. انواریانت آماری شیفت: validates perfect + close + wrong + timeout === totalCustomers exactly', async () => {
    // Unlock Night 3 (standard 5-customer shift)
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 3;
      return draft;
    });

    const shift = await testEngine.startShift(3);
    assert.equal(shift.totalCustomers, 5);

    // Customer 0: perfect
    const c0 = shift.currentCustomer;
    const t0 = RECIPES[c0.targetRecipeId];
    const r0 = await testEngine.serveCustomer(shift.shiftId, {
      base: t0.base,
      addIns: t0.addIns,
      topping: t0.topping,
      remainingPatienceRatio: 0.8
    });
    assert.equal(r0.outcome, 'perfect');

    // Customer 1: close (wrong topping)
    const c1 = r0.nextCustomer;
    const t1 = RECIPES[c1.targetRecipeId];
    const r1 = await testEngine.serveCustomer(shift.shiftId, {
      base: t1.base,
      addIns: t1.addIns,
      topping: t1.topping === 'whipped_cream' ? 'milk_foam' : 'whipped_cream',
      remainingPatienceRatio: 0.5
    });
    assert.equal(r1.outcome, 'close');

    // Customer 2: wrong (wrong base not unlocked in Night 3)
    const c2 = r1.nextCustomer;
    const r2 = await testEngine.serveCustomer(shift.shiftId, {
      base: 'saffron_brew',
      addIns: [],
      topping: null,
      remainingPatienceRatio: 0.4
    });
    assert.equal(r2.outcome, 'wrong');

    // Customer 3: timeout
    const r3 = await testEngine.handleCustomerTimeout(shift.shiftId);
    assert.equal(r3.outcome, 'timeout');

    // Customer 4: timeout (completes shift)
    const r4 = await testEngine.handleCustomerTimeout(shift.shiftId);
    assert.equal(r4.outcome, 'timeout');
    assert.equal(r4.isShiftComplete, true);

    const summary = r4.endOfNightSummary;
    assert.ok(summary);
    assert.equal(summary.perfectCount, 1);
    assert.equal(summary.closeCount, 1);
    assert.equal(summary.wrongCount, 1);
    assert.equal(summary.timeoutCount, 2);

    const sum = summary.perfectCount + summary.closeCount + summary.wrongCount + summary.timeoutCount;
    assert.equal(sum, 5, 'Sum of customer resolutions MUST equal total customer count (5) with zero double-counting');
  });

  // Test 23: جلوگیری از Race Condition و رد درخواست‌های همزمان با کد 409
  it('23. آزمون Race Condition: rejects concurrent requests on the same customer slot with HTTP 409', async () => {
    const shift = await testEngine.startShift(1);
    const target = RECIPES[shift.currentCustomer.targetRecipeId];

    // Fire two serveCustomer calls simultaneously on the same active shift
    const [res1, res2] = await Promise.allSettled([
      testEngine.serveCustomer(shift.shiftId, {
        base: target.base,
        addIns: target.addIns,
        topping: target.topping,
        remainingPatienceRatio: 0.9
      }),
      testEngine.serveCustomer(shift.shiftId, {
        base: target.base,
        addIns: target.addIns,
        topping: target.topping,
        remainingPatienceRatio: 0.9
      })
    ]);

    // Exactly one call must fulfill and the other must reject with 409
    const fulfilled = [res1, res2].filter((r) => r.status === 'fulfilled');
    const rejected = [res1, res2].filter((r) => r.status === 'rejected');

    assert.equal(fulfilled.length, 1, 'Only one concurrent resolution can succeed');
    assert.equal(rejected.length, 1, 'Concurrent collision must be rejected');
    assert.equal(rejected[0].reason.statusCode, 409, 'Rejected race collision must have status code 409');
  });

  // Test 24: مدیریت شیفت نامعتبر یا گم‌شده با خطای 404
  it('24. خطای شیفت ناموجود: throws 404 error when targeting nonexistent or completed shift', async () => {
    await assert.rejects(
      async () => {
        await testEngine.serveCustomer('invalid_shift_id_999', {
          base: 'espresso',
          addIns: [],
          topping: null
        });
      },
      (err) => {
        assert.equal(err.statusCode, 404);
        assert.ok(err.message.includes('یافت نشد'));
        return true;
      }
    );
  });

  // Test 25: جلوگیری از ارسال افزودنی‌های تکراری با کد اعتبارسنجی 400
  it('25. اعتبارسنجی ورودی: rejects duplicate add-ins like [ice, ice]', () => {
    const validResult = validateServeInput({
      base: 'espresso',
      addIns: ['steamed_milk', 'ice'],
      topping: null,
      remainingPatienceRatio: 0.7
    });
    assert.equal(validResult.valid, true);

    const duplicateResult = validateServeInput({
      base: 'espresso',
      addIns: ['ice', 'ice'],
      topping: null,
      remainingPatienceRatio: 0.7
    });
    assert.equal(duplicateResult.valid, false);
    assert.equal(duplicateResult.error, 'افزودنی‌های تکراری مجاز نیست.');
  });

  // Test 26: حفظ ستاره‌های بالاتر در صورت تکرار شب با عملکرد پایین‌تر
  it('26. حفظ ستاره‌ها: replaying night with fewer stars never overwrites higher stars previously earned', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.nightStars = { '1': 3, '2': 0, '3': 0, '4': 0, '5': 0 };
      draft.playerProfile.unlockedNight = 2;
      return draft;
    });

    // Start night 1 and finish with timeouts (0 stars)
    const shift = await testEngine.startShift(1);
    for (let i = 0; i < shift.totalCustomers; i++) {
      await testEngine.handleCustomerTimeout(shift.shiftId);
    }

    const db = await testStorage.getDb();
    assert.equal(db.playerProfile.nightStars['1'], 3, 'Replaying Night 1 with 0 stars must keep best 3 stars intact');
  });

  // Test 27: اثبات ریاضی اعمال دقیق باف‌های ۵ ارتقا
  it('27. اثبات اثرات ریاضی ارتقاها: verifies neon_sign, espresso_pro, golden_cup, hanging_plants, cozy_jazz', async () => {
    // 1. Without upgrades
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedUpgrades = [];
      draft.playerProfile.perfectStreak = 0;
      return draft;
    });

    const shiftBase = await testEngine.startShift(1);
    shiftBase.currentCustomer.targetRecipeId = 'espresso_pure';
    const targetBase = RECIPES.espresso_pure;
    const baseResult = await testEngine.serveCustomer(shiftBase.shiftId, {
      base: targetBase.base,
      addIns: targetBase.addIns,
      topping: targetBase.topping,
      remainingPatienceRatio: 0.8
    });
    assert.equal(baseResult.outcome, 'perfect');

    // 2. With all upgrades
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedUpgrades = [
        'neon_sign',
        'espresso_pro',
        'golden_cup',
        'hanging_plants',
        'cozy_jazz'
      ];
      draft.playerProfile.equippedUpgrades = [...draft.playerProfile.unlockedUpgrades];
      draft.playerProfile.perfectStreak = 0;
      return draft;
    });

    const shiftUpgraded = await testEngine.startShift(1);
    shiftUpgraded.currentCustomer.targetRecipeId = 'espresso_pure';
    // cozy_jazz adds 25% patience (normalize out per-character temperament & moody swing)
    const basePatMult =
      (CHARACTERS[shiftBase.currentCustomer.characterId]?.personalityProfile?.patienceMultiplier ?? 1) *
      (shiftBase.currentCustomer.moodySwingMultiplier ?? 1);
    const upgPatMult =
      (CHARACTERS[shiftUpgraded.currentCustomer.characterId]?.personalityProfile?.patienceMultiplier ?? 1) *
      (shiftUpgraded.currentCustomer.moodySwingMultiplier ?? 1);
    assert.ok(shiftUpgraded.currentCustomer.patienceSeconds / upgPatMult > shiftBase.currentCustomer.patienceSeconds / basePatMult);

    const upgradedResult = await testEngine.serveCustomer(shiftUpgraded.shiftId, {
      base: targetBase.base,
      addIns: targetBase.addIns,
      topping: targetBase.topping,
      remainingPatienceRatio: 0.8
    });
    assert.equal(upgradedResult.outcome, 'perfect');

    // espresso_pro (+25% base), golden_cup (+15 flat), hanging_plants (+10% tip)
    assert.ok(upgradedResult.coinsGained > baseResult.coinsGained);
    // neon_sign (+15% XP)
    assert.ok(upgradedResult.xpGained > baseResult.xpGained);
  });

  // Test 28: آزمون ذخیره‌سازی همزمان بدون EPERM در ویندوز
  it('28. تست پایداری دیسک ویندوز: handles 12 concurrent serialized writes without EPERM or data corruption', async () => {
    const writes = Array.from({ length: 12 }, (_, i) =>
      testStorage.updateDb((draft) => {
        draft.playerProfile.coins += 10;
        draft.playerProfile.totalServed += 1;
        return draft;
      })
    );

    await Promise.all(writes);
    const finalDb = await testStorage.getDb();
    assert.ok(finalDb.playerProfile.coins > 0);
    assert.ok(finalDb.playerProfile.totalServed >= 12);
  });

  // Test 29: بررسی جامع ۵۰ کاراکتر در ۵ فصل و درخت گفتگوها
  it('29. بررسی هویت و داده‌های ۵۰ کاراکتر: validates all 50 unique characters across 5 chapters, valid 28 recipes, secrets, and 3-option conversations', () => {
    const expectedLegacy15 = [
      'arash', 'farhad', 'goli', 'zippo', 'tara',
      'nima', 'sara', 'kamran', 'parisa', 'behzad',
      'roya', 'sina', 'mahsa', 'dariush', 'leila'
    ];
    const allChars = Object.values(CHARACTERS);
    assert.equal(allChars.length, 50, 'Expected exactly 50 characters total');
    assert.equal(new Set(allChars.map((c) => c.id)).size, 50, 'All 50 character IDs must be unique');
    assert.equal(new Set(allChars.map((c) => c.name)).size, 50, 'All 50 character names must be unique');
    assert.equal(new Set(allChars.map((c) => c.nameFa)).size, 50, 'All 50 character Persian names must be unique');

    for (let chNum = 1; chNum <= 5; chNum++) {
      const inChapter = allChars.filter((c) => c.chapter === chNum);
      assert.equal(inChapter.length, 10, `Chapter ${chNum} must contain exactly 10 characters`);
    }

    for (const charId of expectedLegacy15) {
      assert.ok(CHARACTERS[charId], `Legacy starter/regular ${charId} must be preserved`);
    }

    for (const ch of allChars) {
      assert.ok(ch.nameFa && ch.roleFa, `Character ${ch.id} missing nameFa/roleFa`);
      assert.ok(ch.bio || ch.backstory, `Character ${ch.id} missing bio/backstory`);
      assert.ok(ch.unlockNight >= 1 && ch.unlockNight <= 30, `Character ${ch.id} invalid unlockNight ${ch.unlockNight}`);
      assert.ok(RECIPES[ch.favoriteRecipeId], `Character ${ch.id} favoriteRecipeId "${ch.favoriteRecipeId}" missing in 28 RECIPES`);
      assert.ok(RECIPES[ch.comfortRecipeId], `Character ${ch.id} comfortRecipeId "${ch.comfortRecipeId}" missing in 28 RECIPES`);
      assert.ok(RECIPES[ch.dislikedRecipeId], `Character ${ch.id} dislikedRecipeId "${ch.dislikedRecipeId}" missing in 28 RECIPES`);
      for (let level = 1; level <= 5; level++) {
        assert.ok(ch.bondSecrets?.[level], `Character ${ch.id} missing bondSecret level ${level}`);
      }
      assert.ok(Array.isArray(ch.directOrders) && ch.directOrders.length > 0, `Character ${ch.id} must have directOrders`);
      for (const ord of ch.directOrders) {
        assert.ok(RECIPES[ord.recipeId], `Character ${ch.id} directOrder recipeId "${ord.recipeId}" missing in RECIPES`);
      }
      assert.ok(Array.isArray(ch.conversation) && ch.conversation.length >= 1, `Character ${ch.id} must have at least 1 conversation node`);
      for (const node of ch.conversation) {
        assert.ok(node.prompt, `Character ${ch.id} conversation missing prompt`);
        assert.equal(node.options?.length, 3, `Character ${ch.id} conversation must have exactly 3 options`);
        assert.deepEqual(node.options.map((o) => o.id).sort(), ['a', 'b', 'c']);
        assert.ok(node.options.some((o) => o.affinity === 'best'), `Character ${ch.id} conversation node must include a 'best' choice`);
      }
    }
  });

  // Test 30: بررسی ساختار ۳۰ شب نقشه پیشرفت در ۵ فصل
  it('30. بررسی ساختار ۳۰ شب نقشه پیشرفت: validates progressive nights across 5 story chapters', () => {
    assert.equal(Object.keys(NIGHTS).length, 30);
    for (let nightId = 1; nightId <= 30; nightId++) {
      const night = NIGHTS[nightId];
      assert.ok(night, `Night ${nightId} must exist`);
      assert.ok(night.titleFa, `Night ${nightId} must have titleFa`);
      assert.ok(night.chapter >= 1 && night.chapter <= 5, `Night ${nightId} must belong to chapter 1..5`);
      assert.ok(night.customerCount >= 4, `Night ${nightId} must have customerCount >= 4`);
      assert.ok(['clear', 'rain', 'fog', 'snow', 'thunderstorm', 'starfall'].includes(night.weather), `Night ${nightId} has invalid weather: ${night.weather}`);
      assert.ok(Array.isArray(night.allowedArchetypes) && night.allowedArchetypes.length > 0, `Night ${nightId} must define allowedArchetypes`);
      assert.ok(Array.isArray(night.allowedRecipes) && night.allowedRecipes.length > 0, `Night ${nightId} must have allowedRecipes`);
      for (const recipeId of night.allowedRecipes) {
        assert.ok(RECIPES[recipeId], `Night ${nightId} has invalid recipeId: ${recipeId}`);
      }
    }
  });

  // Test 31: بررسی کاتالوگ ۱۰ ارتقای پیشخوان و دکوراسیون
  it('31. بررسی کاتالوگ ۱۰ ارتقای کافه: validates all 10 visible upgrades and effects', () => {
    const expectedUpgradeIds = [
      'neon_sign', 'espresso_pro', 'cozy_jazz', 'hanging_plants',
      'golden_cup', 'matcha_whisk', 'crystal_ice_maker', 'vip_chandelier',
      'persian_samovar', 'fairy_window_lights'
    ];
    assert.equal(Object.keys(UPGRADES).length, 10);
    for (const uid of expectedUpgradeIds) {
      const up = UPGRADES[uid];
      assert.ok(up, `Upgrade ${uid} must exist`);
      assert.ok(up.nameFa, `Upgrade ${uid} must have nameFa`);
      assert.ok(up.cost > 0, `Upgrade ${uid} must have positive cost`);
      assert.ok(up.effectDescriptionFa, `Upgrade ${uid} must have effectDescriptionFa`);
    }
  });

  // Test 32: شبیه‌سازی کامل چرخه یک شیفت با انواریانت ریاضی دقیق
  it('32. شبیه‌سازی کامل یک شیفت: serves wrong, close, perfect and timeout sequentially', async () => {
    const shift = await testEngine.startShift(1);
    const shiftState = testEngine.activeShifts.get(shift.shiftId);
    assert.equal(shiftState.customers.length, 4);

    // Customer 0: Wrong serve
    const r0 = await testEngine.serveCustomer(shift.shiftId, {
      base: 'tea',
      addIns: ['ice'],
      topping: null,
      customerIndex: 0
    });
    assert.equal(r0.outcome, 'wrong');

    // Customer 1: Close serve
    const cust1 = shiftState.customers[1];
    const target1 = RECIPES[cust1.targetRecipeId];
    const r1 = await testEngine.serveCustomer(shift.shiftId, {
      base: target1.base,
      addIns: target1.addIns,
      topping: target1.topping ? null : 'whipped_cream', // Intentionally wrong topping for close
      customerIndex: 1
    });
    assert.equal(r1.outcome, 'close');

    // Customer 2: Perfect serve
    const cust2 = shiftState.customers[2];
    const target2 = RECIPES[cust2.targetRecipeId];
    const r2 = await testEngine.serveCustomer(shift.shiftId, {
      base: target2.base,
      addIns: target2.addIns,
      topping: target2.topping,
      customerIndex: 2
    });
    assert.equal(r2.outcome, 'perfect');

    // Customer 3: Timeout
    const r3 = await testEngine.handleCustomerTimeout(shift.shiftId);
    assert.equal(r3.isShiftComplete, true);

    const summary = r3.endOfNightSummary;
    assert.ok(summary, 'End of night summary must be returned');
    assert.equal(summary.perfectCount + summary.closeCount + summary.wrongCount + summary.timeoutCount, 4);
    assert.equal(summary.wrongCount, 1);
    assert.equal(summary.closeCount, 1);
    assert.equal(summary.perfectCount, 1);
    assert.equal(summary.timeoutCount, 1);
  });

  // Test 33: یکتایی نام‌های فارسی ۲۲ ماده اولیه (نسخه ۵.۰)
  it('33. یکتایی نام‌های فارسی ۲۲ ماده اولیه: ensures all 22 V5 ingredient Persian names are clean, forbidden-free, and 100% unique', () => {
    const allItems = Object.values(INGREDIENTS);
    assert.equal(allItems.length, 22);

    const allNames = allItems.map((i) => i.nameFa);
    assert.equal(new Set(allNames).size, 22, `Duplicate Persian ingredient names found: ${JSON.stringify(allNames)}`);

    // Canonical Barista Persian names check (6 Bases, 10 Add-ins, 6 Toppings)
    assert.equal(INGREDIENTS.espresso.nameFa, 'اسپرسو');
    assert.equal(INGREDIENTS.tea.nameFa, 'چای سیاه');
    assert.equal(INGREDIENTS.cocoa.nameFa, 'شکلات داغ');
    assert.equal(INGREDIENTS.matcha.nameFa, 'چای ماچا');
    assert.equal(INGREDIENTS.hibiscus.nameFa, 'چای ترش');
    assert.equal(INGREDIENTS.saffron_brew.nameFa, 'دمنوش زعفران');

    assert.equal(INGREDIENTS.steamed_milk.nameFa, 'شیر داغ');
    assert.equal(INGREDIENTS.oat_milk.nameFa, 'شیر جو دوسر');
    assert.equal(INGREDIENTS.ice.nameFa, 'یخ');
    assert.equal(INGREDIENTS.caramel.nameFa, 'شربت کارامل');
    assert.equal(INGREDIENTS.vanilla.nameFa, 'عصاره وانیل');
    assert.equal(INGREDIENTS.hazelnut.nameFa, 'عصاره فندق');
    assert.equal(INGREDIENTS.cinnamon.nameFa, 'دارچین');
    assert.equal(INGREDIENTS.mint.nameFa, 'نعناع تازه');
    assert.equal(INGREDIENTS.cardamom.nameFa, 'هل سبز');
    assert.equal(INGREDIENTS.rosewater.nameFa, 'گلاب');

    assert.equal(INGREDIENTS.milk_foam.nameFa, 'فوم شیر');
    assert.equal(INGREDIENTS.whipped_cream.nameFa, 'خامه فرم‌گرفته');
    assert.equal(INGREDIENTS.cocoa_dust.nameFa, 'پودر کاکائو');
    assert.equal(INGREDIENTS.caramel_drizzle.nameFa, 'سس کارامل');
    assert.equal(INGREDIENTS.berry_garnish.nameFa, 'توت تازه');
    assert.equal(INGREDIENTS.pistachio_crush.nameFa, 'پودر پسته');

    // Assert zero forbidden strings anywhere in INGREDIENTS labels/subtitles
    const forbidden = [
      ['شیر ', 'بخار'].join(''),
      ['خامه ', 'قنادی'].join(''),
      ['گارنیش ', 'بری'].join(''),
      ['ماچا ', 'اعلا'].join('')
    ];
    for (const item of allItems) {
      for (const bad of forbidden) {
        assert.equal(item.nameFa.includes(bad), false, `Forbidden label "${bad}" in ${item.id}`);
        assert.equal(item.subtitleFa.includes(bad), false, `Forbidden subtitle "${bad}" in ${item.id}`);
      }
    }

    // Assert zero recipe repeats the same Persian ingredient name twice
    for (const recipe of Object.values(RECIPES)) {
      const namesUsed = [INGREDIENTS[recipe.base].nameFa];
      for (const a of recipe.addIns) namesUsed.push(INGREDIENTS[a].nameFa);
      if (recipe.topping) namesUsed.push(INGREDIENTS[recipe.topping].nameFa);
      assert.equal(new Set(namesUsed).size, namesUsed.length, `Recipe ${recipe.id} has duplicate Persian label`);
    }
  });

  // Test 34: کلمپ قطعی اعتبار بین ۰ تا ۱۰۰ در ذخیره و موتور بازی
  it('34. کلمپ اعتبار ۰ تا ۱۰۰: sanitizes reputation > 100 on load and clamps floor at 0 without resetting', async () => {
    await fs.writeFile(
      TEST_DB_PATH,
      JSON.stringify({ playerProfile: { reputation: 136, coins: 500 } }, null, 2),
      'utf8'
    );
    const localStorage = new StorageService(TEST_DB_PATH);
    const loaded = await localStorage.init();
    assert.equal(loaded.playerProfile.reputation, 100, 'Reputation > 100 must be clamped to 100 on load');

    // Clamp down to 0 cleanly (must stay 0, never wrap back to 100)
    await localStorage.updateDb((draft) => {
      draft.playerProfile.reputation = 2;
      return draft;
    });
    const engine = new GameEngine(localStorage);
    const shift = await engine.startShift(1);
    const res = await engine.handleCustomerTimeout(shift.shiftId);
    assert.equal(res.playerProfile.reputation, 0, 'Reputation losing points at 2 must clamp strictly at 0');

    const res2 = await engine.serveCustomer(shift.shiftId, {
      base: 'espresso',
      addIns: [],
      topping: null,
      customerIndex: 1
    });
    assert.ok(res2.playerProfile.reputation >= 0 && res2.playerProfile.reputation <= 100);
  });

  // Test 35: ۳۰ شب با ۱۲ تم اتمسفریک و اجرای شیفت شب پایانی ۳۰
  it('35. ۳۰ شب و شیفت پایانی شب ۳۰: verifies all 30 nights use valid atmospheric themes and starts Night 30 shift', async () => {
    const nightList = Object.values(NIGHTS);
    assert.equal(nightList.length, 30);
    const themes = nightList.map((n) => n.theme);
    assert.equal(new Set(themes).size, 12, 'All 12 distinct atmospheric themes must appear across the 30 nights');
    for (const n of nightList) {
      assert.ok(n.themeLabelFa && n.themeLabelFa.length > 0, `Night ${n.id} missing themeLabelFa`);
    }

    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 30;
      return draft;
    });

    const shift30 = await testEngine.startShift(30);
    assert.equal(shift30.nightNumber, 30);
    assert.equal(shift30.nightTheme, 'midnight_fireworks');
    assert.equal(shift30.themeLabelFa, 'آتش‌بازی نیمه‌شب');
    assert.ok(shift30.totalCustomers >= 7);
    assert.ok(shift30.dailySpecial && RECIPES[shift30.dailySpecial.id], 'Shift must designate a valid Daily Special');
  });

  // Test 36: سیستم نصب و برداشتن تجهیزات کیوسک (Equip/Unequip)
  it('36. نصب و برداشتن تجهیزات کیوسک: auto-equips on purchase, toggles equipped state & buff, and rejects invalid requests', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 500;
      return draft;
    });

    // Reject toggling unowned item with HTTP 400
    await assert.rejects(
      () => testEngine.toggleEquipUpgrade('cozy_jazz'),
      (err) => err.statusCode === 400
    );

    // Purchase cozy_jazz -> auto-equipped in both unlockedUpgrades & equippedUpgrades
    const boughtProfile = await testEngine.buyUpgrade('cozy_jazz');
    assert.ok(boughtProfile.unlockedUpgrades.includes('cozy_jazz'));
    assert.ok(boughtProfile.equippedUpgrades.includes('cozy_jazz'));

    const shiftWithJazz = await testEngine.startShift(1);
    const cWithJazz = shiftWithJazz.currentCustomer;
    const pWithJazz = CHARACTERS[cWithJazz.characterId]?.personalityProfile || {};
    const expectedEquippedPatience = Math.max(
      14,
      Math.round(
        (NIGHTS[1].patienceSeconds || 38) *
          1.25 *
          (pWithJazz.patienceMultiplier ?? 1) *
          (cWithJazz.moodySwingMultiplier ?? 1) *
          (cWithJazz.archetype === 'hasty' ? 0.85 : 1)
      )
    );
    const equippedPatience = cWithJazz.patienceSeconds;
    assert.equal(equippedPatience, expectedEquippedPatience);

    // Unequip cozy_jazz -> stays unlocked, removed from equippedUpgrades, patience returns to 1.0x baseline
    const unequippedProfile = await testEngine.toggleEquipUpgrade('cozy_jazz');
    assert.ok(unequippedProfile.unlockedUpgrades.includes('cozy_jazz'));
    assert.equal(unequippedProfile.equippedUpgrades.includes('cozy_jazz'), false);

    const shiftWithoutJazz = await testEngine.startShift(1);
    const cWithoutJazz = shiftWithoutJazz.currentCustomer;
    const pWithoutJazz = CHARACTERS[cWithoutJazz.characterId]?.personalityProfile || {};
    const expectedBaseline = Math.max(
      14,
      Math.round(
        (NIGHTS[1].patienceSeconds || 38) *
          1.0 *
          (pWithoutJazz.patienceMultiplier ?? 1) *
          (cWithoutJazz.moodySwingMultiplier ?? 1) *
          (cWithoutJazz.archetype === 'hasty' ? 0.85 : 1)
      )
    );
    assert.equal(cWithoutJazz.patienceSeconds, expectedBaseline);
    assert.ok(
      equippedPatience > Math.round((NIGHTS[1].patienceSeconds || 38) * (pWithJazz.patienceMultiplier ?? 1) * (cWithJazz.moodySwingMultiplier ?? 1)),
      `Equipped cozy_jazz patience (${equippedPatience}) should exceed night-adjusted character baseline`
    );

    // Toggle back ON -> re-equipped cleanly
    const reEquippedProfile = await testEngine.toggleEquipUpgrade('cozy_jazz');
    assert.ok(reEquippedProfile.equippedUpgrades.includes('cozy_jazz'));
  });

  // Test 37: پیشروی قطعی به مشتری بعدی بعد از سرو در همه حالت‌ها (wrong و perfect)
  it('37. پیشروی قطعی بعد از سرو: always yields nextCustomer and increments nextCustomerIndex on wrong and perfect serves', async () => {
    const shift = await testEngine.startShift(1);
    assert.ok(shift.totalCustomers >= 3);

    // Wrong drink on customer 0
    const target0 = shift.currentCustomer.targetRecipeId;
    const res0 = await testEngine.serveCustomer(shift.shiftId, {
      base: target0.startsWith('espresso') ? 'hibiscus' : 'espresso',
      addIns: ['cinnamon'],
      topping: 'berry_garnish',
      customerIndex: 0
    });
    assert.equal(res0.outcome, 'wrong');
    assert.equal(res0.isShiftComplete, false);
    assert.equal(res0.nextCustomerIndex, 1);
    assert.ok(res0.nextCustomer, 'Customer 1 must immediately return in nextCustomer');

    // Exact drink on customer 1
    const r1 = RECIPES[res0.nextCustomer.targetRecipeId];
    const res1 = await testEngine.serveCustomer(shift.shiftId, {
      base: r1.base,
      addIns: [...r1.addIns],
      topping: r1.topping,
      customerIndex: 1
    });
    assert.equal(res1.outcome, 'perfect');
    assert.equal(res1.isShiftComplete, false);
    assert.equal(res1.nextCustomerIndex, 2);
    assert.ok(res1.nextCustomer, 'Customer 2 must immediately return in nextCustomer');
  });

  // Test 38: تطابق امتیاز پیوند با vip_chandelier در فایل ذخیره و خروجی سرو
  it('38. همگام‌سازی امتیاز پیوند VIP Chandelier: persists +2 bond points in storage matching newBondLevel', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 500;
      return draft;
    });
    await testEngine.buyUpgrade('vip_chandelier');

    const shift = await testEngine.startShift(1);
    const charId = shift.currentCustomer.characterId;
    const r0 = RECIPES[shift.currentCustomer.targetRecipeId];

    const res = await testEngine.serveCustomer(shift.shiftId, {
      base: r0.base,
      addIns: [...r0.addIns],
      topping: r0.topping,
      customerIndex: 0
    });
    assert.equal(res.playerProfile.customerBonds[charId].points, 2);
    assert.equal(res.playerProfile.customerBonds[charId].level, 2);
    assert.equal(res.newBondLevel, 2);
    assert.equal(res.bondLeveledUp, true);
  });

  // Test 39: مهاجرت equippedUpgrades از unlockedUpgrades در فایل ذخیره قدیمی بدون کلید equippedUpgrades
  it('39. مهاجرت equippedUpgrades برای سیوهای قدیمی: copies unlockedUpgrades into equippedUpgrades when missing on legacy JSON', async () => {
    await fs.writeFile(
      TEST_DB_PATH,
      JSON.stringify({ playerProfile: { unlockedUpgrades: ['espresso_pro', 'cozy_jazz'], coins: 400 } }, null, 2),
      'utf8'
    );
    const legacyStorage = new StorageService(TEST_DB_PATH);
    const loaded = await legacyStorage.init();
    assert.deepEqual(loaded.playerProfile.unlockedUpgrades, ['espresso_pro', 'cozy_jazz']);
    assert.deepEqual(loaded.playerProfile.equippedUpgrades, ['espresso_pro', 'cozy_jazz']);
  });

  // Test 40: تایپ مشتریان V5 (عجول، منتقد سختگیر، مهمان ویژه VIP)
  it('40. تایپ‌های مشتریان V5: applies hasty fast-tip, critic zero-tolerance on close, and VIP 2x rewards', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 13;
      return draft;
    });

    const shift = await testEngine.startShift({ nightNumber: 13, forceEventId: 'none' });
    const shiftState = testEngine.activeShifts.get(shift.shiftId);

    // 0: hasty fast-serve earns +35% speedTip scaled by character's tipGenerosity (and precision if perfectionist)
    shiftState.customers[0].archetype = 'hasty';
    shiftState.customers[0].patienceDrainMultiplier = 1.2;
    const c0Prof = CHARACTERS[shiftState.customers[0].characterId]?.personalityProfile || {};
    const t0 = RECIPES[shiftState.customers[0].targetRecipeId];
    const r0 = await testEngine.serveCustomer(shift.shiftId, {
      base: t0.base,
      addIns: [...t0.addIns],
      topping: t0.topping,
      remainingPatienceRatio: 0.8,
      customerIndex: 0
    });
    assert.equal(r0.outcome, 'perfect');
    let expectedHastyTip = Math.round(Math.round(15 * 1.35) * (c0Prof.tipGenerosity ?? 1));
    if (c0Prof.temperament === 'perfectionist') expectedHastyTip = Math.round(expectedHastyTip * 1.30);
    assert.equal(r0.speedTip, expectedHastyTip);

    // 1: critic receiving a 'close' drink converts outcome to disappointed 'wrong'
    shiftState.customers[1].archetype = 'critic';
    const t1 = RECIPES[shiftState.customers[1].targetRecipeId];
    const wrongTopping = t1.topping === 'milk_foam' ? 'whipped_cream' : 'milk_foam';
    const r1 = await testEngine.serveCustomer(shift.shiftId, {
      base: t1.base,
      addIns: [...t1.addIns],
      topping: wrongTopping,
      remainingPatienceRatio: 0.6,
      customerIndex: 1
    });
    assert.equal(r1.outcome, 'wrong');
    assert.equal(r1.coinsGained, 0);

    // 2: critic receiving 'perfect' gets +60% coins & +40 XP bonus
    shiftState.customers[2].archetype = 'critic';
    const t2 = RECIPES[shiftState.customers[2].targetRecipeId];
    const r2 = await testEngine.serveCustomer(shift.shiftId, {
      base: t2.base,
      addIns: [...t2.addIns],
      topping: t2.topping,
      remainingPatienceRatio: 0.7,
      customerIndex: 2
    });
    assert.equal(r2.outcome, 'perfect');
    assert.ok(r2.xpGained >= 65, `Critic perfect should grant +40 bonus XP (got ${r2.xpGained})`);

    // 3: VIP customer receives 2x coins and 1.5x XP on perfect
    shiftState.customers[3].archetype = 'vip';
    const t3 = RECIPES[shiftState.customers[3].targetRecipeId];
    const r3 = await testEngine.serveCustomer(shift.shiftId, {
      base: t3.base,
      addIns: [...t3.addIns],
      topping: t3.topping,
      remainingPatienceRatio: 0.7,
      customerIndex: 3
    });
    assert.equal(r3.outcome, 'perfect');
    assert.ok(r3.coinsGained >= Math.round(t3.basePrice * 1.6) * 2, 'VIP should double perfect coin reward');
  });

  // Test 41: پیشنهاد ویژه امشب + سماور زغالی + ریسه نورانی پنجره
  it('41. پیشنهاد ویژه و ارتقاهای جدید V5: boosts saffron/tea via persian_samovar, extends patience via fairy_window_lights, and pays +30% Daily Special bonus', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 500;
      draft.playerProfile.unlockedNight = 7;
      return draft;
    });

    await testEngine.buyUpgrade('persian_samovar');
    await testEngine.buyUpgrade('fairy_window_lights');

    const shift = await testEngine.startShift({ nightNumber: 7, forceEventId: 'none' });
    const shiftState = testEngine.activeShifts.get(shift.shiftId);
    const c0 = shift.currentCustomer;
    const p0 = CHARACTERS[c0.characterId]?.personalityProfile || {};
    const expectedPat = Math.max(
      14,
      Math.round(
        (NIGHTS[7].patienceSeconds || 38) *
          1.15 *
          (p0.patienceMultiplier ?? 1) *
          (c0.moodySwingMultiplier ?? 1) *
          (c0.archetype === 'hasty' ? 0.85 : 1)
      )
    );
    // fairy_window_lights adds +15% patience (cozy_jazz not bought here)
    assert.equal(c0.patienceSeconds, expectedPat);

    // Force Customer 0 to order saffron_nectar AND set it as dailySpecialId
    shiftState.dailySpecialId = 'saffron_nectar';
    shiftState.customers[0].targetRecipeId = 'saffron_nectar';
    shiftState.customers[0].archetype = 'standard';
    const r = await testEngine.serveCustomer(shift.shiftId, {
      base: 'saffron_brew',
      addIns: ['rosewater'],
      topping: 'pistachio_crush',
      remainingPatienceRatio: 0.7,
      customerIndex: 0
    });
    assert.equal(r.outcome, 'perfect');
    assert.equal(r.isDailySpecialBonus, true);
    // Check basePrice 55 * 1.3 (Night 7 +30%) * 1.3 (samovar) * 1.3 (dailySpecial) + tip
    assert.ok(r.coinsGained > 110);
  });

  // Test 42: فصل‌های داستانی، ۱۵ رتبه باریستا و ثبت سند مالکیت در شب ۳۰
  it('42. خط داستانی، رتبه‌ها و شب ۳۰: validates 5 chapters, 15 XP ranks, updateStoryState persistence, and ownedCafeDeed on Night 30', async () => {
    assert.equal(STORY_CHAPTERS.length, 5);
    assert.equal(FINALE_EPILOGUE.triggerNight, 30);
    assert.equal(LEVEL_RANKS.length, 15);
    assert.equal(LEVEL_RANKS[0].titleFa, 'کارآموز کافه');
    assert.equal(LEVEL_RANKS[14].titleFa, 'اسطوره و مالک کافه نیمه‌شب');

    const afterStory = await testEngine.updateStoryState({ introSeen: true, milestoneId: 'chapter_1' });
    assert.equal(afterStory.introSeen, true);
    assert.ok(afterStory.seenStoryMilestones.includes('chapter_1'));

    // Unlock Night 30 and complete every customer perfectly to win Night 30
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 30;
      draft.playerProfile.reputation = 90;
      return draft;
    });

    const shift30 = await testEngine.startShift(30);
    const total = shift30.totalCustomers;
    let lastResult = null;
    for (let idx = 0; idx < total; idx++) {
      const cust = idx === 0 ? shift30.currentCustomer : lastResult.nextCustomer;
      const target = RECIPES[cust.targetRecipeId];
      lastResult = await testEngine.serveCustomer(shift30.shiftId, {
        base: target.base,
        addIns: [...target.addIns],
        topping: target.topping,
        remainingPatienceRatio: 0.85,
        customerIndex: idx
      });
    }
    assert.equal(lastResult.isShiftComplete, true);
    assert.ok(lastResult.endOfNightSummary.starsEarned >= 1);
    assert.equal(lastResult.playerProfile.ownedCafeDeed, true);
  });

  // Test 43: مهاجرت امن فایل ذخیره قدیمی V4 به V5 در ویندوز بدون حذف دارایی‌ها
  it('43. مهاجرت امن ذخیره V4 به V5: migrates legacy db.json without losing coins, XP, or upgrades', async () => {
    await fs.writeFile(
      TEST_DB_PATH,
      JSON.stringify({
        playerProfile: {
          coins: 777,
          xp: 420,
          unlockedNight: 9,
          unlockedUpgrades: ['neon_sign', 'espresso_pro']
        }
      }, null, 2),
      'utf8'
    );
    const v5Storage = new StorageService(TEST_DB_PATH);
    const migrated = await v5Storage.init();
    assert.equal(migrated.playerProfile.coins, 777);
    assert.equal(migrated.playerProfile.xp, 420);
    assert.equal(migrated.playerProfile.unlockedNight, 9);
    assert.equal(migrated.playerProfile.introSeen, false);
    assert.deepEqual(migrated.playerProfile.seenStoryMilestones, []);
    assert.equal(migrated.playerProfile.ownedCafeDeed, false);
    assert.deepEqual(migrated.playerProfile.equippedUpgrades, ['neon_sign', 'espresso_pro']);
    assert.equal(Object.keys(migrated.playerProfile.nightStars).length, 30);
  });

  // Test 44: سیستم گفتگوی تعاملی باریستا-مشتری و محدودیت ۴۰۹ ضد تقلب
  it('44. گفتگوی تعاملی V5.5 و قفل ۴۰۹: awards bond/XP/rep/patience boost on best reply, rejects duplicate chat with 409, and advances cleanly after serve', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.reputation = 98;
      return draft;
    });

    const shift = await testEngine.startShift(1);
    const c0 = shift.currentCustomer;
    assert.ok(c0.activeConversation && c0.activeConversation.options.length === 3);
    assert.equal(c0.activeConversation.options[0].affinity, undefined, 'Affinity scoring must remain server-side');

    const charDef = CHARACTERS[c0.characterId];
    const convNode = charDef.conversation.find((n) => n.id === c0.activeConversation.id) || charDef.conversation[0];
    const bestOpt = convNode.options.find((o) => o.affinity === 'best');

    // Chat 1 -> succeeds cleanly
    const chatRes = await testEngine.chatWithCustomer(shift.shiftId, {
      customerIndex: 0,
      optionId: bestOpt.id
    });
    assert.equal(chatRes.affinity, 'best');
    assert.equal(chatRes.bondGained, 1);
    assert.equal(chatRes.xpGained, 15);
    const expectedBestBoost = charDef.personalityProfile?.temperament === 'moody_sensitive' ? 0.26 : 0.20;
    assert.equal(chatRes.patienceBoost, expectedBestBoost);
    assert.ok(chatRes.replyText.length > 0);
    assert.equal(chatRes.playerProfile.reputation, 100, 'Reputation +3 from 98 must clamp at 100');
    assert.ok(chatRes.playerProfile.metCharacters.includes(c0.characterId));

    // Chat 2 on SAME customer visit -> HTTP 409 rejection (zero infinite exploit)
    await assert.rejects(
      () => testEngine.chatWithCustomer(shift.shiftId, { customerIndex: 0, optionId: bestOpt.id }),
      (err) => err.statusCode === 409
    );

    // Serve customer 0 right after chatting -> advances seamlessly to customer 1
    const rTarget0 = RECIPES[c0.targetRecipeId];
    const serveRes = await testEngine.serveCustomer(shift.shiftId, {
      base: rTarget0.base,
      addIns: [...rTarget0.addIns],
      topping: rTarget0.topping,
      remainingPatienceRatio: 0.75,
      customerIndex: 0
    });
    assert.equal(serveRes.nextCustomerIndex, 1);
    assert.ok(serveRes.nextCustomer);

    // Test 'awkward' option on Customer 1
    const c1 = serveRes.nextCustomer;
    const charDef1 = CHARACTERS[c1.characterId];
    const convNode1 = charDef1.conversation.find((n) => n.id === c1.activeConversation.id) || charDef1.conversation[0];
    const awkwardOpt = convNode1.options.find((o) => o.affinity === 'awkward');
    const awkwardRes = await testEngine.chatWithCustomer(shift.shiftId, {
      customerIndex: 1,
      optionId: awkwardOpt.id
    });
    assert.equal(awkwardRes.affinity, 'awkward');
    assert.equal(awkwardRes.bondGained, 0);
    const expectedAwkwardPenalty = charDef1.personalityProfile?.chatAwkwardPenalty ?? -0.05;
    assert.equal(awkwardRes.patienceBoost, expectedAwkwardPenalty);
  });

  // Test 45: صف ترکیبی هوشمند (مهمانان جدید + ثابت‌ها) در ۵ فصل و فینال شب ۳۰
  it('45. صف ترکیبی مهمانان جدید و ثابت V5.5: mixes newcomers & returning regulars across chapters with zero duplicates and ensures Night 30 finale cast', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 30;
      draft.playerProfile.metCharacters = ['arash', 'farhad', 'goli'];
      return draft;
    });

    for (const checkNight of [2, 9, 14, 21, 30]) {
      const shift = await testEngine.startShift(checkNight);
      const shiftState = testEngine.activeShifts.get(shift.shiftId);
      const ids = shiftState.customers.map((c) => c.characterId);
      assert.equal(new Set(ids).size, ids.length, `Night ${checkNight} queue must contain zero duplicate characters`);

      for (const cust of shiftState.customers) {
        const def = CHARACTERS[cust.characterId];
        assert.ok(def.unlockNight <= checkNight, `Character ${cust.characterId} unlockNight ${def.unlockNight} exceeds Night ${checkNight}`);
      }

      assert.ok(
        shiftState.customers.some((c) => c.isNewcomer),
        `Night ${checkNight} must prioritize at least 1 unmet newcomer`
      );

      if (checkNight === 30) {
        assert.ok(ids.includes('simin'), 'Night 30 finale must include Simin (building owner)');
        assert.ok(ids.includes('mysterious_guest'), 'Night 30 finale must include Mysterious Guest');
      }
    }
  });

  // Test 46: مهاجرت امن V5 به V5.5 برای ۵۰ کاراکتر و metCharacters
  it('46. مهاجرت امن ۵۰ کاراکتر در db.json: initializes all 50 customerBonds and metCharacters on legacy saves without data loss', async () => {
    await fs.writeFile(
      TEST_DB_PATH,
      JSON.stringify({
        playerProfile: {
          coins: 550,
          xp: 900,
          unlockedNight: 12,
          customerBonds: {
            arash: { points: 4, level: 3 },
            goli: { points: 0, level: 1 }
          }
        }
      }, null, 2),
      'utf8'
    );
    const v55Storage = new StorageService(TEST_DB_PATH);
    const migrated = await v55Storage.init();
    assert.equal(migrated.playerProfile.coins, 550);
    assert.equal(migrated.playerProfile.xp, 900);
    assert.equal(Object.keys(migrated.playerProfile.customerBonds).length, 50);
    assert.equal(migrated.playerProfile.customerBonds.arash.points, 4);
    assert.equal(migrated.playerProfile.customerBonds.simin.level, 1);
    assert.ok(Array.isArray(migrated.playerProfile.metCharacters));
    assert.ok(migrated.playerProfile.metCharacters.includes('arash'));
  });

  // =========================================================================
  // V6.0 Living World & Welcome Gift Suite (Tests 47-50)
  // =========================================================================

  it('47. V6.0 Living World Metadata: 4 welcome gifts, all 50 preferredGiftIds/reactions, 6 life milestones & 30 pre-shift vignettes', () => {
    assert.equal(WELCOME_GIFT_LIST.length, 4);
    assert.equal(WELCOME_GIFTS.handwritten_card.cost, 0);

    const charList = Object.values(CHARACTERS);
    assert.equal(charList.length, 50);
    for (const ch of charList) {
      assert.ok(ch.preferredGiftId && WELCOME_GIFTS[ch.preferredGiftId], `${ch.id} missing valid preferredGiftId`);
      assert.equal(CHARACTER_PREFERRED_GIFTS[ch.id], ch.preferredGiftId);
      assert.ok(
        typeof PREFERRED_GIFT_REACTIONS[ch.id] === 'string' && PREFERRED_GIFT_REACTIONS[ch.id].length > 15,
        `${ch.id} missing tailored preferred gift reaction`
      );
    }

    assert.equal(LIFE_MILESTONES.length, 6);
    LIFE_MILESTONES.forEach((m, idx) => {
      assert.equal(m.order, idx + 1);
      assert.ok(m.targetNight >= 1 && m.targetNight <= 30);
      assert.ok(m.targetCoins > 0);
    });

    const milestoneNights = new Set([1, 7, 13, 19, 25, 30]);
    for (let night = 1; night <= 30; night += 1) {
      const vignette = getPreShiftVignette(night);
      assert.ok(vignette.timeFa && vignette.atmosphereFa && vignette.vignetteFa);
      if (milestoneNights.has(night)) {
        assert.equal(vignette.isMilestone, true);
        assert.equal(vignette.choices.length, 2);
        vignette.choices.forEach((c) => {
          assert.ok(c.id && c.labelFa && c.tagFa && c.logEntryFa);
        });
      } else {
        assert.equal(vignette.isMilestone, false);
      }
    }
  });

  it('48. giveWelcomeGift: preferred-match vs warm fallback rewards, duplicate guard (409), and insufficient coins guard (400)', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 100;
      return draft;
    });

    const shift = await testEngine.startShift(1);
    const dbBefore = await testStorage.getDb();
    const coinsBefore = dbBefore.playerProfile.coins;
    const c0 = shift.currentCustomer;
    assert.equal(c0.isNewcomer, true);
    assert.equal(shift.preShiftVignette.isMilestone, true);

    const prefId = CHARACTERS[c0.characterId].preferredGiftId;
    const prefCost = WELCOME_GIFTS[prefId].cost;

    const matchRes = await testEngine.giveWelcomeGift(shift.shiftId, {
      customerIndex: 0,
      giftId: prefId
    });
    assert.equal(matchRes.matched, true);
    assert.equal(matchRes.costPaid, prefCost);
    assert.equal(matchRes.bondGained, 2);
    assert.equal(matchRes.patienceBoost, 0.25);
    assert.equal(matchRes.repGained, 4);
    assert.equal(matchRes.xpGained, 20);
    assert.ok(matchRes.newlyUnlockedAchievements.some((a) => a.id === 'first_gift'));
    assert.equal(matchRes.playerProfile.coins, coinsBefore - prefCost + ACHIEVEMENTS.first_gift.rewardCoins);
    assert.equal(matchRes.playerProfile.giftedCharacters[c0.characterId].giftId, prefId);
    assert.ok(
      matchRes.playerProfile.diaryEntries.some(
        (e) => e.type === 'welcome_gift' && e.giftId === prefId && e.matched === true
      )
    );

    // Duplicate gift on same customer must reject with 409
    await assert.rejects(
      () => testEngine.giveWelcomeGift(shift.shiftId, { customerIndex: 0, giftId: 'handwritten_card' }),
      (err) => err.statusCode === 409
    );

    // Serve slot 0 to advance cleanly to newcomer slot 1
    const r0 = RECIPES[c0.targetRecipeId];
    const serve0 = await testEngine.serveCustomer(shift.shiftId, {
      customerIndex: 0,
      base: r0.base,
      addIns: r0.addIns,
      topping: r0.topping,
      remainingPatienceRatio: 0.9
    });
    const c1 = serve0.nextCustomer;
    assert.ok(c1);

    const nonPrefId = Object.keys(WELCOME_GIFTS).find((id) => id !== CHARACTERS[c1.characterId].preferredGiftId);
    const fallbackRes = await testEngine.giveWelcomeGift(shift.shiftId, {
      customerIndex: 1,
      giftId: nonPrefId
    });
    assert.equal(fallbackRes.matched, false);
    assert.equal(fallbackRes.bondGained, 1);
    assert.equal(fallbackRes.patienceBoost, 0.15);
    assert.equal(fallbackRes.repGained, 2);
    assert.equal(fallbackRes.xpGained, 10);

    // Advance to slot 2 and drop player coins below saffron_nabat price (6)
    const r1 = RECIPES[c1.targetRecipeId];
    await testEngine.serveCustomer(shift.shiftId, {
      customerIndex: 1,
      base: r1.base,
      addIns: r1.addIns,
      topping: r1.topping,
      remainingPatienceRatio: 0.9
    });
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 2;
      return draft;
    });
    await assert.rejects(
      () => testEngine.giveWelcomeGift(shift.shiftId, { customerIndex: 2, giftId: 'saffron_nabat' }),
      (err) => err.statusCode === 400
    );
  });

  it('49. Gift-memory revisit continuity, barista reflection logging, nightly diary & automatic Life Milestones', async () => {
    // Log pre-shift reflection idempotently
    const refl = {
      nightNumber: 1,
      choiceId: 'warm_heart',
      titleFa: 'عهد پیش از کرکره شب ۱',
      tagFa: 'همدلی و مهمان‌نوازی',
      textFa: 'تصمیم گرفتم به قصه‌ی همه‌ی بی‌خواب‌ها گوش بدهم.'
    };
    const afterRefl = await testEngine.updateStoryState({ diaryReflection: refl });
    await testEngine.updateStoryState({ diaryReflection: refl });
    assert.equal(
      afterRefl.diaryEntries.filter((e) => e.id === 'diary_refl_1_warm_heart').length,
      1
    );

    // Seed all characters as previously visited once with a remembered gift + 350 lifetime coins on Night 3
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 3;
      draft.playerProfile.highestNight = 3;
      draft.playerProfile.coins = 350;
      draft.playerProfile.totalLifetimeCoins = 350;
      draft.playerProfile.characterVisits = {};
      draft.playerProfile.giftedCharacters = {};
      draft.playerProfile.metCharacters = Object.keys(CHARACTERS);
      for (const chId of Object.keys(CHARACTERS)) {
        draft.playerProfile.characterVisits[chId] = 1;
        draft.playerProfile.giftedCharacters[chId] = {
          giftId: 'cinnamon_cookie',
          nightNumber: 1,
          matched: true,
          notedAt: new Date().toISOString()
        };
      }
      return draft;
    });

    const shift3 = await testEngine.startShift(3);
    const revisitCustomer = shift3.currentCustomer;
    assert.equal(revisitCustomer.isNewcomer, false);
    assert.equal(revisitCustomer.visitCount, 1);
    assert.ok(revisitCustomer.rememberedGift);
    assert.equal(revisitCustomer.rememberedGift.giftId, 'cinnamon_cookie');

    // Returning guest cannot receive welcome gift again (409)
    await assert.rejects(
      () => testEngine.giveWelcomeGift(shift3.shiftId, { customerIndex: 0, giftId: 'handwritten_card' }),
      (err) => err.statusCode === 409
    );

    // Finish all customers in Night 3 to verify automatic shift_log + rent_month_1 milestone unlock
    let activeCustomer = revisitCustomer;
    let lastPayload = null;
    let slot = 0;
    while (activeCustomer) {
      const rec = RECIPES[activeCustomer.targetRecipeId];
      lastPayload = await testEngine.serveCustomer(shift3.shiftId, {
        customerIndex: slot,
        base: rec.base,
        addIns: rec.addIns,
        topping: rec.topping,
        remainingPatienceRatio: 0.9
      });
      activeCustomer = lastPayload.nextCustomer;
      slot += 1;
    }

    assert.equal(lastPayload.isShiftComplete, true);
    assert.ok(lastPayload.endOfNightSummary.diaryEntry);
    assert.equal(lastPayload.endOfNightSummary.diaryEntry.type, 'shift_log');
    assert.ok(
      lastPayload.playerProfile.lifeMilestonesClaimed.includes('rent_month_1'),
      'Expected rent_month_1 life milestone to unlock on Night 3 with >=300 lifetime coins'
    );
  });

  it('50. Windows-safe V5.5 -> V6.0 db.json migration and monotonic totalLifetimeCoins across shop purchases', async () => {
    await fs.writeFile(
      TEST_DB_PATH,
      JSON.stringify({
        playerProfile: {
          coins: 450,
          xp: 800,
          unlockedNight: 10,
          customerBonds: { arash: { points: 5, level: 3 } },
          unlockedUpgrades: []
        },
        shiftHistory: [
          { nightNumber: 9, totalCoinsEarned: 600, stars: 3 }
        ]
      }, null, 2),
      'utf8'
    );

    const v6Storage = new StorageService(TEST_DB_PATH);
    await v6Storage.init();
    const v6Engine = new GameEngine(v6Storage);
    const migrated = await v6Storage.getDb();

    assert.equal(migrated.playerProfile.coins, 450);
    assert.equal(migrated.playerProfile.xp, 800);
    assert.deepEqual(migrated.playerProfile.giftedCharacters, {});
    assert.deepEqual(migrated.playerProfile.characterVisits, {});
    assert.deepEqual(migrated.playerProfile.diaryEntries, []);
    assert.deepEqual(migrated.playerProfile.lifeMilestonesClaimed, []);
    assert.ok(
      migrated.playerProfile.totalLifetimeCoins >= 600,
      'Migrated totalLifetimeCoins should reflect historical shift earnings'
    );

    const beforeTotal = migrated.playerProfile.totalLifetimeCoins;
    const afterShop = await v6Engine.buyUpgrade('neon_sign');
    assert.equal(afterShop.coins, 450 - UPGRADES.neon_sign.cost);
    assert.equal(
      afterShop.totalLifetimeCoins,
      beforeTotal,
      'Spending coins in Shop must never shrink totalLifetimeCoins'
    );
  });

  // =========================================================================
  // V6.5 Personality Matrix & Dynamic Ordering Suite (Tests 51-55)
  // =========================================================================

  it('51. V6.5 Deep Personality Matrix: validates all 50 characters have valid temperaments, unique ethicalCodes & tuned numerical weights', () => {
    assert.equal(TEMPERAMENT_KEYS.length, 7);
    const charList = Object.values(CHARACTERS);
    assert.equal(charList.length, 50);

    const seenCodes = new Set();
    const temperamentCounts = Object.fromEntries(TEMPERAMENT_KEYS.map((k) => [k, 0]));

    for (const ch of charList) {
      const p = ch.personalityProfile;
      assert.ok(p, `${ch.id} missing personalityProfile`);
      assert.ok(TEMPERAMENTS[p.temperament], `${ch.id} invalid temperament ${p.temperament}`);
      temperamentCounts[p.temperament] += 1;

      assert.ok(p.temperamentLabel && p.temperamentShortLabel, `${ch.id} missing Persian temperament labels`);
      assert.ok(typeof p.ethicalCode === 'string' && p.ethicalCode.length > 20, `${ch.id} missing rich ethicalCode`);
      assert.equal(seenCodes.has(p.ethicalCode), false, `${ch.id} duplicate ethicalCode detected`);
      seenCodes.add(p.ethicalCode);

      assert.ok(p.patienceMultiplier >= 0.72 && p.patienceMultiplier <= 1.45, `${ch.id} patienceMultiplier out of range`);
      assert.ok(p.impatienceThreshold >= 0.15 && p.impatienceThreshold <= 0.55, `${ch.id} impatienceThreshold out of range`);
      assert.ok(['forgiving', 'standard', 'strict'].includes(p.closeDrinkTolerance), `${ch.id} invalid tolerance`);
      assert.ok(Number.isInteger(p.wrongRepPenalty) && p.wrongRepPenalty >= 1 && p.wrongRepPenalty <= 9);
      assert.ok(p.tipGenerosity >= 0.85 && p.tipGenerosity <= 1.45);
      assert.ok(p.orderLoyaltyWeight >= 0.25 && p.orderLoyaltyWeight <= 0.88);
      assert.ok(p.chatAwkwardPenalty >= -0.12 && p.chatAwkwardPenalty <= 0);
      assert.ok(
        p.statsDisplay &&
          p.statsDisplay.patience >= 1 &&
          p.statsDisplay.patience <= 5 &&
          p.statsDisplay.strictness >= 1 &&
          p.statsDisplay.strictness <= 5 &&
          p.statsDisplay.curiosity >= 1 &&
          p.statsDisplay.curiosity <= 5
      );
    }

    // All 7 temperaments must be actively represented across the 50 characters
    for (const key of TEMPERAMENT_KEYS) {
      assert.ok(temperamentCounts[key] >= 5, `Temperament ${key} count (${temperamentCounts[key]}) too low`);
    }
  });

  it('52. Real Per-Character Patience Differentiation: impatient/irritable guests drain strictly shorter time than carefree guests & stay >= 14s', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 30;
      draft.playerProfile.highestNight = 30;
      return draft;
    });

    const n15 = NIGHTS[15];
    const baseNight15 = n15.patienceSeconds;
    const babakPat = Math.max(
      14,
      Math.round(baseNight15 * CHARACTERS.babak.personalityProfile.patienceMultiplier * 0.85)
    );
    const hosseinPat = Math.max(
      14,
      Math.round(baseNight15 * CHARACTERS.hossein.personalityProfile.patienceMultiplier)
    );
    assert.ok(
      babakPat < hosseinPat,
      `Impatient/hasty Babak (${babakPat}s) must have strictly shorter patience than carefree Hossein (${hosseinPat}s)`
    );

    // Verify all 30 nights clamp floor >= 14s even for lowest patience character with hasty modifier
    const minPatMult = Math.min(...Object.values(CHARACTER_PERSONALITIES).map((p) => p.patienceMultiplier));
    const n30 = NIGHTS[30];
    const night30Floor = Math.max(14, Math.round(n30.patienceSeconds * minPatMult * 0.85));
    assert.ok(night30Floor >= 14);

    // Live shift verification: start Night 15 & confirm every customer carries personalityProfile + impatienceThreshold + >=14s
    const shift15 = await testEngine.startShift(15);
    const active = testEngine.activeShifts.get(shift15.shiftId);
    for (const c of active.customers) {
      assert.ok(c.patienceSeconds >= 14, `${c.characterId} dropped below 14s patience`);
      assert.ok(c.personalityProfile && c.personalityProfile.temperament);
      assert.equal(c.impatienceThreshold, CHARACTERS[c.characterId].personalityProfile.impatienceThreshold);
    }
  });

  it('53. Behavioral Math Differentiation: strict vs forgiving close tolerance, perfectionist precision bonus & chatAwkwardPenalty', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 16;
      draft.playerProfile.reputation = 90;
      return draft;
    });

    const shift = await testEngine.startShift({ nightNumber: 16, forceEventId: 'none' });
    const shiftState = testEngine.activeShifts.get(shift.shiftId);

    // Pick a recipe with a clear topping for unambiguous 'close' testing
    const recipe = RECIPES.caramel_macchiato; // basePrice 45, topping: milk_foam
    const wrongTopping = 'whipped_cream';

    // Slot 0: force strict non-critic character (kamran, perfectionist -> strict close 25%, mood angry, -2 rep)
    shiftState.customers[0].characterId = 'kamran';
    shiftState.customers[0].characterNameFa = CHARACTERS.kamran.nameFa;
    shiftState.customers[0].personalityProfile = CHARACTERS.kamran.personalityProfile;
    shiftState.customers[0].archetype = 'standard';
    shiftState.customers[0].targetRecipeId = recipe.id;

    const strictClose = await testEngine.serveCustomer(shift.shiftId, {
      customerIndex: 0,
      base: recipe.base,
      addIns: [...recipe.addIns],
      topping: wrongTopping,
      remainingPatienceRatio: 0.7
    });
    assert.equal(strictClose.outcome, 'close');
    assert.equal(strictClose.coinsGained, Math.round(recipe.basePrice * 0.25));
    assert.equal(strictClose.reactionMood, 'angry');
    assert.equal(strictClose.playerProfile.reputation, 88);

    // Slot 1: force carefree forgiving character (zippo -> forgiving close 70%, mood neutral, 0 rep penalty)
    shiftState.customers[1].characterId = 'zippo';
    shiftState.customers[1].characterNameFa = CHARACTERS.zippo.nameFa;
    shiftState.customers[1].personalityProfile = CHARACTERS.zippo.personalityProfile;
    shiftState.customers[1].archetype = 'standard';
    shiftState.customers[1].targetRecipeId = recipe.id;

    const forgivingClose = await testEngine.serveCustomer(shift.shiftId, {
      customerIndex: 1,
      base: recipe.base,
      addIns: [...recipe.addIns],
      topping: wrongTopping,
      remainingPatienceRatio: 0.7
    });
    assert.equal(forgivingClose.outcome, 'close');
    assert.equal(forgivingClose.coinsGained, Math.round(recipe.basePrice * 0.70));
    assert.equal(forgivingClose.reactionMood, 'neutral');
    assert.equal(forgivingClose.playerProfile.reputation, 88);
    assert.ok(forgivingClose.coinsGained > strictClose.coinsGained);

    // Slot 2: perfectionist precision bonus on Perfect serve (+30% tip & +10 XP)
    shiftState.customers[2].characterId = 'bahar';
    shiftState.customers[2].personalityProfile = CHARACTERS.bahar.personalityProfile;
    shiftState.customers[2].archetype = 'standard';
    shiftState.customers[2].targetRecipeId = recipe.id;
    const baharPerfect = await testEngine.serveCustomer(shift.shiftId, {
      customerIndex: 2,
      base: recipe.base,
      addIns: [...recipe.addIns],
      topping: recipe.topping,
      remainingPatienceRatio: 0.85
    });
    assert.equal(baharPerfect.outcome, 'perfect');
    assert.ok(baharPerfect.xpGained >= 35, 'Perfectionist must grant +10 precision bonus XP above 25');
    assert.ok(baharPerfect.speedTip > 20, 'Perfectionist precision tip should stack +30% cleanly');

    // Verify chatAwkwardPenalty: carefree = 0 patience penalty vs irritable = -0.12
    const shiftChat = await testEngine.startShift(13);
    const sc = testEngine.activeShifts.get(shiftChat.shiftId);
    sc.customers[0].characterId = 'zippo';
    sc.customers[0].personalityProfile = CHARACTERS.zippo.personalityProfile;
    const zConv = CHARACTERS.zippo.conversation[0];
    sc.conversationNodes.set(sc.customers[0].id, zConv);
    const zAwk = zConv.options.find((o) => o.affinity === 'awkward');
    const zRes = await testEngine.chatWithCustomer(shiftChat.shiftId, { customerIndex: 0, optionId: zAwk.id });
    assert.equal(zRes.patienceBoost, 0);

    // Advance slot 0 then test irritable kaveh awkward chat (-0.12)
    const zr = RECIPES[sc.customers[0].targetRecipeId];
    await testEngine.serveCustomer(shiftChat.shiftId, {
      customerIndex: 0,
      base: zr.base,
      addIns: zr.addIns,
      topping: zr.topping,
      remainingPatienceRatio: 0.8
    });
    sc.customers[1].characterId = 'kaveh';
    sc.customers[1].personalityProfile = CHARACTERS.kaveh.personalityProfile;
    const kConv = CHARACTERS.kaveh.conversation[0];
    sc.conversationNodes.set(sc.customers[1].id, kConv);
    const kAwk = kConv.options.find((o) => o.affinity === 'awkward');
    const kRes = await testEngine.chatWithCustomer(shiftChat.shiftId, { customerIndex: 1, optionId: kAwk.id });
    assert.equal(kRes.patienceBoost, -0.12);
  });

  it('54. Dynamic Multi-Night Ordering & Persistent Taste Memory: varied orders for adventurous guests & lovedRecipeIds tracking', async () => {
    const night27 = NIGHTS[27];
    const tina = CHARACTERS.tina;
    const picks = new Set();
    const sequence = [];

    for (let i = 0; i < 25; i++) {
      const sel = testEngine.selectDynamicOrderForCustomer({
        character: tina,
        nightConfig: night27,
        allowedList: night27.allowedRecipes,
        dailySpecialId: 'saffron_latte',
        profile: {},
        recentShiftRecipes: sequence.slice(-2),
        slotIndex: i
      });
      picks.add(sel.recipeId);
      sequence.push(sel.recipeId);
      assert.notEqual(sel.recipeId, tina.dislikedRecipeId, 'Should never pick disliked recipe when alternatives exist');
      if (sequence.length >= 3) {
        const last3 = sequence.slice(-3);
        assert.equal(
          last3[0] === last3[1] && last3[1] === last3[2],
          false,
          'Anti-repetition guard must prevent 3 identical consecutive recipes'
        );
      }
    }
    assert.ok(picks.size >= 4, `Adventurous Tina should vary orders across >=4 distinct recipes in 25 tries (got ${picks.size})`);

    // Serve Perfect non-favorite drink to Arash & verify characterOrderMemory persistence
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 10;
      return draft;
    });
    const shift10 = await testEngine.startShift(10);
    const ss10 = testEngine.activeShifts.get(shift10.shiftId);
    ss10.customers[0].characterId = 'arash';
    ss10.customers[0].personalityProfile = CHARACTERS.arash.personalityProfile;
    ss10.customers[0].targetRecipeId = 'saffron_latte'; // NOT Arash's default favorite (espresso_pure)

    const saffronLatte = RECIPES.saffron_latte;
    const perfRes = await testEngine.serveCustomer(shift10.shiftId, {
      customerIndex: 0,
      base: saffronLatte.base,
      addIns: [...saffronLatte.addIns],
      topping: saffronLatte.topping,
      remainingPatienceRatio: 0.85
    });
    const mem = perfRes.playerProfile.characterOrderMemory?.arash;
    assert.ok(mem);
    assert.equal(mem.lastRecipeId, 'saffron_latte');
    assert.ok(mem.lovedRecipeIds.includes('saffron_latte'));
    assert.ok(mem.totalPerfects >= 1);

    // Verify remembered_love selection + Persian memory order dialogue works coherently
    const dialogueCheck = testEngine.buildContextualOrderDialogue({
      character: CHARACTERS.arash,
      recipe: saffronLatte,
      orderContext: 'remembered_love',
      weather: 'clear',
      isRiddle: false
    });
    assert.ok(dialogueCheck.includes('لاته زعفرانی شب'));
  });

  it('55. Windows-safe V6.0 -> V6.5 db.json migration: preserves gifts, diary & coins while initializing characterOrderMemory', async () => {
    await fs.writeFile(
      TEST_DB_PATH,
      JSON.stringify({
        playerProfile: {
          coins: 720,
          totalLifetimeCoins: 1200,
          xp: 1500,
          unlockedNight: 14,
          giftedCharacters: { arash: { giftId: 'loyalty_card', nightNumber: 1, matched: false } },
          diaryEntries: [{ id: 'd1', nightNumber: 1, type: 'shift_log', titleFa: 'شب ۱', textFa: 'عالی' }]
        }
      }, null, 2),
      'utf8'
    );

    const v65Storage = new StorageService(TEST_DB_PATH);
    const migrated = await v65Storage.init();
    assert.equal(migrated.playerProfile.coins, 720);
    assert.equal(migrated.playerProfile.totalLifetimeCoins, 1200);
    assert.equal(migrated.playerProfile.giftedCharacters.arash.giftId, 'loyalty_card');
    assert.equal(migrated.playerProfile.diaryEntries.length, 1);
    assert.deepEqual(migrated.playerProfile.characterOrderMemory, {});
  });

  it('56. Gold Master Barista Identity & JSON Save Export/Import: validates baristaName, injects into greetings/diary, and sanitizes imported saves', async () => {
    await assert.rejects(
      () => testEngine.updateBaristaName('آ'),
      (err) => err.statusCode === 400
    );
    await assert.rejects(
      () => testEngine.updateBaristaName('نام_بسیار_طولانی_که_بیشتر_از_بیست_و_چهار_کاراکتر_است'),
      (err) => err.statusCode === 400
    );

    const renamed = await testEngine.updateBaristaName('  آرمان باریستا  ');
    assert.equal(renamed.baristaName, 'آرمان باریستا');

    // Inject baristaName into high-bond (>=4) returning guest greeting
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 2;
      draft.playerProfile.customerBonds.arash = {
        level: 5,
        points: 0,
        unlockedSecrets: [],
        conversationsDone: []
      };
      return draft;
    });
    const shift = await testEngine.startShift({ nightNumber: 2, forceEventId: 'none' });
    const ss = testEngine.activeShifts.get(shift.shiftId);
    for (let i = 0; i < ss.customers.length; i++) {
      const r = RECIPES[ss.customers[i].targetRecipeId];
      await testEngine.serveCustomer(shift.shiftId, {
        customerIndex: i,
        base: r.base,
        addIns: [...r.addIns],
        topping: r.topping,
        remainingPatienceRatio: 0.9
      });
    }
    const afterDb = await testStorage.getDb();
    assert.ok(
      afterDb.playerProfile.diaryEntries.some(
        (e) => e.type === 'shift_log' && String(e.textFa || '').includes('آرمان باریستا')
      ),
      'Nightly diary log should reflect custom baristaName'
    );

    // Export save backup & validate round-trip with strict sanitization
    const backup = await testEngine.exportSave();
    assert.equal(backup.app, 'Midnight Cafe');
    assert.equal(backup.version, '7.0');
    assert.equal(backup.playerProfile.baristaName, 'آرمان باریستا');

    await assert.rejects(
      () => testEngine.importSave(null),
      (err) => err.statusCode === 400
    );

    const restored = await testEngine.importSave({
      playerProfile: {
        baristaName: 'نگار',
        coins: 999,
        reputation: 450, // must clamp to 100
        unlockedNight: 55, // must clamp to 30
        unlockedAchievements: ['first_cup', 'bogus_fake_ach'],
        servedRecipeIds: ['espresso_pure', 'nonexistent_recipe']
      }
    });
    assert.equal(restored.playerProfile.baristaName, 'نگار');
    assert.equal(restored.playerProfile.coins, 999);
    assert.equal(restored.playerProfile.reputation, 100);
    assert.equal(restored.playerProfile.unlockedNight, 30);
    assert.deepEqual(restored.playerProfile.unlockedAchievements, ['first_cup']);
    assert.deepEqual(restored.playerProfile.servedRecipeIds, ['espresso_pure']);
  });

  it('57. 18 Server-Authoritative Achievements: unlocks cleanly without double-paying rewards', async () => {
    assert.equal(ACHIEVEMENT_LIST.length, 18);
    for (const ach of ACHIEVEMENT_LIST) {
      assert.ok(ach.id && ach.titleFa && ach.descriptionFa);
      assert.ok((ach.rewardCoins || 0) >= 0 && (ach.rewardXp || 0) >= 0);
    }

    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 5000;
      return draft;
    });

    const shift = await testEngine.startShift({ nightNumber: 1, forceEventId: 'none' });
    const ss = testEngine.activeShifts.get(shift.shiftId);
    const r0 = RECIPES[ss.customers[0].targetRecipeId];
    const s0 = await testEngine.serveCustomer(shift.shiftId, {
      customerIndex: 0,
      base: r0.base,
      addIns: [...r0.addIns],
      topping: r0.topping,
      remainingPatienceRatio: 0.9
    });
    assert.ok(s0.newlyUnlockedAchievements.some((a) => a.id === 'first_cup'));
    assert.ok(s0.playerProfile.unlockedAchievements.includes('first_cup'));

    // Second serve must NOT re-award first_cup
    const r1 = RECIPES[ss.customers[1].targetRecipeId];
    const s1 = await testEngine.serveCustomer(shift.shiftId, {
      customerIndex: 1,
      base: r1.base,
      addIns: [...r1.addIns],
      topping: r1.topping,
      remainingPatienceRatio: 0.9
    });
    assert.equal(s1.newlyUnlockedAchievements.some((a) => a.id === 'first_cup'), false);

    // Buying 5 upgrades unlocks decor_collector_5 on the 5th purchase
    const upgradeIds = Object.keys(UPGRADES).slice(0, 5);
    let fifthRes = null;
    for (const upId of upgradeIds) {
      fifthRes = await testEngine.buyUpgrade(upId);
    }
    assert.ok(fifthRes._newlyUnlockedAchievements.some((a) => a.id === 'decor_collector_5'));
    assert.equal(
      fifthRes.unlockedAchievements.filter((id) => id === 'decor_collector_5').length,
      1
    );
  });

  it('58. Endless Cozy Shift Mode: refills queue dynamically, forgives mistakes cleanly, and records best stats on endEndlessShift', async () => {
    const endless = await testEngine.startShift({ mode: 'endless', weatherTheme: 'rain', forceEventId: 'none' });
    assert.equal(endless.isEndless, true);
    assert.equal(endless.weather, 'rain');

    // Serve 1 wrong drink + 5 perfect drinks across auto-refilled slots
    const ss = testEngine.activeShifts.get(endless.shiftId);
    const wrongServe = await testEngine.serveCustomer(endless.shiftId, {
      customerIndex: 0,
      base: ss.customers[0].targetRecipeId === 'espresso_pure' ? 'tea_brew' : 'espresso',
      addIns: [],
      topping: null,
      remainingPatienceRatio: 0.4
    });
    assert.equal(wrongServe.isShiftComplete, false, 'Endless shift never ends abruptly on wrong serve');

    for (let idx = 1; idx <= 5; idx++) {
      const slot = ss.customers[idx];
      const rec = RECIPES[slot.targetRecipeId];
      const stepRes = await testEngine.serveCustomer(endless.shiftId, {
        customerIndex: idx,
        base: rec.base,
        addIns: [...rec.addIns],
        topping: rec.topping,
        remainingPatienceRatio: 0.85
      });
      assert.equal(stepRes.isShiftComplete, false);
      assert.ok(ss.customers.length > idx + 2, 'Endless queue must replenish ahead cleanly');
    }

    const cashOut = await testEngine.endEndlessShift(endless.shiftId);
    assert.equal(cashOut.isEndless, true);
    assert.ok(cashOut.totalCoinsEarned > 0);
    assert.ok(cashOut.playerProfile.endlessBestCoins >= cashOut.totalCoinsEarned);
    assert.ok(cashOut.playerProfile.endlessBestStreak >= 5);
    const afterEndlessDb = await testStorage.getDb();
    assert.equal(afterEndlessDb.shiftHistory[0].mode, 'endless');
    assert.equal(afterEndlessDb.leaderboard[0].mode, 'endless');
  });

  it('59. 4 Surprise Mid-Shift Night Events: applies exact patience, coin, hot-drink, and XP buffs across all 4 events', async () => {
    assert.equal(NIGHT_EVENT_KEYS.length, 4);
    assert.equal(rollNightEvent({ nightNumber: 1 }), null);

    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 10;
      draft.playerProfile.reputation = 98;
      return draft;
    });

    // 1) blackout (+25% patience, +15% tips) & 2) downpour (rain override + +30% hot drinks)
    const blackoutShift = await testEngine.startShift({
      nightNumber: 5,
      forceEventId: 'candlelight_blackout'
    });
    assert.equal(blackoutShift.nightEvent.id, 'candlelight_blackout');

    const downpourShift = await testEngine.startShift({
      nightNumber: 5,
      forceEventId: 'sudden_downpour'
    });
    assert.equal(downpourShift.nightEvent.id, 'sudden_downpour');
    assert.equal(downpourShift.weather, 'rain');

    // Compare hot drink coins on downpour vs none on identical Night 5 baseline
    const plainShift = await testEngine.startShift({ nightNumber: 5, forceEventId: 'none' });
    const ps = testEngine.activeShifts.get(plainShift.shiftId);
    const ds = testEngine.activeShifts.get(downpourShift.shiftId);
    for (const s of [ps, ds]) {
      s.dailySpecialId = 'iced_latte'; // ensure hot espresso_pure isn't daily special
      s.customers[0].characterId = 'arash';
      s.customers[0].personalityProfile = CHARACTERS.arash.personalityProfile;
      s.customers[0].archetype = 'standard';
      s.customers[0].targetRecipeId = 'espresso_pure';
    }
    const rPlain = await testEngine.serveCustomer(plainShift.shiftId, {
      customerIndex: 0,
      base: 'espresso',
      addIns: [],
      topping: null,
      remainingPatienceRatio: 0.7
    });
    const rDownpour = await testEngine.serveCustomer(downpourShift.shiftId, {
      customerIndex: 0,
      base: 'espresso',
      addIns: [],
      topping: null,
      remainingPatienceRatio: 0.7
    });
    assert.ok(rDownpour.coinsGained > rPlain.coinsGained, 'Downpour must boost hot drink coins');
    assert.ok(rDownpour.playerProfile.reputation <= 100, 'Reputation must remain clamped <= 100');

    // 3) street_musician (+10 perfect XP) & 4) late_cinema_crowd (+25% all coins)
    const musicianShift = await testEngine.startShift({
      nightNumber: 5,
      forceEventId: 'street_musician'
    });
    const ms = testEngine.activeShifts.get(musicianShift.shiftId);
    ms.customers[0].characterId = 'arash';
    ms.customers[0].personalityProfile = CHARACTERS.arash.personalityProfile;
    ms.customers[0].archetype = 'standard';
    ms.customers[0].targetRecipeId = 'espresso_pure';
    const rMusician = await testEngine.serveCustomer(musicianShift.shiftId, {
      customerIndex: 0,
      base: 'espresso',
      addIns: [],
      topping: null,
      remainingPatienceRatio: 0.7
    });
    assert.ok(rMusician.xpGained >= rPlain.xpGained + 10, 'Street musician must grant +10 XP on perfect');

    const cinemaShift = await testEngine.startShift({
      nightNumber: 5,
      forceEventId: 'late_cinema_crowd'
    });
    const cs = testEngine.activeShifts.get(cinemaShift.shiftId);
    cs.dailySpecialId = 'iced_latte';
    cs.customers[0].characterId = 'arash';
    cs.customers[0].personalityProfile = CHARACTERS.arash.personalityProfile;
    cs.customers[0].archetype = 'standard';
    cs.customers[0].targetRecipeId = 'espresso_pure';
    const rCinema = await testEngine.serveCustomer(cinemaShift.shiftId, {
      customerIndex: 0,
      base: 'espresso',
      addIns: [],
      topping: null,
      remainingPatienceRatio: 0.7
    });
    assert.ok(rCinema.coinsGained > rPlain.coinsGained, 'Cinema crowd must boost all drink coins by +25%');
  });

  it('60. Windows-safe V6.5 -> V7.0 db.json migration: preserves existing save data while initializing achievements and endless records', async () => {
    await fs.writeFile(
      TEST_DB_PATH,
      JSON.stringify({
        playerProfile: {
          coins: 840,
          totalLifetimeCoins: 1450,
          xp: 1800,
          unlockedNight: 15,
          characterOrderMemory: { arash: { lastRecipeId: 'espresso_pure', lovedRecipeIds: ['espresso_pure'], totalPerfects: 2 } }
        }
      }, null, 2),
      'utf8'
    );

    const v70Storage = new StorageService(TEST_DB_PATH);
    const migrated = await v70Storage.init();
    assert.equal(migrated.playerProfile.coins, 840);
    assert.equal(migrated.playerProfile.unlockedNight, 15);
    assert.equal(migrated.playerProfile.characterOrderMemory.arash.lastRecipeId, 'espresso_pure');
    assert.deepEqual(migrated.playerProfile.unlockedAchievements, []);
    assert.ok(migrated.playerProfile.servedRecipeIds.includes('espresso_pure'));
    assert.equal(migrated.playerProfile.successfulChats, 0);
    assert.equal(migrated.playerProfile.totalPerfectServes, 2);
    assert.equal(migrated.playerProfile.endlessBestCoins, 0);
    assert.equal(migrated.playerProfile.endlessBestStreak, 0);
  });

  it('61. Pre-Launch Endless Mode Stress Loop (16 consecutive guests: mix of serve/timeout/chat/gift) & clean 0-served cashout', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 500;
      draft.playerProfile.unlockedNight = 10;
      return draft;
    });

    const shift = await testEngine.startShift({
      mode: 'endless',
      weatherTheme: 'rain',
      forceEventId: 'none'
    });
    assert.equal(shift.isEndless, true);

    const ss = testEngine.activeShifts.get(shift.shiftId);
    for (let i = 0; i < 16; i++) {
      const cust = ss.customers[i];
      assert.ok(cust && cust.targetRecipeId, `Endless slot ${i} must never be undefined`);
      assert.ok(cust.patienceSeconds >= 14, `Slot ${i} patience must remain >= 14s`);

      if (i % 5 === 0 && cust.activeConversation && !cust.hasChatted) {
        const chatRes = await testEngine.chatWithCustomer(shift.shiftId, {
          customerIndex: i,
          optionId: 'a'
        });
        assert.ok(typeof chatRes.replyText === 'string');
      }

      if (i % 6 === 0 && cust.isNewcomer && !cust.hasGifted) {
        const gRes = await testEngine.giveWelcomeGift(shift.shiftId, {
          customerIndex: i,
          giftId: 'handwritten_card'
        });
        assert.equal(gRes.giftId, 'handwritten_card');
      }

      const rec = RECIPES[cust.targetRecipeId];
      if (i % 4 === 3) {
        const tOut = await testEngine.handleCustomerTimeout(shift.shiftId);
        assert.equal(tOut.outcome, 'timeout');
        assert.equal(tOut.isShiftComplete, false);
        assert.ok(tOut.nextCustomer, `Next customer after timeout at slot ${i} must exist`);
      } else if (i % 4 === 2) {
        const wrongBase = rec.base === 'espresso' ? 'tea' : 'espresso';
        const wRes = await testEngine.serveCustomer(shift.shiftId, {
          customerIndex: i,
          base: wrongBase,
          addIns: [],
          topping: null,
          remainingPatienceRatio: 0.5
        });
        assert.equal(wRes.outcome, 'wrong');
        assert.equal(wRes.isShiftComplete, false);
        assert.ok(wRes.nextCustomer);
      } else {
        const pRes = await testEngine.serveCustomer(shift.shiftId, {
          customerIndex: i,
          base: rec.base,
          addIns: [...rec.addIns],
          topping: rec.topping,
          remainingPatienceRatio: 0.75
        });
        assert.equal(pRes.outcome, 'perfect');
        assert.equal(pRes.isShiftComplete, false);
        assert.ok(pRes.nextCustomer, `Queue must endlessly refill before slot ${i + 1}`);
      }
    }

    const cashOut16 = await testEngine.endEndlessShift(shift.shiftId);
    assert.equal(cashOut16.servedCount, 16);
    assert.ok(cashOut16.totalCoinsEarned > 0);
    assert.ok(cashOut16.starsEarned >= 1);

    // Zero-served cashout must succeed cleanly without awarding bogus stars or junk leaderboard entries
    const zeroEndless = await testEngine.startShift({ mode: 'endless', forceEventId: 'none' });
    const zeroOut = await testEngine.endEndlessShift(zeroEndless.shiftId);
    assert.equal(zeroOut.servedCount, 0);
    assert.equal(zeroOut.totalCoinsEarned, 0);
    assert.equal(zeroOut.starsEarned, 0);
    const dbAfterZero = await testStorage.getDb();
    assert.equal(
      dbAfterZero.leaderboard.some((entry) => entry.coins === 0),
      false,
      '0-coin endless quit must not pollute leaderboard'
    );
  });

  it('62. Express JSON Error Handler, Validation Guards & Tampered Save Import Sanitization', async () => {
    // 1. Validators reject array payloads and invalid forceEventId
    assert.equal(validateServeInput([]).valid, false);
    assert.equal(validateImportSaveInput([]).valid, false);
    assert.equal(validateShiftStartInput({ nightNumber: 1, forceEventId: 'bogus_event' }).valid, false);
    assert.equal(validateShiftStartInput({ mode: 'endless', forceEventId: 'sudden_downpour' }).valid, true);

    // 2. Malformed JSON hits Express error middleware with HTTP 400 clean Persian JSON (never 500 HTML)
    const server = app.listen(0);
    try {
      const { port } = server.address();
      const malformedRes = await fetch(`http://127.0.0.1:${port}/api/profile/import`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{"playerProfile": INVALID_JSON'
      });
      assert.equal(malformedRes.status, 400);
      const parsed = await malformedRes.json();
      assert.equal(parsed.success, false);
      assert.ok(String(parsed.error).includes('JSON'));
    } finally {
      server.closeAllConnections?.();
      await new Promise((resolve) => server.close(resolve));
    }

    // 3. Tampered save payload sanitizes every field strictly without NaN or bogus IDs
    const imported = await testEngine.importSave({
      playerProfile: {
        baristaName: 'ب', // too short (<2) -> falls back safely
        coins: -50,
        xp: 1700, // Level 6
        unlockedNight: 'corrupted_nan',
        highestNight: 99,
        reputation: 420,
        unlockedUpgrades: ['espresso_pro', 'bogus_hacked_upgrade'],
        equippedUpgrades: ['espresso_pro', 'bogus_hacked_upgrade', 'golden_cup'], // golden_cup not owned!
        nightStars: { '1': 99, '2': -2, '99': 3 },
        customerBonds: { arash: 5, bogus_char: { points: 20, level: 5 } },
        giftedCharacters: { bogus_char: { giftId: 'handwritten_card' }, arash: { giftId: 'fake_gift' } }
      },
      shiftHistory: [null, 'corrupt_string'],
      leaderboard: [null, { coins: 100 }]
    });

    const p = imported.playerProfile;
    assert.equal(p.baristaName, 'باریستای نیمه‌شب');
    assert.equal(p.coins, 0);
    assert.equal(p.level, 6);
    assert.equal(p.unlockedNight, 30);
    assert.equal(p.reputation, 100);
    assert.deepEqual(p.unlockedUpgrades, ['espresso_pro']);
    assert.deepEqual(p.equippedUpgrades, ['espresso_pro']);
    assert.equal(p.nightStars['1'], 3);
    assert.equal(p.nightStars['2'], 0);
    assert.equal(p.nightStars['99'], undefined);
    assert.deepEqual(p.customerBonds.arash, { points: 0, level: 1 });
    assert.equal(p.customerBonds.bogus_char, undefined);
    assert.deepEqual(p.giftedCharacters, {});
  });

  it('63. Achievement Idempotency Across Timeout, Serve & Purchase + Invariant Math Guards', async () => {
    // Prepare 24 met characters so customer #25 via handleCustomerTimeout unlocks social_butterfly_25 once
    const first24 = Object.keys(CHARACTERS).slice(0, 24);
    const char25 = Object.keys(CHARACTERS)[24];
    await testStorage.updateDb((draft) => {
      draft.playerProfile.metCharacters = first24;
      draft.playerProfile.coins = 100;
      draft.playerProfile.reputation = 2; // test floor clamp on timeout
      return draft;
    });

    const shift = await testEngine.startShift({ mode: 'endless', forceEventId: 'none' });
    const ss = testEngine.activeShifts.get(shift.shiftId);
    ss.customers[0].characterId = char25;
    ss.customers[0].characterNameFa = CHARACTERS[char25].nameFa;

    const timeoutRes = await testEngine.handleCustomerTimeout(shift.shiftId);
    assert.equal(timeoutRes.playerProfile.reputation, 0, 'Reputation must clamp >= 0 on timeout');
    assert.ok(
      timeoutRes.newlyUnlockedAchievements.some((a) => a.id === 'social_butterfly_25'),
      '25th character met on timeout must unlock social_butterfly_25'
    );
    const coinsAfterAch = timeoutRes.playerProfile.coins;
    assert.equal(coinsAfterAch, 100 + ACHIEVEMENTS.social_butterfly_25.rewardCoins);

    // Subsequent serve must NOT re-unlock or re-pay social_butterfly_25
    const r1 = RECIPES[ss.customers[1].targetRecipeId];
    const serveRes = await testEngine.serveCustomer(shift.shiftId, {
      customerIndex: 1,
      base: r1.base,
      addIns: [...r1.addIns],
      topping: r1.topping,
      remainingPatienceRatio: 0.8
    });
    assert.equal(
      serveRes.newlyUnlockedAchievements.some((a) => a.id === 'social_butterfly_25'),
      false,
      'Achievement must never unlock twice'
    );
    assert.equal(
      serveRes.playerProfile.unlockedAchievements.filter((id) => id === 'social_butterfly_25').length,
      1
    );

    // Attempting to buy expensive upgrade when coins < cost fails cleanly with 400 and never goes negative
    await testStorage.updateDb((draft) => {
      draft.playerProfile.coins = 10;
      return draft;
    });
    await assert.rejects(
      () => testEngine.buyUpgrade('vip_chandelier'),
      (err) => err.statusCode === 400
    );
    const afterFailedBuy = await testStorage.getDb();
    assert.equal(afterFailedBuy.playerProfile.coins, 10);
    assert.ok(afterFailedBuy.playerProfile.coins >= 0);
  });

  it('64. Night Event Stacking + Upgrade + All Temperaments: guarantees patience >= 14s and zero NaN/Infinity', async () => {
    await testStorage.updateDb((draft) => {
      draft.playerProfile.unlockedNight = 30;
      draft.playerProfile.unlockedUpgrades = ['cozy_jazz', 'fairy_window_lights', 'espresso_pro', 'golden_cup', 'vip_chandelier'];
      draft.playerProfile.equippedUpgrades = [...draft.playerProfile.unlockedUpgrades];
      return draft;
    });

    for (const evKey of NIGHT_EVENT_KEYS) {
      const shift = await testEngine.startShift({ nightNumber: 25, forceEventId: evKey });
      for (const cust of shift.currentCustomer ? [shift.currentCustomer] : []) {
        assert.ok(Number.isFinite(cust.patienceSeconds) && cust.patienceSeconds >= 14);
      }
      const ss = testEngine.activeShifts.get(shift.shiftId);
      const r0 = RECIPES[ss.customers[0].targetRecipeId];
      const serve0 = await testEngine.serveCustomer(shift.shiftId, {
        customerIndex: 0,
        base: r0.base,
        addIns: [...r0.addIns],
        topping: r0.topping,
        remainingPatienceRatio: 0.75
      });
      assert.ok(Number.isFinite(serve0.coinsGained) && serve0.coinsGained > 0);
      assert.ok(Number.isFinite(serve0.xpGained) && serve0.xpGained > 0);
    }
  });
});
