/**
 * BehzadRig — بهزاد (عکاس آنالوگ خیابانی، ۳۵ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function BehzadRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'behzad';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5CCA6" />
        <stop offset="100%" stopColor="#DFAD7D" />
      </linearGradient>
      <linearGradient id={`${uid}_vest`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#57534E" />
        <stop offset="100%" stopColor="#292524" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#292524" />
        <stop offset="100%" stopColor="#0C0A09" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Short Tapered Side Hair */}
      <path d="M84 106 C80 62, 180 62, 176 106 L172 132 L88 132 Z" fill={`url(#${uid}_hair)`} />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Dark Charcoal Crewneck Undershirt */}
      <path d="M38 280 L44 214 C48 182, 86 168, 130 168 C174 168, 212 182, 216 214 L222 280 Z" fill="#1C1917" />
      {/* Sturdy Photographer Multi-Pocket Olive-Slate Utility Vest */}
      <path d="M68 176 L46 214 L42 280 L114 280 L112 182 Z" fill={`url(#${uid}_vest)`} stroke="#44403C" strokeWidth="1.5" />
      <path d="M192 176 L214 214 L218 280 L146 280 L148 182 Z" fill={`url(#${uid}_vest)`} stroke="#44403C" strokeWidth="1.5" />
      {/* Vest Pockets */}
      <rect x="64" y="232" width="32" height="28" rx="4" fill="#44403C" stroke="#292524" strokeWidth="1.5" />
      <line x1="64" y1="242" x2="96" y2="242" stroke="#78716C" strokeWidth="1.5" />
      <rect x="164" y="232" width="32" height="28" rx="4" fill="#44403C" stroke="#292524" strokeWidth="1.5" />
      <line x1="164" y1="242" x2="196" y2="242" stroke="#78716C" strokeWidth="1.5" />
      {/* 35mm Film Canister peeking from chest pocket */}
      <rect x="74" y="220" width="12" height="14" rx="2" fill="#F59E0B" stroke="#1C1917" strokeWidth="1.2" />
      <rect x="73" y="218" width="14" height="4" rx="1" fill="#0F172A" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Focused Documentarian Face */}
      <path d="M89 112 C89 75, 171 75, 171 112 L169 138 C166 156, 148 167, 130 167 C112 167, 94 156, 91 138 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="87" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="173" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const features = (
    <g id={`${uid}-features`}>
      {/* Light DesignerChin Stubble */}
      <path d="M98 140 C102 158, 120 165, 130 165 C140 165, 158 158, 162 140 C152 152, 108 152, 98 140 Z" fill="#44403C" opacity="0.16" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`} fill={`url(#${uid}_hair)`}>
      {/* Short Textured Street Crop Hair */}
      <path d="M84 102 C82 62, 178 62, 176 102 C164 82, 144 74, 130 78 C116 74, 96 82, 84 102 Z" />
      <path d="M100 66 L106 58 L118 65 L130 56 L142 65 L154 58 L160 66 Z" />
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-camera`}>
      {/* Woven Leather/Fabric Camera Neck Strap */}
      <path d="M102 168 L110 220" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M158 168 L150 220" stroke="#78350F" strokeWidth="5.5" strokeLinecap="round" />

      {/* Detailed Vintage 35mm Black & Silver Rangefinder Camera */}
      <g id="vintage-camera">
        {/* Metallic Silver Top Plate */}
        <rect x="98" y="216" width="64" height="12" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
        {/* Textured Black Camera Body */}
        <rect x="98" y="226" width="64" height="32" rx="4" fill="#18181B" stroke="#475569" strokeWidth="1.5" />
        {/* Shutter Dial & Viewfinder */}
        <rect x="106" y="212" width="10" height="5" rx="1" fill="#94A3B8" />
        <rect x="142" y="212" width="8" height="5" rx="1" fill="#94A3B8" />
        <rect x="112" y="219" width="14" height="6" rx="1" fill="#0F172A" />
        <circle cx="152" cy="222" r="2.5" fill="#EF4444" />
        {/* Multi-ring Camera Lens */}
        <circle cx="130" cy="242" r="15" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
        <circle cx="130" cy="242" r="11.5" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
        <circle cx="130" cy="242" r="6.5" fill="#0369A1" />
        {/* Lens Specular Highlight */}
        <ellipse cx="127" cy="239" rx="2.5" ry="1.6" fill="rgba(255,255,255,0.65)" transform="rotate(-30 127 239)" />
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
      frontLayers={frontLayers}
      skinNeckColor="#DFAD7D"
      eyeColor="#292524"
      browColor="#1C1917"
      noseStrokeColor="#9A5B25"
      hasBlush={false}
    />
  );
}
