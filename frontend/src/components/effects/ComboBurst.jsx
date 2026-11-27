/**
 * Combo Burst Flame Indicator (Fixed Inline Layout Width via AnimatePresence mode="wait")
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame } from 'lucide-react';
import { toPersianDigits } from '../../utils/format';

export default function ComboBurst({ streak = 0 }) {
  if (streak < 2) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={streak}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-black text-xs shadow-[0_0_15px_rgba(244,63,94,0.5)] border border-rose-300 whitespace-nowrap"
      >
        <Flame className="w-3.5 h-3.5 fill-slate-950 shrink-0" />
        <span>کمبو ×{toPersianDigits(streak)}</span>
      </motion.div>
    </AnimatePresence>
  );
}
