/**
 * IntroCutscene — Cinema-Grade 4-Scene 2D Vector Motion-Graphics Intro for Midnight Cafe V5.0
 * Plays once automatically for new baristas (`playerProfile.introSeen === false`),
 * and stays replayable anytime via "داستان کافه" in MainMenu.
 */

import React, { useCallback, useEffect, useId, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Moon, Play, RotateCcw, SkipForward, Sun, User } from 'lucide-react';
import PrimaryButton from '../ui/PrimaryButton';
import { useGame } from '../../context/GameContext';
import { useTheme } from '../../context/ThemeContext';
import { useTypewriter } from '../../hooks/useTypewriter';
import { soundEngine } from '../../utils/soundEngine';
import { toPersianDigits } from '../../utils/format';

const CUTSCENE_SCENES = [
  {
    id: 'firing',
    stepLabel: 'پرده اول از ۴',
    titleFa: 'پایانِ یک روتین خاکستری',
    narrationFa: 'بعد از سال‌ها کارِ بی‌روح در شرکت، فقط یک پاکتِ اخراج و یک جعبه وسایل روی دستت ماند...'
  },
  {
    id: 'decision',
    stepLabel: 'پرده دوم از ۴',
    titleFa: 'آخرین پس‌انداز، اولین رویا',
    narrationFa: 'اما تمام پس‌انداز سال‌هایت را جمع کردی؛ وقتش بود به جای رویای دیگران، کافه‌ی کوچک خودت را بسازی.'
  },
  {
    id: 'shutter',
    stepLabel: 'پرده سوم از ۴',
    titleFa: 'بالا رفتن کرکره',
    narrationFa: 'کرکره را بالا زدی، چراغ‌ها را روشن کردی و عطر اولین قهوه در خیابانِ بارانی پیچید...'
  },
  {
    id: 'rebirth',
    stepLabel: 'پرده چهارم از ۴',
    titleFa: 'کافه نیمه‌شب متولد شد',
    narrationFa: 'از امشب چراغ این کیوسک کوچک همیشه روشن می‌ماند؛ وقت شروع اولین شیفت توست!'
  }
];

function SceneArtwork({ sceneId, isDark, prefersReducedMotion }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  if (sceneId === 'firing') {
    return (
      <svg viewBox="0 0 420 230" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`s1Bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDark ? '#0B1324' : '#64748B'} />
            <stop offset="100%" stopColor={isDark ? '#1E293B' : '#94A3B8'} />
          </linearGradient>
          <radialGradient id={`s1Fluoro-${uid}`} cx="50%" cy="0%" r="75%">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.45" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Corporate Office Interior & Rainy Window */}
        <rect width="420" height="230" rx="16" fill={`url(#${`s1Bg-${uid}`})`} />
        <rect x="28" y="26" width="175" height="122" rx="8" fill="#090F1D" stroke="#475569" strokeWidth="3" />
        <line x1="115" y1="26" x2="115" y2="148" stroke="#334155" strokeWidth="2.5" />

        {/* Animated Diagonal Rain Outside Corporate Window */}
        {[46, 72, 98, 134, 162, 184].map((x, i) => (
          <motion.line
            key={x}
            x1={x}
            y1="34"
            x2={x - 10}
            y2="74"
            stroke="#38BDF8"
            strokeWidth="1.6"
            opacity="0.6"
            animate={prefersReducedMotion ? {} : { y: [0, 68], opacity: [0, 0.75, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.14, ease: 'linear' }}
          />
        ))}

        {/* Cool Flickering Fluorescent Ceiling Fixture */}
        <motion.g
          animate={
            prefersReducedMotion
              ? { opacity: 0.9 }
              : { opacity: [0.85, 0.35, 0.95, 0.5, 1] }
          }
          transition={{ duration: 2.6, repeat: Infinity }}
        >
          <rect x="135" y="10" width="150" height="7" rx="3.5" fill="#BAE6FD" />
          <ellipse cx="210" cy="48" rx="140" ry="70" fill={`url(#${`s1Fluoro-${uid}`})`} />
        </motion.g>

        {/* Corporate Desk */}
        <rect x="20" y="168" width="240" height="14" rx="4" fill="#334155" stroke="#1E293B" strokeWidth="2" />
        <rect x="34" y="182" width="12" height="44" fill="#1E293B" />
        <rect x="234" y="182" width="12" height="44" fill="#1E293B" />

        {/* Sliding Termination Envelope with Red Stamp */}
        <motion.g
          initial={prefersReducedMotion ? { x: 0, opacity: 1 } : { x: -75, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <rect x="74" y="138" width="114" height="30" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" />
          <path d="M74 140 L131 157 L188 140" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
          <motion.g
            initial={prefersReducedMotion ? { scale: 1 } : { scale: 2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.48, type: 'spring', stiffness: 320, damping: 18 }}
          >
            <rect x="92" y="144" width="78" height="18" rx="3" fill="rgba(225, 29, 72, 0.14)" stroke="#E11D48" strokeWidth="1.6" />
            <text x="131" y="156" textAnchor="middle" fill="#BE123C" fontSize="8.5" fontWeight="900">
              قرارداد شما لغو شد
            </text>
          </motion.g>
        </motion.g>

        {/* Silhouette Walking Out With Cardboard Office Box */}
        <motion.g
          initial={prefersReducedMotion ? { x: 0, opacity: 1 } : { x: 24, opacity: 0 }}
          animate={prefersReducedMotion ? { x: 0, opacity: 1 } : { x: [-8, -28], opacity: 1 }}
          transition={{ duration: 3.4, ease: 'easeOut' }}
        >
          {/* Head & Coat Silhouette */}
          <circle cx="344" cy="96" r="14" fill="#0F172A" />
          <path d="M324 114 Q344 108 364 118 L370 194 L318 194 Z" fill="#0F172A" />
          <line x1="334" y1="194" x2="326" y2="226" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" />
          <line x1="354" y1="194" x2="364" y2="226" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" />
          {/* Cardboard Office Box */}
          <rect x="292" y="128" width="44" height="32" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="1.8" />
          <rect x="289" y="125" width="50" height="7" rx="2" fill="#D97706" />
          <path d="M304 125 L308 112 M320 125 L322 110" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>
      </svg>
    );
  }

  if (sceneId === 'decision') {
    return (
      <svg viewBox="0 0 420 230" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`s2Bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDark ? '#1A1412' : '#EFE3D3'} />
            <stop offset="100%" stopColor={isDark ? '#2C1B12' : '#DFCBB5'} />
          </linearGradient>
          <radialGradient id={`s2Lamp-${uid}`} cx="50%" cy="10%" r="85%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        <rect width="420" height="230" rx="16" fill={`url(#${`s2Bg-${uid}`})`} />

        {/* Wooden Table */}
        <rect x="0" y="170" width="420" height="60" fill="#452312" />
        <line x1="0" y1="170" x2="420" y2="170" stroke="#78350F" strokeWidth="3" />

        {/* Warm Desk Lamp Switching On */}
        <g>
          <ellipse cx="92" cy="172" rx="26" ry="6" fill="#B45309" />
          <path d="M92 170 Q84 114 106 80 L122 86" fill="none" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
          <path d="M102 82 L144 68 L158 102 L100 102 Z" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <motion.polygon
            points="102,102 158,102 252,188 46,188"
            fill={`url(#${`s2Lamp-${uid}`})`}
            initial={prefersReducedMotion ? { opacity: 0.9 } : { opacity: 0 }}
            animate={{ opacity: 0.92 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          />
        </g>

        {/* Glass Savings Jar + Falling Clinking Coins */}
        <g transform="translate(152, 92)">
          <rect x="10" y="12" width="52" height="68" rx="12" fill="rgba(255,255,255,0.16)" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="16" y="4" width="40" height="10" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="1.4" />
          {/* Stack of Golden Coins Inside Jar */}
          {[
            [24, 62], [40, 64], [32, 54], [46, 56], [26, 46], [38, 48]
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="7" fill="#FBBF24" stroke="#B45309" strokeWidth="1.4" />
          ))}
          {/* Falling Coin Animation */}
          {!prefersReducedMotion && (
            <motion.circle
              cx="36"
              cy="28"
              r="6.5"
              fill="#FDE047"
              stroke="#B45309"
              strokeWidth="1.4"
              initial={{ y: -32, opacity: 0 }}
              animate={{ y: [-32, 0, -4, 0], opacity: [0, 1, 1, 1] }}
              transition={{ duration: 0.9, delay: 0.25 }}
            />
          )}
        </g>

        {/* Fluttering Rental Flyer: «کیوسک کوچک اجاره‌ای» */}
        <motion.g
          initial={prefersReducedMotion ? { y: 0, rotate: -3, opacity: 1 } : { y: -45, rotate: 8, opacity: 0 }}
          animate={{ y: 0, rotate: -3, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.35, type: 'spring', stiffness: 160, damping: 15 }}
          style={{ originX: '310px', originY: '130px' }}
        >
          <rect x="242" y="76" width="144" height="102" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
          <rect x="252" y="86" width="124" height="18" rx="3" fill="#F59E0B" />
          <text x="314" y="99" textAnchor="middle" fill="#1C1917" fontSize="10" fontWeight="900">
            کیوسک کوچک اجاره‌ای
          </text>
          <text x="314" y="124" textAnchor="middle" fill="#78350F" fontSize="10.5" fontWeight="800">
            نبش کوچه نیمه‌شب
          </text>
          <path d="M264 138 L364 138 M274 150 L354 150" stroke="#D6C6B2" strokeWidth="2" strokeLinecap="round" />
          <circle cx="354" cy="160" r="8" fill="#EF4444" opacity="0.2" stroke="#DC2626" strokeWidth="1.2" />
        </motion.g>
      </svg>
    );
  }

  if (sceneId === 'shutter') {
    return (
      <svg viewBox="0 0 420 230" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id={`s3Warm-${uid}`} cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.45" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Cozy Kiosk Interior Behind Shutter */}
        <rect width="420" height="230" rx="16" fill="#180F0A" />
        <rect width="420" height="230" rx="16" fill={`url(#${`s3Warm-${uid}`})`} />

        {/* Twin Warm Pendant Lights Blooming On */}
        {[125, 295].map((lx, idx) => (
          <g key={lx}>
            <line x1={lx} y1="12" x2={lx} y2="44" stroke="#78350F" strokeWidth="3" />
            <path d={`M${lx - 22} 56 Q${lx} 36 ${lx + 22} 56 Z`} fill="#292524" stroke="#F59E0B" strokeWidth="1.6" />
            <motion.circle
              cx={lx}
              cy="58"
              r="7"
              fill="#FEF08A"
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: [0.3, 1] }}
              transition={{ duration: 0.45, delay: 0.45 + idx * 0.15 }}
            />
            <motion.circle
              cx={lx}
              cy="64"
              r="34"
              fill="#F59E0B"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.22 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            />
          </g>
        ))}

        {/* Wooden Kiosk Counter & Chrome Espresso Group Head Inside */}
        <rect x="34" y="176" width="352" height="32" rx="4" fill="#5A301B" stroke="#2D150A" strokeWidth="2" />
        <rect x="160" y="102" width="100" height="74" rx="8" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
        <rect x="172" y="112" width="76" height="18" rx="3" fill="#0F172A" />
        <circle cx="192" cy="121" r="5" fill="#FEF08A" />
        <circle cx="228" cy="121" r="3" fill="#22C55E" />
        <path d="M198 134 L222 134 L220 144 L200 144 Z" fill="#334155" />

        {/* Drifting Golden Dust Motes Scattering */}
        {!prefersReducedMotion &&
          [110, 165, 210, 260, 310].map((dx, i) => (
            <motion.circle
              key={dx}
              cx={dx}
              cy={138 + (i % 2) * 18}
              r="2.4"
              fill="#FDE68A"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: [0, 0.85, 0], y: -26 }}
              transition={{ duration: 2.2, delay: 0.4 + i * 0.2, repeat: Infinity }}
            />
          ))}

        {/* Full-Frame Corrugated Metal Shutter Rolling Upward (`y: 0 -> -155`) */}
        <motion.g
          initial={prefersReducedMotion ? { y: -152 } : { y: 0 }}
          animate={{ y: -152 }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <rect x="16" y="8" width="388" height="190" rx="6" fill="#475569" stroke="#1E293B" strokeWidth="3" />
          {[32, 56, 80, 104, 128, 152, 176].map((sy) => (
            <line key={sy} x1="22" y1={sy} x2="398" y2={sy} stroke="#334155" strokeWidth="3" />
          ))}
          <rect x="16" y="186" width="388" height="12" rx="3" fill="#64748B" stroke="#0F172A" strokeWidth="2" />
          <rect x="188" y="190" width="44" height="5" rx="2" fill="#F59E0B" />
        </motion.g>

        {/* Outer Kiosk Structural Steel Border */}
        <rect x="12" y="8" width="396" height="214" rx="12" fill="none" stroke="#2D180D" strokeWidth="8" />
      </svg>
    );
  }

  // Scene 4: «کافه نیمه‌شب متولد شد»
  return (
    <svg viewBox="0 0 420 230" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id={`s4Glow-${uid}`} cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#D97706" stopOpacity="0.1" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <linearGradient id={`s4Gold-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="50%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <rect width="420" height="230" rx="16" fill={isDark ? '#0B101B' : '#2C1810'} />
      <rect width="420" height="230" rx="16" fill={`url(#${`s4Glow-${uid}`})`} />

      {/* Overhead Espresso Brew Spouts + Pouring Stream */}
      <rect x="172" y="14" width="76" height="18" rx="6" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
      <rect x="202" y="32" width="16" height="8" rx="2" fill="#94A3B8" />
      <motion.rect
        x="207"
        y="40"
        width="6"
        height="88"
        rx="3"
        fill="#D97706"
        initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        style={{ originY: '40px' }}
      />

      {/* Steaming Golden-Rimmed Porcelain Cup */}
      <g transform="translate(150, 110)">
        <ellipse cx="60" cy="84" rx="54" ry="8" fill="#1E293B" stroke={`url(#${`s4Gold-${uid}`})`} strokeWidth="2.4" />
        <path d="M24 18 L32 72 Q35 82 60 82 Q85 82 88 72 L96 18 Z" fill="#1E293B" stroke={`url(#${`s4Gold-${uid}`})`} strokeWidth="2.4" />
        <path d="M93 30 C114 30, 114 62, 90 62" fill="none" stroke={`url(#${`s4Gold-${uid}`})`} strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="60" cy="20" rx="34" ry="5.5" fill="#78350F" stroke="#FDE047" strokeWidth="1.5" />
      </g>

      {/* Bold Neon-Gold Emblem Banner */}
      <motion.g
        initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.25 }}
      >
        <rect x="108" y="48" width="204" height="46" rx="14" fill="rgba(18, 24, 38, 0.88)" stroke="#F59E0B" strokeWidth="2" />
        <text
          x="210"
          y="78"
          textAnchor="middle"
          fill="#FDE68A"
          fontSize="24"
          fontWeight="900"
          style={{ textShadow: '0 0 12px rgba(245, 158, 11, 0.7)' }}
        >
          کافه نیمه‌شب
        </text>
      </motion.g>

      {/* Twinkling Warm Amber Sparkles */}
      {[
        [72, 68], [348, 72], [96, 152], [328, 154]
      ].map(([cx, cy], idx) => (
        <motion.path
          key={idx}
          d={`M${cx} ${cy - 7} L${cx + 2} ${cy - 2} L${cx + 7} ${cy} L${cx + 2} ${cy + 2} L${cx} ${cy + 7} L${cx - 2} ${cy + 2} L${cx - 7} ${cy} L${cx - 2} ${cy - 2} Z`}
          fill="#FBBF24"
          animate={prefersReducedMotion ? { opacity: 0.8 } : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2.2, delay: idx * 0.3, repeat: Infinity }}
          style={{ originX: `${cx}px`, originY: `${cy}px` }}
        />
      ))}
    </svg>
  );
}

export default function IntroCutscene() {
  const { setActiveScreen, markStoryProgress, playerProfile, updateBaristaName } = useGame();
  const { isDark, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const [sceneIndex, setSceneIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [baristaNameInput, setBaristaNameInput] = useState(
    playerProfile?.baristaName && playerProfile.baristaName !== 'باریستای نیمه‌شب'
      ? playerProfile.baristaName
      : ''
  );

  const scene = CUTSCENE_SCENES[sceneIndex] || CUTSCENE_SCENES[0];
  const isLastScene = sceneIndex === CUTSCENE_SCENES.length - 1;
  const { displayedText } = useTypewriter(scene.narrationFa, 22);

  // Trigger subtle Web Audio SFX per scene
  useEffect(() => {
    try {
      if (sceneIndex === 1) soundEngine.playCoin();
      else if (sceneIndex === 2) soundEngine.playUpgrade();
      else if (sceneIndex === 3) {
        soundEngine.playLiquidPour();
        soundEngine.playLevelUp();
      }
    } catch {}
  }, [sceneIndex]);

  // Optional gentle auto-advance when user enables it
  useEffect(() => {
    if (!autoPlay || isLastScene) return;
    const timer = setTimeout(() => {
      setSceneIndex((prev) => Math.min(CUTSCENE_SCENES.length - 1, prev + 1));
    }, 4800);
    return () => clearTimeout(timer);
  }, [autoPlay, isLastScene, sceneIndex]);

  const finishCutscene = useCallback(async () => {
    try {
      soundEngine.initContext();
      soundEngine.playDoorBell();
      if (soundEngine.isLoFiActive && !soundEngine.isMuted && soundEngine.loFiOscillators.length === 0) {
        soundEngine.startLoFiAmbient();
      }
    } catch {}
    const cleanName = baristaNameInput.trim();
    if (cleanName.length >= 2 && cleanName.length <= 24 && cleanName !== playerProfile?.baristaName) {
      try {
        await updateBaristaName(cleanName);
      } catch {}
    }
    await markStoryProgress({ introSeen: true });
    setActiveScreen('menu');
  }, [baristaNameInput, playerProfile?.baristaName, updateBaristaName, markStoryProgress, setActiveScreen]);

  const handleNext = () => {
    try {
      soundEngine.initContext();
      soundEngine.playButtonClick();
    } catch {}
    if (isLastScene) {
      finishCutscene();
    } else {
      setSceneIndex((prev) => Math.min(CUTSCENE_SCENES.length - 1, prev + 1));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      className="fixed inset-0 z-50 app-shell min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between p-4 sm:p-6 pt-safe pb-safe select-none"
    >
      {/* Top Controls: Theme Toggle + Skip Story */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-2 z-20">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'تغییر به تم روشن' : 'تغییر به تم تاریک'}
          className="ui-btn ui-icon-btn w-10 h-10 rounded-xl border-[1.5px] border-[var(--border-control)] bg-[var(--surface)]"
        >
          {isDark ? <Sun size={18} style={{ color: 'var(--accent-strong)' }} /> : <Moon size={18} style={{ color: 'var(--text-primary)' }} />}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className={`ui-btn min-h-[40px] h-10 px-3 rounded-xl text-xs font-bold border ${
              autoPlay
                ? 'ui-btn-selected'
                : 'border-[var(--border-control)] bg-[var(--surface)] text-[var(--text-secondary)]'
            }`}
          >
            {autoPlay ? <RotateCcw size={13} className="animate-spin" /> : <Play size={13} />}
            <span>{autoPlay ? 'پخش خودکار: روشن' : 'پخش خودکار'}</span>
          </button>

          <button
            type="button"
            onClick={finishCutscene}
            className="ui-btn min-h-[40px] h-10 px-3.5 rounded-xl text-xs font-extrabold border-[1.5px] border-[var(--border-control)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <span>رد کردن داستان</span>
            <SkipForward size={14} />
          </button>
        </div>
      </header>

      {/* Center Animated Story Card */}
      <main className="w-full max-w-2xl mx-auto my-auto z-10">
        <div className="ui-card rounded-3xl overflow-hidden shadow-2xl border-2 border-[var(--border-strong)]">
          {/* Illustrated Vector Stage */}
          <div className="w-full aspect-[420/230] max-h-[44dvh] bg-[var(--surface-elevated)] border-b ui-divider overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.35 }}
                className="w-full h-full"
              >
                <SceneArtwork
                  sceneId={scene.id}
                  isDark={isDark}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </motion.div>
            </AnimatePresence>

            {/* Top-Right Scene Indicator Pill */}
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/55 border border-white/15 text-amber-200 text-[11px] font-extrabold backdrop-blur-sm">
              {scene.stepLabel}
            </span>
          </div>

          {/* Editorial Persian Narration Box */}
          <div className="p-4 sm:p-6 text-right space-y-2.5 bg-[var(--surface)]">
            <h2 className="text-lg sm:text-xl font-black text-[var(--text-primary)]">
              {scene.titleFa}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] leading-relaxed min-h-[46px]">
              «{displayedText}»
            </p>
            {isLastScene && (
              <div className="pt-2 border-t border-[var(--border-divider)] flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  htmlFor="intro-barista-name"
                  className="text-xs font-extrabold text-amber-400 inline-flex items-center gap-1.5 shrink-0"
                >
                  <User size={14} />
                  <span>اسم صاحب کیوسک:</span>
                </label>
                <input
                  id="intro-barista-name"
                  type="text"
                  maxLength={24}
                  value={baristaNameInput}
                  onChange={(e) => setBaristaNameInput(e.target.value)}
                  placeholder="نام دلخواه شما (مثلاً: مریم یا سهراب)..."
                  className="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-control)] text-xs font-bold text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-amber-500"
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Bottom Controls: 4 Progress Dots + Primary CTA */}
      <footer className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 z-20">
        {/* Progress Dots (۴ پرده) */}
        <div className="flex items-center gap-2" aria-label="پیشرفت داستان">
          {CUTSCENE_SCENES.map((item, idx) => {
            const active = idx === sceneIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSceneIndex(idx)}
                aria-label={`پرده ${toPersianDigits(idx + 1)}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  active
                    ? 'w-8 bg-[var(--accent)]'
                    : idx < sceneIndex
                      ? 'w-2.5 bg-amber-500/50'
                      : 'w-2.5 bg-[var(--border-strong)]'
                }`}
              />
            );
          })}
        </div>

        <PrimaryButton
          onClick={handleNext}
          className="w-full sm:w-auto !min-h-[48px] h-12 px-7 rounded-xl text-sm font-extrabold shadow-lg"
        >
          <span>{isLastScene ? 'شروع اولین شیفت' : 'پرده بعدی'}</span>
          <ArrowLeft size={17} className="shrink-0" />
        </PrimaryButton>
      </footer>
    </motion.div>
  );
}
