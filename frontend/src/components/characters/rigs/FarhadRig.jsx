/**
 * FarhadRig — کارآگاه فرهاد (کارآگاه مرموز شب، ۴۵ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function FarhadRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'farhad';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5CFA0" />
        <stop offset="100%" stopColor="#DFAD76" />
      </linearGradient>
      <linearGradient id={`${uid}_trench`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#C9A26B" />
        <stop offset="55%" stopColor="#B38A52" />
        <stop offset="100%" stopColor="#8E6937" />
      </linearGradient>
      <linearGradient id={`${uid}_hat`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
      <linearGradient id={`${uid}_scarf`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#881337" />
        <stop offset="100%" stopColor="#4C0519" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Upturned Trench Coat Collar Backdrop */}
      <path d="M84 148 L98 188 L162 188 L176 148 Q130 162 84 148 Z" fill="#785629" />
      {/* Back Fedora Hat Brim */}
      <ellipse cx="130" cy="69" rx="74" ry="15" fill="#1E293B" />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Tailored Camel Trench Coat */}
      <path d="M36 280 L42 212 C46 180, 86 168, 130 168 C174 168, 214 180, 218 212 L224 280 Z" fill={`url(#${uid}_trench)`} />
      {/* Inner Dark Suit Vest */}
      <path d="M104 172 L130 245 L156 172 Z" fill="#1E293B" />
      {/* Burgundy Detective Scarf */}
      <path d="M102 166 Q130 194 158 166 L152 215 Q130 225 108 215 Z" fill={`url(#${uid}_scarf)`} />
      {/* Trench Coat Wide Notched Lapels */}
      <path d="M100 166 L76 208 L92 222 L114 252 L110 176 Z" fill="#D4B07A" stroke="#8E6937" strokeWidth="1.5" />
      <path d="M160 166 L184 208 L168 222 L146 252 L150 176 Z" fill="#D4B07A" stroke="#8E6937" strokeWidth="1.5" />
      {/* Coat Buttons */}
      <circle cx="102" cy="256" r="4" fill="#451A03" />
      <circle cx="158" cy="256" r="4" fill="#451A03" />
      {/* Fountain Pen clipped to left pocket */}
      <rect x="176" y="218" width="5" height="22" rx="1.5" fill="#0F172A" />
      <rect x="176" y="218" width="5" height="6" rx="1" fill="#FBBF24" />
      <line x1="178.5" y1="217" x2="178.5" y2="232" stroke="#FDE047" strokeWidth="1.2" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Sculpted Mature Rectangular Jawline */}
      <path d="M88 108 C88 74, 172 74, 172 108 L170 138 C168 156, 148 168, 130 168 C112 168, 92 156, 90 138 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="86" cy="120" rx="5.5" ry="9" fill={`url(#${uid}_skin)`} />
      <ellipse cx="174" cy="120" rx="5.5" ry="9" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const features = (
    <g id={`${uid}-features`}>
      {/* Subtle 45yo cheek lines & frown character depth */}
      <path d="M104 128 Q106 138 112 143" fill="none" stroke="#B47B48" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <path d="M156 128 Q154 138 148 143" fill="none" stroke="#B47B48" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`}>
      {/* Salt-and-pepper neatly combed temples under fedora */}
      <path d="M87 96 Q84 114 91 122 Q94 106 94 94 Z" fill="#475569" />
      <path d="M88 103 Q90 112 92 118" fill="none" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M173 96 Q176 114 169 122 Q166 106 166 94 Z" fill="#475569" />
      <path d="M172 103 Q170 112 168 118" fill="none" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />

      {/* Classic Fedora Hat (Safe Margin y >= 18) */}
      <g id={`${uid}-fedora`}>
        {/* Crown */}
        <path d="M84 68 L94 24 C104 18, 120 22, 130 26 C140 22, 156 18, 166 24 L176 68 Z" fill={`url(#${uid}_hat)`} />
        {/* Center Pinch Shadow */}
        <path d="M114 23 Q130 30 146 23" fill="none" stroke="#0F172A" strokeWidth="2.5" opacity="0.45" />
        {/* Burgundy Ribbon Band */}
        <path d="M85 60 Q130 67 175 60 L176 69 Q130 76 84 69 Z" fill="#881337" />
        {/* Tilted Brim casting subtle brow shade */}
        <path d="M58 72 Q130 58 202 72 Q130 85 58 72 Z" fill="#334155" stroke="#0F172A" strokeWidth="1.2" />
        {/* Forehead shadow under brim */}
        <path d="M88 84 Q130 77 172 84 Q130 92 88 84 Z" fill="rgba(15, 23, 42, 0.25)" />
      </g>
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-mustache`}>
      {/* Sculpted Detective Mustache above Mouth */}
      <path d="M113 139 Q122 132 130 137 Q138 132 147 139 Q138 143 130 140 Q122 143 113 139 Z" fill="#334155" />
      <path d="M119 138 Q125 135 129 138" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      <path d="M141 138 Q135 135 131 138" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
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
      frontLayers={frontLayers}
      skinNeckColor="#DFAD76"
      eyeColor="#334155"
      browColor="#334155"
      noseStrokeColor="#854D0E"
      hasBlush={false}
    />
  );
}
