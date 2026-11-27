/**
 * AppShell Layout Wrapper for Midnight Cafe Gold Master
 */

import React from 'react';
import TopBar from './TopBar';
import Toast from '../ui/Toast';
import AchievementBanner from '../ui/AchievementBanner';
import { useGame } from '../../context/GameContext';

export default function AppShell({ children }) {
  const { toasts, achievementBanners, activeScreen } = useGame();
  const isArena = activeScreen === 'arena';
  const isMenu = activeScreen === 'menu';
  const hideChrome = activeScreen === 'splash' || activeScreen === 'intro';

  return (
    <div className="app-shell min-h-[100dvh] flex flex-col overflow-x-clip max-w-full">
      {/* 1. Context-Aware Sticky HUD (Hidden on Splash & Intro Cutscene) */}
      {!hideChrome && <TopBar />}

      {/* 2. Main Game Viewport (Full-Bleed Edge-to-Edge on Lobby / Max-1440 on Arena) */}
      <main
        className={
          isMenu
            ? 'flex-1 w-full p-0 flex flex-col'
            : isArena
              ? 'flex-1 w-full max-w-[1440px] mx-auto px-2 sm:px-3 lg:px-4 py-2 pb-safe flex flex-col justify-start'
              : 'flex-1 w-full max-w-[1440px] mx-auto px-2 sm:px-3 lg:px-4 py-2 pb-safe flex flex-col justify-center'
        }
      >
        {children}
      </main>

      {/* 3. Global Toast Notifications & Celebratory Golden Achievement Banner */}
      <Toast toasts={toasts} />
      <AchievementBanner banners={achievementBanners} />
    </div>
  );
}
