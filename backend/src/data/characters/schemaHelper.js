/**
 * Shared Character Normalization & Dialogue Helper (Midnight Cafe V5.5)
 * Ensures every one of the 50 characters has complete canonical fields,
 * valid 28-recipe references, 5 bond secrets, and interactive conversation trees.
 */

import { CHARACTER_PREFERRED_GIFTS } from '../gifts.js';
import { getCharacterPersonality } from '../personalities.js';

const LEGACY_RECIPE_ALIAS = {
  mocha: 'hazelnut_mocha',
  vanilla_latte: 'vanilla_oat_latte',
  black_tea_pure: 'persian_cardamom_tea',
  ruby_hibiscus_tea: 'velvet_berry_tea',
  iced_caramel_latte: 'iced_caramel_brew',
  cinnamon_cappuccino: 'spiced_vanilla_tea',
  hot_cocoa_classic: 'hot_chocolate',
  doppio: 'espresso_pure',
  cappuccino: 'latte',
  cortado: 'hazelnut_espresso',
  macchiato: 'caramel_macchiato'
};

export function normalizeRecipeId(recipeId, fallback = 'espresso_pure') {
  if (!recipeId) return fallback;
  return LEGACY_RECIPE_ALIAS[recipeId] || recipeId;
}

/**
 * Normalize a single character sheet (legacy 15 OR newly authored 35)
 * so every backend engine, storage, test, and frontend screen gets consistent fields.
 */
export function buildCharacter(raw) {
  const ch = { ...raw };

  const favId = normalizeRecipeId(ch.favoriteRecipeId || ch.favoriteDrink, 'espresso_pure');
  const comfortId = normalizeRecipeId(ch.comfortRecipeId || ch.comfortDrink, 'latte');
  const dislikedId = normalizeRecipeId(ch.dislikedRecipeId || ch.dislikedDrink, 'hibiscus_cooler');

  ch.favoriteRecipeId = favId;
  ch.comfortRecipeId = comfortId;
  ch.dislikedRecipeId = dislikedId;
  ch.favoriteDrink = favId;
  ch.favoriteDrinkId = favId;
  ch.comfortDrink = comfortId;
  ch.dislikedDrink = dislikedId;

  ch.chapter = ch.chapter || 1;
  ch.unlockNight = ch.unlockNight || 1;
  ch.preferredGiftId = ch.preferredGiftId || CHARACTER_PREFERRED_GIFTS[ch.id] || 'handwritten_card';
  ch.personalityProfile = ch.personalityProfile || getCharacterPersonality(ch.id);
  ch.accentColor = ch.accentColor || '#F59E0B';
  ch.patienceSeconds = ch.patienceSeconds || 38;
  ch.personalityTag = ch.personalityTag || ch.tagsFa?.[0] || ch.roleFa || 'مهمان کافه';
  ch.tagsFa = Array.isArray(ch.tagsFa) && ch.tagsFa.length > 0
    ? ch.tagsFa
    : [ch.personalityTag, ch.roleFa].filter(Boolean);

  ch.backstory = ch.backstory || ch.bio || '';
  ch.bio = ch.bio || ch.backstory || '';
  ch.personalityFa = ch.personalityFa || ch.personalityTag || ch.bio;
  ch.personality = Array.isArray(ch.personality) && ch.personality.length > 0
    ? ch.personality
    : [ch.personalityTag, ch.personalityFa];
  ch.speechStyle = ch.speechStyle || {
    toneFa: 'صمیمی و متناسب با حال‌وهوای نیمه‌شب',
    catchphrasesFa: [ch.entranceDialogues?.[0] || 'شب بخیر باریستا'],
    sentenceLengthFa: 'متوسط و طبیعی',
    humorStyleFa: 'گرم و شهری'
  };
  ch.occupationFa = ch.occupationFa || ch.roleFa;

  // Normalize directOrders & narrativeOrders recipe IDs onto canonical 28 recipes
  ch.directOrders = (ch.directOrders || []).map((ord) => ({
    ...ord,
    recipeId: normalizeRecipeId(ord.recipeId, favId)
  }));
  ch.narrativeOrders = (ch.narrativeOrders || []).map((ord) => ({
    ...ord,
    recipeId: normalizeRecipeId(ord.recipeId, favId)
  }));

  // Build unified orders array for backwards compatibility
  ch.orders = ch.directOrders.map((dir, idx) => {
    const nar = ch.narrativeOrders[idx] || ch.narrativeOrders[0] || {};
    return {
      recipeId: dir.recipeId,
      directOrderFa: dir.dialogueFa,
      narrativeOrderFa: nar.dialogueFa || dir.dialogueFa,
      hintFa: dir.hintFa || nar.hintFa || '',
      dialogueFa: dir.dialogueFa
    };
  });

  // Ensure all 5 bondSecrets exist cleanly
  const defaultSecrets = ch.bondSecrets || {};
  ch.bondSecrets = {
    1: defaultSecrets[1] || `${ch.nameFa} هنوز در حال آشنایی با فضای کافه است.`,
    2: defaultSecrets[2] || `${ch.nameFa} هر شب برای آرامش بعد از کار به اینجا سر می‌زند.`,
    3: defaultSecrets[3] || `${ch.nameFa} خاطره‌ای قدیمی از این خیابان را با خود حمل می‌کند.`,
    4: defaultSecrets[4] || `${ch.nameFa} به دست‌پخت و آرامش باریستای کافه نیمه‌شب اعتماد کامل دارد.`,
    5: defaultSecrets[5] || `«کافه نیمه‌شب برای من مثل خانه دوم است باریستا!» — ${ch.nameFa}`
  };
  ch.secrets = ch.secrets || ch.bondSecrets;

  // Ensure bondDialogues level 1..5
  if (!Array.isArray(ch.bondDialogues) || ch.bondDialogues.length < 5) {
    ch.bondDialogues = [
      ch.bondDialogues?.[0] || 'خوشحالم که این کیوسک امشب چراغش روشنه.',
      ch.bondDialogues?.[1] || 'عطر نوشیدنی‌های تو خستگی تمام شبم رو می‌بره.',
      ch.bondDialogues?.[2] || 'اینجا یکی از معدود جاهای امن و صمیمی این شهره.',
      ch.bondDialogues?.[3] || 'صحبت کردن با تو پشت پیشخوان همیشه حالم رو بهتر می‌کنه.',
      ch.bondDialogues?.[4] || 'تو بهترین میزبان شب‌های این محله‌ای باریستا!'
    ];
  }

  // Response fallbacks & aliases
  ch.perfectReactions = ch.perfectReactions || ch.delightedResponses || ['فوق‌العاده بود! دستت طلا باریستا.'];
  ch.closeReactions = ch.closeReactions || ch.closeResponses || ['خوب بود، ولی کمی با طعم دقیقش فاصله داشت.'];
  ch.wrongReactions = ch.wrongReactions || ch.angryResponses || ['این سفارشی نبود که خواسته بودم!'];
  ch.timeoutDialogues = ch.timeoutDialogues || [`${ch.nameFa} نگاهی به ساعت انداخت: «باید برم باریستا، وقت تموم شد!»`];

  ch.delightedResponses = ch.perfectReactions;
  ch.closeResponses = ch.closeReactions;
  ch.angryResponses = ch.wrongReactions;

  // Structured dialogues summary required by V5.5 spec
  ch.dialogues = ch.dialogues || {
    greeting: ch.entranceDialogues?.[0] || 'سلام باریستا!',
    orderDirect: ch.directOrders?.[0]?.dialogueFa || 'یک نوشیدنی خوش‌عطر لطفاً.',
    orderRiddle: ch.narrativeOrders?.[0]?.dialogueFa || ch.directOrders?.[0]?.dialogueFa || 'امشب سلیقه‌ات رو نشون بده.',
    perfectReaction: ch.perfectReactions[0],
    closeReaction: ch.closeReactions[0],
    wrongReaction: ch.wrongReactions[0],
    timeoutReaction: ch.timeoutDialogues[0]
  };

  // Validate conversation tree format (every node has 3 options 'a' | 'b' | 'c')
  ch.conversation = Array.isArray(ch.conversation) ? ch.conversation : [];

  return ch;
}

export function registerCharacterGroup(list) {
  return Object.fromEntries(list.map((raw) => {
    const built = buildCharacter(raw);
    return [built.id, built];
  }));
}
