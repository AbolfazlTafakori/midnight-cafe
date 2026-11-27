/**
 * CafeStage V5 — Oversized Commercial Cafe Kiosk Interior + Animated Shift Entrance Shutter
 * Strict 4 Non-Overlapping Zones:
 * - Zone A (Right 1%..18.5%): Lower Espresso Pro + Upper Wall Shelf (Matcha Whisk)
 * - Zone B (Right 20%..44% Desktop / 15%..39% iPad): Customer Rig
 * - Zone C (Left 20%..54% Desktop / 15%..59% iPad): Speech & Order Card
 * - Zone D (Left 1%..18.5%): Lower Cozy Jazz + Upper Wall Shelf (Ice Maker / Persian Samovar)
 */

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import CafeWindow from './CafeWindow';
import LightLayer from './LightLayer';
import DecorLayer from './DecorLayer';
import CounterLayer from './CounterLayer';

export default function CafeStage({
  theme = null,
  weather = 'clear',
  nightEvent = null,
  upgrades = [],
  customerSlot = null,
  orderSlot = null,
  showEntranceShutter = false,
  shutterKey = null,
  className = '',
  children
}) {
  const prefersReducedMotion = useReducedMotion();
  const [shutterVisible, setShutterVisible] = useState(Boolean(showEntranceShutter && !prefersReducedMotion));

  useEffect(() => {
    if (showEntranceShutter && !prefersReducedMotion) {
      setShutterVisible(true);
    } else {
      setShutterVisible(false);
    }
  }, [showEntranceShutter, shutterKey, prefersReducedMotion]);

  const hasNeon = upgrades.includes('neon_sign');
  const hasChandelier = upgrades.includes('vip_chandelier');
  const hasPlants = upgrades.includes('hanging_plants');
  const hasFairyLights = upgrades.includes('fairy_window_lights');

  return (
    <div
      className={`h-[205px] sm:h-[230px] md:h-[315px] lg:h-[350px] xl:h-[375px] w-full relative overflow-hidden rounded-2xl border border-[var(--border-strong)] shadow-xl select-none ${className}`}
      style={{ backgroundColor: 'var(--counter)' }}
    >
      {/* 1A. Wooden Side Pillars Holding Floating Back-Bar Shelves (Tablet/Desktop) */}
      <div
        className="hidden md:block absolute left-0 inset-y-0 md:w-[16%] lg:w-[19%] z-0 border-r-2 border-[#231208]"
        style={{
          background: 'linear-gradient(180deg, #3A1F12 0%, #2B160C 60%, #1F0F08 100%)',
          boxShadow: 'inset -6px 0 18px rgba(0, 0, 0, 0.35)'
        }}
      >
        <div className="absolute inset-x-2.5 top-14 bottom-12 border border-amber-500/10 rounded-lg pointer-events-none" />
      </div>

      <div
        className="hidden md:block absolute right-0 inset-y-0 md:w-[16%] lg:w-[19%] z-0 border-l-2 border-[#231208]"
        style={{
          background: 'linear-gradient(180deg, #3A1F12 0%, #2B160C 60%, #1F0F08 100%)',
          boxShadow: 'inset 6px 0 18px rgba(0, 0, 0, 0.35)'
        }}
      >
        <div className="absolute inset-x-2.5 top-14 bottom-12 border border-amber-500/10 rounded-lg pointer-events-none" />
      </div>

      {/* 1B. Central Street-Facing Cafe Window */}
      <div className="absolute inset-x-2 md:left-[15%] md:right-[15%] lg:left-[19%] lg:right-[19%] top-[9%] bottom-[38px] z-0 overflow-hidden rounded-t-xl border-x-[6px] border-t-[6px] border-[#3F2415] shadow-inner">
        <CafeWindow
          theme={theme}
          weather={weather}
          nightEvent={nightEvent}
          hasNeon={false}
          className="w-full h-full border-0 rounded-none"
        />
      </div>

      {/* 2. Ceiling Beam + Hanging Plants + Chandelier + Neon Sign + Fairy Window Lights */}
      <LightLayer
        hasChandelier={hasChandelier}
        hasPlants={hasPlants}
        hasNeon={hasNeon}
        hasFairyLights={hasFairyLights}
        nightEvent={nightEvent}
      />

      {/* 2B. Candlelight Blackout Warm Kiosk Vignette Overlay */}
      {nightEvent?.id === 'candlelight_blackout' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 68% 62% at 50% 56%, rgba(245, 158, 11, 0.14) 0%, rgba(15, 23, 42, 0.36) 72%, rgba(2, 6, 23, 0.56) 100%)'
          }}
        />
      )}

      {/* 3A & 3D. Back-Bar Floating Wall Shelves + Oversized Countertop Equipment */}
      <DecorLayer upgrades={upgrades} />

      {/* 3B. ZONE B — Customer Service Window */}
      {customerSlot && (
        <div className="absolute inset-x-4 md:inset-x-auto md:right-[15.5%] md:w-[24.5%] lg:right-[20%] lg:w-[24%] bottom-[34px] z-20 flex items-end justify-center overflow-hidden pointer-events-none">
          {customerSlot}
        </div>
      )}

      {/* 3C. ZONE C — Dedicated Order & Speech Bubble (Tablet/Desktop Only) */}
      {orderSlot && (
        <div className="hidden md:flex absolute md:left-[16%] md:w-[44%] lg:left-[20%] lg:w-[34%] md:top-[22%] lg:top-[20%] bottom-[38px] z-30 items-center pointer-events-none">
          {orderSlot}
        </div>
      )}

      {/* Optional Fallback Children Slot */}
      {children}

      {/* 4. Full-Width Physical Wooden Countertop Slab */}
      <CounterLayer />

      {/* 5. Animated Roll-Up Metal Kiosk Shutter on Shift Start */}
      {shutterVisible && (
        <motion.div
          key={`shutter-${shutterKey || 'shift'}`}
          initial={{ y: '0%' }}
          animate={{ y: '-105%' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={() => setShutterVisible(false)}
          className="absolute inset-0 z-40 pointer-events-none flex flex-col justify-end border-b-4 border-amber-500/80 shadow-2xl"
          style={{
            background:
              'repeating-linear-gradient(180deg, #334155 0px, #334155 14px, #1E293B 15px, #475569 18px)'
          }}
        >
          <div className="w-full h-3.5 bg-slate-700 border-t border-slate-500/50 flex items-center justify-center">
            <span className="w-16 h-1.5 rounded-full bg-amber-400/90" />
          </div>
        </motion.div>
      )}
    </div>
  );
}
