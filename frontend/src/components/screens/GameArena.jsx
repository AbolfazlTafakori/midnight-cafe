/**
 * GameArena V4.0 — Real Cafe Kiosk Interior + Cohesive Barista Workbench
 * - Upper Kiosk Stage: Strict 4 non-overlapping horizontal lanes via CafeStage + StageCustomerAvatar + CharacterStage
 * - Lower Workbench: Unified DrinkStation (Compact Espresso Brew Bay w/ zero void + 5/4x2/5 Ingredient Trays)
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Zap } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import CafeStage from '../scene/CafeStage';
import CharacterStage, { StageCustomerAvatar } from '../characters/CharacterStage';
import PreShiftModal from './PreShiftModal';
import DrinkStation from '../drink/DrinkStation';
import FloatingScore from '../effects/FloatingScore';
import PerfectBurst from '../effects/PerfectBurst';
import ErrorShake from '../effects/ErrorShake';
import CoinFly from '../effects/CoinFly';
import { INGREDIENT_COLORS } from '../../data/theme';
import { getNightConfig } from '../../data/nightThemes';
import { toPersianDigits } from '../../utils/format';

export default function GameArena() {
  const {
    activeScreen,
    activeShift,
    nights,
    currentCustomer,
    patienceRatio,
    selectedBase,
    setSelectedBase,
    selectedAddIns,
    setSelectedAddIns,
    selectedTopping,
    setSelectedTopping,
    resetCup,
    serveDrink,
    isServing,
    turnPhase,
    skipReaction,
    lastServeResult,
    floatingEffects,
    playerProfile,
    recipes,
    ingredients,
    gifts,
    activeModal,
    setActiveModal,
    activeInterlude,
    isGamePaused,
    setIsGamePaused,
    onboardingDismissed,
    dismissOnboarding,
    activePreShiftVignette,
    isChatOpen,
    chatResult,
    isChatSubmitting,
    openChat,
    closeChat,
    submitChatChoice,
    isGiftOpen,
    giftResult,
    isGiftSubmitting,
    deliveredGiftProp,
    openGiftTray,
    closeGiftTray,
    submitWelcomeGift
  } = useGame();

  const {
    playPour,
    playClink,
    playSprinkle,
    playTrash,
    playClick,
    startWeatherAmbience,
    stopWeatherAmbience
  } = useSound();

  const [pourStream, setPourStream] = useState(null);
  const [dismissedEventId, setDismissedEventId] = useState(null);
  const pourTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (pourTimerRef.current) clearTimeout(pourTimerRef.current);
    };
  }, []);

  const shiftId = activeShift?.shiftId || null;
  const nightEvent = activeShift?.nightEvent || null;
  const nightData = getNightConfig(nights, activeShift?.nightNumber || 1);
  const nightWeather = activeShift?.weather || nightData?.weather || 'clear';
  const effectiveWeather = nightEvent?.weatherOverride || nightWeather;

  // Reset and auto-fade mid-shift Surprise Night Event announcement toast
  useEffect(() => {
    setDismissedEventId(null);
  }, [shiftId]);

  useEffect(() => {
    if (!nightEvent || activePreShiftVignette || dismissedEventId === shiftId) return undefined;
    const t = setTimeout(() => {
      setDismissedEventId(shiftId);
    }, 5500);
    return () => clearTimeout(t);
  }, [nightEvent, shiftId, activePreShiftVignette, dismissedEventId]);

  // Procedural Weather Ambience synchronized cleanly with shift lifecycle
  useEffect(() => {
    if (activeScreen === 'arena' && shiftId && !isGamePaused && !activePreShiftVignette && !activeInterlude) {
      startWeatherAmbience?.(effectiveWeather);
    } else {
      stopWeatherAmbience?.();
    }
    return () => {
      stopWeatherAmbience?.();
    };
  }, [
    activeScreen,
    shiftId,
    effectiveWeather,
    isGamePaused,
    activePreShiftVignette,
    activeInterlude,
    startWeatherAmbience,
    stopWeatherAmbience
  ]);

  // Desktop keyboard shortcuts (Enter/Space serve, Backspace reset, Esc LIFO close/pause, C codex)
  useEffect(() => {
    if (activeScreen !== 'arena' || !shiftId) return undefined;

    const handleKeyDown = (e) => {
      const targetTag = e.target?.tagName?.toUpperCase();
      if (
        targetTag === 'INPUT' ||
        targetTag === 'TEXTAREA' ||
        targetTag === 'SELECT' ||
        e.target?.isContentEditable
      ) {
        return;
      }

      if (e.key === 'Escape') {
        if (activeInterlude || activePreShiftVignette || activeModal) {
          return;
        }
        e.preventDefault();
        if (isChatOpen) {
          closeChat();
          return;
        }
        if (isGiftOpen) {
          closeGiftTray();
          return;
        }
        setIsGamePaused((prev) => !prev);
        return;
      }

      if (isGamePaused || activePreShiftVignette || activeInterlude || isChatOpen || isGiftOpen) {
        return;
      }

      if ((e.code === 'KeyC' || e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (!activeModal || activeModal === 'codex') {
          e.preventDefault();
          setActiveModal(activeModal === 'codex' ? null : 'codex');
        }
        return;
      }

      if (activeModal) return;

      if (e.key === 'Enter' || e.code === 'Space') {
        if (turnPhase === 'ordering' && !isServing && selectedBase) {
          e.preventDefault();
          serveDrink();
        }
        return;
      }

      if (e.key === 'Backspace') {
        if (
          turnPhase === 'ordering' &&
          !isServing &&
          (selectedBase || selectedAddIns.length > 0 || selectedTopping)
        ) {
          e.preventDefault();
          playTrash();
          setPourStream(null);
          resetCup();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeScreen,
    shiftId,
    activePreShiftVignette,
    activeInterlude,
    activeModal,
    isChatOpen,
    isGiftOpen,
    closeChat,
    closeGiftTray,
    isGamePaused,
    turnPhase,
    isServing,
    selectedBase,
    selectedAddIns,
    selectedTopping,
    setIsGamePaused,
    setActiveModal,
    serveDrink,
    resetCup,
    playTrash
  ]);

  if (!activeShift) return null;

  const equippedUpgrades = playerProfile?.equippedUpgrades ?? playerProfile?.unlockedUpgrades ?? [];
  const hasGoldenCup = equippedUpgrades.includes('golden_cup');
  const nightTheme = activeShift.nightTheme || nightData?.theme || null;

  const triggerPourStream = (ingredientId) => {
    const color = INGREDIENT_COLORS[ingredientId] || '#D97706';
    setPourStream({ color, id: `${ingredientId}-${Date.now()}` });
    if (pourTimerRef.current) clearTimeout(pourTimerRef.current);
    pourTimerRef.current = setTimeout(() => setPourStream(null), 440);
  };

  const handleSelectBase = (baseId) => {
    if (isServing || turnPhase !== 'ordering') return;
    playPour();
    triggerPourStream(baseId);
    setSelectedBase(baseId);
  };

  const handleToggleAddIn = (addInId) => {
    if (isServing || turnPhase !== 'ordering') return;
    const alreadyAdded = selectedAddIns.includes(addInId);
    if (!alreadyAdded && selectedAddIns.length >= 2) return;

    if (!alreadyAdded) {
      if (addInId === 'ice') playClink();
      else if (addInId === 'cinnamon' || addInId === 'mint') playSprinkle();
      else {
        playPour();
        triggerPourStream(addInId);
      }
    } else {
      playClick();
    }

    setSelectedAddIns((prev) =>
      prev.includes(addInId) ? prev.filter((id) => id !== addInId) : prev.length < 2 ? [...prev, addInId] : prev
    );
  };

  const handleToggleTopping = (toppingId) => {
    if (isServing || turnPhase !== 'ordering') return;
    playSprinkle();
    setSelectedTopping((prev) => (prev === toppingId ? null : toppingId));
  };

  const handleReset = () => {
    playTrash();
    setPourStream(null);
    resetCup();
  };

  const isPerfect = lastServeResult?.outcome === 'perfect';
  const isErrorOutcome = lastServeResult?.outcome === 'wrong' || lastServeResult?.outcome === 'timeout';

  // Non-intrusive 3-Step First-Shift Onboarding Spotlight (Night 1 Campaign, first guest only)
  const targetRecipe = currentCustomer?.targetRecipe || null;
  const showOnboarding = Boolean(
    playerProfile?.totalServed === 0 &&
      activeShift?.nightNumber === 1 &&
      !activeShift?.isEndless &&
      (activeShift?.currentCustomerIndex || 0) === 0 &&
      !onboardingDismissed &&
      turnPhase === 'ordering' &&
      !activePreShiftVignette &&
      currentCustomer
  );

  let onboardingStep = 1;
  let onboardingHint = '';
  if (showOnboarding) {
    const reqBase = targetRecipe?.base || null;
    const reqAddIns = targetRecipe?.addIns || [];
    const reqTopping = targetRecipe?.topping || null;
    const hasMatchingBase = reqBase ? selectedBase === reqBase : Boolean(selectedBase);
    const hasMatchingAddIns = reqAddIns.every((id) => selectedAddIns.includes(id));
    const hasMatchingTopping = !reqTopping || selectedTopping === reqTopping;

    if (!hasMatchingBase) {
      onboardingStep = 1;
      const baseLabel =
        ingredients?.bases?.find((b) => b.id === reqBase)?.nameFa || 'پایه مناسب';
      onboardingHint = `مشتری «${targetRecipe?.nameFa || 'نوشیدنی'}» سفارش داده — اول «${baseLabel}» را از قفسه انتخاب کن.`;
    } else if (!hasMatchingAddIns || !hasMatchingTopping) {
      onboardingStep = 2;
      const missingParts = [
        ...reqAddIns
          .filter((id) => !selectedAddIns.includes(id))
          .map((id) => ingredients?.addIns?.find((a) => a.id === id)?.nameFa || id),
        ...(reqTopping && selectedTopping !== reqTopping
          ? [ingredients?.toppings?.find((t) => t.id === reqTopping)?.nameFa || reqTopping]
          : [])
      ].filter(Boolean);
      onboardingHint =
        missingParts.length > 0
          ? `عالی! حالا ${missingParts.join(' و ')} را اضافه کن.`
          : 'افزودنی‌های دستور را تنظیم کن.';
    } else {
      onboardingStep = 3;
      onboardingHint = 'فنجان دقیق و آماده است! دکمه «سرو نوشیدنی» (یا Enter) را بزن.';
    }
  }

  const showNightEventToast = Boolean(
    nightEvent && !activePreShiftVignette && dismissedEventId !== shiftId
  );

  return (
    <div className="relative w-full flex flex-col">
      {/* Global Feedback Particles */}
      <FloatingScore effects={floatingEffects} />
      <PerfectBurst trigger={isPerfect} />
      <CoinFly trigger={isPerfect} />

      {/* Quiet Pre-Shift Slice-of-Life Moment Modal */}
      <PreShiftModal />

      {/* Mid-Shift Surprise Night Event Announcement Toast */}
      <AnimatePresence>
        {showNightEventToast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mb-2.5 px-3.5 py-2.5 rounded-2xl border border-amber-500/45 bg-[var(--surface-elevated)] shadow-lg flex items-center justify-between gap-2 text-right"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0">
                <Zap size={16} />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-black text-amber-600 dark:text-amber-400 truncate">
                  رویداد ویژه امشب: {nightEvent.titleFa}
                </div>
                <div className="text-[11px] font-bold text-[var(--text-secondary)] truncate">
                  {nightEvent.bonusDescFa} — {nightEvent.descriptionFa}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDismissedEventId(shiftId)}
              aria-label="بستن اعلان رویداد"
              className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] shrink-0"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. UPPER KIOSK SCENE: 4 Strict Non-Overlapping Horizontal Lanes + Shift Shutter */}
      <CafeStage
        theme={nightTheme}
        weather={nightWeather}
        nightEvent={nightEvent}
        upgrades={equippedUpgrades}
        showEntranceShutter={!activePreShiftVignette}
        shutterKey={activePreShiftVignette ? 'closed' : activeShift.shiftId}
        customerSlot={
          <StageCustomerAvatar
            customer={currentCustomer}
            patienceRatio={patienceRatio}
            reactionText={lastServeResult?.reactionText}
            reactionMood={lastServeResult?.reactionMood}
            chatMood={chatResult?.mood}
            isChatOpen={isChatOpen}
            giftMood={giftResult?.mood}
            isGiftOpen={isGiftOpen}
            deliveredGiftProp={deliveredGiftProp}
            serveOutcome={lastServeResult?.outcome}
            turnPhase={turnPhase}
            servedCup={lastServeResult?.servedCup}
            hasGoldenCup={hasGoldenCup}
          />
        }
        orderSlot={
          <CharacterStage
            customer={currentCustomer}
            patienceRatio={patienceRatio}
            reactionText={lastServeResult?.reactionText}
            reactionMood={lastServeResult?.reactionMood}
            serveOutcome={lastServeResult?.outcome}
            turnPhase={turnPhase}
            onSkipReaction={skipReaction}
            isChatOpen={isChatOpen}
            onOpenChat={openChat}
            onCloseChat={closeChat}
            onSelectChatOption={submitChatChoice}
            chatResult={chatResult}
            isChatSubmitting={isChatSubmitting}
            gifts={gifts}
            playerCoins={playerProfile?.coins || 0}
            isGiftOpen={isGiftOpen}
            onOpenGift={openGiftTray}
            onCloseGift={closeGiftTray}
            onSelectGift={submitWelcomeGift}
            giftResult={giftResult}
            isGiftSubmitting={isGiftSubmitting}
            selectedBase={selectedBase}
            selectedAddIns={selectedAddIns}
            selectedTopping={selectedTopping}
            recipes={recipes}
            ingredients={ingredients}
          />
        }
      />

      {/* MOBILE DEDICATED ORDER & PATIENCE CARD (< 768px — Clean below counter, zero overlap with character) */}
      <div className="md:hidden mt-2.5">
        <CharacterStage
          isMobileCard
          customer={currentCustomer}
          patienceRatio={patienceRatio}
          reactionText={lastServeResult?.reactionText}
          reactionMood={lastServeResult?.reactionMood}
          serveOutcome={lastServeResult?.outcome}
          turnPhase={turnPhase}
          onSkipReaction={skipReaction}
          isChatOpen={isChatOpen}
          onOpenChat={openChat}
          onCloseChat={closeChat}
          onSelectChatOption={submitChatChoice}
          chatResult={chatResult}
          isChatSubmitting={isChatSubmitting}
          gifts={gifts}
          playerCoins={playerProfile?.coins || 0}
          isGiftOpen={isGiftOpen}
          onOpenGift={openGiftTray}
          onCloseGift={closeGiftTray}
          onSelectGift={submitWelcomeGift}
          giftResult={giftResult}
          isGiftSubmitting={isGiftSubmitting}
          selectedBase={selectedBase}
          selectedAddIns={selectedAddIns}
          selectedTopping={selectedTopping}
          recipes={recipes}
          ingredients={ingredients}
        />
      </div>

      {/* 1B. Non-Intrusive First-Shift 3-Step Onboarding Guide Strip */}
      <AnimatePresence>
        {showOnboarding && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-2.5 px-3.5 py-2.5 rounded-2xl border border-amber-500/45 bg-[var(--accent-soft)] flex items-center justify-between gap-3 text-right shadow-sm"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-7 h-7 rounded-xl bg-amber-500/20 border border-amber-500/40 text-[var(--accent-strong)] flex items-center justify-center shrink-0">
                <Sparkles size={14} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-black text-[var(--accent-strong)]">
                    راهنمای اولین سفارش • گام {toPersianDigits(onboardingStep)} از ۳
                  </span>
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    {[1, 2, 3].map((stepNum) => (
                      <span
                        key={stepNum}
                        className={`h-1.5 rounded-full transition-all ${
                          stepNum === onboardingStep
                            ? 'w-4 bg-amber-400'
                            : stepNum < onboardingStep
                              ? 'w-2 bg-emerald-400'
                              : 'w-2 bg-[var(--border-strong)]'
                        }`}
                      />
                    ))}
                  </span>
                </div>
                <p className="text-xs font-bold text-[var(--text-primary)] truncate sm:whitespace-normal">
                  {onboardingHint}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={dismissOnboarding}
              aria-label="بستن راهنمای شروع"
              className="p-1.5 rounded-lg border border-amber-500/30 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/10 shrink-0"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. LOWER BARISTA WORKBENCH: Espresso Brew Pad + Spacious Trays */}
      <ErrorShake trigger={isErrorOutcome}>
        <DrinkStation
          selectedBase={selectedBase}
          selectedAddIns={selectedAddIns}
          selectedTopping={selectedTopping}
          hasGoldenCup={hasGoldenCup}
          isServing={isServing}
          disabled={turnPhase !== 'ordering' || isChatOpen || isGiftOpen || isGamePaused || Boolean(activePreShiftVignette)}
          pourStream={pourStream}
          ingredients={ingredients}
          recipes={recipes}
          dailySpecial={activeShift.dailySpecial}
          onSelectBase={handleSelectBase}
          onToggleAddIn={handleToggleAddIn}
          onToggleTopping={handleToggleTopping}
          onReset={handleReset}
          onServe={serveDrink}
          onOpenCodex={() => {
            playClick();
            setActiveModal('codex');
          }}
        />
      </ErrorShake>
    </div>
  );
}
