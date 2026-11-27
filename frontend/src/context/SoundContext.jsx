/**
 * Sound Context for Midnight Cafe (کافه نیمه‌شب)
 * Bridges procedural Web Audio engine, 3-channel mixer sliders & weather ambience to React
 */

import React, { createContext, useContext, useState } from 'react';
import { soundEngine } from '../utils/soundEngine';

const SoundContext = createContext(null);

export function SoundProvider({ children }) {
  const [isMuted, setIsMuted] = useState(soundEngine.isMuted);
  const [isLoFiActive, setIsLoFiActive] = useState(soundEngine.isLoFiActive);
  const [sfxVolume, setSfxVolumeState] = useState(soundEngine.sfxVolume);
  const [lofiVolume, setLofiVolumeState] = useState(soundEngine.lofiVolume);
  const [ambienceVolume, setAmbienceVolumeState] = useState(soundEngine.ambienceVolume);

  const toggleMute = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    return muted;
  };

  const toggleLoFi = () => {
    const active = soundEngine.toggleLoFi();
    setIsLoFiActive(active);
    return active;
  };

  const setSfxVolume = (val) => {
    const clean = soundEngine.setSfxVolume(val);
    setSfxVolumeState(clean);
    return clean;
  };

  const setLofiVolume = (val) => {
    const clean = soundEngine.setLoFiVolume(val);
    setLofiVolumeState(clean);
    return clean;
  };

  const setAmbienceVolume = (val) => {
    const clean = soundEngine.setAmbienceVolume(val);
    setAmbienceVolumeState(clean);
    return clean;
  };

  return (
    <SoundContext.Provider
      value={{
        isMuted,
        isLoFiActive,
        sfxVolume,
        lofiVolume,
        ambienceVolume,
        toggleMute,
        toggleLoFi,
        setSfxVolume,
        setLofiVolume,
        setAmbienceVolume,
        startWeatherAmbience: (w) => soundEngine.startWeatherAmbience(w),
        stopWeatherAmbience: () => soundEngine.stopWeatherAmbience(),
        playClick: () => soundEngine.playButtonClick(),
        playHover: () => soundEngine.playHover(),
        playCashRegister: () => soundEngine.playCashRegister(),
        playSadHorn: () => soundEngine.playSadHorn(),
        playSuccess: () => soundEngine.playSuccess(),
        playAchievement: () => soundEngine.playAchievementUnlock(),
        playError: () => soundEngine.playError(),
        playDoorBell: () => soundEngine.playDoorBell(),
        playPour: () => soundEngine.playLiquidPour(),
        playClink: () => soundEngine.playIceClink(),
        playSprinkle: () => soundEngine.playSprinkle(),
        playSlide: () => soundEngine.playServeSlide(),
        playCoin: () => soundEngine.playCoin(),
        playCombo: (streak) => soundEngine.playCombo(streak),
        playPerfect: () => soundEngine.playPerfectServe(),
        playGrumpy: () => soundEngine.playGrumpyReaction(),
        playUpgrade: () => soundEngine.playUpgrade(),
        playLevelUp: () => soundEngine.playLevelUp(),
        playTrash: () => soundEngine.playTrashSplash()
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
}
