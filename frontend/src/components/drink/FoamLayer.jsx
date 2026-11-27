/**
 * FoamLayer — Sculpted Animated Toppings & Surface Garnishes (V4 ViewBox 220x220)
 * Anchored flush to live `liquidTopY` so toppings NEVER float in mid-air or sink below the wave.
 */

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FoamLayer({
  hasBase = false,
  topping = null,
  hasCinnamon = false,
  hasMint = false,
  liquidTopY = 113
}) {
  const prefersReducedMotion = useReducedMotion();

  if (!hasBase) return null;

  const y = liquidTopY;

  return (
    <g>
      {/* 1. Milk Foam Cushion + Animated Latte-Art Heart Stroke */}
      {topping === 'milk_foam' && (
        <motion.g
          initial={{ y: -14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        >
          <path
            d={`M 60 ${y + 3} C 68 ${y - 8}, 86 ${y - 7}, 92 ${y + 1} C 99 ${y - 9}, 119 ${y - 9}, 126 ${y + 1} C 134 ${y - 7}, 152 ${y - 8}, 160 ${y + 3} L 159 ${y + 13} Q 110 ${y + 16} 61 ${y + 13} Z`}
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.5"
          />
          <ellipse cx="110" cy={y + 2} rx="42" ry="7" fill="#F8FAFC" />
          {/* Delicate Latte Art Heart / Rosetta Stroke */}
          <motion.path
            d={`M 110 ${y + 5} C 103 ${y - 1}, 98 ${y + 3}, 110 ${y + 9} C 122 ${y + 3}, 117 ${y - 1}, 110 ${y + 5}`}
            fill="none"
            stroke="#B45309"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.72"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          />
        </motion.g>
      )}

      {/* 2. 3-Tier Swirled Whipped Cream Dome (Spring Squash & Stretch) */}
      {topping === 'whipped_cream' && (
        <motion.g
          initial={{ scale: 0.6, y: -18, opacity: 0 }}
          animate={{ scale: [0.95, 1.06, 0.98, 1], y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          style={{ originX: '110px', originY: `${y}px` }}
        >
          {/* Tier 1 Base Cushion */}
          <path
            d={`M 62 ${y + 4} C 64 ${y - 12}, 86 ${y - 14}, 110 ${y - 12} C 134 ${y - 14}, 156 ${y - 12}, 158 ${y + 4} Z`}
            fill="#FFFDF5"
            stroke="#FDE68A"
            strokeWidth="1.6"
          />
          {/* Tier 2 Mid Swirl */}
          <path
            d={`M 75 ${y - 8} C 77 ${y - 22}, 96 ${y - 24}, 110 ${y - 22} C 124 ${y - 24}, 143 ${y - 22}, 145 ${y - 8} Z`}
            fill="#FFFFFF"
            stroke="#FDE68A"
            strokeWidth="1.4"
          />
          {/* Tier 3 Peak Crest */}
          <path
            d={`M 90 ${y - 20} C 92 ${y - 34}, 105 ${y - 40}, 110 ${y - 44} C 115 ${y - 38}, 128 ${y - 32}, 130 ${y - 20} Z`}
            fill="#FFFDF5"
            stroke="#FDE68A"
            strokeWidth="1.4"
          />
        </motion.g>
      )}

      {/* 3. Cocoa Dust Speckled Topping */}
      {topping === 'cocoa_dust' && (
        <motion.g
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 0.92 }}
          transition={{ duration: 0.35 }}
          fill="#451A03"
        >
          {[
            [82, 0, 1.8], [91, -2, 1.5], [100, 1, 2.0], [109, -1, 1.6],
            [118, 2, 1.9], [128, -1, 1.5], [137, 1, 1.7], [96, 3, 1.4],
            [114, 3, 1.7], [125, 3, 1.3], [88, 2, 1.3], [105, -3, 1.4]
          ].map(([cx, dy, r], idx) => (
            <circle key={idx} cx={cx} cy={y + dy} r={r} />
          ))}
        </motion.g>
      )}

      {/* 4. Glossy Caramel Lattice Drizzle */}
      {topping === 'caramel_drizzle' && (
        <motion.g>
          <motion.path
            d={`M 70 ${y - 2} Q 82 ${y + 6} 94 ${y - 3} Q 108 ${y - 9} 120 ${y} Q 134 ${y + 7} 148 ${y - 2}`}
            fill="none"
            stroke="#D97706"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.3 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
          <motion.path
            d={`M 78 ${y + 3} Q 94 ${y - 6} 110 ${y + 4} Q 126 ${y - 5} 142 ${y + 3}`}
            fill="none"
            stroke="#FBBF24"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.3 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          />
        </motion.g>
      )}

      {/* 5. Berry Garnish Pair + Emerald Leaf */}
      {topping === 'berry_garnish' && (
        <motion.g
          initial={{ y: -22, scale: 0.5, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          style={{ originX: '110px', originY: `${y - 4}px` }}
        >
          <circle cx="102" cy={y - 4} r="6.5" fill="#BE123C" stroke="#881337" strokeWidth="1.2" />
          <circle cx="99.5" cy={y - 6.5} r="1.8" fill="#FDA4AF" />
          <circle cx="115" cy={y - 6} r="7" fill="#E11D48" stroke="#9F1239" strokeWidth="1.2" />
          <circle cx="112.5" cy={y - 8.5} r="2" fill="#FFE4E6" />
          <path
            d={`M 118 ${y - 10} C 129 ${y - 18}, 133 ${y - 10}, 125 ${y - 4} C 120 ${y - 5}, 117 ${y - 8}, 118 ${y - 10} Z`}
            fill="#22C55E"
            stroke="#15803D"
            strokeWidth="1.1"
          />
        </motion.g>
      )}

      {/* 5B. Crushed Pistachio Dust Topping */}
      {topping === 'pistachio_crush' && (
        <motion.g
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 0.95 }}
          transition={{ duration: 0.35 }}
        >
          {[
            [78, 0, 2.2, '#84CC16'], [88, -2, 2.0, '#A3E635'], [98, 1, 2.4, '#65A30D'],
            [108, -1.5, 2.2, '#84CC16'], [118, 2, 2.5, '#A3E635'], [128, -1, 2.1, '#65A30D'],
            [138, 1, 2.0, '#84CC16'], [93, 3, 1.8, '#4D7C0F'], [113, 3.5, 2.1, '#A3E635'],
            [124, 3, 1.8, '#84CC16'], [84, 2.5, 1.9, '#A3E635'], [104, -3, 1.9, '#84CC16']
          ].map(([cx, dy, r, color], idx) => (
            <polygon
              key={idx}
              points={`${cx},${y + dy - r} ${cx + r},${y + dy} ${cx},${y + dy + r} ${cx - r},${y + dy}`}
              fill={color}
              stroke="#365314"
              strokeWidth="0.6"
            />
          ))}
        </motion.g>
      )}

      {/* 6. Surface Cinnamon Dusting */}
      {hasCinnamon && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ duration: 0.3 }} fill="#854D0E">
          {[84, 93, 102, 112, 121, 132].map((cx, i) => (
            <circle key={i} cx={cx} cy={y + (i % 2 === 0 ? 1 : -1)} r={1.4 + (i % 2) * 0.3} />
          ))}
        </motion.g>
      )}

      {/* 7. Multi-Tone Fresh Mint Leaves Bobbing on Liquid Wave */}
      {hasMint && (
        <motion.g
          initial={{ y: -26, rotate: 28, opacity: 0 }}
          animate={
            prefersReducedMotion
              ? { y: 0, rotate: 0, opacity: 1 }
              : { y: [0, -2, 0], rotate: [0, 3, 0], opacity: 1 }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.3 }
              : {
                  y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                  rotate: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                  opacity: { duration: 0.25 }
                }
          }
          style={{ originX: '110px', originY: `${y - 2}px` }}
        >
          {/* Left Leaf */}
          <path
            d={`M 109 ${y - 1} C 94 ${y - 13}, 88 ${y - 4}, 96 ${y + 3} C 104 ${y + 3}, 108 ${y + 1}, 109 ${y - 1} Z`}
            fill="#10B981"
            stroke="#047857"
            strokeWidth="1.2"
          />
          <line x1="97" y1={y - 1} x2="107" y2={y - 1} stroke="#A7F3D0" strokeWidth="1" strokeLinecap="round" />

          {/* Right Leaf */}
          <path
            d={`M 111 ${y - 1} C 126 ${y - 13}, 132 ${y - 4}, 124 ${y + 3} C 116 ${y + 3}, 112 ${y + 1}, 111 ${y - 1} Z`}
            fill="#34D399"
            stroke="#059669"
            strokeWidth="1.2"
          />
          <line x1="113" y1={y - 1} x2="123" y2={y - 1} stroke="#ECFDF5" strokeWidth="1" strokeLinecap="round" />
        </motion.g>
      )}
    </g>
  );
}
