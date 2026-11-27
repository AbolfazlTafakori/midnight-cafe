/**
 * LiquidLayer — Cinema-Grade Multi-Base Shader, Dual-Phase Waves & Marbled Swirl Physics
 * Unified viewBox="0 0 220 220" strictly clipped inside Cup `#cup-inner-clip` (`y=55..186.5`).
 */

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function getLiquidTopY(base, addInsCount = 0) {
  if (!base) return 186.5;
  if (addInsCount >= 2) return 73; // 86% fill
  if (addInsCount === 1) return 92; // 72% fill
  return 113; // 56% fill
}

export default function LiquidLayer({
  base = null,
  addIns = []
}) {
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  if (!base) return null;

  const hasSteamedMilk = addIns.includes('steamed_milk');
  const hasOatMilk = addIns.includes('oat_milk');
  const hasMilk = hasSteamedMilk || hasOatMilk;
  const hasCaramel = addIns.includes('caramel');
  const hasVanilla = addIns.includes('vanilla');
  const hasHazelnut = addIns.includes('hazelnut');
  const hasCinnamon = addIns.includes('cinnamon');
  const hasCardamom = addIns.includes('cardamom');
  const hasRosewater = addIns.includes('rosewater');

  const topY = getLiquidTopY(base, addIns.length);

  // Double-period horizontal sine wave template shifted dynamically by `topY`
  const wavePath = 'M 0 0 Q 22 -5 44 0 T 88 0 T 132 0 T 176 0 T 220 0 L 220 150 L 0 150 Z';

  const gradIds = {
    espressoPure: `liqEspressoPure-${uid}`,
    espressoMilky: `liqEspressoMilky-${uid}`,
    espressoCrema: `liqEspressoCrema-${uid}`,
    teaPure: `liqTeaPure-${uid}`,
    teaMilky: `liqTeaMilky-${uid}`,
    cocoaPure: `liqCocoaPure-${uid}`,
    cocoaMilky: `liqCocoaMilky-${uid}`,
    matchaPure: `liqMatchaPure-${uid}`,
    matchaMilky: `liqMatchaMilky-${uid}`,
    hibiscusPure: `liqHibiscusPure-${uid}`,
    hibiscusMilky: `liqHibiscusMilky-${uid}`,
    saffronPure: `liqSaffronPure-${uid}`,
    saffronMilky: `liqSaffronMilky-${uid}`
  };

  const baseFillMap = {
    espresso: hasMilk ? `url(#${gradIds.espressoMilky})` : `url(#${gradIds.espressoPure})`,
    tea: hasMilk ? `url(#${gradIds.teaMilky})` : `url(#${gradIds.teaPure})`,
    cocoa: hasMilk ? `url(#${gradIds.cocoaMilky})` : `url(#${gradIds.cocoaPure})`,
    matcha: hasMilk ? `url(#${gradIds.matchaMilky})` : `url(#${gradIds.matchaPure})`,
    hibiscus: hasMilk ? `url(#${gradIds.hibiscusMilky})` : `url(#${gradIds.hibiscusPure})`,
    saffron_brew: hasMilk ? `url(#${gradIds.saffronMilky})` : `url(#${gradIds.saffronPure})`
  };

  const backWaveColorMap = {
    espresso: hasMilk ? '#8D5A3B' : '#261107',
    tea: hasMilk ? '#BE7F44' : '#92400E',
    cocoa: hasMilk ? '#5B2A0F' : '#2C1104',
    matcha: hasMilk ? '#22C55E' : '#15803D',
    hibiscus: hasMilk ? '#FB7185' : '#9F1239',
    saffron_brew: hasMilk ? '#EAB308' : '#CA8A04'
  };

  const frontHighlightMap = {
    espresso: hasMilk ? '#FAF3EA' : '#D97706',
    tea: hasMilk ? '#F3DEC3' : '#F59E0B',
    cocoa: hasMilk ? '#A57252' : '#78350F',
    matcha: hasMilk ? '#BBF7D0' : '#4ADE80',
    hibiscus: hasMilk ? '#FFE4E6' : '#FB7185',
    saffron_brew: hasMilk ? '#FEF9C3' : '#FDE047'
  };

  return (
    <motion.g
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: topY }}
      transition={{ type: 'spring', stiffness: 155, damping: 22 }}
    >
      <defs>
        {/* 1. Espresso */}
        <linearGradient id={gradIds.espressoPure} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#421F0F" />
          <stop offset="55%" stopColor="#261006" />
          <stop offset="100%" stopColor="#140702" />
        </linearGradient>
        <linearGradient id={gradIds.espressoMilky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B8825C" />
          <stop offset="50%" stopColor="#8F5736" />
          <stop offset="100%" stopColor="#6B3C20" />
        </linearGradient>
        <linearGradient id={gradIds.espressoCrema} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="35%" stopColor="#D97706" />
          <stop offset="70%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>

        {/* 2. Tea */}
        <linearGradient id={gradIds.teaPure} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#B45309" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
        <linearGradient id={gradIds.teaMilky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4AE77" />
          <stop offset="55%" stopColor="#C18246" />
          <stop offset="100%" stopColor="#945926" />
        </linearGradient>

        {/* 3. Cocoa */}
        <linearGradient id={gradIds.cocoaPure} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#52260D" />
          <stop offset="55%" stopColor="#381806" />
          <stop offset="100%" stopColor="#210D03" />
        </linearGradient>
        <linearGradient id={gradIds.cocoaMilky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#804523" />
          <stop offset="50%" stopColor="#602E12" />
          <stop offset="100%" stopColor="#421C08" />
        </linearGradient>

        {/* 4. Matcha */}
        <linearGradient id={gradIds.matchaPure} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="50%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
        <linearGradient id={gradIds.matchaMilky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="55%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>

        {/* 5. Hibiscus */}
        <linearGradient id={gradIds.hibiscusPure} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#BE123C" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
        <linearGradient id={gradIds.hibiscusMilky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FECDD3" />
          <stop offset="55%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#BE123C" />
        </linearGradient>

        {/* 6. Golden Saffron Infusion */}
        <linearGradient id={gradIds.saffronPure} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FACC15" stopOpacity="0.94" />
          <stop offset="52%" stopColor="#EAB308" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>
        <linearGradient id={gradIds.saffronMilky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>
      </defs>

      {/* A. Back Phase Surface Wave (Darker translucent depth) */}
      <motion.path
        d={wavePath}
        fill={backWaveColorMap[base] || '#261006'}
        opacity="0.72"
        transform="translate(-16, -3)"
        animate={prefersReducedMotion ? { x: 0 } : { x: [0, -24, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* B. Main Liquid Body Wave */}
      <motion.path
        d={wavePath}
        fill={baseFillMap[base] || `url(#${gradIds.espressoPure})`}
        opacity={base === 'tea' || base === 'hibiscus' || base === 'saffron_brew' ? 0.92 : 1}
        animate={prefersReducedMotion ? { x: 0 } : { x: [-22, 0, -22] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Saffron Threads & Golden Shimmer */}
      {base === 'saffron_brew' && (
        <g stroke="#DC2626" strokeWidth="1.4" strokeLinecap="round" opacity="0.82">
          <path d="M 86 12 Q 92 9 96 14" fill="none" />
          <path d="M 118 22 Q 124 18 128 24" fill="none" />
          <path d="M 98 34 Q 103 31 107 35" fill="none" />
        </g>
      )}

      {/* C. Base-Specific Surface Sheen & Crema Band */}
      {base === 'espresso' && !hasMilk && (
        <g>
          <rect x="45" y="-1.5" width="130" height="7.5" rx="3" fill={`url(#${gradIds.espressoCrema})`} opacity="0.95" />
          <g fill="#FDE68A" opacity="0.6">
            <circle cx="84" cy="2" r="1.4" />
            <circle cx="98" cy="1" r="1.7" />
            <circle cx="116" cy="2.5" r="1.3" />
            <circle cx="132" cy="1.5" r="1.6" />
          </g>
        </g>
      )}

      {base === 'matcha' && !hasMilk && (
        <g fill="#DCFCE7" opacity="0.72">
          <circle cx="88" cy="2" r="1.5" />
          <circle cx="105" cy="1.2" r="1.8" />
          <circle cx="123" cy="2.5" r="1.4" />
          <circle cx="136" cy="1.5" r="1.2" />
        </g>
      )}

      {(base === 'tea' || base === 'hibiscus' || base === 'cocoa' || base === 'saffron_brew') && !hasMilk && (
        <path
          d="M 58 2 Q 110 -3 162 2"
          fill="none"
          stroke={frontHighlightMap[base]}
          strokeWidth="2.2"
          opacity="0.65"
        />
      )}

      {/* D. Distinct Marbled Milk Swirl Ribbons */}
      {hasSteamedMilk && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ duration: 0.45 }}>
          <ellipse cx="110" cy="1.5" rx="52" ry="6" fill="#FFFDF8" opacity="0.82" />
          <motion.path
            d="M 62 18 Q 92 6 112 24 T 156 18"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="8.5"
            strokeLinecap="round"
            opacity="0.78"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
          <motion.path
            d="M 70 46 Q 102 62 124 44 T 150 54"
            fill="none"
            stroke="#FAF5EC"
            strokeWidth="6.5"
            strokeLinecap="round"
            opacity="0.62"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
          />
        </motion.g>
      )}

      {hasOatMilk && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.88 }} transition={{ duration: 0.45 }}>
          <ellipse cx="110" cy="2" rx="52" ry="5.5" fill="#F3E7D4" opacity="0.78" />
          <motion.path
            d="M 65 22 Q 96 10 116 28 T 154 24"
            fill="none"
            stroke="#EFE0C9"
            strokeWidth="7.5"
            strokeLinecap="round"
            opacity="0.74"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
        </motion.g>
      )}

      {/* E. Distinct Syrup & Essence Ribbons */}
      {hasCaramel && (
        <motion.path
          d="M 72 16 Q 98 36 112 18 T 148 24"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="6.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.92 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      )}

      {hasVanilla && (
        <motion.path
          d="M 74 32 Q 104 18 122 36 T 146 30"
          fill="none"
          stroke="#FEF3C7"
          strokeWidth="5.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.86 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      )}

      {hasHazelnut && (
        <motion.path
          d="M 70 42 Q 100 58 118 40 T 148 48"
          fill="none"
          stroke="#A16207"
          strokeWidth="5.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.88 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      )}

      {/* F. Suspended Cinnamon, Cardamom Pods & Rosewater Swirl */}
      {hasRosewater && (
        <motion.path
          d="M 68 24 Q 98 10 118 28 T 152 22"
          fill="none"
          stroke="#FDA4AF"
          strokeWidth="5.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        />
      )}

      {hasCardamom && (
        <motion.g
          fill="#65A30D"
          stroke="#365314"
          strokeWidth="0.9"
          animate={prefersReducedMotion ? { y: 0 } : { y: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="88" cy="18" rx="3.8" ry="2.3" transform="rotate(-22 88 18)" />
          <ellipse cx="122" cy="15" rx="3.8" ry="2.3" transform="rotate(18 122 15)" />
          <ellipse cx="105" cy="29" rx="3.4" ry="2" transform="rotate(-10 105 29)" />
        </motion.g>
      )}

      {hasCinnamon && (
        <motion.g
          fill="#9A3412"
          opacity="0.72"
          animate={prefersReducedMotion ? { y: 0 } : { y: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="80" cy="14" r="1.4" />
          <circle cx="94" cy="22" r="1.7" />
          <circle cx="108" cy="12" r="1.3" />
          <circle cx="122" cy="25" r="1.6" />
          <circle cx="136" cy="16" r="1.4" />
          <circle cx="100" cy="30" r="1.2" />
        </motion.g>
      )}
    </motion.g>
  );
}
