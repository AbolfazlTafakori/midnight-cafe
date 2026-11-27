/**
 * MatchaWhiskProp — Japanese Tea Ceremony Set: Chawan, Bamboo Chasen Whisk, Natsume Caddy & Chashaku (`matcha_whisk`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function MatchaWhiskProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const bowlId = `mwBowl-${uid}`;
  const bambooId = `mwBamboo-${uid}`;
  const matchaId = `mwMatcha-${uid}`;
  const caddyId = `mwCaddy-${uid}`;

  return (
    <svg viewBox="0 0 150 120" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={bowlId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#44403C" />
          <stop offset="52%" stopColor="#292524" />
          <stop offset="100%" stopColor="#1C1917" />
        </linearGradient>

        <linearGradient id={bambooId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="48%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        <radialGradient id={matchaId} cx="48%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="65%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </radialGradient>

        <linearGradient id={caddyId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="45%" stopColor="#090D16" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
      </defs>

      {/* 1. Dark Slatted Bamboo Tray */}
      <g>
        <rect x="10" y="92" width="130" height="16" rx="4" fill="#3B2314" stroke="#1C0E06" strokeWidth="1.8" />
        <rect x="14" y="94" width="122" height="6" rx="2" fill="#78350F" />
        <line x1="20" y1="97" x2="130" y2="97" stroke="#451A03" strokeWidth="1" opacity="0.65" />
      </g>

      {/* 2. Matte-Black Lacquered Tea Caddy (Natsume) w/ Gold Seal */}
      <g>
        <path d="M18 52 Q17 44 30 44 Q43 44 42 52 L41 84 Q41 92 30 92 Q19 92 19 84 Z" fill={`url(#${caddyId})`} stroke="#334155" strokeWidth="1.4" />
        {/* Lacquer Lid Seam */}
        <path d="M18 55 Q30 58 42 55" fill="none" stroke="#D97706" strokeWidth="1.4" />
        {/* Vertical Lacquer Sheen */}
        <line x1="24" y1="58" x2="24" y2="85" stroke="rgba(255,255,255,0.16)" strokeWidth="2.2" strokeLinecap="round" />
        {/* Gold Seal Crest */}
        <circle cx="32" cy="72" r="4" fill="#D97706" stroke="#FDE68A" strokeWidth="1" />
        <circle cx="32" cy="72" r="1.5" fill="#FFFBEB" />
      </g>

      {/* 3. Speckled Earthy Stoneware Chawan (Matcha Bowl) w/ Jade Froth */}
      <g>
        <path d="M48 60 L102 60 Q100 88 86 92 L64 92 Q50 88 48 60 Z" fill={`url(#${bowlId})`} stroke="#0F172A" strokeWidth="1.6" />
        {/* Glaze Drip Band */}
        <path d="M50 64 Q62 72 74 66 Q88 73 100 64 L102 60 L48 60 Z" fill="#57534E" opacity="0.65" />
        {/* Ceramic Rim & Jade Matcha Micro-Froth */}
        <ellipse cx="75" cy="60" rx="27" ry="6.5" fill="#292524" stroke="#78716C" strokeWidth="1.4" />
        <ellipse cx="75" cy="60.5" rx="23" ry="4.5" fill={`url(#${matchaId})`} />
        {/* Subtle Micro-Froth Bubbles */}
        <g fill="#BBF7D0" opacity="0.82">
          <circle cx="67" cy="60" r="1.3" />
          <circle cx="76" cy="59.2" r="1.6" />
          <circle cx="84" cy="61" r="1.2" />
        </g>
        {/* Stoneware Speckles */}
        <g fill="#A8A29E" opacity="0.5">
          <circle cx="62" cy="78" r="1.1" />
          <circle cx="74" cy="83" r="1" />
          <circle cx="86" cy="77" r="1.2" />
        </g>
      </g>

      {/* 4. Carved Bamboo Chasen (Multi-Tine Whisk) */}
      <motion.g
        animate={
          compact || prefersReducedMotion
            ? { y: 0 }
            : { y: [0, -2, 0] }
        }
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Handle + Dark Binding Thread */}
        <rect x="114" y="64" width="14" height="27" rx="3.5" fill={`url(#${bambooId})`} stroke="#78350F" strokeWidth="1.4" />
        <rect x="113" y="62" width="16" height="4.5" rx="1.5" fill="#1C1917" />
        <line x1="121" y1="68" x2="121" y2="88" stroke="#92400E" strokeWidth="0.9" opacity="0.45" />
        {/* Delicate Curved Multi-Tine Prongs */}
        {[
          'M114 62 C108 50, 108 38, 114 28',
          'M116 62 C112 48, 112 36, 117 25',
          'M119 62 C117 48, 117 34, 120 24',
          'M121 62 C121 48, 121 34, 121 24',
          'M123 62 C125 48, 125 34, 122 24',
          'M126 62 C130 48, 130 36, 125 25',
          'M128 62 C134 50, 134 38, 128 28'
        ].map((prong, idx) => (
          <path
            key={idx}
            d={prong}
            fill="none"
            stroke={idx % 2 === 0 ? '#FDE68A' : '#F59E0B'}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        ))}
      </motion.g>

      {/* 5. Slender Curved Bamboo Chashaku (Scoop) Resting on Front Tray */}
      <g>
        <path d="M44 96 Q76 95 104 97 Q110 97.5 112 94" fill="none" stroke={`url(#${bambooId})`} strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="78" cy="96" r="1.4" fill="#92400E" />
      </g>
    </svg>
  );
}
