/**
 * App Root Controller for Midnight Cafe (کافه نیمه‌شب)
 */

import React from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { SoundProvider } from './context/SoundContext';
import { GameProvider, useGame } from './context/GameContext';
import AppShell from './components/layout/AppShell';
import SplashScreen from './components/screens/SplashScreen';
import IntroCutscene from './components/screens/IntroCutscene';
import StoryInterlude from './components/screens/StoryInterlude';
import CafeDiary from './components/screens/CafeDiary';
import MainMenu from './components/screens/MainMenu';
import GameArena from './components/screens/GameArena';
import NightMap from './components/screens/NightMap';
import Shop from './components/screens/Shop';
import CustomerAlbum from './components/screens/CustomerAlbum';
import RecipeCodex from './components/screens/RecipeCodex';
import NightSummary from './components/screens/NightSummary';
import SettingsModal from './components/screens/SettingsModal';
import AchievementsModal from './components/screens/AchievementsModal';
import { useAndroidHardwareBack } from './utils/nativeAndroid';

function GameContent() {
  const {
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
  } = useGame();

  useAndroidHardwareBack({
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
  });

  return (
    <AppShell>
      {/* 1. Screen Router with Smooth Crossfade/Scale Transition */}
      <AnimatePresence mode="wait">
        {activeScreen === 'splash' && <SplashScreen key="splash" />}
        {activeScreen === 'intro' && <IntroCutscene key="intro" />}
        {activeScreen === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <MainMenu />
          </motion.div>
        )}
        {activeScreen === 'arena' && <GameArena key="arena" />}
      </AnimatePresence>

      {/* 2. Global Modals */}
      <NightMap
        isOpen={activeModal === 'nightMap'}
        onClose={() => setActiveModal(null)}
      />

      <Shop
        isOpen={activeModal === 'shop'}
        onClose={() => setActiveModal(null)}
      />

      <CustomerAlbum
        isOpen={activeModal === 'album'}
        onClose={() => setActiveModal(null)}
      />

      <RecipeCodex
        isOpen={activeModal === 'codex'}
        onClose={() => setActiveModal(null)}
      />

      <NightSummary
        isOpen={activeModal === 'summary'}
        onClose={() => setActiveModal(null)}
      />

      <CafeDiary
        isOpen={activeModal === 'diary'}
        onClose={() => setActiveModal(null)}
      />

      <SettingsModal
        isOpen={activeModal === 'settings'}
        onClose={() => setActiveModal(null)}
      />

      <AchievementsModal
        isOpen={activeModal === 'achievements'}
        onClose={() => setActiveModal(null)}
      />

      {/* 3. Interactive Chapter Story Milestone / Finale Interlude */}
      <StoryInterlude />
    </AppShell>
  );
}

function MotionWrappedGame() {
  const { reducedMotion } = useTheme();
  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <SoundProvider>
        <GameProvider>
          <GameContent />
        </GameProvider>
      </SoundProvider>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionWrappedGame />
    </ThemeProvider>
  );
}
