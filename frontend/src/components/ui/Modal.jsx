/**
 * Accessible Cross-Device Animated Modal Overlay (Mobile Sheet + Tablet/Desktop Dialog)
 */

import React, { useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { MODAL_VARIANTS } from '../../data/motion';

export default function Modal({
  isOpen,
  onClose,
  title = '',
  subtitle = '',
  children,
  maxWidth = 'max-w-2xl',
  className = ''
}) {
  const titleId = useId();
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 ui-modal-overlay"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0"
          />

          <motion.div
            variants={MODAL_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            className={`ui-modal w-[calc(100vw-16px)] sm:w-full ${maxWidth} z-10 flex flex-col max-h-[90dvh] sm:max-h-[88dvh] rounded-2xl overflow-hidden ${className}`}
          >
            {/* Sticky Header with Crisp High-Contrast 36x36 Close Button */}
            <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-[var(--border-divider)] flex items-center justify-between gap-2 bg-[var(--surface-elevated)] shrink-0">
              <div className="min-w-0">
                <h3 id={titleId} className="font-extrabold text-sm sm:text-base text-[var(--text-primary)] truncate">
                  {title}
                </h3>
                {subtitle && (
                  <p className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-0.5 line-clamp-2">
                    {subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="بستن"
                title="بستن"
                className="ui-btn ui-icon-btn w-9 h-9 shrink-0 rounded-xl border-[1.5px] border-[var(--border-control)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] transition-colors"
              >
                <X
                  size={18}
                  strokeWidth={2.25}
                  style={{ color: 'var(--text-primary)' }}
                  className="shrink-0"
                />
              </button>
            </div>

            {/* Smooth Overscroll-Contained Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-3.5 sm:p-6 pb-safe">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
