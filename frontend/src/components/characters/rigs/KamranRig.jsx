/**
 * KamranRig — کامران (راننده تاکسی شب و راوی قصه‌های آسفالت، ۵۲ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function KamranRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'kamran';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5C491" />
        <stop offset="100%" stopColor="#D99B5E" />
      </linearGradient>
      <linearGradient id={`${uid}_jacket`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#78350F" />
        <stop offset="100%" stopColor="#451A03" />
      </linearGradient>
      <linearGradient id={`${uid}_cap`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#64748B" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Warm Shearling/Leather Driver Jacket Collar Backdrop */}
      <path d="M84 152 L100 186 L160 186 L176 152 Q130 164 84 152 Z" fill="#291206" />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Dark Brown Leather Driver Jacket */}
      <path d="M36 280 L42 212 C46 180, 86 168, 130 168 C174 168, 214 180, 218 212 L224 280 Z" fill={`url(#${uid}_jacket)`} />
      {/* Warm Mustard Plaid Flannel Shirt Opening */}
      <path d="M104 168 L130 236 L156 168 Z" fill="#D97706" />
      {/* Plaid Flannel Stripes */}
      <g stroke="#78350F" strokeWidth="1.8" opacity="0.55">
        <line x1="112" y1="184" x2="148" y2="184" />
        <line x1="118" y1="202" x2="142" y2="202" />
        <line x1="124" y1="168" x2="124" y2="222" />
        <line x1="136" y1="168" x2="136" y2="222" />
      </g>
      {/* Sturdy Leather Jacket Lapels */}
      <path d="M104 168 L80 208 L108 242 L114 176 Z" fill="#92400E" stroke="#451A03" strokeWidth="1.5" />
      <path d="M156 168 L180 208 L152 242 L146 176 Z" fill="#92400E" stroke="#451A03" strokeWidth="1.5" />
      {/* Metallic Center Zipper Teeth */}
      <line x1="130" y1="234" x2="130" y2="280" stroke="#CBD5E1" strokeWidth="2.5" strokeDasharray="3 3" />
      {/* Yellow Taxi Checkerboard Pin / Cab Emblem */}
      <rect x="164" y="216" width="22" height="12" rx="3" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
      <rect x="167" y="218" width="4" height="4" fill="#0F172A" />
      <rect x="175" y="218" width="4" height="4" fill="#0F172A" />
      <rect x="171" y="222" width="4" height="4" fill="#0F172A" />
      <rect x="179" y="222" width="4" height="4" fill="#0F172A" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Seasoned Warm Broad Jawline (52yo friendly face) */}
      <path d="M86 112 C86 74, 174 74, 174 112 L172 140 C170 158, 150 168, 130 168 C110 168, 90 158, 88 140 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="84" cy="120" rx="6" ry="9" fill={`url(#${uid}_skin)`} />
      <ellipse cx="176" cy="120" rx="6" ry="9" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const features = (
    <g id={`${uid}-features`}>
      {/* Warm Friendly Laugh Lines */}
      <path d="M98 118 L93 116 M98 121 L93 122" stroke="#9A5B25" strokeWidth="1.3" opacity="0.6" />
      <path d="M162 118 L167 116 M162 121 L167 122" stroke="#9A5B25" strokeWidth="1.3" opacity="0.6" />
      <path d="M104 134 Q108 143 114 148" fill="none" stroke="#9A5B25" strokeWidth="1.4" opacity="0.55" />
      <path d="M156 134 Q152 143 146 148" fill="none" stroke="#9A5B25" strokeWidth="1.4" opacity="0.55" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`}>
      {/* Salt-and-pepper sideburns under cap */}
      <path d="M85 95 Q81 114 89 124 Q92 108 92 94 Z" fill="#475569" />
      <path d="M86 102 Q88 110 90 118" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M175 95 Q179 114 171 124 Q168 108 168 94 Z" fill="#475569" />
      <path d="M174 102 Q172 110 170 118" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" fill="none" />

      {/* Classic Tweed Newsboy Flat Cap (Safely inside y >= 32) */}
      <g id={`${uid}-cap`}>
        <path d="M80 80 C76 42, 184 38, 182 80 C168 68, 92 68, 80 80 Z" fill={`url(#${uid}_cap)`} />
        {/* Herringbone Stitch Lines */}
        <path d="M110 46 Q130 62 130 74" fill="none" stroke="#1E293B" strokeWidth="1.4" opacity="0.5" />
        <path d="M150 46 Q130 62 130 74" fill="none" stroke="#1E293B" strokeWidth="1.4" opacity="0.5" />
        {/* Cap Top Button */}
        <circle cx="130" cy="43" r="3" fill="#1E293B" />
        {/* Stiff Visor / Peak */}
        <path d="M84 78 Q130 65 186 80 Q130 92 84 78 Z" fill="#1E293B" />
      </g>
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-mustache`}>
      {/* Full Salt-and-Pepper Friendly Handlebar/Brush Mustache */}
      <path d="M111 139 Q120 131 130 136 Q140 131 149 139 Q141 145 130 141 Q119 145 111 139 Z" fill="#475569" />
      <path d="M116 138 Q123 135 128 138" fill="none" stroke="#E2E8F0" strokeWidth="1.3" strokeLinecap="round" opacity="0.75" />
      <path d="M144 138 Q137 135 132 138" fill="none" stroke="#E2E8F0" strokeWidth="1.3" strokeLinecap="round" opacity="0.75" />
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
      skinNeckColor="#D99B5E"
      eyeColor="#451A03"
      browColor="#475569"
      noseStrokeColor="#9A5B25"
      hasBlush={false}
    />
  );
}
