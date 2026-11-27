/**
 * Centralized Dialogues, Order Hints & V5 Specialty Recipe Dialogues for Midnight Cafe
 */

export const AMBIENT_BARISTA_THOUGHTS = [
  'صدای بارون روی شیروانی و عطر قهوه تازه... بهترین ترکیب نیمه‌شب.',
  'امشب چراغ کافه روشنه تا هیچ‌کس در این شب احساس تنهایی نکنه.',
  'هر فنجون قهوه، یک داستان ناگفته است که به آرومی دم می‌کشه.',
  'تیک‌تاک ساعت کافه با ریتم ملایم جاز وینیل هماهنگ شده.',
  'بخار اسپرسو توی هوای سرد شبانه چقدر دلنشینه.'
];

export const SHIFT_MISSION_DIALOGUES = {
  perfect_streak: 'امشب تمرکز کامل لازمه؛ ۳ نوشیدنی بی‌نقص پشت سر هم سرو کن!',
  earn_coins: 'هدف مالی امشب: جمع‌آوری سکه از انعام و فروش فنجان‌ها.',
  no_timeout: 'مشتری‌های امشب خسته‌اند؛ نذار هیچ‌کدوم دست‌خالی و ناراحت برن.'
};

export const REPUTATION_LEVEL_TITLES = {
  high: 'کافه محبوب نیمه‌شب',
  medium: 'پاتوق دنج خیابان بارانی',
  low: 'کافه نیمه‌تعطیل با مشتریان دلخور'
};

export const COMMON_ORDER_HINTS = {
  espresso_pure: 'اسپرسو خالص بدون هیچ افزودنی یا رویه',
  latte: 'اسپرسو + شیر داغ + فوم شیر',
  iced_latte: 'اسپرسو + شیر داغ + یخ (بدون رویه)',
  caramel_macchiato: 'اسپرسو + شیر داغ + شربت کارامل + فوم شیر',
  hot_chocolate: 'شکلات داغ + شیر داغ + خامه فرم‌گرفته',
  caramel_cocoa: 'شکلات داغ + شیر داغ + شربت کارامل + پودر کاکائو',
  masala_tea: 'چای سیاه + شیر داغ + دارچین + فوم شیر',
  iced_mint_tea: 'چای سیاه + یخ + نعناع تازه (بدون رویه)',
  persian_cardamom_tea: 'چای سیاه + هل سبز + دارچین (بدون رویه)',
  saffron_nectar: 'دمنوش زعفران + گلاب + پودر پسته',
  saffron_latte: 'دمنوش زعفران + شیر داغ + هل سبز + پودر پسته',
  iced_rose_saffron: 'دمنوش زعفران + یخ + گلاب + پودر پسته',
  pistachio_matcha: 'چای ماچا + شیر جو دوسر + عصاره وانیل + پودر پسته',
  iced_hazelnut_latte: 'اسپرسو + یخ + عصاره فندق + فوم شیر',
  rose_hibiscus_spark: 'چای ترش + یخ + گلاب + توت تازه',
  cinnamon_hot_choco: 'شکلات داغ + شیر داغ + دارچین + پودر کاکائو',
  cardamom_oat_espresso: 'اسپرسو + شیر جو دوسر + هل سبز + فوم شیر',
  royal_midnight_blend: 'دمنوش زعفران + هل سبز + گلاب + خامه فرم‌گرفته'
};

/**
 * Rich direct and narrative/riddle dialogues for V5 expansion recipes (19-28)
 */
export const SPECIALTY_ORDER_TEMPLATES = {
  persian_cardamom_tea: {
    directFa: 'یه «چای هل و دارچین» اصیل دم کن؛ عطر هل سبز و گرمای دارچین بدون هیچ فومی.',
    riddleFa: 'هوای سرد است و یک استکان چای سیاه اصیل می‌خواهم که عطر هل و گرمای دارچین داشته باشد، ساده و بی‌رویه.',
    hintFa: COMMON_ORDER_HINTS.persian_cardamom_tea
  },
  saffron_nectar: {
    directFa: 'لطفاً یک «دمنوش زعفران و گلاب» طلایی با پودر پسته تازه آماده کن.',
    riddleFa: 'طلای ناب ایرانی می‌خواهم با عطر گلاب کاشان و بارانی سبز از پودر پسته روی آن.',
    hintFa: COMMON_ORDER_HINTS.saffron_nectar
  },
  saffron_latte: {
    directFa: 'شنیدم «لاته زعفرانی شب» شما امضای کوچه شده؛ با شیر داغ، هل سبز و پودر پسته لطفاً!',
    riddleFa: 'ترکیبی مخملی از طلای زعفران و شیر داغ، آمیخته به هل معطر و پوشیده از پسته سبز خردشده.',
    hintFa: COMMON_ORDER_HINTS.saffron_latte
  },
  iced_rose_saffron: {
    directFa: 'یه «شربت زعفران و گلاب یخ» خنک با پودر پسته بزن که حال و هوام تازه شه.',
    riddleFa: 'عطر زعفران و گلاب می‌خواهم اما با بلورهای یخ خنک شود و تاجی از پودر پسته سبز داشته باشد.',
    hintFa: COMMON_ORDER_HINTS.iced_rose_saffron
  },
  pistachio_matcha: {
    directFa: 'برام یه «ماچا پسته‌ای» وگان با شیر جو دوسر، وانیل و پودر پسته ردیف کن.',
    riddleFa: 'چای سبز ژاپنی همراه با شیر گیاهی جو دوسر، لطافت وانیل و تزیین دوسبزِ پودر پسته.',
    hintFa: COMMON_ORDER_HINTS.pistachio_matcha
  },
  iced_hazelnut_latte: {
    directFa: 'یه «آیس‌لاته فندق» خنک با یخ و فوم شیر می‌خوام.',
    riddleFa: 'قهوه اسپرسو را با یخ خنک کن، عطر فندق برشته بزن و یک لایه فوم شیر سفید رویش بگذار.',
    hintFa: COMMON_ORDER_HINTS.iced_hazelnut_latte
  },
  rose_hibiscus_spark: {
    directFa: 'یه «شربت چای ترش و گلاب» با یخ و توت تازه برام آماده می‌کنی؟',
    riddleFa: 'نوشیدنی یاقوتی و ترش سرد می‌خواهم با عطر گلاب و یک توت تازه روی لبه فنجان.',
    hintFa: COMMON_ORDER_HINTS.rose_hibiscus_spark
  },
  cinnamon_hot_choco: {
    directFa: 'توی این سرما یه «هات‌چاکلت دارچینی» با شیر داغ و پودر کاکائو می‌چسبه!',
    riddleFa: 'شکلات داغ با شیر تازه و ادویه گرم دارچین؛ رویش هم غباری از پودر کاکائو بپاش.',
    hintFa: COMMON_ORDER_HINTS.cinnamon_hot_choco
  },
  cardamom_oat_espresso: {
    directFa: 'می‌خوام طعم «اسپرسو هل و جو» رو امتحان کنم؛ شیر جو دوسر، هل و فوم شیر.',
    riddleFa: 'اسپرسوی قوی همراه شیر جو دوسر گیاهی و دانه هل سبز، تکمیل‌شده با فوم شیر.',
    hintFa: COMMON_ORDER_HINTS.cardamom_oat_espresso
  },
  royal_midnight_blend: {
    directFa: 'امشب شب ویژه‌ست؛ شاهکار «معجون افسانه‌ای نیمه‌شب» با زعفران، هل، گلاب و خامه می‌خوام!',
    riddleFa: 'مجلل‌ترین طعم کافه: پایه طلایی زعفران با هل و گلاب، و تاجی بلند از خامه فرم‌گرفته.',
    hintFa: COMMON_ORDER_HINTS.royal_midnight_blend
  }
};
