/**
 * ZippoRig — زیپو (مسافر فضایی کنجکاو و نقشه‌بردار منظومه‌ای، ۱۱۲ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import { motion } from 'framer-motion';
import CharacterBase from '../CharacterBase';

export default function ZippoRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'zippo';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#99F6E4" />
        <stop offset="100%" stopColor="#2DD4BF" />
      </linearGradient>
      <linearGradient id={`${uid}_beanie`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FCD34D" />
        <stop offset="60%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
      <linearGradient id={`${uid}_jacket`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Dual Cosmic Antennae from under the Yellow Beanie (safely inside y >= 15) */}
      <motion.g
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '108px', originY: '56px' }}
      >
        <path d="M108 58 Q96 34 86 24" fill="none" stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="84" cy="22" r="5" fill="#38BDF8" stroke="#FDE047" strokeWidth="1.5" />
      </motion.g>
      <motion.g
        animate={{ rotate: [3, -3, 3] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        style={{ originX: '152px', originY: '56px' }}
      >
        <path d="M152 58 Q164 34 174 24" fill="none" stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="176" cy="22" r="5" fill="#38BDF8" stroke="#FDE047" strokeWidth="1.5" />
      </motion.g>

      {/* Retro Space Collar Rim Behind Neck */}
      <path d="M90 162 Q130 148 170 162 L176 184 L84 184 Z" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Space Cartographer Traveler Jacket */}
      <path d="M40 280 L46 212 C48 182, 86 168, 130 168 C174 168, 212 182, 214 212 L220 280 Z" fill={`url(#${uid}_jacket)`} />
      {/* Inner Striped Traveler Shirt */}
      <path d="M106 168 L130 232 L154 168 Z" fill="#0F766E" />
      <line x1="114" y1="184" x2="146" y2="184" stroke="#5EEAD4" strokeWidth="2" opacity="0.6" />
      <line x1="120" y1="202" x2="140" y2="202" stroke="#5EEAD4" strokeWidth="2" opacity="0.6" />
      {/* Diagonal Brass Cosmic Strap & Satchel Buckle */}
      <path d="M62 184 L198 280 L174 280 L48 194 Z" fill="#78350F" />
      <rect x="114" y="218" width="16" height="20" rx="3" fill="#FBBF24" stroke="#451A03" strokeWidth="1.5" />
      {/* Andromeda Star-Map Chest Patch */}
      <circle cx="174" cy="214" r="13" fill="#0284C7" stroke="#FDE047" strokeWidth="2" />
      <path d="M168 214 L174 208 L180 214 L174 220 Z" fill="#FDE047" />
      {/* Miniature UV Scanner Gadget pinned to jacket */}
      <rect x="64" y="226" width="18" height="24" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.8" />
      <circle cx="73" cy="235" r="4" fill="#38BDF8" />
      <rect x="69" y="242" width="8" height="3" rx="1" fill="#FDE047" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Rounded Alien Cosmic Face */}
      <path d="M88 114 C88 74, 172 74, 172 114 C172 152, 152 167, 130 167 C108 167, 88 152, 88 114 Z" fill={`url(#${uid}_skin)`} />
      {/* Pointed Cute Space Ears */}
      <path d="M89 112 L75 104 L84 126 Z" fill={`url(#${uid}_skin)`} />
      <path d="M171 112 L185 104 L176 126 Z" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const features = (
    <g id={`${uid}-features`}>
      {/* Luminous Nebula Freckle Dots */}
      <circle cx="98" cy="134" r="1.6" fill="#0F766E" opacity="0.6" />
      <circle cx="104" cy="137" r="1.3" fill="#0F766E" opacity="0.6" />
      <circle cx="162" cy="134" r="1.6" fill="#0F766E" opacity="0.6" />
      <circle cx="156" cy="137" r="1.3" fill="#0F766E" opacity="0.6" />
    </g>
  );

  const hair = (
    <g id={`${uid}-beanie`}>
      {/* Cozy Yellow Knit Beanie (Characters.js signature: کلاه زرد) */}
      <path d="M86 92 C86 42, 174 42, 174 92 Z" fill={`url(#${uid}_beanie)`} />
      {/* Knit Beanie Ribbed Cuff */}
      <rect x="82" y="76" width="96" height="18" rx="8" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
      <line x1="98" y1="78" x2="98" y2="92" stroke="#B45309" strokeWidth="1.5" opacity="0.5" />
      <line x1="114" y1="78" x2="114" y2="92" stroke="#B45309" strokeWidth="1.5" opacity="0.5" />
      <line x1="130" y1="78" x2="130" y2="92" stroke="#B45309" strokeWidth="1.5" opacity="0.5" />
      <line x1="146" y1="78" x2="146" y2="92" stroke="#B45309" strokeWidth="1.5" opacity="0.5" />
      <line x1="162" y1="78" x2="162" y2="92" stroke="#B45309" strokeWidth="1.5" opacity="0.5" />
    </g>
  );

  return (
    <CharacterBase
      characterId={uid}
      expression={expression}
      isTalking={isTalking}
      className={className}
      defs={defs}
      backLayers={backLayers}
      body={body}
      head={head}
      hair={hair}
      features={features}
      skinNeckColor="#2DD4BF"
      eyeColor="#0F172A"
      eyeScleraColor="#ECFEFF"
      browColor="#065F46"
      noseStrokeColor="#047857"
      lipColor="#065F46"
      blushColor="rgba(56, 189, 248, 0.35)"
      hasBlush={true}
    />
  );
}
