/**
 * SteamLayer — Silky Translucent Rising Steam Wisps (V4 ViewBox 220x220)
 * Renders ONLY for hot drinks (`base !== null && !hasIce`) and respects `prefers-reduced-motion`.
 */

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function SteamLayer({ isHot = false, surfaceY = 113 }) {
  const prefersReducedMotion = useReducedMotion();

  if (!isHot) return null;

  const baseStartY = Math.max(46, surfaceY - 12);

  return (
    <g pointerEvents="none">
      {[
        { x: 90, sway: -8, dur: 2.3, delay: 0, width: 2.8, opacity: 0.65 },
        { x: 110, sway: 9, dur: 2.6, delay: 0.45, width: 2.4, opacity: 0.58 },
        { x: 130, sway: -7, dur: 2.1, delay: 0.9, width: 2.2, opacity: 0.48 }
      ].map((wisp, idx) => (
        <motion.path
          key={idx}
          d={`M ${wisp.x} ${baseStartY} Q ${wisp.x + wisp.sway} ${baseStartY - 16} ${wisp.x - wisp.sway * 0.5} ${baseStartY - 32} T ${wisp.x + 2} ${baseStartY - 52}`}
          fill="none"
          stroke="var(--cup-empty-stroke)"
          strokeWidth={wisp.width}
          strokeLinecap="round"
          initial={{ opacity: prefersReducedMotion ? 0.35 : 0, y: 0 }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.35, y: -4 }
              : { y: [-2, -20], x: [0, wisp.sway * 0.35, 0], opacity: [0, wisp.opacity, 0] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.2 }
              : { duration: wisp.dur, delay: wisp.delay, repeat: Infinity, ease: 'easeOut' }
          }
        />
      ))}
    </g>
  );
}
