/**
 * Deep Ethical & Behavioral Personality Matrix for All 50 Characters
 * Midnight Cafe V6.5 (کافه نیمه‌شب)
 *
 * 7 Distinct Temperament Archetypes with real mechanical impact on:
 * - Patience duration & early impatience expression threshold
 * - Close-drink tolerance (forgiving / standard / strict) & perfectionist precision bonus
 * - Wrong-drink reputation penalty
 * - Tip generosity & chat awkward patience sensitivity
 * - Habitual favorite loyalty vs. dynamic random/mood ordering
 */

export const TEMPERAMENTS = {
  impatient: {
    key: 'impatient',
    labelFa: 'عجول و کم‌حوصله',
    shortBadgeFa: '⚡ عجول',
    colorKey: 'amber',
    impatienceThreshold: 0.50,
    closeDrinkTolerance: 'standard'
  },
  irritable: {
    key: 'irritable',
    labelFa: 'عصبی و تندخو',
    shortBadgeFa: '🔥 تندخو',
    colorKey: 'rose',
    impatienceThreshold: 0.55,
    closeDrinkTolerance: 'strict'
  },
  carefree: {
    key: 'carefree',
    labelFa: 'بی‌خیال و آرام',
    shortBadgeFa: '☁️ بی‌خیال',
    colorKey: 'sky',
    impatienceThreshold: 0.15,
    closeDrinkTolerance: 'forgiving'
  },
  perfectionist: {
    key: 'perfectionist',
    labelFa: 'وسواسی و دقیق',
    shortBadgeFa: '🎯 وسواسی',
    colorKey: 'violet',
    impatienceThreshold: 0.38,
    closeDrinkTolerance: 'strict'
  },
  warm_forgiving: {
    key: 'warm_forgiving',
    labelFa: 'مهربان و صبور',
    shortBadgeFa: '♥ مهربان',
    colorKey: 'emerald',
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving'
  },
  moody_sensitive: {
    key: 'moody_sensitive',
    labelFa: 'مؤدی و حساس',
    shortBadgeFa: '🎭 حساس',
    colorKey: 'indigo',
    impatienceThreshold: 0.42,
    closeDrinkTolerance: 'standard'
  },
  adventurous: {
    key: 'adventurous',
    labelFa: 'تنوع‌طلب و کنجکاو',
    shortBadgeFa: '✨ تنوع‌طلب',
    colorKey: 'cyan',
    impatienceThreshold: 0.30,
    closeDrinkTolerance: 'forgiving'
  }
};

export const TEMPERAMENT_KEYS = Object.keys(TEMPERAMENTS);

/**
 * Deterministic, hand-authored ethical & behavioral specs for all 50 guests.
 * Every single one of the 50 entries defines unique moral code & tuned numbers.
 */
const RAW_CHARACTER_PERSONALITIES = {
  // =========================================================================
  // 1. IMPATIENT (عجول و کم‌حوصله — 6)
  // =========================================================================
  arash: {
    temperament: 'impatient',
    ethicalCode: 'وقت و کد تمیز برایش مقدس است؛ از معطلی بی‌پایان کلافه می‌شود، اما سرعت و دقت را با انعام خوب قدر می‌داند.',
    patienceMultiplier: 0.78,
    impatienceThreshold: 0.50,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 5,
    tipGenerosity: 1.25,
    orderLoyaltyWeight: 0.72,
    chatAwkwardPenalty: -0.06,
    statsDisplay: { patience: 2, strictness: 3, curiosity: 2 }
  },
  ali_r: {
    temperament: 'impatient',
    ethicalCode: 'موتورش کنار جدول روشن است و ثانیه‌ها برایش پول می‌سازند؛ اگر سریع راهش بیندازی رفیقِ دست‌ودلبازی می‌شود.',
    patienceMultiplier: 0.74,
    impatienceThreshold: 0.50,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 4,
    tipGenerosity: 1.32,
    orderLoyaltyWeight: 0.58,
    chatAwkwardPenalty: -0.02,
    statsDisplay: { patience: 1, strictness: 2, curiosity: 3 }
  },
  leila: {
    temperament: 'impatient',
    ethicalCode: 'دنبال خبر و حقیقت داغ است؛ حوصله‌ی لفت دادن کار را ندارد، ولی آدمِ رک و سریع را تحسین می‌کند.',
    patienceMultiplier: 0.80,
    impatienceThreshold: 0.50,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 6,
    tipGenerosity: 1.22,
    orderLoyaltyWeight: 0.55,
    chatAwkwardPenalty: -0.07,
    statsDisplay: { patience: 2, strictness: 4, curiosity: 4 }
  },
  soheil: {
    temperament: 'impatient',
    ethicalCode: 'زندگی را با کرنومتر و نظم تمرین اندازه می‌گیرد؛ بی‌نظمی عصبانی‌اش می‌کند، اما ریتم سریع و درست را تشویق می‌کند.',
    patienceMultiplier: 0.76,
    impatienceThreshold: 0.50,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 5,
    tipGenerosity: 1.28,
    orderLoyaltyWeight: 0.65,
    chatAwkwardPenalty: -0.05,
    statsDisplay: { patience: 1, strictness: 3, curiosity: 2 }
  },
  babak: {
    temperament: 'impatient',
    ethicalCode: 'هنوز در تب‌وتاب جلسه‌های سرمایه‌گذاری زندگی می‌کند؛ از اتلاف حتی پنج ثانیه بیزار است، اما برای کارآمدی دست در جیب می‌کند.',
    patienceMultiplier: 0.72,
    impatienceThreshold: 0.50,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 7,
    tipGenerosity: 1.35,
    orderLoyaltyWeight: 0.62,
    chatAwkwardPenalty: -0.08,
    statsDisplay: { patience: 1, strictness: 4, curiosity: 3 }
  },
  sina: {
    temperament: 'impatient',
    ethicalCode: 'بین دو لایو استریم فقط چند دقیقه وقت دارد؛ اگر معطل شود بی‌تاب می‌شود، ولی انرژی سریع پیشخوان سر حالش می‌آورد.',
    patienceMultiplier: 0.82,
    impatienceThreshold: 0.50,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 4,
    tipGenerosity: 1.24,
    orderLoyaltyWeight: 0.50,
    chatAwkwardPenalty: -0.04,
    statsDisplay: { patience: 2, strictness: 2, curiosity: 4 }
  },

  // =========================================================================
  // 2. IRRITABLE (عصبی و تندخو — 5)
  // =========================================================================
  farnaz: {
    temperament: 'irritable',
    ethicalCode: 'زیر فشار ددلاین تدوین مثل باروت خشک است و کم‌دقتی را به رویت می‌آورد، ولی کارِ تمیز و حساب‌شده خلع سلاحش می‌کند.',
    patienceMultiplier: 0.78,
    impatienceThreshold: 0.55,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 8,
    tipGenerosity: 1.26,
    orderLoyaltyWeight: 0.60,
    chatAwkwardPenalty: -0.12,
    statsDisplay: { patience: 1, strictness: 5, curiosity: 3 }
  },
  kaveh: {
    temperament: 'irritable',
    ethicalCode: 'در طعم با هیچ‌کس تعارف ندارد و خطا را فوری به رویت می‌آورد، ولی برای کارِ بی‌نقص تمام‌قد تحسینت می‌کند.',
    patienceMultiplier: 0.76,
    impatienceThreshold: 0.55,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 9,
    tipGenerosity: 1.38,
    orderLoyaltyWeight: 0.52,
    chatAwkwardPenalty: -0.12,
    statsDisplay: { patience: 1, strictness: 5, curiosity: 3 }
  },
  hamid: {
    temperament: 'irritable',
    ethicalCode: 'از حساب‌کتاب‌های غلط آدم‌ها خسته شده و بدعنق به نظر می‌رسد، اما اگر فنجانش درست باشد قدرشناسی‌اش از ته دل است.',
    patienceMultiplier: 0.84,
    impatienceThreshold: 0.55,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 7,
    tipGenerosity: 1.22,
    orderLoyaltyWeight: 0.78,
    chatAwkwardPenalty: -0.10,
    statsDisplay: { patience: 2, strictness: 4, curiosity: 1 }
  },
  ashkan: {
    temperament: 'irritable',
    ethicalCode: 'هر خطای کوچک پیشخوان را مثل نمایشِ بد روی صحنه نقد می‌کند، ولی وقتی مزه درست بنشیند ایستاده تشویقت می‌کند.',
    patienceMultiplier: 0.81,
    impatienceThreshold: 0.55,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 8,
    tipGenerosity: 1.30,
    orderLoyaltyWeight: 0.48,
    chatAwkwardPenalty: -0.12,
    statsDisplay: { patience: 2, strictness: 5, curiosity: 3 }
  },
  farzad: {
    temperament: 'irritable',
    ethicalCode: 'غرور اداری هنوز رهایش نکرده و از معطلی متنفر است، اما در دل به کسی که روی پای خودش می‌ایستد احترام می‌گذارد.',
    patienceMultiplier: 0.75,
    impatienceThreshold: 0.55,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 8,
    tipGenerosity: 1.34,
    orderLoyaltyWeight: 0.74,
    chatAwkwardPenalty: -0.12,
    statsDisplay: { patience: 1, strictness: 5, curiosity: 2 }
  },

  // =========================================================================
  // 3. CAREFREE (بی‌خیال و آرام — 7)
  // =========================================================================
  zippo: {
    temperament: 'carefree',
    ethicalCode: 'به ساعت و عجله اعتقادی ندارد؛ برایش مهم است که فنجان با دلِ خوش دستش برسد، حتی اگر کمی دیر یا متفاوت باشد.',
    patienceMultiplier: 1.32,
    impatienceThreshold: 0.15,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 1,
    tipGenerosity: 1.15,
    orderLoyaltyWeight: 0.45,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 1, curiosity: 4 }
  },
  hossein: {
    temperament: 'carefree',
    ethicalCode: 'نیمی از شب را کنار کتاب‌های قدیمی سکوت کرده است؛ هیچ چیز آرامشش را به هم نمی‌زند و هر تلاشی را با لبخند می‌پذیرد.',
    patienceMultiplier: 1.40,
    impatienceThreshold: 0.15,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 1,
    tipGenerosity: 1.05,
    orderLoyaltyWeight: 0.82,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 1, curiosity: 2 }
  },
  navid: {
    temperament: 'carefree',
    ethicalCode: 'ریتم زندگی را مثل کوک آرام سیمِ عود می‌بیند؛ سخت‌گیری بی‌جا نمی‌کند و اشتباهات کوچک را با لبخند رد می‌کند.',
    patienceMultiplier: 1.30,
    impatienceThreshold: 0.15,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.12,
    orderLoyaltyWeight: 0.56,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 1, curiosity: 3 }
  },
  pouya: {
    temperament: 'carefree',
    ethicalCode: 'حتی اگر فنجانش عوضی دربیاید موضوع جک بعدی روی استیج را پیدا می‌کند؛ تنها خط قرمزش اخم و ترش‌رویی است.',
    patienceMultiplier: 1.28,
    impatienceThreshold: 0.15,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 1,
    tipGenerosity: 1.18,
    orderLoyaltyWeight: 0.42,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 4, strictness: 1, curiosity: 4 }
  },
  peyman: {
    temperament: 'carefree',
    ethicalCode: 'دست‌های روغنی‌اش به انتظار صبور زیر کاپوت عادت دارد؛ رفاقت و روراستی برایش از فرمول دقیق مهم‌تر است.',
    patienceMultiplier: 1.36,
    impatienceThreshold: 0.15,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.15,
    orderLoyaltyWeight: 0.70,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 2, curiosity: 2 }
  },
  siavash: {
    temperament: 'carefree',
    ethicalCode: 'در شطرنج پارک یاد گرفته پیش از هر قضاوتی نفس بکشد؛ شتاب نمی‌کند و به هنر دست باریستا احترام می‌گذارد.',
    patienceMultiplier: 1.42,
    impatienceThreshold: 0.15,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 1,
    tipGenerosity: 1.20,
    orderLoyaltyWeight: 0.68,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 2, curiosity: 3 }
  },
  mysterious_guest: {
    temperament: 'carefree',
    ethicalCode: 'زمان در ساعت او جور دیگری می‌چرخد؛ نیت پاک پشت پیشخوان را بهتر از هر دستوری می‌خواند و دست‌ودلبازانه پاداش می‌دهد.',
    patienceMultiplier: 1.45,
    impatienceThreshold: 0.15,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 1,
    tipGenerosity: 1.45,
    orderLoyaltyWeight: 0.46,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 2, curiosity: 5 }
  },

  // =========================================================================
  // 4. PERFECTIONIST (وسواسی و دقیق — 8)
  // =========================================================================
  kamran: {
    temperament: 'perfectionist',
    ethicalCode: 'هزاران شب جاده‌ها را حفظ کرده و عطر چای دم‌کشیده را از بوی اسانس تشخیص می‌دهد؛ صبور است اما تقلب را می‌فهمد.',
    patienceMultiplier: 1.02,
    impatienceThreshold: 0.38,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 5,
    tipGenerosity: 1.15,
    orderLoyaltyWeight: 0.76,
    chatAwkwardPenalty: -0.04,
    statsDisplay: { patience: 3, strictness: 4, curiosity: 2 }
  },
  setareh: {
    temperament: 'perfectionist',
    ethicalCode: 'میلی‌مترِ دوخت و ظرافت رنگ برایش اهمیت دارد؛ اگر چیدمان تاپینگ ناقص باشد دلسرد می‌شود، اما تمیزی کار شگفت‌زده‌اش می‌کند.',
    patienceMultiplier: 0.96,
    impatienceThreshold: 0.38,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 6,
    tipGenerosity: 1.22,
    orderLoyaltyWeight: 0.58,
    chatAwkwardPenalty: -0.06,
    statsDisplay: { patience: 3, strictness: 5, curiosity: 3 }
  },
  donya: {
    temperament: 'perfectionist',
    ethicalCode: 'چک‌لیست پیش از پرواز را به فنجان هم تعمیم می‌دهد؛ خونسرد می‌ماند ولی غیبت حتی یک قلم را دقیقاً یادداشت می‌کند.',
    patienceMultiplier: 0.98,
    impatienceThreshold: 0.38,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 6,
    tipGenerosity: 1.28,
    orderLoyaltyWeight: 0.66,
    chatAwkwardPenalty: -0.05,
    statsDisplay: { patience: 3, strictness: 5, curiosity: 3 }
  },
  omid: {
    temperament: 'perfectionist',
    ethicalCode: 'ذهنش همه طعم‌ها را مثل الگوریتم دقیق می‌سنجد؛ برایش نسبتِ دقیق پایه و افزودنی اصل اول کیفیت است.',
    patienceMultiplier: 0.94,
    impatienceThreshold: 0.38,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 6,
    tipGenerosity: 1.20,
    orderLoyaltyWeight: 0.70,
    chatAwkwardPenalty: -0.05,
    statsDisplay: { patience: 3, strictness: 5, curiosity: 2 }
  },
  dariush: {
    temperament: 'perfectionist',
    ethicalCode: 'با نسخه‌های خطی چندصدساله حشرونشر دارد و به آیین اصیل دم‌آوری پایبند است؛ حوصله دارد اما کیفیت پایین را نمی‌پسندد.',
    patienceMultiplier: 1.05,
    impatienceThreshold: 0.38,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 5,
    tipGenerosity: 1.18,
    orderLoyaltyWeight: 0.80,
    chatAwkwardPenalty: -0.06,
    statsDisplay: { patience: 4, strictness: 4, curiosity: 2 }
  },
  kian: {
    temperament: 'perfectionist',
    ethicalCode: 'به جزئیات قاب صحنه اهمیت می‌دهد و کم‌فروشی بصری را حس می‌کند؛ اما وقتی فنجان بی‌نقص جلو بیاید مانند یک سکانس شاهکار قدر می‌داند.',
    patienceMultiplier: 0.95,
    impatienceThreshold: 0.38,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 6,
    tipGenerosity: 1.35,
    orderLoyaltyWeight: 0.62,
    chatAwkwardPenalty: -0.06,
    statsDisplay: { patience: 3, strictness: 5, curiosity: 3 }
  },
  melika: {
    temperament: 'perfectionist',
    ethicalCode: 'گوشش هر نیم‌پرده نتِ فالش را می‌گیرد و کامش هم کمبود یک ادویه را؛ با ظرافتِ کامل بهترین انعامش را تقدیم می‌کند.',
    patienceMultiplier: 0.92,
    impatienceThreshold: 0.38,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 7,
    tipGenerosity: 1.36,
    orderLoyaltyWeight: 0.68,
    chatAwkwardPenalty: -0.07,
    statsDisplay: { patience: 3, strictness: 5, curiosity: 3 }
  },
  bahar: {
    temperament: 'perfectionist',
    ethicalCode: 'کارشناس رسمی عطر زعفران است و هیچ نتِ گمشده‌ای از زیر دستش درنمی‌رود؛ دقت بالا را با پاداش حرفه‌ای ارج می‌نهد.',
    patienceMultiplier: 0.93,
    impatienceThreshold: 0.38,
    closeDrinkTolerance: 'strict',
    wrongRepPenalty: 7,
    tipGenerosity: 1.32,
    orderLoyaltyWeight: 0.72,
    chatAwkwardPenalty: -0.06,
    statsDisplay: { patience: 3, strictness: 5, curiosity: 3 }
  },

  // =========================================================================
  // 5. WARM & FORGIVING (مهربان و صبور — 9)
  // =========================================================================
  goli: {
    temperament: 'warm_forgiving',
    ethicalCode: 'مثل مادربزرگِ کل کوچه هوای خستگی باریستا را دارد؛ اگر طعم کمی فرق کند هم دعایت می‌کند و صبوری‌اش گرمابخش کافه است.',
    patienceMultiplier: 1.24,
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.20,
    orderLoyaltyWeight: 0.78,
    chatAwkwardPenalty: -0.01,
    statsDisplay: { patience: 5, strictness: 1, curiosity: 2 }
  },
  mehdi: {
    temperament: 'warm_forgiving',
    ethicalCode: 'رنج نان پختن در سحرگاه به او یاد داده پشت هر فنجان چه زحمتی هست؛ هرگز بی‌احترامی نمی‌کند و اشتباه را با رفاقت می‌بخشد.',
    patienceMultiplier: 1.22,
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.14,
    orderLoyaltyWeight: 0.75,
    chatAwkwardPenalty: -0.01,
    statsDisplay: { patience: 4, strictness: 2, curiosity: 2 }
  },
  sara: {
    temperament: 'warm_forgiving',
    ethicalCode: 'از شیفت سخت بیمارستان آمده و زحمت شب‌کاران را عمیقاً می‌فهمد؛ حتی در خستگی به باریستای کوچه دلگرمی می‌دهد.',
    patienceMultiplier: 1.15,
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.18,
    orderLoyaltyWeight: 0.70,
    chatAwkwardPenalty: -0.02,
    statsDisplay: { patience: 4, strictness: 2, curiosity: 2 }
  },
  elham: {
    temperament: 'warm_forgiving',
    ethicalCode: 'عادت کرده با حوصله کودکان مضطرب را آرام کند؛ لحن نرم و بخشش بی‌پایانش کوچک‌ترین اشتباه پشت پیشخوان را هم التیام می‌دهد.',
    patienceMultiplier: 1.28,
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 1,
    tipGenerosity: 1.15,
    orderLoyaltyWeight: 0.72,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 1, curiosity: 2 }
  },
  parisa: {
    temperament: 'warm_forgiving',
    ethicalCode: 'به ریتم ملایم زندگی باور دارد و زیبایی نیت را به بی‌عیبی فرمول ترجیح می‌دهد؛ با یک فنجان خوب لبخندی آرام بر لب دارد.',
    patienceMultiplier: 1.20,
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.12,
    orderLoyaltyWeight: 0.64,
    chatAwkwardPenalty: -0.02,
    statsDisplay: { patience: 4, strictness: 2, curiosity: 3 }
  },
  mahsa: {
    temperament: 'warm_forgiving',
    ethicalCode: 'زیر آسمان پرستاره آموخته عجله در برابر عظمت شب بی‌معنی است؛ صبور می‌نشیند و طعم‌های گرم را با مهربانی تشویق می‌کند.',
    patienceMultiplier: 1.25,
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.16,
    orderLoyaltyWeight: 0.68,
    chatAwkwardPenalty: -0.01,
    statsDisplay: { patience: 5, strictness: 2, curiosity: 3 }
  },
  reza: {
    temperament: 'warm_forgiving',
    ethicalCode: 'مرام آتش‌نشان‌ها این است که کنار رفیق بایستند؛ هیچ‌وقت بر سر باریستای خسته داد نمی‌زند و همیشه وفادار می‌ماند.',
    patienceMultiplier: 1.26,
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.18,
    orderLoyaltyWeight: 0.84,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 1, curiosity: 2 }
  },
  niloufar: {
    temperament: 'warm_forgiving',
    ethicalCode: 'روانشناسی به او صبوری گوش دادن بخشیده؛ پشت کمبود حوصلگی آدم‌ها را می‌خواند و همیشه فرصت جبران می‌دهد.',
    patienceMultiplier: 1.30,
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 1,
    tipGenerosity: 1.20,
    orderLoyaltyWeight: 0.74,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 2, curiosity: 3 }
  },
  simin: {
    temperament: 'warm_forgiving',
    ethicalCode: 'صداقت و کوشش شبانه‌ات را از میزان فروش مهم‌تر می‌داند؛ مثل یک حامی خانوادگی صبورانه رشدت را زیر نظر دارد.',
    patienceMultiplier: 1.30,
    impatienceThreshold: 0.22,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.25,
    orderLoyaltyWeight: 0.76,
    chatAwkwardPenalty: 0,
    statsDisplay: { patience: 5, strictness: 2, curiosity: 3 }
  },

  // =========================================================================
  // 6. MOODY & SENSITIVE (مؤدی و حساس — 8)
  // =========================================================================
  farhad: {
    temperament: 'moody_sensitive',
    ethicalCode: 'حال‌وهوایش به سایه‌های شب و باران گره خورده؛ کم‌حرف و حساس است، اما اگر حالش را بفهمی دلگرم‌ترین رازدارت می‌شود.',
    patienceMultiplier: 0.94,
    impatienceThreshold: 0.42,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 5,
    tipGenerosity: 1.10,
    orderLoyaltyWeight: 0.66,
    chatAwkwardPenalty: -0.07,
    statsDisplay: { patience: 3, strictness: 3, curiosity: 3 }
  },
  tara: {
    temperament: 'moody_sensitive',
    ethicalCode: 'بین غرق شدن در رنگ بوم و دلتنگی نیمه‌شب در نوسان است؛ یک کلمه همدلانه یا هدیه ساده تمام شبش را زیرورو می‌کند.',
    patienceMultiplier: 0.98,
    impatienceThreshold: 0.42,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 4,
    tipGenerosity: 1.12,
    orderLoyaltyWeight: 0.54,
    chatAwkwardPenalty: -0.06,
    statsDisplay: { patience: 3, strictness: 3, curiosity: 4 }
  },
  negar: {
    temperament: 'moody_sensitive',
    ethicalCode: 'فشار ژوژمان و کم‌خوابی اعصابش را نازک کرده؛ در شب‌های سخت زود دلخور می‌شود اما با کمی همدلی اشک شوق در چشمش جمع می‌شود.',
    patienceMultiplier: 0.88,
    impatienceThreshold: 0.42,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 5,
    tipGenerosity: 1.05,
    orderLoyaltyWeight: 0.60,
    chatAwkwardPenalty: -0.08,
    statsDisplay: { patience: 2, strictness: 3, curiosity: 3 }
  },
  marjan: {
    temperament: 'moody_sensitive',
    ethicalCode: 'واژه‌های اندوهگین ادبیات کلاسیک در روحش ته‌نشین شده؛ حساس و عاطفی است و از بی‌توجهی به ظرافتِ فضا می‌رنجد.',
    patienceMultiplier: 1.02,
    impatienceThreshold: 0.42,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 5,
    tipGenerosity: 1.14,
    orderLoyaltyWeight: 0.65,
    chatAwkwardPenalty: -0.07,
    statsDisplay: { patience: 3, strictness: 4, curiosity: 3 }
  },
  mina: {
    temperament: 'moody_sensitive',
    ethicalCode: 'از محیط سرد کافه رقیب زخمی است و هنوز مراقب برخورد آدم‌هاست؛ صداقت تو می‌تواند زخم بی‌اعتمادی‌اش را ببندد.',
    patienceMultiplier: 0.95,
    impatienceThreshold: 0.42,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 5,
    tipGenerosity: 1.12,
    orderLoyaltyWeight: 0.58,
    chatAwkwardPenalty: -0.08,
    statsDisplay: { patience: 3, strictness: 3, curiosity: 3 }
  },
  roya: {
    temperament: 'moody_sensitive',
    ethicalCode: 'بوی گل‌های نچیده و سرمای سحرگاهی حس‌وحالش را دگرگون می‌کند؛ با لطافتِ فنجان جان می‌گیرد و از خشکی رفتار دلگیر می‌شود.',
    patienceMultiplier: 1.06,
    impatienceThreshold: 0.42,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 4,
    tipGenerosity: 1.15,
    orderLoyaltyWeight: 0.62,
    chatAwkwardPenalty: -0.06,
    statsDisplay: { patience: 4, strictness: 3, curiosity: 3 }
  },
  ghazal: {
    temperament: 'moody_sensitive',
    ethicalCode: 'تنشِ قلم‌نی و سکوت مرکب او را آرام اما زودرنج کرده؛ نیتِ باادب پشت پیشخوان را بهتر از هر کس حس می‌کند.',
    patienceMultiplier: 1.08,
    impatienceThreshold: 0.42,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 5,
    tipGenerosity: 1.16,
    orderLoyaltyWeight: 0.72,
    chatAwkwardPenalty: -0.07,
    statsDisplay: { patience: 4, strictness: 4, curiosity: 2 }
  },
  ava: {
    temperament: 'moody_sensitive',
    ethicalCode: 'حنجره‌اش پس از اجرای جاز خسته و روحش پذیرای کوچک‌ترین موج عاطفی است؛ شب‌های آرام می‌درخشد و در تلاطم زود می‌شکند.',
    patienceMultiplier: 0.96,
    impatienceThreshold: 0.42,
    closeDrinkTolerance: 'standard',
    wrongRepPenalty: 4,
    tipGenerosity: 1.20,
    orderLoyaltyWeight: 0.52,
    chatAwkwardPenalty: -0.08,
    statsDisplay: { patience: 3, strictness: 3, curiosity: 4 }
  },

  // =========================================================================
  // 7. ADVENTUROUS (تنوع‌طلب و کنجکاو — 7)
  // =========================================================================
  shirin: {
    temperament: 'adventurous',
    ethicalCode: 'هیجان کشف رسپی تازه برای کیک‌هایش همیشه بیدار است؛ از سفارش‌های تکراری خسته می‌شود و طعم‌های جدید شب را می‌کاود.',
    patienceMultiplier: 1.08,
    impatienceThreshold: 0.30,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 3,
    tipGenerosity: 1.12,
    orderLoyaltyWeight: 0.34,
    chatAwkwardPenalty: -0.02,
    statsDisplay: { patience: 4, strictness: 2, curiosity: 5 }
  },
  nima: {
    temperament: 'adventurous',
    ethicalCode: 'فیلم‌ها و فلسفه به او یاد داده‌اند هیچ شباهتی به شب قبل خوب نیست؛ همیشه پی مزه‌ای است که ذهنش را به چالش بکشد.',
    patienceMultiplier: 1.05,
    impatienceThreshold: 0.30,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 3,
    tipGenerosity: 1.10,
    orderLoyaltyWeight: 0.32,
    chatAwkwardPenalty: -0.02,
    statsDisplay: { patience: 4, strictness: 2, curiosity: 5 }
  },
  behzad: {
    temperament: 'adventurous',
    ethicalCode: 'دنبال کادر غیرمنتظره در خیابان و ترکیب غیرمنتظره در فنجان است؛ تفاوت طعم را نه اشتباه، بلکه سوژه تازه می‌بیند.',
    patienceMultiplier: 1.02,
    impatienceThreshold: 0.30,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 3,
    tipGenerosity: 1.14,
    orderLoyaltyWeight: 0.36,
    chatAwkwardPenalty: -0.03,
    statsDisplay: { patience: 3, strictness: 2, curiosity: 5 }
  },
  yasamin: {
    temperament: 'adventurous',
    ethicalCode: 'برای هر قسمت پادکست دنبال سوژه و طعم تازه است؛ از امتحان منوی ویژه امشب لذت می‌برد و تجربه‌گرایی را می‌ستاید.',
    patienceMultiplier: 1.12,
    impatienceThreshold: 0.30,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.16,
    orderLoyaltyWeight: 0.30,
    chatAwkwardPenalty: -0.01,
    statsDisplay: { patience: 4, strictness: 2, curiosity: 5 }
  },
  shahram: {
    temperament: 'adventurous',
    ethicalCode: 'با کنجکاوی باستان‌شناس در لایه‌های عطر ادویه‌ها و گیاهان ایرانی کاوش می‌کند؛ هر ترکیب تازه برایش کشف یک تمدن است.',
    patienceMultiplier: 1.15,
    impatienceThreshold: 0.30,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 3,
    tipGenerosity: 1.18,
    orderLoyaltyWeight: 0.38,
    chatAwkwardPenalty: -0.02,
    statsDisplay: { patience: 4, strictness: 3, curiosity: 5 }
  },
  tina: {
    temperament: 'adventurous',
    ethicalCode: 'کوله‌پشتی‌اش پر از ادویه‌های شهرهای دور است؛ قانونش این است که هیچ‌وقت دو شب پشت‌سرهم یک نوشیدنی تکراری نخورد!',
    patienceMultiplier: 1.10,
    impatienceThreshold: 0.30,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 2,
    tipGenerosity: 1.22,
    orderLoyaltyWeight: 0.25,
    chatAwkwardPenalty: -0.01,
    statsDisplay: { patience: 4, strictness: 2, curiosity: 5 }
  },
  arman: {
    temperament: 'adventurous',
    ethicalCode: 'سینتی‌سایزر و سمپلر را به طعم هم می‌آورد؛ ریمیکس نوشیدنی‌های سرد و گیاهی را بر دستورهای تکراری ترجیح می‌دهد.',
    patienceMultiplier: 1.00,
    impatienceThreshold: 0.30,
    closeDrinkTolerance: 'forgiving',
    wrongRepPenalty: 3,
    tipGenerosity: 1.15,
    orderLoyaltyWeight: 0.28,
    chatAwkwardPenalty: -0.02,
    statsDisplay: { patience: 3, strictness: 2, curiosity: 5 }
  }
};

export const CHARACTER_PERSONALITIES = Object.fromEntries(
  Object.entries(RAW_CHARACTER_PERSONALITIES).map(([charId, spec]) => {
    const meta = TEMPERAMENTS[spec.temperament] || TEMPERAMENTS.warm_forgiving;
    return [
      charId,
      {
        temperament: meta.key,
        temperamentLabel: meta.labelFa,
        temperamentShortLabel: meta.shortBadgeFa,
        temperamentColor: meta.colorKey,
        ethicalCode: spec.ethicalCode,
        patienceMultiplier: spec.patienceMultiplier,
        impatienceThreshold: spec.impatienceThreshold ?? meta.impatienceThreshold,
        closeDrinkTolerance: spec.closeDrinkTolerance || meta.closeDrinkTolerance,
        wrongRepPenalty: spec.wrongRepPenalty,
        tipGenerosity: spec.tipGenerosity,
        orderLoyaltyWeight: spec.orderLoyaltyWeight,
        chatAwkwardPenalty: spec.chatAwkwardPenalty,
        statsDisplay: {
          patience: spec.statsDisplay?.patience || 3,
          strictness: spec.statsDisplay?.strictness || 3,
          curiosity: spec.statsDisplay?.curiosity || 3
        }
      }
    ];
  })
);

export function getCharacterPersonality(characterId) {
  return CHARACTER_PERSONALITIES[characterId] || null;
}
