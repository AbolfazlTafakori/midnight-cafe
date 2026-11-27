/**
 * Theme Context for Midnight Cafe (کافه نیمه‌شب)
 * Manages Obsidian Midnight (Dark), Warm Daylight (Light), and Reduced Motion Accessibility
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { THEMES } from '../data/theme';
import { syncNativeStatusBar } from '../utils/nativeAndroid';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem('midnight-cafe-theme');
      if (saved === 'light') return 'light';
    } catch {}
    return 'dark';
  });

  const [reducedMotion, setReducedMotion] = useState(() => {
    try {
      return localStorage.getItem('midnight-cafe-reduced-motion') === 'true';
    } catch {
      return false;
    }
  });

  const isDark = themeId === 'dark';

  useEffect(() => {
    const root = document.documentElement;
    try {
      if (isDark) {
        root.classList.add('dark');
        root.classList.remove('light');
        localStorage.setItem('midnight-cafe-theme', 'dark');
      } else {
        root.classList.add('light');
        root.classList.remove('dark');
        localStorage.setItem('midnight-cafe-theme', 'light');
      }
      syncNativeStatusBar(isDark);
    } catch {}
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    try {
      if (reducedMotion) {
        root.classList.add('reduced-motion');
      } else {
        root.classList.remove('reduced-motion');
      }
      localStorage.setItem('midnight-cafe-reduced-motion', String(reducedMotion));
    } catch {}
  }, [reducedMotion]);

  const toggleTheme = () => {
    setThemeId((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => !prev);
  };

  const currentTheme = THEMES[themeId] || THEMES.dark;

  return (
    <ThemeContext.Provider
      value={{
        themeId,
        isDark,
        toggleTheme,
        reducedMotion,
        setReducedMotion,
        toggleReducedMotion,
        currentTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
