/**
 * Flying Gold Coin Particle Effect (Strict Fixed Viewport Containment — Zero Overflow)
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CoinFly({ trigger = false }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {trigger && (
          <div className="relative w-full h-full">
            {Array.from({ length: 4 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ left: '50%', top: '60%', scale: 0.6, opacity: 1 }}
                animate={{
                  left: '82%',
                  top: '6%',
                  scale: [0.6, 1.15, 0.4],
                  opacity: [1, 1, 0]
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.75,
                  delay: i * 0.08,
                  ease: 'easeOut'
                }}
                className="absolute w-5 h-5 rounded-full bg-amber-400 border-2 border-amber-200 shadow-[0_0_12px_#F59E0B] flex items-center justify-center font-black text-[10px] text-slate-950"
              >
                🪙
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
