/**
 * RoyaRig — رویا (گل‌فروش بازار گل نیمه‌شب، ۲۷ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function RoyaRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'roya';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE4CA" />
        <stop offset="100%" stopColor="#F5BE94" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#92400E" />
        <stop offset="100%" stopColor="#451A03" />
      </linearGradient>
      <linearGradient id={`${uid}_apron`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#E11D48" />
        <stop offset="100%" stopColor="#9F1239" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Flowing Chestnut Hair & Long Woven Braid Over Left Shoulder */}
      <path d="M76 112 C68 58, 192 58, 184 112 C192 146, 182 178, 170 192 L152 174 L108 174 L90 192 C78 178, 68 146, 76 112 Z" fill={`url(#${uid}_hair)`} />
      {/* Thick Woven Side Braid Cascading Down Left */}
      <g fill={`url(#${uid}_hair)`} stroke="#451A03" strokeWidth="1.2">
        <ellipse cx="82" cy="166" rx="10" ry="11" />
        <ellipse cx="80" cy="184" rx="9" ry="10" />
        <ellipse cx="78" cy="202" rx="8" ry="9" />
        <ellipse cx="76" cy="218" rx="6.5" ry="8" />
        <path d="M74 226 L70 238 L82 234 Z" />
      </g>
      {/* Cute Mint Hair Ribbon at bottom of braid */}
      <circle cx="76" cy="224" r="3.5" fill="#10B981" />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Soft Sage Linen Florist Blouse */}
      <path d="M40 280 L46 214 C50 182, 86 168, 130 168 C174 168, 210 182, 214 214 L220 280 Z" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.2" />
      {/* Botanical Cardigan Collar Edge */}
      <path d="M104 168 L130 200 L156 168" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />

      {/* Ruby Florist Canvas Apron & Over-Shoulder Straps */}
      <path d="M90 176 L104 176 L108 214 L152 214 L156 176 L170 176 L176 280 L84 280 Z" fill={`url(#${uid}_apron)`} />
      {/* Brass Apron Strap Rings */}
      <circle cx="97" cy="204" r="3.5" fill="#FDE047" />
      <circle cx="163" cy="204" r="3.5" fill="#FDE047" />

      {/* Front Florist Tool Pocket holding Fresh Lavender & Rosebud */}
      <g id="florist-pocket-flowers">
        {/* Fresh Stems & Leaves */}
        <path d="M126 236 L116 202" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M132 236 L138 200" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M136 236 L146 210" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
        {/* Blooming Mini Red/Pink Rose */}
        <circle cx="115" cy="200" r="6.5" fill="#FB7185" />
        <circle cx="115" cy="200" r="3.2" fill="#E11D48" />
        {/* Sprig of Purple Lavender */}
        <ellipse cx="139" cy="202" rx="3.5" ry="6" fill="#A855F7" />
        <ellipse cx="141" cy="194" rx="3" ry="5" fill="#C084FC" />
        {/* Apron Pocket Flap */}
        <path d="M102 228 L158 228 L156 264 Q130 270 104 264 Z" fill="#BE123C" stroke="#881337" strokeWidth="1.5" />
      </g>
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Graceful Cheerful Face */}
      <path d="M90 112 C90 76, 170 76, 170 112 C170 148, 150 166, 130 166 C110 166, 90 148, 90 112 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="88" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="172" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`}>
      {/* Soft Auburn Waves Framing Forehead */}
      <path d="M84 108 C84 58, 176 58, 176 108 C164 82, 144 74, 130 82 C116 74, 96 82, 84 108 Z" fill={`url(#${uid}_hair)`} />
      {/* Loose Side Tendrils */}
      <path d="M86 104 Q78 128 88 150 Q88 124 94 108 Z" fill={`url(#${uid}_hair)`} />
      <path d="M174 104 Q182 128 172 150 Q172 124 166 108 Z" fill={`url(#${uid}_hair)`} />
      {/* Blossom Rose Hair Clip on Temple */}
      <g id="rose-clip" transform="translate(166, 86)">
        <circle cx="0" cy="0" r="6" fill="#F43F5E" />
        <circle cx="-4" cy="-3" r="4" fill="#FB7185" />
        <circle cx="4" cy="-2" r="4" fill="#FB7185" />
        <circle cx="0" cy="0" r="2.2" fill="#FDE047" />
        <path d="M-6 4 Q-10 8 -5 10" fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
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
      skinNeckColor="#F5BE94"
      eyeColor="#15803D"
      browColor="#78350F"
      noseStrokeColor="#C27848"
      lipColor="#BE123C"
      blushColor="rgba(244, 63, 94, 0.28)"
      hasBlush={true}
      hasEyelashes={true}
    />
  );
}
