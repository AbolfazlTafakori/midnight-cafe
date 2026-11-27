/**
 * Floating Kinetic Score and XP Chips (Strict Fixed Clipped Overlay)
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toPersianDigits } from '../../utils/format';

export default function FloatingScore({ effects = [] }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      <AnimatePresence>
        {effects &&
          effects.map((eff) => (
            <motion.div
              key={eff.id}
              initial={{ opacity: 0, y: 24, scale: 0.8 }}
              animate={{ opacity: [0, 1, 1, 0], y: -64, scale: [0.8, 1.12, 1, 0.9] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.25, ease: 'easeOut' }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
            >
              <div className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-sm shadow-[0_0_15px_rgba(245,158,11,0.6)]">
                +{toPersianDigits(eff.coins)} سکه!
              </div>

              {eff.xp > 0 && (
                <div className="px-2.5 py-0.5 rounded-full bg-blue-500 text-white font-bold text-xs shadow-md">
                  +{toPersianDigits(eff.xp)} XP ⭐
                </div>
              )}
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}
