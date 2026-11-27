/**
 * TopBar Responsive Context-Aware Header
 * - Lobby (`activeScreen === 'menu'`): Ultra-clean luxury header with Brand, Clickable Barista Profile Pill,
 *   empty central breathing room, and 4 focused controls (Coins, Audio, Theme, Settings).
 * - In-Game (`activeScreen === 'arena'`): Focused HUD with Back/Pause, Codex/Settings, Night/Endless Queue,
 *   Night Event & Mission pills, Combo, Coins, Reputation, and Frozen Pause Dialog.
 */

import React from 'react';
import {
  Coffee,
  Coins,
  Heart,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Music,
  Disc3,
  BookOpen,
  Home,
  Pause,
  Play,
  Target,
  CloudSun,
  CloudRain,
  CloudFog,
  CloudLightning,
  Snowflake,
  Sparkles,
  Award,
  Settings,
  RotateCcw,
  Flag,
  User,
  Infinity as InfinityIcon
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import { useTheme } from '../../context/ThemeContext';
import StatPill from '../ui/StatPill';
import ComboBurst from '../effects/ComboBurst';
import IconButton from '../ui/IconButton';
import PrimaryButton from '../ui/PrimaryButton';
import GhostButton from '../ui/GhostButton';
import { getNightConfig } from '../../data/nightThemes';
import { toPersianDigits } from '../../utils/format';

export default function TopBar() {
  const {
    activeScreen,
    setActiveScreen,
    playerProfile,
    nights,
    activeShift,
    lastServeResult,
    activeModal,
    setActiveModal,
    isGamePaused,
    setIsGamePaused,
    startShift,
    endEndlessShift
  } = useGame();

  const { isMuted, isLoFiActive, toggleMute, toggleLoFi, playClick } = useSound();
  const { isDark, toggleTheme } = useTheme();

  const weatherIcons = {
    clear: CloudSun,
    rain: CloudRain,
    fog: CloudFog,
    thunderstorm: CloudLightning,
    snow: Snowflake,
    starfall: Sparkles
  };

  const activeWeather = activeShift?.weather || 'clear';
  const WeatherIcon = weatherIcons[activeWeather] || CloudSun;

  const isMenu = activeScreen === 'menu';
  const isArena = activeScreen === 'arena';
  const isEndless = Boolean(activeShift?.isEndless || activeShift?.mode === 'endless');
  const unlockedNightNum = playerProfile?.unlockedNight || 1;
  const fallbackNight = getNightConfig(nights, unlockedNightNum);

  const currentCustomerNumber = isEndless
    ? (activeShift?.currentCustomerIndex || 0) + 1
    : Math.min((activeShift?.currentCustomerIndex || 0) + 1, activeShift?.totalCustomers || 1);
  const totalCustomers = activeShift?.totalCustomers || 1;

  const desktopNightBadge = activeShift
    ? isEndless
      ? `شیفت آزاد • ${activeShift.themeLabelFa || 'شبانه'}`
      : `شب ${toPersianDigits(activeShift.nightNumber)} • ${activeShift.themeLabelFa || activeShift.nightTitleFa || ''}`
    : `شب ${toPersianDigits(unlockedNightNum)} • ${fallbackNight?.themeLabelFa || 'غروب ارغوانی'}`;

  const mobileNightCompact = activeShift
    ? isEndless
      ? `آزاد • ${toPersianDigits(currentCustomerNumber)}`
      : `شب ${toPersianDigits(activeShift.nightNumber)} • ${toPersianDigits(currentCustomerNumber)}/${toPersianDigits(totalCustomers)}`
    : `شب ${toPersianDigits(unlockedNightNum)}`;

  const coins = playerProfile?.coins ?? 0;
  const level = playerProfile?.level || 1;
  const rawRep = playerProfile?.reputation ?? 100;
  const clampedRep = Math.max(
    0,
    Math.min(100, Number.isFinite(Number(rawRep)) ? Math.round(Number(rawRep)) : 100)
  );
  const rankTitle = playerProfile?.rankTitle || 'کارآموز کافه';
  const baristaName = playerProfile?.baristaName || 'باریستای نیمه‌شب';
  const currentStreak = lastServeResult?.currentStreak ?? playerProfile?.perfectStreak ?? 0;
  const mission = activeShift?.mission;
  const dailySpecial = activeShift?.dailySpecial;
  const nightEvent = activeShift?.nightEvent;

  // =========================================================================
  // 1. ULTRA-CLEAN MINIMAL HEADER WHEN ON MAIN MENU LOBBY
  // =========================================================================
  if (isMenu) {
    return (
      <header
        className="sticky top-0 z-40 w-full border-b border-[var(--border-divider)] backdrop-blur-md"
        style={{ backgroundColor: 'var(--glass-bg)' }}
      >
        <div className="h-14 w-full max-w-[1600px] mx-auto px-2.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
          {/* RTL Start (Right): Coffee Emblem + Brand + Single Clickable Barista Profile Pill */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center shadow-[0_0_16px_rgba(245,158,11,0.3)] shrink-0">
              <Coffee size={17} strokeWidth={2.4} />
            </div>

            <span className="font-black text-[13px] sm:text-base tracking-tight text-[var(--text-primary)] whitespace-nowrap">
              کافه نیمه‌شب
            </span>

            <button
              type="button"
              onClick={() => {
                playClick();
                setActiveModal('settings');
              }}
              title="ویرایش نام و پروفایل باریستا"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface-elevated)] hover:bg-[var(--surface-hover)] border border-[var(--border-soft)] hover:border-[var(--border-strong)] text-xs font-bold text-[var(--text-secondary)] transition-colors cursor-pointer whitespace-nowrap max-w-[230px]"
            >
              <User size={13} className="text-[var(--accent-strong)] shrink-0" />
              <span className="text-[var(--text-primary)] truncate">{baristaName}</span>
              <span className="text-[var(--text-muted)]">•</span>
              <span className="text-[var(--accent-strong)] tabular-nums shrink-0">
                سطح {toPersianDigits(level)}
              </span>
            </button>
          </div>

          {/* Center: Deliberate Open Breathing Space */}
          <div className="flex-1 min-w-[8px]" />

          {/* RTL End (Left): ONLY 4 Crisp Controls (Coins Pill, Audio, Theme, Settings) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <StatPill
              icon={Coins}
              value={coins}
              suffix={<span className="hidden sm:inline"> سکه</span>}
              variant="gold"
              className="!h-8 sm:!h-9 !px-2.5 sm:!px-3 !text-xs"
            />
            <IconButton
              icon={isMuted ? VolumeX : Volume2}
              size="md"
              active={!isMuted}
              onClick={toggleMute}
              title={isMuted ? 'وصل صدای بازی' : 'قطع صدای بازی'}
              className="!w-8 !h-8 sm:!w-9 sm:!h-9"
            />
            <IconButton
              icon={isDark ? Sun : Moon}
              size="md"
              onClick={() => {
                playClick();
                toggleTheme();
              }}
              title={isDark ? 'تم روشن کافه' : 'تم شبانه کافه'}
              className="!w-8 !h-8 sm:!w-9 sm:!h-9"
            />
            <IconButton
              icon={Settings}
              size="md"
              active={activeModal === 'settings'}
              onClick={() => {
                playClick();
                setActiveModal('settings');
              }}
              title="تنظیمات و پروفایل"
              className="!w-8 !h-8 sm:!w-9 sm:!h-9"
            />
          </div>
        </div>
      </header>
    );
  }

  // =========================================================================
  // 2. FOCUSED IN-GAME ARENA HUD (`activeScreen === 'arena'`)
  // =========================================================================
  return (
    <>
      <header
        className="sticky top-0 z-40 w-full border-b border-[var(--border-divider)] backdrop-blur-md"
        style={{ backgroundColor: 'var(--glass-bg)' }}
      >
        {/* TIER 1: Primary Arena HUD */}
        <div className="h-[52px] md:h-14 w-full max-w-[1440px] mx-auto px-2.5 sm:px-4 flex items-center justify-between gap-1.5 sm:gap-2">
          {/* RTL Start: Home / Back, Quick Audio/Theme, Codex, Settings, Pause */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <IconButton
              icon={Home}
              size="md"
              onClick={() => {
                playClick();
                setIsGamePaused(false);
                setActiveScreen('menu');
              }}
              title="بازگشت به منوی اصلی"
            />

            <span className="hidden lg:inline font-black text-sm tracking-tight text-[var(--text-primary)] whitespace-nowrap pl-1">
              کافه نیمه‌شب
            </span>

            <div className="hidden md:block h-5 w-[1px] bg-[var(--border-divider)] mx-0.5" />

            <div className="flex items-center gap-1">
              <IconButton
                icon={isDark ? Sun : Moon}
                size="md"
                onClick={() => {
                  playClick();
                  toggleTheme();
                }}
                title={isDark ? 'تم روشن کافه روزانه' : 'تم تاریک کافه نیمه‌شب'}
              />
              <IconButton
                icon={isMuted ? VolumeX : Volume2}
                size="md"
                active={!isMuted}
                onClick={toggleMute}
                title={isMuted ? 'وصل صدای بازی' : 'قطع صدای بازی'}
              />
              <IconButton
                icon={isLoFiActive ? Disc3 : Music}
                size="md"
                active={isLoFiActive}
                onClick={() => {
                  playClick();
                  toggleLoFi();
                }}
                title={isLoFiActive ? 'توقف موزیک لو-فای' : 'پخش موزیک لو-فای'}
                className="hidden lg:inline-flex"
              />
              <IconButton
                icon={BookOpen}
                size="md"
                active={activeModal === 'codex'}
                onClick={() => {
                  playClick();
                  setActiveModal('codex');
                }}
                title="کتابچه دستورهای کافه"
                className="hidden md:inline-flex"
              />
              <IconButton
                icon={Settings}
                size="md"
                active={activeModal === 'settings'}
                onClick={() => {
                  playClick();
                  setActiveModal('settings');
                }}
                title="تنظیمات و پروفایل"
              />
              {isArena && (
                <IconButton
                  icon={isGamePaused ? Play : Pause}
                  size="md"
                  active={isGamePaused}
                  onClick={() => {
                    playClick();
                    setIsGamePaused(!isGamePaused);
                  }}
                  title={isGamePaused ? 'ادامه شیفت' : 'توقف موقت (Escape)'}
                />
              )}
            </div>
          </div>

          {/* Center: Night / Endless Pill + Night Event Pill + Endless Exit + Mission */}
          <div className="flex items-center justify-center gap-1.5 min-w-0 flex-1 overflow-hidden">
            <div
              className="hidden sm:flex md:hidden ui-pill px-2 py-1 text-[11px] font-extrabold items-center gap-1 whitespace-nowrap max-w-full min-w-0"
            >
              {isEndless ? (
                <InfinityIcon className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400 shrink-0" />
              ) : (
                <WeatherIcon className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              )}
              <span className="text-[var(--text-primary)] truncate">{mobileNightCompact}</span>
            </div>

            <div
              className={`hidden md:flex ui-pill px-2.5 py-1 text-xs font-bold items-center gap-1.5 whitespace-nowrap max-w-full min-w-0 ${
                isEndless ? 'border-cyan-500/50 bg-cyan-500/12' : ''
              }`}
            >
              {isEndless ? (
                <InfinityIcon className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400 shrink-0" />
              ) : (
                <WeatherIcon className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
              )}
              <span className="text-[var(--text-primary)] truncate lg:hidden">{mobileNightCompact}</span>
              <span className="hidden lg:inline text-[var(--text-primary)]">{desktopNightBadge}</span>
              {activeShift && (
                <>
                  <span className="hidden lg:inline text-[var(--text-muted)]">•</span>
                  <span className="hidden lg:inline text-[var(--accent-strong)] tabular-nums">
                    {isEndless
                      ? `مشتری ${toPersianDigits(currentCustomerNumber)}`
                      : `مشتری ${toPersianDigits(currentCustomerNumber)}/${toPersianDigits(totalCustomers)}`}
                  </span>
                </>
              )}
            </div>

            {isArena && nightEvent && (
              <div
                title={nightEvent.buffSummaryFa}
                aria-label={`رویداد امشب: ${nightEvent.titleFa} — ${nightEvent.buffSummaryFa}`}
                className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-amber-500/45 bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[11px] font-black whitespace-nowrap cursor-help animate-pulse"
              >
                <span>رویداد امشب: {nightEvent.badgeLabelFa}</span>
              </div>
            )}

            {isArena && isEndless && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  endEndlessShift();
                }}
                title="بستن کرکره و پایان شیفت آزاد"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-teal-500/50 bg-teal-500/15 hover:bg-teal-500/25 text-teal-700 dark:text-teal-300 text-[11px] font-black whitespace-nowrap cursor-pointer transition"
              >
                <Flag size={11} className="shrink-0" />
                <span className="hidden sm:inline">بستن کرکره</span>
                <span className="sm:hidden">پایان</span>
              </button>
            )}

            {isArena && !isEndless && mission && (
              <div
                title={mission.titleFa}
                className={`hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold whitespace-nowrap ${
                  mission.completed
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-[var(--success)]'
                    : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-secondary)]'
                }`}
              >
                <Target className={`w-3.5 h-3.5 shrink-0 ${mission.completed ? 'text-[var(--success)]' : 'text-[var(--accent)]'}`} />
                <span>
                  {mission.completed
                    ? 'ماموریت شب کامل شد'
                    : `هدف شب: ${toPersianDigits(mission.current)}/${toPersianDigits(mission.target)}`}
                </span>
              </div>
            )}

            {isArena && dailySpecial && (
              <div
                title={`پیشنهاد ویژه امشب: ${dailySpecial.nameFa} (+۳۰٪ پاداش سکه)`}
                className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-amber-500/40 bg-[var(--accent-soft)] text-[var(--accent-strong)] text-[11px] font-extrabold whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 shrink-0" />
                <span>ویژه: {dailySpecial.nameFa} (+۳۰٪)</span>
              </div>
            )}
          </div>

          {/* RTL End: Coins + Reputation + Desktop Combo & Rank */}
          <div className="flex items-center gap-1.5 shrink-0">
            {isArena && currentStreak >= 2 && (
              <div className="hidden lg:block">
                <ComboBurst streak={currentStreak} />
              </div>
            )}

            <StatPill
              icon={Coins}
              value={coins}
              variant="gold"
              className="!h-9 !px-2.5 !text-xs"
            />

            <StatPill
              icon={Heart}
              value={clampedRep}
              suffix="٪"
              animate={false}
              variant={clampedRep < 30 ? 'danger' : 'success'}
              className="hidden md:flex !h-9 !px-2.5 !text-xs"
            />

            <div
              title={`${baristaName} — درجه باریستا: ${rankTitle}`}
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-soft)] text-[11px] font-bold text-[var(--text-secondary)] whitespace-nowrap"
            >
              <Award className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
              <span>{rankTitle}</span>
            </div>
          </div>
        </div>

        {/* TIER 2 (< 1024px Arena Micro-Bar) */}
        {isArena && (
          <div className="lg:hidden w-full px-2.5 py-1.5 border-t border-[var(--border-divider)] flex flex-wrap items-center justify-between gap-1.5 bg-[var(--surface-elevated)]/40 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="sm:hidden ui-pill !py-0.5 !px-2 text-[10px] font-extrabold">
                {mobileNightCompact}
              </span>
              <StatPill
                icon={Heart}
                value={clampedRep}
                suffix="٪"
                animate={false}
                variant={clampedRep < 30 ? 'danger' : 'success'}
                className="md:hidden !h-7 !px-2 !text-[11px]"
              />
              {currentStreak >= 2 && <ComboBurst streak={currentStreak} />}
            </div>

            {nightEvent && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/45 text-amber-700 dark:text-amber-300 text-[10px] font-extrabold whitespace-nowrap">
                {nightEvent.badgeLabelFa}
              </span>
            )}

            {!isEndless && mission && (
              <div
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-bold whitespace-nowrap ${
                  mission.completed
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-[var(--success)]'
                    : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-secondary)]'
                }`}
              >
                <Target className={`w-3 h-3 shrink-0 ${mission.completed ? 'text-[var(--success)]' : 'text-[var(--accent)]'}`} />
                <span>
                  {mission.completed
                    ? 'ماموریت کامل شد'
                    : `هدف شب: ${toPersianDigits(mission.current)}/${toPersianDigits(mission.target)}`}
                </span>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Full Frozen Shift Pause Modal Overlay */}
      {isGamePaused && isArena && !activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="توقف موقت شیفت"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="ui-card max-w-sm w-full p-6 text-center space-y-4 border-2 border-[var(--border-strong)] shadow-2xl">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent)]/40 text-[var(--accent)] flex items-center justify-center">
              <Pause size={24} />
            </div>
            <div>
              <h2 className="text-lg font-black text-[var(--text-primary)]">شیفت متوقف شد</h2>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                تایمر صبر مشتریان موقتاً متوقف شده است.
              </p>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <PrimaryButton
                className="min-h-[44px]"
                onClick={() => {
                  playClick();
                  setIsGamePaused(false);
                }}
              >
                <Play size={16} />
                <span>ادامه شیفت</span>
              </PrimaryButton>

              <GhostButton
                className="min-h-[44px]"
                onClick={() => {
                  playClick();
                  setActiveModal('settings');
                }}
              >
                <Settings size={16} />
                <span>تنظیمات صدا و نمایش</span>
              </GhostButton>

              {isEndless ? (
                <GhostButton
                  className="min-h-[44px] border-teal-500/45 text-teal-700 dark:text-teal-300"
                  onClick={() => {
                    playClick();
                    endEndlessShift();
                  }}
                >
                  <Flag size={16} />
                  <span>بستن کرکره و پایان شیفت آزاد</span>
                </GhostButton>
              ) : (
                <GhostButton
                  className="min-h-[44px]"
                  onClick={() => {
                    playClick();
                    setIsGamePaused(false);
                    startShift(activeShift?.nightNumber || 1, { skipInterlude: true });
                  }}
                >
                  <RotateCcw size={16} />
                  <span>تکرار شیفت</span>
                </GhostButton>
              )}

              <GhostButton
                className="min-h-[44px]"
                onClick={() => {
                  playClick();
                  setIsGamePaused(false);
                  setActiveScreen('menu');
                }}
              >
                <Home size={16} />
                <span>بازگشت به لابی</span>
              </GhostButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
