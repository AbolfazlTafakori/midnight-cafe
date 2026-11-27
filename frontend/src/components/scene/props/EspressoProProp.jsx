/**
 * EspressoProProp — Italian Dual-Boiler Chrome & Brass Espresso Machine (`espresso_pro`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function EspressoProProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const steelId = `espSteel-${uid}`;
  const steelDarkId = `espDarkSteel-${uid}`;
  const brassId = `espBrass-${uid}`;
  const walnutId = `espWalnut-${uid}`;

  return (
    <svg viewBox="0 0 160 140" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={steelId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="35%" stopColor="#94A3B8" />
          <stop offset="68%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>

        <linearGradient id={steelDarkId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <linearGradient id={brassId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="50%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        <linearGradient id={walnutId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="50%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
      </defs>

      {/* 1. Ambient Animated Steam Wisps from Wand & Top Cup Warmer */}
      {!compact && (
        <g>
          {[
            { d: 'M18 96 C12 84, 22 76, 15 62', delay: 0 },
            { d: 'M24 92 C28 80, 19 72, 26 58', delay: 0.7 }
          ].map((wisp, idx) => (
            <motion.path
              key={idx}
              d={wisp.d}
              fill="none"
              stroke="rgba(226, 232, 240, 0.65)"
              strokeWidth="2.2"
              strokeLinecap="round"
              animate={
                prefersReducedMotion
                  ? { opacity: 0.35 }
                  : { y: [2, -10, 2], opacity: [0.1, 0.7, 0.1] }
              }
              transition={{ duration: 2.8, delay: wisp.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </g>
      )}

      {/* 2. Top Cup-Warmer Guard Rail & Two Stacked Porcelain Demitasse Cups */}
      <g>
        {/* Tiny Espresso Cup Stack */}
        <path d="M34 26 L48 26 L46 36 L36 36 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
        <path d="M47 28 C51 28, 51 33, 47 33" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
        <path d="M35 16 L47 16 L45.5 25 L36.5 25 Z" fill="#FFFBEB" stroke="#94A3B8" strokeWidth="1" />

        <path d="M56 26 L70 26 L68 36 L58 36 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1" />
        <path d="M69 28 C73 28, 73 33, 69 33" fill="none" stroke="#94A3B8" strokeWidth="1.2" />

        {/* Brass Guard Rail */}
        <line x1="22" y1="28" x2="138" y2="28" stroke={`url(#${brassId})`} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="25" y1="28" x2="25" y2="34" stroke="#94A3B8" strokeWidth="2" />
        <line x1="135" y1="28" x2="135" y2="34" stroke="#94A3B8" strokeWidth="2" />
      </g>

      {/* 3. Main Stainless Chassis */}
      <rect x="14" y="34" width="132" height="96" rx="9" fill={`url(#${steelId})`} stroke="#1E293B" strokeWidth="2.2" />
      {/* Warm Copper/Brass Mid-Trim Bar */}
      <rect x="15" y="64" width="130" height="5" fill={`url(#${brassId})`} />

      {/* 4. Dark Recessed Upper Gauge & Control Faceplate */}
      <rect x="22" y="40" width="116" height="22" rx="4" fill={`url(#${steelDarkId})`} stroke="#475569" strokeWidth="1" />

      {/* Twin Vintage Pressure Gauges w/ Trembling Indicator Needles */}
      {[
        { cx: 40, cy: 51, baseAngle: -32 },
        { cx: 64, cy: 51, baseAngle: 24 }
      ].map((gauge, idx) => (
        <g key={idx}>
          <circle cx={gauge.cx} cy={gauge.cy} r="8" fill="#FEFCE8" stroke={`url(#${brassId})`} strokeWidth="2" />
          <path d={`M${gauge.cx - 4.5} ${gauge.cy + 2} A5.5 5.5 0 0 1 ${gauge.cx + 4.5} ${gauge.cy + 2}`} fill="none" stroke="#94A3B8" strokeWidth="1" />
          <motion.line
            x1={gauge.cx}
            y1={gauge.cy}
            x2={gauge.cx}
            y2={gauge.cy - 5.5}
            stroke="#DC2626"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ originX: `${gauge.cx}px`, originY: `${gauge.cy}px` }}
            animate={
              prefersReducedMotion
                ? { rotate: gauge.baseAngle }
                : { rotate: [gauge.baseAngle - 4, gauge.baseAngle + 5, gauge.baseAngle - 2] }
            }
            transition={{ duration: 1.8 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx={gauge.cx} cy={gauge.cy} r="1.4" fill="#1E293B" />
        </g>
      ))}

      {/* Power & Boiler Status LEDs */}
      <motion.circle
        cx="124"
        cy="47"
        r="2.8"
        fill="#F59E0B"
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <circle cx="124" cy="56" r="2.6" fill="#22C55E" />
      <rect x="86" y="47" width="26" height="8" rx="2" fill="#1E293B" stroke="#475569" strokeWidth="1" />
      <circle cx="94" cy="51" r="1.8" fill="#38BDF8" />
      <circle cx="104" cy="51" r="1.8" fill="#FDE68A" />

      {/* 5. Deep Extraction Bay Shadow */}
      <rect x="28" y="70" width="104" height="44" rx="4" fill="#0F172A" opacity="0.82" />

      {/* 6. Articulated Copper Steam Wand (Left) */}
      <path d="M36 72 L36 80" stroke={`url(#${brassId})`} strokeWidth="5" strokeLinecap="round" />
      <path d="M36 79 Q20 94 26 106" fill="none" stroke={`url(#${brassId})`} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="26" cy="107" r="2" fill="#E2E8F0" />

      {/* 7. Metallic Group Head + Locked Walnut Portafilter Handle */}
      <rect x="76" y="69" width="38" height="12" rx="3" fill={`url(#${steelId})`} stroke="#1E293B" strokeWidth="1.5" />
      <rect x="82" y="81" width="26" height="7" rx="2" fill="#64748B" stroke="#1E293B" strokeWidth="1.2" />
      {/* Dual Spouts */}
      <path d="M90 88 L90 93 M100 88 L100 93" stroke="#E2E8F0" strokeWidth="2.4" strokeLinecap="round" />
      {/* Walnut Handle jutting forward/down */}
      <path d="M95 85 L128 91" stroke={`url(#${walnutId})`} strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="128" cy="91" r="3" fill={`url(#${brassId})`} />

      {/* Tiny Espresso Shot Cup Sitting Under Group Head */}
      <path d="M87 99 L103 99 L101 112 L89 112 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
      <ellipse cx="95" cy="100" rx="7" ry="1.8" fill="#78350F" />

      {/* 8. Perforated Stainless Drip Tray Base */}
      <rect x="20" y="114" width="120" height="15" rx="3" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
      <rect x="24" y="116" width="112" height="5" rx="1.5" fill="#94A3B8" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <rect key={idx} x={29 + idx * 12} y="117.5" width="7" height="2" rx="1" fill="#0F172A" />
      ))}

      {/* 9. Rubberized Chrome Feet */}
      <rect x="22" y="130" width="12" height="4" rx="1.5" fill="#0F172A" />
      <rect x="126" y="130" width="12" height="4" rx="1.5" fill="#0F172A" />
    </svg>
  );
}
