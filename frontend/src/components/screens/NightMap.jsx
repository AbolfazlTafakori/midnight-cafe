/**
 * NightMap — 5-Chapter Interactive 30-Night Campaign Map for Midnight Cafe V5.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Modal from '../ui/Modal';
import StarRating from '../ui/StarRating';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import {
  BookOpen,
  CloudSun,
  CloudRain,
  CloudFog,
  Snowflake,
  Sparkles,
  Zap,
  Moon,
  Wind,
  Flame,
  Lock,
  Play,
  Crown,
  Star,
  AlertTriangle,
  Infinity as InfinityIcon
} from 'lucide-react';
import { toPersianDigits } from '../../utils/format';

const THEME_ICONS = {
  twilight_dusk: CloudSun,
  autumn_rain: CloudRain,
  neon_fog: CloudFog,
  thunderstorm: Zap,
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

const MODIFIER_META = {
  hasty: {
    label: 'عجول ⚡',
    className: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/35'
  },
  critic: {
    label: 'منتقد ⭐',
    className: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/35'
  },
  vip: {
    label: 'VIP 👑',
    className: 'bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/35'
  },
  rush_hour: {
    label: 'ساعت پیک 🔥',
    className: 'bg-orange-500/15 text-orange-600 dark:text-orange-300 border-orange-500/35'
  },
  critic_night: {
    label: 'آزمون منتقدان',
    className: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/35'
  }
};

export default function NightMap({ isOpen, onClose }) {
  const { nights, storyData, playerProfile, startShift, startEndlessShift } = useGame();
  const { playClick, playHover } = useSound();

  const unlockedNight = playerProfile?.unlockedNight || 1;
  const nightStars = playerProfile?.nightStars || {};
  const nightList = useMemo(() => Object.values(nights || {}).sort((a, b) => a.id - b.id), [nights]);
  const chapters = storyData?.chapters || [];

  const currentChapterNumber = Math.min(5, Math.max(1, Math.ceil(unlockedNight / 6)));
  const [selectedChapter, setSelectedChapter] = useState(currentChapterNumber);

  useEffect(() => {
    if (isOpen) {
      setSelectedChapter(Math.min(5, Math.max(1, Math.ceil(unlockedNight / 6))));
    }
  }, [isOpen, unlockedNight]);

  const totalStarsEarned = useMemo(
    () => nightList.reduce((acc, n) => acc + (nightStars[String(n.id)] || 0), 0),
    [nightList, nightStars]
  );
  const maxCampaignStars = Math.max(90, nightList.length * 3);

  const chapterNights = useMemo(
    () => nightList.filter((n) => (n.chapter || Math.ceil(n.id / 6)) === selectedChapter),
    [nightList, selectedChapter]
  );

  const activeChapterInfo =
    chapters.find((c) => c.chapterNumber === selectedChapter) || {
      chapterNumber: selectedChapter,
      titleFa: `فصل ${toPersianDigits(selectedChapter)}`,
      summaryFa: ''
    };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="نقشه کمپین ۵ فصلی (۳۰ شب)"
      subtitle="با کسب حداقل ۱ ستاره در هر شب، شب بعدی و فصل‌های تازه داستان باز می‌شوند."
      maxWidth="max-w-5xl"
    >
      {/* 1. Overall Campaign Stars Strip + Endless Cozy Shift Launcher */}
      <div className="mb-3.5 p-3 rounded-2xl ui-panel-inner flex flex-wrap items-center justify-between gap-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 font-extrabold text-[var(--text-primary)]">
            <Star size={15} className="fill-amber-400 text-amber-400 shrink-0" />
            <span>
              ستاره‌های کل کمپین: {toPersianDigits(totalStarsEarned)} از {toPersianDigits(maxCampaignStars)}
            </span>
          </div>
          <span className="ui-pill text-[11px] font-bold">
            مرحله باز شده: شب {toPersianDigits(unlockedNight)} از ۳۰
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            playClick();
            onClose();
            startEndlessShift();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/45 text-sky-600 dark:text-sky-400 text-[11px] font-black transition-all shrink-0"
        >
          <InfinityIcon size={14} className="shrink-0" />
          <span>ورود به شیفت آزاد (بی‌نهایت)</span>
        </button>
      </div>

      {/* 2. 5-Chapter Tabs Grid (Never clips on desktop or mobile) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-3.5">
        {[1, 2, 3, 4, 5].map((chNum) => {
          const chMeta = chapters.find((c) => c.chapterNumber === chNum);
          const chNights = nightList.filter((n) => (n.chapter || Math.ceil(n.id / 6)) === chNum);
          const chStars = chNights.reduce((acc, n) => acc + (nightStars[String(n.id)] || 0), 0);
          const chMaxStars = chNights.length * 3 || 18;
          const isUnlockedChapter = unlockedNight >= (chNum - 1) * 6 + 1;
          const isActive = selectedChapter === chNum;

          return (
            <button
              key={chNum}
              type="button"
              onClick={() => {
                playClick();
                setSelectedChapter(chNum);
              }}
              className={`ui-btn w-full min-h-[42px] px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-extrabold flex items-center justify-between gap-1.5 transition-all ${
                isActive
                  ? 'ui-btn-selected'
                  : isUnlockedChapter
                    ? 'bg-[var(--surface-elevated)] border-[var(--border-control)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    : 'bg-[var(--surface)] border-[var(--border-soft)] text-[var(--text-muted)] opacity-75'
              }`}
            >
              {!isUnlockedChapter && <Lock size={12} className="shrink-0" />}
              <span>{chMeta?.shortTitleFa ? `فصل ${toPersianDigits(chNum)}: ${chMeta.shortTitleFa}` : `فصل ${toPersianDigits(chNum)}`}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-black/15 dark:bg-white/10 tabular-nums">
                {toPersianDigits(chStars)}/{toPersianDigits(chMaxStars)}★
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Active Chapter Story Summary Card */}
      {activeChapterInfo.summaryFa && (
        <div className="mb-4 p-3 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-soft)] flex items-start gap-2.5 text-xs text-right">
          <BookOpen size={16} className="text-[var(--accent)] shrink-0 mt-0.5" />
          <div>
            <div className="font-extrabold text-[var(--text-primary)]">{activeChapterInfo.titleFa}</div>
            <p className="text-[var(--text-secondary)] mt-0.5 leading-relaxed">
              {activeChapterInfo.summaryFa}
            </p>
          </div>
        </div>
      )}

      {/* 4. Selected Chapter's 6 Nights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 px-0.5">
        {chapterNights.map((n) => {
          const isUnlocked = n.id <= unlockedNight;
          const isCurrentActive = n.id === unlockedNight;
          const stars = nightStars[String(n.id)] || 0;
          const WeatherIcon = THEME_ICONS[n.theme] || CloudSun;
          const modifiers = n.modifiers || [];

          return (
            <motion.div
              key={n.id}
              whileHover={isUnlocked ? { scale: 1.015, y: -2 } : {}}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between relative overflow-hidden ${
                isCurrentActive
                  ? 'bg-gradient-to-b from-[var(--surface-elevated)] to-[var(--surface)] border-amber-500 shadow-[0_0_24px_rgba(245,158,11,0.22)]'
                  : isUnlocked
                    ? 'bg-[var(--surface-elevated)] border-[var(--border-strong)] hover:border-amber-500/60 shadow-md'
                    : 'bg-[var(--surface)] border-[var(--border-soft)] opacity-60'
              }`}
            >
              {isCurrentActive && (
                <div className="absolute top-0 left-0 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[10px] px-3 py-0.5 rounded-br-xl shadow-sm">
                  مرحله جاری
                </div>
              )}

              <div>
                <div className="flex items-start justify-between gap-2 mb-2 pt-1">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center border shadow-inner shrink-0 ${
                        isCurrentActive
                          ? 'bg-amber-500 text-slate-950 border-amber-300'
                          : isUnlocked
                            ? 'bg-[var(--surface)] border-[var(--border-strong)] text-amber-500 dark:text-amber-400'
                            : 'bg-[var(--surface)] border-[var(--border-soft)] text-[var(--text-muted)]'
                      }`}
                    >
                      {isUnlocked ? toPersianDigits(n.id) : <Lock className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-black text-sm text-[var(--text-primary)] truncate">
                        شب {toPersianDigits(n.id)}: {n.titleFa}
                      </h4>
                      <span className="text-[11px] text-[var(--text-muted)] font-medium line-clamp-2 leading-snug">
                        {n.subtitleFa}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Weather + Stats Badges */}
                <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)] my-2.5">
                  <span className="px-2 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border-soft)] inline-flex items-center gap-1">
                    <WeatherIcon className="w-3 h-3 text-[var(--accent)] shrink-0" />
                    <span>{n.themeLabelFa || WEATHER_LABELS[n.weather] || n.weather}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border-soft)]">
                    {toPersianDigits(n.customerCount)} مشتری
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border-soft)]">
                    {toPersianDigits(n.patienceSeconds)} ثانیه
                  </span>
                  {n.coinBonusPercent > 0 && (
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-[var(--success)] border border-emerald-500/30 font-bold">
                      +{toPersianDigits(n.coinBonusPercent)}٪ درآمد
                    </span>
                  )}
                  {modifiers.map((mod) => {
                    const meta = MODIFIER_META[mod];
                    if (!meta) return null;
                    return (
                      <span
                        key={mod}
                        className={`px-2 py-0.5 rounded-lg border font-extrabold ${meta.className}`}
                      >
                        {meta.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2.5 border-t border-[var(--border-divider)] flex items-center justify-between gap-2">
                <StarRating stars={stars} size="sm" />

                {isUnlocked ? (
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      onClose();
                      startShift(n.id);
                    }}
                    onMouseEnter={() => playHover()}
                    className={`ui-btn min-h-[42px] py-1.5 px-3.5 text-xs font-black rounded-xl flex items-center gap-1.5 ${
                      isCurrentActive ? 'ui-btn-primary' : 'ui-btn-secondary'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>شروع</span>
                  </button>
                ) : (
                  <span className="text-xs font-bold text-[var(--text-muted)] flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" />
                    <span>قفل</span>
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Modal>
  );
}
