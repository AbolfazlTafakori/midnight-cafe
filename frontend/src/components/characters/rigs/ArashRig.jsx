/**
 * ArashRig — آرش (برنامه‌نویس بی‌خواب، ۲۸ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function ArashRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'arash';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FED7AA" />
        <stop offset="100%" stopColor="#FDBA74" />
      </linearGradient>
      <linearGradient id={`${uid}_hoodie`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0E7490" />
        <stop offset="50%" stopColor="#0891B2" />
        <stop offset="100%" stopColor="#155E75" />
      </linearGradient>
      <linearGradient id={`${uid}_hoodInner`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#083344" />
        <stop offset="100%" stopColor="#164E63" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Hood backdrop behind neck */}
      <path d="M80 150 C80 120, 180 120, 180 150 C190 180, 70 180, 80 150 Z" fill={`url(#${uid}_hoodInner)`} />
      {/* Back hair silhouette */}
      <path d="M82 120 C76 80, 184 80, 178 120 C186 142, 176 160, 168 165 C164 125, 96 125, 92 165 C84 160, 74 142, 82 120 Z" fill={`url(#${uid}_hair)`} />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Shoulders & Torso */}
      <path d="M38 280 L42 216 C42 182, 82 166, 130 166 C178 166, 218 182, 218 216 L222 280 Z" fill={`url(#${uid}_hoodie)`} />
      {/* Hoodie fold shadows */}
      <path d="M60 280 C65 235, 94 205, 116 195" fill="none" stroke="#083344" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
      <path d="M200 280 C195 235, 166 205, 144 195" fill="none" stroke="#083344" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
      {/* Hoodie Collar Opening */}
      <path d="M102 166 C106 198, 154 198, 158 166 C166 190, 94 190, 102 166 Z" fill="#06B6D4" stroke="#083344" strokeWidth="2.5" />
      {/* Caffeine terminal badge on chest */}
      <rect x="76" y="222" width="28" height="16" rx="4" fill="#083344" stroke="#06B6D4" strokeWidth="1.5" />
      <text x="90" y="233" fill="#67E8F9" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">~/coffee</text>
      {/* White Drawstrings */}
      <line x1="115" y1="184" x2="113" y2="225" stroke="#F1F5F9" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="111" y="223" width="4" height="6" rx="2" fill="#94A3B8" />
      <line x1="145" y1="184" x2="147" y2="222" stroke="#F1F5F9" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="145" y="220" width="4" height="6" rx="2" fill="#94A3B8" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Face Base */}
      <path d="M88 114 C88 74, 172 74, 172 114 C172 152, 148 168, 130 168 C112 168, 88 152, 88 114 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="85" cy="120" rx="6" ry="9" fill={`url(#${uid}_skin)`} />
      <ellipse cx="175" cy="120" rx="6" ry="9" fill={`url(#${uid}_skin)`} />
      {/* Tired under-eye shadows */}
      <path d="M102 122 Q110 126 118 122" fill="none" stroke="#64748B" strokeWidth="1.8" opacity="0.45" strokeLinecap="round" />
      <path d="M142 122 Q150 126 158 122" fill="none" stroke="#64748B" strokeWidth="1.8" opacity="0.45" strokeLinecap="round" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`} fill={`url(#${uid}_hair)`}>
      {/* Messy programmer fringe & spikes */}
      <path d="M82 104 C82 58, 178 58, 178 104 C168 84, 150 78, 136 88 C124 74, 106 78, 98 94 C92 88, 86 94, 82 104 Z" />
      {/* Fallen stray lock over forehead */}
      <path d="M112 78 Q118 96 110 108 Q124 96 122 80 Z" />
      <path d="M136 78 Q140 98 148 104 Q144 90 142 80 Z" />
      {/* Hair sheen highlight */}
      <path d="M96 72 Q130 62 164 72" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.5" />
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-glasses`} stroke="#334155" strokeWidth="2.4" fill="none">
      {/* Round Sleek Programmer Glasses aligned to Eye Anchors (108, 114) & (152, 114) */}
      <circle cx="108" cy="115" r="14" stroke="#0F172A" fill="rgba(255,255,255,0.08)" />
      <circle cx="152" cy="115" r="14" stroke="#0F172A" fill="rgba(255,255,255,0.08)" />
      <line x1="122" y1="115" x2="138" y2="115" stroke="#0F172A" strokeWidth="2.5" />
      {/* Glass Specular Glint */}
      <line x1="100" y1="108" x2="110" y2="105" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="144" y1="108" x2="154" y2="105" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" strokeLinecap="round" />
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
      skinNeckColor="#FDBA74"
      eyeColor="#0284C7"
      browColor="#1E293B"
      hasBlush={true}
    />
  );
}
