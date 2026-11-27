/**
 * TaraRig — تارا (نقاش شب‌زنده‌دار و تصویرگر آزاد، ۲۴ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function TaraRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'tara';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDE2C8" />
        <stop offset="100%" stopColor="#F7C59F" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9A3412" />
        <stop offset="100%" stopColor="#431407" />
      </linearGradient>
      <linearGradient id={`${uid}_beret`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9333EA" />
        <stop offset="60%" stopColor="#7E22CE" />
        <stop offset="100%" stopColor="#581C87" />
      </linearGradient>
      <linearGradient id={`${uid}_sweater`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FB923C" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Flowing Auburn Wavy Bob Hair Behind Neck & Shoulders */}
      <path d="M74 114 C68 62, 192 62, 186 114 C194 150, 188 184, 174 196 L154 176 L106 176 L86 196 C72 184, 66 150, 74 114 Z" fill={`url(#${uid}_hair)`} />
      {/* Sketching Brush Tucked Behind Right Ear */}
      <g transform="rotate(24 175 110)">
        <rect x="174" y="64" width="4.5" height="58" rx="2" fill="#D97706" />
        <rect x="174" y="56" width="4.5" height="10" fill="#94A3B8" />
        <path d="M174 56 Q176.25 46 178.5 56 Z" fill="#06B6D4" />
      </g>
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Warm Coral-Ochre Knit Artist Sweater */}
      <path d="M40 280 L48 214 C52 182, 86 168, 130 168 C174 168, 208 182, 212 214 L220 280 Z" fill={`url(#${uid}_sweater)`} />
      {/* Sweater Knit Cable Texture Lines */}
      <path d="M76 200 V280 M184 200 V280" stroke="#C2410C" strokeWidth="2.5" strokeDasharray="6 6" opacity="0.45" />
      {/* Crisp Cream Collared Shirt Peek */}
      <path d="M104 168 L118 196 L130 182 L142 196 L156 168 Q130 176 104 168 Z" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.2" />
      {/* Artist Paint-Splattered Kerchief Around Neck (فیروزه‌ای و اخرایی) */}
      <path d="M106 174 Q130 202 154 174 L140 218 L120 218 Z" fill="#0D9488" />
      <circle cx="126" cy="198" r="3" fill="#FBBF24" />
      <circle cx="135" cy="206" r="2.2" fill="#F43F5E" />
      {/* Cute Paint Palette Pin */}
      <ellipse cx="166" cy="222" rx="10" ry="7" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.2" />
      <circle cx="162" cy="220" r="2" fill="#EF4444" />
      <circle cx="167" cy="219" r="2" fill="#3B82F6" />
      <circle cx="171" cy="223" r="2" fill="#10B981" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Soft Youthful Heart-Oval Face */}
      <path d="M89 112 C89 76, 171 76, 171 112 C171 148, 151 167, 130 167 C109 167, 89 148, 89 112 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="87" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="173" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const features = (
    <g id={`${uid}-features`}>
      {/* Cute Paint Smudge on Cheek */}
      <path d="M96 130 Q104 127 109 131" fill="none" stroke="#14B8A6" strokeWidth="3.2" strokeLinecap="round" opacity="0.8" />
      <circle cx="105" cy="135" r="2" fill="#F59E0B" opacity="0.85" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`}>
      {/* Soft Swept Auburn Bangs framing Forehead */}
      <path d="M84 108 C84 68, 176 68, 176 108 C164 86, 146 78, 130 88 C114 78, 96 86, 84 108 Z" fill={`url(#${uid}_hair)`} />
      {/* Loose Side Locks */}
      <path d="M86 104 Q78 134 90 156 Q88 128 94 108 Z" fill={`url(#${uid}_hair)`} />
      <path d="M174 104 Q182 134 170 156 Q172 128 166 108 Z" fill={`url(#${uid}_hair)`} />

      {/* Chic Tilted Purple Artist Beret (کلاه بره بنفش، y >= 24) */}
      <g id={`${uid}-beret`} transform="rotate(-12 128 54)">
        <path d="M72 68 C70 28, 186 24, 184 68 C172 78, 84 78, 72 68 Z" fill={`url(#${uid}_beret)`} />
        <path d="M126 30 Q130 20 134 30" fill="none" stroke="#4C1D95" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M82 68 Q130 74 176 68" fill="none" stroke="#4C1D95" strokeWidth="3.5" strokeLinecap="round" />
      </g>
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
      skinNeckColor="#F7C59F"
      eyeColor="#7C2D12"
      browColor="#7C2D12"
      noseStrokeColor="#C27848"
      lipColor="#BE123C"
      blushColor="rgba(244, 63, 94, 0.25)"
      hasBlush={true}
      hasEyelashes={true}
    />
  );
}
