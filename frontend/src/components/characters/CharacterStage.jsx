/**
 * CharacterStage & StageCustomerAvatar (V4 Strict Zone B & Zone C — Zero CLS / Zero Jump)
 * - Strictly presentational (zero patience timers).
 * - Uses fixed vertical dimensions so ordering -> reacting -> next customer causes 0px layout shift.
 * - Evaluates both `serveOutcome` and backend `reactionMood` (`delighted` / `impatient` / `angry`) accurately.
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Check,
  AlertTriangle,
  FastForward,
  Flame,
  Snowflake,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  XCircle,
  Crown,
  Star,
  Zap,
  MessageCircle,
  PauseCircle,
  ArrowRight,
  Gift,
  Heart,
  Coins
} from 'lucide-react';
import CharacterRig from './CharacterRig';
import Cup from '../drink/Cup';
import WelcomeGiftIcon from '../scene/props/WelcomeGiftIcons';
import { useTypewriter } from '../../hooks/useTypewriter';
import { formatPercent, toPersianDigits } from '../../utils/format';
import { getIngredientName } from '../../data/ingredientsData';

function isPositiveReaction(serveOutcome, reactionMood) {
  return (
    serveOutcome === 'perfect' ||
    serveOutcome === 'close' ||
    reactionMood === 'delighted' ||
    reactionMood === 'happy' ||
    reactionMood === 'perfect'
  );
}

const TEMPERAMENT_BADGE_STYLES = {
  amber: 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/45',
  rose: 'bg-rose-500/20 text-rose-600 dark:text-rose-300 border-rose-500/45',
  sky: 'bg-sky-500/18 text-sky-600 dark:text-sky-300 border-sky-500/45',
  violet: 'bg-purple-500/20 text-purple-600 dark:text-purple-300 border-purple-500/45',
  emerald: 'bg-emerald-500/18 text-emerald-600 dark:text-emerald-300 border-emerald-500/45',
  indigo: 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border-indigo-500/45',
  cyan: 'bg-cyan-500/18 text-cyan-600 dark:text-cyan-300 border-cyan-500/45'
};

const ORDER_CONTEXT_TAGS = {
  remembered_love: {
    label: 'خاطره‌ی خوش قبلی ♥',
    className: 'bg-rose-500/15 text-rose-500 dark:text-rose-300 border-rose-500/35'
  },
  spontaneous_random: {
    label: 'هوس جدید امشب ✨',
    className: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-500/35'
  },
  daily_special: {
    label: 'پیشنهاد ویژه امشب ★',
    className: 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/40'
  },
  weather_craving: {
    label: 'مناسب هوای امشب',
    className: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/35'
  }
};

export function StageCustomerAvatar({
  customer,
  patienceRatio = 1,
  reactionText = null,
  reactionMood = null,
  chatMood = null,
  isChatOpen = false,
  giftMood = null,
  isGiftOpen = false,
  deliveredGiftProp = null,
  serveOutcome = null,
  turnPhase = 'ordering',
  servedCup = null,
  hasGoldenCup = false,
  className = ''
}) {
  if (!customer) return null;

  const isReacting = turnPhase === 'reacting' || Boolean(reactionText);
  const isExiting = turnPhase === 'exiting';
  const pProfile = customer.personalityProfile || {};
  const impThreshold = customer.impatienceThreshold ?? pProfile.impatienceThreshold ?? 0.30;
  const isWaitingLowPatience = !isReacting && !isChatOpen && !isGiftOpen && patienceRatio <= impThreshold;
  const impatienceExpr =
    pProfile.temperament === 'irritable' && patienceRatio <= 0.14 ? 'angry' : 'impatient';
  const expression =
    (isChatOpen && chatMood) ||
    (isGiftOpen && giftMood) ||
    reactionMood ||
    (isWaitingLowPatience ? impatienceExpr : customer.mood || 'neutral');
  const isPositive = isPositiveReaction(serveOutcome, reactionMood);
  const isGrumpy = serveOutcome === 'wrong' || serveOutcome === 'timeout' || reactionMood === 'angry' || reactionMood === 'grumpy';

  const rigMotion = isExiting
    ? { x: -90, y: [0, -4, 4], opacity: 0 }
    : isReacting && isPositive
      ? { x: 0, y: [0, -6, 0], opacity: 1 }
      : isReacting && isGrumpy
        ? { x: [0, -5, 5, -3, 0], y: 0, opacity: 1 }
        : { x: 0, y: [0, -2, 0], opacity: 1 };

  const rigTransition = isExiting
    ? { duration: 0.24, ease: 'easeIn' }
    : isReacting
      ? { duration: 0.35, ease: 'easeOut' }
      : {
          x: { duration: 0.4, ease: 'easeOut' },
          opacity: { duration: 0.28 },
          y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        };

  return (
    <div className={`relative w-full h-[155px] sm:h-[175px] md:h-[200px] lg:h-[210px] flex items-end justify-center overflow-hidden select-none ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={customer.slotKey || customer.id || `${customer.characterId}-${customer.targetRecipeId}`}
          initial={{ x: 90, y: 10, opacity: 0 }}
          animate={rigMotion}
          exit={{ x: -90, opacity: 0 }}
          transition={rigTransition}
          className="relative flex items-end justify-center"
        >
          {/* Customer Character Rig ONLY */}
          <div className="w-[140px] h-[155px] sm:w-[162px] sm:h-[175px] md:w-[180px] md:h-[195px] lg:w-[190px] lg:h-[205px] flex items-end justify-center">
            <CharacterRig
              characterId={customer.characterId || customer.id}
              expression={expression}
              isTalking={turnPhase === 'ordering'}
              className="w-full h-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* Delivered Welcome Gift sliding cleanly onto wooden counter sill */}
          {deliveredGiftProp?.giftId && turnPhase !== 'exiting' && (
            <motion.div
              key={deliveredGiftProp.id || deliveredGiftProp.giftId}
              initial={{ y: 28, x: -24, scale: 0.55, opacity: 0 }}
              animate={{ y: 0, x: 0, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 250, damping: 18 }}
              className="absolute -right-3 bottom-1 pointer-events-none z-20 flex flex-col items-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: [0, 1, 0], y: -14 }}
                transition={{ duration: 1.4, repeat: 2 }}
                className="flex items-center gap-0.5 text-rose-400"
              >
                <Heart size={10} className="fill-rose-500" />
                <Sparkles size={10} className="text-amber-300" />
              </motion.div>
              <div className="p-1 rounded-xl bg-amber-950/60 border border-amber-400/50 shadow-lg backdrop-blur-xs">
                <WelcomeGiftIcon giftId={deliveredGiftProp.giftId} size={30} />
              </div>
            </motion.div>
          )}

          {/* Delivered Cup ONLY during positive sipping reaction */}
          {turnPhase === 'reacting' && isPositive && servedCup?.base && (
            <motion.div
              initial={{ y: 24, scale: 0.65, opacity: 0 }}
              animate={{ y: 2, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="absolute -left-5 bottom-0 pointer-events-none z-20"
            >
              <Cup
                base={servedCup.base}
                addIns={servedCup.addIns || []}
                topping={servedCup.topping || null}
                hasGoldenCup={hasGoldenCup}
                compact
              />
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function CharacterStage({
  customer,
  patienceRatio = 1,
  reactionText = null,
  reactionMood = null,
  serveOutcome = null,
  turnPhase = 'ordering',
  onSkipReaction,
  isChatOpen = false,
  onOpenChat,
  onCloseChat,
  onSelectChatOption,
  chatResult = null,
  isChatSubmitting = false,
  gifts = {},
  playerCoins = 0,
  isGiftOpen = false,
  onOpenGift,
  onCloseGift,
  onSelectGift,
  giftResult = null,
  isGiftSubmitting = false,
  selectedBase,
  selectedAddIns = [],
  selectedTopping,
  recipes = {},
  ingredients = {},
  isMobileCard = false,
  className = ''
}) {
  const [showRiddleGuide, setShowRiddleGuide] = useState(false);

  useEffect(() => {
    setShowRiddleGuide(false);
  }, [customer?.slotKey, customer?.id, customer?.characterId, customer?.targetRecipeId]);

  const activeText =
    reactionText ||
    (isGiftOpen
      ? giftResult?.reactionText || 'اولین باره اومده کافه‌ت — چی کنار سفارشش بذاری که همیشه یادش بمونه؟'
      : isChatOpen
        ? chatResult?.replyText || customer?.activeConversation?.prompt || ''
        : customer?.orderDialogue || customer?.dialogueFa || customer?.entranceDialogue || '');
  const { displayedText } = useTypewriter(activeText, 14);

  if (!customer) {
    return (
      <div className="w-full min-h-[164px] flex items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/95 p-3.5 text-center text-xs text-[var(--text-muted)] shadow-xl pointer-events-auto">
        در انتظار ورود مشتری بعدی...
      </div>
    );
  }

  const recipeId = customer.targetRecipeId || customer.recipeId;
  const recipe = customer.targetRecipe || recipes?.[recipeId];
  const isRiddle = Boolean(customer.isNarrative) || customer.orderMode === 'riddle';
  const customerName = customer.characterNameFa || customer.nameFa || 'مشتری ویژه';
  const customerRole = customer.characterRoleFa || customer.roleFa || 'مهمان نیمه‌شب';
  const archetype = customer.archetype || 'standard';
  const isDailySpecial = Boolean(customer.isDailySpecial);
  const pProfile = customer.personalityProfile || {};
  const impThreshold = customer.impatienceThreshold ?? pProfile.impatienceThreshold ?? 0.25;
  const orderContext = customer.orderContext || 'favorite';
  const orderContextBadge = ORDER_CONTEXT_TAGS[orderContext] || null;
  const temperamentBadgeStyle =
    TEMPERAMENT_BADGE_STYLES[pProfile.temperamentColor] || TEMPERAMENT_BADGE_STYLES.amber;

  const archetypeBadgeMap = {
    hasty: {
      label: 'عجول ⚡',
      icon: Zap,
      className: 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/45'
    },
    critic: {
      label: 'منتقد سختگیر ⭐',
      icon: Star,
      className: 'bg-rose-500/20 text-rose-600 dark:text-rose-300 border-rose-500/45'
    },
    vip: {
      label: 'مهمان ویژه 👑',
      icon: Crown,
      className: 'bg-purple-500/20 text-purple-600 dark:text-purple-300 border-purple-500/45'
    }
  };
  const activeArchetypeBadge = archetypeBadgeMap[archetype] || null;

  const isReacting = turnPhase === 'reacting' || Boolean(reactionText);
  const isPositive = isPositiveReaction(serveOutcome, reactionMood);
  const isLowPatience = patienceRatio <= Math.max(0.15, impThreshold) && !isReacting;

  const pct = Math.max(0, Math.min(100, Math.round(patienceRatio * 100)));
  const patienceBarColor =
    patienceRatio > Math.max(0.55, impThreshold + 0.1)
      ? 'bg-emerald-500'
      : patienceRatio > impThreshold
        ? 'bg-amber-400'
        : 'bg-rose-500 animate-pulse';

  const requiredBase = recipe?.base;
  const requiredAddIns = recipe?.addIns || [];
  const requiredTopping = recipe?.topping || null;
  const totalRequiredCount = (requiredBase ? 1 : 0) + requiredAddIns.length + (requiredTopping ? 1 : 0);

  const toneStyleMap = {
    'همدلانه': 'bg-rose-500/15 text-rose-500 dark:text-rose-300 border-rose-500/40',
    'شوخ‌طبع': 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/40',
    'شاعرانه': 'bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/40',
    'حرفه‌ای': 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/40'
  };

  if (isGiftOpen && !isReacting) {
    const giftList = Object.values(gifts || {});
    return (
      <div
        className={`relative w-full min-h-[164px] md:max-h-[275px] overflow-y-auto p-3 sm:p-3.5 rounded-2xl border border-amber-500/65 bg-[var(--surface)]/95 shadow-2xl backdrop-blur-md text-right pointer-events-auto flex flex-col justify-between gap-2 ${className}`}
      >
        {/* Top Gift Pause Banner */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[var(--border-divider)] pb-1.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <Gift size={14} className="text-amber-400 shrink-0" />
            <span className="font-black text-xs text-[var(--text-primary)]">{customerName}</span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/35 tabular-nums flex items-center gap-1">
              <Coins size={10} />
              <span>{toPersianDigits(playerCoins)}</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/15 text-[var(--success)] border border-emerald-500/40 animate-pulse">
            <PauseCircle size={11} />
            <span>هدیه خوش‌آمد • زمان متوقف شد</span>
          </span>
        </div>

        {/* Prompt OR Personalized Heartfelt Reaction */}
        <div
          className={`rounded-xl border px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold leading-relaxed ${
            giftResult
              ? 'bg-emerald-500/10 border-emerald-500/45 text-[var(--text-primary)]'
              : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-primary)]'
          }`}
        >
          «{displayedText || activeText}»
        </div>

        {!giftResult ? (
          <div className="space-y-1.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {giftList.map((g) => {
                const canAfford = playerCoins >= (g.cost || 0);
                return (
                  <button
                    key={g.id}
                    type="button"
                    disabled={isGiftSubmitting || !canAfford}
                    onClick={() => onSelectGift && onSelectGift(g.id)}
                    className={`w-full text-right p-2 rounded-xl border transition flex items-center gap-2 ${
                      canAfford
                        ? 'border-[var(--border-control)] bg-[var(--surface-elevated)] hover:border-amber-400/75 hover:bg-amber-500/10 cursor-pointer'
                        : 'border-[var(--border-soft)] bg-[var(--surface)] opacity-45 cursor-not-allowed'
                    }`}
                  >
                    <div className="shrink-0">
                      <WelcomeGiftIcon giftId={g.id} size={28} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-black text-[var(--text-primary)] truncate">
                          {g.shortNameFa || g.nameFa}
                        </span>
                        <span
                          className={`shrink-0 px-1.5 py-0.5 rounded-full text-[9px] font-black border ${
                            g.cost === 0
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-[var(--success)]'
                              : canAfford
                                ? 'bg-amber-500/15 border-amber-500/40 text-amber-400'
                                : 'bg-rose-500/10 border-rose-500/35 text-[var(--danger)]'
                          }`}
                        >
                          {g.cost === 0 ? 'رایگان' : `${toPersianDigits(g.cost)} سکه`}
                        </span>
                      </div>
                      <p className="text-[9.5px] text-[var(--text-muted)] line-clamp-1 mt-0.5">
                        {g.shortHintFa}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {onCloseGift && (
              <button
                type="button"
                onClick={onCloseGift}
                className="inline-flex items-center gap-1 text-[10px] font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] pt-0.5 cursor-pointer"
              >
                <ArrowRight size={11} />
                <span>انصراف و بازگشت به سفارش</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {giftResult.bondGained > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500/15 text-rose-500 dark:text-rose-300 border border-rose-500/40">
                  +{toPersianDigits(giftResult.bondGained)} صمیمیت ♥
                </span>
              )}
              {giftResult.patienceBoost > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/15 text-[var(--success)] border border-emerald-500/40">
                  +{toPersianDigits(Math.round(giftResult.patienceBoost * 100))}٪ صبوری ⏱
                </span>
              )}
              {giftResult.xpGained > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/15 text-[var(--accent-strong)] border border-amber-500/40">
                  +{toPersianDigits(giftResult.xpGained)} تجربه ✨
                </span>
              )}
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-sky-500/15 text-[var(--info)] border border-sky-500/40">
                خاطره‌ی شب اول ثبت شد ✨
              </span>
            </div>

            {onCloseGift && (
              <button
                type="button"
                onClick={onCloseGift}
                className="ui-btn w-full py-1.5 rounded-xl bg-[var(--accent-soft)] border-[var(--accent-primary)] text-[var(--accent-strong)] hover:opacity-95 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowRight size={13} />
                <span>بازگشت به سفارش</span>
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  if (isChatOpen && customer.activeConversation && !isReacting) {
    return (
      <div
        className={`relative w-full min-h-[164px] md:max-h-[275px] overflow-y-auto p-3 sm:p-3.5 rounded-2xl border border-sky-500/60 bg-[var(--surface)]/95 shadow-2xl backdrop-blur-md text-right pointer-events-auto flex flex-col justify-between gap-2 ${className}`}
      >
        {/* Top Chat Pause Banner */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[var(--border-divider)] pb-1.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <MessageCircle size={14} className="text-sky-400 shrink-0" />
            <span className="font-black text-xs text-[var(--text-primary)]">{customerName}</span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30">
              ♥ {toPersianDigits(customer.bondLevel || 1)}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/15 text-[var(--success)] border border-emerald-500/40 animate-pulse">
            <PauseCircle size={11} />
            <span>در حال گفتگو • زمان متوقف شد</span>
          </span>
        </div>

        {/* Prompt OR Personalized Reply */}
        <div
          className={`rounded-xl border px-2.5 py-2 text-[11px] sm:text-xs font-semibold leading-relaxed ${
            chatResult
              ? chatResult.affinity === 'best'
                ? 'bg-emerald-500/10 border-emerald-500/45 text-[var(--text-primary)]'
                : chatResult.affinity === 'awkward'
                  ? 'bg-rose-500/10 border-rose-500/40 text-[var(--text-primary)]'
                  : 'bg-sky-500/10 border-sky-500/40 text-[var(--text-primary)]'
              : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-primary)]'
          }`}
        >
          «{displayedText || activeText}»
        </div>

        {/* 3 Barista Reply Options OR Feedback + Return */}
        {!chatResult ? (
          <div className="space-y-1.5">
            {(customer.activeConversation.options || []).map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={isChatSubmitting}
                onClick={() => onSelectChatOption && onSelectChatOption(opt.id)}
                className="w-full text-right px-2.5 py-1.5 rounded-xl border border-[var(--border-control)] bg-[var(--surface-elevated)] hover:border-sky-400/70 hover:bg-sky-500/10 transition flex items-start gap-2 cursor-pointer disabled:opacity-50"
              >
                <span
                  className={`shrink-0 px-1.5 py-0.5 rounded-md text-[9px] font-black border mt-0.5 ${
                    toneStyleMap[opt.tone] || 'bg-[var(--accent-soft)] text-[var(--accent-strong)] border-[var(--border-soft)]'
                  }`}
                >
                  {opt.tone}
                </span>
                <span className="text-[11px] font-bold text-[var(--text-primary)] leading-snug">
                  {opt.text}
                </span>
              </button>
            ))}

            {onCloseChat && (
              <button
                type="button"
                onClick={onCloseChat}
                className="inline-flex items-center gap-1 text-[10px] font-bold text-[var(--text-muted)] hover:text-[var(--text-primary)] pt-0.5 cursor-pointer"
              >
                <ArrowRight size={11} />
                <span>انصراف و بازگشت به سفارش</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {chatResult.bondGained > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500/15 text-rose-500 dark:text-rose-300 border border-rose-500/40">
                  +{toPersianDigits(chatResult.bondGained)} صمیمیت ♥
                </span>
              )}
              {chatResult.patienceBoost !== 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${
                    chatResult.patienceBoost > 0
                      ? 'bg-emerald-500/15 text-[var(--success)] border-emerald-500/40'
                      : 'bg-rose-500/15 text-[var(--danger)] border-rose-500/40'
                  }`}
                >
                  {chatResult.patienceBoost > 0 ? '+' : '-'}
                  {toPersianDigits(Math.abs(Math.round(chatResult.patienceBoost * 100)))}٪ صبوری ⏱
                </span>
              )}
              {chatResult.xpGained > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/15 text-[var(--accent-strong)] border border-amber-500/40">
                  +{toPersianDigits(chatResult.xpGained)} تجربه ✨
                </span>
              )}
              {chatResult.repGained > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-sky-500/15 text-[var(--info)] border border-sky-500/40">
                  +{toPersianDigits(chatResult.repGained)} اعتبار
                </span>
              )}
            </div>

            {onCloseChat && (
              <button
                type="button"
                onClick={onCloseChat}
                className="ui-btn w-full py-1.5 rounded-xl bg-[var(--accent-soft)] border-[var(--accent-primary)] text-[var(--accent-strong)] hover:opacity-95 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowRight size={13} />
                <span>بازگشت به سفارش</span>
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full min-h-[164px] p-3 sm:p-3.5 rounded-2xl border shadow-xl backdrop-blur-md text-right pointer-events-auto flex flex-col justify-between transition-colors duration-200 ${
        isReacting
          ? isPositive
            ? 'border-emerald-500/80 bg-emerald-950/95 text-white'
            : 'border-rose-500/80 bg-rose-950/95 text-white'
          : isLowPatience
            ? 'border-rose-500/85 bg-[var(--surface)]/95 text-[var(--text-primary)]'
            : 'border-[var(--border-strong)] bg-[var(--surface)]/95 text-[var(--text-primary)]'
      } ${className}`}
    >
      {/* Subtle Speech Arrow Pointing Right Toward Customer in Zone B (Tablet/Desktop Window Overlay Only) */}
      {!isMobileCard && (
        <span
          aria-hidden="true"
          className={`hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rotate-45 border-r border-t transition-colors duration-200 ${
            isReacting
              ? isPositive
                ? 'border-emerald-500/80 bg-emerald-950/95'
                : 'border-rose-500/80 bg-rose-950/95'
              : isLowPatience
                ? 'border-rose-500/85 bg-[var(--surface)]'
                : 'border-[var(--border-strong)] bg-[var(--surface)]'
          }`}
        />
      )}

      {/* Top Block: Header + Patience + Speech Bubble */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="font-black text-xs sm:text-sm">{customerName}</span>
            <span
              className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                isReacting
                  ? 'bg-amber-500/20 text-amber-200 border-amber-400/30'
                  : 'bg-[var(--accent-soft)] text-[var(--accent-strong)] border-[var(--border-soft)]'
              }`}
            >
              {customerRole}
            </span>
            {!isReacting && pProfile?.temperamentShortLabel && (
              <span
                title={pProfile.ethicalCode || pProfile.temperamentLabel}
                aria-label={`${pProfile.temperamentLabel || ''}: ${pProfile.ethicalCode || ''}`}
                className={`inline-flex items-center gap-0.5 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full border shrink-0 cursor-help ${temperamentBadgeStyle}`}
              >
                <span>{pProfile.temperamentShortLabel}</span>
              </span>
            )}
            {customer.isNewcomer && !isReacting && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-500 dark:text-amber-300 border border-amber-500/45 shrink-0">
                <span>مهمان جدید ✨</span>
              </span>
            )}
            {customer.rememberedGift && !customer.isNewcomer && !isReacting && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-500 dark:text-rose-300 border border-rose-500/40 shrink-0">
                <span>هدیه شب اول را به یاد دارد ♥</span>
              </span>
            )}
            {customer.bondLevel > 0 && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30 shrink-0">
                ♥ {toPersianDigits(customer.bondLevel)}
              </span>
            )}
            {activeArchetypeBadge && (
              <span
                className={`inline-flex items-center gap-0.5 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full border shrink-0 ${activeArchetypeBadge.className}`}
              >
                <span>{activeArchetypeBadge.label}</span>
              </span>
            )}
            {!isReacting && customer.isNewcomer && !customer.hasGifted && onOpenGift && (
              <button
                type="button"
                onClick={onOpenGift}
                className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-600 dark:text-amber-300 border border-amber-500/50 animate-pulse transition cursor-pointer shrink-0"
              >
                <Gift size={11} />
                <span>هدیه خوش‌آمد 🎁</span>
              </button>
            )}
            {!isReacting && customer.isNewcomer && customer.hasGifted && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/35 shrink-0">
                <span>✓ هدیه خوش‌آمد تقدیم شد</span>
              </span>
            )}
            {!isReacting && customer.hasChatted && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-[var(--success)] border border-emerald-500/35 shrink-0">
                <span>✓ گفتگو انجام شد</span>
              </span>
            )}
            {!isReacting && !customer.hasChatted && customer.activeConversation && onOpenChat && (
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-sky-500/15 hover:bg-sky-500/25 text-sky-600 dark:text-sky-300 border border-sky-500/45 transition cursor-pointer shrink-0"
              >
                <MessageCircle size={11} />
                <span>گفتگو 💬</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {recipe && (
              <span
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  recipe.temperature === 'cold'
                    ? isReacting
                      ? 'bg-sky-500/25 text-sky-200'
                      : 'bg-sky-500/15 text-[var(--info)]'
                    : isReacting
                      ? 'bg-orange-500/25 text-orange-200'
                      : 'bg-[var(--accent-soft)] text-[var(--accent-strong)]'
                }`}
              >
                {recipe.temperature === 'cold' ? <Snowflake size={10} /> : <Flame size={10} />}
                <span>{recipe.temperature === 'cold' ? 'سرد' : 'داغ'}</span>
              </span>
            )}

            <span
              className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ${
                isLowPatience || archetype === 'hasty'
                  ? 'bg-rose-500/20 text-[var(--danger)] animate-pulse'
                  : isReacting
                    ? 'bg-black/25 text-white/90'
                    : 'bg-[var(--surface-elevated)] text-[var(--text-secondary)] border border-[var(--border-soft)]'
              }`}
            >
              <Clock size={10} />
              <span>{formatPercent(patienceRatio)}</span>
            </span>
          </div>
        </div>

        {/* Patience Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-black/20 overflow-hidden mb-2">
          <div
            className={`h-full rounded-full transition-all duration-150 ${patienceBarColor}`}
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Returning Customer Gift Memory Callback Notice */}
        {!isReacting && customer.rememberedGift && !customer.isNewcomer && customer.visitCount >= 1 && customer.visitCount <= 2 && customer.entranceDialogue && (
          <div className="mb-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-rose-500 dark:text-rose-300 leading-snug">
            «{customer.entranceDialogue}»
          </div>
        )}

        {/* Fixed-height Speech / Reaction Dialogue Box */}
        <div
          className={`rounded-xl border px-2.5 py-2 mb-2 min-h-[46px] flex items-center justify-between gap-2 ${
            isReacting ? 'bg-black/25 border-white/15' : 'bg-[var(--surface-elevated)] border-[var(--border-soft)]'
          }`}
        >
          <p className="text-[11px] sm:text-xs font-semibold leading-relaxed line-clamp-3">
            «{displayedText || activeText}»
          </p>

          {isReacting && onSkipReaction && (
            <button
              type="button"
              onClick={onSkipReaction}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-[11px] font-extrabold text-white transition cursor-pointer"
            >
              <span>بعدی</span>
              <FastForward size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Bottom Block (Fixed height slot so card NEVER collapses vertically) */}
      <div className="min-h-[42px] flex flex-col justify-end">
        {isReacting ? (
          <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold px-1 py-1">
            <span className="inline-flex items-center gap-1.5">
              {isPositive ? (
                <CheckCircle2 size={14} className="text-emerald-300" />
              ) : (
                <XCircle size={14} className="text-rose-300" />
              )}
              <span>
                {serveOutcome === 'perfect'
                  ? 'سرو بی‌نقص!'
                  : serveOutcome === 'close'
                    ? 'طعم نزدیک به سفارش'
                    : serveOutcome === 'timeout'
                      ? 'اتمام زمان انتظار'
                      : 'نوشیدنی اشتباه بود'}
              </span>
            </span>
            <span className="text-[10px] opacity-80">در حال آماده شدن برای نفر بعد...</span>
          </div>
        ) : recipe ? (
          !isRiddle ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-[var(--text-muted)]">
                <span className="text-[var(--accent-strong)] font-extrabold inline-flex flex-wrap items-center gap-1.5">
                  <span>سفارش: {recipe.nameFa}</span>
                  {orderContextBadge && (
                    <span className={`px-1.5 py-0.5 rounded-md border text-[9px] font-black ${orderContextBadge.className}`}>
                      {orderContext === 'daily_special' && isDailySpecial
                        ? 'پیشنهاد ویژه امشب ★ +۳۰٪'
                        : orderContextBadge.label}
                    </span>
                  )}
                  {isDailySpecial && orderContext !== 'daily_special' && (
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-500 dark:text-amber-300 text-[9px] font-black">
                      ویژه +۳۰٪
                    </span>
                  )}
                </span>
                <span className="shrink-0">{toPersianDigits(totalRequiredCount)} قلم ماده</span>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {requiredBase && (() => {
                  const done = selectedBase === requiredBase;
                  return (
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        done
                          ? 'bg-emerald-500/15 border-emerald-500/50 text-[var(--success)]'
                          : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {done && <Check size={10} />}
                      <span>{getIngredientName(requiredBase, ingredients)}</span>
                    </span>
                  );
                })()}

                {requiredAddIns.map((addId) => {
                  const done = selectedAddIns.includes(addId);
                  return (
                    <span
                      key={addId}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        done
                          ? 'bg-emerald-500/15 border-emerald-500/50 text-[var(--success)]'
                          : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {done && <Check size={10} />}
                      <span>{getIngredientName(addId, ingredients)}</span>
                    </span>
                  );
                })}

                {requiredTopping && (() => {
                  const done = selectedTopping === requiredTopping;
                  return (
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                        done
                          ? 'bg-emerald-500/15 border-emerald-500/50 text-[var(--success)]'
                          : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {done && <Check size={10} />}
                      <span>{getIngredientName(requiredTopping, ingredients)}</span>
                    </span>
                  );
                })()}
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex flex-wrap items-center gap-1 text-[10px] font-extrabold text-[var(--info)]">
                  <Sparkles size={11} />
                  <span>سفارش معمایی • {toPersianDigits(totalRequiredCount)} قلم</span>
                  {orderContextBadge && (
                    <span className={`px-1.5 py-0.5 rounded-md border text-[9px] font-black ${orderContextBadge.className}`}>
                      {orderContext === 'daily_special' && isDailySpecial
                        ? 'پیشنهاد ویژه امشب ★ +۳۰٪'
                        : orderContextBadge.label}
                    </span>
                  )}
                  {isDailySpecial && orderContext !== 'daily_special' && (
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-500 dark:text-amber-300 text-[9px] font-black">
                      ویژه +۳۰٪
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => setShowRiddleGuide((v) => !v)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold bg-[var(--accent-soft)] hover:opacity-90 text-[var(--accent-strong)] border border-[var(--border-active)]/30 cursor-pointer transition"
                >
                  {showRiddleGuide ? <EyeOff size={11} /> : <Eye size={11} />}
                  <span>{showRiddleGuide ? 'بستن راهنما' : 'نمایش راهنمای مواد'}</span>
                </button>
              </div>
              {showRiddleGuide && (
                <div className="text-[10px] sm:text-[11px] font-bold text-[var(--accent-strong)] bg-[var(--accent-soft)] border border-[var(--border-active)]/40 rounded-lg px-2 py-1">
                  {customer.hintFa || recipe.nameFa}
                </div>
              )}
            </div>
          )
        ) : null}

        {isLowPatience && !isReacting && (
          <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-[var(--danger)]">
            <AlertTriangle size={11} />
            <span>حوصله مشتری رو به اتمام است!</span>
          </div>
        )}
      </div>
    </div>
  );
}
