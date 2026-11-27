/**
 * Input Validation Utilities for Midnight Cafe (کافه نیمه‌شب)
 */

import { NIGHT_EVENT_KEYS } from '../data/nightEvents.js';

export const ALLOWED_BASES = ['espresso', 'tea', 'cocoa', 'matcha', 'hibiscus', 'saffron_brew'];

export const ALLOWED_ADD_INS = [
  'steamed_milk',
  'oat_milk',
  'ice',
  'caramel',
  'vanilla',
  'hazelnut',
  'cinnamon',
  'mint',
  'cardamom',
  'rosewater'
];

export const ALLOWED_TOPPINGS = [
  'milk_foam',
  'whipped_cream',
  'cocoa_dust',
  'caramel_drizzle',
  'berry_garnish',
  'pistachio_crush'
];

export const ALLOWED_UPGRADE_IDS = [
  'neon_sign',
  'espresso_pro',
  'cozy_jazz',
  'hanging_plants',
  'golden_cup',
  'matcha_whisk',
  'crystal_ice_maker',
  'vip_chandelier',
  'persian_samovar',
  'fairy_window_lights'
];

/**
 * Validate customer serve request payload
 */
export function validateServeInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'اطلاعات ارسالی نوشیدنی نامعتبر است.' };
  }

  const { base, addIns = [], topping = null, remainingPatienceRatio = 0.5, customerIndex } = body;

  if (!base || typeof base !== 'string') {
    return { valid: false, error: 'پایه نوشیدنی الزامی است.' };
  }

  if (!ALLOWED_BASES.includes(base)) {
    return { valid: false, error: `پایه نوشیدنی نامعتبر است: ${base}` };
  }

  if (!Array.isArray(addIns)) {
    return { valid: false, error: 'لیست افزودنی‌ها باید آرایه باشد.' };
  }

  if (addIns.length > 2) {
    return { valid: false, error: 'حداکثر ۲ افزودنی برای هر نوشیدنی مجاز است.' };
  }

  const uniqueAddIns = new Set(addIns);
  if (uniqueAddIns.size !== addIns.length) {
    return { valid: false, error: 'افزودنی‌های تکراری مجاز نیست.' };
  }

  for (const item of addIns) {
    if (typeof item !== 'string' || !ALLOWED_ADD_INS.includes(item)) {
      return { valid: false, error: `افزودنی نامعتبر است: ${item}` };
    }
  }

  if (topping !== null && topping !== undefined) {
    if (typeof topping !== 'string' || !ALLOWED_TOPPINGS.includes(topping)) {
      return { valid: false, error: `تاپینگ نامعتبر است: ${topping}` };
    }
  }

  const ratio = Number(remainingPatienceRatio);
  if (Number.isNaN(ratio) || ratio < 0 || ratio > 1) {
    return { valid: false, error: 'ضریب صبوری باید بین ۰ تا ۱ باشد.' };
  }

  if (customerIndex !== undefined && customerIndex !== null) {
    const idx = Number(customerIndex);
    if (!Number.isInteger(idx) || idx < 0) {
      return { valid: false, error: 'شناسه اسلات مشتری باید عدد صحیح نامنفی باشد.' };
    }
  }

  return { valid: true };
}

export const ALLOWED_WEATHER_THEMES = ['clear', 'rain', 'fog', 'thunderstorm', 'snow', 'starfall'];

/**
 * Validate shift start request (campaign nightNumber OR mode: 'endless')
 */
export function validateShiftStartInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'بدنه درخواست نامعتبر است.' };
  }

  const mode = body.mode === 'endless' ? 'endless' : 'campaign';
  let weatherTheme = null;
  if (body.weatherTheme !== undefined && body.weatherTheme !== null && body.weatherTheme !== '') {
    const wt = String(body.weatherTheme).trim();
    if (!ALLOWED_WEATHER_THEMES.includes(wt)) {
      return { valid: false, error: `آب‌وهوای انتخابی نامعتبر است: ${wt}` };
    }
    weatherTheme = wt;
  }

  let forceEventId = null;
  if (body.forceEventId !== undefined && body.forceEventId !== null && body.forceEventId !== '') {
    const rawEvent = String(body.forceEventId).trim();
    if (rawEvent !== 'none' && !NIGHT_EVENT_KEYS.includes(rawEvent)) {
      return { valid: false, error: `شناسه رویداد شبانه نامعتبر است: ${rawEvent}` };
    }
    forceEventId = rawEvent;
  }

  if (mode === 'endless') {
    return { valid: true, mode: 'endless', nightNumber: null, weatherTheme, forceEventId };
  }

  const nightNumber = Number(body.nightNumber);
  if (!Number.isInteger(nightNumber) || nightNumber < 1 || nightNumber > 30) {
    return { valid: false, error: 'شماره شب باید عددی بین ۱ تا ۳۰ باشد.' };
  }

  return { valid: true, mode: 'campaign', nightNumber, weatherTheme, forceEventId };
}

/**
 * Validate barista profile name (trimmed 2..24 chars)
 */
export function validateBaristaNameInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'بدنه درخواست نامعتبر است.' };
  }
  if (typeof body.baristaName !== 'string') {
    return { valid: false, error: 'نام باریستا باید متن معتبر باشد.' };
  }
  const trimmed = body.baristaName.trim();
  if (trimmed.length < 2 || trimmed.length > 24) {
    return { valid: false, error: 'نام باریستا باید بین ۲ تا ۲۴ کاراکتر باشد.' };
  }
  return { valid: true, baristaName: trimmed };
}

/**
 * Validate backup save import payload
 */
export function validateImportSaveInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'فایل پشتیبان نامعتبر است.' };
  }

  const candidate =
    body.save && typeof body.save === 'object' && !Array.isArray(body.save)
      ? body.save
      : body;

  if (
    !candidate.playerProfile ||
    typeof candidate.playerProfile !== 'object' ||
    Array.isArray(candidate.playerProfile)
  ) {
    return { valid: false, error: 'ساختار فایل پشتیبان باید شامل مشخصات معتبر playerProfile باشد.' };
  }

  return { valid: true, saveData: candidate };
}

/**
 * Validate shop purchase or equip/toggle request
 */
export function validateShopBuyInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'اطلاعات درخواست فروشگاه نامعتبر است.' };
  }

  const { upgradeId } = body;
  if (!upgradeId || typeof upgradeId !== 'string') {
    return { valid: false, error: 'شناسه ارتقا الزامی است.' };
  }

  if (!ALLOWED_UPGRADE_IDS.includes(upgradeId)) {
    return { valid: false, error: `شناسه ارتقا نامعتبر است: ${upgradeId}` };
  }

  return { valid: true, upgradeId };
}

export const validateShopToggleInput = validateShopBuyInput;

/**
 * Validate interactive barista-customer conversation choice payload
 */
export function validateChatInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'اطلاعات درخواست گفتگو نامعتبر است.' };
  }

  const rawOption = typeof body.optionId === 'string' ? body.optionId.trim().toLowerCase() : '';
  if (!['a', 'b', 'c'].includes(rawOption)) {
    return { valid: false, error: 'گزینه انتخابی گفتگو باید یکی از a، b یا c باشد.' };
  }

  let customerIndex;
  if (body.customerIndex !== undefined && body.customerIndex !== null) {
    const idx = Number(body.customerIndex);
    if (!Number.isInteger(idx) || idx < 0) {
      return { valid: false, error: 'شناسه نوبت مشتری نامعتبر است.' };
    }
    customerIndex = idx;
  }

  return { valid: true, optionId: rawOption, customerIndex };
}

export const ALLOWED_GIFT_IDS = [
  'handwritten_card',
  'cinnamon_cookie',
  'saffron_nabat',
  'loyalty_card'
];

/**
 * Validate first-time visitor welcome gift request payload
 */
export function validateGiftInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'اطلاعات درخواست هدیه خوش‌آمد نامعتبر است.' };
  }

  const rawGift = typeof body.giftId === 'string' ? body.giftId.trim() : '';
  if (!rawGift) {
    return { valid: false, error: 'انتخاب هدیه الزامی است.' };
  }
  if (!ALLOWED_GIFT_IDS.includes(rawGift)) {
    return { valid: false, error: `شناسه هدیه نامعتبر است: ${rawGift}` };
  }

  let customerIndex;
  if (body.customerIndex !== undefined && body.customerIndex !== null) {
    const idx = Number(body.customerIndex);
    if (!Number.isInteger(idx) || idx < 0) {
      return { valid: false, error: 'شناسه نوبت مشتری نامعتبر است.' };
    }
    customerIndex = idx;
  }

  return { valid: true, giftId: rawGift, customerIndex };
}
