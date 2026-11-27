/**
 * Game Engine 2.0 for Midnight Cafe (کافه نیمه‌شب)
 * 
 * Server-authoritative shift lifecycle, 5-night progression map, 1-3 star ratings,
 * customer bond levels, barista XP & rank titles, and visible cafe decor upgrades.
 */

import { RECIPES, INGREDIENTS } from '../data/recipes.js';
import { CHARACTERS, getEligibleCharactersForNight } from '../data/characters.js';
import { UPGRADES } from '../data/upgrades.js';
import { NIGHTS } from '../data/nights.js';
import { STORY_CHAPTERS, FINALE_EPILOGUE, LIFE_MILESTONES, getPreShiftVignette, generateNightlyDiaryEntry } from '../data/story.js';
import { WELCOME_GIFTS, PREFERRED_GIFT_REACTIONS, WARM_GIFT_FALLBACK_REACTIONS, GIFT_MEMORY_CALLBACKS } from '../data/gifts.js';
import { TEMPERAMENTS } from '../data/personalities.js';
import { ACHIEVEMENTS, ACHIEVEMENT_LIST } from '../data/achievements.js';
import { NIGHT_EVENTS, rollNightEvent } from '../data/nightEvents.js';
import { SPECIALTY_ORDER_TEMPLATES, COMMON_ORDER_HINTS } from '../data/dialogues.js';

export const LEVEL_RANKS = [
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

export function getRankForXp(xp) {
  let rank = LEVEL_RANKS[0];
  for (const r of LEVEL_RANKS) {
    if (xp >= r.minXp) {
      rank = r;
    }
  }
  return rank;
}

class GameEngine {
  constructor(storage) {
    if (!storage) {
      throw new Error('GameEngine requires a storage adapter');
    }
    this.storage = storage;
    this.activeShifts = new Map();
  }

  normalizeAddIns(addIns) {
    if (!Array.isArray(addIns)) return [];
    return [...new Set(addIns)].sort();
  }

  /**
   * Build exact Persian ingredient formula hint for any of the 28 recipes
   */
  deriveRecipeHint(recipeId) {
    if (COMMON_ORDER_HINTS[recipeId]) return COMMON_ORDER_HINTS[recipeId];
    if (SPECIALTY_ORDER_TEMPLATES[recipeId]?.hintFa) return SPECIALTY_ORDER_TEMPLATES[recipeId].hintFa;
    const recipe = RECIPES[recipeId];
    if (!recipe) return '';
    const parts = [];
    if (recipe.base && INGREDIENTS[recipe.base]?.nameFa) {
      parts.push(INGREDIENTS[recipe.base].nameFa);
    }
    for (const addId of recipe.addIns || []) {
      if (INGREDIENTS[addId]?.nameFa) parts.push(INGREDIENTS[addId].nameFa);
    }
    if (recipe.topping && INGREDIENTS[recipe.topping]?.nameFa) {
      parts.push(INGREDIENTS[recipe.topping].nameFa);
    } else if ((recipe.addIns || []).length === 0) {
      parts.push('بدون افزودنی یا رویه');
    } else {
      parts.push('بدون رویه');
    }
    return parts.join(' + ');
  }

  /**
   * Smart weighted order selector combining Taste Memory, Signature Loyalty, Daily Specials,
   * Weather Cravings, and Spontaneous Random Exploration with shift anti-repetition.
   */
  selectDynamicOrderForCustomer({
    character,
    nightConfig,
    allowedList = [],
    dailySpecialId = null,
    profile = {},
    recentShiftRecipes = [],
    slotIndex = 0
  }) {
    const validAllowed = allowedList.filter((rid) => Boolean(RECIPES[rid]));
    const poolBase = validAllowed.length > 0 ? validAllowed : ['espresso_pure'];
    const nonDisliked = poolBase.filter((rid) => rid !== character.dislikedRecipeId);
    const activePool = nonDisliked.length > 0 ? nonDisliked : poolBase;

    const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const orderMemory = profile?.characterOrderMemory?.[character.id] || {
      lastRecipeId: null,
      lovedRecipeIds: [],
      totalPerfects: 0
    };
    const pProfile = character.personalityProfile || {};
    const loyaltyWeight = typeof pProfile.orderLoyaltyWeight === 'number' ? pProfile.orderLoyaltyWeight : 0.6;

    const lovedNonFav = (orderMemory.lovedRecipeIds || []).filter(
      (rid) => activePool.includes(rid) && rid !== character.favoriteRecipeId
    );
    const allLovedValid = (orderMemory.lovedRecipeIds || []).filter((rid) => activePool.includes(rid));
    const signaturePool = [character.favoriteRecipeId, character.comfortRecipeId].filter(
      (rid) => rid && poolBase.includes(rid)
    );
    const charOrderRecipes = (character.directOrders || [])
      .map((ord) => ord.recipeId)
      .filter((rid) => activePool.includes(rid));

    let chosenRecipeId = null;
    let orderContext = 'favorite';

    const chooseDynamicBranch = () => {
      const subRoll = Math.random();
      const weather = nightConfig?.weather || 'clear';
      const isChilly = ['rain', 'snow', 'thunderstorm', 'fog'].includes(weather);

      if (subRoll < 0.30 && dailySpecialId && activePool.includes(dailySpecialId)) {
        return { recipeId: dailySpecialId, orderContext: 'daily_special' };
      }

      if (subRoll < 0.65) {
        const weatherPool = activePool.filter((rid) => {
          const rec = RECIPES[rid];
          if (!rec) return false;
          if (isChilly) return rec.temperature === 'hot';
          return rec.temperature === 'cold' || ['saffron_brew', 'hibiscus', 'matcha'].includes(rec.base);
        });
        if (weatherPool.length > 0) {
          const nonRepeatWeather = weatherPool.filter((rid) => rid !== orderMemory.lastRecipeId);
          return {
            recipeId: pickRandom(nonRepeatWeather.length > 0 ? nonRepeatWeather : weatherPool),
            orderContext: 'weather_craving'
          };
        }
      }

      const freshRandomPool = activePool.filter((rid) => rid !== orderMemory.lastRecipeId);
      const randomPool = freshRandomPool.length > 0 ? freshRandomPool : activePool;
      return {
        recipeId: pickRandom(randomPool),
        orderContext: 'spontaneous_random'
      };
    };

    if (Math.random() < loyaltyWeight) {
      // Branch 1: Familiar / Previously Loved Memory or Signature Favorite
      if (lovedNonFav.length > 0 && Math.random() < 0.60) {
        chosenRecipeId = pickRandom(lovedNonFav);
        orderContext = 'remembered_love';
      } else if (allLovedValid.length > 0 && Math.random() < 0.35) {
        chosenRecipeId = pickRandom(allLovedValid);
        orderContext = 'remembered_love';
      } else if (signaturePool.length > 0) {
        const nonLastSig = signaturePool.filter((rid) => rid !== orderMemory.lastRecipeId);
        chosenRecipeId = pickRandom(nonLastSig.length > 0 ? nonLastSig : signaturePool);
        orderContext = 'favorite';
      } else if (charOrderRecipes.length > 0) {
        chosenRecipeId = charOrderRecipes[slotIndex % charOrderRecipes.length];
        orderContext = 'favorite';
      } else {
        const dyn = chooseDynamicBranch();
        chosenRecipeId = dyn.recipeId;
        orderContext = dyn.orderContext;
      }
    } else {
      // Branch 2: Dynamic Mood / Special / Weather / Spontaneous Exploration
      const dyn = chooseDynamicBranch();
      chosenRecipeId = dyn.recipeId;
      orderContext = dyn.orderContext;
    }

    // Anti-repetition guard: never serve 3 consecutive identical orders when variety exists
    if (
      recentShiftRecipes.length >= 2 &&
      recentShiftRecipes[recentShiftRecipes.length - 1] === chosenRecipeId &&
      recentShiftRecipes[recentShiftRecipes.length - 2] === chosenRecipeId &&
      activePool.length > 1
    ) {
      const distinctPool = activePool.filter((rid) => rid !== chosenRecipeId);
      if (distinctPool.length > 0) {
        chosenRecipeId = pickRandom(distinctPool);
        if (orderContext === 'favorite') {
          orderContext = 'spontaneous_random';
        }
      }
    }

    return {
      recipeId: chosenRecipeId || activePool[0],
      orderContext
    };
  }

  /**
   * Build personality-matched Persian order line reflecting context (never contradicting targetRecipe)
   */
  buildContextualOrderDialogue({ character, recipe, orderContext, weather = 'clear', isRiddle = false }) {
    const temperament = character.personalityProfile?.temperament || 'warm_forgiving';
    const hintText = this.deriveRecipeHint(recipe.id);

    // Classic signature order uses the character's curated direct/narrative banks when available
    if (orderContext === 'favorite') {
      const bank = isRiddle ? character.narrativeOrders || [] : character.directOrders || [];
      const exactMatch = bank.find((o) => o.recipeId === recipe.id);
      if (exactMatch?.dialogueFa) {
        return exactMatch.dialogueFa;
      }
      if (SPECIALTY_ORDER_TEMPLATES[recipe.id]) {
        return isRiddle
          ? SPECIALTY_ORDER_TEMPLATES[recipe.id].riddleFa
          : SPECIALTY_ORDER_TEMPLATES[recipe.id].directFa;
      }
    }

    if (isRiddle) {
      const riddleOpeners = {
        remembered_love: 'دفعه قبل طعم فوق‌العاده‌ای برام ساختی که از یادم نرفته؛ امشب هم دقیقاً همون ترکیب رو می‌خوام:',
        daily_special: 'شنیدم پیشنهاد ویژه امشبت محشره! همون دستور خاص امشب رو برام بساز:',
        weather_craving: 'با این هوای امشب دقیقاً هوس این ترکیب خاص افتاده به جونم:',
        spontaneous_random: 'امشب دلم تنوع و طعم تازه می‌خواد؛ ببین می‌تونی این معما رو بسازی:',
        favorite: 'امشب مثل همیشه حواست به ترکیب دقیق این فنجان باشه:'
      };
      return `${riddleOpeners[orderContext] || riddleOpeners.spontaneous_random} ${hintText}.`;
    }

    const rName = `«${recipe.nameFa}»`;
    const isCold = recipe.temperature === 'cold';

    if (orderContext === 'remembered_love') {
      const lines = {
        impatient: `زودتر همون ${rName} دفعه قبل رو بزن رفیق؛ طعمش هنوز زیر زبونمه و عجله دارم!`,
        irritable: `به ندرت چیزی باب میلم درمیاد، اما اون ${rName} شب پیش عجب چیزی شد؛ دوباره همونو بی‌نقص بساز.`,
        carefree: `راستش هنوز کیف ${rName} که سری قبل دادی تو سرمه؛ یه بار دیگه با حوصله همونو برام بریز.`,
        perfectionist: `دفعه قبل ${rName} رو با دقت کامل ساختی و عالی شد؛ امشب هم دقیقاً به همون استاندارد می‌خوامش.`,
        warm_forgiving: `میدونی، اون ${rName} که دفعه پیش برام زدی تمام خستگیم رو درآورد؛ لطفاً امشب هم همونو بده عزیزم.`,
        moody_sensitive: `توی خاطراتم مونده چقدر ${rName} قبلی‌ت حالمو خوب کرد... میشه امشب هم همون حالِ خوب رو تکرار کنیم؟`,
        adventurous: `بین همه مزه‌هایی که امتحان کردم، اون ${rName} دست‌پخت خودت عجیب چسبید؛ دوباره بزن!`
      };
      return lines[temperament] || lines.warm_forgiving;
    }

    if (orderContext === 'daily_special') {
      const lines = {
        impatient: `تابلوی ویژه امشب چشمم رو گرفت — یه ${rName} سریع برام بذار، لطفاً!`,
        irritable: `ببینم این ${rName} ویژه امشب واقعاً به تعریفش می‌ارزه یا فقط اسمه!`,
        carefree: `روی تخته نوشتی پیشنهاد ویژه امشب ${rName} است؛ من که پایه‌ام، یه دونه بذار رفیق.`,
        perfectionist: `چون ${rName} رو انتخاب ویژه امشب گذاشتی، حتماً دستپخت امضات توشه؛ دقیق آماده‌ش کن.`,
        warm_forgiving: `چه ذوقی داری برای ویژه امشب! لطفاً یه ${rName} از همین سفارش خاصت برام بریز.`,
        moody_sensitive: `امشب حوصله تصمیم گرفتن نداشتم، ${rName} ویژه روی تخته نجاتم داد؛ همونو بدی ممنونت میشم.`,
        adventurous: `پیشنهاد ویژه امشب یعنی چیز تازه! بی‌درنگ یه ${rName} بزن تست کنیم!`
      };
      return lines[temperament] || lines.warm_forgiving;
    }

    if (orderContext === 'weather_craving') {
      const weatherDesc =
        weather === 'snow'
          ? 'برف بیرون'
          : weather === 'rain' || weather === 'thunderstorm'
            ? 'بارون و صدای خیابان'
            : weather === 'fog'
              ? 'مه غلیظ کوچه'
              : 'شبِ پرستاره کوچه';

      if (isCold) {
        return temperament === 'impatient'
          ? `هوای ${weatherDesc} امشب یه ${rName} خنک می‌طلبه — فقط سریع لطفاً!`
          : `توی این ${weatherDesc}، یه ${rName} خنک و باطراوت بدجوری می‌چسبه!`;
      }
      const lines = {
        impatient: `با این ${weatherDesc} یه ${rName} داغ لازم دارم که سریع راه بیفتم.`,
        irritable: `این ${weatherDesc} اعصاب نذاشته؛ یه ${rName} درست‌وحسابی بده بلکه گرم شم!`,
        carefree: `چه کیفی داره توی ${weatherDesc} یه ${rName} دستت باشه و آروم بنشینی...`,
        perfectionist: `برای هوای ${weatherDesc} هیچ چیز مثل یک ${rName} با عطر متوازن جواب نمی‌ده.`,
        warm_forgiving: `سوزِ ${weatherDesc} رو ببین... یه ${rName} گرم از دست‌های خودت حالم رو جا میاره.`,
        moody_sensitive: `${weatherDesc} همیشه منو توی فکر می‌بره؛ یه ${rName} گرم شاید این دلشوره رو کم کنه.`,
        adventurous: `به بهانه ${weatherDesc} می‌خوام امشب یه ${rName} خاص رو تجربه کنم!`
      };
      return lines[temperament] || lines.warm_forgiving;
    }

    // spontaneous_random
    const randomLines = {
      impatient: `حوصله فکر کردن به همیشه رو ندارم — سریع یه ${rName} بزن، امشب هوس تغییر کردم!`,
      irritable: `از تکراری خوردن خسته شدم؛ یه ${rName} آماده کن ببینم سلیقه جدیدم چطور درمیاد.`,
      carefree: `امشب تصمیم گرفتم رها کنم و بی‌حساب‌کتاب یه ${rName} امتحان کنم؛ ببینیم چه طعمی میشه!`,
      perfectionist: `می‌خوام امشب خارج از روال همیشه یه ${rName} سفارش بدم؛ تمام ظرافتش رو رعایت کن.`,
      warm_forgiving: `امشب دوست دارم سلیقه‌ام رو بهت بسپرم و یه ${rName} تازه رو مهمونت بشم.`,
      moody_sensitive: `نمی‌دونم چرا یهویی دلم خواست امشب از عادتم بزنم بیرون و ${rName} بخورم...`,
      adventurous: `قانون من اینه که هر شب یه کشف تازه داشته باشم! امشب نوبت ${rName} است!`
    };
    return randomLines[temperament] || randomLines.adventurous;
  }

  /**
   * Evaluate a customer drink strictly and fairly
   */
  evaluateDrink(targetRecipeId, playerDrink) {
    const target = RECIPES[targetRecipeId];
    if (!target) {
      return { matchType: 'wrong', reason: 'دستور نوشیدنی یافت نشد.' };
    }

    const playerBase = playerDrink.base || null;
    const playerTopping = playerDrink.topping || null;
    const playerAddIns = this.normalizeAddIns(playerDrink.addIns);
    const targetAddIns = this.normalizeAddIns(target.addIns);

    const baseMatches = playerBase === target.base;
    const toppingMatches = playerTopping === (target.topping || null);

    const targetSet = new Set(targetAddIns);
    const playerSet = new Set(playerAddIns);

    const missingAddIns = targetAddIns.filter((x) => !playerSet.has(x));
    const extraAddIns = playerAddIns.filter((x) => !targetSet.has(x));
    const addInsMatch = missingAddIns.length === 0 && extraAddIns.length === 0;

    // 1. Perfect Match
    if (baseMatches && toppingMatches && addInsMatch) {
      return {
        matchType: 'perfect',
        baseMatches,
        toppingMatches,
        addInsMatch,
        missingAddIns: [],
        extraAddIns: []
      };
    }

    // 2. Close Match (Correct base + at most 1 minor error in add-ins or topping)
    if (baseMatches) {
      const totalErrors =
        (toppingMatches ? 0 : 1) +
        missingAddIns.length +
        extraAddIns.length;

      if (totalErrors === 1) {
        return {
          matchType: 'close',
          baseMatches,
          toppingMatches,
          addInsMatch,
          missingAddIns,
          extraAddIns,
          errorsCount: totalErrors
        };
      }
    }

    // 3. Wrong Drink
    return {
      matchType: 'wrong',
      baseMatches,
      toppingMatches,
      addInsMatch,
      missingAddIns,
      extraAddIns
    };
  }

  /**
   * Generate a shift mini-mission
   */
  generateMission(nightNumber) {
    const missions = [
      {
        id: 'perfect_streak',
        titleFa: '۳ نوشیدنی بی‌نقص پشت سر هم سرو کن',
        target: 3,
        current: 0,
        completed: false,
        bonusCoins: 35,
        bonusXp: 60
      },
      {
        id: 'earn_coins',
        titleFa: 'حداقل ۱۲۰ سکه در این شب جمع کن',
        target: 120,
        current: 0,
        completed: false,
        bonusCoins: 40,
        bonusXp: 60
      },
      {
        id: 'no_timeout',
        titleFa: 'بدون ناراحت کردن هیچ مشتری شیفت را تمام کن',
        target: 0,
        current: 0,
        completed: false,
        bonusCoins: 30,
        bonusXp: 60
      }
    ];

    const idx = (nightNumber - 1) % missions.length;
    return JSON.parse(JSON.stringify(missions[idx]));
  }

  /**
   * Ensure character is recorded in persistent metCharacters discovery list
   */
  recordMetCharacter(profile, characterId) {
    if (!characterId || !profile) return;
    if (!Array.isArray(profile.metCharacters)) {
      profile.metCharacters = [];
    }
    if (!profile.metCharacters.includes(characterId)) {
      profile.metCharacters.push(characterId);
    }
  }

  /**
   * Shared helper to increment customer bond points & compute 1..5 level
   */
  applyCustomerBond(profile, characterId, deltaPoints = 1) {
    if (!profile.customerBonds) profile.customerBonds = {};
    if (!profile.customerBonds[characterId]) {
      profile.customerBonds[characterId] = { points: 0, level: 1 };
    }
    const bond = profile.customerBonds[characterId];
    const prevLvl = bond.level || 1;
    bond.points = (bond.points || 0) + deltaPoints;
    const nextLvl = Math.min(5, 1 + Math.floor(bond.points / 2));
    bond.level = nextLvl;
    return {
      bondLeveledUp: nextLvl > prevLvl,
      newBondLevel: nextLvl
    };
  }

  /**
   * Synchronize 6 real-life kiosk ledger milestones based on nights & cumulative lifetime coins
   */
  syncLifeMilestones(profile) {
    if (!profile) return [];
    if (!Array.isArray(profile.lifeMilestonesClaimed)) {
      profile.lifeMilestonesClaimed = [];
    }
    const highestNight = Math.max(profile.highestNight || 1, profile.unlockedNight || 1);
    const lifetimeCoins = Math.max(profile.totalLifetimeCoins || 0, profile.coins || 0);
    const hasDeed = Boolean(profile.ownedCafeDeed || (profile.nightStars?.['30'] || 0) >= 1);

    const newlyUnlocked = [];
    for (const ms of LIFE_MILESTONES) {
      if (profile.lifeMilestonesClaimed.includes(ms.id)) continue;
      const nightOk = highestNight >= ms.targetNight || (ms.requiresDeed && hasDeed);
      const coinsOk = lifetimeCoins >= ms.targetCoins || (ms.requiresDeed && hasDeed);
      if (nightOk && coinsOk) {
        profile.lifeMilestonesClaimed.push(ms.id);
        newlyUnlocked.push(ms);
      }
    }
    return newlyUnlocked;
  }

  /**
   * Build mixed shift queue prioritizing 1..3 unmet newcomers + returning regulars
   * with zero duplicate characters in the same night shift.
   */
  generateShiftQueue(nightNumber, profile, nightConfig) {
    const customerCount = nightConfig.customerCount || 5;
    const eligible = getEligibleCharactersForNight(nightNumber);
    const metSet = new Set(Array.isArray(profile.metCharacters) ? profile.metCharacters : []);
    const bonds = profile.customerBonds || {};

    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

    const exactNightNewcomers = shuffle(eligible.filter((ch) => !metSet.has(ch.id) && ch.unlockNight === nightNumber));
    const earlierNewcomers = shuffle(eligible.filter((ch) => !metSet.has(ch.id) && ch.unlockNight < nightNumber));
    const orderedNewcomers = [...exactNightNewcomers, ...earlierNewcomers];

    const picked = [];
    const pickedIds = new Set();
    const addCandidate = (char) => {
      if (!char || pickedIds.has(char.id) || picked.length >= customerCount) return false;
      pickedIds.add(char.id);
      picked.push({
        character: char,
        isNewcomer: !metSet.has(char.id)
      });
      return true;
    };

    // Story-anchored appearances per chapter
    if (nightNumber === 30) {
      addCandidate(CHARACTERS.simin);
      addCandidate(CHARACTERS.mysterious_guest);
    }
    if ((nightConfig.isCriticNight || nightNumber === 13) && CHARACTERS.kaveh && nightNumber >= CHARACTERS.kaveh.unlockNight) {
      addCandidate(CHARACTERS.kaveh);
    }
    if (nightNumber >= 14 && nightNumber <= 18 && CHARACTERS.mina && !metSet.has('mina')) {
      addCandidate(CHARACTERS.mina);
    }
    if (nightNumber >= 27 && CHARACTERS.farzad && !metSet.has('farzad')) {
      addCandidate(CHARACTERS.farzad);
    }

    // Prioritize 1..3 newly unlocked or previously unmet residents
    const maxNewcomerTargets = Math.min(3, Math.max(1, Math.floor(customerCount / 2)));
    for (const nc of orderedNewcomers) {
      const currentNewcomers = picked.filter((entry) => entry.isNewcomer).length;
      if (currentNewcomers >= maxNewcomerTargets || picked.length >= customerCount) break;
      addCandidate(nc);
    }

    // Fill remaining slots with returning regulars weighted gently by bond & variety
    const returningPool = eligible
      .filter((ch) => !pickedIds.has(ch.id))
      .sort((a, b) => {
        const scoreA = (bonds[a.id]?.points || 0) * 0.4 + Math.random() * 2;
        const scoreB = (bonds[b.id]?.points || 0) * 0.4 + Math.random() * 2;
        return scoreB - scoreA;
      });

    for (const reg of returningPool) {
      if (picked.length >= customerCount) break;
      addCandidate(reg);
    }

    // Mix slot positions while keeping newcomers early when available
    return shuffle(picked);
  }

  /**
   * Evaluate & unlock all 18 achievements once, crediting coins & XP cleanly
   */
  evaluateAndUnlockAchievements(p) {
    if (!Array.isArray(p.unlockedAchievements)) {
      p.unlockedAchievements = [];
    }
    const newlyUnlocked = [];
    for (const ach of ACHIEVEMENT_LIST) {
      if (p.unlockedAchievements.includes(ach.id)) continue;
      if (ach.check(p)) {
        p.unlockedAchievements.push(ach.id);
        const rCoins = Number(ach.rewardCoins) || 0;
        const rXp = Number(ach.rewardXp) || 0;
        p.coins = (p.coins || 0) + rCoins;
        p.totalLifetimeCoins = (p.totalLifetimeCoins || 0) + rCoins;
        if (rXp > 0) {
          p.xp = (p.xp || 0) + rXp;
          const rankInfo = getRankForXp(p.xp);
          p.level = rankInfo.level;
          p.rankTitle = rankInfo.titleFa;
        }
        newlyUnlocked.push({
          id: ach.id,
          titleFa: ach.titleFa,
          descriptionFa: ach.descriptionFa,
          rewardCoins: rCoins,
          rewardXp: rXp,
          iconKey: ach.iconKey
        });
      }
    }
    return newlyUnlocked;
  }

  /**
   * Shared customer slot builder used by campaign startShift AND endless refill
   */
  buildCustomerSlot({
    character,
    isNewcomer,
    slotIndex,
    shiftNightNumber,
    nightConfig,
    allowedList,
    dailySpecialId,
    allowedArchetypes,
    profile,
    hasJazz,
    hasFairyLights,
    nightEvent,
    recentShiftRecipes,
    conversationNodes
  }) {
    const pProfile = character.personalityProfile || {};
    const archetypeLabels = {
      standard: 'مشتری عادی',
      hasty: 'عجول',
      critic: 'منتقد سختگیر',
      vip: 'مهمان ویژه'
    };

    let archetype = allowedArchetypes[slotIndex % allowedArchetypes.length] || 'standard';
    if (character.id === 'kaveh' && allowedArchetypes.includes('critic')) {
      archetype = 'critic';
    } else if (['babak', 'ali_r', 'soheil', 'farnaz'].includes(character.id) && allowedArchetypes.includes('hasty')) {
      archetype = 'hasty';
    } else if (['mysterious_guest', 'kian', 'melika', 'simin'].includes(character.id) && allowedArchetypes.includes('vip')) {
      archetype = 'vip';
    } else if (nightConfig.isCriticNight && !nightConfig.isEndless && slotIndex === (nightConfig.customerCount || 5) - 1 && allowedArchetypes.includes('critic')) {
      archetype = 'critic';
    }

    const isRiddle = Math.random() < (nightConfig.riddleProbability || 0);

    const { recipeId: dynamicRecipeId, orderContext } = this.selectDynamicOrderForCustomer({
      character,
      nightConfig,
      allowedList,
      dailySpecialId,
      profile,
      recentShiftRecipes,
      slotIndex
    });
    recentShiftRecipes.push(dynamicRecipeId);

    const recipe = RECIPES[dynamicRecipeId] || RECIPES.espresso_pure;
    const orderDialogue = this.buildContextualOrderDialogue({
      character,
      recipe,
      orderContext,
      weather: nightEvent?.weatherOverride || nightConfig.weather || 'clear',
      isRiddle
    });
    const hintFa = this.deriveRecipeHint(recipe.id);

    const priorGift = profile.giftedCharacters?.[character.id] || null;
    const giftObj = priorGift ? WELCOME_GIFTS[priorGift.giftId] : null;
    const rememberedGift = priorGift && giftObj
      ? {
          giftId: priorGift.giftId,
          giftName: giftObj.nameFa,
          nightNumber: priorGift.nightNumber
        }
      : null;
    const visitCount = Number(profile.characterVisits?.[character.id] || 0);

    const bondData = profile.customerBonds?.[character.id] || { points: 0, level: 1 };
    const currentBondLevel = bondData.level || 1;

    const entranceList = character.entranceDialogues || [
      'سلام باریستا! امشب هوا عالیه برای یه فنجون خوب.',
      'سلام رفیق، خوشحالم که کافه بازه.'
    ];
    let entranceDialogue = entranceList[Math.floor(Math.random() * entranceList.length)];
    if (!isNewcomer && rememberedGift && visitCount >= 1 && visitCount <= 2) {
      const callbackList = GIFT_MEMORY_CALLBACKS[rememberedGift.giftId] || [];
      if (callbackList.length > 0) {
        entranceDialogue = callbackList[(shiftNightNumber + slotIndex) % callbackList.length];
      }
    } else if (
      currentBondLevel >= 4 &&
      profile.baristaName &&
      profile.baristaName !== 'باریستای نیمه‌شب' &&
      slotIndex % 2 === 0
    ) {
      entranceDialogue = `شب بخیر ${profile.baristaName} عزیز! ${entranceDialogue}`;
    }

    const nightBasePatience = nightConfig.patienceSeconds || 38;
    const upgradePatienceBonus = 1 + (hasJazz ? 0.25 : 0) + (hasFairyLights ? 0.15 : 0);
    const personalityPatienceMult = typeof pProfile.patienceMultiplier === 'number' ? pProfile.patienceMultiplier : 1.0;
    const effectiveWeather = nightEvent?.weatherOverride || nightConfig.weather || 'clear';
    const moodySwingMultiplier =
      pProfile.temperament === 'moody_sensitive'
        ? ['clear', 'starfall'].includes(effectiveWeather)
          ? 1.12
          : ['thunderstorm', 'snow', 'rain'].includes(effectiveWeather)
            ? 0.88
            : 1.0
        : 1.0;
    const hastyFactor = archetype === 'hasty' ? 0.85 : 1.0;
    const eventPatienceMult = nightEvent?.patienceMultiplier || 1.0;

    const totalPatience = Math.max(
      14,
      Math.round(
        nightBasePatience *
          upgradePatienceBonus *
          personalityPatienceMult *
          moodySwingMultiplier *
          hastyFactor *
          eventPatienceMult
      )
    );

    const bondDialogue = character.bondDialogues?.[currentBondLevel - 1] || character.bondDialogues?.[0] || '';
    const bondSecret = character.bondSecrets?.[currentBondLevel] || '';

    const custId = `cust_${Date.now()}_${slotIndex}_${Math.random().toString(36).slice(2, 6)}`;
    const convList = Array.isArray(character.conversation) ? character.conversation : [];
    const chosenConv = convList.length > 0
      ? convList[(shiftNightNumber + currentBondLevel - 1 + slotIndex) % convList.length]
      : null;
    if (chosenConv) {
      conversationNodes.set(custId, chosenConv);
    }
    const sanitizedConversation = chosenConv
      ? {
          id: chosenConv.id,
          prompt: chosenConv.prompt,
          options: (chosenConv.options || []).map((opt) => ({
            id: opt.id,
            tone: opt.tone,
            text: opt.text
          }))
        }
      : null;

    return {
      id: custId,
      characterId: character.id,
      characterNameFa: character.nameFa,
      characterRoleFa: character.roleFa,
      personalityTag: character.personalityTag,
      personalityProfile: pProfile,
      impatienceThreshold: pProfile.impatienceThreshold ?? 0.30,
      moodySwingMultiplier,
      orderContext,
      chapter: character.chapter,
      unlockNight: character.unlockNight,
      isNewcomer,
      hasGifted: Boolean(priorGift),
      visitCount,
      rememberedGift,
      preferredGiftId: character.preferredGiftId,
      accentColor: character.accentColor || '#F59E0B',
      age: character.age,
      occupationFa: character.occupationFa,
      personalityFa: character.personalityFa,
      personality: character.personality,
      speechStyle: character.speechStyle,
      backstory: character.backstory,
      nightHabit: character.nightHabit,
      favoriteDrink: character.favoriteDrink,
      dislikedDrink: character.dislikedDrink,
      comfortDrink: character.comfortDrink,
      emotionalArc: character.emotionalArc,
      relationshipWithBarista: character.relationshipWithBarista,
      bondSecrets: character.bondSecrets,
      bondLevel: currentBondLevel,
      bondDialogue,
      bondSecret,
      entranceDialogue,
      greeting: entranceDialogue,
      activeConversation: sanitizedConversation,
      hasChatted: false,
      chatResult: null,
      archetype,
      archetypeLabelFa: archetypeLabels[archetype] || 'مشتری عادی',
      patienceDrainMultiplier: archetype === 'hasty' ? 1.2 : 1.0,
      isDailySpecial: recipe.id === dailySpecialId,
      targetRecipeId: recipe.id,
      targetRecipeNameFa: recipe.nameFa,
      targetRecipe: {
        id: recipe.id,
        nameFa: recipe.nameFa,
        base: recipe.base,
        addIns: recipe.addIns || [],
        topping: recipe.topping || null,
        temperature: recipe.temperature || 'hot',
        categoryFa: recipe.categoryFa || 'نوشیدنی'
      },
      orderDialogue,
      hintFa,
      isNarrative: isRiddle,
      patienceSeconds: totalPatience,
      served: false
    };
  }

  /**
   * Append additional shuffled endless guests seamlessly so infinite mode never runs out
   */
  appendEndlessCustomers(shift, profile, count = 4) {
    const eligible = getEligibleCharactersForNight(profile.unlockedNight || 1);
    const pool = eligible.length > 0 ? eligible : Object.values(CHARACTERS);
    const metSet = new Set(Array.isArray(profile.metCharacters) ? profile.metCharacters : []);
    const activeUpgrades = profile.equippedUpgrades ?? profile.unlockedUpgrades ?? [];
    const hasJazz = activeUpgrades.includes('cozy_jazz');
    const hasFairyLights = activeUpgrades.includes('fairy_window_lights');
    const recentRecipes = shift.customers.slice(-3).map((c) => c.targetRecipeId);
    const nightConfig = shift.nightConfigRef || {
      weather: shift.weather,
      patienceSeconds: 38,
      coinBonusPercent: 25,
      riddleProbability: 0.25,
      isEndless: true
    };
    const allowedList = shift.allowedRecipesRef || Object.keys(RECIPES);
    const allowedArchetypes = ['standard', 'hasty', 'vip'];

    for (let k = 0; k < count; k++) {
      const slotIdx = shift.customers.length;
      const picked = pool[Math.floor(Math.random() * pool.length)];
      const cust = this.buildCustomerSlot({
        character: picked,
        isNewcomer: !metSet.has(picked.id),
        slotIndex: slotIdx,
        shiftNightNumber: profile.unlockedNight || 1,
        nightConfig,
        allowedList,
        dailySpecialId: shift.dailySpecialId,
        allowedArchetypes,
        profile,
        hasJazz,
        hasFairyLights,
        nightEvent: shift.nightEvent,
        recentShiftRecipes: recentRecipes,
        conversationNodes: shift.conversationNodes
      });
      shift.customers.push(cust);
    }
  }

  /**
   * Start a new night shift (Campaign Night 1..30 OR Endless Cozy Mode)
   */
  async startShift(nightOrOptions = 1) {
    const db = await this.storage.getDb();
    const profile = db.playerProfile;

    const opts =
      typeof nightOrOptions === 'object' && nightOrOptions !== null
        ? nightOrOptions
        : { nightNumber: nightOrOptions, mode: 'campaign' };

    const mode = opts.mode === 'endless' ? 'endless' : 'campaign';
    const isEndless = mode === 'endless';
    const unlockedNight = profile.unlockedNight || 1;
    const safeNightNumber = isEndless
      ? unlockedNight
      : Math.min(30, Math.max(1, parseInt(opts.nightNumber, 10) || 1));

    if (!isEndless && safeNightNumber > unlockedNight) {
      const err = new Error(`شب ${safeNightNumber} هنوز قفل است. ابتدا شب ${unlockedNight} را به پایان برسانید.`);
      err.statusCode = 403;
      throw err;
    }

    const baseNightConfig = NIGHTS[safeNightNumber] || NIGHTS[1];
    const ENDLESS_WEATHER_MAP = {
      clear: { theme: 'firefly_moon', labelFa: 'مهتاب و شب‌تاب' },
      rain: { theme: 'autumn_rain', labelFa: 'بارانِ پاییزی' },
      fog: { theme: 'neon_fog', labelFa: 'مهِ نئونی' },
      thunderstorm: { theme: 'thunderstorm', labelFa: 'طوفان و تندر' },
      snow: { theme: 'cozy_snow', labelFa: 'برفِ آرام زمستانی' },
      starfall: { theme: 'aurora_night', labelFa: 'شفق قطبی' }
    };

    const chosenEndlessWeather =
      opts.weatherTheme && ENDLESS_WEATHER_MAP[opts.weatherTheme]
        ? opts.weatherTheme
        : ['clear', 'rain', 'fog', 'snow', 'starfall'][Math.floor(Math.random() * 5)];

    const nightConfig = isEndless
      ? {
          id: safeNightNumber,
          chapter: Math.ceil(safeNightNumber / 6),
          titleFa: 'شیفت آزاد نیمه‌شب',
          theme: ENDLESS_WEATHER_MAP[chosenEndlessWeather].theme,
          themeLabelFa: ENDLESS_WEATHER_MAP[chosenEndlessWeather].labelFa,
          weather: chosenEndlessWeather,
          customerCount: 8,
          patienceSeconds: Math.max(32, baseNightConfig.patienceSeconds || 38),
          coinBonusPercent: Math.max(25, baseNightConfig.coinBonusPercent || 0),
          riddleProbability: 0.25,
          allowedArchetypes: ['standard', 'hasty', 'vip'],
          isEndless: true
        }
      : baseNightConfig;

    const nightEvent = rollNightEvent({
      nightNumber: safeNightNumber,
      isEndless,
      forceEventId: opts.forceEventId || null
    });

    const activeWeather = nightEvent?.weatherOverride || nightConfig.weather;
    const activeTheme =
      nightEvent?.weatherOverride === 'rain' && activeWeather === 'rain' && nightConfig.theme !== 'thunderstorm'
        ? 'autumn_rain'
        : nightConfig.theme;

    const activeUpgrades = profile.equippedUpgrades ?? profile.unlockedUpgrades ?? [];
    const hasJazz = activeUpgrades.includes('cozy_jazz');
    const hasFairyLights = activeUpgrades.includes('fairy_window_lights');

    const allowedList = baseNightConfig.allowedRecipes || Object.keys(RECIPES);
    const newerPool = allowedList.filter(
      (rid) => (RECIPES[rid]?.unlockNight || 1) >= Math.min(safeNightNumber, 13)
    );
    const specialCandidates = newerPool.length > 0 ? newerPool : allowedList;
    const dailySpecialId =
      specialCandidates[(safeNightNumber + Math.floor(Math.random() * specialCandidates.length)) % specialCandidates.length] ||
      allowedList[0] ||
      'espresso_pure';
    const dailySpecialRecipe = RECIPES[dailySpecialId];
    const dailySpecial = dailySpecialRecipe
      ? { id: dailySpecialId, nameFa: dailySpecialRecipe.nameFa, bonusPercent: 30 }
      : null;

    const allowedArchetypes =
      Array.isArray(nightConfig.allowedArchetypes) && nightConfig.allowedArchetypes.length > 0
        ? nightConfig.allowedArchetypes
        : ['standard'];

    const shiftQueue = isEndless
      ? Array.from({ length: 8 }, () => {
          const eligible = getEligibleCharactersForNight(safeNightNumber);
          const pickedChar = eligible[Math.floor(Math.random() * eligible.length)] || CHARACTERS.arash;
          const metSet = new Set(Array.isArray(profile.metCharacters) ? profile.metCharacters : []);
          return { character: pickedChar, isNewcomer: !metSet.has(pickedChar.id) };
        })
      : this.generateShiftQueue(safeNightNumber, profile, nightConfig);

    const conversationNodes = new Map();
    const customers = [];
    const recentShiftRecipes = [];

    for (let i = 0; i < shiftQueue.length; i++) {
      const { character, isNewcomer } = shiftQueue[i];
      customers.push(
        this.buildCustomerSlot({
          character,
          isNewcomer,
          slotIndex: i,
          shiftNightNumber: safeNightNumber,
          nightConfig,
          allowedList,
          dailySpecialId,
          allowedArchetypes,
          profile,
          hasJazz,
          hasFairyLights,
          nightEvent,
          recentShiftRecipes,
          conversationNodes
        })
      );
    }

    const shiftId = `shift_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const mission = isEndless ? null : this.generateMission(safeNightNumber);
    const preShiftVignette = isEndless ? null : getPreShiftVignette(safeNightNumber);

    const newShift = {
      id: shiftId,
      mode,
      isEndless,
      nightNumber: safeNightNumber,
      nightTitleFa: nightConfig.titleFa,
      themeLabelFa: nightConfig.themeLabelFa,
      chapter: nightConfig.chapter || 1,
      weather: activeWeather,
      nightTheme: activeTheme,
      nightEvent,
      nightConfigRef: nightConfig,
      allowedRecipesRef: allowedList,
      dailySpecialId,
      dailySpecial,
      createdAt: new Date().toISOString(),
      currentCustomerIndex: 0,
      customers,
      conversationNodes,
      giftedEvents: [],
      servedCustomers: [],
      coinsEarned: 0,
      xpEarned: 0,
      perfectCount: 0,
      closeCount: 0,
      wrongCount: 0,
      timeoutCount: 0,
      bestComboInShift: profile.perfectStreak || 0,
      mission,
      completed: false,
      isResolving: false,
      resolvedIndices: new Set()
    };

    this.activeShifts.set(shiftId, newShift);

    return {
      shiftId,
      mode,
      isEndless,
      nightNumber: safeNightNumber,
      chapter: nightConfig.chapter || 1,
      nightConfig,
      weather: activeWeather,
      nightTheme: activeTheme,
      themeLabelFa: nightConfig.themeLabelFa,
      nightTitleFa: nightConfig.titleFa,
      nightEvent,
      preShiftVignette,
      dailySpecialId,
      dailySpecial,
      modifiers: nightConfig.modifiers || [],
      isRushHour: Boolean(nightConfig.isRushHour),
      isCriticNight: Boolean(nightConfig.isCriticNight),
      mission,
      totalCustomers: customers.length,
      currentCustomerIndex: 0,
      currentCustomer: customers[0],
      playerProfile: profile
    };
  }

  /**
   * Serve a drink to the current customer
   */
  async serveCustomer(shiftId, { base, addIns = [], topping = null, remainingPatienceRatio = 0.5, customerIndex }) {
    const shift = this.activeShifts.get(shiftId);
    if (!shift || shift.completed) {
      const err = new Error('شیفت فعال یافت نشد یا به پایان رسیده است.');
      err.statusCode = 404;
      throw err;
    }

    if (shift.isResolving) {
      const err = new Error('سفارش این مشتری در حال حاضر در حال پردازش است.');
      err.statusCode = 409;
      throw err;
    }

    const currentIndex = shift.currentCustomerIndex;
    if (customerIndex !== undefined && customerIndex !== null && customerIndex !== currentIndex) {
      const err = new Error('شناسه اسلات مشتری با نوبت فعال همخوانی ندارد.');
      err.statusCode = 409;
      throw err;
    }

    if (shift.resolvedIndices.has(currentIndex)) {
      const err = new Error('این مشتری قبلاً پاسخ داده شده است.');
      err.statusCode = 409;
      throw err;
    }

    const customer = shift.customers[currentIndex];
    if (!customer) {
      const err = new Error('مشتری فعلی یافت نشد.');
      err.statusCode = 404;
      throw err;
    }

    shift.isResolving = true;
    shift.resolvedIndices.add(currentIndex);

    try {
      const recipe = RECIPES[customer.targetRecipeId];
      const character = CHARACTERS[customer.characterId];
      const nightConfig = NIGHTS[shift.nightNumber] || NIGHTS[1];

      const evaluation = this.evaluateDrink(customer.targetRecipeId, { base, addIns, topping });
      const db = await this.storage.getDb();
      const profile = db.playerProfile;

      // Active equipped upgrades detection (falls back to unlockedUpgrades if absent)
      const activeUpgrades = profile.equippedUpgrades ?? profile.unlockedUpgrades ?? [];
      const hasEspressoPro = activeUpgrades.includes('espresso_pro');
      const hasGoldenCup = activeUpgrades.includes('golden_cup');
      const hasHangingPlants = activeUpgrades.includes('hanging_plants');
      const hasNeonSign = activeUpgrades.includes('neon_sign');
      const hasMatchaWhisk = activeUpgrades.includes('matcha_whisk');
      const hasCrystalIceMaker = activeUpgrades.includes('crystal_ice_maker');
      const hasVipChandelier = activeUpgrades.includes('vip_chandelier');
      const hasSamovar = activeUpgrades.includes('persian_samovar');
      const hasFairyLights = activeUpgrades.includes('fairy_window_lights');

      const nightEvent = shift.nightEvent || null;
      const archetype = customer.archetype || 'standard';
      const pProfile = character?.personalityProfile || customer.personalityProfile || {};
      const closeTolerance = pProfile.closeDrinkTolerance || 'standard';
      const temperament = pProfile.temperament || 'warm_forgiving';
      const tipGenerosity = typeof pProfile.tipGenerosity === 'number' ? pProfile.tipGenerosity : 1.0;
      const wrongRepPenalty = Number.isFinite(Number(pProfile.wrongRepPenalty)) ? Number(pProfile.wrongRepPenalty) : 5;
      const isCriticDisappointed = archetype === 'critic' && evaluation.matchType === 'close';
      const effectiveOutcome = isCriticDisappointed ? 'wrong' : evaluation.matchType;
      const isDailySpecial = Boolean(shift.dailySpecialId && recipe.id === shift.dailySpecialId);

      const prevLevel = profile.level || 1;
      let coinsGained = 0;
      let speedTip = 0;
      let comboBonus = 0;
      let xpGained = 0;
      let closeRepDelta = 0;
      let reactionMood = 'neutral';
      let reactionText = '';
      let newStreak = profile.perfectStreak;

      let bondLeveledUp = false;
      let newBondLevel = profile.customerBonds?.[customer.characterId]?.level || 1;

      if (effectiveOutcome === 'perfect') {
        // 1. Base Price with night bonus & equipment upgrades & daily special (+30%) & sudden downpour (+30% hot)
        let baseReward = recipe.basePrice;
        const nightBonusFactor = 1 + (nightConfig.coinBonusPercent || 0) / 100;
        baseReward = Math.round(baseReward * nightBonusFactor);

        if (hasEspressoPro && recipe.base === 'espresso') {
          baseReward = Math.round(baseReward * 1.25);
        }
        if (hasMatchaWhisk && (recipe.base === 'matcha' || recipe.base === 'hibiscus')) {
          baseReward = Math.round(baseReward * 1.20);
        }
        if (hasSamovar && (recipe.base === 'tea' || recipe.base === 'saffron_brew')) {
          baseReward = Math.round(baseReward * 1.30);
        }
        if (isDailySpecial) {
          baseReward = Math.round(baseReward * 1.30);
        }
        if (nightEvent?.hotCoinMultiplier > 1 && recipe.temperature === 'hot') {
          baseReward = Math.round(baseReward * nightEvent.hotCoinMultiplier);
        }

        // 2. Patience / Speed Tip scaled by personality tipGenerosity & precision & candlelight event
        const ratio = Number.isFinite(Number(remainingPatienceRatio))
          ? Math.max(0, Math.min(1, Number(remainingPatienceRatio)))
          : 0.5;

        if (ratio > 0.6) {
          speedTip = 15;
          reactionMood = 'delighted';
        } else if (ratio >= 0.25) {
          speedTip = 8;
          reactionMood = 'delighted';
        } else {
          speedTip = 2;
          reactionMood = 'impatient';
        }

        // Hasty customer awards +35% speed tip if served quickly
        if (archetype === 'hasty' && ratio >= 0.45) {
          speedTip = Math.round(speedTip * 1.35);
        }

        // Per-character Tip Generosity modifier
        speedTip = Math.round(speedTip * tipGenerosity);

        // Perfectionist precision bonus (+30% tip on Perfect serve)
        if (temperament === 'perfectionist') {
          speedTip = Math.round(speedTip * 1.30);
        }

        // Customer Bond Tip Bonus (+5% tip per bond level)
        const bondBonusFactor = 1 + (newBondLevel - 1) * 0.05;
        speedTip = Math.round(speedTip * bondBonusFactor);

        // Night Event speed tip multiplier (e.g., candlelight blackout +15%)
        if (nightEvent?.tipMultiplier > 1) {
          speedTip = Math.round(speedTip * nightEvent.tipMultiplier);
        }

        // Hanging plants upgrade (+10% tip)
        if (hasHangingPlants) {
          speedTip = Math.round(speedTip * 1.10);
        }

        // Fairy window lights upgrade (+10% tip)
        if (hasFairyLights) {
          speedTip = Math.round(speedTip * 1.10);
        }

        // VIP Chandelier upgrade (+20% tip)
        if (hasVipChandelier) {
          speedTip = Math.round(speedTip * 1.20);
        }

        // Crystal Ice Maker upgrade (+15 coins on iced drinks)
        if (hasCrystalIceMaker && (recipe.addIns?.includes('ice') || addIns?.includes('ice'))) {
          speedTip += 15;
        }

        // Golden cup upgrade (+15 extra coins on perfect)
        if (hasGoldenCup) {
          speedTip += 15;
        }

        // 3. Combo Bonus
        newStreak += 1;
        comboBonus = Math.max(0, (newStreak - 1) * 5);

        coinsGained = baseReward + speedTip + comboBonus;
        if (nightEvent?.coinMultiplier > 1) {
          coinsGained = Math.round(coinsGained * nightEvent.coinMultiplier);
        }

        // 4. XP Calculation (+10 precision bonus XP for perfectionists & street musician bonus)
        // Perfect: +25 XP, +10 XP per combo step
        xpGained = 25 + Math.max(0, (newStreak - 1) * 10);
        if (temperament === 'perfectionist') {
          xpGained += 10;
        }
        if (nightEvent?.perfectBonusXp > 0) {
          xpGained += nightEvent.perfectBonusXp;
        }
        if (hasNeonSign) {
          xpGained = Math.round(xpGained * 1.15);
        }

        // Archetype Perfect Multipliers (Critic: +60% coins & +40 XP | VIP: 2x coins & 1.5x XP)
        if (archetype === 'critic') {
          coinsGained = Math.round(coinsGained * 1.60);
          xpGained += 40;
        } else if (archetype === 'vip') {
          coinsGained = coinsGained * 2;
          xpGained = Math.round(xpGained * 1.5);
        }

        const delightedList = character.perfectReactions || character.delightedResponses || [
          'عالی بود! دستت طلا باریستا.'
        ];
        reactionText = delightedList[Math.floor(Math.random() * delightedList.length)];
        if (temperament === 'irritable') {
          reactionText = `${reactionText} (با اینکه سخت‌پسندم، این بار واقعاً عالی درآوردیش!)`;
        }

        shift.perfectCount++;
        shift.bestComboInShift = Math.max(shift.bestComboInShift, newStreak);
      } else if (effectiveOutcome === 'close') {
        const closeFactor =
          closeTolerance === 'strict'
            ? 0.25
            : closeTolerance === 'forgiving'
              ? temperament === 'warm_forgiving'
                ? 0.65
                : 0.70
              : 0.50;

        coinsGained = Math.round(recipe.basePrice * closeFactor);
        if (nightEvent?.hotCoinMultiplier > 1 && recipe.temperature === 'hot') {
          coinsGained = Math.round(coinsGained * nightEvent.hotCoinMultiplier);
        }
        if (nightEvent?.coinMultiplier > 1) {
          coinsGained = Math.round(coinsGained * nightEvent.coinMultiplier);
        }
        speedTip = 0;
        comboBonus = 0;
        newStreak = 0;
        xpGained = closeTolerance === 'strict' ? 5 : 10;
        if (hasNeonSign) {
          xpGained = Math.round(xpGained * 1.15);
        }

        if (closeTolerance === 'strict') {
          reactionMood = 'angry';
          closeRepDelta = -2;
          reactionText =
            temperament === 'irritable'
              ? 'ناراضی و عصبانی: «این که دقیق نیست! من با طعم سرهم‌بندی‌شده کنار نمیام.»'
              : 'دقیق‌بین و دلخور: «یک جزء از ترکیب اصلی جا افتاده؛ انتظار دقت بیشتری داشتم!»';
        } else if (closeTolerance === 'forgiving') {
          reactionMood = 'neutral';
          closeRepDelta = 0;
          const forgivingNote =
            temperament === 'carefree'
              ? 'خیالی نیست رفیق! مزه‌اش متفاوت ولی باصفاست، دمت گرم.'
              : 'دستت درد نکنه عزیزم؛ یک کم فرق داشت ولی زحمتت پر از مهره.';
          reactionText = forgivingNote;
        } else {
          reactionMood = 'neutral';
          closeRepDelta = 0;
          const closeList = character.closeReactions || character.closeResponses || [
            'بد نبود، ولی کمی با سلیقه‌ام فاصله داشت.'
          ];
          reactionText = closeList[Math.floor(Math.random() * closeList.length)];
        }

        shift.closeCount++;
      } else {
        // Wrong Drink (or Critic Disappointed by close match)
        coinsGained = 0;
        speedTip = 0;
        comboBonus = 0;
        xpGained = 0;
        newStreak = 0;
        reactionMood = 'angry';

        if (isCriticDisappointed) {
          reactionText = 'منتقد سختگیر: «طعم فقط نزدیک بود؛ استاندارد حرفه‌ای کافه خطا را نمی‌پذیرد!»';
        } else {
          const angryList = character.wrongReactions || character.angryResponses || [
            'این سفارش من نبود! واقعاً متأسفم.'
          ];
          const baseAngry = angryList[Math.floor(Math.random() * angryList.length)];
          if (temperament === 'carefree') {
            reactionText = 'عجیب شد، این اون چیزی نبود که گفتم ولی اشکالی نداره، پیش میاد!';
          } else if (temperament === 'warm_forgiving') {
            reactionText = `${baseAngry} عیبی نداره، دفعه‌ی بعد حتماً درست میشه.`;
          } else {
            reactionText = baseAngry;
          }
        }

        shift.wrongCount++;
      }

      // Check Mini-Mission Progress
      let missionRewardCoins = 0;
      let missionRewardXp = 0;
      const mission = shift.mission;
      if (mission && !mission.completed) {
        if (mission.id === 'perfect_streak') {
          mission.current = newStreak;
          if (mission.current >= mission.target) {
            mission.completed = true;
            missionRewardCoins = mission.bonusCoins;
            missionRewardXp = mission.bonusXp;
          }
        } else if (mission.id === 'earn_coins') {
          mission.current = shift.coinsEarned + coinsGained;
          if (mission.current >= mission.target) {
            mission.completed = true;
            missionRewardCoins = mission.bonusCoins;
            missionRewardXp = mission.bonusXp;
          }
        }
      }

      coinsGained += missionRewardCoins;
      xpGained += missionRewardXp;

      shift.coinsEarned += coinsGained;
      shift.xpEarned += xpGained;

      // Record customer result
      customer.served = true;
      shift.servedCustomers.push({
        customerId: customer.id,
        characterId: customer.characterId,
        targetRecipeId: recipe.id,
        servedDrink: { base, addIns, topping },
        evaluation: effectiveOutcome,
        coinsGained,
        xpGained,
        reactionMood
      });

      // Update persistent player profile
      let updatedProfile;
      let leveledUp = false;
      let newLevel = prevLevel;
      let newlyUnlockedAchievements = [];

      await this.storage.updateDb((draft) => {
        const p = draft.playerProfile;
        p.coins += coinsGained;
        p.totalLifetimeCoins = (p.totalLifetimeCoins || 0) + coinsGained;
        p.totalServed += 1;
        p.perfectStreak = newStreak;
        p.bestStreak = Math.max(p.bestStreak, newStreak);

        if (effectiveOutcome === 'perfect') {
          p.totalPerfectServes = (p.totalPerfectServes || 0) + 1;
          if (!Array.isArray(p.servedRecipeIds)) p.servedRecipeIds = [];
          if (!p.servedRecipeIds.includes(recipe.id)) {
            p.servedRecipeIds.push(recipe.id);
          }
        }

        if (shift.isEndless) {
          p.endlessBestCoins = Math.max(p.endlessBestCoins || 0, shift.coinsEarned);
          p.endlessBestStreak = Math.max(p.endlessBestStreak || 0, newStreak);
        }

        if (!p.characterVisits || typeof p.characterVisits !== 'object') {
          p.characterVisits = {};
        }
        p.characterVisits[customer.characterId] = (p.characterVisits[customer.characterId] || 0) + 1;

        // Persistent Taste Memory: track last recipe & up to 6 loved recipes
        if (!p.characterOrderMemory || typeof p.characterOrderMemory !== 'object') {
          p.characterOrderMemory = {};
        }
        const prevOrderMem = p.characterOrderMemory[customer.characterId] || {
          lastRecipeId: null,
          lovedRecipeIds: [],
          totalPerfects: 0
        };
        const updatedLoved = Array.isArray(prevOrderMem.lovedRecipeIds)
          ? [...prevOrderMem.lovedRecipeIds]
          : [];
        if (effectiveOutcome === 'perfect') {
          const deduped = updatedLoved.filter((rid) => rid !== recipe.id);
          deduped.push(recipe.id);
          p.characterOrderMemory[customer.characterId] = {
            lastRecipeId: recipe.id,
            lovedRecipeIds: deduped.slice(-6),
            totalPerfects: (prevOrderMem.totalPerfects || 0) + 1
          };
        } else {
          p.characterOrderMemory[customer.characterId] = {
            lastRecipeId: recipe.id,
            lovedRecipeIds: updatedLoved.slice(-6),
            totalPerfects: prevOrderMem.totalPerfects || 0
          };
        }

        // XP & Level update
        p.xp = (p.xp || 0) + xpGained;
        const rankInfo = getRankForXp(p.xp);
        if (rankInfo.level > (p.level || 1)) {
          leveledUp = true;
        }
        p.level = rankInfo.level;
        p.rankTitle = rankInfo.titleFa;
        newLevel = p.level;

        // Customer discovery & bond update (+2 with VIP Chandelier, +1 otherwise)
        this.recordMetCharacter(p, customer.characterId);
        if (effectiveOutcome === 'perfect') {
          const bondDelta = hasVipChandelier ? 2 : 1;
          const bondOutcome = this.applyCustomerBond(p, customer.characterId, bondDelta);
          bondLeveledUp = bondOutcome.bondLeveledUp;
          newBondLevel = bondOutcome.newBondLevel;
        }

        const baseRep = Number.isFinite(Number(p.reputation)) ? Number(p.reputation) : 100;
        if (effectiveOutcome === 'perfect') {
          const repGain = archetype === 'critic' ? 10 : 2;
          p.reputation = Math.max(0, Math.min(100, baseRep + repGain));
        } else if (effectiveOutcome === 'wrong') {
          p.reputation = Math.max(0, Math.min(100, baseRep - wrongRepPenalty));
        } else {
          p.reputation = Math.max(0, Math.min(100, baseRep + closeRepDelta));
        }

        this.syncLifeMilestones(p);
        newlyUnlockedAchievements = this.evaluateAndUnlockAchievements(p);
        if (p.level > prevLevel) leveledUp = true;
        newLevel = p.level;
        updatedProfile = p;
        return draft;
      });

      // Check if shift continues or completes (Endless shifts auto-refill and never auto-terminate)
      const nextIndex = currentIndex + 1;
      if (shift.isEndless && nextIndex >= shift.customers.length - 2) {
        this.appendEndlessCustomers(shift, updatedProfile, 4);
      }
      const isShiftComplete = !shift.isEndless && nextIndex >= shift.customers.length;

      let endOfNightSummary = null;

      if (isShiftComplete) {
        shift.completed = true;
        endOfNightSummary = await this.finalizeShift(shift);
        updatedProfile = (await this.storage.getDb()).playerProfile;
        if (Array.isArray(endOfNightSummary?.newlyUnlockedAchievements) && endOfNightSummary.newlyUnlockedAchievements.length > 0) {
          newlyUnlockedAchievements = [...newlyUnlockedAchievements, ...endOfNightSummary.newlyUnlockedAchievements];
        }
      } else {
        shift.currentCustomerIndex = nextIndex;
      }

      return {
        outcome: effectiveOutcome,
        isDailySpecialBonus: effectiveOutcome === 'perfect' && isDailySpecial,
        archetype,
        coinsGained,
        speedTip,
        comboBonus,
        xpGained,
        currentStreak: newStreak,
        reactionMood,
        reactionText,
        leveledUp,
        previousLevel: prevLevel,
        newLevel,
        bondLeveledUp,
        newBondLevel,
        missionCompleted: mission?.completed || false,
        missionRewardCoins,
        missionRewardXp,
        newlyUnlockedAchievements,
        isShiftComplete,
        totalCustomers: shift.customers.length,
        nextCustomerIndex: isShiftComplete ? null : nextIndex,
        nextCustomer: isShiftComplete ? null : shift.customers[nextIndex],
        endOfNightSummary,
        playerProfile: updatedProfile
      };
    } finally {
      shift.isResolving = false;
    }
  }

  /**
   * Handle customer timeout when patience expires
   */
  async handleCustomerTimeout(shiftId) {
    const shift = this.activeShifts.get(shiftId);
    if (!shift || shift.completed) {
      const err = new Error('شیفت فعال یافت نشد یا به پایان رسیده است.');
      err.statusCode = 404;
      throw err;
    }

    if (shift.isResolving) {
      const err = new Error('سفارش این مشتری در حال حاضر در حال پردازش است.');
      err.statusCode = 409;
      throw err;
    }

    const currentIndex = shift.currentCustomerIndex;
    if (shift.resolvedIndices.has(currentIndex)) {
      const err = new Error('این مشتری قبلاً پاسخ داده شده است.');
      err.statusCode = 409;
      throw err;
    }

    const customer = shift.customers[currentIndex];
    if (!customer) {
      const err = new Error('مشتری فعلی یافت نشد.');
      err.statusCode = 404;
      throw err;
    }

    shift.isResolving = true;
    shift.resolvedIndices.add(currentIndex);

    try {
      const character = CHARACTERS[customer.characterId];
      shift.timeoutCount++;

      // Fail no_timeout mission if active
      if (shift.mission && shift.mission.id === 'no_timeout') {
        shift.mission.current += 1;
      }

      let updatedProfile;
      let newlyUnlockedAchievements = [];
      await this.storage.updateDb((draft) => {
        this.recordMetCharacter(draft.playerProfile, customer.characterId);
        const baseRep = Number.isFinite(Number(draft.playerProfile.reputation))
          ? Number(draft.playerProfile.reputation)
          : 100;
        draft.playerProfile.perfectStreak = 0;
        draft.playerProfile.reputation = Math.max(0, Math.min(100, baseRep - 8));
        newlyUnlockedAchievements = this.evaluateAndUnlockAchievements(draft.playerProfile);
        updatedProfile = draft.playerProfile;
        return draft;
      });

      customer.served = false;
      shift.servedCustomers.push({
        customerId: customer.id,
        characterId: customer.characterId,
        targetRecipeId: customer.targetRecipeId,
        evaluation: 'timeout',
        coinsGained: 0,
        xpGained: 0,
        reactionMood: 'angry'
      });

      const nextIndex = currentIndex + 1;
      if (shift.isEndless && nextIndex >= shift.customers.length - 2) {
        this.appendEndlessCustomers(shift, updatedProfile, 4);
      }
      const isShiftComplete = !shift.isEndless && nextIndex >= shift.customers.length;
      let endOfNightSummary = null;

      if (isShiftComplete) {
        shift.completed = true;
        endOfNightSummary = await this.finalizeShift(shift);
        updatedProfile = (await this.storage.getDb()).playerProfile;
        if (Array.isArray(endOfNightSummary?.newlyUnlockedAchievements) && endOfNightSummary.newlyUnlockedAchievements.length > 0) {
          newlyUnlockedAchievements = [...newlyUnlockedAchievements, ...endOfNightSummary.newlyUnlockedAchievements];
        }
      } else {
        shift.currentCustomerIndex = nextIndex;
      }

      const timeoutList = character.timeoutDialogues || [
        `${character.nameFa} با ناراحتی کافه را ترک کرد: «وقت من ارزش داشت... شب بخیر!»`
      ];
      const timeoutText = timeoutList[Math.floor(Math.random() * timeoutList.length)];

      return {
        outcome: 'timeout',
        coinsGained: 0,
        speedTip: 0,
        comboBonus: 0,
        xpGained: 0,
        currentStreak: 0,
        reactionMood: 'angry',
        reactionText: timeoutText,
        newlyUnlockedAchievements,
        isShiftComplete,
        totalCustomers: shift.customers.length,
        nextCustomerIndex: isShiftComplete ? null : nextIndex,
        nextCustomer: isShiftComplete ? null : shift.customers[nextIndex],
        endOfNightSummary,
        playerProfile: updatedProfile
      };
    } finally {
      shift.isResolving = false;
    }
  }

  /**
   * Finalize the night shift and calculate 1-3 star ratings
   */
  async finalizeShift(shift) {
    const nightConfig = NIGHTS[shift.nightNumber] || NIGHTS[1];
    const totalCustomers = shift.customers.length;
    const successCount = shift.perfectCount + shift.closeCount;
    const successRatio = totalCustomers > 0 ? successCount / totalCustomers : 0;
    const perfectRatio = totalCustomers > 0 ? shift.perfectCount / totalCustomers : 0;

    // Check no_timeout mission on completion
    let missionRewardCoins = 0;
    let missionRewardXp = 0;
    if (shift.mission && shift.mission.id === 'no_timeout' && !shift.mission.completed) {
      if (shift.timeoutCount === 0) {
        shift.mission.completed = true;
        missionRewardCoins = shift.mission.bonusCoins;
        missionRewardXp = shift.mission.bonusXp;
        shift.coinsEarned += missionRewardCoins;
        shift.xpEarned += missionRewardXp;
      }
    }

    // Star Calculation
    // 1 Star: >= 50% successful serves
    // 2 Stars: >= 75% perfect serves OR earned target coins
    // 3 Stars: >= 85% perfect serves AND zero timeouts
    let starsEarned = 0;
    if (successRatio >= 0.50) {
      starsEarned = 1;
      if (perfectRatio >= 0.75 || shift.coinsEarned >= nightConfig.targetCoins) {
        starsEarned = 2;
      }
      if (perfectRatio >= 0.85 && shift.timeoutCount === 0) {
        starsEarned = 3;
      }
    }

    const summary = {
      shiftId: shift.id,
      nightNumber: shift.nightNumber,
      chapter: shift.chapter || 1,
      completedAt: new Date().toISOString(),
      totalCoinsEarned: shift.coinsEarned,
      totalXpEarned: shift.xpEarned,
      perfectCount: shift.perfectCount,
      closeCount: shift.closeCount,
      wrongCount: shift.wrongCount,
      timeoutCount: shift.timeoutCount,
      bestCombo: shift.bestComboInShift,
      starsEarned,
      stars: starsEarned,
      missionCompleted: shift.mission?.completed || false,
      nextNightUnlocked: starsEarned >= 1 && shift.nightNumber < 30 ? shift.nightNumber + 1 : null,
      finaleUnlocked: starsEarned >= 1 && shift.nightNumber === 30
    };

    let diaryEntry = null;
    let newlyUnlockedMilestones = [];
    let newlyUnlockedAchievements = [];

    await this.storage.updateDb((draft) => {
      const p = draft.playerProfile;

      // Credit no_timeout rewards to player profile
      if (missionRewardCoins > 0) {
        p.coins += missionRewardCoins;
        p.totalLifetimeCoins = (p.totalLifetimeCoins || 0) + missionRewardCoins;
        p.xp = (p.xp || 0) + missionRewardXp;
        const rankInfo = getRankForXp(p.xp);
        p.level = rankInfo.level;
        p.rankTitle = rankInfo.titleFa;
      }

      // Update night stars
      if (!p.nightStars) p.nightStars = {};
      const currentStars = p.nightStars[String(shift.nightNumber)] || 0;
      p.nightStars[String(shift.nightNumber)] = Math.max(currentStars, starsEarned);

      // Unlock next night up to 30 if completed with at least 1 star
      if (starsEarned >= 1 && shift.nightNumber < 30) {
        p.unlockedNight = Math.max(p.unlockedNight || 1, shift.nightNumber + 1);
      }

      if (starsEarned >= 1 && shift.nightNumber === 30) {
        p.ownedCafeDeed = true;
      }

      p.highestNight = Math.min(30, Math.max(p.highestNight || 1, p.unlockedNight || 1));

      // Record nightly barista journal entry automatically (keep latest 40)
      diaryEntry = generateNightlyDiaryEntry({
        nightNumber: shift.nightNumber,
        nightTitleFa: shift.nightTitleFa || nightConfig.titleFa,
        weather: shift.weather,
        starsEarned,
        coinsEarned: shift.coinsEarned,
        perfectCount: shift.perfectCount,
        totalCustomers,
        visitorNames: shift.customers.map((c) => c.characterNameFa),
        giftedEvents: shift.giftedEvents || [],
        ownedCafeDeed: Boolean(p.ownedCafeDeed),
        baristaName: p.baristaName || 'باریستای نیمه‌شب'
      });
      if (!Array.isArray(p.diaryEntries)) p.diaryEntries = [];
      p.diaryEntries = [diaryEntry, ...p.diaryEntries].slice(0, 40);

      // Sync 6 grounded real-life kiosk milestones & evaluate all 18 achievements
      newlyUnlockedMilestones = this.syncLifeMilestones(p);
      newlyUnlockedAchievements = this.evaluateAndUnlockAchievements(p);

      // Keep last 20 shifts
      draft.shiftHistory = [summary, ...(draft.shiftHistory || [])].slice(0, 20);

      // Keep top 10 leaderboard
      const currentBoard = draft.leaderboard || [];
      const updatedBoard = [
        ...currentBoard,
        {
          nightNumber: shift.nightNumber,
          coins: shift.coinsEarned,
          stars: starsEarned,
          date: summary.completedAt,
          perfectCount: shift.perfectCount
        }
      ]
        .sort((a, b) => b.coins - a.coins)
        .slice(0, 10);

      draft.leaderboard = updatedBoard;
      return draft;
    });

    this.activeShifts.delete(shift.id);

    return {
      ...summary,
      diaryEntry,
      newlyUnlockedMilestones,
      newlyUnlockedAchievements
    };
  }

  /**
   * Gracefully end Endless Cozy Shift and cash out high scores + rewards
   */
  async endEndlessShift(shiftId) {
    const shift = this.activeShifts.get(shiftId);
    if (!shift || shift.completed) {
      const err = new Error('شیفت آزاد فعال یافت نشد یا به پایان رسیده است.');
      err.statusCode = 404;
      throw err;
    }
    if (!shift.isEndless) {
      const err = new Error('این شیفت در حالت کمپین است و پایان خودکار دارد.');
      err.statusCode = 400;
      throw err;
    }
    if (shift.isResolving) {
      const err = new Error('درخواست قبلی این شیفت در حال پردازش است؛ لحظه‌ای صبر کنید.');
      err.statusCode = 409;
      throw err;
    }

    shift.completed = true;
    const completedAt = new Date().toISOString();
    const servedCount = shift.servedCustomers.length;
    const computedStars =
      servedCount === 0
        ? 0
        : shift.perfectCount >= 3
          ? 3
          : shift.perfectCount >= 1
            ? 2
            : 1;
    const summary = {
      shiftId: shift.id,
      mode: 'endless',
      isEndless: true,
      nightNumber: shift.nightNumber,
      nightTitleFa: shift.nightTitleFa,
      completedAt,
      totalCoinsEarned: shift.coinsEarned,
      totalXpEarned: shift.xpEarned,
      perfectCount: shift.perfectCount,
      closeCount: shift.closeCount,
      wrongCount: shift.wrongCount,
      timeoutCount: shift.timeoutCount,
      servedCount,
      bestCombo: shift.bestComboInShift,
      starsEarned: computedStars,
      stars: computedStars,
      missionCompleted: servedCount > 0
    };

    let diaryEntry = null;
    let newlyUnlockedAchievements = [];
    let newlyUnlockedMilestones = [];
    let updatedProfile = null;
    let newBestCoins = false;
    let newBestStreak = false;

    await this.storage.updateDb((draft) => {
      const p = draft.playerProfile;
      if (shift.coinsEarned > (p.endlessBestCoins || 0)) {
        p.endlessBestCoins = shift.coinsEarned;
        newBestCoins = true;
      }
      if (shift.bestComboInShift > (p.endlessBestStreak || 0)) {
        p.endlessBestStreak = shift.bestComboInShift;
        newBestStreak = true;
      }

      if (servedCount > 0) {
        diaryEntry = generateNightlyDiaryEntry({
          nightNumber: shift.nightNumber,
          nightTitleFa: shift.nightTitleFa,
          weather: shift.weather,
          starsEarned: summary.starsEarned,
          coinsEarned: shift.coinsEarned,
          perfectCount: shift.perfectCount,
          totalCustomers: servedCount,
          visitorNames: shift.servedCustomers.map((s) => CHARACTERS[s.characterId]?.nameFa).filter(Boolean),
          giftedEvents: shift.giftedEvents || [],
          ownedCafeDeed: Boolean(p.ownedCafeDeed),
          baristaName: p.baristaName || 'باریستای نیمه‌شب',
          isEndless: true
        });
        if (!Array.isArray(p.diaryEntries)) p.diaryEntries = [];
        p.diaryEntries = [diaryEntry, ...p.diaryEntries].slice(0, 40);
      }

      newlyUnlockedMilestones = this.syncLifeMilestones(p);
      newlyUnlockedAchievements = this.evaluateAndUnlockAchievements(p);

      draft.shiftHistory = [summary, ...(draft.shiftHistory || [])].slice(0, 20);
      if (servedCount > 0 && shift.coinsEarned > 0) {
        draft.leaderboard = [
          ...(draft.leaderboard || []),
          {
            mode: 'endless',
            isEndless: true,
            labelFa: 'شیفت آزاد',
            nightNumber: shift.nightNumber,
            coins: shift.coinsEarned,
            stars: summary.starsEarned,
            date: completedAt,
            perfectCount: shift.perfectCount
          }
        ]
          .sort((a, b) => b.coins - a.coins)
          .slice(0, 10);
      }

      updatedProfile = p;
      return draft;
    });

    this.activeShifts.delete(shift.id);

    return {
      ...summary,
      newBestCoins,
      newBestStreak,
      diaryEntry,
      newlyUnlockedMilestones,
      newlyUnlockedAchievements,
      playerProfile: updatedProfile
    };
  }

  /**
   * Purchase an upgrade from the shop
   */
  async buyUpgrade(upgradeId) {
    const upgrade = UPGRADES[upgradeId];
    if (!upgrade) {
      const err = new Error('مورد ارتقای درخواستی معتبر نیست.');
      err.statusCode = 400;
      throw err;
    }

    let updatedProfile;
    let newlyUnlockedAchievements = [];
    await this.storage.updateDb((draft) => {
      const profile = draft.playerProfile;

      if (profile.unlockedUpgrades.includes(upgradeId)) {
        const err = new Error('این ارتقا قبلاً خریداری و فعال شده است.');
        err.statusCode = 400;
        throw err;
      }

      if (profile.coins < upgrade.cost) {
        const err = new Error(`سکه ناکافی است. موجودی: ${profile.coins}، قیمت: ${upgrade.cost}`);
        err.statusCode = 400;
        throw err;
      }

      profile.coins -= upgrade.cost;
      profile.unlockedUpgrades.push(upgradeId);
      if (!Array.isArray(profile.equippedUpgrades)) {
        profile.equippedUpgrades = [...profile.unlockedUpgrades];
      } else if (!profile.equippedUpgrades.includes(upgradeId)) {
        profile.equippedUpgrades.push(upgradeId);
      }
      newlyUnlockedAchievements = this.evaluateAndUnlockAchievements(profile);
      updatedProfile = profile;
      return draft;
    });

    if (updatedProfile) {
      Object.defineProperty(updatedProfile, '_newlyUnlockedAchievements', {
        value: newlyUnlockedAchievements,
        enumerable: false,
        configurable: true
      });
    }
    return updatedProfile;
  }

  /**
   * Equip or unequip an already-owned upgrade for real-time kiosk customization
   */
  async toggleEquipUpgrade(upgradeId) {
    const upgrade = UPGRADES[upgradeId];
    if (!upgrade) {
      const err = new Error('مورد ارتقای درخواستی معتبر نیست.');
      err.statusCode = 400;
      throw err;
    }

    let updatedProfile;
    await this.storage.updateDb((draft) => {
      const profile = draft.playerProfile;

      if (!Array.isArray(profile.unlockedUpgrades) || !profile.unlockedUpgrades.includes(upgradeId)) {
        const err = new Error('ابتدا باید این ارتقا را از فروشگاه خریداری کنید.');
        err.statusCode = 400;
        throw err;
      }

      if (!Array.isArray(profile.equippedUpgrades)) {
        profile.equippedUpgrades = [...profile.unlockedUpgrades];
      }

      const idx = profile.equippedUpgrades.indexOf(upgradeId);
      if (idx >= 0) {
        profile.equippedUpgrades.splice(idx, 1);
      } else {
        profile.equippedUpgrades.push(upgradeId);
      }

      updatedProfile = profile;
      return draft;
    });

    return updatedProfile;
  }

  /**
   * Handle interactive Barista-Customer conversation (max 1 per customer visit)
   */
  async chatWithCustomer(shiftId, { customerIndex, optionId } = {}) {
    const shift = this.activeShifts.get(shiftId);
    if (!shift || shift.completed) {
      const err = new Error('شیفت فعال یافت نشد یا به پایان رسیده است.');
      err.statusCode = 404;
      throw err;
    }

    if (shift.isResolving) {
      const err = new Error('سفارش یا گفتگوی این مشتری در حال پردازش است.');
      err.statusCode = 409;
      throw err;
    }

    const currentIndex = shift.currentCustomerIndex;
    if (customerIndex !== undefined && Number(customerIndex) !== currentIndex) {
      const err = new Error('نوبت این مشتری تغییر کرده است.');
      err.statusCode = 409;
      throw err;
    }

    const customer = shift.customers[currentIndex];
    if (!customer || customer.served || shift.resolvedIndices.has(currentIndex)) {
      const err = new Error('مشتری فعلی یافت نشد یا قبلاً سرویس گرفته است.');
      err.statusCode = 409;
      throw err;
    }

    if (customer.hasChatted) {
      const err = new Error('گفتگو با این مشتری در این نوبت قبلاً انجام شده است.');
      err.statusCode = 409;
      throw err;
    }

    const character = CHARACTERS[customer.characterId];
    const convNode =
      shift.conversationNodes?.get(customer.id) ||
      character?.conversation?.[0];

    const selectedOpt = (convNode?.options || []).find((opt) => opt.id === optionId);
    if (!selectedOpt) {
      const err = new Error('گزینه انتخابی در درخت گفتگوی این مشتری یافت نشد.');
      err.statusCode = 400;
      throw err;
    }

    const pProfile = character?.personalityProfile || customer.personalityProfile || {};
    const affinity = selectedOpt.affinity || 'good';
    let bondGained = 0;
    let patienceBoost = 0.10;
    let repGain = 1;
    let xpGained = 8;
    let mood = selectedOpt.mood || 'neutral';

    if (affinity === 'best') {
      bondGained = 1;
      patienceBoost = pProfile.temperament === 'moody_sensitive' ? 0.26 : 0.20;
      repGain = pProfile.temperament === 'warm_forgiving' ? 4 : 3;
      xpGained = 15;
      mood = selectedOpt.mood || 'delighted';
    } else if (affinity === 'awkward') {
      bondGained = 0;
      patienceBoost = typeof pProfile.chatAwkwardPenalty === 'number' ? pProfile.chatAwkwardPenalty : -0.05;
      repGain = 0;
      xpGained = 0;
      mood = selectedOpt.mood || 'impatient';
    }

    let updatedProfile;
    let leveledUp = false;
    let newLevel = 1;
    let bondLeveledUp = false;
    let newBondLevel = customer.bondLevel || 1;
    let newlyUnlockedAchievements = [];

    await this.storage.updateDb((draft) => {
      const p = draft.playerProfile;
      this.recordMetCharacter(p, customer.characterId);
      if (affinity !== 'awkward') {
        p.successfulChats = (p.successfulChats || 0) + 1;
      }

      const prevLvl = p.level || 1;
      if (xpGained > 0) {
        p.xp = (p.xp || 0) + xpGained;
      }
      const rankInfo = getRankForXp(p.xp || 0);
      leveledUp = rankInfo.level > prevLvl;
      p.level = rankInfo.level;
      p.rankTitle = rankInfo.titleFa;
      newLevel = p.level;

      if (bondGained > 0) {
        const bondOutcome = this.applyCustomerBond(p, customer.characterId, bondGained);
        bondLeveledUp = bondOutcome.bondLeveledUp;
        newBondLevel = bondOutcome.newBondLevel;
      } else {
        newBondLevel = p.customerBonds?.[customer.characterId]?.level || 1;
      }

      const baseRep = Number.isFinite(Number(p.reputation)) ? Number(p.reputation) : 100;
      p.reputation = Math.max(0, Math.min(100, baseRep + repGain));
      newlyUnlockedAchievements = this.evaluateAndUnlockAchievements(p);
      if (p.level > prevLvl) leveledUp = true;
      newLevel = p.level;
      updatedProfile = p;
      return draft;
    });

    shift.xpEarned += xpGained;
    customer.hasChatted = true;
    customer.bondLevel = newBondLevel;
    customer.isNewcomer = false;
    const chatResult = {
      optionId,
      affinity,
      replyText: selectedOpt.reply,
      mood,
      patienceBoost,
      bondGained,
      xpGained,
      repGained: repGain,
      leveledUp,
      newLevel,
      bondLeveledUp,
      newBondLevel
    };
    customer.chatResult = chatResult;

    return {
      ...chatResult,
      newlyUnlockedAchievements,
      playerProfile: updatedProfile
    };
  }

  /**
   * Handle First-Time Visitor Welcome Gift (max 1 per newcomer lifetime)
   */
  async giveWelcomeGift(shiftId, { customerIndex, giftId } = {}) {
    const shift = this.activeShifts.get(shiftId);
    if (!shift || shift.completed) {
      const err = new Error('شیفت فعال یافت نشد یا به پایان رسیده است.');
      err.statusCode = 404;
      throw err;
    }

    if (shift.isResolving) {
      const err = new Error('سفارش یا هدیه این مشتری در حال پردازش است.');
      err.statusCode = 409;
      throw err;
    }

    const gift = WELCOME_GIFTS[giftId];
    if (!gift) {
      const err = new Error(`هدیه خوش‌آمد نامعتبر است: ${giftId}`);
      err.statusCode = 400;
      throw err;
    }

    const currentIndex = shift.currentCustomerIndex;
    if (customerIndex !== undefined && Number(customerIndex) !== currentIndex) {
      const err = new Error('نوبت این مشتری تغییر کرده است.');
      err.statusCode = 409;
      throw err;
    }

    const customer = shift.customers[currentIndex];
    if (!customer || customer.served || shift.resolvedIndices.has(currentIndex)) {
      const err = new Error('مشتری فعلی یافت نشد یا قبلاً سرویس گرفته است.');
      err.statusCode = 409;
      throw err;
    }

    if (!customer.isNewcomer) {
      const err = new Error('هدیه خوش‌آمد فقط برای مهمان‌هایی است که اولین بار به کافه می‌آیند.');
      err.statusCode = 409;
      throw err;
    }

    const dbSnapshot = await this.storage.getDb();
    const profileSnapshot = dbSnapshot.playerProfile || {};

    if (customer.hasGifted || profileSnapshot.giftedCharacters?.[customer.characterId]) {
      const err = new Error('به این مهمان قبلاً هدیه خوش‌آمدگویی تقدیم شده است.');
      err.statusCode = 409;
      throw err;
    }

    if ((profileSnapshot.coins || 0) < gift.cost) {
      const err = new Error(`سکه کافی برای تهیه «${gift.nameFa}» ندارید. نیاز: ${gift.cost} سکه.`);
      err.statusCode = 400;
      throw err;
    }

    const character = CHARACTERS[customer.characterId] || {};
    const preferredGiftId = character.preferredGiftId || customer.preferredGiftId || 'handwritten_card';
    const isMatched = giftId === preferredGiftId;

    const bondGained = isMatched ? 2 : 1;
    const patienceBoost = isMatched ? 0.25 : 0.15;
    const repGain = isMatched ? 4 : 2;
    const xpGained = isMatched ? 20 : 10;
    const reactionText =
      (isMatched && PREFERRED_GIFT_REACTIONS[customer.characterId]) ||
      (WARM_GIFT_FALLBACK_REACTIONS[giftId]
        ? WARM_GIFT_FALLBACK_REACTIONS[giftId](customer.characterNameFa)
        : `${customer.characterNameFa} با لبخند گرم از هدیه خوش‌آمدت تشکر کرد.`);

    let updatedProfile;
    let leveledUp = false;
    let newLevel = 1;
    let bondLeveledUp = false;
    let newBondLevel = customer.bondLevel || 1;
    let newlyUnlockedGiftAchievements = [];

    await this.storage.updateDb((draft) => {
      const p = draft.playerProfile;
      if ((p.coins || 0) < gift.cost) {
        const err = new Error(`سکه کافی برای تهیه «${gift.nameFa}» ندارید.`);
        err.statusCode = 400;
        throw err;
      }

      if (p.giftedCharacters?.[customer.characterId]) {
        const err = new Error('به این مهمان قبلاً هدیه خوش‌آمدگویی تقدیم شده است.');
        err.statusCode = 409;
        throw err;
      }

      p.coins -= gift.cost;
      if (!p.giftedCharacters || typeof p.giftedCharacters !== 'object') {
        p.giftedCharacters = {};
      }
      p.giftedCharacters[customer.characterId] = {
        giftId,
        nightNumber: shift.nightNumber,
        matched: isMatched,
        notedAt: new Date().toISOString()
      };

      const prevLvl = p.level || 1;
      p.xp = (p.xp || 0) + xpGained;
      const rankInfo = getRankForXp(p.xp);
      leveledUp = rankInfo.level > prevLvl;
      p.level = rankInfo.level;
      p.rankTitle = rankInfo.titleFa;
      newLevel = p.level;

      const bondOutcome = this.applyCustomerBond(p, customer.characterId, bondGained);
      bondLeveledUp = bondOutcome.bondLeveledUp;
      newBondLevel = bondOutcome.newBondLevel;

      const baseRep = Number.isFinite(Number(p.reputation)) ? Number(p.reputation) : 100;
      p.reputation = Math.max(0, Math.min(100, baseRep + repGain));

      // Save immediate heartfelt gift memory inside Barista Diary
      if (!Array.isArray(p.diaryEntries)) p.diaryEntries = [];
      const giftDiaryEntry = {
        id: `diary_gift_${customer.characterId}_${Date.now()}`,
        nightNumber: shift.nightNumber,
        type: 'welcome_gift',
        titleFa: `خوش‌آمدگویی شب ${shift.nightNumber} به ${customer.characterNameFa}`,
        textFa: `برای اولین حضور ${customer.characterNameFa} کنار فنجانش «${gift.nameFa}» گذاشتم. ${reactionText}`,
        giftId,
        matched: isMatched,
        createdAt: new Date().toISOString()
      };
      p.diaryEntries = [giftDiaryEntry, ...p.diaryEntries].slice(0, 40);

      const giftAchievements = this.evaluateAndUnlockAchievements(p);
      giftAchievements.forEach((a) => newlyUnlockedGiftAchievements.push(a));
      if (p.level > prevLvl) leveledUp = true;
      newLevel = p.level;

      updatedProfile = p;
      return draft;
    });

    shift.xpEarned += xpGained;
    shift.giftedEvents = shift.giftedEvents || [];
    shift.giftedEvents.push({
      characterId: customer.characterId,
      characterNameFa: customer.characterNameFa,
      giftId,
      giftName: gift.nameFa,
      matched: isMatched
    });

    customer.hasGifted = true;
    customer.bondLevel = newBondLevel;

    return {
      giftId,
      giftName: gift.nameFa,
      matched: isMatched,
      costPaid: gift.cost,
      reactionText,
      mood: 'delighted',
      patienceBoost,
      bondGained,
      xpGained,
      repGained: repGain,
      leveledUp,
      newLevel,
      bondLeveledUp,
      newBondLevel,
      newlyUnlockedAchievements: newlyUnlockedGiftAchievements,
      playerProfile: updatedProfile
    };
  }

  /**
   * Persist introSeen, story milestone ID, or pre-shift reflection log
   */
  async updateStoryState({ introSeen, milestoneId, diaryReflection } = {}) {
    let updatedProfile;
    await this.storage.updateDb((draft) => {
      const p = draft.playerProfile;
      if (typeof introSeen === 'boolean') {
        p.introSeen = introSeen;
      }
      if (milestoneId && typeof milestoneId === 'string') {
        if (!Array.isArray(p.seenStoryMilestones)) {
          p.seenStoryMilestones = [];
        }
        if (!p.seenStoryMilestones.includes(milestoneId)) {
          p.seenStoryMilestones.push(milestoneId);
        }
      }
      if (diaryReflection && typeof diaryReflection === 'object' && diaryReflection.textFa) {
        if (!Array.isArray(p.diaryEntries)) p.diaryEntries = [];
        const reflId = `diary_refl_${diaryReflection.nightNumber || 1}_${diaryReflection.choiceId || 'note'}`;
        if (!p.diaryEntries.some((entry) => entry.id === reflId)) {
          p.diaryEntries = [
            {
              id: reflId,
              nightNumber: Number(diaryReflection.nightNumber || 1),
              type: 'reflection',
              titleFa: diaryReflection.titleFa || `یادداشت پیش از کرکره شب ${diaryReflection.nightNumber || 1}`,
              tagFa: diaryReflection.tagFa || 'حس‌وحال باریستا',
              textFa: diaryReflection.textFa,
              createdAt: new Date().toISOString()
            },
            ...p.diaryEntries
          ].slice(0, 40);
        }
      }
      updatedProfile = p;
      return draft;
    });
    return updatedProfile;
  }

  /**
   * Update custom barista identity name safely (2..24 chars)
   */
  async updateBaristaName(baristaName) {
    const clean = typeof baristaName === 'string' ? baristaName.trim() : '';
    if (clean.length < 2 || clean.length > 24) {
      const err = new Error('نام باریستا باید بین ۲ تا ۲۴ کاراکتر باشد.');
      err.statusCode = 400;
      throw err;
    }

    let updatedProfile;
    await this.storage.updateDb((draft) => {
      draft.playerProfile.baristaName = clean;
      updatedProfile = draft.playerProfile;
      return draft;
    });
    return updatedProfile;
  }

  /**
   * Export clean backup snapshot of player profile, shift history & leaderboard
   */
  async exportSave() {
    const db = await this.storage.getDb();
    return {
      app: 'Midnight Cafe',
      version: '7.0',
      exportedAt: new Date().toISOString(),
      playerProfile: db.playerProfile,
      shiftHistory: db.shiftHistory || [],
      leaderboard: db.leaderboard || []
    };
  }

  /**
   * Safely import backup save through storage migration & sanitization pipeline
   */
  async importSave(rawSaveData) {
    const candidate =
      rawSaveData &&
      typeof rawSaveData === 'object' &&
      !Array.isArray(rawSaveData) &&
      rawSaveData.save &&
      typeof rawSaveData.save === 'object' &&
      !Array.isArray(rawSaveData.save)
        ? rawSaveData.save
        : rawSaveData;

    if (
      !candidate ||
      typeof candidate !== 'object' ||
      Array.isArray(candidate) ||
      !candidate.playerProfile ||
      typeof candidate.playerProfile !== 'object' ||
      Array.isArray(candidate.playerProfile)
    ) {
      const err = new Error('ساختار فایل پشتیبان نامعتبر است.');
      err.statusCode = 400;
      throw err;
    }

    await this.storage.importState(candidate);
    return this.getFullState();
  }

  /**
   * Reset persisted storage cleanly (shared across server & offline mobile engine)
   */
  async resetSave() {
    this.activeShifts.clear();
    await this.storage.resetDb();
    return this.getFullState();
  }

  /**
   * Get full game metadata and player profile
   */
  async getFullState() {
    const db = await this.storage.getDb();
    return {
      playerProfile: db.playerProfile,
      nights: NIGHTS,
      recipes: RECIPES,
      ingredients: INGREDIENTS,
      upgrades: UPGRADES,
      gifts: WELCOME_GIFTS,
      temperaments: TEMPERAMENTS,
      achievements: ACHIEVEMENT_LIST.map(({ check, ...meta }) => meta),
      nightEvents: NIGHT_EVENTS,
      characters: CHARACTERS,
      story: {
        chapters: STORY_CHAPTERS,
        finale: FINALE_EPILOGUE,
        lifeMilestones: LIFE_MILESTONES
      },
      levelRanks: LEVEL_RANKS,
      shiftHistory: db.shiftHistory,
      leaderboard: db.leaderboard
    };
  }
}

export { GameEngine };
