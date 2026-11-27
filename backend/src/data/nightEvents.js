/**
 * Surprise Mid-Shift Atmospheric Night Events for Midnight Cafe Gold Master (V7.0)
 * Starting Night 3 (and in Endless Mode), shifts have a ~40% chance of triggering 1 charming event.
 */

export const NIGHT_EVENTS = {
  candlelight_blackout: {
    id: 'candlelight_blackout',
    titleFa: 'قطع کوتاه برق محله',
    badgeLabelFa: '🕯️ نور شمع',
    announcementFa: 'برق کوچه رفت؛ شمع‌های میز روشن شدند! مهمان‌ها آرام‌ترند (+۲۵٪ صبوری و +۱۵٪ انعام).',
    buffSummaryFa: '+۲۵٪ صبوری مشتریان • +۱۵٪ انعام سرعت',
    patienceMultiplier: 1.25,
    tipMultiplier: 1.15,
    hotCoinMultiplier: 1.0,
    coinMultiplier: 1.0,
    perfectBonusXp: 0,
    weatherOverride: null
  },
  sudden_downpour: {
    id: 'sudden_downpour',
    titleFa: 'رگبار ناگهانی نیمه‌شب',
    badgeLabelFa: '🌧️ رگبار ناگهانی',
    announcementFa: 'بارانِ تندی گرفت! امشب نوشیدنی‌های داغ حسابی می‌چسبند (+۳۰٪ سکه روی تمام نوشیدنی‌های داغ).',
    buffSummaryFa: '+۳۰٪ پاداش سکه روی نوشیدنی‌های داغ',
    patienceMultiplier: 1.0,
    tipMultiplier: 1.0,
    hotCoinMultiplier: 1.30,
    coinMultiplier: 1.0,
    perfectBonusXp: 0,
    weatherOverride: 'rain'
  },
  street_musician: {
    id: 'street_musician',
    titleFa: 'اجرای نوازنده خیابانی جلو کیوسک',
    badgeLabelFa: '🎻 نوازنده خیابانی',
    announcementFa: 'نوازنده ویولن زیر چراغ کوچه می‌نوازد؛ حال همه خوش است (+۲۰٪ صبوری و +۱۰ تجربه در سرو بی‌نقص).',
    buffSummaryFa: '+۲۰٪ صبوری • +۱۰ تجربه اضافه در سرویس بی‌نقص',
    patienceMultiplier: 1.20,
    tipMultiplier: 1.0,
    hotCoinMultiplier: 1.0,
    coinMultiplier: 1.0,
    perfectBonusXp: 10,
    weatherOverride: null
  },
  late_cinema_crowd: {
    id: 'late_cinema_crowd',
    titleFa: 'خروج تماشاگران سانس آخر سینما',
    badgeLabelFa: '🎬 سانس آخر سینما',
    announcementFa: 'جمعیت پرانرژیِ سانس آخر سینما سر کوچه رسیدند! (+۲۵٪ پاداش سکه روی تمام نوشیدنی‌های امشب).',
    buffSummaryFa: '+۲۵٪ پاداش سکه روی تمام سفارش‌های امشب',
    patienceMultiplier: 1.0,
    tipMultiplier: 1.0,
    hotCoinMultiplier: 1.0,
    coinMultiplier: 1.25,
    perfectBonusXp: 0,
    weatherOverride: null
  }
};

export const NIGHT_EVENT_KEYS = Object.keys(NIGHT_EVENTS);

/**
 * Roll 1 atmospheric surprise night event cleanly
 */
export function rollNightEvent({ nightNumber = 1, isEndless = false, forceEventId = null } = {}) {
  if (forceEventId) {
    if (forceEventId === 'none') return null;
    return NIGHT_EVENTS[forceEventId] || null;
  }
  if (!isEndless && Number(nightNumber) < 3) {
    return null;
  }
  if (Math.random() >= 0.40) {
    return null;
  }
  const key = NIGHT_EVENT_KEYS[Math.floor(Math.random() * NIGHT_EVENT_KEYS.length)];
  return NIGHT_EVENTS[key] || null;
}
