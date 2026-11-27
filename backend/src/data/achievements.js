/**
 * 18 Commercial Achievements & Trophies for Midnight Cafe Gold Master (V7.0)
 * Evaluated server-side after every serve, chat, gift, shop purchase, and shift end.
 */

export const ACHIEVEMENTS = {
  first_cup: {
    id: 'first_cup',
    order: 1,
    titleFa: 'اولین فنجان نیمه‌شب',
    descriptionFa: 'اولین نوشیدنی را در کیوسک کافه سرو کنید.',
    rewardCoins: 20,
    rewardXp: 15,
    iconKey: 'coffee',
    check: (p) => (p.totalServed || 0) >= 1
  },
  perfect_10: {
    id: 'perfect_10',
    order: 2,
    titleFa: 'دستِ طلایی',
    descriptionFa: '۱۰ نوشیدنی را به‌صورت بی‌نقص (Perfect) تحویل دهید.',
    rewardCoins: 40,
    rewardXp: 30,
    iconKey: 'sparkles',
    check: (p) => (p.totalPerfectServes || 0) >= 10
  },
  perfect_50: {
    id: 'perfect_50',
    order: 3,
    titleFa: 'استاد بی‌خطای پیشخوان',
    descriptionFa: '۵۰ نوشیدنی را با دقت کامل و بی‌نقص سرو کنید.',
    rewardCoins: 100,
    rewardXp: 75,
    iconKey: 'crown',
    check: (p) => (p.totalPerfectServes || 0) >= 50
  },
  combo_5: {
    id: 'combo_5',
    order: 4,
    titleFa: 'ریتم شبانه',
    descriptionFa: 'در سرویس‌دهی به کمبوی ×۵ پیاپی برسید.',
    rewardCoins: 40,
    rewardXp: 25,
    iconKey: 'flame',
    check: (p) => Math.max(p.bestStreak || 0, p.endlessBestStreak || 0) >= 5
  },
  combo_10: {
    id: 'combo_10',
    order: 5,
    titleFa: 'باریستای شکست‌ناپذیر',
    descriptionFa: 'درخشش با کمبوی ×۱۰ پیاپی بدون حتی یک خطا.',
    rewardCoins: 90,
    rewardXp: 60,
    iconKey: 'zap',
    check: (p) => Math.max(p.bestStreak || 0, p.endlessBestStreak || 0) >= 10
  },
  menu_explorer_10: {
    id: 'menu_explorer_10',
    order: 6,
    titleFa: 'طعم‌شناس کنجکاو',
    descriptionFa: '۱۰ دستور نوشیدنی متفاوت را به‌صورت بی‌نقص سرو کنید.',
    rewardCoins: 50,
    rewardXp: 35,
    iconKey: 'compass',
    check: (p) => (Array.isArray(p.servedRecipeIds) ? p.servedRecipeIds.length : 0) >= 10
  },
  menu_master_28: {
    id: 'menu_master_28',
    order: 7,
    titleFa: 'تسلط کامل بر منو',
    descriptionFa: 'هر ۲۸ دستور رسمی کافه را دست‌کم یک بار بی‌نقص آماده کنید.',
    rewardCoins: 200,
    rewardXp: 150,
    iconKey: 'book',
    check: (p) => (Array.isArray(p.servedRecipeIds) ? p.servedRecipeIds.length : 0) >= 28
  },
  first_gift: {
    id: 'first_gift',
    order: 8,
    titleFa: 'مهمان‌نواز واقعی',
    descriptionFa: 'اولین هدیه خوش‌آمد را به یک مهمان تازه‌وارد تقدیم کنید.',
    rewardCoins: 25,
    rewardXp: 20,
    iconKey: 'gift',
    check: (p) => Object.keys(p.giftedCharacters || {}).length >= 1
  },
  generous_host_10: {
    id: 'generous_host_10',
    order: 9,
    titleFa: 'دلگرم‌کننده‌ی محله',
    descriptionFa: 'به ۱۰ مهمان تازه‌وارد مختلف هدیه خوش‌آمد بدهید.',
    rewardCoins: 80,
    rewardXp: 55,
    iconKey: 'heart',
    check: (p) => Object.keys(p.giftedCharacters || {}).length >= 10
  },
  deep_talker_10: {
    id: 'deep_talker_10',
    order: 10,
    titleFa: 'سنگ صبور شب',
    descriptionFa: '۱۰ گفتگوی صمیمی و موفق کنار پنجره کیوسک داشته باشید.',
    rewardCoins: 50,
    rewardXp: 35,
    iconKey: 'message',
    check: (p) => (p.successfulChats || 0) >= 10
  },
  best_friend_1: {
    id: 'best_friend_1',
    order: 11,
    titleFa: 'اولین رفیق کافه',
    descriptionFa: 'با حداقل ۱ مهمان به بالاترین سطح صمیمیت (سطح ۵) برسید.',
    rewardCoins: 60,
    rewardXp: 45,
    iconKey: 'smile',
    check: (p) =>
      Object.values(p.customerBonds || {}).filter((b) => (b?.level || 1) >= 5).length >= 1
  },
  beloved_barista_5: {
    id: 'beloved_barista_5',
    order: 12,
    titleFa: 'محبوب محله',
    descriptionFa: 'با ۵ مهمان مختلف به سطح صمیمیت ۵ برسید.',
    rewardCoins: 150,
    rewardXp: 110,
    iconKey: 'users',
    check: (p) =>
      Object.values(p.customerBonds || {}).filter((b) => (b?.level || 1) >= 5).length >= 5
  },
  social_butterfly_25: {
    id: 'social_butterfly_25',
    order: 13,
    titleFa: 'شناخت نیمی از شهر',
    descriptionFa: 'با ۲۵ مهمان منحصربه‌فرد کافه نیمه‌شب آشنا شوید.',
    rewardCoins: 80,
    rewardXp: 60,
    iconKey: 'userplus',
    check: (p) => (Array.isArray(p.metCharacters) ? p.metCharacters.length : 0) >= 25
  },
  full_cast_50: {
    id: 'full_cast_50',
    order: 14,
    titleFa: 'میزبان تمام قصه‌ها',
    descriptionFa: 'با هر ۵۰ مهمان شهر در کافه نیمه‌شب ملاقات کنید.',
    rewardCoins: 200,
    rewardXp: 160,
    iconKey: 'star',
    check: (p) => (Array.isArray(p.metCharacters) ? p.metCharacters.length : 0) >= 50
  },
  decor_collector_5: {
    id: 'decor_collector_5',
    order: 15,
    titleFa: 'طراح فضای دنج',
    descriptionFa: '۵ ارتقای تجهیزات یا دکور را از فروشگاه تهیه کنید.',
    rewardCoins: 75,
    rewardXp: 50,
    iconKey: 'palette',
    check: (p) => (Array.isArray(p.unlockedUpgrades) ? p.unlockedUpgrades.length : 0) >= 5
  },
  decor_master_10: {
    id: 'decor_master_10',
    order: 16,
    titleFa: 'کیوسک رویایی',
    descriptionFa: 'هر ۱۰ ارتقای دکور و تجهیزات کیوسک را خریداری کنید.',
    rewardCoins: 200,
    rewardXp: 150,
    iconKey: 'sparkles',
    check: (p) => (Array.isArray(p.unlockedUpgrades) ? p.unlockedUpgrades.length : 0) >= 10
  },
  chapter_3_clear: {
    id: 'chapter_3_clear',
    order: 17,
    titleFa: 'پیروز نبرد با رقیب',
    descriptionFa: 'شب هجدهم و فصل سوم کمپین را با موفقیت به پایان برسانید.',
    rewardCoins: 120,
    rewardXp: 90,
    iconKey: 'shield',
    check: (p) => (p.nightStars?.['18'] || 0) >= 1
  },
  kiosk_owner_30: {
    id: 'kiosk_owner_30',
    order: 18,
    titleFa: 'مالک رسمی کافه نیمه‌شب',
    descriptionFa: 'شب سی‌ام را پشت سر بگذارید و سند رسمی کیوسک را به نام خود بزنید.',
    rewardCoins: 300,
    rewardXp: 250,
    iconKey: 'trophy',
    check: (p) => Boolean(p.ownedCafeDeed) || (p.nightStars?.['30'] || 0) >= 1
  }
};

export const ACHIEVEMENT_LIST = Object.values(ACHIEVEMENTS).sort((a, b) => a.order - b.order);
