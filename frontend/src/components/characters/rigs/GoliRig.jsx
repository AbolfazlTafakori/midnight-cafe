/**
 * GoliRig — خانم گلی (مادربزرگ مهربون و مدیر بازنشسته، ۶۷ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function GoliRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'goli';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDE2C8" />
        <stop offset="100%" stopColor="#F4BE96" />
      </linearGradient>
      <linearGradient id={`${uid}_shawl`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#BE123C" />
        <stop offset="60%" stopColor="#9F1239" />
        <stop offset="100%" stopColor="#881337" />
      </linearGradient>
      <linearGradient id={`${uid}_cardigan`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
      <linearGradient id={`${uid}_silverHair`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F1F5F9" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Cozy Burgundy Headscarf & Shawl Draping Behind */}
      <path d="M72 95 C72 42, 188 42, 188 95 C196 140, 184 190, 174 205 L86 205 C76 190, 64 140, 72 95 Z" fill="#881337" />
      {/* Subtle Embroidered Border on Headscarf */}
      <path d="M78 102 C78 52, 182 52, 182 102" fill="none" stroke="#FDA4AF" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.5" />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Soft Warm Mustard Knit Cardigan */}
      <path d="M40 280 L46 212 C50 182, 86 168, 130 168 C174 168, 210 182, 214 212 L220 280 Z" fill={`url(#${uid}_cardigan)`} />
      {/* Cream Lace Collar Blouse Center */}
      <path d="M106 168 L130 228 L154 168 Z" fill="#FFFBEB" />
      <path d="M106 170 Q118 188 130 182 Q142 188 154 170" fill="none" stroke="#FDE68A" strokeWidth="2.5" />
      {/* Knit Cardigan Front Ribbing & Pearl Buttons */}
      <line x1="130" y1="226" x2="130" y2="280" stroke="#92400E" strokeWidth="2" opacity="0.4" />
      <circle cx="130" cy="238" r="4" fill="#FFFBEB" stroke="#B45309" strokeWidth="1" />
      <circle cx="130" cy="260" r="4" fill="#FFFBEB" stroke="#B45309" strokeWidth="1" />
      {/* Draped Burgundy Grandmother Shawl Loops */}
      <path d="M76 174 Q102 214 130 198 Q158 214 184 174 L196 220 Q130 238 64 220 Z" fill={`url(#${uid}_shawl)`} />
      {/* Small Ginger Flower Brooch on Shawl */}
      <circle cx="96" cy="202" r="5" fill="#FDE047" />
      <circle cx="96" cy="202" r="2.2" fill="#B45309" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Soft Round Warm Grandmother Face */}
      <path d="M88 112 C88 74, 172 74, 172 112 C172 150, 152 167, 130 167 C108 167, 88 150, 88 112 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears with Pearl Stud Earrings */}
      <ellipse cx="86" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="174" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <circle cx="86" cy="127" r="2.8" fill="#FFFBEB" stroke="#E2E8F0" strokeWidth="0.8" />
      <circle cx="174" cy="127" r="2.8" fill="#FFFBEB" stroke="#E2E8F0" strokeWidth="0.8" />
    </g>
  );

  const features = (
    <g id={`${uid}-features`}>
      {/* Warm Wise Crow's Feet & Gentle Smile Wrinkles (67yo character) */}
      <path d="M96 116 L92 114 M96 119 L92 120" stroke="#C28862" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
      <path d="M164 116 L168 114 M164 119 L168 120" stroke="#C28862" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
      <path d="M107 134 Q109 144 116 149" fill="none" stroke="#C28862" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
      <path d="M153 134 Q151 144 144 149" fill="none" stroke="#C28862" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`}>
      {/* Soft Curled Silver Hair Waves peeking warmly from headscarf */}
      <path d="M88 106 C86 80, 114 70, 130 78 C146 70, 174 80, 172 106 C160 88, 142 86, 130 92 C118 86, 100 88, 88 106 Z" fill={`url(#${uid}_silverHair)`} />
      <path d="M96 86 Q112 78 126 86" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
      {/* Front Scarf Fold Crown (y >= 34, safely inside canvas) */}
      <path d="M74 96 C78 44, 182 44, 186 96 C174 68, 152 62, 130 66 C108 62, 86 68, 74 96 Z" fill={`url(#${uid}_shawl)`} />
      {/* Subtle Rose-gold Scarf Pin */}
      <circle cx="166" cy="70" r="3" fill="#FDE047" />
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-glasses`}>
      {/* Chic Vintage Cat-Eye Glasses & Pearl Chain */}
      <path d="M90 107 Q108 102 122 110 C123 122, 116 127, 107 127 C96 127, 91 120, 90 107 Z" fill="rgba(255,255,255,0.12)" stroke="#881337" strokeWidth="2.4" />
      <path d="M170 107 Q152 102 138 110 C137 122, 144 127, 153 127 C164 127, 169 120, 170 107 Z" fill="rgba(255,255,255,0.12)" stroke="#881337" strokeWidth="2.4" />
      {/* Glasses Bridge */}
      <path d="M122 112 Q130 109 138 112" fill="none" stroke="#881337" strokeWidth="2.4" />
      {/* Pearl Glasses Chain */}
      <path d="M90 116 Q82 145 90 175" fill="none" stroke="#FDE68A" strokeWidth="1.8" strokeDasharray="1 5" strokeLinecap="round" />
      <path d="M170 116 Q178 145 170 175" fill="none" stroke="#FDE68A" strokeWidth="1.8" strokeDasharray="1 5" strokeLinecap="round" />
      {/* Subtle Glint */}
      <line x1="97" y1="112" x2="106" y2="109" stroke="rgba(255,255,255,0.65)" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="145" y1="112" x2="154" y2="109" stroke="rgba(255,255,255,0.65)" strokeWidth="1.6" strokeLinecap="round" />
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
      skinNeckColor="#F4BE96"
      eyeColor="#475569"
      browColor="#94A3B8"
      noseStrokeColor="#B47B48"
      lipColor="#9F1239"
      blushColor="rgba(244, 63, 94, 0.25)"
      hasBlush={true}
      hasEyelashes={true}
    />
  );
}
