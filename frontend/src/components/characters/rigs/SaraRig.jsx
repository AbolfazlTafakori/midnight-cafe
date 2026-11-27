/**
 * SaraRig — سارا (پزشک کشیک اورژانس، ۳۱ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function SaraRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'sara';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE1CA" />
        <stop offset="100%" stopColor="#F5BE96" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
      <linearGradient id={`${uid}_scrubs`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0D9488" />
        <stop offset="100%" stopColor="#0F766E" />
      </linearGradient>
      <linearGradient id={`${uid}_coat`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E2E8F0" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Neat High Dark Ponytail Behind Head (safely inside y >= 18) */}
      <path d="M158 58 C194 42, 212 86, 194 128 C184 148, 174 134, 170 118 C176 92, 168 74, 152 68 Z" fill={`url(#${uid}_hair)`} />
      {/* Scrunchie Hairband */}
      <ellipse cx="164" cy="64" rx="6" ry="9" transform="rotate(-32 164 64)" fill="#06B6D4" stroke="#0E7490" strokeWidth="1.5" />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Crisp White Doctor's Lab Coat */}
      <path d="M38 280 L44 214 C48 182, 84 168, 130 168 C176 168, 212 182, 216 214 L222 280 Z" fill={`url(#${uid}_coat)`} stroke="#CBD5E1" strokeWidth="1.5" />
      {/* Teal Medical Scrubs V-Neck Undershirt */}
      <path d="M98 168 L130 245 L162 168 Z" fill={`url(#${uid}_scrubs)`} />
      <path d="M108 168 L130 198 L152 168" fill="none" stroke="#14B8A6" strokeWidth="2.5" />
      {/* Open White Lab Coat Lapels */}
      <path d="M100 168 L80 212 L106 254 L112 178 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <path d="M160 168 L180 212 L154 254 L148 178 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      {/* Hospital Badge ID Card clipped to Lapel */}
      <rect x="64" y="220" width="24" height="30" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
      <rect x="64" y="220" width="24" height="7" rx="2" fill="#0EA5E9" />
      <circle cx="71" cy="235" r="3.5" fill="#94A3B8" />
      <line x1="77" y1="234" x2="84" y2="234" stroke="#64748B" strokeWidth="1.5" />
      <line x1="77" y1="239" x2="84" y2="239" stroke="#64748B" strokeWidth="1.2" />
      {/* Sleek Silver & Navy Stethoscope Draped Cleanly Around Neck */}
      <path d="M104 168 C94 210, 102 250, 130 250 C158 250, 166 210, 156 168" fill="none" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
      {/* Metallic Chestpiece / Diaphragm */}
      <circle cx="152" cy="238" r="9" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
      <circle cx="152" cy="238" r="4.5" fill="#64748B" />
      {/* Metallic Earpiece Rests */}
      <circle cx="101" cy="184" r="3" fill="#94A3B8" />
      <circle cx="159" cy="184" r="3" fill="#94A3B8" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Warm Compassionate Oval Face */}
      <path d="M90 112 C90 76, 170 76, 170 112 C170 148, 150 166, 130 166 C110 166, 90 148, 90 112 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="88" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="172" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const features = (
    <g id={`${uid}-features`}>
      {/* Subtle Night-Shift Tiredness Shadow under Eyes */}
      <path d="M102 122 Q108 125 114 122" fill="none" stroke="#94A3B8" strokeWidth="1.4" opacity="0.45" strokeLinecap="round" />
      <path d="M146 122 Q152 125 158 122" fill="none" stroke="#94A3B8" strokeWidth="1.4" opacity="0.45" strokeLinecap="round" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`} fill={`url(#${uid}_hair)`}>
      {/* Sleek Tied Front Hair Parting with Soft Face-Framing Strands */}
      <path d="M88 104 C88 60, 172 60, 172 104 C160 80, 142 74, 130 82 C118 74, 100 80, 88 104 Z" />
      {/* Soft side strands */}
      <path d="M88 100 Q84 124 91 142 Q90 120 94 104 Z" />
      <path d="M172 100 Q176 124 169 142 Q170 120 166 104 Z" />
      {/* Subtle Sheen */}
      <path d="M104 72 Q130 64 156 72" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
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
      skinNeckColor="#F5BE96"
      eyeColor="#0F766E"
      browColor="#1E293B"
      noseStrokeColor="#C27848"
      lipColor="#9F1239"
      hasBlush={true}
      hasEyelashes={true}
    />
  );
}
