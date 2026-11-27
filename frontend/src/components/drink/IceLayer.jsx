/**
 * IceLayer & ColdCondensation (V4 ViewBox 220x220)
 * - Faceted bobbing translucent ice cubes anchored dynamically to `liquidTopY`
 * - Exterior cold condensation mist + glossy glass droplets rendered OUTSIDE `#cup-inner-clip`
 */

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function ColdCondensation({ hasIce = false }) {
  if (!hasIce) return null;

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      pointerEvents="none"
    >
      {/* Subtle Chilled Frosted Mist Veil along glass lower exterior */}
      <path
        d="M61 95 L69 177 Q70 186.5 81 186.5 L139 186.5 Q150 186.5 151 177 L159 95 Z"
        fill="rgba(186, 230, 253, 0.10)"
      />

      {/* Glossy Exterior Water Droplets */}
      {[
        { cx: 64, cy: 112, r: 2.1 },
        { cx: 68, cy: 142, r: 2.5 },
        { cx: 66, cy: 168, r: 1.8 },
        { cx: 152, cy: 118, r: 2.3 },
        { cx: 148, cy: 148, r: 1.9 },
        { cx: 150, cy: 170, r: 2.4 }
      ].map((drop, i) => (
        <g key={i}>
          <circle cx={drop.cx} cy={drop.cy} r={drop.r} fill="rgba(224, 242, 254, 0.72)" />
          <circle cx={drop.cx - drop.r * 0.35} cy={drop.cy - drop.r * 0.35} r={drop.r * 0.38} fill="#FFFFFF" />
        </g>
      ))}
    </motion.g>
  );
}

export default function IceLayer({ hasIce = false, liquidTopY = 113 }) {
  const prefersReducedMotion = useReducedMotion();

  if (!hasIce) return null;

  const baseTop = Math.max(66, liquidTopY - 4);

  return (
    <g>
      {/* Cube 1 (-14 deg, top left) */}
      <motion.g
        initial={{ y: -48, opacity: 0, rotate: -26 }}
        animate={
          prefersReducedMotion
            ? { y: 0, opacity: 0.92, rotate: -14 }
            : { y: [0, -3.5, 0], opacity: 0.92, rotate: [-14, -10, -14] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.25 }
            : {
                y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 0.28 }
              }
        }
        style={{ originX: '84px', originY: `${baseTop + 12}px` }}
      >
        <rect
          x="72"
          y={baseTop}
          width="24"
          height="24"
          rx="5"
          fill="rgba(224, 242, 254, 0.42)"
          stroke="#BAE6FD"
          strokeWidth="1.8"
        />
        <polygon
          points={`75,${baseTop + 3} 91,${baseTop + 3} 85,${baseTop + 11} 75,${baseTop + 11}`}
          fill="rgba(255, 255, 255, 0.58)"
        />
      </motion.g>

      {/* Cube 2 (+9 deg, top right) */}
      <motion.g
        initial={{ y: -56, opacity: 0, rotate: 22 }}
        animate={
          prefersReducedMotion
            ? { y: 0, opacity: 0.92, rotate: 9 }
            : { y: [-2, 2.5, -2], opacity: 0.92, rotate: [9, 13, 9] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.25 }
            : {
                y: { duration: 3.1, delay: 0.35, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 3.1, delay: 0.35, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 0.28 }
              }
        }
        style={{ originX: '126px', originY: `${baseTop + 16}px` }}
      >
        <rect
          x="114"
          y={baseTop + 4}
          width="25"
          height="25"
          rx="5"
          fill="rgba(224, 242, 254, 0.42)"
          stroke="#BAE6FD"
          strokeWidth="1.8"
        />
        <polygon
          points={`117,${baseTop + 7} 135,${baseTop + 7} 128,${baseTop + 16} 117,${baseTop + 16}`}
          fill="rgba(255, 255, 255, 0.58)"
        />
      </motion.g>

      {/* Cube 3 (-6 deg, submerged center) */}
      <motion.g
        initial={{ y: -38, opacity: 0, rotate: -14 }}
        animate={
          prefersReducedMotion
            ? { y: 0, opacity: 0.78, rotate: -6 }
            : { y: [0, -2.5, 0], opacity: 0.78, rotate: [-6, -2, -6] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.25 }
            : {
                y: { duration: 2.8, delay: 0.7, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 2.8, delay: 0.7, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: 0.28 }
              }
        }
        style={{ originX: '104px', originY: `${baseTop + 34}px` }}
      >
        <rect
          x="93"
          y={baseTop + 22}
          width="22"
          height="22"
          rx="4.5"
          fill="rgba(224, 242, 254, 0.34)"
          stroke="#7DD3FC"
          strokeWidth="1.5"
        />
        <rect x="96" y={baseTop + 25} width="8" height="7" rx="2" fill="rgba(255, 255, 255, 0.5)" />
      </motion.g>
    </g>
  );
}
