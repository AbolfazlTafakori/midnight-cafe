/**
 * AchievementBanner — Fixed Non-Layout-Shifting Celebratory Trophy Toast (V7.0)
 */

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coins, Sparkles, Trophy } from 'lucide-react';
import { toPersianDigits } from '../../utils/format';

export default function AchievementBanner({ banners = [] }) {
  return (
    <div
      aria-live="polite"
      className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-24px)] max-w-md pointer-events-none flex flex-col gap-2 items-center"
    >
      <AnimatePresence>
        {banners.map((ach) => (
          <motion.div
            key={ach.uid || ach.id}
            initial={{ opacity: 0, y: -20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-amber-400/80 bg-[var(--surface)]/95 backdrop-blur-md shadow-2xl flex items-center justify-between gap-2.5 text-right"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center shrink-0 shadow">
                <Trophy size={18} strokeWidth={2.4} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-[10px] font-extrabold text-[var(--accent-strong)]">
                  <Sparkles size={11} />
                  <span>دستاورد جدید باز شد!</span>
                </div>
                <p className="text-xs sm:text-sm font-black text-[var(--text-primary)] truncate">
                  {ach.titleFa}
                </p>
              </div>
            </div>

            {ach.rewardCoins > 0 && (
              <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/45 text-[var(--accent-strong)] text-xs font-black tabular-nums">
                <Coins size={13} />
                <span>+{toPersianDigits(ach.rewardCoins)}</span>
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
