/**
 * SinaRig — سینا (استریمر و گیمر شب‌کار، ۲۲ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function SinaRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'sina';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FEE2C4" />
        <stop offset="100%" stopColor="#F5BD90" />
      </linearGradient>
      <linearGradient id={`${uid}_hoodie`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#090D16" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Dark Gaming Headset Neck Band Behind Collar */}
      <path d="M92 162 C92 192, 168 192, 168 162" fill="none" stroke="#0F172A" strokeWidth="7" strokeLinecap="round" />
      {/* Back Hair Spikes */}
      <path d="M84 114 C78 68, 182 68, 176 114 L168 148 L92 148 Z" fill={`url(#${uid}_hair)`} />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Dark Streetwear Esports Hoodie */}
      <path d="M36 280 L42 212 C46 180, 86 166, 130 166 C174 166, 214 180, 218 212 L224 280 Z" fill={`url(#${uid}_hoodie)`} />
      {/* Electric Neon Cyan Racing/Cyber Shoulder Stripes */}
      <path d="M46 212 C56 188, 76 178, 96 174 L100 184 C82 188, 66 198, 54 222 Z" fill="#06B6D4" />
      <path d="M214 212 C204 188, 184 178, 164 174 L160 184 C178 188, 194 198, 206 222 Z" fill="#06B6D4" />
      {/* Inner Streetwear Lime-Accent Crew Tee */}
      <path d="M104 168 L130 202 L156 168 Z" fill="#0F172A" stroke="#22D3EE" strokeWidth="1.8" />
      {/* Center Hoodie Cyber Chevron Emblem */}
      <polygon points="130,224 146,238 130,248 114,238" fill="#083344" stroke="#22D3EE" strokeWidth="2" />
      <polygon points="130,229 138,238 130,243 122,238" fill="#22D3EE" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Sharp Energetic Youthful Gamer Face */}
      <path d="M89 112 C89 76, 171 76, 171 112 C171 148, 150 166, 130 166 C110 166, 89 148, 89 112 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="87" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="173" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`}>
      {/* Swept Gamer Hair Spikes (y >= 34 cleanly framed) */}
      <path d="M80 104 L88 64 L102 74 L116 44 L132 64 L148 40 L160 66 L174 56 L178 104 C166 86, 148 76, 130 82 C114 74, 96 84, 80 104 Z" fill={`url(#${uid}_hair)`} />
      {/* Signature Bright Cyan Accent Streak Lock */}
      <path d="M126 74 Q142 62 152 84 Q142 74 134 86 Z" fill="#22D3EE" />
      <path d="M104 70 L115 48 L122 68 Z" fill="#06B6D4" opacity="0.8" />
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-headset`}>
      {/* Sleek RGB Gaming Headset Resting Around Neck */}
      <path d="M96 168 C94 198, 110 218, 128 220" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
      <path d="M164 168 C166 198, 150 218, 132 220" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
      {/* Left RGB Earcup */}
      <rect x="86" y="182" width="18" height="28" rx="6" transform="rotate(-14 95 196)" fill="#0F172A" stroke="#22D3EE" strokeWidth="2.2" />
      <line x1="91" y1="189" x2="97" y2="203" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
      {/* Mic Boom */}
      <path d="M100 206 Q114 214 126 206" fill="none" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="127" cy="205" r="3" fill="#22D3EE" />
      {/* Right RGB Earcup */}
      <rect x="156" y="182" width="18" height="28" rx="6" transform="rotate(14 165 196)" fill="#0F172A" stroke="#22D3EE" strokeWidth="2.2" />
      <line x1="169" y1="189" x2="163" y2="203" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />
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
      skinNeckColor="#F5BD90"
      eyeColor="#0284C7"
      browColor="#1E293B"
      noseStrokeColor="#B47B48"
      lipColor="#9F1239"
      hasBlush={true}
    />
  );
}
