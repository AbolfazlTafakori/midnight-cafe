/**
 * CafeDiary — Living Barista Journal, 5-Chapter Archive & Kiosk Life Ledger ("دفترچه خاطرات کافه")
 * Midnight Cafe V6.0
 */

import React, { useState, useMemo } from 'react';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Calendar,
  CheckCircle2,
  Coffee,
  Coins,
  Crown,
  Feather,
  Gift,
  Heart,
  KeyRound,
  Lock,
  Play,
  RotateCcw,
  ScrollText,
  Sparkles,
  Trophy,
  Wallet,
  Wrench
} from 'lucide-react';
import Modal from '../ui/Modal';
import ProgressBar from '../ui/ProgressBar';
import WelcomeGiftIcon from '../scene/props/WelcomeGiftIcons';
import { useGame } from '../../context/GameContext';
import { toPersianDigits } from '../../utils/format';

const MILESTONE_ICONS = {
  key: KeyRound,
  wrench: Wrench,
  badge: BadgeCheck,
  wallet: Wallet,
  trophy: Trophy,
  crown: Crown
};

const TABS = [
  { id: 'diary', label: 'دفتر خاطرات شبانه', icon: Feather },
  { id: 'chapters', label: 'فصل‌های داستان', icon: BookOpen },
  { id: 'milestones', label: 'مسیر زندگی و حساب کیوسک', icon: Award }
];

export default function CafeDiary({ isOpen, onClose }) {
  const {
    storyData,
    playerProfile,
    setActiveScreen,
    setActiveInterlude
  } = useGame();

  const [activeTab, setActiveTab] = useState('diary');

  const chapters = storyData?.chapters || [];
  const lifeMilestones = useMemo(
    () => [...(storyData?.lifeMilestones || [])].sort((a, b) => (a.order || 0) - (b.order || 0)),
    [storyData]
  );

  const currentNight = playerProfile?.unlockedNight || playerProfile?.highestNight || 1;
  const highestNightUnlocked = playerProfile?.highestNight || currentNight;
  const seenMilestones = playerProfile?.seenStoryMilestones || [];
  const hasCafeDeed = Boolean(playerProfile?.ownedCafeDeed);
  const totalLifetimeCoins = playerProfile?.totalLifetimeCoins ?? playerProfile?.coins ?? 0;
  const giftedCharacters = playerProfile?.giftedCharacters || {};
  const giftedCount = Object.keys(giftedCharacters).length;
  const claimedMilestones = playerProfile?.lifeMilestonesClaimed || [];

  const diaryEntries = useMemo(() => {
    const raw = Array.isArray(playerProfile?.diaryEntries) ? playerProfile.diaryEntries : [];
    return raw;
  }, [playerProfile?.diaryEntries]);

  const unlockedMilestonesCount = useMemo(() => {
    return lifeMilestones.filter((m) => {
      if (claimedMilestones.includes(m.id)) return true;
      return m.requiresDeed
        ? hasCafeDeed
        : currentNight >= (m.targetNight || 1) && totalLifetimeCoins >= (m.targetCoins || 0);
    }).length;
  }, [lifeMilestones, claimedMilestones, hasCafeDeed, currentNight, totalLifetimeCoins]);

  const handleReplayIntro = () => {
    onClose();
    setActiveScreen('intro');
  };

  const handleReplayChapter = (chapter) => {
    onClose();
    setActiveInterlude({ milestone: chapter });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="دفترچه خاطرات و زندگی کافه‌داری"
      subtitle="یادداشت‌های نیمه‌شب، خاطره‌های مهمانان و مسیر رسیدن به سند مالکیت کیوسک"
      maxWidth="max-w-3xl"
    >
      <div className="space-y-4 text-right">
        {/* Top Kiosk Ownership & Lifetime Progress Banner */}
        <div
          className={`p-3.5 sm:p-4 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            hasCafeDeed
              ? 'border-amber-500/60 bg-amber-500/10'
              : 'border-[var(--border-soft)] bg-[var(--surface-elevated)]'
          }`}
        >
          <div className="flex items-start sm:items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${
                hasCafeDeed
                  ? 'border-amber-400 bg-amber-500/20 text-amber-400'
                  : 'border-[var(--border-control)] bg-[var(--surface)] text-[var(--accent-strong)]'
              }`}
            >
              {hasCafeDeed ? <Award size={22} /> : <ScrollText size={20} />}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-black text-xs sm:text-sm text-[var(--text-primary)]">
                  {hasCafeDeed
                    ? 'سند رسمی کیوسک «کافه نیمه‌شب» در دست شماست!'
                    : `کیوسک اجاره‌ای • شب ${toPersianDigits(currentNight)} از ۳۰`}
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[11px] font-bold text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1">
                  <Coins size={12} className="text-amber-400" />
                  <span>درآمد کل عمر کافه: {toPersianDigits(totalLifetimeCoins)} سکه</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Gift size={12} className="text-pink-400" />
                  <span>هدایای خوش‌آمد: {toPersianDigits(giftedCount)} از ۵۰</span>
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReplayIntro}
            className="ui-btn px-3 py-2 rounded-xl border border-[var(--border-control)] bg-[var(--surface)] hover:border-amber-500/50 text-xs font-extrabold text-[var(--text-primary)] flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
          >
            <RotateCcw size={14} className="text-amber-400" />
            <span>تماشای دوباره داستان کافه</span>
          </button>
        </div>

        {/* 3-Tab Segmented Navigation */}
        <div
          role="tablist"
          aria-label="بخش‌های دفترچه کافه"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 rounded-2xl border border-[var(--border-divider)] bg-[var(--surface-elevated)]"
        >
          {TABS.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            const badgeText =
              tab.id === 'diary'
                ? toPersianDigits(diaryEntries.length)
                : tab.id === 'chapters'
                  ? `${toPersianDigits(chapters.length || 5)} فصل`
                  : `${toPersianDigits(unlockedMilestonesCount)} از ${toPersianDigits(lifeMilestones.length || 6)}`;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-xl text-xs font-extrabold flex items-center justify-between sm:justify-center gap-1.5 transition cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-strong)] border border-[var(--accent)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] border border-transparent'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 truncate">
                  <TabIcon size={14} className="shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-black shrink-0 ${
                    isActive
                      ? 'bg-amber-500/20 text-[var(--accent-strong)]'
                      : 'bg-[var(--surface)] text-[var(--text-muted)]'
                  }`}
                >
                  {badgeText}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Living Nightly Barista Journal */}
        {activeTab === 'diary' && (
          <div role="tabpanel" aria-label="دفتر خاطرات شبانه" className="space-y-3">
            {diaryEntries.length === 0 ? (
              <div className="p-6 rounded-2xl border border-dashed border-[var(--border-control)] bg-[var(--surface-elevated)] text-center space-y-2.5">
                <div className="w-11 h-11 mx-auto rounded-2xl border border-amber-500/35 bg-amber-500/10 flex items-center justify-center text-amber-400">
                  <Feather size={20} />
                </div>
                <h5 className="text-sm font-black text-[var(--text-primary)]">
                  صفحه اول دفترچه منتظر اولین شب کاری است
                </h5>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-md mx-auto">
                  از امشب با بالا رفتن کرکره، انتخاب‌های پیش از شیفت، هدیه‌های خوش‌آمد به تازه‌واردها و گزارش هر شب خودکار اینجا ثبت می‌شوند.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {diaryEntries.map((entry, idx) => {
                  const isGift = entry.type === 'welcome_gift';
                  const isReflection = entry.type === 'reflection';

                  return (
                    <article
                      key={entry.id || `entry_${idx}`}
                      className={`p-3.5 sm:p-4 rounded-2xl border transition ${
                        isGift
                          ? 'border-pink-500/40 bg-pink-500/5'
                          : isReflection
                            ? 'border-amber-500/45 bg-amber-500/5'
                            : 'border-[var(--border-divider)] bg-[var(--surface-elevated)]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {isGift && entry.giftId ? (
                            <div className="w-8 h-8 rounded-xl border border-pink-400/40 bg-[var(--surface)] flex items-center justify-center shrink-0">
                              <WelcomeGiftIcon giftId={entry.giftId} size={22} />
                            </div>
                          ) : (
                            <div
                              className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${
                                isReflection
                                  ? 'border-amber-500/40 bg-amber-500/15 text-amber-400'
                                  : 'border-emerald-500/35 bg-emerald-500/12 text-emerald-400'
                              }`}
                            >
                              {isReflection ? <Feather size={15} /> : <Coffee size={15} />}
                            </div>
                          )}

                          <div className="min-w-0">
                            <h5 className="text-xs sm:text-sm font-black text-[var(--text-primary)] truncate">
                              {entry.titleFa}
                            </h5>
                            <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                  isGift
                                    ? 'bg-pink-500/12 border-pink-400/35 text-pink-300'
                                    : isReflection
                                      ? 'bg-amber-500/15 border-amber-500/35 text-[var(--accent-strong)]'
                                      : 'bg-emerald-500/12 border-emerald-500/35 text-emerald-400'
                                }`}
                              >
                                {isGift
                                  ? 'خاطره هدیه خوش‌آمد'
                                  : isReflection
                                    ? entry.tagFa || 'یادداشت پیش از کرکره'
                                    : entry.tagFa || 'گزارش پایان‌شب'}
                              </span>

                              {isGift && entry.matched && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300">
                                  <Heart size={10} />
                                  <span>هدیه دلخواه</span>
                                </span>
                              )}

                              {!isGift && !isReflection && typeof entry.coinsEarned === 'number' && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border-divider)] text-[var(--text-secondary)]">
                                  {toPersianDigits(entry.starsEarned || 0)} ستاره • {toPersianDigits(entry.coinsEarned)} سکه
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border-divider)] text-[var(--text-muted)] shrink-0">
                          <Calendar size={11} />
                          <span>شب {toPersianDigits(entry.nightNumber || 1)}</span>
                        </span>
                      </div>

                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        «{entry.textFa}»
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: 5 Narrative Story Chapters */}
        {activeTab === 'chapters' && (
          <div role="tabpanel" aria-label="فصل‌های داستان" className="space-y-2.5">
            {chapters.map((ch) => {
              const unlocked =
                highestNightUnlocked >= ch.startNight || seenMilestones.includes(ch.id);

              return (
                <div
                  key={ch.id}
                  className={`p-3.5 sm:p-4 rounded-2xl border transition ${
                    unlocked
                      ? 'border-[var(--border-soft)] bg-[var(--surface-elevated)]'
                      : 'border-[var(--border-divider)] bg-[var(--surface)] opacity-75'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      {unlocked ? (
                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                      ) : (
                        <Lock size={15} className="text-[var(--text-muted)] shrink-0" />
                      )}
                      <h5 className="font-extrabold text-xs sm:text-sm text-[var(--text-primary)]">
                        {ch.titleFa}
                      </h5>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full border border-[var(--border-divider)] bg-[var(--surface)] text-[var(--text-secondary)]">
                        شب {toPersianDigits(ch.startNight)} تا {toPersianDigits(ch.endNight)}
                      </span>
                      {unlocked && (
                        <button
                          type="button"
                          onClick={() => handleReplayChapter(ch)}
                          className="text-[11px] px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent)] text-[var(--accent-strong)] font-extrabold flex items-center gap-1 hover:brightness-110 transition cursor-pointer"
                        >
                          <Play size={11} />
                          <span>مرور فصل</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {unlocked ? (
                    <div className="space-y-2">
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {ch.summaryFa}
                      </p>
                      {Array.isArray(ch.beats) && ch.beats.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          {ch.beats.map((beat, idx) => (
                            <div
                              key={`${ch.id}_beat_${idx}`}
                              className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-divider)] space-y-1"
                            >
                              <div className="flex items-center gap-1.5 text-[11px] font-black text-[var(--accent-strong)]">
                                <Sparkles size={11} />
                                <span>{beat.titleFa}</span>
                              </div>
                              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed line-clamp-3">
                                {beat.narrationFa}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-[11px] text-[var(--text-muted)]">
                      با رسیدن به شب {toPersianDigits(ch.startNight)} روایت و رویدادهای این فصل باز می‌شود.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: Concrete Real-Life Kiosk Ledger Milestones */}
        {activeTab === 'milestones' && (
          <div role="tabpanel" aria-label="مسیر زندگی و حساب کیوسک" className="space-y-3">
            {/* Cumulative Financial Ledger Header */}
            <div className="p-3.5 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-divider)]">
                <div className="text-[10px] font-bold text-[var(--text-muted)]">درآمد انباشته عمر کافه</div>
                <div className="text-sm sm:text-base font-black text-amber-400 mt-0.5">
                  {toPersianDigits(totalLifetimeCoins)} سکه
                </div>
              </div>
              <div className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-divider)]">
                <div className="text-[10px] font-bold text-[var(--text-muted)]">پیشرفت تقویم</div>
                <div className="text-sm sm:text-base font-black text-[var(--text-primary)] mt-0.5">
                  شب {toPersianDigits(currentNight)} / ۳۰
                </div>
              </div>
              <div className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-divider)]">
                <div className="text-[10px] font-bold text-[var(--text-muted)]">نقاط عطف تکمیل‌شده</div>
                <div className="text-sm sm:text-base font-black text-emerald-400 mt-0.5">
                  {toPersianDigits(unlockedMilestonesCount)} از {toPersianDigits(lifeMilestones.length || 6)}
                </div>
              </div>
            </div>

            {/* 6 Concrete Milestones */}
            <div className="space-y-2.5">
              {lifeMilestones.map((m) => {
                const IconComp = MILESTONE_ICONS[m.iconKey] || Award;
                const isClaimed =
                  claimedMilestones.includes(m.id) ||
                  (m.requiresDeed
                    ? hasCafeDeed
                    : currentNight >= (m.targetNight || 1) && totalLifetimeCoins >= (m.targetCoins || 0));

                const targetCoins = Math.max(1, m.targetCoins || 1);
                const coinProgressValue = Math.min(totalLifetimeCoins, targetCoins);
                const coinPercent = Math.round((coinProgressValue / targetCoins) * 100);

                return (
                  <div
                    key={m.id}
                    className={`p-3.5 sm:p-4 rounded-2xl border transition ${
                      isClaimed
                        ? 'border-emerald-500/45 bg-emerald-500/8'
                        : 'border-[var(--border-divider)] bg-[var(--surface-elevated)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                            isClaimed
                              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400'
                              : 'border-[var(--border-control)] bg-[var(--surface)] text-amber-400'
                          }`}
                        >
                          <IconComp size={18} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border-divider)] text-[var(--text-muted)]">
                              مرحله {toPersianDigits(m.order)}
                            </span>
                            <h5 className="text-xs sm:text-sm font-black text-[var(--text-primary)]">
                              {m.titleFa}
                            </h5>
                          </div>
                          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed mt-1">
                            {m.subtitleFa}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-black border ${
                          isClaimed
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                            : 'bg-[var(--surface)] border-[var(--border-divider)] text-[var(--text-muted)]'
                        }`}
                      >
                        {isClaimed ? 'تکمیل شده ✓' : 'در مسیر تحقق'}
                      </span>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[var(--border-divider)] space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                        <span className="text-[var(--text-secondary)]">
                          هدف شب: شب {toPersianDigits(m.targetNight)}
                          {currentNight >= m.targetNight ? ' ✓' : ` (فعلی: ${toPersianDigits(currentNight)})`}
                        </span>
                        <span className="text-amber-400">
                          {toPersianDigits(coinProgressValue)} / {toPersianDigits(targetCoins)} سکه ({toPersianDigits(coinPercent)}٪)
                        </span>
                      </div>
                      <ProgressBar
                        value={coinProgressValue}
                        max={targetCoins}
                        color={isClaimed ? 'linear-gradient(90deg, #10b981, #34d399)' : undefined}
                        height="h-2"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
