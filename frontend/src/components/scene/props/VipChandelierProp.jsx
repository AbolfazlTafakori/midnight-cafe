/**
 * VipChandelierProp — Ornate Antique-Brass 3-Lamp Edison Cafe Chandelier (`vip_chandelier`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function VipChandelierProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const brassId = `vipBrass-${uid}`;
  const shadeId = `vipShade-${uid}`;
  const haloId = `vipHalo-${uid}`;

  const lamps = [
    { x: 38, y: 66, scale: 0.92 },
    { x: 90, y: 74, scale: 1.05 },
    { x: 142, y: 66, scale: 0.92 }
  ];

  return (
    <motion.svg
      viewBox="0 0 180 125"
      className={`overflow-visible ${className}`}
      aria-hidden="true"
      style={{ originX: '90px', originY: '0px' }}
      animate={
        prefersReducedMotion
          ? { rotate: 0 }
          : { rotate: [-1.1, 1.1, -1.1] }
      }
      transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id={brassId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="45%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>

        <linearGradient id={shadeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#FDE68A" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FFFBEB" stopOpacity="0.45" />
        </linearGradient>

        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. Decorative Ceiling Canopy Rose + Brass Downrod/Chain */}
      <path d="M68 0 L112 0 Q106 10 90 10 Q74 10 68 0 Z" fill={`url(#${brassId})`} stroke="#78350F" strokeWidth="1.2" />
      <line x1="90" y1="10" x2="90" y2="42" stroke={`url(#${brassId})`} strokeWidth="4" />
      {[16, 24, 32].map((cy) => (
        <ellipse key={cy} cx="90" cy={cy} rx="3.2" ry="4.5" fill="none" stroke="#FDE68A" strokeWidth="1.4" />
      ))}

      {/* Decorative Brass Hub & Bottom Finial */}
      <circle cx="90" cy="46" r="7.5" fill={`url(#${brassId})`} stroke="#78350F" strokeWidth="1.4" />
      <polygon points="90,54 87,62 90,68 93,62" fill="#FDE68A" stroke="#B45309" strokeWidth="0.9" />

      {/* 2. Symmetrical Scroll Arms */}
      <path
        d="M90 46 Q62 34 38 56 M90 46 Q118 34 142 56 M90 52 L90 64"
        fill="none"
        stroke={`url(#${brassId})`}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Delicate Brass Scroll Flourishes */}
      <path d="M66 44 Q58 54 68 58" fill="none" stroke={`url(#${brassId})`} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M114 44 Q122 54 112 58" fill="none" stroke={`url(#${brassId})`} strokeWidth="1.8" strokeLinecap="round" />

      {/* 3. Three Fluted Frosted-Amber Shades + Edison Filament Coils + Soft Radial Halos */}
      {lamps.map((lamp, idx) => (
        <g key={idx} transform={`translate(${lamp.x}, ${lamp.y}) scale(${lamp.scale})`}>
          {/* Ambient Soft Radial Glow */}
          {!compact && <circle cx="0" cy="14" r="26" fill={`url(#${haloId})`} />}

          {/* Brass Socket Cup */}
          <rect x="-5" y="-12" width="10" height="8" rx="2" fill={`url(#${brassId})`} stroke="#78350F" strokeWidth="1" />

          {/* Fluted Frosted-Amber Glass Shade */}
          <path
            d="M-5 -4 Q-18 6 -16 20 L16 20 Q18 6 5 -4 Z"
            fill={`url(#${shadeId})`}
            stroke="#D97706"
            strokeWidth="1.3"
          />
          {/* Subtle Fluted Shade Ribs */}
          <path d="M-2 -3 Q-8 8 -7 19 M2 -3 Q8 8 7 19" fill="none" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="1" />

          {/* Glowing Vintage Edison Filament Bulb */}
          <ellipse cx="0" cy="12" rx="5.5" ry="7.5" fill="rgba(254, 240, 138, 0.45)" stroke="#FEF9C3" strokeWidth="1" />
          <motion.path
            d="M-2 7 L-2 13 Q0 16 2 13 L2 7"
            fill="none"
            stroke="#FFFBEB"
            strokeWidth="1.4"
            strokeLinecap="round"
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: [0.75, 1, 0.8, 1] }}
            transition={{ duration: 2.4, delay: idx * 0.3, repeat: Infinity }}
          />
        </g>
      ))}
    </motion.svg>
  );
}
