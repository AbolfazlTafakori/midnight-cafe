/**
 * LeilaRig — لیلا (خبرنگار مستقل حوادث و پرونده‌های شهری، ۳۳ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function LeilaRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'leila';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE1C8" />
        <stop offset="100%" stopColor="#F3B88C" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#27272A" />
        <stop offset="60%" stopColor="#18181B" />
        <stop offset="100%" stopColor="#09090B" />
      </linearGradient>
      <linearGradient id={`${uid}_blazer`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#64748B" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Sleek Angular Chin-Length Jet-Black Bob Silhouette */}
      <path d="M74 114 C70 58, 190 58, 186 114 L182 162 L156 170 L104 170 L78 162 Z" fill={`url(#${uid}_hair)`} />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Crisp Tailored Tan-Slate Investigative Blazer */}
      <path d="M38 280 L44 214 C48 182, 84 168, 130 168 C176 168, 212 182, 216 214 L222 280 Z" fill={`url(#${uid}_blazer)`} />
      {/* Deep Crimson-Black Turtleneck Top Underneath */}
      <path d="M104 162 L130 250 L156 162 Z" fill="#18181B" />
      <rect x="108" y="160" width="44" height="18" rx="6" fill="#27272A" stroke="#DC2626" strokeWidth="1" />
      {/* Sharp Blazer Notched Lapels */}
      <path d="M104 168 L80 208 L108 248 L112 178 Z" fill="#94A3B8" stroke="#334155" strokeWidth="1.4" />
      <path d="M156 168 L180 208 L152 248 L148 178 Z" fill="#94A3B8" stroke="#334155" strokeWidth="1.4" />
      {/* Press Lanyard Around Neck & Visible PRESS ID Card */}
      <path d="M108 168 L122 228" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
      <path d="M152 168 L138 228" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
      <rect x="112" y="226" width="36" height="26" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
      <rect x="112" y="226" width="36" height="10" rx="2" fill="#DC2626" />
      <text x="130" y="234" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">PRESS</text>
      <rect x="116" y="239" width="10" height="9" rx="1.5" fill="#94A3B8" />
      <line x1="129" y1="241" x2="144" y2="241" stroke="#1E293B" strokeWidth="1.6" />
      <line x1="129" y1="246" x2="142" y2="246" stroke="#64748B" strokeWidth="1.4" />
      {/* Silver Reporter Pen clipped to Lapel Pocket */}
      <rect x="172" y="216" width="4" height="24" rx="1.5" fill="#F8FAFC" stroke="#475569" strokeWidth="1" />
      <rect x="172" y="216" width="4" height="6" fill="#DC2626" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Sharp Confident Oval-Diamond Face */}
      <path d="M90 112 C90 76, 170 76, 170 112 L168 138 C165 155, 148 166, 130 166 C112 166, 95 155, 92 138 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="88" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="172" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`} fill={`url(#${uid}_hair)`}>
      {/* Asymmetric Sharp Modern Bob */}
      <path d="M80 108 C80 56, 180 56, 180 108 C168 80, 148 72, 128 84 C112 72, 92 84, 80 108 Z" />
      {/* Sharp Chin-Length Side Points */}
      <path d="M80 100 L76 154 L92 146 Q88 122 92 104 Z" />
      <path d="M180 100 L184 154 L168 146 Q172 122 168 104 Z" />
      {/* Subtle Hair Glossy Sheen */}
      <path d="M102 68 Q130 60 158 68" fill="none" stroke="#71717A" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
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
      skinNeckColor="#F3B88C"
      eyeColor="#991B1B"
      browColor="#18181B"
      noseStrokeColor="#C27848"
      lipColor="#991B1B"
      blushColor="rgba(244, 63, 94, 0.22)"
      hasBlush={true}
      hasEyelashes={true}
    />
  );
}
