/**
 * FairyWindowLightsProp — Swaying Amber Fairy Bulb Garland for Top Window Arch (`fairy_window_lights`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FairyWindowLightsProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const haloId = `fairyHalo-${uid}`;

  const bulbs = [
    { x: 26, y: 24, delay: 0 },
    { x: 54, y: 38, delay: 0.4 },
    { x: 86, y: 42, delay: 0.8 },
    { x: 118, y: 32, delay: 0.2 },
    { x: 140, y: 20, delay: 1.0 },
    { x: 164, y: 33, delay: 0.6 },
    { x: 196, y: 42, delay: 0.3 },
    { x: 228, y: 38, delay: 0.9 },
    { x: 254, y: 24, delay: 0.5 }
  ];

  return (
    <svg viewBox="0 0 280 78" className={`overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dark Twisted Swag Cable Draped Smoothly Across Upper Arch */}
      <path
        d="M 8 10 Q 74 62 140 16 Q 206 62 272 10"
        fill="none"
        stroke="#292524"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 8 10 Q 74 62 140 16 Q 206 62 272 10"
        fill="none"
        stroke="rgba(251, 191, 36, 0.25)"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Glowing Warm Amber Micro-Bulbs */}
      {bulbs.map((bulb, idx) => (
        <motion.g
          key={idx}
          animate={
            prefersReducedMotion
              ? { opacity: 0.95 }
              : { opacity: [0.65, 1, 0.7, 1], scale: [0.95, 1.08, 0.95] }
          }
          transition={{ duration: 2.4, delay: bulb.delay, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: `${bulb.x}px`, originY: `${bulb.y}px` }}
        >
          {!compact && <circle cx={bulb.x} cy={bulb.y + 5} r="13" fill={`url(#${haloId})`} />}
          {compact && <circle cx={bulb.x} cy={bulb.y + 5} r="9" fill={`url(#${haloId})`} opacity="0.85" />}
          {/* Brass Socket Cap */}
          <rect x={bulb.x - 2.2} y={bulb.y - 3} width="4.4" height="4.5" rx="1" fill="#78350F" />
          {/* Warm Frosted Glass Drop Bulb */}
          <ellipse cx={bulb.x} cy={bulb.y + 5} rx="4" ry="5.5" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1" />
          <circle cx={bulb.x} cy={bulb.y + 4.5} r="1.4" fill="#FFFFFF" />
        </motion.g>
      ))}
    </svg>
  );
}
