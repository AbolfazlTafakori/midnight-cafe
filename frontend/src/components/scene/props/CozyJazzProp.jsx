/**
 * CozyJazzProp — Antique Brass Horn & Walnut Plinth Vinyl Gramophone (`cozy_jazz`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function CozyJazzProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const woodId = `jazzWood-${uid}`;
  const brassId = `jazzBrass-${uid}`;
  const hornInnerId = `jazzHornInner-${uid}`;

  return (
    <svg viewBox="0 0 150 145" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={woodId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9A4E1A" />
          <stop offset="50%" stopColor="#78350F" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>

        <linearGradient id={brassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="48%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>

        <radialGradient id={hornInnerId} cx="52%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#451A03" />
          <stop offset="55%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
      </defs>

      {/* 1. Ambient Floating Musical Notes */}
      {!compact && (
        <g fill="#FDE68A" fontWeight="bold" aria-hidden="true">
          <motion.text
            x="16"
            y="46"
            fontSize="16"
            animate={
              prefersReducedMotion
                ? { opacity: 0.65 }
                : { y: [46, 20, 4], x: [16, 10, 18], opacity: [0, 0.95, 0] }
            }
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            ♪
          </motion.text>
          <motion.text
            x="32"
            y="30"
            fontSize="13"
            animate={
              prefersReducedMotion
                ? { opacity: 0.5 }
                : { y: [30, 8, -8], x: [32, 38, 30], opacity: [0, 0.85, 0] }
            }
            transition={{ duration: 3.6, delay: 1.3, repeat: Infinity, ease: 'easeInOut' }}
          >
            ♫
          </motion.text>
        </g>
      )}

      {/* 2. Sculpted Brass Support Arm + Antique Acoustic Scalloped Horn */}
      <g>
        {/* Neck Tube */}
        <path
          d="M110 92 Q132 64 110 38 Q98 26 84 30"
          fill="none"
          stroke={`url(#${brassId})`}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M110 92 Q132 64 110 38 Q98 26 84 30"
          fill="none"
          stroke="#78350F"
          strokeWidth="1.5"
          opacity="0.45"
        />

        {/* Scalloped Flared Brass Bell */}
        <g transform="translate(64, 34) rotate(-22)">
          <path
            d="M-34 -18 C-26 -28, -10 -30, 4 -26 C18 -30, 32 -24, 36 -10 C40 4, 34 20, 20 26 C6 30, -12 30, -24 22 C-36 14, -40 -6, -34 -18 Z"
            fill={`url(#${brassId})`}
            stroke="#78350F"
            strokeWidth="1.8"
          />
          <ellipse cx="-1" cy="0" rx="28" ry="20" fill={`url(#${hornInnerId})`} />
          {/* Ribbed Horn Segments */}
          <path d="M-24 -8 Q-2 0 18 14" fill="none" stroke="rgba(254, 240, 138, 0.35)" strokeWidth="1.5" />
          <path d="M-20 8 Q0 0 18 -14" fill="none" stroke="rgba(254, 240, 138, 0.35)" strokeWidth="1.5" />
          <circle cx="-1" cy="0" r="6.5" fill="#451A03" stroke="#F59E0B" strokeWidth="1.2" />
        </g>
      </g>

      {/* 3. Beveled Walnut Plinth Base */}
      <g>
        <path d="M16 98 L134 98 L128 92 L22 92 Z" fill="#B45309" stroke="#451A03" strokeWidth="1.5" />
        <rect x="14" y="98" width="122" height="34" rx="5" fill={`url(#${woodId})`} stroke="#291206" strokeWidth="2" />
        <rect x="22" y="105" width="84" height="20" rx="2.5" fill="none" stroke="rgba(253, 230, 138, 0.2)" strokeWidth="1.2" />
        {/* Wood-grain lines */}
        <path d="M26 112 Q54 109 88 113 M30 120 Q62 123 96 119" stroke="#451A03" strokeWidth="1" opacity="0.55" fill="none" />
        {/* Brass Corner Brackets */}
        <path d="M15 104 L15 99 L21 99" fill="none" stroke={`url(#${brassId})`} strokeWidth="2.5" />
        <path d="M135 104 L135 99 L129 99" fill="none" stroke={`url(#${brassId})`} strokeWidth="2.5" />
        {/* Brass Volume Dial */}
        <circle cx="120" cy="115" r="6" fill={`url(#${brassId})`} stroke="#451A03" strokeWidth="1.4" />
        <circle cx="120" cy="115" r="2.5" fill="#78350F" />
        {/* Turned Wood Feet */}
        <rect x="20" y="132" width="14" height="5" rx="2" fill="#291206" />
        <rect x="116" y="132" width="14" height="5" rx="2" fill="#291206" />
      </g>

      {/* 4. Spinning Glossy Vinyl LP Record & Platter */}
      <ellipse cx="64" cy="94" rx="45" ry="9" fill="#94A3B8" stroke="#334155" strokeWidth="1.4" />
      <ellipse cx="64" cy="91.5" rx="43" ry="8.5" fill="#090D16" stroke="#1E293B" strokeWidth="1.2" />

      {/* Spinning Grooves & Crimson-Gold Record Label */}
      <motion.g
        style={{ originX: '64px', originY: '91.5px' }}
        animate={prefersReducedMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
      >
        <ellipse cx="64" cy="91.5" rx="35" ry="6.5" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="18 14" />
        <ellipse cx="64" cy="91.5" rx="26" ry="4.5" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="12 10" />
        <ellipse cx="64" cy="91.5" rx="14" ry="3.2" fill="#BE123C" stroke="#FDE68A" strokeWidth="1" />
        <ellipse cx="64" cy="91.5" rx="5" ry="1.3" fill="#FDE68A" />
      </motion.g>

      {/* Brass Spindle Tip */}
      <rect x="62.5" y="87.5" width="3" height="4" rx="1" fill="#FDE68A" />

      {/* 5. Curved Brass Tonearm Resting on LP */}
      <circle cx="114" cy="91" r="4.5" fill={`url(#${brassId})`} stroke="#451A03" strokeWidth="1.2" />
      <path d="M113 89 Q104 82 86 90" fill="none" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="81" y="88.5" width="7" height="3.5" rx="1" fill="#1E293B" stroke="#D97706" strokeWidth="1" />
    </svg>
  );
}
