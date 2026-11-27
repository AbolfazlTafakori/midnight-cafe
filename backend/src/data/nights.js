/**
 * 30-Night Campaign Progression Map across 5 Narrative Chapters for Midnight Cafe V5.0
 */

const ALL_28_RECIPES = [
  'espresso_pure',
  'latte',
  'iced_latte',
  'hot_chocolate',
  'caramel_macchiato',
  'masala_tea',
  'iced_mint_tea',
  'caramel_cocoa',
  'matcha_latte',
  'velvet_berry_tea',
  'vanilla_oat_latte',
  'hibiscus_cooler',
  'spiced_vanilla_tea',
  'hazelnut_espresso',
  'iced_choco_mint',
  'hazelnut_mocha',
  'iced_caramel_brew',
  'iced_vanilla_matcha',
  'persian_cardamom_tea',
  'saffron_nectar',
  'saffron_latte',
  'iced_rose_saffron',
  'pistachio_matcha',
  'iced_hazelnut_latte',
  'rose_hibiscus_spark',
  'cinnamon_hot_choco',
  'cardamom_oat_espresso',
  'royal_midnight_blend'
];

const CHAPTER_UNLOCK_RECIPES = {
  // Progressive unlock batches up to Night 22
  1: ['espresso_pure', 'latte', 'iced_latte', 'hot_chocolate'],
  2: ['espresso_pure', 'latte', 'iced_latte', 'hot_chocolate', 'caramel_macchiato', 'masala_tea', 'iced_mint_tea'],
  3: ['espresso_pure', 'latte', 'iced_latte', 'hot_chocolate', 'caramel_macchiato', 'masala_tea', 'iced_mint_tea', 'caramel_cocoa', 'matcha_latte'],
  4: ['espresso_pure', 'latte', 'iced_latte', 'hot_chocolate', 'caramel_macchiato', 'masala_tea', 'iced_mint_tea', 'caramel_cocoa', 'matcha_latte', 'velvet_berry_tea', 'vanilla_oat_latte', 'persian_cardamom_tea'],
  5: ['espresso_pure', 'latte', 'caramel_macchiato', 'masala_tea', 'matcha_latte', 'velvet_berry_tea', 'vanilla_oat_latte', 'hibiscus_cooler', 'spiced_vanilla_tea', 'persian_cardamom_tea'],
  6: ['espresso_pure', 'latte', 'caramel_macchiato', 'hot_chocolate', 'hazelnut_espresso', 'iced_choco_mint', 'hibiscus_cooler', 'spiced_vanilla_tea', 'persian_cardamom_tea'],
  7: ['espresso_pure', 'latte', 'caramel_macchiato', 'hazelnut_mocha', 'iced_caramel_brew', 'saffron_nectar', 'persian_cardamom_tea', 'matcha_latte'],
  8: ['latte', 'iced_latte', 'iced_vanilla_matcha', 'iced_caramel_brew', 'saffron_nectar', 'hazelnut_mocha', 'persian_cardamom_tea', 'iced_choco_mint'],
  9: ['espresso_pure', 'saffron_nectar', 'saffron_latte', 'matcha_latte', 'caramel_cocoa', 'vanilla_oat_latte', 'iced_vanilla_matcha'],
  10: ['saffron_latte', 'saffron_nectar', 'iced_caramel_brew', 'hazelnut_espresso', 'hibiscus_cooler', 'iced_vanilla_matcha', 'spiced_vanilla_tea'],
  11: ['saffron_latte', 'iced_rose_saffron', 'saffron_nectar', 'velvet_berry_tea', 'iced_mint_tea', 'caramel_macchiato', 'hazelnut_mocha'],
  12: ['iced_rose_saffron', 'saffron_latte', 'saffron_nectar', 'matcha_latte', 'hazelnut_espresso', 'iced_vanilla_matcha', 'persian_cardamom_tea', 'iced_choco_mint'],
  13: ['pistachio_matcha', 'saffron_latte', 'saffron_nectar', 'matcha_latte', 'hazelnut_espresso', 'persian_cardamom_tea', 'vanilla_oat_latte'],
  14: ['pistachio_matcha', 'iced_rose_saffron', 'saffron_latte', 'iced_caramel_brew', 'hazelnut_mocha', 'caramel_cocoa', 'hibiscus_cooler'],
  15: ['iced_hazelnut_latte', 'pistachio_matcha', 'saffron_latte', 'iced_latte', 'spiced_vanilla_tea', 'persian_cardamom_tea', 'iced_vanilla_matcha'],
  16: ['iced_hazelnut_latte', 'pistachio_matcha', 'iced_rose_saffron', 'caramel_macchiato', 'hazelnut_espresso', 'hot_chocolate', 'masala_tea'],
  17: ['rose_hibiscus_spark', 'iced_hazelnut_latte', 'pistachio_matcha', 'iced_rose_saffron', 'saffron_nectar', 'hibiscus_cooler', 'velvet_berry_tea'],
  18: ['rose_hibiscus_spark', 'pistachio_matcha', 'saffron_latte', 'iced_hazelnut_latte', 'hazelnut_mocha', 'iced_caramel_brew', 'iced_choco_mint'],
  19: ['cinnamon_hot_choco', 'rose_hibiscus_spark', 'pistachio_matcha', 'saffron_latte', 'spiced_vanilla_tea', 'hot_chocolate', 'caramel_cocoa'],
  20: ['cinnamon_hot_choco', 'iced_hazelnut_latte', 'rose_hibiscus_spark', 'iced_rose_saffron', 'saffron_nectar', 'persian_cardamom_tea', 'masala_tea'],
  21: ['cardamom_oat_espresso', 'cinnamon_hot_choco', 'pistachio_matcha', 'saffron_latte', 'vanilla_oat_latte', 'hazelnut_espresso'],
  22: ALL_28_RECIPES
};

const NIGHT_SPECS = [
  // Chapter 1 (Nights 1–6): شروعی آرام — استاندارد
  { id: 1, chapter: 1, titleFa: 'نخستین فنجانِ آزادی', subtitleFa: 'کرکره بالا رفته؛ شب اول با منوی پایه و صبوری بالا', theme: 'twilight_dusk', themeLabelFa: 'غروب ارغوانی', weather: 'clear', customerCount: 4, patienceSeconds: 50, coinBonusPercent: 0, riddleProbability: 0, targetCoins: 95, allowedArchetypes: ['standard'], modifiers: [] },
  { id: 2, chapter: 1, titleFa: 'بارانِ پاییزی', subtitleFa: 'قطره‌های باران روی شیشه و ورود کارامل ماکیاتو', theme: 'autumn_rain', themeLabelFa: 'بارانِ پاییزی', weather: 'rain', customerCount: 4, patienceSeconds: 48, coinBonusPercent: 5, riddleProbability: 0.05, targetCoins: 110, allowedArchetypes: ['standard'], modifiers: [] },
  { id: 3, chapter: 1, titleFa: 'مهِ نئونی و ماچا', subtitleFa: 'خیابان غرق مه؛ عطر ماچا و شکلات کاراملی در فضا می‌پیچد', theme: 'neon_fog', themeLabelFa: 'مهِ نئونی', weather: 'fog', customerCount: 5, patienceSeconds: 46, coinBonusPercent: 10, riddleProbability: 0.08, targetCoins: 145, allowedArchetypes: ['standard'], modifiers: [] },
  { id: 4, chapter: 1, titleFa: 'شب هل و دارچین', subtitleFa: 'طوفان دور و چای هل و دارچین اصیل روی پیشخوان', theme: 'thunderstorm', themeLabelFa: 'طوفان و تندر', weather: 'thunderstorm', customerCount: 5, patienceSeconds: 45, coinBonusPercent: 15, riddleProbability: 0.1, targetCoins: 165, allowedArchetypes: ['standard'], modifiers: [] },
  { id: 5, chapter: 1, titleFa: 'مهتاب و شب‌تاب‌ها', subtitleFa: 'درخشش آرام ماه کامل بر کیوسک کوچک کوچه', theme: 'firefly_moon', themeLabelFa: 'مهتاب و شب‌تاب', weather: 'clear', customerCount: 5, patienceSeconds: 43, coinBonusPercent: 20, riddleProbability: 0.12, targetCoins: 185, allowedArchetypes: ['standard'], modifiers: [] },
  { id: 6, chapter: 1, titleFa: 'تسویه اجاره هفته اول', subtitleFa: 'پایان فصل اول با برگریزان پاییزی و نوشیدنی‌های متنوع', theme: 'windy_leaves', themeLabelFa: 'باد و برگریزان', weather: 'fog', customerCount: 5, patienceSeconds: 42, coinBonusPercent: 25, riddleProbability: 0.15, targetCoins: 210, allowedArchetypes: ['standard'], modifiers: [] },

  // Chapter 2 (Nights 7–12): عطر در کوچه — زعفرانی + عجول + VIP
  { id: 7, chapter: 2, titleFa: 'طلوع عطر زعفران', subtitleFa: 'معرفی دمنوش زعفران و گلاب؛ توجه محله به کیوسک جلب می‌شود', theme: 'cozy_snow', themeLabelFa: 'برفِ آرام زمستانی', weather: 'snow', customerCount: 5, patienceSeconds: 41, coinBonusPercent: 30, riddleProbability: 0.2, targetCoins: 240, allowedArchetypes: ['standard'], modifiers: [] },
  { id: 8, chapter: 2, titleFa: 'شب مسافرهای عجول', subtitleFa: 'ورود مشتری‌های عجول با کاهش سریع صبوری و انعام سرعت', theme: 'icy_blizzard', themeLabelFa: 'بوران نیمه‌شب', weather: 'snow', customerCount: 5, patienceSeconds: 40, coinBonusPercent: 35, riddleProbability: 0.25, targetCoins: 265, allowedArchetypes: ['standard', 'hasty'], modifiers: ['hasty'] },
  { id: 9, chapter: 2, titleFa: 'گزارش خبرنگار شبانه', subtitleFa: 'لیلا گزارش کیوسک را می‌نویسد؛ لاته زعفرانی محبوب شهر می‌شود', theme: 'aurora_night', themeLabelFa: 'شفق قطبی', weather: 'starfall', customerCount: 6, patienceSeconds: 39, coinBonusPercent: 40, riddleProbability: 0.3, targetCoins: 310, allowedArchetypes: ['standard', 'hasty'], modifiers: ['hasty'] },
  { id: 10, chapter: 2, titleFa: 'نخستین مهمانان VIP', subtitleFa: 'ورود مهمان‌های ویژه با سفارش‌های لایه‌دار و دو برابر پاداش', theme: 'meteor_shower', themeLabelFa: 'بارش شهابی', weather: 'starfall', customerCount: 6, patienceSeconds: 37, coinBonusPercent: 45, riddleProbability: 0.32, targetCoins: 340, allowedArchetypes: ['standard', 'hasty', 'vip'], modifiers: ['hasty', 'vip'] },
  { id: 11, chapter: 2, titleFa: 'جشنواره گلاب و زعفران', subtitleFa: 'نور فانوس‌ها و ورود شربت خنک زعفران و گلاب یخ', theme: 'lantern_festival', themeLabelFa: 'فانوس‌های آسمان', weather: 'starfall', customerCount: 6, patienceSeconds: 36, coinBonusPercent: 50, riddleProbability: 0.36, targetCoins: 370, allowedArchetypes: ['standard', 'hasty', 'vip'], modifiers: ['vip'] },
  { id: 12, chapter: 2, titleFa: 'تیتر اول روزنامه شهر', subtitleFa: 'آتش‌بازی کوچک محله برای محبوبیت کیوسک کوچه نیمه‌شب', theme: 'midnight_fireworks', themeLabelFa: 'آتش‌بازی نیمه‌شب', weather: 'starfall', customerCount: 6, patienceSeconds: 35, coinBonusPercent: 55, riddleProbability: 0.4, targetCoins: 400, allowedArchetypes: ['standard', 'hasty', 'vip'], modifiers: ['hasty', 'vip'] },

  // Chapter 3 (Nights 13–18): سایه رقیب بزرگ — منتقدان سختگیر + ماچا پسته + ساعت پیک
  { id: 13, chapter: 3, titleFa: 'سایه‌ی رقیب بزرگ', subtitleFa: 'شعبه رقیب باز شد! ورود منتقدان سختگیر غذا برای ارزیابی طعم‌ها', theme: 'neon_fog', themeLabelFa: 'مهِ نئونی', weather: 'fog', customerCount: 6, patienceSeconds: 34, coinBonusPercent: 60, riddleProbability: 0.45, targetCoins: 430, allowedArchetypes: ['standard', 'critic', 'vip'], modifiers: ['critic', 'critic_night'] },
  { id: 14, chapter: 3, titleFa: 'نبرد در باران تند', subtitleFa: 'مقایسه کیفیت دست‌ساز با قهوه‌های زنجیره‌ای زیر رگبار', theme: 'autumn_rain', themeLabelFa: 'بارانِ پاییزی', weather: 'rain', customerCount: 6, patienceSeconds: 33, coinBonusPercent: 65, riddleProbability: 0.47, targetCoins: 460, allowedArchetypes: ['standard', 'hasty', 'critic'], modifiers: ['hasty', 'critic'] },
  { id: 15, chapter: 3, titleFa: 'برگ برنده فندق یخی', subtitleFa: 'آیس‌لاته فندق پاسخ خنک تو به منوی تکراری رقیب', theme: 'twilight_dusk', themeLabelFa: 'غروب ارغوانی', weather: 'clear', customerCount: 7, patienceSeconds: 32, coinBonusPercent: 72, riddleProbability: 0.49, targetCoins: 520, allowedArchetypes: ['standard', 'hasty', 'vip'], modifiers: ['hasty', 'vip'] },
  { id: 16, chapter: 3, titleFa: 'موجِ ساعت شلوغی', subtitleFa: 'ساعت پیک عصرگاهی؛ مشتریان پی‌درپی با پاداش درآمد مضاعف', theme: 'thunderstorm', themeLabelFa: 'طوفان و تندر', weather: 'thunderstorm', customerCount: 7, patienceSeconds: 31, coinBonusPercent: 78, riddleProbability: 0.51, targetCoins: 560, allowedArchetypes: ['standard', 'hasty', 'critic', 'vip'], modifiers: ['rush_hour', 'hasty'], isRushHour: true },
  { id: 17, chapter: 3, titleFa: 'آزمون منتقدان یاقوتی', subtitleFa: 'معرفی شربت چای ترش و گلاب در شب داوری منتقدان', theme: 'firefly_moon', themeLabelFa: 'مهتاب و شب‌تاب', weather: 'clear', customerCount: 7, patienceSeconds: 31, coinBonusPercent: 84, riddleProbability: 0.53, targetCoins: 600, allowedArchetypes: ['standard', 'critic', 'vip'], modifiers: ['critic', 'critic_night'], isCriticNight: true },
  { id: 18, chapter: 3, titleFa: 'پیروزی عطر و اصالت', subtitleFa: 'موج بزرگ مشتریان ناامید از رقیب به سمت کیوسک تو برمی‌گردند', theme: 'windy_leaves', themeLabelFa: 'باد و برگریزان', weather: 'fog', customerCount: 7, patienceSeconds: 30, coinBonusPercent: 90, riddleProbability: 0.55, targetCoins: 640, allowedArchetypes: ['standard', 'hasty', 'critic', 'vip'], modifiers: ['rush_hour', 'critic', 'vip'], isRushHour: true },

  // Chapter 4 (Nights 19–24): پاتوق بی‌خواب‌ها — فشار بالا + ۲۸ دستور کامل تا شب ۲۲
  { id: 19, chapter: 4, titleFa: 'پاتوق بی‌خواب‌های شهر', subtitleFa: 'ورود هات‌چاکلت دارچینی در شبی سرد و پررفت‌وآمد', theme: 'cozy_snow', themeLabelFa: 'برفِ آرام زمستانی', weather: 'snow', customerCount: 7, patienceSeconds: 29, coinBonusPercent: 95, riddleProbability: 0.6, targetCoins: 680, allowedArchetypes: ['standard', 'hasty', 'critic', 'vip'], modifiers: ['hasty', 'critic'] },
  { id: 20, chapter: 4, titleFa: 'کولاکِ ساعت شلوغی', subtitleFa: 'هجوم مشتری‌های یخ‌زده به پیشخوان گرم در شب موج شلوغی', theme: 'icy_blizzard', themeLabelFa: 'بوران نیمه‌شب', weather: 'snow', customerCount: 8, patienceSeconds: 29, coinBonusPercent: 102, riddleProbability: 0.62, targetCoins: 740, allowedArchetypes: ['standard', 'hasty', 'vip'], modifiers: ['rush_hour', 'hasty', 'vip'], isRushHour: true },
  { id: 21, chapter: 4, titleFa: 'اسپرسو هل و شبِ شفق', subtitleFa: 'معرفی اسپرسو هل و جو زیر امواج شفق قطبی', theme: 'aurora_night', themeLabelFa: 'شفق قطبی', weather: 'starfall', customerCount: 8, patienceSeconds: 28, coinBonusPercent: 110, riddleProbability: 0.64, targetCoins: 790, allowedArchetypes: ['standard', 'critic', 'vip'], modifiers: ['critic', 'vip'] },
  { id: 22, chapter: 4, titleFa: 'تولد معجون افسانه‌ای', subtitleFa: 'باز شدن هر ۲۸ دستور رسمی کافه با تاج معجون نیمه‌شب!', theme: 'meteor_shower', themeLabelFa: 'بارش شهابی', weather: 'starfall', customerCount: 8, patienceSeconds: 27, coinBonusPercent: 118, riddleProbability: 0.66, targetCoins: 840, allowedArchetypes: ['standard', 'hasty', 'critic', 'vip'], modifiers: ['vip', 'critic'] },
  { id: 23, chapter: 4, titleFa: 'فانوس‌های شلوغ‌ترین شب', subtitleFa: 'ساعت پیک شبانه با ترکیب پی‌درپی مهمان‌های عجول و منتقد', theme: 'lantern_festival', themeLabelFa: 'فانوس‌های آسمان', weather: 'starfall', customerCount: 8, patienceSeconds: 27, coinBonusPercent: 124, riddleProbability: 0.68, targetCoins: 890, allowedArchetypes: ['hasty', 'critic', 'vip', 'standard'], modifiers: ['rush_hour', 'hasty', 'critic'], isRushHour: true },
  { id: 24, chapter: 4, titleFa: 'عقب‌نشینی رقیب بزرگ', subtitleFa: 'شعبه رقیب چراغش را خاموش کرد؛ شب جشن و آزمون منتقدان', theme: 'neon_fog', themeLabelFa: 'مهِ نئونی', weather: 'fog', customerCount: 8, patienceSeconds: 26, coinBonusPercent: 130, riddleProbability: 0.7, targetCoins: 940, allowedArchetypes: ['standard', 'critic', 'vip'], modifiers: ['critic_night', 'vip'], isCriticNight: true },

  // Chapter 5 (Nights 25–30): افسانه نیمه‌شب تا مالکیت کامل کیوسک
  { id: 25, chapter: 5, titleFa: 'پیشنهاد سند مالکیت', subtitleFa: 'آغاز ماراتن ۶ شب پایانی برای خرید کامل کافه نیمه‌شب', theme: 'twilight_dusk', themeLabelFa: 'غروب ارغوانی', weather: 'clear', customerCount: 8, patienceSeconds: 25, coinBonusPercent: 140, riddleProbability: 0.7, targetCoins: 980, allowedArchetypes: ['hasty', 'critic', 'vip', 'standard'], modifiers: ['hasty', 'vip'] },
  { id: 26, chapter: 5, titleFa: 'جشنواره باران و VIPها', subtitleFa: 'شبی با درآمد +۱۵۰٪ و حضور گسترده مهمان‌های ویژه', theme: 'autumn_rain', themeLabelFa: 'بارانِ پاییزی', weather: 'rain', customerCount: 8, patienceSeconds: 25, coinBonusPercent: 150, riddleProbability: 0.72, targetCoins: 1050, allowedArchetypes: ['vip', 'critic', 'hasty'], modifiers: ['vip', 'rush_hour'], isRushHour: true },
  { id: 27, chapter: 5, titleFa: 'طوفانِ داوری استادان', subtitleFa: 'آزمون رسمی منتقدان ارشد شهر با پاداش کلان بی‌نقص', theme: 'thunderstorm', themeLabelFa: 'طوفان و تندر', weather: 'thunderstorm', customerCount: 9, patienceSeconds: 24, coinBonusPercent: 165, riddleProbability: 0.74, targetCoins: 1140, allowedArchetypes: ['critic', 'vip', 'standard'], modifiers: ['critic_night', 'critic'], isCriticNight: true },
  { id: 28, chapter: 5, titleFa: 'شب شفق و ساعت پیک', subtitleFa: '۹ مهمان در برف و شفق؛ سرعت و دقت حداکثری باریستا', theme: 'aurora_night', themeLabelFa: 'شفق قطبی', weather: 'snow', customerCount: 9, patienceSeconds: 23, coinBonusPercent: 175, riddleProbability: 0.76, targetCoins: 1220, allowedArchetypes: ['hasty', 'critic', 'vip'], modifiers: ['rush_hour', 'hasty', 'vip'], isRushHour: true },
  { id: 29, chapter: 5, titleFa: 'یک شب تا اسطوره', subtitleFa: 'فانوس‌های طلایی و بارش شهابی پیش از امضای سند مالکیت', theme: 'lantern_festival', themeLabelFa: 'فانوس‌های آسمان', weather: 'starfall', customerCount: 9, patienceSeconds: 23, coinBonusPercent: 185, riddleProbability: 0.78, targetCoins: 1300, allowedArchetypes: ['critic', 'vip', 'hasty'], modifiers: ['critic_night', 'vip'], isCriticNight: true },
  { id: 30, chapter: 5, titleFa: 'شب ۳۰: مالکیت کافه نیمه‌شب', subtitleFa: 'فینال بزرگ با آتش‌بازی، موج VIP و منتقدان؛ فتح نهایی افسانه نیمه‌شب!', theme: 'midnight_fireworks', themeLabelFa: 'آتش‌بازی نیمه‌شب', weather: 'starfall', customerCount: 9, patienceSeconds: 22, coinBonusPercent: 200, riddleProbability: 0.8, targetCoins: 1450, allowedArchetypes: ['vip', 'critic', 'hasty'], modifiers: ['rush_hour', 'critic_night', 'vip'], isRushHour: true, isCriticNight: true }
];

export const NIGHTS = Object.fromEntries(
  NIGHT_SPECS.map((spec) => [
    spec.id,
    {
      ...spec,
      allowedRecipes: CHAPTER_UNLOCK_RECIPES[spec.id] || ALL_28_RECIPES
    }
  ])
);
