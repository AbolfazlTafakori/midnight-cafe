/**
 * CrystalIceMakerProp — Brushed-Stainless & Glacier-Slate Crystal Ice Maker (`crystal_ice_maker`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function CrystalIceMakerProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const steelId = `iceSteel-${uid}`;
  const frostGlowId = `iceFrostGlow-${uid}`;
  const trayId = `iceTray-${uid}`;

  return (
    <svg viewBox="0 0 135 135" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={steelId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="48%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>

        <radialGradient id={frostGlowId} cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
        </radialGradient>

        <linearGradient id={trayId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
      </defs>

      {/* 1. Tiny Stainless Ice Scoop Clipped Neatly to Right Side */}
      <g>
        <rect x="111" y="64" width="5" height="6" rx="1.5" fill="#334155" />
        <path d="M116 54 L122 54 L121 72 L117 72 Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="1" />
        <path d="M114 72 L124 72 L125 90 Q119 95 113 90 Z" fill="#E2E8F0" stroke="#334155" strokeWidth="1.2" />
      </g>

      {/* 2. Brushed-Stainless & Glacier-Slate Housing */}
      <rect x="14" y="14" width="98" height="108" rx="9" fill={`url(#${steelId})`} stroke="#0F172A" strokeWidth="2.2" />
      {/* Top Beveled Glacier-Slate Cap */}
      <path d="M18 14 L108 14 L104 26 L22 26 Z" fill="#334155" stroke="#1E293B" strokeWidth="1.2" />

      {/* 3. Digital Micro-Status Indicator Dots */}
      <rect x="86" y="34" width="18" height="28" rx="4" fill="#0F172A" stroke="#475569" strokeWidth="1" />
      <motion.circle
        cx="95"
        cy="42"
        r="2.8"
        fill="#38BDF8"
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <circle cx="95" cy="50" r="2.2" fill="#34D399" />
      <circle cx="95" cy="57" r="2" fill="#E2E8F0" opacity="0.65" />

      {/* 4. Angled Smoked-Glass Frost Viewing Window */}
      <rect x="22" y="31" width="58" height="44" rx="6" fill={`url(#${frostGlowId})`} stroke="#38BDF8" strokeWidth="1.6" />

      {/* Sparkling Stacked Crystal Ice Cubes Inside Window */}
      {[
        { x: 28, y: 52, rot: -10, c: '#E0F2FE' },
        { x: 43, y: 49, rot: 8, c: '#BAE6FD' },
        { x: 56, y: 54, rot: -6, c: '#F0F9FF' },
        { x: 35, y: 38, rot: 14, c: '#7DD3FC' },
        { x: 50, y: 39, rot: -12, c: '#E0F2FE' }
      ].map((cube, idx) => (
        <g key={idx} transform={`translate(${cube.x}, ${cube.y}) rotate(${cube.rot})`}>
          <rect x="0" y="0" width="14" height="14" rx="2.5" fill={cube.c} fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1" />
          <line x1="2.5" y1="2.5" x2="9" y2="2.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      ))}
      {/* Glass Diagonal Specular Reflection */}
      <path d="M26 33 L48 33 L32 73 L24 73 Z" fill="rgba(255, 255, 255, 0.16)" />

      {/* 5. Front Frosted Dispense Basin & Drip Tray */}
      <rect x="22" y="82" width="82" height="32" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
      <rect x="27" y="87" width="72" height="22" rx="3.5" fill={`url(#${trayId})`} stroke="#0284C7" strokeWidth="1.3" />
      {/* Ice Dispenser Chute Lip */}
      <path d="M46 82 L80 82 L76 89 L50 89 Z" fill="#64748B" />

      {/* 6. Animated Twinkling Crystal Glint Sparkles */}
      {!compact &&
        [
          { cx: 34, cy: 40, delay: 0 },
          { cx: 66, cy: 52, delay: 0.9 }
        ].map((glint, idx) => (
          <motion.path
            key={idx}
            d={`M${glint.cx} ${glint.cy - 5} L${glint.cx + 1.5} ${glint.cy - 1.5} L${glint.cx + 5} ${glint.cy} L${glint.cx + 1.5} ${glint.cy + 1.5} L${glint.cx} ${glint.cy + 5} L${glint.cx - 1.5} ${glint.cy + 1.5} L${glint.cx - 5} ${glint.cy} L${glint.cx - 1.5} ${glint.cy - 1.5} Z`}
            fill="#FFFFFF"
            animate={
              prefersReducedMotion
                ? { opacity: 0.85 }
                : { opacity: [0.2, 1, 0.2], scale: [0.7, 1.25, 0.7] }
            }
            transition={{ duration: 2.1, delay: glint.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: `${glint.cx}px`, originY: `${glint.cy}px` }}
          />
        ))}

      {/* Rubber Base Feet */}
      <rect x="20" y="122" width="12" height="4" rx="1.5" fill="#0F172A" />
      <rect x="94" y="122" width="12" height="4" rx="1.5" fill="#0F172A" />
    </svg>
  );
}
