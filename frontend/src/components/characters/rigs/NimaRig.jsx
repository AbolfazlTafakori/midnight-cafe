/**
 * NimaRig — نیما (دانشجوی فلسفه و منتقد سینما، ۲۴ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function NimaRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'nima';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDE2C4" />
        <stop offset="100%" stopColor="#EFC090" />
      </linearGradient>
      <linearGradient id={`${uid}_turtleneck`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#065F46" />
        <stop offset="100%" stopColor="#064E3B" />
      </linearGradient>
      <linearGradient id={`${uid}_coat`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#27272A" />
        <stop offset="100%" stopColor="#09090B" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Curly Dark Mass Hair Silhouette */}
      <path d="M78 112 C68 62, 192 62, 182 112 C188 134, 178 152, 168 158 L92 158 C82 152, 72 134, 78 112 Z" fill={`url(#${uid}_hair)`} />
      {/* Jacket Back Collar */}
      <path d="M88 164 L106 184 L154 184 L172 164 Z" fill="#0F172A" />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Tailored Vintage Coat */}
      <path d="M38 280 L44 214 C48 182, 86 168, 130 168 C174 168, 212 182, 216 214 L222 280 Z" fill={`url(#${uid}_coat)`} />
      {/* Cozy Forest Emerald Turtleneck Center */}
      <path d="M104 162 L130 278 L156 162 Z" fill={`url(#${uid}_turtleneck)`} />
      <rect x="108" y="160" width="44" height="22" rx="8" fill="#065F46" stroke="#047857" strokeWidth="1.5" />
      <line x1="112" y1="168" x2="148" y2="168" stroke="#10B981" strokeWidth="1" opacity="0.35" />
      {/* Sharp Blazer Lapels */}
      <path d="M104 170 L82 212 L106 248 L112 182 Z" fill="#334155" stroke="#0F172A" strokeWidth="1.4" />
      <path d="M156 170 L178 212 L154 248 L148 182 Z" fill="#334155" stroke="#0F172A" strokeWidth="1.4" />
      {/* Leather Pocket Notebook & Brass Pencil tucked in Breast Pocket */}
      <path d="M168 218 L194 218 L194 246 L168 246 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
      <rect x="171" y="206" width="17" height="22" rx="2" fill="#78350F" stroke="#451A03" strokeWidth="1.2" />
      <rect x="184" y="200" width="3.5" height="24" rx="1" fill="#FBBF24" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Sculpted Thoughtful Oval Face */}
      <path d="M89 112 C89 75, 171 75, 171 112 C171 150, 150 167, 130 167 C110 167, 89 150, 89 112 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="87" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="173" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`} fill={`url(#${uid}_hair)`}>
      {/* Energetic Curly Hair Crown & Bangs */}
      <path d="M80 104 C74 86, 86 64, 104 58 C116 46, 144 46, 156 58 C174 64, 186 86, 180 104 C168 88, 154 80, 140 86 C128 74, 114 78, 102 88 C94 86, 86 94, 80 104 Z" />
      {/* Curly Waves Detail */}
      <circle cx="96" cy="70" r="9" />
      <circle cx="116" cy="59" r="10" />
      <circle cx="140" cy="59" r="10" />
      <circle cx="162" cy="70" r="9" />
      <path d="M108 66 Q130 58 152 66" fill="none" stroke="#52525B" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-glasses`} stroke="#78350F" strokeWidth="2.3" fill="none">
      {/* Intellectual Tortoise-Rim Square-Round Glasses */}
      <rect x="93" y="102" width="30" height="22" rx="7" fill="rgba(255,255,255,0.08)" />
      <rect x="137" y="102" width="30" height="22" rx="7" fill="rgba(255,255,255,0.08)" />
      <line x1="123" y1="112" x2="137" y2="112" strokeWidth="2.2" />
      <line x1="99" y1="108" x2="108" y2="105" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="143" y1="108" x2="152" y2="105" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" />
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
      frontLayers={frontLayers}
      skinNeckColor="#EFC090"
      eyeColor="#065F46"
      browColor="#18181B"
      noseStrokeColor="#B47B48"
      hasBlush={true}
    />
  );
}
