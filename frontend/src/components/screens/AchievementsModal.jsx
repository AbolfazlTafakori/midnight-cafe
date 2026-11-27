/**
 * AchievementsModal — 18 Commercial Trophies & Rewards Hall ("تالار افتخارات") (V7.0)
 */

import React, { useMemo } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Coffee,
  Coins,
  Compass,
  Crown,
  Flame,
  Gift,
  Heart,
  Lock,
  MessageCircle,
  Palette,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Trophy,
  UserPlus,
  Users,
  Zap
} from 'lucide-react';
import Modal from '../ui/Modal';
import ProgressBar from '../ui/ProgressBar';
import { useGame } from '../../context/GameContext';
import { toPersianDigits } from '../../utils/format';

const ACH_ICONS = {
  coffee: Coffee,
  sparkles: Sparkles,
  crown: Crown,
  flame: Flame,
  zap: Zap,
  compass: Compass,
  book: BookOpen,
  gift: Gift,
  heart: Heart,
  message: MessageCircle,
  smile: Smile,
  users: Users,
  userplus: UserPlus,
  star: Star,
  palette: Palette,
  shield: ShieldCheck,
  trophy: Trophy
};

export default function AchievementsModal({ isOpen, onClose }) {
  const { achievements = [], playerProfile } = useGame();

  const unlockedSet = useMemo(
    () => new Set(Array.isArray(playerProfile?.unlockedAchievements) ? playerProfile.unlockedAchievements : []),
    [playerProfile?.unlockedAchievements]
  );

  const sortedAchievements = useMemo(
    () => [...achievements].sort((a, b) => (a.order || 0) - (b.order || 0)),
    [achievements]
  );

  const totalCount = sortedAchievements.length || 18;
  const unlockedCount = sortedAchievements.filter((a) => unlockedSet.has(a.id)).length;
  const totalBonusCoinsEarned = sortedAchievements
    .filter((a) => unlockedSet.has(a.id))
    .reduce((sum, a) => sum + (a.rewardCoins || 0), 0);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="تالار افتخارات و دستاوردهای کافه"
      subtitle="با سرو بی‌نقص، آشنایی با ۵۰ مهمان، هدیه خوش‌آمد و ارتقای کیوسک تمام ۱۸ مدال را آزاد کنید."
      maxWidth="max-w-4xl"
    >
      <div className="space-y-4 text-right">
        {/* Progress Header Card */}
        <div className="p-3.5 sm:p-4 rounded-2xl ui-panel-inner space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/45 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Trophy size={20} />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black text-[var(--text-primary)]">
                  {toPersianDigits(unlockedCount)} از {toPersianDigits(totalCount)} دستاورد آزاد شده
                </h4>
                <p className="text-[11px] font-semibold text-[var(--text-muted)] tabular-nums">
                  پاداش کل دریافتی از تالار افتخارات: {toPersianDigits(totalBonusCoinsEarned)} سکه
                </p>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-500/15 border border-amber-500/40 text-amber-600 dark:text-amber-400 tabular-nums">
              {toPersianDigits(Math.round((unlockedCount / Math.max(1, totalCount)) * 100))}٪ تکمیل
            </span>
          </div>

          <ProgressBar
            value={unlockedCount}
            max={totalCount}
            color="linear-gradient(90deg, #f59e0b, #10b981)"
            height="h-2.5"
          />
        </div>

        {/* 18 Achievements Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sortedAchievements.map((ach) => {
            const isUnlocked = unlockedSet.has(ach.id);
            const IconComp = ACH_ICONS[ach.iconKey] || Trophy;

            return (
              <div
                key={ach.id}
                className={`p-3.5 rounded-2xl border-2 flex flex-col justify-between gap-2.5 transition ${
                  isUnlocked
                    ? 'border-amber-500/55 bg-amber-500/8 shadow-md'
                    : 'border-[var(--border-soft)] bg-[var(--surface-elevated)] opacity-75'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                      isUnlocked
                        ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 border-amber-300 shadow-sm'
                        : 'bg-[var(--surface)] border-[var(--border-soft)] text-[var(--text-muted)]'
                    }`}
                  >
                    {isUnlocked ? <IconComp size={18} strokeWidth={2.3} /> : <Lock size={16} />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <h5 className="text-xs font-black text-[var(--text-primary)] truncate">
                        {ach.titleFa}
                      </h5>
                      {isUnlocked && (
                        <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed mt-1">
                      {ach.descriptionFa}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[var(--border-divider)] flex items-center justify-between gap-2 text-[10px] font-extrabold">
                  <span
                    className={`px-2 py-0.5 rounded-full border ${
                      isUnlocked
                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-600 dark:text-emerald-400'
                        : 'bg-[var(--surface)] border-[var(--border-soft)] text-[var(--text-muted)]'
                    }`}
                  >
                    {isUnlocked ? 'باز شده ✓' : 'قفل'}
                  </span>

                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 tabular-nums">
                    <Coins size={11} />
                    <span>+{toPersianDigits(ach.rewardCoins)} سکه</span>
                    {ach.rewardXp > 0 && (
                      <span className="text-[var(--text-muted)]">• +{toPersianDigits(ach.rewardXp)} XP</span>
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
