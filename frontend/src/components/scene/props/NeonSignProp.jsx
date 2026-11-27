/**
 * NeonSignProp — Glowing Midnight Cafe Acrylic & Rose-Neon Sign (`neon_sign`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function NeonSignProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const plateGradId = `neonPlate-${uid}`;
  const brassId = `neonBrass-${uid}`;
  const glowId = `neonGlow-${uid}`;

  return (
    <motion.svg
      viewBox="0 0 210 76"
      className={`overflow-visible ${className}`}
      aria-hidden="true"
      animate={
        prefersReducedMotion
          ? { opacity: 1 }
          : { opacity: [0.92, 1, 0.96, 1] }
      }
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id={plateGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B1022" stopOpacity="0.96" />
          <stop offset="55%" stopColor="#120818" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#26122E" stopOpacity="0.96" />
        </linearGradient>

        <linearGradient id={brassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>

        <radialGradient id={glowId} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#F472B6" stopOpacity="0.42" />
          <stop offset="65%" stopColor="#EC4899" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. Ambient Soft Pink Halo */}
      {!compact && <ellipse cx="105" cy="41" rx="96" ry="34" fill={`url(#${glowId})`} />}

      {/* 2. Twin Overhead Suspension Cables */}
      <line x1="46" y1="0" x2="46" y2="14" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      <line x1="164" y1="0" x2="164" y2="14" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

      {/* 3. Smoked-Acrylic Backing Plate + Specular Glass Reflection */}
      <rect
        x="12"
        y="12"
        width="186"
        height="54"
        rx="12"
        fill={`url(#${plateGradId})`}
        stroke="#3B1D4A"
        strokeWidth="1.5"
      />
      <path
        d="M22 14 L88 14 L58 64 L18 64 Q14 64 14 58 L14 22 Q14 14 22 14 Z"
        fill="rgba(255, 255, 255, 0.04)"
      />

      {/* 4. Four Brushed-Brass Wall Standoffs */}
      {[
        [20, 20],
        [190, 20],
        [20, 58],
        [190, 58]
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="2.2" fill={`url(#${brassId})`} />
      ))}

      {/* 5. Outer Glowing Rose-Pink Neon Tube Border */}
      <rect
        x="17"
        y="17"
        width="176"
        height="44"
        rx="9"
        fill="none"
        stroke="#EC4899"
        strokeWidth="4.5"
        opacity="0.28"
      />
      <rect
        x="17"
        y="17"
        width="176"
        height="44"
        rx="9"
        fill="none"
        stroke="#F9A8D4"
        strokeWidth="1.9"
      />

      {/* 6. Tiny Glowing Neon Steaming-Cup Emblem (Right Side) */}
      <g transform="translate(154, 24)">
        <path
          d="M4 11 L6.5 23 Q7.5 26 11.5 26 L16.5 26 Q20.5 26 21.5 23 L24 11 Z"
          fill="none"
          stroke="#FDE047"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M23 13 C28 13, 28 20, 22 20" fill="none" stroke="#FDE047" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M10 7 Q8 4 11 1" fill="none" stroke="#F9A8D4" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16 7 Q14 4 17 1" fill="none" stroke="#F9A8D4" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* 7. Crisp Single Neon Title (Zero Text Doubling) */}
      <text
        x="90"
        y="46"
        textAnchor="middle"
        fill="#FDF2F8"
        fontSize="17"
        fontWeight="900"
        style={{
          fontFamily: 'Vazirmatn, system-ui, sans-serif',
          textShadow: '0 0 8px rgba(244, 114, 182, 0.9), 0 0 16px rgba(236, 72, 153, 0.65)'
        }}
      >
        کافه نیمه‌شب
      </text>
    </motion.svg>
  );
}
