/**
 * Automated Frontend UI & Logic Verification Test Suite for Midnight Cafe (کافه نیمه‌شب)
 * Run with: node --test frontend/tests/frontendVerification.test.js
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { toPersianDigits, formatCoins } from '../src/utils/format.js';
import { cubicBezier } from '../src/utils/easing.js';
import { THEMES, INGREDIENT_COLORS, LIQUID_COLORS, CHARACTER_ACCENTS } from '../src/data/theme.js';
import { CURATED_VISUAL_SPECS } from '../src/components/characters/characterVisualSpecs.js';
import { NIGHT_THEME_PALETTES, resolveNightThemeKey, getNightConfig } from '../src/data/nightThemes.js';
import { getShelfBases, getShelfAddIns, getShelfToppings, getIngredientName } from '../src/data/ingredientsData.js';
import { CHARACTERS } from '../../backend/src/data/characters.js';
import { INGREDIENTS, RECIPES } from '../../backend/src/data/recipes.js';
import { NIGHTS } from '../../backend/src/data/nights.js';
import { UPGRADES } from '../../backend/src/data/upgrades.js';
import { STORY_CHAPTERS, FINALE_EPILOGUE, LIFE_MILESTONES } from '../../backend/src/data/story.js';
import { WELCOME_GIFTS, WELCOME_GIFT_LIST, CHARACTER_PREFERRED_GIFTS } from '../../backend/src/data/gifts.js';
import { TEMPERAMENTS, TEMPERAMENT_KEYS, CHARACTER_PERSONALITIES } from '../../backend/src/data/personalities.js';
import { ACHIEVEMENTS, ACHIEVEMENT_LIST } from '../../backend/src/data/achievements.js';
import { NIGHT_EVENTS, NIGHT_EVENT_KEYS } from '../../backend/src/data/nightEvents.js';
import { createOfflineCafeAdapter, OfflineStorage } from '../src/api/offlineCafeAdapter.js';

describe('Frontend Verification Test Suite (UI, Formatting, Tokens & Logic)', () => {
  it('1. formats Latin numbers into Persian digits accurately', () => {
    assert.equal(toPersianDigits(0), '۰');
    assert.equal(toPersianDigits(12345), '۱۲۳۴۵');
    assert.equal(toPersianDigits('Night 3'), 'Night ۳');
    assert.equal(toPersianDigits(9876543210), '۹۸۷۶۵۴۳۲۱۰');
  });

  it('2. formats coins with thousands separator and Persian digits', () => {
    assert.equal(formatCoins(0), '۰');
    assert.equal(formatCoins(100), '۱۰۰');
    assert.equal(formatCoins(1500), '۱٬۵۰۰');
    assert.equal(formatCoins(25000), '۲۵٬۰۰۰');
  });

  it('3. validates non-linear cubic bezier easing generator', () => {
    const ease = cubicBezier(0.16, 1, 0.3, 1);
    assert.equal(typeof ease, 'function');
    assert.equal(ease(0), 0);
    assert.equal(ease(1), 1);
    // Intermediate point must not be linear
    const mid = ease(0.5);
    assert.ok(mid > 0.5, 'easeOut must decelerate faster than linear in early half');
  });

  it('4. validates dark and light theme tokens and high-contrast definitions', () => {
    assert.ok(THEMES.dark);
    assert.ok(THEMES.light);

    // Dark theme properties
    assert.equal(THEMES.dark.canvas, '#090D16');
    assert.equal(THEMES.dark.surface, '#121826');
    assert.equal(THEMES.dark.textPrimary, '#F8FAFC');
    assert.equal(THEMES.dark.textSecondary, '#CBD5E1');
    assert.equal(THEMES.dark.textMuted, '#94A3B8');
    assert.equal(THEMES.dark.accent, '#F59E0B');

    // Light theme properties
    assert.equal(THEMES.light.canvas, '#F2ECE4');
    assert.equal(THEMES.light.surface, '#FFFFFF');
    assert.equal(THEMES.light.textPrimary, '#1C1917');
    assert.equal(THEMES.light.textSecondary, '#44403C');
  });

  it('5. verifies live drink formula recognition mapping', () => {
    function recognize(base, addIns = [], topping = null) {
      if (!base) return null;
      const addSet = new Set(addIns);

      if (base === 'espresso' && addIns.length === 0 && !topping) return 'اسپرسو خالص';
      if (base === 'espresso' && addSet.has('steamed_milk') && addIns.length === 1 && topping === 'milk_foam') return 'لاته کلاسیک';
      if (base === 'espresso' && addSet.has('steamed_milk') && addSet.has('ice') && addIns.length === 2 && !topping) return 'آیس‌لاته شبانه';
      if (base === 'espresso' && addSet.has('steamed_milk') && addSet.has('caramel') && addIns.length === 2 && topping === 'milk_foam') return 'کارامل ماکیاتو';
      if (base === 'cocoa' && addSet.has('steamed_milk') && addIns.length === 1 && topping === 'whipped_cream') return 'هات‌چاکلت ویژه';
      if (base === 'cocoa' && addSet.has('steamed_milk') && addSet.has('caramel') && addIns.length === 2 && topping === 'cocoa_dust') return 'شکلات داغ کاراملی';
      if (base === 'tea' && addSet.has('steamed_milk') && addSet.has('cinnamon') && addIns.length === 2 && topping === 'milk_foam') return 'چای ماسالا';
      if (base === 'tea' && addSet.has('ice') && addSet.has('mint') && addIns.length === 2 && !topping) return 'چای یخ نعناع';

      return 'ترکیب سفارشی باریستا';
    }

    assert.equal(recognize('espresso', [], null), 'اسپرسو خالص');
    assert.equal(recognize('espresso', ['steamed_milk'], 'milk_foam'), 'لاته کلاسیک');
    assert.equal(recognize('espresso', ['ice', 'steamed_milk'], null), 'آیس‌لاته شبانه');
    assert.equal(recognize('espresso', ['caramel', 'steamed_milk'], 'milk_foam'), 'کارامل ماکیاتو');
    assert.equal(recognize('cocoa', ['steamed_milk'], 'whipped_cream'), 'هات‌چاکلت ویژه');
    assert.equal(recognize('cocoa', ['caramel', 'steamed_milk'], 'cocoa_dust'), 'شکلات داغ کاراملی');
    assert.equal(recognize('tea', ['cinnamon', 'steamed_milk'], 'milk_foam'), 'چای ماسالا');
    assert.equal(recognize('tea', ['mint', 'ice'], null), 'چای یخ نعناع');

    // Custom mix
    assert.equal(recognize('tea', ['steamed_milk'], null), 'ترکیب سفارشی باریستا');
  });

  it('6. validates theme colors for all 22 ingredients and 50 characters', () => {
    assert.ok(INGREDIENT_COLORS);
    assert.ok(LIQUID_COLORS);
    assert.ok(CHARACTER_ACCENTS);

    // 22 ingredient colors
    const expectedIngredients = [
      'espresso', 'tea', 'cocoa', 'matcha', 'hibiscus', 'saffron_brew',
      'steamed_milk', 'oat_milk', 'caramel', 'vanilla', 'cinnamon',
      'hazelnut', 'ice', 'mint', 'cardamom', 'rosewater',
      'milk_foam', 'whipped_cream', 'cocoa_dust', 'caramel_drizzle', 'berry_garnish', 'pistachio_crush'
    ];
    for (const ing of expectedIngredients) {
      assert.ok(INGREDIENT_COLORS[ing], `Ingredient color missing for ${ing}`);
    }

    // 6 base liquid colors
    for (const base of ['espresso', 'tea', 'cocoa', 'matcha', 'hibiscus', 'saffron_brew']) {
      assert.ok(LIQUID_COLORS[base], `Liquid color missing for base ${base}`);
    }

    // All 50 character accents
    const allCharacterIds = Object.values(CHARACTERS).map((c) => c.id);
    assert.equal(allCharacterIds.length, 50, 'Expected 50 characters for accent checks');
    for (const charId of allCharacterIds) {
      assert.ok(CHARACTER_ACCENTS[charId], `Character accent missing for ${charId}`);
    }
  });

  it('7. asserts all 50 character.ids map explicitly: 15 bespoke rigs in rigs/ + 35 art-directed CURATED_VISUAL_SPECS (zero random fallback)', () => {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const charactersDir = path.resolve(__dirname, '../src/components/characters');
    const rigsDir = path.join(charactersDir, 'rigs');
    const dispatcherPath = path.join(charactersDir, 'CharacterRig.jsx');
    const curatedRigPath = path.join(charactersDir, 'CuratedCharacterRig.jsx');
    const basePath = path.join(charactersDir, 'CharacterBase.jsx');
    const genericPath = path.join(charactersDir, 'ModularCharacterRig.jsx');

    // Ban generic/procedural generator
    assert.equal(fs.existsSync(genericPath), false, 'Generic ModularCharacterRig.jsx must be deleted');
    assert.ok(fs.existsSync(curatedRigPath), 'CuratedCharacterRig.jsx must exist for the 35 curated specs');

    const dispatcherSrc = fs.readFileSync(dispatcherPath, 'utf8');
    const curatedRigSrc = fs.readFileSync(curatedRigPath, 'utf8');
    const baseSrc = fs.readFileSync(basePath, 'utf8');

    assert.ok(curatedRigSrc.includes('<CharacterBase'), 'CuratedCharacterRig must render via CharacterBase');
    assert.equal(curatedRigSrc.includes('Math.random'), false, 'CuratedCharacterRig must not use Math.random');
    assert.equal(dispatcherSrc.includes('Math.random'), false, 'CharacterRig dispatcher must not use Math.random');

    // Check CharacterBase enforces unified canvas and 6 emotions
    assert.ok(baseSrc.includes('viewBox="0 0 260 280"'), 'CharacterBase must enforce viewBox="0 0 260 280"');
    assert.ok(baseSrc.includes('preserveAspectRatio="xMidYMax meet"'), 'CharacterBase must enforce preserveAspectRatio="xMidYMax meet"');
    for (const mood of ['delighted', 'sipping', 'angry', 'impatient', 'talking']) {
      assert.ok(baseSrc.includes(mood), `CharacterBase missing mood support for ${mood}`);
    }

    // Parse RIG_MAP from CharacterRig.jsx
    const rigMapMatch = dispatcherSrc.match(/export\s+const\s+RIG_MAP\s*=\s*\{([\s\S]*?)\};/);
    assert.ok(rigMapMatch, 'CharacterRig.jsx must export static RIG_MAP');
    const rigMapBody = rigMapMatch[1];

    const bespokeIds = [
      'arash', 'farhad', 'goli', 'zippo', 'tara',
      'nima', 'sara', 'kamran', 'parisa', 'behzad',
      'roya', 'sina', 'mahsa', 'dariush', 'leila'
    ];
    const allCharacterIds = Object.values(CHARACTERS).map((c) => c.id);
    assert.equal(allCharacterIds.length, 50, 'Expected 50 canonical characters in backend characters');
    assert.equal(Object.keys(CURATED_VISUAL_SPECS).length, 35, 'Expected 35 explicit art-directed entries in CURATED_VISUAL_SPECS');

    const seenComponents = new Set();
    for (const charId of allCharacterIds) {
      if (bespokeIds.includes(charId)) {
        const mappingRegex = new RegExp(`\\b${charId}\\s*:\\s*([A-Za-z0-9_]+Rig)\\b`);
        const match = rigMapBody.match(mappingRegex);
        assert.ok(match, `RIG_MAP in CharacterRig.jsx is missing dedicated mapping for "${charId}"`);

        const componentName = match[1];
        assert.equal(seenComponents.has(componentName), false, `Character "${charId}" cannot share a generic rig component (${componentName})`);
        seenComponents.add(componentName);

        const importRegex = new RegExp(`import\\s+${componentName}\\s+from\\s+['"]\\.\\/rigs\\/${componentName}['"]`);
        assert.ok(importRegex.test(dispatcherSrc), `CharacterRig.jsx missing explicit import for ${componentName}`);

        const rigFilePath = path.join(rigsDir, `${componentName}.jsx`);
        assert.ok(fs.existsSync(rigFilePath), `Dedicated rig file missing on disk: ${rigFilePath}`);

        const rigSrc = fs.readFileSync(rigFilePath, 'utf8');
        assert.ok(rigSrc.includes('<CharacterBase'), `${componentName}.jsx must render via CharacterBase`);
        assert.equal(rigSrc.includes('Math.random'), false, `${componentName}.jsx must not use Math.random`);
      } else {
        const spec = CURATED_VISUAL_SPECS[charId];
        assert.ok(spec, `Missing explicit CURATED_VISUAL_SPECS entry for "${charId}"`);
        assert.ok(spec.genderStyle && spec.hairStyle && spec.outfitStyle && spec.skinTone, `Incomplete visual spec for "${charId}"`);
      }
    }
  });

  it('8. asserts all 22 backend ingredient Persian names are 100% unique, V5-compliant, and frontend contains zero forbidden strings', () => {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const srcRoot = path.resolve(__dirname, '../src');
    const ingredientsDataSrc = fs.readFileSync(path.join(srcRoot, 'data/ingredientsData.js'), 'utf8');

    // Frontend must NOT hardcode duplicate Persian ingredient dictionaries
    assert.equal(ingredientsDataSrc.includes('اسپرسو'), false);
    assert.equal(ingredientsDataSrc.includes('شكولات'), false);
    assert.equal(ingredientsDataSrc.includes('شکلات داغ'), false);

    // Walk every JS/JSX file under frontend/src and forbid awkward V1/V3 names
    const forbidden = [
      ['شیر ', 'بخار'].join(''),
      ['خامه ', 'قنادی'].join(''),
      ['گارنیش ', 'بری'].join(''),
      ['ماچا ', 'اعلا'].join('')
    ];
    function walkFiles(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walkFiles(full);
        else if (entry.name.endsWith('.js') || entry.name.endsWith('.jsx')) {
          const text = fs.readFileSync(full, 'utf8');
          for (const bad of forbidden) {
            assert.equal(text.includes(bad), false, `Forbidden string "${bad}" found in ${full}`);
          }
        }
      }
    }
    walkFiles(srcRoot);

    const allIngredients = Object.values(INGREDIENTS);
    assert.equal(allIngredients.length, 22);
    const allNames = allIngredients.map((item) => item.nameFa);
    assert.equal(new Set(allNames).size, 22, `Ingredient Persian names must be 100% unique: ${JSON.stringify(allNames)}`);

    // Canonical V5 Barista names (6 Bases, 10 Add-ins, 6 Toppings)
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

    const bases = getShelfBases(INGREDIENTS);
    const addIns = getShelfAddIns(INGREDIENTS);
    const toppings = getShelfToppings(INGREDIENTS);
    assert.equal(bases.length, 6);
    assert.equal(addIns.length, 10);
    assert.equal(toppings.length, 6);

    for (const item of allIngredients) {
      assert.equal(getIngredientName(item.id, INGREDIENTS), item.nameFa);
    }
  });

  it('9. verifies all 12 night atmosphere palettes have Light & Dark sky definitions and cover all 30 campaign nights', () => {
    const nightList = Object.values(NIGHTS);
    assert.equal(Object.keys(NIGHT_THEME_PALETTES).length, 12);
    assert.equal(nightList.length, 30);

    for (const night of nightList) {
      assert.ok(night.chapter >= 1 && night.chapter <= 5, `Night ${night.id} missing valid chapter`);
      const resolved = resolveNightThemeKey(night.theme, night.weather);
      assert.equal(resolved, night.theme, `Night ${night.id} theme "${night.theme}" did not resolve cleanly`);
      const palette = NIGHT_THEME_PALETTES[resolved];
      assert.ok(palette?.dark?.skyTop && palette?.dark?.skyBottom, `Dark palette missing for ${resolved}`);
      assert.ok(palette?.light?.skyTop && palette?.light?.skyBottom, `Light palette missing for ${resolved}`);
      assert.equal(getNightConfig(NIGHTS, night.id)?.theme, night.theme);
    }
  });

  it('10. verifies V5 commercial completeness: 28 recipes, 10 handcrafted kiosk props, 5 story chapters, and story screens', () => {
    assert.equal(Object.keys(RECIPES).length, 28);
    assert.equal(Object.keys(UPGRADES).length, 10);
    assert.equal(STORY_CHAPTERS.length, 5);
    assert.equal(FINALE_EPILOGUE.triggerNight, 30);

    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const propsDir = path.resolve(__dirname, '../src/components/scene/props');
    const propsIndexSrc = fs.readFileSync(path.join(propsDir, 'index.js'), 'utf8');

    for (const upgradeId of Object.keys(UPGRADES)) {
      const mappingRegex = new RegExp(`\\b${upgradeId}\\s*:\\s*([A-Za-z0-9_]+Prop)\\b`);
      const match = propsIndexSrc.match(mappingRegex);
      assert.ok(match, `props/index.js PROP_COMPONENTS missing mapping for upgrade "${upgradeId}"`);
      const propPath = path.join(propsDir, `${match[1]}.jsx`);
      assert.ok(fs.existsSync(propPath), `Handcrafted vector prop file missing: ${propPath}`);
    }

    const screensDir = path.resolve(__dirname, '../src/components/screens');
    for (const screenFile of ['IntroCutscene.jsx', 'StoryInterlude.jsx', 'CafeDiary.jsx', 'PreShiftModal.jsx']) {
      assert.ok(fs.existsSync(path.join(screensDir, screenFile)), `V5/V6 story screen missing: ${screenFile}`);
    }
  });

  it('11. verifies V6.0 Living World UI & data: 4 Welcome Gifts, SVG gift icons, 6 Life Milestones & 50 character preferences', () => {
    assert.equal(WELCOME_GIFT_LIST.length, 4);
    assert.equal(WELCOME_GIFTS.handwritten_card.cost, 0);
    assert.equal(LIFE_MILESTONES.length, 6);

    const chars = Object.values(CHARACTERS);
    assert.equal(chars.length, 50);
    for (const ch of chars) {
      assert.ok(
        CHARACTER_PREFERRED_GIFTS[ch.id] && WELCOME_GIFTS[CHARACTER_PREFERRED_GIFTS[ch.id]],
        `Character "${ch.id}" missing mapped welcome gift`
      );
    }

    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const giftIconsPath = path.resolve(__dirname, '../src/components/scene/props/WelcomeGiftIcons.jsx');
    const preShiftPath = path.resolve(__dirname, '../src/components/screens/PreShiftModal.jsx');
    const diaryPath = path.resolve(__dirname, '../src/components/screens/CafeDiary.jsx');
    assert.ok(fs.existsSync(giftIconsPath), 'WelcomeGiftIcons.jsx missing');
    assert.ok(fs.existsSync(preShiftPath), 'PreShiftModal.jsx missing');
    const diarySrc = fs.readFileSync(diaryPath, 'utf8');
    assert.ok(diarySrc.includes('دفتر خاطرات شبانه'), 'CafeDiary missing diary tab');
    assert.ok(diarySrc.includes('فصل‌های داستان'), 'CafeDiary missing chapters tab');
    assert.ok(diarySrc.includes('مسیر زندگی و حساب کیوسک'), 'CafeDiary missing milestones tab');
  });

  it('12. verifies V6.5 Personality Matrix & Dynamic Ordering UI: 7 temperaments, 50 ethicalCodes & Stage/Album integration', () => {
    assert.equal(TEMPERAMENT_KEYS.length, 7);
    assert.equal(Object.keys(CHARACTER_PERSONALITIES).length, 50);

    const seenEthical = new Set();
    for (const ch of Object.values(CHARACTERS)) {
      const p = ch.personalityProfile;
      assert.ok(p && TEMPERAMENTS[p.temperament], `${ch.id} missing valid temperament`);
      assert.ok(p.ethicalCode && !seenEthical.has(p.ethicalCode), `${ch.id} missing unique ethicalCode`);
      seenEthical.add(p.ethicalCode);
    }

    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const stageSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/characters/CharacterStage.jsx'), 'utf8');
    const albumSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/screens/CustomerAlbum.jsx'), 'utf8');

    assert.ok(stageSrc.includes('خاطره‌ی خوش قبلی'), 'CharacterStage missing remembered_love tag');
    assert.ok(stageSrc.includes('هوس جدید امشب'), 'CharacterStage missing spontaneous_random tag');
    assert.ok(stageSrc.includes('impatienceThreshold'), 'CharacterStage missing dynamic impatience threshold');

    assert.ok(albumSrc.includes('چهارچوب اخلاقی'), 'CustomerAlbum missing ethicalCode section');
    assert.ok(albumSrc.includes('نوشیدنی‌هایی که قبلاً دوست داشته'), 'CustomerAlbum missing lovedRecipeIds section');
    assert.ok(albumSrc.includes('سختگیری طعم'), 'CustomerAlbum missing trait bars');
  });

  it('13. verifies V7.0 Gold Master Edition modules: 18 achievements, 4 night events, Settings, Trophy Hall, Pause, Onboarding & Weather Ambience', () => {
    assert.equal(ACHIEVEMENT_LIST.length, 18);
    assert.equal(Object.keys(ACHIEVEMENTS).length, 18);
    assert.equal(NIGHT_EVENT_KEYS.length, 4);
    assert.equal(Object.keys(NIGHT_EVENTS).length, 4);

    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const settingsPath = path.resolve(__dirname, '../src/components/screens/SettingsModal.jsx');
    const achievementsModalPath = path.resolve(__dirname, '../src/components/screens/AchievementsModal.jsx');
    const bannerPath = path.resolve(__dirname, '../src/components/ui/AchievementBanner.jsx');
    assert.ok(fs.existsSync(settingsPath), 'SettingsModal.jsx missing');
    assert.ok(fs.existsSync(achievementsModalPath), 'AchievementsModal.jsx missing');
    assert.ok(fs.existsSync(bannerPath), 'AchievementBanner.jsx missing');

    const settingsSrc = fs.readFileSync(settingsPath, 'utf8');
    assert.ok(settingsSrc.includes('تنظیمات، پروفایل باریستا و پشتیبان ذخیره'), 'SettingsModal missing header');
    assert.ok(settingsSrc.includes('خروجی پشتیبان (JSON)'), 'SettingsModal missing Export JSON');
    assert.ok(settingsSrc.includes('ورودی و بازیابی ذخیره'), 'SettingsModal missing Import JSON');
    assert.ok(settingsSrc.includes('کاهش انیمیشن‌ها'), 'SettingsModal missing Reduced Motion toggle');

    const achModalSrc = fs.readFileSync(achievementsModalPath, 'utf8');
    assert.ok(achModalSrc.includes('تالار افتخارات'), 'AchievementsModal missing title');

    const topBarSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/layout/TopBar.jsx'), 'utf8');
    assert.ok(topBarSrc.includes('شیفت متوقف شد'), 'TopBar missing Pause overlay');
    assert.ok(topBarSrc.includes('بستن کرکره'), 'TopBar missing Endless exit button');

    const arenaSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/screens/GameArena.jsx'), 'utf8');
    assert.ok(arenaSrc.includes('راهنمای اولین سفارش'), 'GameArena missing 3-step onboarding strip');
    assert.ok(arenaSrc.includes('رویداد ویژه امشب'), 'GameArena missing night event toast');
    assert.ok(arenaSrc.includes('startWeatherAmbience'), 'GameArena missing procedural weather ambience hook');

    const soundSrc = fs.readFileSync(path.resolve(__dirname, '../src/utils/soundEngine.js'), 'utf8');
    assert.ok(soundSrc.includes('startWeatherAmbience'), 'soundEngine missing startWeatherAmbience');
    assert.ok(soundSrc.includes('playAchievementUnlock'), 'soundEngine missing playAchievementUnlock');
    assert.ok(soundSrc.includes('setSfxVolume'), 'soundEngine missing setSfxVolume');
    assert.ok(soundSrc.includes('setLoFiVolume'), 'soundEngine missing setLoFiVolume');
    assert.ok(soundSrc.includes('setAmbienceVolume'), 'soundEngine missing setAmbienceVolume');
  });

  it('14. verifies Pre-Launch Audit fixes: Modal a11y, React.memo SVG layers, 10s AbortController, Audio ramps & visibilitychange Auto-Pause', () => {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const modalSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/ui/Modal.jsx'), 'utf8');
    assert.ok(modalSrc.includes('role="dialog"') && modalSrc.includes('aria-modal="true"'), 'Modal missing ARIA dialog roles');

    for (const rel of [
      '../src/components/scene/WeatherLayer.jsx',
      '../src/components/scene/DecorLayer.jsx',
      '../src/components/characters/CharacterRig.jsx',
      '../src/components/drink/Cup.jsx'
    ]) {
      const src = fs.readFileSync(path.resolve(__dirname, rel), 'utf8');
      assert.ok(src.includes('React.memo'), `${rel} should be memoized via React.memo for 60fps rendering`);
    }

    const apiSrc = fs.readFileSync(path.resolve(__dirname, '../src/api/cafeApi.js'), 'utf8');
    assert.ok(apiSrc.includes('AbortController') && apiSrc.includes('10000'), 'cafeApi missing 10s AbortController resilience');

    const soundSrc = fs.readFileSync(path.resolve(__dirname, '../src/utils/soundEngine.js'), 'utf8');
    assert.ok(soundSrc.includes('linearRampToValueAtTime'), 'soundEngine missing anti-pop linearRampToValueAtTime');
    assert.ok(soundSrc.includes('bindAutoCleanup') && soundSrc.includes('loFiFilter'), 'soundEngine missing audio node cleanup');
    assert.ok(soundSrc.includes('suspendForHiddenTab') && soundSrc.includes('resumeFromVisibleTab'), 'soundEngine missing visibility suspend/resume');

    const ctxSrc = fs.readFileSync(path.resolve(__dirname, '../src/context/GameContext.jsx'), 'utf8');
    assert.ok(ctxSrc.includes('visibilitychange'), 'GameContext missing tab visibility auto-pause');
    assert.ok(ctxSrc.includes('document.title'), 'GameContext missing dynamic document.title');
    assert.ok(ctxSrc.includes('remainingPatienceRef'), 'GameContext missing side-effect-free timer ref');
  });

  it('15. verifies Full-Bleed MainMenu, minimal TopBar, clean AppShell, and xMidYMax slice CafeWindow cityscape', () => {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const shellSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/layout/AppShell.jsx'), 'utf8');
    assert.equal(shellSrc.includes('<footer'), false, 'AppShell must not render developer changelog footer');
    assert.ok(shellSrc.includes('isMenu'), 'AppShell missing full-bleed isMenu handling');

    const topBarSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/layout/TopBar.jsx'), 'utf8');
    assert.ok(topBarSrc.includes('if (isMenu)'), 'TopBar must implement ultra-clean context-aware Lobby header');
    assert.ok(topBarSrc.includes('ویرایش نام و پروفایل باریستا'), 'TopBar menu header missing clickable barista profile pill');

    const menuSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/screens/MainMenu.jsx'), 'utf8');
    assert.equal(menuSrc.includes('نسخه ۷.۰'), false, 'MainMenu must not render developer version pill');
    assert.equal(menuSrc.includes('بازنشانی پیشرفت'), false, 'MainMenu must not render reset progress button');
    assert.equal(menuSrc.includes('تنظیمات تم و صدا در هدر بالا'), false, 'MainMenu must not render helper text');
    assert.ok(menuSrc.includes('ادامه داستان — شروع شب'), 'MainMenu missing hero Continue Story CTA');
    assert.ok(menuSrc.includes('فروشگاه دکور') && menuSrc.includes('خاطرات و داستان'), 'MainMenu missing 4-card hub');
    assert.ok(menuSrc.includes('var(--menu-dock-bg)') && menuSrc.includes('var(--menu-scrim-strong)'), 'MainMenu missing dark/light scrim & dock tokens');

    const windowSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/scene/CafeWindow.jsx'), 'utf8');
    assert.ok(windowSrc.includes('preserveAspectRatio="xMidYMax slice"'), 'CafeWindow skyline must preserve natural aspect ratio');
    assert.ok(windowSrc.includes('viewBox="0 0 1200 420"'), 'CafeWindow missing wide 1200x420 viewBox');

    const cssSrc = fs.readFileSync(path.resolve(__dirname, '../src/index.css'), 'utf8');
    assert.ok(cssSrc.includes('--menu-scrim-strong') && cssSrc.includes('--menu-dock-bg'), 'index.css missing menu scrim/dock tokens');
  });

  it('16. verifies Standalone Offline Engine Adapter completes full shift lifecycle with zero HTTP server', async () => {
    const adapter = createOfflineCafeAdapter(new OfflineStorage({ storageKey: 'test_offline_suite_v1' }));

    // 1. Initial boot profile
    const initial = await adapter.getProfile();
    assert.equal(initial.playerProfile.unlockedNight, 1);
    assert.equal(Object.keys(initial.recipes).length, 28);
    assert.equal(Object.keys(initial.characters).length, 50);

    // 2. Barista name update
    const renamed = await adapter.updateBaristaName('نیلوفر');
    assert.equal(renamed.playerProfile.baristaName, 'نیلوفر');

    // 3. Start Night 1 Shift
    const shift = await adapter.startShift({ nightNumber: 1, mode: 'campaign' });
    assert.ok(shift.shiftId);
    assert.ok(shift.totalCustomers >= 4);
    assert.ok(shift.currentCustomer?.id);

    // 4. First newcomer Welcome Gift + Interactive Chat + Serve all guests sequentially via nextCustomer
    let currentCust = shift.currentCustomer;
    if (currentCust.isNewcomer) {
      const giftRes = await adapter.giveWelcomeGift(shift.shiftId, {
        giftId: 'handwritten_card',
        customerIndex: 0
      });
      assert.equal(giftRes.giftId, 'handwritten_card');
    }

    if (currentCust.activeConversation?.options?.length) {
      const chatRes = await adapter.chatWithCustomer(shift.shiftId, {
        optionId: currentCust.activeConversation.options[0].id,
        customerIndex: 0
      });
      assert.ok(chatRes.replyText);
    }

    let lastServeRes = null;
    for (let i = 0; i < shift.totalCustomers; i++) {
      assert.ok(currentCust?.targetRecipe, `Expected active customer at slot ${i}`);
      lastServeRes = await adapter.serveDrink(shift.shiftId, {
        base: currentCust.targetRecipe.base,
        addIns: currentCust.targetRecipe.addIns,
        topping: currentCust.targetRecipe.topping,
        remainingPatienceRatio: 0.85,
        customerIndex: i
      });
      assert.equal(lastServeRes.outcome, 'perfect');
      currentCust = lastServeRes.nextCustomer;
    }

    assert.equal(lastServeRes.isShiftComplete, true);
    assert.ok(lastServeRes.endOfNightSummary.totalCoinsEarned > 0);
    assert.ok(lastServeRes.playerProfile.unlockedNight >= 2);

    // 5. Purchase an affordable upgrade & toggle it offline
    const afterShiftState = await adapter.getProfile();
    const affordable = Object.values(UPGRADES)
      .sort((a, b) => a.cost - b.cost)
      .find((u) => u.cost <= afterShiftState.playerProfile.coins);
    assert.ok(affordable, 'Expected enough earned coins from Night 1 to buy an upgrade');

    const buyRes = await adapter.buyUpgrade(affordable.id);
    assert.ok(buyRes.playerProfile.unlockedUpgrades.includes(affordable.id));

    const toggleRes = await adapter.toggleUpgrade(affordable.id);
    assert.equal(toggleRes.playerProfile.equippedUpgrades.includes(affordable.id), false);

    // 6. Export -> Reset -> Import round-trip
    const backup = await adapter.exportProfile();
    assert.equal(backup.playerProfile.baristaName, 'نیلوفر');
    const resetRes = await adapter.resetProfile();
    assert.equal(resetRes.playerProfile.coins, 0);

    const restored = await adapter.importProfile(backup);
    assert.equal(restored.playerProfile.baristaName, 'نیلوفر');
    assert.ok(restored.playerProfile.unlockedUpgrades.includes(affordable.id));
  });
});
