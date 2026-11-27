/**
 * PreShiftModal — "لحظه‌ی قبل از کرکره" Grounded Slice-of-Life Moment
 * Displayed seamlessly inside GameArena before raising the kiosk metal shutter.
 * Patience timer stays completely frozen until the player starts the shift.
 */

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Feather, Play, Sparkles } from 'lucide-react';
import PrimaryButton from '../ui/PrimaryButton';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import { toPersianDigits } from '../../utils/format';

export default function PreShiftModal() {
  const { activePreShiftVignette, activeShift, beginShiftAfterVignette } = useGame();
  const { playClick } = useSound();
  const prefersReducedMotion = useReducedMotion();

  if (!activePreShiftVignette) return null;

  const choices = activePreShiftVignette.choices || [];
  const hasChoices = choices.length > 0;
  const nightNum = activePreShiftVignette.nightNumber || activeShift?.nightNumber || 1;
  const nightTitle = activeShift?.nightTitleFa || '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="لحظه پیش از شروع شیفت"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 ui-modal-overlay"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg rounded-3xl border-2 border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl overflow-hidden text-right"
      >
        {/* Warm Atmospheric Header */}
        <div
          className="p-4 sm:p-5 border-b border-[var(--border-divider)] bg-[var(--surface-elevated)]"
          style={{
            backgroundImage: 'radial-gradient(ellipse 90% 80% at 50% 0%, rgba(245, 158, 11, 0.14), transparent 72%)'
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-black bg-amber-500/15 border border-amber-500/40 text-amber-400">
              <Clock size={12} />
              <span>{activePreShiftVignette.timeFa}</span>
            </span>

            <span className="text-[11px] font-bold text-[var(--text-muted)]">
              {activePreShiftVignette.atmosphereFa}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
            لحظه‌ی پیش از بالا رفتن کرکره • شب {toPersianDigits(nightNum)}
          </h3>
          {nightTitle && (
            <p className="text-xs font-bold text-[var(--accent-strong)] mt-0.5">{nightTitle}</p>
          )}
        </div>

        {/* Grounded Slice-of-Life Narration */}
        <div className="p-4 sm:p-5 space-y-4">
          <div className="ui-panel-inner p-4 rounded-2xl border border-[var(--border-soft)]">
            <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] leading-loose">
              «{activePreShiftVignette.vignetteFa}»
            </p>
          </div>

          {hasChoices ? (
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--accent-strong)]">
                <Feather size={14} />
                <span>با چه حالی کرکره امشب را بالا می‌کشی؟ (در دفترچه خاطرات ثبت می‌شود)</span>
              </div>

              <div className="space-y-2">
                {choices.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      beginShiftAfterVignette(choice);
                    }}
                    className="w-full text-right p-3 rounded-2xl border border-[var(--border-control)] bg-[var(--surface-elevated)] hover:border-amber-500/65 hover:bg-amber-500/10 transition flex flex-col gap-1 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-extrabold text-[var(--text-primary)]">
                        {choice.labelFa}
                      </span>
                      <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--accent-soft)] text-[var(--accent-strong)] border border-[var(--border-soft)]">
                        {choice.tagFa}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  playClick();
                  beginShiftAfterVignette(null);
                }}
                className="w-full text-center py-1.5 text-[11px] font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer transition"
              >
                رد شدن و بالا کشیدن کرکره
              </button>
            </div>
          ) : (
            <PrimaryButton
              onClick={() => {
                playClick();
                beginShiftAfterVignette(null);
              }}
              className="w-full !min-h-[46px] rounded-xl text-sm font-extrabold"
            >
              <Play size={16} className="fill-current" />
              <span>بالا کشیدن کرکره و شروع شیفت</span>
              <Sparkles size={14} />
            </PrimaryButton>
          )}
        </div>
      </motion.div>
    </div>
  );
}
