/**
 * CafeWindow — Panoramic Layered 2.5D Midnight Cityscape & Glass Service Window
 * Uses `preserveAspectRatio="xMidYMax slice"` (`viewBox="0 0 1200 420"`) so skyscrapers,
 * rooftop details, and crisp apartment windows maintain natural proportions on every screen size.
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import WeatherLayer from './WeatherLayer';
import { useTheme } from '../../context/ThemeContext';
import { NIGHT_THEME_PALETTES, resolveNightThemeKey } from '../../data/nightThemes';

const STAR_SPECKS = [
  { x: 96, y: 42, r: 1.4 },
  { x: 214, y: 74, r: 1.1 },
  { x: 342, y: 36, r: 1.6 },
  { x: 488, y: 68, r: 1.2 },
  { x: 642, y: 44, r: 1.4 },
  { x: 786, y: 82, r: 1.1 },
  { x: 932, y: 38, r: 1.5 },
  { x: 1084, y: 64, r: 1.3 },
  { x: 162, y: 112, r: 1.0 },
  { x: 564, y: 106, r: 1.1 },
  { x: 848, y: 118, r: 1.0 },
  { x: 1020, y: 104, r: 1.2 }
];

const APARTMENT_WINDOWS = [
  // Left Cluster
  { x: 76, y: 278, w: 7, h: 10, warm: true, twinkle: false },
  { x: 92, y: 278, w: 7, h: 10, warm: true, twinkle: true, delay: 0.4 },
  { x: 76, y: 298, w: 7, h: 10, warm: false, twinkle: false },
  { x: 92, y: 318, w: 7, h: 10, warm: true, twinkle: false },
  { x: 156, y: 248, w: 6, h: 9, warm: true, twinkle: false },
  { x: 170, y: 248, w: 6, h: 9, warm: true, twinkle: false },
  { x: 156, y: 268, w: 6, h: 9, warm: false, twinkle: true, delay: 1.8 },
  { x: 170, y: 288, w: 6, h: 9, warm: true, twinkle: false },
  { x: 238, y: 262, w: 7, h: 10, warm: true, twinkle: false },
  { x: 254, y: 282, w: 7, h: 10, warm: true, twinkle: true, delay: 0.9 },
  { x: 238, y: 302, w: 7, h: 10, warm: false, twinkle: false },
  // Center-Left Cluster
  { x: 368, y: 244, w: 6, h: 9, warm: true, twinkle: false },
  { x: 382, y: 244, w: 6, h: 9, warm: false, twinkle: false },
  { x: 368, y: 264, w: 6, h: 9, warm: true, twinkle: true, delay: 2.2 },
  { x: 382, y: 284, w: 6, h: 9, warm: true, twinkle: false },
  { x: 468, y: 272, w: 7, h: 10, warm: true, twinkle: false },
  { x: 484, y: 272, w: 7, h: 10, warm: true, twinkle: false },
  { x: 468, y: 294, w: 7, h: 10, warm: false, twinkle: false },
  { x: 484, y: 314, w: 7, h: 10, warm: true, twinkle: true, delay: 1.1 },
  // Center-Right Cluster
  { x: 598, y: 256, w: 7, h: 10, warm: true, twinkle: false },
  { x: 614, y: 256, w: 7, h: 10, warm: false, twinkle: true, delay: 2.7 },
  { x: 598, y: 276, w: 7, h: 10, warm: true, twinkle: false },
  { x: 614, y: 296, w: 7, h: 10, warm: true, twinkle: false },
  { x: 702, y: 240, w: 6, h: 9, warm: true, twinkle: true, delay: 0.6 },
  { x: 716, y: 260, w: 6, h: 9, warm: true, twinkle: false },
  { x: 702, y: 280, w: 6, h: 9, warm: false, twinkle: false },
  { x: 716, y: 300, w: 6, h: 9, warm: true, twinkle: false },
  // Right Cluster
  { x: 822, y: 264, w: 7, h: 10, warm: true, twinkle: false },
  { x: 838, y: 264, w: 7, h: 10, warm: true, twinkle: false },
  { x: 822, y: 286, w: 7, h: 10, warm: false, twinkle: false },
  { x: 838, y: 306, w: 7, h: 10, warm: true, twinkle: true, delay: 1.5 },
  { x: 944, y: 246, w: 6, h: 9, warm: true, twinkle: false },
  { x: 958, y: 246, w: 6, h: 9, warm: false, twinkle: false },
  { x: 944, y: 268, w: 6, h: 9, warm: true, twinkle: false },
  { x: 958, y: 288, w: 6, h: 9, warm: true, twinkle: true, delay: 3.1 },
  { x: 1068, y: 272, w: 7, h: 10, warm: true, twinkle: false },
  { x: 1084, y: 272, w: 7, h: 10, warm: true, twinkle: false },
  { x: 1084, y: 294, w: 7, h: 10, warm: false, twinkle: false },
  { x: 1068, y: 314, w: 7, h: 10, warm: true, twinkle: false }
];

export default function CafeWindow({
  theme = null,
  weather = 'clear',
  nightEvent = null,
  hasNeon = false,
  panes = 3,
  className = ''
}) {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const eventId = nightEvent?.id || null;
  const effectiveWeather = nightEvent?.weatherOverride || weather;
  const activeTheme = resolveNightThemeKey(theme, effectiveWeather);
  const paletteSet = NIGHT_THEME_PALETTES[activeTheme] || NIGHT_THEME_PALETTES.twilight_dusk;
  const palette = isDark ? paletteSet.dark : paletteSet.light;

  const skyGradId = `sky-${activeTheme}-${isDark ? 'd' : 'l'}-${uid}`;
  const mistGradId = `mist-${uid}`;
  const streetGlowId = `streetGlow-${uid}`;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#070B14] ${className}`}
      style={{
        boxShadow: isDark
          ? 'inset 0 0 36px rgba(245, 158, 11, 0.10), inset 0 18px 34px rgba(0, 0, 0, 0.45)'
          : 'inset 0 0 28px rgba(217, 119, 6, 0.12), inset 0 12px 24px rgba(68, 40, 20, 0.16)'
      }}
    >
      {/* 1. True-Aspect Widescreen Layered Sky & 3-Plane Architectural Cityscape */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMax slice"
        viewBox="0 0 1200 420"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.skyTop} />
            <stop offset="56%" stopColor={palette.skyMid} />
            <stop offset="100%" stopColor={palette.skyBottom} />
          </linearGradient>

          <linearGradient id={mistGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.skyBottom} stopOpacity="0" />
            <stop offset="52%" stopColor={palette.lampGlow} stopOpacity={isDark ? '0.16' : '0.24'} />
            <stop offset="100%" stopColor={palette.skyBottom} stopOpacity={isDark ? '0.42' : '0.32'} />
          </linearGradient>

          <linearGradient id={streetGlowId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={palette.lampGlow} stopOpacity={isDark ? '0.34' : '0.22'} />
            <stop offset="60%" stopColor={palette.lampGlow} stopOpacity="0.06" />
            <stop offset="100%" stopColor={palette.lampGlow} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Adaptive Midnight Sky */}
        <rect width="1200" height="420" fill={`url(#${skyGradId})`} />

        {/* Soft Distant Upper Stars */}
        <g fill="#FEF9C3" opacity={isDark ? '0.52' : '0.22'}>
          {STAR_SPECKS.map((st, idx) => (
            <circle key={idx} cx={st.x} cy={st.y} r={st.r} />
          ))}
        </g>

        {/* Layer 1: Far Misty City Skyline Silhouette + Radio Spire */}
        <g opacity={isDark ? '0.40' : '0.30'}>
          <path
            d="M0 420 L0 262 L78 262 L78 214 L148 214 L148 254 L232 254 L232 194 L306 194 L306 248 L398 248 L398 182 L476 182 L476 236 L562 236 L562 204 L646 204 L646 258 L740 258 L740 190 L824 190 L824 242 L914 242 L914 198 L998 198 L998 248 L1096 248 L1096 206 L1200 206 L1200 420 Z"
            fill={palette.cityFill}
          />
          {/* Subtle Far Rooftop Antenna Spires */}
          <line x1="436" y1="182" x2="436" y2="152" stroke={palette.cityFill} strokeWidth="2" />
          <line x1="782" y1="190" x2="782" y2="164" stroke={palette.cityFill} strokeWidth="2" />
        </g>

        {/* Atmospheric Horizon Depth Haze Between Far & Mid Planes */}
        <rect x="0" y="175" width="1200" height="175" fill={`url(#${mistGradId})`} />

        {/* Layer 2: Mid-Ground Neighborhood Roofs, Gabled Townhouses & Water Tower */}
        <g opacity={isDark ? '0.72' : '0.58'}>
          <path
            d="M0 420 L0 296 L48 296 L48 254 L118 254 L118 310 L142 310 L142 234 L164 218 L186 234 L186 298 L224 298 L224 246 L286 246 L286 312 L348 312 L348 232 L412 232 L412 288 L450 288 L450 256 L516 256 L516 308 L578 308 L578 242 L646 242 L646 298 L684 298 L684 226 L748 226 L748 292 L804 292 L804 250 L870 250 L870 304 L926 304 L926 232 L988 232 L988 286 L1046 286 L1046 256 L1120 256 L1120 294 L1200 294 L1200 420 Z"
            fill={palette.cityFill}
          />
          {/* Rooftop Water Tower Silhouette on Mid Building (Right-Center) */}
          <line x1="826" y1="250" x2="830" y2="234" stroke={palette.cityFill} strokeWidth="2.5" />
          <line x1="848" y1="250" x2="844" y2="234" stroke={palette.cityFill} strokeWidth="2.5" />
          <rect x="824" y="218" width="26" height="17" rx="3" fill={palette.cityFill} />
          <polygon points="821,218 837,209 853,218" fill={palette.cityFill} />
        </g>

        {/* Layer 3: Closer Stepped Cafe Street Roofs & Warm Skyline Rim */}
        <path
          d="M0 420 L0 326 L62 326 L62 292 L134 292 L134 338 L210 338 L210 298 L280 298 L280 344 L370 344 L370 304 L446 304 L446 340 L542 340 L542 312 L630 312 L630 346 L724 346 L724 300 L806 300 L806 338 L898 338 L898 306 L982 306 L982 344 L1068 344 L1068 302 L1146 302 L1146 332 L1200 332 L1200 420 Z"
          fill={palette.cityFill}
        />

        {/* Neon Night City Sign Accents (stronger in Neon Fog nights) */}
        {activeTheme === 'neon_fog' && (
          <g opacity="0.88">
            <rect x="158" y="226" width="24" height="4" rx="2" fill="#22D3EE" />
            <rect x="598" y="246" width="28" height="4" rx="2" fill="#E879F9" />
            <rect x="944" y="236" width="24" height="4" rx="2" fill="#34D399" />
          </g>
        )}

        {/* Crisp Lit Apartment Windows (Never Stretched) */}
        <g opacity={isDark ? '0.78' : '0.55'}>
          {APARTMENT_WINDOWS.map((win, idx) =>
            win.twinkle && !prefersReducedMotion ? (
              <motion.rect
                key={idx}
                x={win.x}
                y={win.y}
                width={win.w}
                height={win.h}
                rx="1.2"
                fill={win.warm ? '#FDE68A' : '#BAE6FD'}
                animate={{ opacity: [0.35, 0.95, 0.35] }}
                transition={{
                  duration: 4.4 + (idx % 3),
                  delay: win.delay || 0,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
            ) : (
              <rect
                key={idx}
                x={win.x}
                y={win.y}
                width={win.w}
                height={win.h}
                rx="1.2"
                fill={win.warm ? '#FDE68A' : '#BAE6FD'}
              />
            )
          )}
        </g>

        {/* Occasional Warm Passing Car Headlight Reflection on Street Horizon */}
        {!prefersReducedMotion && (
          <motion.polygon
            points="0,404 170,362 170,420 0,420"
            fill="#FDE68A"
            opacity="0.14"
            animate={{ x: [-220, 1340], opacity: [0, 0.2, 0.2, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, repeatDelay: 7.5, ease: 'easeInOut' }}
          />
        )}

        {/* Warm Amber Street Horizon Diffusion */}
        <rect y="310" width="1200" height="110" fill={`url(#${streetGlowId})`} />
      </svg>

      {/* 2. Bespoke Animated Weather Layer */}
      <WeatherLayer theme={activeTheme} weather={effectiveWeather} isDark={isDark} />

      {/* 2B. Night Event Street Atmospheres (Non-Blocking Overlays) */}
      {eventId === 'candlelight_blackout' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-slate-950/40"
        />
      )}

      {eventId === 'sudden_downpour' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-sky-950/20"
        />
      )}

      {eventId === 'street_musician' && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {[
            { sym: '♪', left: '16%', bottom: '18%', delay: 0 },
            { sym: '♫', left: '34%', bottom: '12%', delay: 0.9 },
            { sym: '♪', left: '66%', bottom: '20%', delay: 1.8 },
            { sym: '♩', left: '82%', bottom: '14%', delay: 2.5 }
          ].map((note, idx) => (
            <motion.span
              key={idx}
              className="absolute text-amber-300/85 font-black text-sm sm:text-base drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]"
              style={{ left: note.left, bottom: note.bottom }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0.7 }
                  : { y: [0, -34, -56], x: [0, 8, -4], opacity: [0, 0.95, 0] }
              }
              transition={{ duration: 4.2, delay: note.delay, repeat: Infinity, ease: 'easeOut' }}
            >
              {note.sym}
            </motion.span>
          ))}
        </div>
      )}

      {eventId === 'late_cinema_crowd' && (
        <div aria-hidden="true" className="absolute inset-x-[6%] bottom-[7%] h-12 pointer-events-none flex items-center justify-between opacity-75">
          {[
            { bg: 'bg-amber-400/55', size: 'w-4 h-4', delay: 0 },
            { bg: 'bg-rose-400/50', size: 'w-3 h-3', delay: 0.7 },
            { bg: 'bg-amber-300/60', size: 'w-5 h-5', delay: 1.4 },
            { bg: 'bg-sky-300/45', size: 'w-3.5 h-3.5', delay: 2.1 },
            { bg: 'bg-amber-400/55', size: 'w-4 h-4', delay: 2.7 }
          ].map((orb, idx) => (
            <motion.span
              key={idx}
              className={`rounded-full blur-[2px] ${orb.size} ${orb.bg}`}
              animate={prefersReducedMotion ? {} : { x: [-8, 12, -8], opacity: [0.35, 0.85, 0.35] }}
              transition={{ duration: 4.6, delay: orb.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>
      )}

      {/* 3. Architectural Kiosk Window Wooden Panes & Mullions */}
      <div
        className={`absolute inset-0 pointer-events-none grid ${
          panes === 4 ? 'grid-cols-4' : 'grid-cols-3'
        } border-[3px] border-[#26160C]/65`}
      >
        {Array.from({ length: panes }).map((_, idx) => (
          <div
            key={idx}
            className={`${idx < panes - 1 ? 'border-l border-[#26160C]/45' : ''} shadow-inner`}
          />
        ))}
      </div>

      {/* Horizontal Transom Bar */}
      <div className="absolute inset-x-0 top-[34%] h-[2px] bg-[#26160C]/40 pointer-events-none" />

      {/* 4. Diagonal Subtle Glass Sheen Streaks */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 18%, transparent 34%, rgba(255,255,255,0.04) 56%, transparent 72%, rgba(255,255,255,0.06) 100%)'
        }}
      />

      {/* 5. Optional Neon Window Plaque */}
      {hasNeon && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-15 pointer-events-none select-none flex flex-col items-center">
          <div className="w-24 flex justify-between px-3">
            <div className="w-[1.5px] h-3.5 bg-slate-400/70" />
            <div className="w-[1.5px] h-3.5 bg-slate-400/70" />
          </div>
          <div
            className="px-4 py-1.5 rounded-xl flex items-center gap-2 bg-[#1A0B16]/90 backdrop-blur-sm"
            style={{
              border: '1.5px solid #F472B6',
              boxShadow: '0 0 18px rgba(244, 114, 182, 0.5), inset 0 0 10px rgba(244, 114, 182, 0.22)'
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#F472B6] animate-pulse shrink-0" />
            <span
              className="font-black text-xs sm:text-sm text-[#FDF2F8] tracking-wide leading-none whitespace-nowrap"
              style={{
                textShadow: '0 0 8px rgba(244, 114, 182, 0.85), 0 0 16px rgba(244, 114, 182, 0.5)'
              }}
            >
              کافه نیمه‌شب
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
