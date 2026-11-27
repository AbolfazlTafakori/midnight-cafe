/**
 * Animated Toast Notification Container for Midnight Cafe
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export default function Toast({ toasts = [] }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-3 inset-x-3 sm:bottom-6 sm:left-6 sm:right-auto z-50 flex flex-col gap-2 sm:max-w-sm pointer-events-none pb-safe">
      <AnimatePresence>
        {toasts.map((t) => {
          const icon =
            t.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : t.type === 'danger' ? (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-amber-400 shrink-0" />
            );

          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
              className="ui-toast flex items-center gap-3 pointer-events-auto"
            >
              {icon}
              <span className="text-xs md:text-sm text-[var(--text-primary)] leading-snug">
                {t.message}
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
