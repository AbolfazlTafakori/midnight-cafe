/**
 * MainMenu — Full-Bleed Cinematic Title Screen & Living 2.5D Cafe Lobby
 * Desktop/iPad Landscape (`>= 1024px`): Full-viewport living cafe vista (steaming foreground cup,
 * wide layered skyline window, equipped props, subtle light cones & directional frosted scrim) +
 * floating right-aligned editorial Menu Dock.
 * Mobile/Tablet Portrait (`< 1024px`): Panoramic top hero cafe scene banner + crisp dock below.
 */

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Play,
  Map,
  ShoppingBag,
  Users,
  BookOpen,
  BookMarked,
  Trophy,
  Film,
  Infinity as InfinityIcon
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import CafeWindow from '../scene/CafeWindow';
import CounterLayer from '../scene/CounterLayer';
import Cup from '../drink/Cup';
import ProgressBar from '../ui/ProgressBar';
import {
  EspressoProProp,
  MatchaWhiskProp,
  CozyJazzProp,
  CrystalIceMakerProp,
  PersianSamovarProp,
  HangingPlantsProp,
  VipChandelierProp,
  NeonSignProp,
  FairyWindowLightsProp
} from '../scene/props';
import { getNightConfig } from '../../data/nightThemes';
import { toPersianDigits } from '../../utils/format';

function LobbyPendantLamp({ delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      animate={prefersReducedMotion ? { rotate: 0 } : { rotate: [-1.1, 1.1, -1.1] }}
      transition={{ duration: 6.8, delay, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: 'top center' }}
      className="w-20 h-16 pointer-events-none select-none flex flex-col items-center relative"
    >
      <svg viewBox="0 0 100 84" className="w-full h-full overflow-visible" aria-hidden="true">
        <line x1="50" y1="0" x2="50" y2="28" stroke="#1E293B" strokeWidth="3" />
        <path d="M26 44 Q50 22 74 44 Z" fill="#292524" stroke="#D97706" strokeWidth="1.6" />
        <circle cx="50" cy="46" r="7" fill="#FEF08A" />
        <circle cx="50" cy="46" r="24" fill="#FBBF24" opacity="0.22" />
      </svg>
    </motion.div>
  );
}

export default function MainMenu() {
  const {
    playerProfile,
    nights,
    recipes,
    upgrades,
    storyData,
    achievements = [],
    startShift,
    startEndlessShift,
    setActiveScreen,
    setActiveModal
  } = useGame();

  const { playClick, playHover } = useSound();

  const unlockedNight = playerProfile?.unlockedNight || 1;
  const unlockedUpgrades = playerProfile?.unlockedUpgrades || [];
  const activeUpgrades = playerProfile?.equippedUpgrades ?? unlockedUpgrades;
  const level = playerProfile?.level || 1;
  const rep = Math.max(0, Math.min(100, Math.round(Number(playerProfile?.reputation ?? 100))));

  const hasNeon = activeUpgrades.includes('neon_sign');
  const hasChandelier = activeUpgrades.includes('vip_chandelier');
  const hasPlants = activeUpgrades.includes('hanging_plants');
  const hasFairyLights = activeUpgrades.includes('fairy_window_lights');
  const hasEspresso = activeUpgrades.includes('espresso_pro');
  const hasMatchaWhisk = activeUpgrades.includes('matcha_whisk');
  const hasJazz = activeUpgrades.includes('cozy_jazz');
  const hasIceMaker = activeUpgrades.includes('crystal_ice_maker');
  const hasSamovar = activeUpgrades.includes('persian_samovar');
  const hasGoldenCup = activeUpgrades.includes('golden_cup');

  const currentNightObj = getNightConfig(nights, unlockedNight);
  const currentWeather =
    currentNightObj?.weather ||
    (unlockedNight >= 11
      ? 'starfall'
      : unlockedNight >= 9
        ? 'snow'
        : unlockedNight >= 6
          ? 'thunderstorm'
          : unlockedNight >= 3
            ? 'fog'
            : unlockedNight >= 2
              ? 'rain'
              : 'clear');
  const currentTheme = currentNightObj?.theme || null;
  const currentThemeLabel = currentNightObj?.themeLabelFa || 'غروب ارغوانی';

  // Story chapter & milestone progression
  const currentChapterNum = Math.min(5, Math.max(1, Math.ceil(unlockedNight / 6)));
  const currentChapter = storyData?.chapters?.find((c) => c.chapterNumber === currentChapterNum);
  const lifeMilestones = storyData?.lifeMilestones || [];
  const claimedMilestones = playerProfile?.lifeMilestonesClaimed || [];
  const lifetimeCoins = playerProfile?.totalLifetimeCoins ?? playerProfile?.coins ?? 0;
  const nextLifeMilestone =
    lifeMilestones.find((m) => !claimedMilestones.includes(m.id)) ||
    lifeMilestones[lifeMilestones.length - 1];
  const milestoneTargetCoins = Math.max(1, nextLifeMilestone?.targetCoins || 300);
  const milestoneCoinProgress = Math.min(lifetimeCoins, milestoneTargetCoins);

  const totalUpgradesCount = Object.keys(upgrades || {}).length || 10;
  const totalRecipesCount = Object.keys(recipes || {}).length || 28;
  const metCharactersCount = Array.isArray(playerProfile?.metCharacters)
    ? playerProfile.metCharacters.length
    : 0;
  const unlockedAchCount = Array.isArray(playerProfile?.unlockedAchievements)
    ? playerProfile.unlockedAchievements.length
    : 0;
  const totalAchCount = achievements?.length || 18;
  const endlessBestCoins = playerProfile?.endlessBestCoins || 0;

  const hubCards = [
    {
      id: 'shop',
      title: 'فروشگاه دکور',
      subtitle: `${toPersianDigits(unlockedUpgrades.length)}/${toPersianDigits(totalUpgradesCount)} ارتقا`,
      icon: ShoppingBag,
      iconBg: 'bg-rose-500/15 border-rose-500/35 text-rose-600 dark:text-rose-400',
      hoverBorder: 'hover:border-rose-500/50'
    },
    {
      id: 'album',
      title: 'آلبوم مهمان‌ها',
      subtitle: `${toPersianDigits(metCharactersCount)}/۵۰ شخصیت`,
      icon: Users,
      iconBg: 'bg-sky-500/15 border-sky-500/35 text-sky-700 dark:text-sky-400',
      hoverBorder: 'hover:border-sky-500/50'
    },
    {
      id: 'codex',
      title: 'دفترچه دستورات',
      subtitle: `${toPersianDigits(totalRecipesCount)} نوشیدنی`,
      icon: BookOpen,
      iconBg: 'bg-emerald-500/15 border-emerald-500/35 text-emerald-700 dark:text-emerald-400',
      hoverBorder: 'hover:border-emerald-500/50'
    },
    {
      id: 'diary',
      title: 'خاطرات و داستان',
      subtitle: `فصل ${toPersianDigits(currentChapterNum)} • داستان`,
      icon: BookMarked,
      iconBg: 'bg-amber-500/15 border-amber-500/35 text-amber-700 dark:text-amber-400',
      hoverBorder: 'hover:border-amber-500/50'
    }
  ];

  return (
    <section className="w-full min-h-[calc(100dvh-56px)] relative overflow-hidden flex flex-col lg:flex-row lg:items-center lg:justify-start lg:px-8 xl:px-14 lg:py-6">
      {/* ===================================================================
          A. DESKTOP FULL-BLEED WIDESCREEN LIVING CAFE SCENE (`>= 1024px`)
         =================================================================== */}
      <div
        className="hidden lg:block absolute inset-0 z-0 pointer-events-none select-none overflow-hidden"
        style={{ backgroundColor: 'var(--counter)' }}
      >
        {/* Warm Dark-Wood Left Framing Pillar */}
        <div
          className="absolute left-0 inset-y-0 w-[13%] z-0 border-r-2 border-[#231208]"
          style={{
            background: 'linear-gradient(180deg, #3A1F12 0%, #2B160C 60%, #1F0F08 100%)',
            boxShadow: 'inset -8px 0 22px rgba(0, 0, 0, 0.38)'
          }}
        />

        {/* Panoramic Street-Facing Window Opening Across Open Vista */}
        <div className="absolute left-[13%] right-0 top-[20px] bottom-[44px] z-0 overflow-hidden border-l-[6px] border-t-[6px] border-[#3F2415] shadow-inner">
          <CafeWindow
            theme={currentTheme}
            weather={currentWeather}
            panes={4}
            hasNeon={false}
            className="w-full h-full border-0 rounded-none"
          />
        </div>

        {/* Continuous Ceiling Beam + Open Left-Center Lighting Cones & Props */}
        <div className="absolute top-0 inset-x-0 h-[110px] z-10 pointer-events-none">
          <div
            className="w-full h-5 border-b-2 border-[#1A0D06] shadow-md relative z-20"
            style={{ background: 'linear-gradient(180deg, #2D180D 0%, #442515 100%)' }}
          />

          {/* Fairy Window Lights Across Open Left-Center Bay */}
          {hasFairyLights && (
            <div className="absolute top-2 left-[14%] right-[36%] z-10">
              <FairyWindowLightsProp compact className="w-full h-auto max-h-[56px]" />
            </div>
          )}

          {/* Far-Left Hanging Plant Clear of Shelves */}
          {hasPlants && (
            <div className="absolute top-1 left-[2%] w-14 z-20">
              <HangingPlantsProp compact className="w-full h-auto drop-shadow-md" />
            </div>
          )}

          {/* Pendant Lamps & Optional VIP Chandelier Positioned Over Open Vista */}
          <div className="absolute top-0 left-[22%] -translate-x-1/2 z-20 flex flex-col items-center">
            {hasChandelier ? (
              <VipChandelierProp compact className="w-24 h-auto drop-shadow-md" />
            ) : (
              <LobbyPendantLamp delay={0} />
            )}
          </div>

          <div className="absolute top-0 left-[44%] -translate-x-1/2 z-20 flex flex-col items-center">
            {hasChandelier ? (
              <VipChandelierProp compact className="w-24 h-auto drop-shadow-md" />
            ) : (
              <LobbyPendantLamp delay={1.1} />
            )}
          </div>

          {/* Neon Plaque Centered in Open Left-Center Window */}
          {hasNeon && (
            <div className="absolute top-2.5 left-[33%] -translate-x-1/2 w-[170px] z-20">
              <NeonSignProp compact className="w-full h-auto drop-shadow-lg" />
            </div>
          )}
        </div>

        {/* Soft Radial Warm Pendant Light Cone Over Counter & Foreground Cup */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 36% 62% at 29% 56%, rgba(251, 191, 36, 0.14) 0%, rgba(245, 158, 11, 0.05) 45%, transparent 78%)'
          }}
        />

        {/* Back-Bar Floating Wall Shelf (`left: 1.5%`, clear of dock) */}
        <div className="absolute left-[1.4%] w-[10.8%] top-[23%] z-20 flex flex-col items-center">
          <div className="w-full flex items-end justify-center gap-1 min-h-[78px] px-1">
            {hasSamovar && (
              <div className="w-[74px] -mb-1">
                <PersianSamovarProp compact className="w-full h-auto drop-shadow-md" />
              </div>
            )}
            {hasIceMaker && (
              <div className="w-[74px] -mb-1">
                <CrystalIceMakerProp compact className="w-full h-auto drop-shadow-md" />
              </div>
            )}
            {hasMatchaWhisk && !hasIceMaker && (
              <div className="w-[82px] -mb-1">
                <MatchaWhiskProp compact className="w-full h-auto drop-shadow-md" />
              </div>
            )}
            {!hasSamovar && !hasIceMaker && !hasMatchaWhisk && (
              <svg viewBox="0 0 110 54" className="w-[92px] h-auto -mb-0.5 opacity-85" aria-hidden="true">
                <rect x="16" y="14" width="26" height="36" rx="4" fill="#292524" stroke="#57534E" strokeWidth="1.4" />
                <rect x="18" y="22" width="22" height="12" rx="2" fill="#D97706" opacity="0.85" />
                <path d="M56 50 L60 28 L78 28 L82 50 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
                <path d="M84 50 L87 34 L101 34 L104 50 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />
              </svg>
            )}
          </div>
          <div
            className="w-full h-2.5 rounded-sm border border-[#1B0D05] shadow-md"
            style={{ background: 'linear-gradient(180deg, #5B311B 0%, #3B1E0F 100%)' }}
          />
        </div>

        {/* Lower Countertop Open Left-Center Props & Cozy Steaming Coffee Cup */}
        <div className="absolute bottom-[42px] left-0 right-[42%] z-20 flex items-end justify-between px-6 xl:px-10">
          {/* Far-Left Vinyl Gramophone or Cozy Stack */}
          <div className="w-[128px] xl:w-[148px] flex flex-col items-center">
            {hasJazz ? (
              <CozyJazzProp compact className="w-full h-auto max-h-[138px] drop-shadow-lg" />
            ) : (
              <svg viewBox="0 0 110 92" className="w-[115px] h-auto drop-shadow-md" aria-hidden="true">
                <rect x="12" y="76" width="32" height="6" rx="2" fill="#B45309" />
                <rect x="13" y="70" width="32" height="6" rx="2" fill="#D97706" />
                <rect x="12" y="64" width="32" height="6" rx="2" fill="#B45309" />
                <rect x="54" y="42" width="36" height="40" rx="5" fill="rgba(226,232,240,0.22)" stroke="#94A3B8" strokeWidth="1.6" />
                <rect x="57" y="56" width="30" height="23" rx="3" fill="#451A03" opacity="0.9" />
                <rect x="52" y="36" width="40" height="7" rx="2" fill="#92400E" />
              </svg>
            )}
          </div>

          {/* Center-Left Foreground Focus: Steaming Signature Latte Cup on Warm Counter */}
          <div className="relative flex flex-col items-center">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(245, 158, 11, 0.22) 0%, transparent 70%)'
              }}
            />
            <div className="w-[104px] h-[104px] xl:w-[116px] xl:h-[116px] relative z-10">
              <Cup
                base="espresso"
                addIns={['steamed_milk']}
                topping="milk_foam"
                hasGoldenCup={hasGoldenCup}
              />
            </div>
          </div>

          {/* Inner-Left Espresso Machine */}
          <div className="w-[132px] xl:w-[154px] flex flex-col items-center">
            {hasEspresso ? (
              <EspressoProProp compact className="w-full h-auto max-h-[138px] drop-shadow-lg" />
            ) : (
              <svg viewBox="0 0 110 105" className="w-[116px] h-auto drop-shadow-md" aria-hidden="true">
                <rect x="6" y="12" width="54" height="86" rx="6" fill="#1C1917" stroke="#44403C" strokeWidth="2" />
                <rect x="11" y="17" width="44" height="15" rx="2.5" fill="#292524" />
                <circle cx="46" cy="24" r="2.8" fill="#EF4444" />
                <path d="M16 60 L50 60 L54 90 Q33 94 12 90 Z" fill="rgba(226,232,240,0.22)" stroke="#94A3B8" strokeWidth="1.5" />
                <path d="M14 75 L52 75 L54 90 Q33 94 12 90 Z" fill="#451A03" opacity="0.92" />
                <path d="M68 96 L100 96 L94 64 L74 64 Z" fill="#27272A" stroke="#52525B" strokeWidth="1.5" />
                <path d="M97 86 Q110 74 106 60" fill="none" stroke="#52525B" strokeWidth="3" strokeLinecap="round" />
                <rect x="76" y="59" width="16" height="5" rx="2" fill="#18181B" />
              </svg>
            )}
          </div>
        </div>

        {/* Full-Width Warm Oak Counter Slab */}
        <CounterLayer className="!h-[44px]" />

        {/* Directional Smooth Frosted Scrim Gradient on Right Side (Behind Menu Dock) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(to left, var(--menu-scrim-strong) 0%, var(--menu-scrim-mid) 38%, transparent 72%)'
          }}
        />

        {/* Subtle Floating Cafe Status Pill (Anchored Cleanly Along Bottom-Left Counter Apron) */}
        <div className="absolute bottom-2 left-6 xl:left-10 z-30">
          <div className="px-4 py-1 rounded-full ui-scrim border border-[var(--border-soft)] shadow-lg flex items-center gap-2 whitespace-nowrap">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="text-xs font-black text-[var(--text-primary)] tabular-nums">
              کافه باز است • شب {toPersianDigits(unlockedNight)} ({currentThemeLabel})
            </span>
          </div>
        </div>
      </div>

      {/* ===================================================================
          B. MOBILE & TABLET PORTRAIT TOP HERO BANNER (`< 1024px`)
         =================================================================== */}
      <div
        className="lg:hidden h-[220px] sm:h-[260px] w-full relative overflow-hidden rounded-b-3xl border-b border-[var(--border-strong)] shadow-xl shrink-0"
        style={{ backgroundColor: 'var(--counter)' }}
      >
        <CafeWindow
          theme={currentTheme}
          weather={currentWeather}
          panes={3}
          hasNeon={hasNeon}
          className="w-full h-full border-0 rounded-none"
        />

        {hasFairyLights && (
          <div className="absolute top-1.5 inset-x-[10%] z-10 pointer-events-none">
            <FairyWindowLightsProp compact className="w-full h-auto max-h-[44px]" />
          </div>
        )}

        <div className="absolute bottom-[34px] left-5 sm:left-8 z-20 pointer-events-none">
          <div className="w-[74px] h-[74px] sm:w-[86px] sm:h-[86px]">
            <Cup
              base="espresso"
              addIns={['steamed_milk']}
              topping="milk_foam"
              hasGoldenCup={hasGoldenCup}
            />
          </div>
        </div>

        <CounterLayer />

        <div className="absolute bottom-[48px] right-4 z-30 pointer-events-none">
          <div className="px-3 py-1 rounded-full ui-scrim border border-[var(--border-soft)] shadow-md flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="text-[11px] font-black text-[var(--text-primary)] tabular-nums">
              کافه باز است • شب {toPersianDigits(unlockedNight)} ({currentThemeLabel})
            </span>
          </div>
        </div>
      </div>

      {/* ===================================================================
          C. FLOATING EDITORIAL GAME MENU DOCK (Right-Side Desktop / Card Below Banner on Mobile)
         =================================================================== */}
      <div className="relative z-20 w-full max-w-[480px] mx-auto -mt-5 px-3 pb-8 sm:px-4 lg:mt-0 lg:mx-0 lg:px-0 lg:pb-0 lg:w-[430px] xl:w-[460px]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full p-5 sm:p-6 rounded-3xl backdrop-blur-xl shadow-2xl text-right"
          style={{
            backgroundColor: 'var(--menu-dock-bg)',
            border: '1.5px solid var(--menu-dock-border)'
          }}
        >
          {/* 1. Expressive Game Title + Story Chapter Progress Card */}
          <div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--accent-strong)] drop-shadow-sm">
              کافه نیمه‌شب
            </h1>
            <p className="text-[13px] sm:text-sm font-semibold text-[var(--text-secondary)] mt-1">
              قصه‌ی یک کیوسک کوچک در خیابان‌های بارانی
            </p>

            <div className="ui-panel-inner p-3.5 rounded-2xl mt-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-extrabold text-[var(--text-primary)] truncate">
                  {currentChapter?.titleFa || `فصل ${toPersianDigits(currentChapterNum)}`}
                </span>
                <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-extrabold tabular-nums">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300">
                    اعتبار {toPersianDigits(rep)}٪
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[var(--accent-soft)] border border-amber-500/35 text-[var(--accent-strong)]">
                    سطح {toPersianDigits(level)}
                  </span>
                </div>
              </div>

              <ProgressBar
                value={milestoneCoinProgress}
                max={milestoneTargetCoins}
                color="linear-gradient(90deg, #F59E0B, #10B981)"
                height="h-2"
              />

              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--text-muted)] tabular-nums">
                <span className="truncate">
                  {nextLifeMilestone
                    ? `هدف بعدی: ${nextLifeMilestone.titleFa}`
                    : `پیشرفت تا شب ${toPersianDigits(unlockedNight)} از ۳۰`}
                </span>
                <span className="shrink-0">
                  {toPersianDigits(lifetimeCoins)} از {toPersianDigits(milestoneTargetCoins)} سکه
                </span>
              </div>
            </div>
          </div>

          {/* 2. Primary Play Hierarchy (Hero CTA + Map & Endless Secondary Row) */}
          <div className="mt-5 space-y-2.5">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => {
                playClick();
                startShift(unlockedNight);
              }}
              onMouseEnter={() => playHover()}
              className="w-full h-14 rounded-2xl font-black text-base text-[#140E05] flex items-center justify-center gap-2.5 shadow-[0_8px_28px_rgba(245,158,11,0.38)] hover:shadow-[0_12px_34px_rgba(245,158,11,0.52)] transition-shadow cursor-pointer px-4"
              style={{
                background: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 55%, #D97706 100%)',
                border: '1.5px solid #FDE68A'
              }}
            >
              <Play size={19} className="fill-current shrink-0" />
              <span>ادامه داستان — شروع شب {toPersianDigits(unlockedNight)}</span>
            </motion.button>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setActiveModal('nightMap');
                }}
                onMouseEnter={() => playHover()}
                className="ui-btn ui-btn-secondary min-h-[54px] !p-2.5 sm:!p-3 rounded-2xl flex items-center justify-start gap-2 sm:gap-2.5 text-right border-[1.5px] border-[var(--border-control)] hover:border-amber-500/50"
              >
                <span className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Map size={15} />
                </span>
                <span className="min-w-0 flex flex-col">
                  <span className="text-xs sm:text-[13px] font-extrabold text-[var(--text-primary)] leading-tight">
                    نقشه ۳۰ شب
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--text-muted)] tabular-nums mt-0.5">
                    شب {toPersianDigits(unlockedNight)} از ۳۰
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playClick();
                  startEndlessShift();
                }}
                onMouseEnter={() => playHover()}
                className="ui-btn ui-btn-secondary min-h-[54px] !p-2.5 sm:!p-3 rounded-2xl flex items-center justify-start gap-2 sm:gap-2.5 text-right border-[1.5px] border-sky-500/40 hover:border-sky-500/65"
              >
                <span className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-500/35 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <InfinityIcon size={16} />
                </span>
                <span className="min-w-0 flex flex-col">
                  <span className="text-xs sm:text-[13px] font-extrabold text-[var(--text-primary)] leading-tight">
                    شیفت آزاد شبانه
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--text-muted)] tabular-nums mt-0.5">
                    {endlessBestCoins > 0
                      ? `رکورد: ${toPersianDigits(endlessBestCoins)} سکه`
                      : 'آرامش بی‌نهایت'}
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* 3. Clean 4-Card Cafe Hub */}
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5 mt-4">
            {hubCards.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playClick();
                    setActiveModal(item.id);
                  }}
                  onMouseEnter={() => playHover()}
                  className={`ui-btn !p-2.5 sm:!p-3.5 rounded-2xl min-h-[64px] flex items-center justify-start gap-2 sm:gap-3 text-right border-[1.5px] border-[var(--border-soft)] ${item.hoverBorder}`}
                >
                  <span
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center shrink-0 ${item.iconBg}`}
                  >
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0 flex flex-col">
                    <span className="text-xs sm:text-[13px] font-extrabold text-[var(--text-primary)] leading-tight">
                      {item.title}
                    </span>
                    <span className="text-[11px] sm:text-xs font-semibold text-[var(--text-muted)] tabular-nums mt-0.5">
                      {item.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* 4. Minimal Footer Strip inside Dock */}
          <div className="mt-4 pt-3 border-t ui-divider flex items-center justify-between gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                playClick();
                setActiveModal('achievements');
              }}
              onMouseEnter={() => playHover()}
              className="inline-flex items-center gap-1.5 py-1.5 px-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent-strong)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer tabular-nums"
            >
              <Trophy size={15} className="text-amber-600 dark:text-amber-400 shrink-0" />
              <span>
                تالار افتخارات ({toPersianDigits(unlockedAchCount)}/{toPersianDigits(totalAchCount)})
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                setActiveScreen('intro');
              }}
              onMouseEnter={() => playHover()}
              className="inline-flex items-center gap-1.5 py-1.5 px-2 rounded-xl text-[var(--text-secondary)] hover:text-sky-700 dark:hover:text-sky-300 hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
            >
              <Film size={15} className="text-sky-600 dark:text-sky-400 shrink-0" />
              <span>پخش داستان ورود</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
