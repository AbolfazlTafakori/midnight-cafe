/**
 * HangingPlantsProp — Macramé Terracotta Pot, Lush Pothos Vines & Fairy Lights (`hanging_plants`)
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function HangingPlantsProp({ className = '', compact = false }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const potId = `plantPot-${uid}`;
  const ropeId = `plantRope-${uid}`;

  return (
    <motion.svg
      viewBox="0 0 130 140"
      className={`overflow-visible ${className}`}
      aria-hidden="true"
      style={{ originX: '65px', originY: '0px' }}
      animate={
        prefersReducedMotion
          ? { rotate: 0 }
          : { rotate: [-2.2, 2.2, -2.2] }
      }
      transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id={potId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9A3412" />
          <stop offset="45%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#7C2D12" />
        </linearGradient>

        <linearGradient id={ropeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      {/* 1. Brass Ceiling Hook & Braided Rope Macramé Cradle */}
      <circle cx="65" cy="4" r="3.5" fill="none" stroke="#D97706" strokeWidth="2.2" />
      <line x1="65" y1="7" x2="65" y2="26" stroke={`url(#${ropeId})`} strokeWidth="2.6" />
      <circle cx="65" cy="26" r="3" fill="#FDE68A" />
      <line x1="65" y1="26" x2="40" y2="54" stroke={`url(#${ropeId})`} strokeWidth="1.9" />
      <line x1="65" y1="26" x2="90" y2="54" stroke={`url(#${ropeId})`} strokeWidth="1.9" />
      <line x1="65" y1="26" x2="65" y2="54" stroke={`url(#${ropeId})`} strokeWidth="1.5" opacity="0.8" />

      {/* 2. Lush Crown Foliage (3 Shades of Green) */}
      <circle cx="48" cy="48" r="11" fill="#15803D" />
      <circle cx="82" cy="49" r="10.5" fill="#166534" />
      <circle cx="65" cy="44" r="13" fill="#22C55E" />
      <circle cx="56" cy="41" r="7" fill="#4ADE80" opacity="0.8" />

      {/* 3. Hand-Thrown Terracotta Pot + Cream Band */}
      <path d="M36 54 L94 54 L85 84 Q65 90 45 84 Z" fill={`url(#${potId})`} stroke="#431407" strokeWidth="1.8" />
      <rect x="34" y="51" width="62" height="7" rx="3" fill="#C2410C" stroke="#431407" strokeWidth="1.4" />
      {/* Geometric Cream Ceramic Motif */}
      <path d="M40 66 L90 66 L88 73 L42 73 Z" fill="#FEF3C7" opacity="0.92" />
      <path
        d="M44 69.5 L49 67 L54 72 L59 67 L64 72 L69 67 L74 72 L79 67 L84 72"
        fill="none"
        stroke="#9A3412"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Macramé Bottom Knot */}
      <line x1="42" y1="56" x2="65" y2="89" stroke="#FDE68A" strokeWidth="1.4" opacity="0.85" />
      <line x1="88" y1="56" x2="65" y2="89" stroke="#FDE68A" strokeWidth="1.4" opacity="0.85" />
      <path d="M62 89 L68 89 L65 98 Z" fill="#D97706" />

      {/* 4. Multi-Layered Trailing Pothos & Ivy Vines with Crisp Central Veins */}
      {/* Left Trailing Vine */}
      <path d="M42 56 Q22 86 30 124" fill="none" stroke="#14532D" strokeWidth="2.4" strokeLinecap="round" />
      {[
        { cx: 34, cy: 70, rot: -25, fill: '#22C55E' },
        { cx: 24, cy: 90, rot: 22, fill: '#4ADE80' },
        { cx: 34, cy: 108, rot: -28, fill: '#16A34A' },
        { cx: 28, cy: 124, rot: 12, fill: '#4ADE80' }
      ].map((leaf, idx) => (
        <g key={`l-${idx}`} transform={`translate(${leaf.cx}, ${leaf.cy}) rotate(${leaf.rot})`}>
          <path d="M0 -8 Q9 -2 0 8 Q-9 -2 0 -8 Z" fill={leaf.fill} stroke="#14532D" strokeWidth="1" />
          <line x1="0" y1="-6" x2="0" y2="6" stroke="#DCFCE7" strokeWidth="0.9" opacity="0.7" />
        </g>
      ))}

      {/* Center Vine */}
      <path d="M62 56 Q56 88 64 118" fill="none" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" />
      {[
        { cx: 56, cy: 80, rot: 18, fill: '#4ADE80' },
        { cx: 64, cy: 102, rot: -16, fill: '#22C55E' },
        { cx: 61, cy: 118, rot: 10, fill: '#16A34A' }
      ].map((leaf, idx) => (
        <g key={`c-${idx}`} transform={`translate(${leaf.cx}, ${leaf.cy}) rotate(${leaf.rot})`}>
          <path d="M0 -7.5 Q8 -2 0 7.5 Q-8 -2 0 -7.5 Z" fill={leaf.fill} stroke="#14532D" strokeWidth="1" />
          <line x1="0" y1="-5" x2="0" y2="5" stroke="#DCFCE7" strokeWidth="0.9" opacity="0.7" />
        </g>
      ))}

      {/* Right Trailing Vine */}
      <path d="M88 56 Q108 90 98 128" fill="none" stroke="#14532D" strokeWidth="2.4" strokeLinecap="round" />
      {[
        { cx: 96, cy: 74, rot: 28, fill: '#4ADE80' },
        { cx: 105, cy: 96, rot: -20, fill: '#22C55E' },
        { cx: 95, cy: 114, rot: 24, fill: '#16A34A' },
        { cx: 100, cy: 128, rot: -12, fill: '#4ADE80' }
      ].map((leaf, idx) => (
        <g key={`r-${idx}`} transform={`translate(${leaf.cx}, ${leaf.cy}) rotate(${leaf.rot})`}>
          <path d="M0 -8 Q9 -2 0 8 Q-9 -2 0 -8 Z" fill={leaf.fill} stroke="#14532D" strokeWidth="1" />
          <line x1="0" y1="-6" x2="0" y2="6" stroke="#DCFCE7" strokeWidth="0.9" opacity="0.7" />
        </g>
      ))}

      {/* 5. Twinkling Warm Golden Fairy-Light Micro-Bulbs Along the Vines */}
      {[
        { cx: 30, cy: 78, delay: 0 },
        { cx: 26, cy: 106, delay: 0.5 },
        { cx: 59, cy: 92, delay: 1.0 },
        { cx: 101, cy: 84, delay: 0.3 },
        { cx: 98, cy: 118, delay: 0.8 }
      ].map((bulb, idx) => (
        <motion.g
          key={idx}
          animate={
            prefersReducedMotion
              ? { opacity: 0.85 }
              : { opacity: [0.45, 1, 0.45], scale: [0.9, 1.15, 0.9] }
          }
          transition={{ duration: 2.2, delay: bulb.delay, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: `${bulb.cx}px`, originY: `${bulb.cy}px` }}
        >
          {!compact && <circle cx={bulb.cx} cy={bulb.cy} r="5.5" fill="#FBBF24" opacity="0.28" />}
          <circle cx={bulb.cx} cy={bulb.cy} r="2.4" fill="#FEF08A" stroke="#F59E0B" strokeWidth="0.8" />
        </motion.g>
      ))}
    </motion.svg>
  );
}
