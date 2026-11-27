/**
 * CharacterBase — Shared 2D Vector Canvas & Animation Rig Engine
 * Midnight Cafe (کافه نیمه‌شب)
 *
 * Canvas Standard:
 * - viewBox="0 0 260 280", width="100%", height="100%", preserveAspectRatio="xMidYMax meet"
 * - Master Anatomical Grid: Head center (130, 118), Eyes at y=114, Nose at (130, 127), Mouth at (130, 145)
 * - 6 calibrated mood expressions: neutral, talking, impatient, sipping, delighted, angry
 */

import React from 'react';
import { motion } from 'framer-motion';

export default function CharacterBase({
  characterId,
  expression = 'neutral',
  isTalking = false,
  className = '',
  defs = null,
  backLayers = null,
  body = null,
  head = null,
  hair = null,
  features = null,
  frontLayers = null,
  skinNeckColor = '#F3B889',
  eyeColor = '#1E293B',
  eyeScleraColor = '#FFFFFF',
  browColor = '#1E293B',
  noseStrokeColor = '#9A3412',
  lipColor = '#881337',
  blushColor = 'rgba(244, 63, 94, 0.22)',
  hasBlush = true,
  hasEyelashes = false
}) {
  const isDelighted = expression === 'delighted';
  const isAngry = expression === 'angry';
  const isImpatient = expression === 'impatient';
  const isSipping = expression === 'sipping';
  const isTalkingNow = isTalking || expression === 'talking';

  const uid = `rig_${characterId}`;

  return (
    <div
      className={`relative flex items-end justify-center select-none pointer-events-none ${
        className || 'w-full h-full'
      }`}
    >
      <motion.svg
        viewBox="0 0 260 280"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMax meet"
        className="w-full h-full drop-shadow-xl overflow-visible"
        animate={
          isAngry
            ? { x: [0, -3.5, 3.5, -2, 2, 0], y: [0, -1, 0] }
            : isSipping
            ? { y: [0, -5, 0], scaleY: [1, 1.018, 1] }
            : isDelighted
            ? { y: [0, -3.5, 0], scaleY: [1, 1.02, 1] }
            : { y: [0, -2, 0], scaleY: [1, 1.012, 1] }
        }
        transition={{
          duration: isAngry ? 0.6 : isSipping ? 2.0 : isDelighted ? 1.6 : 3.4,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{ originY: '270px' }}
      >
        <defs>
          {/* Subtle soft cast shadow under chin */}
          <radialGradient id={`${uid}_chinShadow`} cx="50%" cy="25%" r="55%">
            <stop offset="0%" stopColor="rgba(15, 23, 42, 0.34)" />
            <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
          </radialGradient>

          {/* Coffee cup gradient for sipping overlay */}
          <linearGradient id={`${uid}_cupGrad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          {defs}
        </defs>

        {/* 1. Back Layers (Back hair, collars behind neck, chair/headset band behind) */}
        {backLayers}

        {/* 2. Neck & Chin Cast Shadow (x=114..146, y=156..184) */}
        <g id="neck-group">
          <rect x="115" y="156" width="30" height="30" rx="8" fill={skinNeckColor} />
          <path
            d="M115 156 Q130 172 145 156 L145 170 Q130 178 115 170 Z"
            fill={`url(#${uid}_chinShadow)`}
          />
        </g>

        {/* 3. Shoulders & Torso Body (y=176..280, smoothly widening x=42..218) */}
        {body}

        {/* 4. Head, Face Base & Ears (centered around 130, 118) */}
        {head}

        {/* 5. Soft Cheeks Blush */}
        {hasBlush && (
          <g id="blush-group">
            <ellipse
              cx="101"
              cy="131"
              rx="8.5"
              ry="4.5"
              fill={blushColor}
              opacity={isDelighted ? 0.95 : 0.7}
            />
            <ellipse
              cx="159"
              cy="131"
              rx="8.5"
              ry="4.5"
              fill={blushColor}
              opacity={isDelighted ? 0.95 : 0.7}
            />
          </g>
        )}

        {/* 6. Facial Details (Laugh lines, freckles, mustache, beard, paint smudge, dark eye circles) */}
        {features}

        {/* 7. Eyes & Eyebrows Group (Aligned strictly at y=114, left=108, right=152) */}
        <g id="eyes-group">
          {isDelighted ? (
            <g stroke={browColor} strokeWidth="2.8" strokeLinecap="round" fill="none">
              <path d="M99 115 Q108 106 117 115" stroke="#0F172A" />
              <path d="M143 115 Q152 106 161 115" stroke="#0F172A" />
              <path d="M97 101 Q108 96 119 101" strokeWidth="2.3" />
              <path d="M141 101 Q152 96 163 101" strokeWidth="2.3" />
            </g>
          ) : isSipping ? (
            <g stroke={browColor} strokeWidth="2.6" strokeLinecap="round" fill="none">
              <path d="M99 113 Q108 120 117 113" stroke="#0F172A" />
              <path d="M143 113 Q152 120 161 113" stroke="#0F172A" />
              <path d="M97 103 Q108 101 119 104" strokeWidth="2.2" />
              <path d="M141 104 Q152 101 163 103" strokeWidth="2.2" />
            </g>
          ) : isAngry ? (
            <g>
              <path d="M95 99 L120 109" stroke={browColor} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M165 99 L140 109" stroke={browColor} strokeWidth="3.2" strokeLinecap="round" />
              {/* Left Eye */}
              <ellipse cx="108" cy="114" rx="7.2" ry="6" fill={eyeScleraColor} />
              <circle cx="108" cy="114" r="4.2" fill={eyeColor} />
              <circle cx="108" cy="114" r="2.1" fill="#0F172A" />
              <circle cx="109.5" cy="112.2" r="1.4" fill="#FFFFFF" />
              <path d="M100 110 Q108 107 116 111" fill="none" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
              {/* Right Eye */}
              <ellipse cx="152" cy="114" rx="7.2" ry="6" fill={eyeScleraColor} />
              <circle cx="152" cy="114" r="4.2" fill={eyeColor} />
              <circle cx="152" cy="114" r="2.1" fill="#0F172A" />
              <circle cx="153.5" cy="112.2" r="1.4" fill="#FFFFFF" />
              <path d="M144 111 Q152 107 160 110" fill="none" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          ) : isImpatient ? (
            <g>
              <path d="M96 101 Q108 106 120 101" stroke={browColor} strokeWidth="2.8" strokeLinecap="round" fill="none" />
              <path d="M140 104 Q152 100 164 105" stroke={browColor} strokeWidth="2.8" strokeLinecap="round" fill="none" />
              {/* Side-glancing eyes */}
              <ellipse cx="108" cy="114" rx="7.5" ry="6.5" fill={eyeScleraColor} />
              <circle cx="106" cy="114" r="4.2" fill={eyeColor} />
              <circle cx="106" cy="114" r="2" fill="#0F172A" />
              <circle cx="107.2" cy="112.2" r="1.4" fill="#FFFFFF" />
              <path d="M100 109 Q108 107 116 109" fill="none" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />

              <ellipse cx="152" cy="114" rx="7.5" ry="6.5" fill={eyeScleraColor} />
              <circle cx="150" cy="114" r="4.2" fill={eyeColor} />
              <circle cx="150" cy="114" r="2" fill="#0F172A" />
              <circle cx="151.2" cy="112.2" r="1.4" fill="#FFFFFF" />
              <path d="M144 109 Q152 107 160 109" fill="none" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
            </g>
          ) : (
            <motion.g
              animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
              transition={{ duration: 4.6, repeat: Infinity, times: [0, 0.88, 0.91, 0.94, 1] }}
              style={{ originY: '114px' }}
            >
              {/* Natural Eyebrows */}
              <path d="M96 103 Q108 98.5 120 102" stroke={browColor} strokeWidth="2.4" strokeLinecap="round" fill="none" />
              <path d="M140 102 Q152 98.5 164 103" stroke={browColor} strokeWidth="2.4" strokeLinecap="round" fill="none" />

              {/* Left Eye */}
              <ellipse cx="108" cy="114" rx="7.5" ry="6.8" fill={eyeScleraColor} />
              <circle cx="108" cy="114" r="4.4" fill={eyeColor} />
              <circle cx="108" cy="114" r="2.2" fill="#0F172A" />
              <circle cx="109.6" cy="112" r="1.5" fill="#FFFFFF" />
              <path
                d={hasEyelashes ? 'M99 112 Q108 106 116 111 M99 112 L96 109' : 'M100 110 Q108 106.5 116 110'}
                fill="none"
                stroke="#0F172A"
                strokeWidth={hasEyelashes ? '2.1' : '1.6'}
                strokeLinecap="round"
              />

              {/* Right Eye */}
              <ellipse cx="152" cy="114" rx="7.5" ry="6.8" fill={eyeScleraColor} />
              <circle cx="152" cy="114" r="4.4" fill={eyeColor} />
              <circle cx="152" cy="114" r="2.2" fill="#0F172A" />
              <circle cx="153.6" cy="112" r="1.5" fill="#FFFFFF" />
              <path
                d={hasEyelashes ? 'M144 111 Q152 106 161 112 M161 112 L164 109' : 'M144 110 Q152 106.5 160 110'}
                fill="none"
                stroke="#0F172A"
                strokeWidth={hasEyelashes ? '2.1' : '1.6'}
                strokeLinecap="round"
              />
            </motion.g>
          )}
        </g>

        {/* 8. Nose (Anchor at (130, 127)) */}
        <path
          d="M130 120 L127 129 Q130 132 133.5 129"
          fill="none"
          stroke={noseStrokeColor}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 9. Mouth (Anchor at (130, 145)) */}
        <g id="mouth-group">
          {isTalkingNow ? (
            <motion.ellipse
              cx="130"
              cy="145"
              rx="6"
              ry="4"
              fill={lipColor}
              animate={{ scaleY: [0.55, 1.35, 0.5, 1.15, 0.55] }}
              transition={{ duration: 0.32, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '130px', originY: '145px' }}
            />
          ) : isDelighted ? (
            <g>
              <path d="M120 142 Q130 154 140 142 Z" fill={lipColor} stroke={lipColor} strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M123 144 Q130 147 137 144" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          ) : isAngry ? (
            <path d="M122 149 Q130 142 138 149" fill="none" stroke={lipColor} strokeWidth="2.8" strokeLinecap="round" />
          ) : isSipping ? (
            <ellipse cx="130" cy="144" rx="4" ry="3.8" fill={lipColor} />
          ) : isImpatient ? (
            <path d="M122 146 L138 144" fill="none" stroke={lipColor} strokeWidth="2.4" strokeLinecap="round" />
          ) : (
            <path d="M123 144.5 Q130 148 137 144.5" fill="none" stroke={lipColor} strokeWidth="2.2" strokeLinecap="round" />
          )}
        </g>

        {/* 10. Front Hair, Bangs & Hats */}
        {hair}

        {/* 11. Front Accessories, Glasses, Scarf Knots & Held Props */}
        {frontLayers}

        {/* 12. Atmospheric Emotion Overlays */}
        {isImpatient && (
          <motion.g
            animate={{ opacity: [0, 1, 0], y: [-4, -22] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
          >
            <path d="M196 86 C192 79, 189 72, 193 64 C197 57, 204 64, 201 74 Z" fill="#38BDF8" opacity="0.9" />
            <circle cx="209" cy="56" r="3" fill="#38BDF8" opacity="0.7" />
          </motion.g>
        )}

        {isAngry && (
          <motion.g
            animate={{ scale: [0.9, 1.2, 0.9], rotate: [-4, 4, -4] }}
            transition={{ duration: 0.7, repeat: Infinity }}
            style={{ originX: '64px', originY: '75px' }}
          >
            <path d="M55 68 Q64 62 73 68 Q79 77 73 86 Q64 92 55 86 Q49 77 55 68 Z" fill="none" stroke="#EF4444" strokeWidth="3" />
            <line x1="59" y1="72" x2="69" y2="82" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="69" y1="72" x2="59" y2="82" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
          </motion.g>
        )}

        {isDelighted && (
          <motion.g
            animate={{ rotate: [0, 18, -18, 0], scale: [0.95, 1.15, 0.95] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            style={{ originX: '130px', originY: '110px' }}
          >
            <path d="M46 64 Q52 64 52 58 Q52 64 58 64 Q52 64 52 70 Q52 64 46 64 Z" fill="#FBBF24" />
            <circle cx="64" cy="50" r="2.5" fill="#FDE047" />
            <path d="M202 64 Q208 64 208 58 Q208 64 214 64 Q208 64 208 70 Q208 64 202 64 Z" fill="#FBBF24" />
            <circle cx="194" cy="50" r="2.5" fill="#FDE047" />
          </motion.g>
        )}

        {isSipping && (
          <motion.g
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.28 }}
          >
            <rect x="116" y="152" width="28" height="26" rx="5" fill={`url(#${uid}_cupGrad)`} stroke="#B45309" strokeWidth="2" />
            <path d="M144 158 C151 158, 151 172, 144 172" fill="none" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
            <motion.path
              d="M125 146 Q122 138 126 130"
              fill="none"
              stroke="rgba(255, 255, 255, 0.78)"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{ opacity: [0.3, 0.85, 0.3], y: [0, -4, 0] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <motion.path
              d="M135 146 Q138 138 134 130"
              fill="none"
              stroke="rgba(255, 255, 255, 0.78)"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{ opacity: [0.85, 0.3, 0.85], y: [0, -4, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: 0.4 }}
            />
          </motion.g>
        )}
      </motion.svg>
    </div>
  );
}
