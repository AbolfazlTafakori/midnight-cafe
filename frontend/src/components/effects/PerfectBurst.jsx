/**
 * Golden Sparkle Ring Explosion for Perfect Serves (Fixed Non-Layout-Shifting Overlay)
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PerfectBurst({ trigger = false }) {
  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-40 overflow-hidden">
      <AnimatePresence>
        {trigger && (
          <motion.div
            key="perfect-burst"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex items-center justify-center"
          >
            {/* Expanding Ring */}
            <motion.div
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="w-48 h-48 rounded-full border-4 border-amber-400 shadow-[0_0_30px_#F59E0B]"
            />

            {/* Radiating Sparkles */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 360) / 8;
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                  animate={{
                    x: Math.cos((angle * Math.PI) / 180) * 110,
                    y: Math.sin((angle * Math.PI) / 180) * 110,
                    scale: [0, 1.4, 0],
                    opacity: [1, 1, 0]
                  }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="absolute w-3.5 h-3.5 bg-amber-300 rounded-full shadow-[0_0_10px_#FDE047]"
                />
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
