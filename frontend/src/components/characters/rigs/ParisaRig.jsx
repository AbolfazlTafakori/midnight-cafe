/**
 * ParisaRig — پریسا (نوازنده پیانو و آهنگساز قطعات شبانه، ۲۶ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function ParisaRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'parisa';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE4CE" />
        <stop offset="100%" stopColor="#F5BE96" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4A044E" />
        <stop offset="60%" stopColor="#2E0231" />
        <stop offset="100%" stopColor="#17021A" />
      </linearGradient>
      <linearGradient id={`${uid}_velvet`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A21CAF" />
        <stop offset="100%" stopColor="#701A75" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Flowing Long Wavy Plum-Dark Hair Cascading Over Shoulders */}
      <path d="M74 114 C64 54, 196 54, 186 114 C198 158, 196 206, 178 232 L150 184 L110 184 L82 232 C64 206, 62 158, 74 114 Z" fill={`url(#${uid}_hair)`} />
      {/* Studio Headphone Neck Band Backdrop */}
      <path d="M98 164 C98 192, 162 192, 162 164" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Deep Velvet Concert Blouse */}
      <path d="M40 280 L46 212 C50 182, 86 168, 130 168 C174 168, 210 182, 214 212 L220 280 Z" fill={`url(#${uid}_velvet)`} />
      {/* Draped Ivory Silk Collar Fold */}
      <path d="M104 168 L130 202 L156 168 Q130 178 104 168 Z" fill="#FDF4FF" opacity="0.9" />
      {/* Piano Key Embroidered Sleeve/Hem Trim Accent */}
      <rect x="108" y="246" width="44" height="10" rx="2" fill="#FFFFFF" stroke="#4A044E" strokeWidth="1" opacity="0.85" />
      <g fill="#1E293B">
        <rect x="112" y="246" width="3" height="6" />
        <rect x="118" y="246" width="3" height="6" />
        <rect x="127" y="246" width="3" height="6" />
        <rect x="133" y="246" width="3" height="6" />
        <rect x="139" y="246" width="3" height="6" />
      </g>
      {/* Golden Treble Clef / Musical Note Brooch */}
      <circle cx="170" cy="218" r="10" fill="#4A044E" stroke="#FDE047" strokeWidth="1.8" />
      <text x="170" y="223" fill="#FDE047" fontSize="14" fontWeight="bold" textAnchor="middle">𝄞</text>
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Graceful Delicate Oval Face */}
      <path d="M90 112 C90 76, 170 76, 170 112 C170 148, 150 166, 130 166 C110 166, 90 148, 90 112 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears with Pearl Studs */}
      <ellipse cx="88" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="172" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <circle cx="88" cy="127" r="2.5" fill="#FDE68A" />
      <circle cx="172" cy="127" r="2.5" fill="#FDE68A" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`} fill={`url(#${uid}_hair)`}>
      {/* Asymmetric Side-Swept Wavy Bangs */}
      <path d="M84 108 C84 58, 176 58, 176 108 C164 82, 146 74, 132 82 C112 72, 92 84, 84 108 Z" />
      {/* Sleek Draped Front Wavy Locks */}
      <path d="M84 102 Q74 146 86 196 Q90 152 94 110 Z" />
      <path d="M176 102 Q186 146 174 196 Q170 152 166 110 Z" />
      {/* Sheen Highlight */}
      <path d="M100 68 Q130 60 160 68" fill="none" stroke="#D946EF" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-headphones`}>
      {/* Sleek Studio Monitor Headphones Resting Around Neck */}
      <path d="M98 168 C94 196, 108 214, 120 218" fill="none" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M162 168 C166 196, 152 214, 140 218" fill="none" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
      {/* Left Earcup */}
      <rect x="94" y="186" width="16" height="26" rx="7" transform="rotate(-18 102 199)" fill="#1E293B" stroke="#E879F9" strokeWidth="2" />
      <ellipse cx="101" cy="199" rx="4" ry="8" transform="rotate(-18 101 199)" fill="#A21CAF" />
      {/* Right Earcup */}
      <rect x="150" y="186" width="16" height="26" rx="7" transform="rotate(18 158 199)" fill="#1E293B" stroke="#E879F9" strokeWidth="2" />
      <ellipse cx="159" cy="199" rx="4" ry="8" transform="rotate(18 159 199)" fill="#A21CAF" />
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
      skinNeckColor="#F5BE96"
      eyeColor="#701A75"
      browColor="#2E0231"
      noseStrokeColor="#C27848"
      lipColor="#9D174D"
      blushColor="rgba(244, 63, 94, 0.28)"
      hasBlush={true}
      hasEyelashes={true}
    />
  );
}
