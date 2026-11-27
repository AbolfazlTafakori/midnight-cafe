/**
 * SplashScreen — Cinema-Grade 2D Motion-Graphics Loading & Welcome Stage
 * Features real `/api/profile` sync (`0% -> 85% -> 100%`), offline error retry UI,
 * Dark & Light theme parity, GPU-accelerated particles, custom animated SVG arch+cup,
 * Web Audio unlock on entry, and smooth exit transition.
 */

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Moon, RotateCcw, Sun, WifiOff } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { useTheme } from '../../context/ThemeContext';
import PrimaryButton from '../ui/PrimaryButton';
import { soundEngine } from '../../utils/soundEngine';
import { toPersianDigits } from '../../utils/format';

const STATUS_MESSAGES = [
  { maxProgress: 35, text: 'در حال روشن کردن چراغ‌های کافه...' },
  { maxProgress: 70, text: 'آماده‌سازی دستگاه اسپرسو و چیدن فنجان‌ها...' },
  { maxProgress: 100, text: 'باز کردن درِ کافه برای مهمان‌های نیمه‌شب...' }
];

function getStatusMessage(progress) {
  if (progress >= 100) return 'کافه نیمه‌شب آماده است!';
  const match = STATUS_MESSAGES.find((item) => progress < item.maxProgress);
  return match ? match.text : 'کافه نیمه‌شب آماده است!';
}

export default function SplashScreen() {
  const { isLoading, error, playerProfile, setActiveScreen, refreshProfile } = useGame();
  const { isDark, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const archClipId = `splash-arch-${rawId}`;
  const cupClipId = `splash-cup-${rawId}`;
  const skyGradId = `splash-sky-${rawId}`;
  const cupFillId = `splash-espresso-${rawId}`;

  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const introStartRef = useRef(null);
  const glideStartRef = useRef(null);
  const glideFromRef = useRef(0);
  const isEnteringRef = useRef(false);

  const isBootReady = !isLoading && !error && Boolean(playerProfile);
  const hasBootError = !isLoading && Boolean(error);

  const particles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, idx) => ({
        id: idx,
        size: 3 + (idx % 3) * 1.5,
        left: `${6 + ((idx * 17) % 88)}%`,
        top: `${8 + ((idx * 23) % 82)}%`,
        duration: 4.5 + (idx % 4) * 1.4,
        delay: idx * 0.25,
        driftX: idx % 2 === 0 ? 10 : -10,
        driftY: -18 - (idx % 3) * 8
      })),
    []
  );

  // Sync progress cleanly to actual `/api/profile` loading status (0% -> 85% -> 100%)
  useEffect(() => {
    if (hasBootError) return;

    if (prefersReducedMotion) {
      const target = isBootReady ? 100 : 85;
      progressRef.current = target;
      setProgress(target);
      return;
    }

    if (!isBootReady) {
      // Starting or retrying boot load: reset timers cleanly from 0%
      introStartRef.current = performance.now();
      glideStartRef.current = null;
      glideFromRef.current = 0;
      progressRef.current = 0;
      setProgress(0);
    }

    let rafId;
    const tick = (now) => {
      if (!introStartRef.current) {
        introStartRef.current = now;
      }

      if (!isBootReady) {
        const elapsed = now - introStartRef.current;
        const t = Math.min(1, elapsed / 1950);
        const eased = 1 - Math.pow(1 - t, 3);
        const nextVal = Math.min(85, Math.round(eased * 85));
        if (nextVal !== progressRef.current) {
          progressRef.current = nextVal;
          setProgress(nextVal);
        }
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        }
        return;
      }

      // `/api/profile` resolved -> glide smoothly to 100%
      if (!glideStartRef.current) {
        glideStartRef.current = now;
        glideFromRef.current = progressRef.current;
      }

      const remaining = Math.max(0, 100 - glideFromRef.current);
      const glideDuration = Math.max(360, Math.min(1050, remaining * 11));
      const glideT = Math.min(1, (now - glideStartRef.current) / glideDuration);
      const easedGlide = 1 - Math.pow(1 - glideT, 3);
      const nextVal = Math.min(100, Math.round(glideFromRef.current + remaining * easedGlide));

      if (nextVal !== progressRef.current) {
        progressRef.current = nextVal;
        setProgress(nextVal);
      }

      if (nextVal < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isBootReady, hasBootError, prefersReducedMotion]);

  const handleEnterCafe = useCallback(() => {
    if (!isBootReady || isEnteringRef.current) return;
    isEnteringRef.current = true;

    try {
      soundEngine.initContext();
      soundEngine.playDoorBell();
      if (soundEngine.isLoFiActive && !soundEngine.isMuted && soundEngine.loFiOscillators.length === 0) {
        soundEngine.startLoFiAmbient();
      }
    } catch {}

    let targetScreen = 'menu';
    if (playerProfile) {
      const seenBackend = typeof playerProfile.introSeen === 'boolean' ? playerProfile.introSeen : null;
      let seenLocal = false;
      try {
        seenLocal = localStorage.getItem('midnight-cafe-intro-seen') === '1';
      } catch {}
      const hasSeenIntro = seenBackend !== null ? seenBackend : seenLocal;
      if (!hasSeenIntro) {
        targetScreen = 'intro';
      }
    }

    setActiveScreen(targetScreen);
  }, [isBootReady, playerProfile, setActiveScreen]);

  // Allow Enter / Space entry once boot is at 100%
  useEffect(() => {
    if (!isBootReady || progress < 100 || hasBootError) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleEnterCafe();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBootReady, progress, hasBootError, handleEnterCafe]);

  const statusText = getStatusMessage(progress);
  const canClickStageToEnter = isBootReady && progress >= 100 && !hasBootError;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.15 } }
          : { opacity: 0, scale: 1.03, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }
      }
      onClick={canClickStageToEnter ? handleEnterCafe : undefined}
      className={`fixed inset-0 z-50 app-shell min-h-[100dvh] w-full overflow-hidden flex items-center justify-center p-4 sm:p-6 pt-safe pb-safe select-none ${
        canClickStageToEnter ? 'cursor-pointer' : ''
      }`}
    >
      {/* 1. Centered Radial Ambient Warm Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(circle 460px at 50% 42%, rgba(245, 158, 11, 0.16), rgba(217, 119, 6, 0.05) 55%, transparent 100%)'
            : 'radial-gradient(circle 460px at 50% 42%, rgba(251, 191, 36, 0.28), rgba(245, 158, 11, 0.08) 55%, transparent 100%)'
        }}
      />

      {/* 2. Subtle Floating Vector Particles (GPU transform/opacity) */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((mote) => (
          <motion.span
            key={mote.id}
            className="absolute rounded-full"
            style={{
              width: mote.size,
              height: mote.size,
              left: mote.left,
              top: mote.top,
              backgroundColor: isDark ? 'rgba(251, 191, 36, 0.45)' : 'rgba(217, 119, 6, 0.30)'
            }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.35 }
                : {
                    y: [0, mote.driftY, 0],
                    x: [0, mote.driftX, 0],
                    opacity: [0.18, 0.65, 0.18]
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: mote.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: mote.delay
                  }
            }
          />
        ))}
      </div>

      {/* 3. Top-Corner Theme Toggle (Works before entering Menu) */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleTheme();
          }}
          aria-label={isDark ? 'تغییر به تم روشن' : 'تغییر به تم تاریک'}
          title={isDark ? 'تم روشن کافه روزانه' : 'تم تاریک کافه نیمه‌شب'}
          className="ui-btn ui-icon-btn w-10 h-10 rounded-xl border-[1.5px] border-[var(--border-control)] bg-[var(--surface)]/90 hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] shadow-sm"
        >
          {isDark ? (
            <Sun size={18} style={{ color: 'var(--accent-strong)' }} />
          ) : (
            <Moon size={18} style={{ color: 'var(--text-primary)' }} />
          )}
        </button>
      </div>

      {/* 4. Minimalist Atmospheric Studio Brand Card */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => {
          if (!canClickStageToEnter) e.stopPropagation();
        }}
        className="relative z-10 ui-card w-full max-w-[440px] p-5 sm:p-8 rounded-3xl flex flex-col items-center text-center shadow-2xl"
        style={{
          backgroundColor: 'var(--glass-bg)',
          backdropFilter: 'var(--backdrop-blur)',
          WebkitBackdropFilter: 'var(--backdrop-blur)'
        }}
      >
        {/* Centerpiece 2D Motion-Graphics Emblem */}
        <div className="w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-2 shrink-0">
          <svg
            viewBox="0 0 220 200"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={archClipId}>
                <path d="M42 174 L42 86 A68 68 0 0 1 178 86 L178 174 Z" />
              </clipPath>

              <clipPath id={cupClipId}>
                <path d="M74 106 L81.5 155 Q83 164 94 164 L126 164 Q137 164 138.5 155 L146 106 Z" />
              </clipPath>

              <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
                {isDark ? (
                  <>
                    <stop offset="0%" stopColor="#0B1325" />
                    <stop offset="60%" stopColor="#16233E" />
                    <stop offset="100%" stopColor="#261C1B" />
                  </>
                ) : (
                  <>
                    <stop offset="0%" stopColor="#FEF3C7" />
                    <stop offset="65%" stopColor="#FDE68A" />
                    <stop offset="100%" stopColor="#F5DEC4" />
                  </>
                )}
              </linearGradient>

              <linearGradient id={cupFillId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="28%" stopColor="#78350F" />
                <stop offset="100%" stopColor="#2E1306" />
              </linearGradient>
            </defs>

            {/* A. Arched Midnight Cafe Window Frame + Sky */}
            <g clipPath={`url(#${archClipId})`}>
              <rect x="40" y="16" width="140" height="160" fill={`url(#${skyGradId})`} />

              {isDark ? (
                <g>
                  {/* Crescent Moon */}
                  <circle cx="144" cy="54" r="11" fill="#FDE68A" />
                  <circle cx="149" cy="51" r="9.5" fill="#101A31" />
                  {/* 2 Twinkling 4-Point Stars */}
                  {[
                    { cx: 74, cy: 52, delay: 0 },
                    { cx: 98, cy: 38, delay: 0.9 }
                  ].map((star, idx) => (
                    <motion.path
                      key={idx}
                      d={`M${star.cx} ${star.cy - 5} L${star.cx + 1.5} ${star.cy - 1.5} L${star.cx + 5} ${star.cy} L${star.cx + 1.5} ${star.cy + 1.5} L${star.cx} ${star.cy + 5} L${star.cx - 1.5} ${star.cy + 1.5} L${star.cx - 5} ${star.cy} L${star.cx - 1.5} ${star.cy - 1.5} Z`}
                      fill="#FDE68A"
                      animate={
                        prefersReducedMotion
                          ? { opacity: 0.85 }
                          : { opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 2.6, repeat: Infinity, delay: star.delay, ease: 'easeInOut' }
                      }
                      style={{ originX: `${star.cx}px`, originY: `${star.cy}px` }}
                    />
                  ))}
                </g>
              ) : (
                <g>
                  {/* Soft Sunrise Sun & Drifting Cloud */}
                  <circle cx="142" cy="54" r="13" fill="#F59E0B" opacity="0.75" />
                  <circle cx="142" cy="54" r="19" fill="#FBBF24" opacity="0.22" />
                  <motion.g
                    fill="#FFFFFF"
                    opacity="0.82"
                    animate={prefersReducedMotion ? { x: 0 } : { x: [-4, 6, -4] }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
                    }
                  >
                    <ellipse cx="82" cy="56" rx="16" ry="7" />
                    <circle cx="76" cy="52" r="7" />
                    <circle cx="88" cy="51" r="6" />
                  </motion.g>
                </g>
              )}
            </g>

            {/* Arch Window Mullion Outline & Cozy Sill */}
            <motion.path
              d="M42 174 L42 86 A68 68 0 0 1 178 86 L178 174"
              fill="none"
              stroke={isDark ? 'rgba(245, 158, 11, 0.45)' : 'rgba(180, 83, 9, 0.38)'}
              strokeWidth="2.8"
              strokeLinecap="round"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            />
            <rect
              x="32"
              y="172"
              width="156"
              height="8"
              rx="4"
              fill={isDark ? '#3B2314' : '#B89578'}
              stroke={isDark ? 'rgba(245, 158, 11, 0.32)' : 'rgba(120, 85, 55, 0.35)'}
              strokeWidth="1.2"
            />

            {/* B. 3 Silky Curling Steam Wisps */}
            {[
              { x: 94, d: 'M94 98 C89 88, 99 80, 93 68', delay: 0 },
              { x: 110, d: 'M110 96 C115 84, 105 74, 111 60', delay: 0.45 },
              { x: 126, d: 'M126 98 C122 88, 131 80, 125 68', delay: 0.9 }
            ].map((wisp, idx) => (
              <motion.path
                key={idx}
                d={wisp.d}
                fill="none"
                stroke={isDark ? '#FDE68A' : '#B45309'}
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ opacity: 0.25 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.4 }
                    : {
                        y: [2, -10, 2],
                        x: [-1.5, 2, -1.5],
                        opacity: [0.15, 0.65, 0.15]
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 2.6,
                        repeat: Infinity,
                        delay: wisp.delay,
                        ease: 'easeInOut'
                      }
                }
              />
            ))}

            {/* C. Saucer Shadow & Artisanal Saucer */}
            <ellipse cx="110" cy="171" rx="46" ry="5" fill="rgba(0, 0, 0, 0.22)" />
            <ellipse
              cx="110"
              cy="167"
              rx="40"
              ry="6.5"
              fill={isDark ? '#1E293B' : '#FAF6F0'}
              stroke={isDark ? '#F59E0B' : '#B45309'}
              strokeWidth="2"
            />

            {/* D. Smooth Warm Espresso Fill Rising Inside Cup */}
            <g clipPath={`url(#${cupClipId})`}>
              <motion.g
                initial={prefersReducedMotion ? { y: 0, opacity: 1 } : { y: 60, opacity: 0.2 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.05, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <rect x="70" y="112" width="80" height="58" fill={`url(#${cupFillId})`} />
                <ellipse cx="110" cy="112" rx="35" ry="4.5" fill="#F59E0B" opacity="0.88" />
                <ellipse cx="110" cy="111.5" rx="22" ry="2.2" fill="#FDE68A" opacity="0.55" />
              </motion.g>
            </g>

            {/* E. Vector Stroke Draw-In Cup & Ergonomic Handle */}
            <motion.path
              d="M72 104 L80 156 Q82 166 94 166 L126 166 Q138 166 140 156 L148 104 Z"
              fill="none"
              stroke={isDark ? '#FBBF24' : '#92400E'}
              strokeWidth="2.8"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M145 114 C168 114, 168 148, 141 148"
              fill="none"
              stroke={isDark ? '#FBBF24' : '#92400E'}
              strokeWidth="2.8"
              strokeLinecap="round"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            />
            <ellipse
              cx="110"
              cy="104"
              rx="38"
              ry="5.5"
              fill="none"
              stroke={isDark ? '#FDE68A' : '#B45309'}
              strokeWidth="2"
            />

            {/* F. Subtle Golden Sparkle Glints Beside Cup */}
            {[
              { cx: 56, cy: 132, delay: 0.2 },
              { cx: 170, cy: 112, delay: 1.0 }
            ].map((glint, idx) => (
              <motion.path
                key={idx}
                d={`M${glint.cx} ${glint.cy - 6} L${glint.cx + 1.8} ${glint.cy - 1.8} L${glint.cx + 6} ${glint.cy} L${glint.cx + 1.8} ${glint.cy + 1.8} L${glint.cx} ${glint.cy + 6} L${glint.cx - 1.8} ${glint.cy + 1.8} L${glint.cx - 6} ${glint.cy} L${glint.cx - 1.8} ${glint.cy - 1.8} Z`}
                fill={isDark ? '#FBBF24' : '#D97706'}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.7 }
                    : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.15, 0.8] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 2.2, repeat: Infinity, delay: glint.delay, ease: 'easeInOut' }
                }
                style={{ originX: `${glint.cx}px`, originY: `${glint.cy}px` }}
              />
            ))}
          </svg>
        </div>

        {/* Clean Editorial Brand Typography */}
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--text-primary)]">
          کافه نیمه‌شب
        </h1>

        <div
          aria-hidden="true"
          className="w-16 h-1 rounded-full bg-gradient-to-r from-amber-500/40 via-amber-400 to-amber-500/40 my-2.5"
        />

        <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
          عطر قهوه، قصه‌های شبانه و هنر باریستا
        </p>

        {/* Loading Module OR Offline Error Fallback */}
        {hasBootError ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-[340px] mx-auto mt-6 p-4 rounded-2xl border border-rose-500/40 bg-[var(--danger-soft)] text-center space-y-2.5"
          >
            <div className="w-10 h-10 mx-auto rounded-xl bg-[var(--surface)] border border-rose-500/35 flex items-center justify-center text-[var(--danger)]">
              <WifiOff size={20} />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-extrabold text-[var(--text-primary)]">
                اتصال به سرور کافه برقرار نشد.
              </p>
              <p className="text-xs font-medium text-[var(--text-secondary)] leading-relaxed">
                مطمئن شوید سرور بک‌اند (پورت ۵۰۰۰) روشن است.
              </p>
            </div>
            <div className="pt-1">
              <PrimaryButton
                onClick={(e) => {
                  e.stopPropagation();
                  refreshProfile();
                }}
                className="!min-h-[44px] h-11 px-6 rounded-xl font-extrabold"
              >
                <RotateCcw size={15} className="shrink-0" />
                <span>تلاش مجدد</span>
              </PrimaryButton>
            </div>
          </motion.div>
        ) : (
          <div className="w-full max-w-[340px] mx-auto mt-6">
            {/* Rotating Status Text Row + Tabular Persian Percentage */}
            <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-2">
              <div className="min-w-0 flex-1 text-right">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={statusText}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="block truncate text-[var(--text-secondary)]"
                  >
                    {statusText}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="shrink-0 font-extrabold tabular-nums text-[var(--accent-strong)]">
                {toPersianDigits(progress)}٪
              </span>
            </div>

            {/* Crisp Bordered Progress Track */}
            <div
              className="h-2.5 w-full rounded-full overflow-hidden"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                border: '1px solid var(--border-control)'
              }}
            >
              <div
                className="h-full rounded-full relative overflow-hidden transition-[width] duration-150 ease-out"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #D97706, #F59E0B, #FBBF24)',
                  boxShadow: '0 0 12px rgba(245, 158, 11, 0.45)'
                }}
              >
                {!prefersReducedMotion && progress > 0 && progress < 100 && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                    animate={{ x: ['-100%', '400%'] }}
                    transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </div>
            </div>

            {/* Fixed-Height Action Zone (Zero Layout Jump) */}
            <div className="min-h-[52px] mt-5 flex items-center justify-center">
              {canClickStageToEnter ? (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PrimaryButton
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEnterCafe();
                    }}
                    className="!min-h-[48px] !h-12 !px-8 rounded-xl font-extrabold shadow-lg"
                  >
                    <span>ورود به کافه</span>
                    <ArrowLeft size={18} className="shrink-0" />
                  </PrimaryButton>
                </motion.div>
              ) : isBootReady ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEnterCafe();
                  }}
                  className="ui-btn ui-btn-ghost min-h-[44px] px-4 rounded-xl text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  رد کردن
                </button>
              ) : (
                <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                  در حال همگام‌سازی اطلاعات کافه...
                </span>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
