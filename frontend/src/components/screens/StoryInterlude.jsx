/**
 * StoryInterlude — 2-Beat Chapter Milestone & Finale Epilogue Animated Story Card
 * Triggers cleanly before Chapters 1..5 (Nights 1, 7, 13, 19, 25) and on Finale completion.
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, BookOpen, Crown, Newspaper, Play, Sparkles, Store } from 'lucide-react';
import Modal from '../ui/Modal';
import PrimaryButton from '../ui/PrimaryButton';
import ConfettiBurst from '../effects/ConfettiBurst';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import { toPersianDigits } from '../../utils/format';

export default function StoryInterlude() {
  const { activeInterlude, setActiveInterlude, markStoryProgress, startShift } = useGame();
  const { playClick, playLevelUp } = useSound();
  const prefersReducedMotion = useReducedMotion();

  const [beatIndex, setBeatIndex] = useState(0);

  const isOpen = Boolean(activeInterlude?.milestone);
  const milestone = activeInterlude?.milestone;
  const targetNight = activeInterlude?.targetNight ?? null;
  const isFinale = milestone?.id === 'finale';
  const beats = milestone?.beats || [];
  const currentBeat = beats[beatIndex] || beats[0];
  const isLastBeat = beatIndex >= Math.max(0, beats.length - 1);

  useEffect(() => {
    if (isOpen) {
      setBeatIndex(0);
      if (isFinale) {
        try {
          playLevelUp();
        } catch {}
      }
    }
  }, [isOpen, milestone?.id, isFinale, playLevelUp]);

  if (!isOpen || !milestone) return null;

  const ChapterIcon =
    milestone.chapterNumber === 2
      ? Newspaper
      : milestone.chapterNumber === 3
        ? Store
        : milestone.chapterNumber === 5 || isFinale
          ? Crown
          : BookOpen;

  const handleCloseOnly = async () => {
    playClick();
    await markStoryProgress({ milestoneId: milestone.id });
    setActiveInterlude(null);
  };

  const handleContinue = async () => {
    playClick();
    if (!isLastBeat) {
      setBeatIndex((prev) => prev + 1);
      return;
    }

    await markStoryProgress({ milestoneId: milestone.id });
    setActiveInterlude(null);
    if (targetNight) {
      startShift(targetNight, { skipInterlude: true });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCloseOnly}
      title={milestone.titleFa}
      maxWidth="max-w-[500px]"
    >
      <ConfettiBurst trigger={isOpen && isFinale} />

      <div className="flex flex-col gap-4 text-right">
        {/* Stylized Chapter Crest & Atmospheric Header */}
        <div
          className="rounded-2xl border p-4 sm:p-5 text-center space-y-2.5 bg-[var(--surface-elevated)]"
          style={{
            borderColor: milestone.accentColor || 'var(--border-strong)',
            backgroundImage: `radial-gradient(ellipse 90% 70% at 50% 0%, ${(milestone.accentColor || '#F59E0B')}22, transparent 70%)`
          }}
        >
          <div
            className="w-12 h-12 mx-auto rounded-2xl border flex items-center justify-center shadow-sm"
            style={{
              backgroundColor: `${milestone.accentColor || '#F59E0B'}18`,
              borderColor: `${milestone.accentColor || '#F59E0B'}55`,
              color: milestone.accentColor || 'var(--accent)'
            }}
          >
            <ChapterIcon size={24} />
          </div>

          <span className="ui-pill text-[11px] font-extrabold">
            {isFinale
              ? 'پیمان پایانی • شب ۳۰'
              : `داستان فصل ${toPersianDigits(milestone.chapterNumber)} • شروع شب ${toPersianDigits(milestone.triggerNight)}`}
          </span>

          <p className="text-xs text-[var(--text-secondary)] font-medium leading-relaxed">
            {milestone.summaryFa}
          </p>
        </div>

        {/* Interactive 2-Beat Animated Story Panel */}
        <div className="ui-panel-inner p-4 rounded-2xl min-h-[126px] flex flex-col justify-between gap-3">
          <AnimatePresence mode="wait">
            {currentBeat && (
              <motion.div
                key={beatIndex}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-[var(--accent-strong)]">
                    <Sparkles size={13} />
                    <span>{currentBeat.titleFa}</span>
                  </span>
                  <span className="text-[11px] font-bold text-[var(--text-muted)] tabular-nums">
                    {toPersianDigits(beatIndex + 1)} / {toPersianDigits(beats.length)}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                  «{currentBeat.narrationFa}»
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Beat Progress Dots */}
          <div className="flex items-center justify-center gap-2 pt-1">
            {beats.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === beatIndex ? 'w-6 bg-[var(--accent)]' : 'w-2 bg-[var(--border-strong)]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <PrimaryButton
          onClick={handleContinue}
          className="w-full !min-h-[48px] !h-12 rounded-xl text-sm font-extrabold"
        >
          {!isLastBeat ? (
            <>
              <span>ادامه داستان</span>
              <ArrowLeft size={16} />
            </>
          ) : targetNight ? (
            <>
              <Play size={16} className="fill-current" />
              <span>شروع شیفت شب {toPersianDigits(targetNight)}</span>
            </>
          ) : (
            <span>ثبت افتخار در دفترچه خاطرات</span>
          )}
        </PrimaryButton>
      </div>
    </Modal>
  );
}
