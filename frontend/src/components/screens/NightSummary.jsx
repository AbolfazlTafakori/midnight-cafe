/**
 * NightSummary — Studio-Grade End-of-Shift Celebration & Report Card
 * Dual Moods (Victory >= 1 Star vs Retry 0 Stars), Dark/Light Theme Semantic Tokens,
 * Sequentially Animated Star Stage, Barista Level Progression, and 4-Column Stat Grid.
 */

import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Coins,
  Flame,
  Home,
  Infinity as InfinityIcon,
  Moon,
  RotateCcw,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Star,
  Target,
  Wind,
  Zap
} from 'lucide-react';
import Modal from '../ui/Modal';
import ConfettiBurst from '../effects/ConfettiBurst';
import PrimaryButton from '../ui/PrimaryButton';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { getNightConfig } from '../../data/nightThemes';
import { toPersianDigits, formatCoins } from '../../utils/format';

const WEATHER_ICONS = {
  clear: CloudSun,
  rain: CloudRain,
  snow: Snowflake,
  starfall: Sparkles,
  fog: CloudFog,
  thunderstorm: CloudLightning,
  twilight_dusk: CloudSun,
  autumn_rain: CloudRain,
  neon_fog: CloudFog,
  starry_clear: Moon,
  purple_drizzle: CloudRain,
  thunderstorm_night: Zap,
  firefly_moon: Moon,
  windy_leaves: Wind,
  cozy_snow: Snowflake,
  icy_blizzard: Snowflake,
  aurora_night: Sparkles,
  meteor_shower: Sparkles,
  lantern_festival: Flame,
  midnight_fireworks: Sparkles
};

const WEATHER_LABELS = {
  clear: 'صاف و آرام',
  rain: 'باران پاییزی',
  snow: 'برف زمستانی',
  starfall: 'بارش شهاب‌سنگ',
  fog: 'مهِ نیمه‌شب',
  thunderstorm: 'طوفان و تندر'
};

const XP_LEVEL_THRESHOLDS = [0, 150, 380, 700, 1100, 1600, 2200, 2900, 3700, 4600, 5600, 6800, 8200, 9800, 11600, 14000];
const STAR_DELAYS = [0.15, 0.32, 0.49];

export default function NightSummary({ isOpen, onClose }) {
  const { summaryData, storyData, startShift, startEndlessShift, setActiveScreen, setActiveModal, setActiveInterlude, playerProfile, nights } = useGame();
  const { playClick, playHover, playLevelUp, playSadHorn } = useSound();
  const prefersReducedMotion = useReducedMotion();
  const playedShiftRef = useRef(null);

  const rawCoinsEarned = summaryData?.totalCoinsEarned || 0;
  const rawXpEarned = summaryData?.totalXpEarned || 0;

  const animatedCoins = useAnimatedNumber(isOpen && summaryData ? rawCoinsEarned : 0, 700);
  const animatedXp = useAnimatedNumber(isOpen && summaryData ? rawXpEarned : 0, 700);

  const isEndless = Boolean(summaryData?.isEndless);
  const stars = summaryData ? (summaryData.starsEarned ?? summaryData.stars ?? 0) : 0;
  const isPassed = isEndless || stars >= 1;

  useEffect(() => {
    if (!isOpen || !summaryData?.shiftId) {
      if (!isOpen) playedShiftRef.current = null;
      return;
    }
    if (playedShiftRef.current === summaryData.shiftId) return;
    playedShiftRef.current = summaryData.shiftId;

    if (isEndless || stars >= 1) {
      playLevelUp?.();
    } else {
      playSadHorn?.();
    }
  }, [isOpen, summaryData?.shiftId, stars, isEndless, playLevelUp, playSadHorn]);

  if (!summaryData) return null;

  const currentNight = summaryData.nightNumber || 1;
  const nextNight =
    summaryData.nextNightUnlocked !== undefined
      ? summaryData.nextNightUnlocked
      : isPassed && currentNight < 30
        ? currentNight + 1
        : null;
  const isFinaleVictory = Boolean(summaryData.finaleUnlocked || (isPassed && currentNight >= 30));

  const nightConfig = getNightConfig(nights, currentNight);
  const weatherLabel = nightConfig?.themeLabelFa || WEATHER_LABELS[nightConfig?.weather] || '';
  const WeatherIcon = WEATHER_ICONS[nightConfig?.theme] || WEATHER_ICONS[nightConfig?.weather] || CloudSun;

  // Barista level & XP progress calculation (15 levels)
  const level = playerProfile?.level || 1;
  const xp = playerProfile?.xp || 0;
  const rankTitle = playerProfile?.rankTitle || 'کارآموز کافه';
  const currentThreshold = XP_LEVEL_THRESHOLDS[level - 1] ?? 0;
  const nextThreshold = XP_LEVEL_THRESHOLDS[level] ?? 14000;
  const xpInCurrentLevel = Math.max(0, xp - currentThreshold);
  const xpNeeded = Math.max(1, nextThreshold - currentThreshold);
  const isMaxLevel = level >= 15;
  const xpProgressPct = isMaxLevel ? 100 : Math.min(100, Math.round((xpInCurrentLevel / xpNeeded) * 100));

  const headlineMap = {
    3: 'شیفت افسانه‌ای!',
    2: 'عملکرد درخشان!',
    1: 'شیفت با موفقیت تمام شد',
    0: 'شیفت ناتمام ماند'
  };

  const bestCombo = summaryData.bestCombo || 0;

  const serviceBreakdown = [
    {
      label: 'سرو بی‌نقص',
      value: summaryData.perfectCount ?? 0,
      dotClass: 'bg-emerald-400',
      valueClass: 'text-[var(--success)]'
    },
    {
      label: 'سرو قابل قبول',
      value: summaryData.closeCount ?? 0,
      dotClass: 'bg-amber-400',
      valueClass: 'text-[var(--accent-strong)]'
    },
    {
      label: 'سفارش اشتباه',
      value: summaryData.wrongCount ?? 0,
      dotClass: 'bg-rose-500',
      valueClass: 'text-[var(--danger)]'
    },
    {
      label: 'اتمام زمان',
      value: summaryData.timeoutCount ?? 0,
      dotClass: 'bg-rose-400/75',
      valueClass: 'text-rose-500 dark:text-rose-300'
    }
  ];

  const handleCloseToLobby = () => {
    playClick();
    onClose();
    setActiveScreen('menu');
  };

  const handlePrimaryShiftAction = () => {
    playClick();
    onClose();
    if (isEndless) {
      startEndlessShift();
      return;
    }
    if (isFinaleVictory && storyData?.finale) {
      setActiveScreen('menu');
      setActiveInterlude({ milestone: storyData.finale, targetNight: null });
      return;
    }
    if (isPassed && nextNight) {
      startShift(nextNight);
    } else {
      startShift(currentNight);
    }
  };

  const handleOpenShop = () => {
    playClick();
    setActiveScreen('menu');
    setActiveModal('shop');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCloseToLobby}
      title={isEndless ? 'گزارش شیفت آزاد' : 'نتیجه شیفت شبانه'}
      maxWidth="max-w-[520px]"
    >
      <ConfettiBurst trigger={isOpen && (isEndless ? rawCoinsEarned > 0 : stars >= 2)} />

      <div className="w-full flex flex-col gap-3.5 text-right">
        {/* ================================================================
            1. HERO BANNER & ANIMATED STAR STAGE
           ================================================================ */}
        <section
          className={`relative overflow-hidden rounded-2xl border p-4 sm:p-5 text-center ${
            isEndless
              ? 'border-sky-500/40 bg-[var(--surface-elevated)]'
              : isPassed
                ? 'border-amber-500/40 bg-[var(--surface-elevated)]'
                : 'border-rose-500/35 bg-[var(--surface-elevated)]'
          }`}
          style={{
            backgroundImage: isEndless
              ? 'radial-gradient(ellipse 90% 65% at 50% 0%, rgba(14, 165, 233, 0.18), rgba(245, 158, 11, 0.08) 58%, transparent 100%)'
              : isPassed
                ? 'radial-gradient(ellipse 90% 65% at 50% 0%, rgba(245, 158, 11, 0.16), rgba(16, 185, 129, 0.06) 58%, transparent 100%)'
                : 'radial-gradient(ellipse 90% 65% at 50% 0%, rgba(244, 63, 94, 0.14), rgba(100, 116, 139, 0.06) 58%, transparent 100%)'
          }}
        >
          {/* Top Metadata Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-3">
            <span className="ui-pill text-[11px] font-extrabold text-[var(--text-primary)]">
              {isEndless ? 'گزارش شیفت آزاد شبانه' : `گزارش شیفت شب ${toPersianDigits(currentNight)}`}
            </span>

            {weatherLabel && (
              <span className="ui-pill text-[11px] font-bold">
                <WeatherIcon size={13} className="text-[var(--accent)] shrink-0" />
                <span>{weatherLabel}</span>
              </span>
            )}

            {!isPassed && !isEndless && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-rose-500/35 bg-[var(--danger-soft)] text-[var(--danger)] text-[11px] font-extrabold">
                ۰ ستاره • نیاز به تکرار شیفت
              </span>
            )}
          </div>

          {/* Stage Iconography: Endless Infinity Crest OR 3 Sculpted Animated Stars */}
          {isEndless ? (
            <div className="flex items-center justify-center pt-1 pb-3">
              <div className="w-16 h-16 rounded-2xl border-2 border-sky-400/50 bg-sky-500/15 flex items-center justify-center shadow-[0_0_24px_rgba(56,189,248,0.28)]">
                <InfinityIcon className="w-9 h-9 text-sky-400" strokeWidth={2.25} />
              </div>
            </div>
          ) : (
            <div className="flex items-end justify-center gap-3 sm:gap-4 pt-1 pb-2.5" aria-label={`امتیاز: ${toPersianDigits(stars)} از ۳ ستاره`}>
              {[0, 1, 2].map((idx) => {
                const earned = idx < stars;
                const isCenter = idx === 1;
                return (
                  <div
                    key={idx}
                    className={`relative flex items-center justify-center ${
                      isCenter ? '-translate-y-1.5' : ''
                    }`}
                  >
                    {earned ? (
                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0, rotate: -18 }}
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 1, scale: [0, 1.3, 1], rotate: 0 }
                        }
                        transition={{
                          delay: STAR_DELAYS[idx],
                          duration: 0.5,
                          type: 'spring',
                          stiffness: 320,
                          damping: 16
                        }}
                      >
                        <Star
                          className="w-11 h-11 sm:w-12 sm:h-12 fill-amber-400 text-amber-500 dark:text-amber-300 drop-shadow-[0_0_14px_rgba(245,158,11,0.55)]"
                          strokeWidth={1.75}
                        />
                      </motion.div>
                    ) : (
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--surface)]/55 flex items-center justify-center">
                        <Star
                          className="w-7 h-7 sm:w-8 sm:h-8 text-[var(--border-strong)] fill-transparent"
                          strokeWidth={1.75}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Dynamic Headline */}
          <h2 className="text-lg sm:text-xl font-black text-[var(--text-primary)] tracking-tight">
            {isEndless ? 'پایان خوش شیفت آزاد!' : headlineMap[stars] || headlineMap[0]}
          </h2>

          {/* Unlock Pill OR Endless Record Pill OR Helpful 1-Line Subtitle */}
          <div className="mt-2 flex justify-center">
            {isEndless ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/35 text-sky-400 text-xs font-extrabold">
                <Award size={13} className="shrink-0" />
                <span>
                  رکورد آزاد: {toPersianDigits(summaryData.endlessBestCoins ?? playerProfile?.endlessBestCoins ?? rawCoinsEarned)} سکه •
                  بهترین کمبو: ×{toPersianDigits(summaryData.endlessBestStreak ?? playerProfile?.endlessBestStreak ?? bestCombo)}
                </span>
              </span>
            ) : isPassed && nextNight ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--success-soft)] border border-emerald-500/35 text-[var(--success)] text-xs font-extrabold">
                <Sparkles size={13} className="shrink-0" />
                <span>شب {toPersianDigits(nextNight)} باز شد!</span>
              </span>
            ) : isPassed ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--success-soft)] border border-emerald-500/35 text-[var(--success)] text-xs font-extrabold">
                <CheckCircle2 size={13} className="shrink-0" />
                <span>تبریک! تمام ۳۰ شب و سند مالکیت کافه نیمه‌شب کامل شد!</span>
              </span>
            ) : (
              <p className="text-xs text-[var(--text-secondary)] font-medium leading-relaxed max-w-sm">
                برای باز شدن شب بعد حداقل به ۱ ستاره نیاز دارید؛ از فروشگاه دکور کمک بگیرید!
              </p>
            )}
          </div>
        </section>

        {/* ================================================================
            2. PRIMARY REWARDS ROW + BARISTA LEVEL PROGRESS BAR
           ================================================================ */}
        <section className="flex flex-col gap-2.5">
          <div className="grid grid-cols-2 gap-3">
            {/* Card A: Coins Earned */}
            <div className="ui-panel-inner p-3.5 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-amber-500/35 flex items-center justify-center shrink-0">
                <Coins size={20} className="text-[var(--accent-strong)]" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[var(--text-muted)]">
                  سکه کسب‌شده
                </div>
                <div className="text-xl sm:text-2xl font-black text-[var(--accent-strong)] tabular-nums leading-tight mt-0.5">
                  {rawCoinsEarned > 0 ? `+${formatCoins(animatedCoins)}` : formatCoins(0)}
                </div>
              </div>
            </div>

            {/* Card B: XP Earned */}
            <div className="ui-panel-inner p-3.5 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--info-soft)] border border-blue-500/35 flex items-center justify-center shrink-0">
                <Sparkles size={20} className="text-[var(--info)]" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[var(--text-muted)]">
                  امتیاز تجربه
                </div>
                <div className="text-xl sm:text-2xl font-black text-[var(--info)] tabular-nums leading-tight mt-0.5">
                  {rawXpEarned > 0 ? `+${toPersianDigits(animatedXp)}` : toPersianDigits(0)}
                </div>
              </div>
            </div>
          </div>

          {/* Sleek Slim Barista Level Progress Bar */}
          <div className="ui-panel-inner px-3.5 py-2.5 rounded-xl flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-[var(--text-primary)] min-w-0">
                <Award size={14} className="text-[var(--accent-strong)] shrink-0" />
                <span className="truncate">
                  سطح {toPersianDigits(level)} • {rankTitle}
                </span>
              </span>
              <span className="font-bold text-[var(--text-muted)] tabular-nums shrink-0">
                {isMaxLevel
                  ? 'حداکثر سطح'
                  : `${toPersianDigits(xpInCurrentLevel)} / ${toPersianDigits(xpNeeded)} تا سطح بعد`}
              </span>
            </div>
            <div className="ui-progress !h-2">
              <motion.div
                className="ui-progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${xpProgressPct}%` }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: 'easeOut' }}
              />
            </div>
          </div>
        </section>

        {/* ================================================================
            3. SHIFT MISSION BANNER (Compact 1-Row Status Card)
           ================================================================ */}
        <section
          className={`rounded-xl px-3.5 py-2.5 border flex items-center justify-between gap-2 text-xs ${
            summaryData.missionCompleted
              ? 'border-emerald-500/40 bg-[var(--success-soft)]'
              : 'border-[var(--border-soft)] bg-[var(--surface-elevated)]'
          }`}
        >
          {summaryData.missionCompleted ? (
            <>
              <span className="inline-flex items-center gap-2 font-extrabold text-[var(--success)]">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>مأموریت شب تکمیل شد!</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--surface)]/85 border border-emerald-500/30 text-[var(--success)] text-[10px] font-extrabold shrink-0">
                پاداش ویژه منظور شد
              </span>
            </>
          ) : (
            <span className="inline-flex items-center gap-2 font-bold text-[var(--text-secondary)]">
              <Target size={16} className="text-[var(--text-muted)] shrink-0" />
              <span>مأموریت شب ناتمام ماند</span>
            </span>
          )}
        </section>

        {/* ================================================================
            4. CUSTOMER SERVICE BREAKDOWN (4-Column Vertical Stat Grid)
           ================================================================ */}
        <section className="flex flex-col gap-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
            {serviceBreakdown.map((stat) => (
              <div
                key={stat.label}
                className="ui-panel-inner py-2.5 px-2 rounded-xl text-center flex flex-col items-center justify-center gap-1"
              >
                <div className="inline-flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${stat.dotClass}`} />
                  <span className={`text-lg sm:text-xl font-black tabular-nums leading-none ${stat.valueClass}`}>
                    {toPersianDigits(stat.value)}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[var(--text-muted)] leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {bestCombo > 1 && (
            <div className="flex justify-center pt-0.5">
              <span className="ui-pill text-[11px] font-extrabold text-[var(--accent-strong)]">
                <Sparkles size={12} className="text-[var(--accent)] shrink-0" />
                <span>بهترین کمبو: ×{toPersianDigits(bestCombo)}</span>
              </span>
            </div>
          )}
        </section>

        {/* ================================================================
            5. BALANCED ACTION FOOTER
           ================================================================ */}
        <footer className="pt-4 mt-1 border-t ui-divider w-full">
          <PrimaryButton
            onClick={handlePrimaryShiftAction}
            onMouseEnter={() => playHover()}
            className="w-full !min-h-[48px] !h-12 rounded-xl text-sm font-extrabold shadow-md"
          >
            {isEndless ? (
              <>
                <RotateCcw size={16} className="shrink-0" />
                <span>شروع دوباره شیفت آزاد</span>
              </>
            ) : isFinaleVictory ? (
              <>
                <span>دریافت سند مالکیت کافه</span>
                <ArrowLeft size={17} className="shrink-0" />
              </>
            ) : isPassed && nextNight ? (
              <>
                <span>شروع شب بعد</span>
                <ArrowLeft size={17} className="shrink-0" />
              </>
            ) : (
              <>
                <RotateCcw size={16} className="shrink-0" />
                <span>تکرار شیفت شب</span>
              </>
            )}
          </PrimaryButton>

          <div className="grid grid-cols-2 gap-2.5 mt-2.5">
            <button
              type="button"
              onClick={handleOpenShop}
              onMouseEnter={() => playHover()}
              className="ui-btn ui-btn-secondary !min-h-[44px] h-11 rounded-xl text-xs sm:text-sm font-bold border-[1.5px] border-[var(--border-control)]"
            >
              <ShoppingBag size={15} className="shrink-0 text-[var(--accent-strong)]" />
              <span>فروشگاه دکور</span>
            </button>

            <button
              type="button"
              onClick={handleCloseToLobby}
              onMouseEnter={() => playHover()}
              className="ui-btn ui-btn-secondary !min-h-[44px] h-11 rounded-xl text-xs sm:text-sm font-bold border-[1.5px] border-[var(--border-control)]"
            >
              <Home size={15} className="shrink-0 text-[var(--text-secondary)]" />
              <span>بازگشت به لابی</span>
            </button>
          </div>
        </footer>
      </div>
    </Modal>
  );
}
