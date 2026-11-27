/**
 * Ceiling Beam, Fairy Window Lights, Neon Sign, Hanging Plants & Twin Pendant / VIP Chandelier Layer
 * Strict non-overlapping ceiling zones clear of Back-Bar Wall Shelves and Order Ticket (`Zone C`).
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  HangingPlantsProp,
  VipChandelierProp,
  NeonSignProp,
  FairyWindowLightsProp
} from './props';

function StarterPendantLamp({ delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const glowId = `pendantGlow-${uid}`;

  return (
    <motion.div
      animate={prefersReducedMotion ? { rotate: 0 } : { rotate: [-1.1, 1.1, -1.1] }}
      transition={{ duration: 6.5, delay, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: 'top center' }}
      className="w-16 sm:w-20 h-14 pointer-events-none select-none flex justify-center"
    >
      <svg viewBox="0 0 100 84" className="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line x1="50" y1="0" x2="50" y2="28" stroke="#1E293B" strokeWidth="3" />
        <path d="M28 42 Q50 22 72 42 Z" fill="#292524" stroke="#D97706" strokeWidth="1.5" />
        <circle cx="50" cy="44" r="6.5" fill="#FEF08A" />
        <circle cx="50" cy="44" r="16" fill={`url(#${glowId})`} opacity="0.6" />
      </svg>
    </motion.div>
  );
}

export default function LightLayer({
  hasChandelier = false,
  hasPlants = false,
  hasNeon = false,
  hasFairyLights = false,
  nightEvent = null,
  className = ''
}) {
  const prefersReducedMotion = useReducedMotion();
  const isBlackout = nightEvent?.id === 'candlelight_blackout';

  return (
    <div className={`absolute top-0 inset-x-0 h-[76px] z-10 pointer-events-none select-none ${className}`}>
      {/* Continuous Top Dark-Wood Kiosk Awning Beam */}
      <div
        className="w-full h-5 border-b-2 border-[#1A0D06] shadow-md relative z-20"
        style={{ background: 'linear-gradient(180deg, #2D180D 0%, #442515 100%)' }}
      />

      {/* Warm Blackout Candle Glow Wash */}
      {isBlackout && (
        <motion.div
          aria-hidden="true"
          animate={prefersReducedMotion ? { opacity: 0.35 } : { opacity: [0.28, 0.45, 0.32] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-0 top-5 h-16 z-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 65% 85% at 50% 20%, rgba(245, 158, 11, 0.25), transparent 75%)'
          }}
        />
      )}

      {/* Warm Fairy Window Bulb Garland Across Upper Kiosk Window Arch */}
      {hasFairyLights && (
        <div className="hidden sm:block absolute top-2 inset-x-[16%] lg:inset-x-[20%] z-10">
          <FairyWindowLightsProp compact className="w-full h-auto max-h-[54px]" />
        </div>
      )}

      {/* Far-Left Hanging Botanical Plant (strictly clear above Left Wall Shelf) */}
      {hasPlants && (
        <div className="hidden md:block absolute top-0.5 left-[2.2%] w-12 lg:w-14 z-20">
          <HangingPlantsProp compact className="w-full h-auto drop-shadow-md" />
        </div>
      )}

      {/* Far-Right Hanging Botanical Plant (strictly clear above Right Wall Shelf) */}
      {hasPlants && (
        <div className="hidden md:block absolute top-0.5 right-[2.2%] w-12 lg:w-14 z-20">
          <HangingPlantsProp compact className="w-full h-auto drop-shadow-md" />
        </div>
      )}

      {/* Left Pendant / VIP Chandelier (`left: 27%`) */}
      <div className={`hidden md:block absolute top-0 left-[27%] -translate-x-1/2 z-20 transition-opacity duration-500 ${isBlackout ? 'opacity-40' : 'opacity-100'}`}>
        {hasChandelier ? (
          <VipChandelierProp compact className="w-[74px] lg:w-24 h-auto drop-shadow-md" />
        ) : (
          <StarterPendantLamp delay={0} />
        )}
      </div>

      {/* Right Pendant / VIP Chandelier (`right: 27%`) */}
      <div className={`hidden md:block absolute top-0 right-[27%] translate-x-1/2 z-20 transition-opacity duration-500 ${isBlackout ? 'opacity-40' : 'opacity-100'}`}>
        {hasChandelier ? (
          <VipChandelierProp compact className="w-[74px] lg:w-24 h-auto drop-shadow-md" />
        ) : (
          <StarterPendantLamp delay={0.8} />
        )}
      </div>

      {/* Centered Generous Glowing Neon Sign (`top-1.5 left-1/2 -translate-x-1/2`) */}
      {hasNeon && (
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-[132px] sm:w-[156px] lg:w-[174px] z-20">
          <NeonSignProp compact className="w-full h-auto drop-shadow-lg" />
        </div>
      )}
    </div>
  );
}
