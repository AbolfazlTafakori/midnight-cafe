/**
 * Native Android UX Integration for Midnight Cafe (کافه نیمه‌شب) via Capacitor 8
 *
 * - Syncs Android StatusBar style & background seamlessly with Dark (#090D16) / Light (#F2ECE4) theme
 * - Handles Android hardware Back button ergonomically across modals, pause overlay & double-back exit
 */

import { useEffect, useRef } from 'react';

export function isCapacitorAndroidNative() {
  if (typeof window === 'undefined') return false;
  return (
    window.Capacitor?.isNativePlatform?.() === true &&
    window.Capacitor?.getPlatform?.() === 'android'
  );
}

export async function syncNativeStatusBar(isDark) {
  if (!isCapacitorAndroidNative()) return;
  try {
    const { StatusBar, Style } = await import('@capacitor/status-bar');
    await StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light });
    await StatusBar.setBackgroundColor({ color: isDark ? '#090D16' : '#F2ECE4' });
  } catch {
    // Non-fatal fallback on unsupported WebViews/devices
  }
}

export function useAndroidHardwareBack({
  activeScreen,
  setActiveScreen,
  activeModal,
  setActiveModal,
  isGamePaused,
  setIsGamePaused,
  isChatOpen,
  closeChat,
  isGiftOpen,
  closeGiftTray,
  addToast,
  setActiveInterlude
}) {
  const stateRef = useRef({});
  const lastBackPressRef = useRef(0);

  stateRef.current = {
    activeScreen,
    setActiveScreen,
    activeModal,
    setActiveModal,
    isGamePaused,
    setIsGamePaused,
    isChatOpen,
    closeChat,
    isGiftOpen,
    closeGiftTray,
    addToast,
    setActiveInterlude
  };

  useEffect(() => {
    if (!isCapacitorAndroidNative()) return undefined;

    let listenerHandle = null;
    let isUnmounted = false;

    (async () => {
      try {
        const { App } = await import('@capacitor/app');
        if (isUnmounted) return;

        listenerHandle = await App.addListener('backButton', () => {
          const s = stateRef.current;

          if (s.isChatOpen && typeof s.closeChat === 'function') {
            s.closeChat();
            return;
          }

          if (s.isGiftOpen && typeof s.closeGiftTray === 'function') {
            s.closeGiftTray();
            return;
          }

          if (s.activeModal) {
            s.setActiveModal(null);
            return;
          }

          if (s.activeScreen === 'arena') {
            if (!s.isGamePaused) {
              s.setIsGamePaused(true);
            } else {
              s.setIsGamePaused(false);
              s.setActiveScreen('menu');
            }
            return;
          }

          if (s.activeScreen === 'intro') {
            s.setActiveScreen('menu');
            return;
          }

          // Main Menu: require second back press within 2 seconds to exit cleanly
          const now = Date.now();
          if (now - lastBackPressRef.current < 2000) {
            App.exitApp();
            return;
          }
          lastBackPressRef.current = now;
          s.addToast?.('برای خروج دوباره دکمه بازگشت را بزنید', 'info');
        });
      } catch {
        // Ignore if @capacitor/app isn't available outside native container
      }
    })();

    return () => {
      isUnmounted = true;
      listenerHandle?.remove?.();
    };
  }, []);
}
