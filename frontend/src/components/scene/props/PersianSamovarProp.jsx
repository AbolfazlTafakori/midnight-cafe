/**
 * PersianSamovarProp — Antique Spun-Brass Persian Samovar with Porcelain Teapot & Cozy Steam (`persian_samovar`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function PersianSamovarProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const brassId = `samBrass-${uid}`;
  const brassDarkId = `samBrassDark-${uid}`;
  const teapotId = `samPot-${uid}`;

  return (
    <svg viewBox="0 0 150 150" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={brassId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="32%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="85%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>

        <linearGradient id={brassDarkId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="50%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>

        <linearGradient id={teapotId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>

      {/* 1. Ambient Cozy Steam Rising From Porcelain Teapot Spout */}
      {!compact && (
        <g>
          {[
            { d: 'M102 24 C107 14, 98 8, 104 0', delay: 0 },
            { d: 'M78 14 C74 6, 82 2, 77 -4', delay: 0.6 }
          ].map((steam, idx) => (
            <motion.path
              key={idx}
              d={steam.d}
              fill="none"
              stroke="rgba(253, 230, 138, 0.72)"
              strokeWidth="2.2"
              strokeLinecap="round"
              animate={
                prefersReducedMotion
                  ? { opacity: 0.4 }
                  : { y: [2, -10, 2], opacity: [0.15, 0.78, 0.15] }
              }
              transition={{ duration: 2.8, delay: steam.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </g>
      )}

      {/* 2. Scalloped Brass Drip Tray Base */}
      <ellipse cx="75" cy="134" rx="52" ry="8" fill="#78350F" stroke="#451A03" strokeWidth="1.6" />
      <ellipse cx="75" cy="131" rx="46" ry="5.5" fill={`url(#${brassId})`} />

      {/* 3. Ornate Samovar Pedestal Foot & Firebox */}
      <path d="M56 128 L61 112 L89 112 L94 128 Z" fill={`url(#${brassDarkId})`} stroke="#451A03" strokeWidth="1.4" />
      <ellipse cx="75" cy="112" rx="18" ry="4" fill={`url(#${brassId})`} />
      {/* Tiny Glowing Ember Vent */}
      <circle cx="75" cy="120" r="2.6" fill="#F97316" />

      {/* 4. Decorative Brass Side Handles */}
      <path d="M44 68 C24 66, 22 98, 46 98" fill="none" stroke={`url(#${brassId})`} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M106 68 C126 66, 128 98, 104 98" fill="none" stroke={`url(#${brassId})`} strokeWidth="4.2" strokeLinecap="round" />

      {/* 5. Classical Persian Spun-Brass Urn Body */}
      <path
        d="M46 58 Q36 82 48 106 Q62 114 75 114 Q88 114 102 106 Q114 82 104 58 Z"
        fill={`url(#${brassId})`}
        stroke="#451A03"
        strokeWidth="1.8"
      />
      {/* Specular Vertical Highlight */}
      <path d="M56 64 Q51 84 58 104" fill="none" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="3.5" strokeLinecap="round" />
      {/* Ribbed Decorative Brass Waistband */}
      <ellipse cx="75" cy="82" rx="31" ry="4.5" fill="none" stroke="#FEF08A" strokeWidth="1.3" opacity="0.7" />

      {/* 6. Ornate Spigot / Faucet Valve on Front-Left */}
      <path d="M75 96 L56 96 Q50 96 50 104" fill="none" stroke={`url(#${brassDarkId})`} strokeWidth="4.5" strokeLinecap="round" />
      <line x1="59" y1="88" x2="59" y2="96" stroke={`url(#${brassId})`} strokeWidth="2.8" />
      <ellipse cx="59" cy="87" rx="5.5" ry="2.2" fill="#FDE68A" stroke="#78350F" strokeWidth="1" />

      {/* 7. Neck Collar & Scalloped Brass Crown Rim */}
      <path d="M52 58 L56 46 L94 46 L98 58 Z" fill={`url(#${brassDarkId})`} stroke="#451A03" strokeWidth="1.4" />
      <path d="M48 46 L52 40 L98 40 L102 46 Z" fill={`url(#${brassId})`} stroke="#78350F" strokeWidth="1.2" />

      {/* 8. Hand-Painted Cobalt-Floral Porcelain Teapot (Qoori) on Crown */}
      <g>
        {/* Teapot Spout & Handle */}
        <path d="M90 34 Q104 28 106 20" fill="none" stroke="#CBD5E1" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M58 24 C46 24, 46 38, 60 38" fill="none" stroke="#CBD5E1" strokeWidth="3.2" strokeLinecap="round" />
        {/* Porcelain Body */}
        <ellipse cx="75" cy="31" rx="18" ry="11" fill={`url(#${teapotId})`} stroke="#64748B" strokeWidth="1.4" />
        {/* Delicate Blue Cobalt Persian Floral Ornament */}
        <circle cx="75" cy="31" r="4" fill="#2563EB" opacity="0.75" />
        <circle cx="67" cy="31" r="2" fill="#3B82F6" opacity="0.65" />
        <circle cx="83" cy="31" r="2" fill="#3B82F6" opacity="0.65" />
        {/* Lid & Golden Knob */}
        <ellipse cx="75" cy="21" rx="10" ry="3.2" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />
        <circle cx="75" cy="17.5" r="2.6" fill="#F59E0B" stroke="#92400E" strokeWidth="0.9" />
      </g>
    </svg>
  );
}
