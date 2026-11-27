/**
 * Cup — Cinema-Grade 2.5D Double-Walled Cafe Glass / Artisanal Golden Vessel (`viewBox="0 0 220 220"`)
 * Features exact `#cup-inner-clip`, hollow clear empty state, micro-squash ingredient reactions,
 * surface splash droplets/ripple, exterior ice condensation, and golden upgrade trim.
 */

import React, { useEffect, useId, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, useAnimationControls } from 'framer-motion';
import LiquidLayer, { getLiquidTopY } from './LiquidLayer';
import IceLayer, { ColdCondensation } from './IceLayer';
import FoamLayer from './FoamLayer';
import SteamLayer from './SteamLayer';

const Cup = React.memo(function Cup({
  base = null,
  addIns = [],
  topping = null,
  hasGoldenCup = false,
  isServing = false,
  pourSplash = null,
  compact = false,
  className = ''
}) {
  const prefersReducedMotion = useReducedMotion();
  const cupControls = useAnimationControls();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const sheenId = `cupGlassSheen-${uid}`;
  const goldRimId = `cupGoldRim-${uid}`;
  const coasterId = `cupMetallicCoaster-${uid}`;
  const innerClipId = `cup-inner-clip-${uid}`;

  const prevSignatureRef = useRef('');
  const prevBaseRef = useRef(base);

  const signature = `${base || 'none'}::${[...addIns].sort().join('+')}::${topping || 'none'}`;

  useEffect(() => {
    if (prevBaseRef.current && !base) {
      if (!prefersReducedMotion) {
        cupControls.start({
          scaleY: [1, 0.92, 1],
          opacity: [1, 0.72, 1],
          transition: { duration: 0.24, ease: 'easeOut' }
        });
      }
    } else if (prevSignatureRef.current && prevSignatureRef.current !== signature && base) {
      if (!prefersReducedMotion) {
        cupControls.start({
          scaleY: [1, 0.96, 1.02, 1],
          scaleX: [1, 1.03, 0.99, 1],
          transition: { duration: 0.28, ease: 'easeOut' }
        });
      }
    }
    prevBaseRef.current = base;
    prevSignatureRef.current = signature;
  }, [signature, base, cupControls, prefersReducedMotion]);

  useEffect(() => {
    if (isServing && !compact && !prefersReducedMotion) {
      cupControls.start({
        y: -12,
        scale: 0.94,
        opacity: 0.85,
        transition: { duration: 0.22, ease: 'easeOut' }
      });
    } else {
      cupControls.start({
        y: 0,
        scale: 1,
        opacity: 1,
        transition: { duration: 0.2 }
      });
    }
  }, [isServing, compact, cupControls, prefersReducedMotion]);

  const hasIce = addIns.includes('ice');
  const hasCinnamon = addIns.includes('cinnamon');
  const hasMint = addIns.includes('mint');
  const isHot = Boolean(base) && !hasIce;
  const liquidTopY = getLiquidTopY(base, addIns.length);

  const sizeClass = compact ? 'w-[64px] h-[64px]' : 'w-full h-full';

  return (
    <div className={`relative ${sizeClass} flex items-end justify-center select-none ${className}`}>
      <motion.svg
        viewBox="0 0 220 220"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMax meet"
        className="w-full h-full drop-shadow-lg overflow-visible"
        animate={cupControls}
        style={{ originX: '110px', originY: '198px' }}
      >
        <defs>
          {/* Soft translucent sheen for empty/clear glass walls */}
          <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.22)" />
            <stop offset="22%" stopColor="rgba(255, 255, 255, 0.03)" />
            <stop offset="78%" stopColor="rgba(255, 255, 255, 0.02)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0.16)" />
          </linearGradient>

          <linearGradient id={goldRimId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="50%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          <linearGradient id={coasterId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          {/* Exact Inner Glass Clipping Mask (Strict 4px+ Inner Wall Margin Including Bottom Corners) */}
          <clipPath id={innerClipId} clipPathUnits="userSpaceOnUse">
            <path d="M60.5 55.5 L70 176 Q71.5 185.5 82 185.5 L138 185.5 Q148.5 185.5 150 176 L159.5 55.5 Z" />
          </clipPath>
        </defs>

        {/* 1. Soft Contact Shadow Under Coaster */}
        <ellipse cx="110" cy="206" rx="70" ry="7" fill="rgba(0, 0, 0, 0.28)" />

        {/* 2. Metallic Drip Coaster OR Artisanal Golden Saucer */}
        <ellipse
          cx="110"
          cy="198"
          rx="68"
          ry="12"
          fill={hasGoldenCup ? '#1E293B' : `url(#${coasterId})`}
          stroke={hasGoldenCup ? `url(#${goldRimId})` : '#1E293B'}
          strokeWidth={hasGoldenCup ? '2.6' : '1.8'}
        />
        <ellipse
          cx="110"
          cy="196"
          rx="55"
          ry="7.5"
          fill={hasGoldenCup ? '#D97706' : '#475569'}
          opacity={hasGoldenCup ? '0.35' : '0.45'}
        />
        {hasGoldenCup && (
          <ellipse
            cx="110"
            cy="196"
            rx="46"
            ry="5"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            opacity="0.85"
          />
        )}

        {/* 3. Silky Rising Hot Steam */}
        <SteamLayer isHot={isHot} surfaceY={liquidTopY} />

        {/* 4. Hollow Clear Double-Walled Glass Interior (Unmistakably Empty When base === null) */}
        <path
          d="M56 54 L66 178 Q67 190 80 190 L140 190 Q153 190 154 178 L164 54 Z"
          fill="var(--cup-empty-bg)"
        />
        {!base && (
          <path
            d="M60 54 Q110 46 160 54"
            fill="none"
            stroke="var(--cup-empty-wall)"
            strokeWidth="2"
          />
        )}

        {/* 5. Glass / Gold-Trimmed Cup Handle */}
        <path
          d="M157 74 C190 74, 190 148, 152 148"
          fill="none"
          stroke={hasGoldenCup ? 'rgba(245, 158, 11, 0.25)' : 'var(--cup-empty-wall)'}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M157 74 C190 74, 190 148, 152 148"
          fill="none"
          stroke={hasGoldenCup ? `url(#${goldRimId})` : 'var(--cup-empty-stroke)'}
          strokeWidth={hasGoldenCup ? '2.8' : '2.2'}
          strokeLinecap="round"
        />

        {/* 6. Strictly Clipped Liquid Layers, Swirls, Ice Cubes & Surface Splash */}
        <g clipPath={`url(#${innerClipId})`}>
          <LiquidLayer base={base} addIns={addIns} />
          <IceLayer hasIce={hasIce} liquidTopY={liquidTopY} />

          {/* Surface Impact Ripple & Splash Droplets On Liquid Pour */}
          <AnimatePresence>
            {pourSplash && base && (
              <motion.g
                key={pourSplash.id}
                initial={{ opacity: 0.95 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
              >
                <motion.ellipse
                  cx="110"
                  cy={liquidTopY}
                  rx="8"
                  ry="2.5"
                  fill="none"
                  stroke={pourSplash.color || '#F59E0B'}
                  strokeWidth="2.5"
                  initial={{ scale: 0.4, opacity: 0.95 }}
                  animate={{ scale: 3.4, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ originX: '110px', originY: `${liquidTopY}px` }}
                />
                {[
                  { dx: -14, dy: -16 },
                  { dx: 12, dy: -18 },
                  { dx: -6, dy: -22 },
                  { dx: 18, dy: -12 }
                ].map((drop, idx) => (
                  <motion.circle
                    key={idx}
                    cx="110"
                    cy={liquidTopY}
                    r="2.4"
                    fill={pourSplash.color || '#F59E0B'}
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{ x: drop.dx, y: drop.dy, scale: 0.2, opacity: 0 }}
                    transition={{ duration: 0.38, ease: 'easeOut' }}
                  />
                ))}
              </motion.g>
            )}
          </AnimatePresence>
        </g>

        {/* 7. Surface Foam / Whipped Cream / Drizzles / Toppings / Mint Leaves */}
        <FoamLayer
          hasBase={Boolean(base)}
          topping={topping}
          hasCinnamon={hasCinnamon}
          hasMint={hasMint}
          liquidTopY={liquidTopY}
        />

        {/* 8. Exterior Cold Condensation Droplets (Outside liquid clip!) */}
        <ColdCondensation hasIce={hasIce} />

        {/* 9. Crisp Outer Double-Wall Gloss & Gold Trim Rim */}
        <path
          d="M56 54 L66 178 Q67 190 80 190 L140 190 Q153 190 154 178 L164 54 Z"
          fill={`url(#${sheenId})`}
          stroke={hasGoldenCup ? `url(#${goldRimId})` : 'var(--cup-empty-stroke)'}
          strokeWidth={hasGoldenCup ? '2.8' : '2.2'}
        />

        {/* Crisp Vertical Specular Highlight on Left Wall */}
        <path
          d="M68 68 L74 172"
          stroke="rgba(255, 255, 255, 0.38)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Elliptical Cup Rim Highlight */}
        <ellipse
          cx="110"
          cy="54"
          rx="54"
          ry="9.5"
          fill="none"
          stroke={hasGoldenCup ? `url(#${goldRimId})` : 'var(--cup-empty-stroke)'}
          strokeWidth={hasGoldenCup ? '3.2' : '2.2'}
        />
      </motion.svg>
    </div>
  );
});

export default Cup;
