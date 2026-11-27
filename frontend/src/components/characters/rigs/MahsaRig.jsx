/**
 * MahsaRig — مهسا (مهندس نجوم و رصدگر ستاره‌ها، ۲۹ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function MahsaRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'mahsa';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE5CD" />
        <stop offset="100%" stopColor="#F5C097" />
      </linearGradient>
      <linearGradient id={`${uid}_hair`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1E3A8A" />
        <stop offset="55%" stopColor="#0F172A" />
        <stop offset="100%" stopColor="#020617" />
      </linearGradient>
      <linearGradient id={`${uid}_parka`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1E40AF" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Chic Chin-Length Midnight-Indigo Star Bob Hair */}
      <path d="M74 114 C68 58, 192 58, 186 114 C194 148, 188 176, 174 186 L154 172 L106 172 L86 186 C72 176, 66 148, 74 114 Z" fill={`url(#${uid}_hair)`} />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Cozy Cream Ribbed Turtleneck Undershirt */}
      <path d="M40 280 L48 214 C52 182, 86 168, 130 168 C174 168, 208 182, 212 214 L220 280 Z" fill="#FEF3C7" />
      <rect x="108" y="160" width="44" height="22" rx="7" fill="#FDE68A" stroke="#D97706" strokeWidth="1" />

      {/* Deep Midnight-Blue Constellation Printed Shawl / Observatory Wrap */}
      <path d="M44 214 C52 182, 86 168, 108 168 L130 226 L152 168 C174 168, 208 182, 216 214 L222 280 L38 280 Z" fill={`url(#${uid}_parka)`} />
      {/* Tiny Golden Printed Constellations on Shawl */}
      <g stroke="#FDE047" strokeWidth="1.1" opacity="0.7">
        <line x1="68" y1="224" x2="80" y2="216" />
        <line x1="80" y1="216" x2="88" y2="228" />
        <line x1="172" y1="216" x2="184" y2="226" />
        <line x1="184" y1="226" x2="196" y2="218" />
      </g>
      <g fill="#FDE047">
        <circle cx="68" cy="224" r="1.8" />
        <circle cx="80" cy="216" r="2.2" />
        <circle cx="88" cy="228" r="1.6" />
        <circle cx="172" cy="216" r="2" />
        <circle cx="184" cy="226" r="2.2" />
        <circle cx="196" cy="218" r="1.6" />
        <circle cx="130" cy="252" r="2" />
      </g>
      {/* Brass Telescope & Saturn Lapel Pin */}
      <circle cx="170" cy="198" r="8" fill="#0F172A" stroke="#FBBF24" strokeWidth="1.5" />
      <ellipse cx="170" cy="198" rx="11" ry="3" transform="rotate(-20 170 198)" fill="none" stroke="#FDE047" strokeWidth="1.4" />
      <circle cx="170" cy="198" r="3.5" fill="#F59E0B" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Gentle Dreamy Oval Face */}
      <path d="M90 112 C90 76, 170 76, 170 112 C170 148, 150 166, 130 166 C110 166, 90 148, 90 112 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="88" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
      <ellipse cx="172" cy="120" rx="5.5" ry="8.5" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const features = (
    <g id={`${uid}-features`} fill="#C27848" opacity="0.55">
      {/* Gentle Bridge-of-Nose Freckles */}
      <circle cx="106" cy="127" r="1.2" />
      <circle cx="111" cy="129" r="1.2" />
      <circle cx="149" cy="129" r="1.2" />
      <circle cx="154" cy="127" r="1.2" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`}>
      {/* Smooth Side-Parted Starlight Bob Bangs */}
      <path d="M84 108 C84 58, 176 58, 176 108 C164 82, 144 74, 130 82 C116 74, 96 82, 84 108 Z" fill={`url(#${uid}_hair)`} />
      {/* Golden Star Hairpin */}
      <polygon points="164,86 167,79 170,86 177,86 171,90 173,97 167,93 161,97 163,90 157,86" fill="#FDE047" stroke="#B45309" strokeWidth="0.6" />
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-glasses`} stroke="#F59E0B" strokeWidth="2" fill="none">
      {/* Thin Gold Observatory Wire Glasses */}
      <circle cx="108" cy="115" r="14" fill="rgba(255,255,255,0.08)" />
      <circle cx="152" cy="115" r="14" fill="rgba(255,255,255,0.08)" />
      <path d="M122 115 Q130 112 138 115" strokeWidth="1.8" />
      <line x1="100" y1="108" x2="108" y2="105" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="144" y1="108" x2="152" y2="105" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" strokeLinecap="round" />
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
      skinNeckColor="#F5C097"
      eyeColor="#0369A1"
      browColor="#0F172A"
      noseStrokeColor="#B47B48"
      lipColor="#9F1239"
      hasBlush={true}
      hasEyelashes={true}
    />
  );
}
