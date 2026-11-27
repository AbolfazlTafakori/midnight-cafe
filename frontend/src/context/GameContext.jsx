/**
 * Global Game Context for Midnight Cafe (کافه نیمه‌شب)
 * Coordinates shift lifecycles, player progression, modals, and screen navigation.
 * Implements a strict, unbreakable turn state machine:
 * 'idle' -> 'ordering' -> 'submitting' -> 'reacting' -> 'exiting' -> 'complete'
 */

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { cafeApi } from '../api/cafeApi';
import { soundEngine } from '../utils/soundEngine';
import { toPersianDigits } from '../utils/format';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  // Navigation View: 'splash' | 'menu' | 'arena'
  const [activeScreen, setActiveScreen] = useState('splash');

  // Core Data State
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [playerProfile, setPlayerProfile] = useState(null);
  const [nights, setNights] = useState({});
  const [recipes, setRecipes] = useState({});
  const [ingredients, setIngredients] = useState({});
  const [upgrades, setUpgrades] = useState({});
  const [gifts, setGifts] = useState({});
  const [temperaments, setTemperaments] = useState({});
  const [achievements, setAchievements] = useState([]);
  const [nightEvents, setNightEvents] = useState({});
  const [characters, setCharacters] = useState({});
  const [storyData, setStoryData] = useState({ chapters: [], finale: null, lifeMilestones: [] });
  const [levelRanks, setLevelRanks] = useState([]);
  const [activeInterlude, setActiveInterlude] = useState(null);
  const [activePreShiftVignette, setActivePreShiftVignette] = useState(null);
  const [achievementBanners, setAchievementBanners] = useState([]);
  const [onboardingDismissed, setOnboardingDismissed] = useState(() => {
    try {
      return localStorage.getItem('midnight-cafe-onboarding-dismissed') === '1';
    } catch {
      return false;
    }
  });

  // Turn State Machine: 'idle' | 'ordering' | 'submitting' | 'reacting' | 'exiting' | 'complete'
  const [turnPhase, setTurnPhase] = useState('idle');
  // Visual Reaction Action: 'idle' | 'sipping' | 'rejecting'
  const [reactionAction, setReactionAction] = useState('idle');

  // Active Shift State
  const [activeShift, setActiveShift] = useState(null);
  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [remainingPatience, setRemainingPatience] = useState(40);
  const [totalPatience, setTotalPatience] = useState(40);
  const [patienceRatio, setPatienceRatio] = useState(1);

  // Synchronization & Lock Refs
  const patienceTimerRef = useRef(null);
  const remainingPatienceRef = useRef(40);
  const advanceTimerRef = useRef(null);
  const eventToastTimerRef = useRef(null);
  const reactionResolveRef = useRef(null);
  const resolvedCustomerSlotRef = useRef(null);
  const isTransitioningRef = useRef(false);
  const isEndingEndlessRef = useRef(false);
  const isStartingShiftRef = useRef(false);
  const activeShiftIdRef = useRef(null);
  const activeScreenRef = useRef(activeScreen);
  const profileRequestIdRef = useRef(0);

  useEffect(() => {
    activeScreenRef.current = activeScreen;
  }, [activeScreen]);

  // Crafting Station State
  const [selectedBase, setSelectedBase] = useState(null);
  const [selectedAddIns, setSelectedAddIns] = useState([]);
  const [selectedTopping, setSelectedTopping] = useState(null);
  const [lastServeResult, setLastServeResult] = useState(null);
  const [floatingEffects, setFloatingEffects] = useState([]);

  // Dedicated serving state & derived flag for components
  const [isServingState, setIsServingState] = useState(false);
  const isServing = isServingState || isTransitioningRef.current || turnPhase === 'submitting' || turnPhase === 'reacting';
  const setIsServing = setIsServingState;

  // Modals, Conversation & Panels
  const [activeModal, setActiveModal] = useState(null);
  const [isGamePaused, setIsGamePaused] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatResult, setChatResult] = useState(null);
  const [isChatSubmitting, setIsChatSubmitting] = useState(false);
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [giftResult, setGiftResult] = useState(null);
  const [isGiftSubmitting, setIsGiftSubmitting] = useState(false);
  const [deliveredGiftProp, setDeliveredGiftProp] = useState(null);
  const [summaryData, setSummaryData] = useState(null);
  const [levelUpData, setLevelUpData] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Toast Notification & Celebratory Golden Achievement Banner Trigger
  const addToast = useCallback((message, type = 'info') => {
    const id = `toast_${Date.now()}_${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const triggerAchievementBanners = useCallback((list) => {
    if (!Array.isArray(list) || list.length === 0) return;
    try {
      soundEngine.playAchievementUnlock();
    } catch {}
    list.forEach((ach, idx) => {
      const uid = `ach_${ach.id}_${Date.now()}_${idx}`;
      setTimeout(() => {
        setAchievementBanners((prev) => [...prev.slice(-2), { ...ach, uid }]);
        setTimeout(() => {
          setAchievementBanners((prev) => prev.filter((item) => item.uid !== uid));
        }, 4600);
      }, idx * 450);
    });
  }, []);

  const dismissOnboarding = useCallback(() => {
    setOnboardingDismissed(true);
    try {
      localStorage.setItem('midnight-cafe-onboarding-dismissed', '1');
    } catch {}
  }, []);

  // 1. Initial State Fetch (Resilient to offline / hung backend)
  const refreshProfile = useCallback(async () => {
    const reqId = ++profileRequestIdRef.current;
    let timeoutId = null;

    try {
      setIsLoading(true);
      setError(null);

      const timeoutPromise = new Promise((_, reject) => {
        timeoutId = setTimeout(() => {
          reject(new Error('مهلت اتصال به سرور کافه به پایان رسید.'));
        }, 8000);
      });

      const data = await Promise.race([cafeApi.getProfile(), timeoutPromise]);
      if (reqId !== profileRequestIdRef.current) return;

      setPlayerProfile(data.playerProfile);
      setNights(data.nights || {});
      setRecipes(data.recipes || {});
      setIngredients(data.ingredients || {});
      setUpgrades(data.upgrades || {});
      setGifts(data.gifts || {});
      setTemperaments(data.temperaments || {});
      setAchievements(data.achievements || []);
      setNightEvents(data.nightEvents || {});
      setCharacters(data.characters || {});
      setStoryData(data.story || { chapters: [], finale: null, lifeMilestones: [] });
      setLevelRanks(data.levelRanks || []);
    } catch (err) {
      if (reqId !== profileRequestIdRef.current) return;
      console.error(err);
      const message = err?.message || 'اتصال به سرور کافه برقرار نشد.';
      setError(message);
      if (activeScreenRef.current !== 'splash') {
        addToast(message, 'danger');
      }
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      if (reqId === profileRequestIdRef.current) {
        setIsLoading(false);
      }
    }
  }, [addToast]);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  // Reset drink crafting cup
  const resetCup = useCallback(() => {
    setSelectedBase(null);
    setSelectedAddIns([]);
    setSelectedTopping(null);
    soundEngine.playTrashSplash();
  }, []);

  // Clear all running timers cleanly
  const clearTimers = useCallback(() => {
    if (patienceTimerRef.current) {
      clearInterval(patienceTimerRef.current);
      patienceTimerRef.current = null;
    }
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (eventToastTimerRef.current) {
      clearTimeout(eventToastTimerRef.current);
      eventToastTimerRef.current = null;
    }
    if (reactionResolveRef.current) {
      reactionResolveRef.current();
      reactionResolveRef.current = null;
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Skip Reaction button for impatient players (immediately ends 900ms dwell)
  const skipReaction = useCallback(() => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (reactionResolveRef.current) {
      reactionResolveRef.current();
      reactionResolveRef.current = null;
    }
  }, []);

  // 3. Customer Timeout Handler with Guaranteed Linear Advance
  const handleTimeout = useCallback(async () => {
    if (isTransitioningRef.current || turnPhase !== 'ordering' || !activeShift || !currentCustomer) {
      return;
    }

    const shiftId = activeShift.shiftId;
    const currentSlot = activeShift.currentCustomerIndex ?? 0;
    if (resolvedCustomerSlotRef.current === currentSlot) {
      return;
    }

    // Instantly freeze countdown & lock transition
    isTransitioningRef.current = true;
    setIsServing(true);
    setTurnPhase('submitting');
    resolvedCustomerSlotRef.current = currentSlot;

    if (patienceTimerRef.current) {
      clearInterval(patienceTimerRef.current);
      patienceTimerRef.current = null;
    }

    try {
      soundEngine.playGrumpyReaction();
    } catch (e) {}

    try {
      const rawRes = await cafeApi.timeoutCustomer(shiftId);
      const payload = (rawRes && typeof rawRes === 'object' && 'data' in rawRes && rawRes.data)
        ? rawRes.data
        : rawRes;

      // Immediately clear cup & set customer reaction
      setSelectedBase(null);
      setSelectedAddIns([]);
      setSelectedTopping(null);

      if (payload.playerProfile) {
        setPlayerProfile(payload.playerProfile);
      }
      if (payload.newlyUnlockedAchievements?.length) {
        triggerAchievementBanners(payload.newlyUnlockedAchievements);
      }

      setTurnPhase('reacting');
      setLastServeResult(payload);
      setReactionAction('rejecting');
      addToast(payload.reactionText || 'مشتری از انتظار خسته شد و کافه را ترک کرد!', 'danger');

      // Uncancellable await reaction + walk-out exit transition
      await new Promise((r) => setTimeout(r, 900));
      if (activeShiftIdRef.current !== shiftId) return;

      setTurnPhase('exiting');
      await new Promise((r) => setTimeout(r, 240));
      if (activeShiftIdRef.current !== shiftId) return;

      // Clear reaction states
      setLastServeResult(null);
      setReactionAction('idle');
      resolvedCustomerSlotRef.current = null;

      if (payload.isShiftComplete || !payload.nextCustomer) {
        setTurnPhase('complete');
        setSummaryData(payload.endOfNightSummary);
        setActiveModal('summary');
        setActiveShift(null);
        setCurrentCustomer(null);
        activeShiftIdRef.current = null;
      } else {
        const nextIdx = payload.nextCustomerIndex ?? (currentSlot + 1);
        setActiveShift((prev) =>
          prev
            ? {
                ...prev,
                totalCustomers: payload.totalCustomers ?? prev.totalCustomers,
                currentCustomerIndex: nextIdx,
                currentCustomer: payload.nextCustomer
              }
            : null
        );
        setCurrentCustomer(payload.nextCustomer);
        setIsChatOpen(false);
        setChatResult(null);
        setIsGiftOpen(false);
        setGiftResult(null);
        setDeliveredGiftProp(null);
        const pat = payload.nextCustomer.patienceSeconds || 38;
        remainingPatienceRef.current = pat;
        setTotalPatience(pat);
        setRemainingPatience(pat);
        setPatienceRatio(1);
        try {
          soundEngine.playDoorBell();
        } catch (e) {}
        setTurnPhase('ordering');
      }
    } catch (err) {
      console.error('Timeout handler error:', err);
      const isNotFound = err?.status === 404 || (err.message && (err.message.includes('یافت نشد') || err.message.includes('404')));
      if (isNotFound) {
        clearTimers();
        setActiveShift(null);
        setCurrentCustomer(null);
        setTurnPhase('idle');
        setActiveScreen('menu');
        activeShiftIdRef.current = null;
        addToast('شیفت فعال منقضی یا متوقف شده است. به منوی اصلی بازگشتید.', 'info');
      } else if (err?.status === 409 || (err.message && err.message.includes('409'))) {
        // Ignored concurrent collision
      } else {
        addToast(err.message || 'خطا در ثبت پایان زمان مشتری', 'danger');
      }
    } finally {
      setIsServing(false);
      isTransitioningRef.current = false;
    }
  }, [turnPhase, activeShift, currentCustomer, addToast, clearTimers]);

  // Mark intro, story chapter milestone, or barista pre-shift reflection as seen cleanly
  const markStoryProgress = useCallback(async ({ introSeen, milestoneId, diaryReflection } = {}) => {
    if (introSeen === true) {
      try {
        localStorage.setItem('midnight-cafe-intro-seen', '1');
      } catch {}
    }

    setPlayerProfile((prev) => {
      if (!prev) return prev;
      const next = { ...prev };
      if (typeof introSeen === 'boolean') next.introSeen = introSeen;
      if (milestoneId) {
        const list = Array.isArray(next.seenStoryMilestones) ? next.seenStoryMilestones : [];
        if (!list.includes(milestoneId)) {
          next.seenStoryMilestones = [...list, milestoneId];
        }
      }
      return next;
    });

    try {
      const res = await cafeApi.updateStoryState({ introSeen, milestoneId, diaryReflection });
      if (res?.playerProfile) {
        setPlayerProfile(res.playerProfile);
      }
    } catch (err) {
      console.warn('Story persistence warning:', err);
    }
  }, []);

  // 4. Start Shift (triggers Story Interlude on Chapter milestones, then opens Quiet Pre-Shift Vignette)
  const startShift = useCallback(
    async (nightNumber = 1, options = {}) => {
      if (isStartingShiftRef.current) return;
      const num = Math.max(1, Math.min(30, parseInt(nightNumber, 10) || 1));
      const { skipInterlude = false } = options;

      if (!skipInterlude && storyData?.chapters?.length > 0) {
        const seen = playerProfile?.seenStoryMilestones || [];
        const milestone = storyData.chapters.find(
          (ch) => ch.triggerNight === num && !seen.includes(ch.id)
        );
        if (milestone) {
          setActiveModal(null);
          setActiveInterlude({ milestone, targetNight: num });
          return;
        }
      }

      isStartingShiftRef.current = true;
      try {
        clearTimers();
        isTransitioningRef.current = false;
        setIsServing(false);
        resolvedCustomerSlotRef.current = null;

        const shiftData = await cafeApi.startShift(num);
        activeShiftIdRef.current = shiftData.shiftId;
        setActiveShift(shiftData);
        setCurrentCustomer(shiftData.currentCustomer);
        setLastServeResult(null);
        setReactionAction('idle');
        setSelectedBase(null);
        setSelectedAddIns([]);
        setSelectedTopping(null);

        const pat = shiftData.currentCustomer?.patienceSeconds || 38;
        remainingPatienceRef.current = pat;
        setTotalPatience(pat);
        setRemainingPatience(pat);
        setPatienceRatio(1);

        setActiveModal(null);
        setIsGamePaused(false);
        setIsChatOpen(false);
        setChatResult(null);
        setIsGiftOpen(false);
        setGiftResult(null);
        setDeliveredGiftProp(null);
        setFloatingEffects([]);
        setActiveScreen('arena');

        if (shiftData.preShiftVignette) {
          setTurnPhase('idle');
          setActivePreShiftVignette(shiftData.preShiftVignette);
        } else {
          setActivePreShiftVignette(null);
          try {
            soundEngine.playShutterRoll();
            soundEngine.playDoorBell();
          } catch (e) {}
          setTurnPhase('ordering');
          addToast(`شب ${num} آغاز شد. اولین مشتری وارد کافه شد!`, 'info');
          if (shiftData.nightEvent?.announcementFa) {
            eventToastTimerRef.current = setTimeout(() => {
              addToast(shiftData.nightEvent.announcementFa, 'info');
            }, 900);
          }
        }
      } catch (err) {
        addToast(err.message, 'danger');
      } finally {
        isStartingShiftRef.current = false;
      }
    },
    [addToast, clearTimers, playerProfile?.seenStoryMilestones, storyData]
  );

  // 4B. Start Endless Cozy Mode Shift ("حالت آزاد / بی‌نهایت شبانه")
  const startEndlessShift = useCallback(
    async (weatherTheme = null) => {
      if (isStartingShiftRef.current) return;
      isStartingShiftRef.current = true;
      try {
        clearTimers();
        isTransitioningRef.current = false;
        setIsServing(false);
        resolvedCustomerSlotRef.current = null;

        const shiftData = await cafeApi.startShift({ mode: 'endless', weatherTheme });
        activeShiftIdRef.current = shiftData.shiftId;
        setActiveShift(shiftData);
        setCurrentCustomer(shiftData.currentCustomer);
        setLastServeResult(null);
        setReactionAction('idle');
        setSelectedBase(null);
        setSelectedAddIns([]);
        setSelectedTopping(null);

        const pat = shiftData.currentCustomer?.patienceSeconds || 38;
        remainingPatienceRef.current = pat;
        setTotalPatience(pat);
        setRemainingPatience(pat);
        setPatienceRatio(1);

        setActiveModal(null);
        setIsGamePaused(false);
        setIsChatOpen(false);
        setChatResult(null);
        setIsGiftOpen(false);
        setGiftResult(null);
        setDeliveredGiftProp(null);
        setActivePreShiftVignette(null);
        setFloatingEffects([]);
        setActiveScreen('arena');

        try {
          soundEngine.playShutterRoll();
          soundEngine.playDoorBell();
        } catch (e) {}
        setTurnPhase('ordering');
        addToast('شیفت آزاد بی‌نهایت آغاز شد! هر زمان خواستید کرکره را ببندید.', 'info');
        if (shiftData.nightEvent?.announcementFa) {
          eventToastTimerRef.current = setTimeout(() => {
            addToast(shiftData.nightEvent.announcementFa, 'info');
          }, 900);
        }
      } catch (err) {
        addToast(err.message || 'خطا در شروع شیفت آزاد', 'danger');
      } finally {
        isStartingShiftRef.current = false;
      }
    },
    [addToast, clearTimers]
  );

  // 4C. Gracefully Cash Out & Close Endless Shift
  const endEndlessShift = useCallback(async () => {
    if (!activeShift?.shiftId || activeShift.mode !== 'endless') return;
    if (isEndingEndlessRef.current || isTransitioningRef.current) return;
    isEndingEndlessRef.current = true;
    try {
      clearTimers();
      isTransitioningRef.current = false;
      setIsServing(false);
      resolvedCustomerSlotRef.current = null;

      const summary = await cafeApi.endEndlessShift(activeShift.shiftId);
      if (summary?.playerProfile) {
        setPlayerProfile(summary.playerProfile);
      }
      if (summary?.newlyUnlockedAchievements?.length) {
        triggerAchievementBanners(summary.newlyUnlockedAchievements);
      }

      setTurnPhase('complete');
      setSummaryData(summary);
      setIsGamePaused(false);
      setActiveShift(null);
      setCurrentCustomer(null);
      activeShiftIdRef.current = null;
      setActiveModal('summary');
    } catch (err) {
      const isNotFound = err?.status === 404 || (err.message && (err.message.includes('یافت نشد') || err.message.includes('404')));
      if (isNotFound) {
        clearTimers();
        setIsGamePaused(false);
        setActiveShift(null);
        setCurrentCustomer(null);
        activeShiftIdRef.current = null;
        setActiveScreen('menu');
        addToast('شیفت آزاد به پایان رسیده است.', 'info');
      } else {
        addToast(err.message || 'خطا در پایان شیفت آزاد', 'danger');
      }
    } finally {
      isEndingEndlessRef.current = false;
    }
  }, [activeShift, clearTimers, addToast, triggerAchievementBanners]);

  // Confirm Quiet Pre-Shift Vignette -> log reflection & lift kiosk shutter
  const beginShiftAfterVignette = useCallback(
    async (selectedChoice = null) => {
      if (!activePreShiftVignette) return;
      const nightNum = activePreShiftVignette.nightNumber || activeShift?.nightNumber || 1;
      const titleFa = activeShift?.nightTitleFa || `شب ${nightNum}`;

      if (selectedChoice) {
        await markStoryProgress({
          diaryReflection: {
            nightNumber: nightNum,
            choiceId: selectedChoice.id,
            titleFa: `لحظه‌ی قبل از کرکره • ${titleFa}`,
            tagFa: selectedChoice.tagFa,
            textFa: selectedChoice.logEntryFa
          }
        });
      }

      setActivePreShiftVignette(null);
      try {
        soundEngine.playShutterRoll();
        soundEngine.playDoorBell();
      } catch (e) {}
      setTurnPhase('ordering');
      addToast(`کرکره بالا رفت؛ شب ${nightNum} آغاز شد!`, 'info');
      if (activeShift?.nightEvent?.announcementFa) {
        eventToastTimerRef.current = setTimeout(() => {
          addToast(activeShift.nightEvent.announcementFa, 'info');
        }, 900);
      }
    },
    [activePreShiftVignette, activeShift, markStoryProgress, addToast]
  );

  // 5. Strict Patience Countdown Timer (Side-effect free outside state updaters + unified pause guard)
  useEffect(() => {
    const shouldRunTimer =
      activeScreen === 'arena' &&
      !activeModal &&
      !activeInterlude &&
      !isGamePaused &&
      !isChatOpen &&
      !isGiftOpen &&
      !activePreShiftVignette &&
      activeShift !== null &&
      currentCustomer !== null &&
      turnPhase === 'ordering' &&
      !isServing &&
      !isTransitioningRef.current;

    if (!shouldRunTimer) {
      if (patienceTimerRef.current) {
        clearInterval(patienceTimerRef.current);
        patienceTimerRef.current = null;
      }
      return undefined;
    }

    patienceTimerRef.current = setInterval(() => {
      if (isTransitioningRef.current) {
        clearInterval(patienceTimerRef.current);
        patienceTimerRef.current = null;
        return;
      }

      const prev = remainingPatienceRef.current;
      if (prev <= 0.25) {
        clearInterval(patienceTimerRef.current);
        patienceTimerRef.current = null;
        remainingPatienceRef.current = 0;
        setRemainingPatience(0);
        setPatienceRatio(0);
        handleTimeout();
        return;
      }

      const drainMult = currentCustomer?.patienceDrainMultiplier || 1;
      const next = Math.max(0, prev - 0.2 * drainMult);
      const ratio = totalPatience > 0 ? Math.max(0, Math.min(1, next / totalPatience)) : 0;
      remainingPatienceRef.current = next;
      setRemainingPatience(next);
      setPatienceRatio(ratio);
    }, 200);

    return () => {
      if (patienceTimerRef.current) {
        clearInterval(patienceTimerRef.current);
        patienceTimerRef.current = null;
      }
    };
  }, [
    activeScreen,
    activeModal,
    activeInterlude,
    isGamePaused,
    isChatOpen,
    isGiftOpen,
    activePreShiftVignette,
    activeShift,
    currentCustomer,
    turnPhase,
    totalPatience,
    isServing,
    handleTimeout
  ]);

  // 5A. Commercial Auto-Pause on Tab Switch / Minimize + Audio Suspend/Resume
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (
          activeScreen === 'arena' &&
          activeShift &&
          !isGamePaused &&
          !activePreShiftVignette &&
          !activeInterlude &&
          !activeModal &&
          turnPhase !== 'complete'
        ) {
          setIsGamePaused(true);
        }
        try {
          soundEngine.suspendForHiddenTab();
        } catch {}
      } else {
        try {
          soundEngine.resumeFromVisibleTab();
        } catch {}
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [activeScreen, activeShift, isGamePaused, activePreShiftVignette, activeInterlude, activeModal, turnPhase]);

  // 5A-2. Dynamic Browser Tab Title synced to shift state
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (activeScreen === 'arena' && activeShift) {
      if (isGamePaused) {
        document.title = 'کافه نیمه‌شب • متوقف شده';
      } else if (activeShift.isEndless || activeShift.mode === 'endless') {
        document.title = 'کافه نیمه‌شب • شیفت آزاد';
      } else {
        document.title = `کافه نیمه‌شب • شب ${toPersianDigits(activeShift.nightNumber || 1)}`;
      }
    } else {
      document.title = '«کافه نیمه‌شب» — بازی دنج باریستای شبانه';
    }
  }, [activeScreen, activeShift, isGamePaused]);

  // 5B. Interactive Barista-Customer Conversation Handlers
  const openChat = useCallback(() => {
    if (
      !activeShift ||
      !currentCustomer ||
      !currentCustomer.activeConversation ||
      currentCustomer.hasChatted ||
      turnPhase !== 'ordering' ||
      isServing ||
      isTransitioningRef.current
    ) {
      return;
    }
    try {
      soundEngine.playClick();
    } catch {}
    setIsGiftOpen(false);
    setChatResult(null);
    setIsChatOpen(true);
  }, [activeShift, currentCustomer, turnPhase, isServing]);

  const closeChat = useCallback(() => {
    try {
      soundEngine.playClick();
    } catch {}
    setIsChatOpen(false);
  }, []);

  const submitChatChoice = useCallback(
    async (optionId) => {
      if (!activeShift || !currentCustomer || isChatSubmitting || currentCustomer.hasChatted) {
        return;
      }
      setIsChatSubmitting(true);
      try {
        const res = await cafeApi.chatWithCustomer(activeShift.shiftId, {
          optionId,
          customerIndex: activeShift.currentCustomerIndex ?? 0
        });
        const payload = res?.data || res;
        if (payload?.playerProfile) {
          setPlayerProfile(payload.playerProfile);
        }
        if (payload?.newlyUnlockedAchievements?.length) {
          triggerAchievementBanners(payload.newlyUnlockedAchievements);
        }

        const boost = Number(payload.patienceBoost || 0);
        const baseTotal = totalPatience || 38;
        const nextPat = Math.max(
          baseTotal * 0.05,
          Math.min(baseTotal, remainingPatienceRef.current + boost * baseTotal)
        );
        remainingPatienceRef.current = nextPat;
        setRemainingPatience(nextPat);
        setPatienceRatio(Math.max(0.05, Math.min(1, nextPat / baseTotal)));

        setCurrentCustomer((prev) =>
          prev
            ? {
                ...prev,
                hasChatted: true,
                chatResult: payload,
                bondLevel: payload.newBondLevel ?? prev.bondLevel,
                isNewcomer: false
              }
            : prev
        );
        setActiveShift((prev) =>
          prev && prev.currentCustomer
            ? {
                ...prev,
                currentCustomer: {
                  ...prev.currentCustomer,
                  hasChatted: true,
                  chatResult: payload,
                  bondLevel: payload.newBondLevel ?? prev.currentCustomer.bondLevel,
                  isNewcomer: false
                }
              }
            : prev
        );
        setChatResult(payload);

        try {
          if (payload.affinity === 'best') {
            soundEngine.playPerfect();
          } else if (payload.affinity === 'good') {
            soundEngine.playCoin();
          } else {
            soundEngine.playGrumpyReaction();
          }
          if (payload.leveledUp) {
            soundEngine.playLevelUp();
            setLevelUpData({
              newLevel: payload.newLevel,
              rankTitle: payload.playerProfile?.rankTitle
            });
          }
        } catch {}
      } catch (err) {
        addToast(err.message || 'خطا در ارسال پاسخ گفتگو', 'danger');
      } finally {
        setIsChatSubmitting(false);
      }
    },
    [activeShift, currentCustomer, isChatSubmitting, totalPatience, addToast]
  );

  // 5C. First-Time Visitor Welcome Gift Handlers
  const openGiftTray = useCallback(() => {
    if (
      !activeShift ||
      !currentCustomer ||
      !currentCustomer.isNewcomer ||
      currentCustomer.hasGifted ||
      turnPhase !== 'ordering' ||
      isServing ||
      isTransitioningRef.current
    ) {
      return;
    }
    try {
      soundEngine.playClick();
    } catch {}
    setIsChatOpen(false);
    setGiftResult(null);
    setIsGiftOpen(true);
  }, [activeShift, currentCustomer, turnPhase, isServing]);

  const closeGiftTray = useCallback(() => {
    try {
      soundEngine.playClick();
    } catch {}
    setIsGiftOpen(false);
  }, []);

  const submitWelcomeGift = useCallback(
    async (giftId) => {
      if (
        !activeShift ||
        !currentCustomer ||
        isGiftSubmitting ||
        !currentCustomer.isNewcomer ||
        currentCustomer.hasGifted
      ) {
        return;
      }
      setIsGiftSubmitting(true);
      try {
        const res = await cafeApi.giveWelcomeGift(activeShift.shiftId, {
          giftId,
          customerIndex: activeShift.currentCustomerIndex ?? 0
        });
        const payload = res?.data || res;
        if (payload?.playerProfile) {
          setPlayerProfile(payload.playerProfile);
        }
        if (payload?.newlyUnlockedAchievements?.length) {
          triggerAchievementBanners(payload.newlyUnlockedAchievements);
        }

        const boost = Number(payload.patienceBoost || 0);
        const baseTotal = totalPatience || 38;
        const nextPat = Math.max(
          baseTotal * 0.05,
          Math.min(baseTotal, remainingPatienceRef.current + boost * baseTotal)
        );
        remainingPatienceRef.current = nextPat;
        setRemainingPatience(nextPat);
        setPatienceRatio(Math.max(0.05, Math.min(1, nextPat / baseTotal)));

        setDeliveredGiftProp({ giftId: payload.giftId, id: Date.now() });
        setCurrentCustomer((prev) =>
          prev
            ? {
                ...prev,
                hasGifted: true,
                bondLevel: payload.newBondLevel ?? prev.bondLevel
              }
            : prev
        );
        setActiveShift((prev) =>
          prev && prev.currentCustomer
            ? {
                ...prev,
                currentCustomer: {
                  ...prev.currentCustomer,
                  hasGifted: true,
                  bondLevel: payload.newBondLevel ?? prev.currentCustomer.bondLevel
                }
              }
            : prev
        );
        setGiftResult(payload);

        try {
          soundEngine.playUpgrade();
          if (payload.leveledUp) {
            soundEngine.playLevelUp();
            setLevelUpData({
              newLevel: payload.newLevel,
              rankTitle: payload.playerProfile?.rankTitle
            });
          }
        } catch {}
      } catch (err) {
        addToast(err.message || 'خطا در تقدیم هدیه خوش‌آمد', 'danger');
      } finally {
        setIsGiftSubmitting(false);
      }
    },
    [activeShift, currentCustomer, isGiftSubmitting, totalPatience, addToast]
  );

  // 6. Serve Drink Handler with Guaranteed Linear Uncancellable Progression
  const serveDrink = useCallback(async () => {
    if (isTransitioningRef.current || !activeShift || !selectedBase) {
      return;
    }

    const shiftId = activeShift.shiftId;
    const currentSlot = activeShift.currentCustomerIndex ?? 0;
    if (resolvedCustomerSlotRef.current === currentSlot) {
      return;
    }

    // 1. Instantly freeze timer & close active chat/gift trays & disable Serve button
    isTransitioningRef.current = true;
    setIsServing(true);
    setIsChatOpen(false);
    setChatResult(null);
    setIsGiftOpen(false);
    setGiftResult(null);
    setTurnPhase('submitting');
    resolvedCustomerSlotRef.current = currentSlot;

    if (patienceTimerRef.current) {
      clearInterval(patienceTimerRef.current);
      patienceTimerRef.current = null;
    }

    try {
      soundEngine.playServeSlide();
    } catch (e) {}

    const safePatienceRatio = Math.max(0, Math.min(1, Number(patienceRatio) || 0.5));

    try {
      const rawRes = await cafeApi.serveDrink(shiftId, {
        base: selectedBase,
        addIns: selectedAddIns,
        topping: selectedTopping,
        remainingPatienceRatio: safePatienceRatio,
        customerIndex: currentSlot
      });

      const payload = (rawRes && typeof rawRes === 'object' && 'data' in rawRes && rawRes.data)
        ? rawRes.data
        : rawRes;

      const servedSnapshot = {
        base: selectedBase,
        addIns: [...selectedAddIns],
        topping: selectedTopping
      };

      // 2. Immediately clear cup, update player profile & enter reacting state
      setSelectedBase(null);
      setSelectedAddIns([]);
      setSelectedTopping(null);

      if (payload.playerProfile) {
        setPlayerProfile(payload.playerProfile);
      }
      if (payload.newlyUnlockedAchievements?.length) {
        triggerAchievementBanners(payload.newlyUnlockedAchievements);
      }

      setTurnPhase('reacting');
      setLastServeResult({ ...payload, servedCup: servedSnapshot });
      const isPositive = payload.outcome === 'perfect' || payload.outcome === 'close';
      setReactionAction(isPositive ? 'sipping' : 'rejecting');

      // 3. Audio & visual effects in try/catch so error NEVER blocks progression
      try {
        if (payload.outcome === 'perfect') {
          soundEngine.playPerfect();
          if (payload.comboBonus > 0) {
            soundEngine.playCombo(payload.currentStreak);
          }
          const effectId = `${Date.now()}_${Math.random()}`;
          setFloatingEffects((prev) => [
            ...prev.slice(-3),
            {
              id: effectId,
              coins: payload.coinsGained,
              xp: payload.xpGained,
              streak: payload.currentStreak
            }
          ]);
          setTimeout(() => {
            setFloatingEffects((prev) => prev.filter((item) => item.id !== effectId));
          }, 1450);
        } else if (payload.outcome === 'close') {
          soundEngine.playCoin();
        } else {
          soundEngine.playGrumpyReaction();
        }

        if (payload.leveledUp) {
          soundEngine.playLevelUp();
          setLevelUpData({
            newLevel: payload.newLevel,
            rankTitle: payload.playerProfile?.rankTitle
          });
          addToast(
            `ارتقای سطح باریستا به سطح ${payload.newLevel}: ${payload.playerProfile?.rankTitle || ''}`,
            'success'
          );
        }
      } catch (effectErr) {
        console.warn('Effect playback warning:', effectErr);
      }

      // 4. Wait directly with skippable promise (900ms reaction + 240ms walk-out)
      await new Promise((resolve) => {
        reactionResolveRef.current = resolve;
        advanceTimerRef.current = setTimeout(() => {
          reactionResolveRef.current = null;
          advanceTimerRef.current = null;
          resolve();
        }, 900);
      });
      if (activeShiftIdRef.current !== shiftId) return;

      setTurnPhase('exiting');
      await new Promise((r) => setTimeout(r, 240));
      if (activeShiftIdRef.current !== shiftId) return;

      // 5. Clear reaction text & mood
      setLastServeResult(null);
      setReactionAction('idle');
      resolvedCustomerSlotRef.current = null;

      // 6. Complete shift or advance to next customer
      if (payload.isShiftComplete || !payload.nextCustomer) {
        setTurnPhase('complete');
        setSummaryData(payload.endOfNightSummary);
        setActiveModal('summary');
        setActiveShift(null);
        setCurrentCustomer(null);
        activeShiftIdRef.current = null;
      } else {
        const nextIdx = payload.nextCustomerIndex ?? (currentSlot + 1);
        setActiveShift((prev) =>
          prev
            ? {
                ...prev,
                totalCustomers: payload.totalCustomers ?? prev.totalCustomers,
                currentCustomerIndex: nextIdx,
                currentCustomer: payload.nextCustomer
              }
            : null
        );
        setCurrentCustomer(payload.nextCustomer);
        setIsChatOpen(false);
        setChatResult(null);
        setIsGiftOpen(false);
        setGiftResult(null);
        setDeliveredGiftProp(null);
        const pat = payload.nextCustomer.patienceSeconds || 38;
        remainingPatienceRef.current = pat;
        setTotalPatience(pat);
        setRemainingPatience(pat);
        setPatienceRatio(1);
        try {
          soundEngine.playDoorBell();
        } catch (e) {}
        setTurnPhase('ordering');
      }
    } catch (err) {
      console.error('Serve Drink Error:', err);
      const isNotFound = err?.status === 404 || (err.message && (err.message.includes('یافت نشد') || err.message.includes('404')));
      if (isNotFound) {
        clearTimers();
        setActiveShift(null);
        setCurrentCustomer(null);
        setTurnPhase('idle');
        setActiveScreen('menu');
        activeShiftIdRef.current = null;
        addToast('شیفت فعال منقضی یا متوقف شده است. به منوی اصلی بازگشتید.', 'info');
      } else if (err?.status === 409 || (err.message && err.message.includes('409'))) {
        addToast(err.message, 'info');
      } else {
        addToast(err.message || 'خطا در سرو نوشیدنی', 'danger');
        resolvedCustomerSlotRef.current = null;
        setTurnPhase('ordering');
      }
    } finally {
      setIsServing(false);
      isTransitioningRef.current = false;
    }
  }, [
    activeShift,
    selectedBase,
    selectedAddIns,
    selectedTopping,
    patienceRatio,
    addToast,
    clearTimers
  ]);

  // 7. Buy & Toggle Upgrades
  const buyUpgrade = useCallback(
    async (upgradeId) => {
      try {
        const result = await cafeApi.buyUpgrade(upgradeId);
        setPlayerProfile(result.playerProfile);
        soundEngine.playUpgrade();
        addToast('ارتقا با موفقیت خریداری شد و به دکور کیوسک اضافه گردید!', 'success');
        if (result?.newlyUnlockedAchievements?.length) {
          triggerAchievementBanners(result.newlyUnlockedAchievements);
        }
      } catch (err) {
        addToast(err.message, 'danger');
      }
    },
    [addToast, triggerAchievementBanners]
  );

  // 7B. Barista Name & Backup Export/Import
  const updateBaristaName = useCallback(
    async (baristaName) => {
      const result = await cafeApi.updateBaristaName(baristaName);
      if (result?.playerProfile) {
        setPlayerProfile(result.playerProfile);
      }
      addToast('نام باریستا با موفقیت ذخیره شد!', 'success');
      return result?.playerProfile;
    },
    [addToast]
  );

  const exportSaveBackup = useCallback(async () => {
    const data = await cafeApi.exportProfile();
    addToast('فایل پشتیبان کافه آماده دانلود شد.', 'info');
    return data;
  }, [addToast]);

  const importSaveBackup = useCallback(
    async (saveData) => {
      clearTimers();
      isTransitioningRef.current = false;
      setIsServing(false);
      activeShiftIdRef.current = null;
      resolvedCustomerSlotRef.current = null;

      const data = await cafeApi.importProfile(saveData);
      if (data?.playerProfile) setPlayerProfile(data.playerProfile);
      if (data?.nights) setNights(data.nights);
      if (data?.recipes) setRecipes(data.recipes);
      if (data?.ingredients) setIngredients(data.ingredients);
      if (data?.upgrades) setUpgrades(data.upgrades);
      if (data?.gifts) setGifts(data.gifts);
      if (data?.temperaments) setTemperaments(data.temperaments);
      if (data?.achievements) setAchievements(data.achievements);
      if (data?.nightEvents) setNightEvents(data.nightEvents);
      if (data?.characters) setCharacters(data.characters);
      if (data?.story) setStoryData(data.story);

      setActiveShift(null);
      setCurrentCustomer(null);
      setTurnPhase('idle');
      setIsGamePaused(false);
      addToast('ذخیره پشتیبان با موفقیت بازیابی شد!', 'success');
      return data;
    },
    [clearTimers, addToast]
  );

  const toggleUpgrade = useCallback(
    async (upgradeId) => {
      try {
        const result = await cafeApi.toggleUpgrade(upgradeId);
        const updatedProfile = result.playerProfile;
        setPlayerProfile(updatedProfile);
        soundEngine.playUpgrade();
        const isEquipped = updatedProfile?.equippedUpgrades?.includes(upgradeId);
        addToast(
          isEquipped ? 'تجهیز در کیوسک نصب و فعال شد.' : 'تجهیز از کیوسک برداشته شد.',
          'info'
        );
      } catch (err) {
        addToast(err.message, 'danger');
      }
    },
    [addToast]
  );

  // 8. Reset Profile
  const resetGame = useCallback(async () => {
    try {
      clearTimers();
      isTransitioningRef.current = false;
      setIsServing(false);
      activeShiftIdRef.current = null;
      resolvedCustomerSlotRef.current = null;
      setTurnPhase('idle');
      setReactionAction('idle');
      const data = await cafeApi.resetProfile();
      try {
        localStorage.removeItem('midnight-cafe-intro-seen');
        localStorage.removeItem('midnight-cafe-onboarding-dismissed');
      } catch {}
      setOnboardingDismissed(false);
      setPlayerProfile(data.playerProfile);
      setActiveShift(null);
      setCurrentCustomer(null);
      setActiveModal(null);
      setIsGamePaused(false);
      setIsChatOpen(false);
      setChatResult(null);
      setIsGiftOpen(false);
      setGiftResult(null);
      setDeliveredGiftProp(null);
      setActivePreShiftVignette(null);
      setAchievementBanners([]);
      setSummaryData(null);
      setLevelUpData(null);
      setFloatingEffects([]);
      setActiveScreen('menu');
      addToast('اطلاعات کافه با موفقیت بازنشانی شد.', 'info');
    } catch (err) {
      addToast(err.message, 'danger');
    }
  }, [addToast, clearTimers]);

  return (
    <GameContext.Provider
      value={{
        activeScreen,
        setActiveScreen,
        isLoading,
        error,
        playerProfile,
        nights,
        recipes,
        ingredients,
        upgrades,
        gifts,
        temperaments,
        achievements,
        nightEvents,
        characters,
        storyData,
        levelRanks,
        achievementBanners,
        onboardingDismissed,
        dismissOnboarding,
        activeInterlude,
        setActiveInterlude,
        activePreShiftVignette,
        beginShiftAfterVignette,
        markStoryProgress,
        turnPhase,
        reactionAction,
        skipReaction,
        activeShift,
        currentCustomer,
        remainingPatience,
        totalPatience,
        patienceRatio,
        selectedBase,
        setSelectedBase,
        selectedAddIns,
        setSelectedAddIns,
        selectedTopping,
        setSelectedTopping,
        resetCup,
        isServing,
        lastServeResult,
        floatingEffects,
        activeModal,
        setActiveModal,
        isGamePaused,
        setIsGamePaused,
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
        submitWelcomeGift,
        summaryData,
        levelUpData,
        toasts,
        addToast,
        startShift,
        startEndlessShift,
        endEndlessShift,
        serveDrink,
        handleTimeout,
        buyUpgrade,
        toggleUpgrade,
        updateBaristaName,
        exportSaveBackup,
        importSaveBackup,
        resetGame,
        refreshProfile
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
