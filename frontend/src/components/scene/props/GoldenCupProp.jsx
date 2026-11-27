/**
 * GoldenCupProp — Artisanal 24k Gold-Rimmed Obsidian & Ivory Ceramic Mug (`golden_cup`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function GoldenCupProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const obsidianId = `gcupObsidian-${uid}`;
  const ivoryId = `gcupIvory-${uid}`;
  const goldId = `gcupGold-${uid}`;
  const clipId = `gcupClip-${uid}`;

  return (
    <svg viewBox="0 0 140 130" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={obsidianId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="45%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>

        <linearGradient id={ivoryId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E7E0D3" />
          <stop offset="45%" stopColor="#FAF6EE" />
          <stop offset="100%" stopColor="#D6CCBA" />
        </linearGradient>

        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="38%" stopColor="#FDE047" />
          <stop offset="72%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>

        <clipPath id={clipId}>
          <path d="M34 38 L40 94 Q42 106 66 106 Q90 106 92 94 L98 38 Z" />
        </clipPath>
      </defs>

      {/* 1. Gentle Warm Aroma Curls in Shop Showcase */}
      {!compact && (
        <g>
          {[
            { d: 'M56 32 C51 22, 60 16, 55 8', delay: 0 },
            { d: 'M72 30 C77 20, 68 14, 74 6', delay: 0.65 }
          ].map((curl, idx) => (
            <motion.path
              key={idx}
              d={curl.d}
              fill="none"
              stroke="#FDE68A"
              strokeWidth="2"
              strokeLinecap="round"
              animate={
                prefersReducedMotion
                  ? { opacity: 0.35 }
                  : { y: [2, -8, 2], opacity: [0.15, 0.65, 0.15] }
              }
              transition={{ duration: 2.8, delay: curl.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </g>
      )}

      {/* 2. Saucer Contact Shadow & Scalloped Porcelain Saucer w/ Gold Trim */}
      <ellipse cx="68" cy="116" rx="50" ry="7" fill="rgba(0, 0, 0, 0.25)" />
      <path
        d="M16 106 Q30 98 44 102 Q56 97 68 101 Q80 97 92 102 Q106 98 120 106 Q116 116 68 117 Q20 116 16 106 Z"
        fill={`url(#${ivoryId})`}
        stroke={`url(#${goldId})`}
        strokeWidth="2.2"
      />
      <ellipse cx="68" cy="106" rx="34" ry="5" fill="none" stroke={`url(#${goldId})`} strokeWidth="1.2" strokeDasharray="5 3" opacity="0.85" />

      {/* 3. Graceful Gold-Accented Handle */}
      <path
        d="M95 48 C119 48, 119 88, 91 88"
        fill="none"
        stroke="#0F172A"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      <path
        d="M95 48 C119 48, 119 88, 91 88"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* 4. Two-Tone Midnight Obsidian & Warm Ivory Ceramic Body */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="30" y="36" width="72" height="74" fill={`url(#${obsidianId})`} />
        {/* Warm Ivory Dip Base Band */}
        <path d="M30 82 Q66 76 104 82 L104 110 L30 110 Z" fill={`url(#${ivoryId})`} />
        {/* Artisanal Stoneware Speckles */}
        <g fill="#78716C" opacity="0.45">
          <circle cx="46" cy="92" r="1.2" />
          <circle cx="58" cy="96" r="1" />
          <circle cx="78" cy="90" r="1.3" />
          <circle cx="85" cy="97" r="1" />
        </g>

        {/* Animated Diagonal Metallic Shimmer Sweep Across Vessel */}
        {!prefersReducedMotion && (
          <motion.polygon
            points="-30,30 -10,30 18,112 -2,112"
            fill="rgba(255, 255, 255, 0.14)"
            animate={{ x: [0, 145] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
          />
        )}
      </g>

      {/* Outer Ceramic Contour */}
      <path
        d="M34 38 L40 94 Q42 106 66 106 Q90 106 92 94 L98 38 Z"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="2"
      />

      {/* 5. Etched Golden Botanical Star Motif on Ceramic Body */}
      <g stroke={`url(#${goldId})`} strokeWidth="1.4" fill="none" opacity="0.9">
        <path d="M66 56 L68 62 L74 64 L68 66 L66 72 L64 66 L58 64 L64 62 Z" fill="#FDE047" opacity="0.75" />
        <path d="M56 71 Q66 77 76 71" strokeLinecap="round" />
      </g>

      {/* 6. Hollow Empty Interior Rim + 24k Gold Lip Band */}
      <ellipse cx="66" cy="38" rx="32" ry="6.8" fill="#090D16" stroke={`url(#${goldId})`} strokeWidth="3.2" />
      <ellipse cx="66" cy="38.5" rx="28" ry="4.5" fill="none" stroke="rgba(253, 230, 138, 0.35)" strokeWidth="1" />
    </svg>
  );
}
