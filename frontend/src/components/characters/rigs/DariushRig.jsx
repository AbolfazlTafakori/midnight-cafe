/**
 * DariushRig — داریوش (کتابفروش عتیقه و مرمت‌کار نسخ خطی، ۶۴ ساله)
 * Dedicated Handcrafted 2D Vector Rig
 */

import React from 'react';
import CharacterBase from '../CharacterBase';

export default function DariushRig({ expression = 'neutral', isTalking = false, className = '' }) {
  const uid = 'dariush';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FCE0C2" />
        <stop offset="100%" stopColor="#E6B284" />
      </linearGradient>
      <linearGradient id={`${uid}_tweed`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#78350F" />
        <stop offset="100%" stopColor="#451A03" />
      </linearGradient>
      <linearGradient id={`${uid}_silver`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {/* Distinguished Side & Back Silver Hair */}
      <path d="M84 106 C80 58, 180 58, 176 106 C180 124, 174 140, 166 146 L94 146 C86 140, 80 124, 84 106 Z" fill={`url(#${uid}_silver)`} />
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {/* Crisp Cream Dress Shirt Sleeves & Shoulders */}
      <path d="M38 280 L44 214 C48 182, 86 168, 130 168 C174 168, 212 182, 216 214 L222 280 Z" fill="#FFFBEB" stroke="#E2E8F0" strokeWidth="1" />
      {/* Tailored Brown Tweed Waistcoat */}
      <path d="M74 176 L104 170 L130 226 L156 170 L186 176 L194 280 L66 280 Z" fill={`url(#${uid}_tweed)`} />
      {/* Crisp Folded Shirt Collar */}
      <path d="M106 168 L118 190 L130 176 L142 190 L154 168 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
      {/* Burgundy Scholarly Bowtie */}
      <path d="M114 176 L130 183 L146 176 L146 190 L130 183 L114 190 Z" fill="#881337" stroke="#4C0519" strokeWidth="1" />
      <circle cx="130" cy="183" r="3.5" fill="#9F1239" />
      {/* Brass Waistcoat Buttons */}
      <circle cx="130" cy="236" r="3.2" fill="#FBBF24" />
      <circle cx="130" cy="256" r="3.2" fill="#FBBF24" />
      {/* Gleaming Gold Pocket-Watch Chain */}
      <path d="M90 232 Q110 250 130 242 Q150 250 170 232" fill="none" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="3 2" />
      <circle cx="170" cy="232" r="4" fill="#FDE047" stroke="#B45309" strokeWidth="1" />
      {/* Silk Magnifying Cloth / Manuscript Ribbon peeking from Pocket */}
      <path d="M84 228 L96 228 L92 214 L82 218 Z" fill="#881337" />
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      {/* Dignified 64yo Elder Face */}
      <path d="M89 112 C89 74, 171 74, 171 112 L169 138 C166 156, 148 167, 130 167 C112 167, 94 156, 91 138 Z" fill={`url(#${uid}_skin)`} />
      {/* Ears */}
      <ellipse cx="87" cy="120" rx="5.5" ry="9" fill={`url(#${uid}_skin)`} />
      <ellipse cx="173" cy="120" rx="5.5" ry="9" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const features = (
    <g id={`${uid}-features`}>
      {/* Wise Forehead & Crow's Feet Age Lines */}
      <path d="M112 90 Q130 88 148 90" fill="none" stroke="#B47B48" strokeWidth="1.2" opacity="0.45" />
      <path d="M98 117 L93 115 M162 117 L167 115" stroke="#B47B48" strokeWidth="1.2" opacity="0.6" />
      {/* Manicured Full Silver-White Mustache & Scholar Beard */}
      <path d="M92 132 C94 158, 112 178, 130 178 C148 178, 166 158, 168 132 C158 148, 142 156, 130 156 C118 156, 102 148, 92 132 Z" fill={`url(#${uid}_silver)`} />
      {/* Distinct White Mustache Framing Mouth */}
      <path d="M110 139 Q120 131 130 136 Q140 131 150 139 Q142 145 130 140 Q118 145 110 139 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`}>
      {/* Neatly Combed Silver Hair Crown */}
      <path d="M84 102 C82 54, 178 54, 176 102 C164 78, 144 70, 130 76 C116 70, 96 78, 84 102 Z" fill={`url(#${uid}_silver)`} />
      <path d="M102 64 Q130 56 158 64" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-spectacles`} stroke="#B45309" strokeWidth="2.2" fill="none">
      {/* Vintage Brass-Rimmed Round Antiquarian Spectacles */}
      <circle cx="108" cy="115" r="13.5" fill="rgba(255,255,255,0.1)" />
      <circle cx="152" cy="115" r="13.5" fill="rgba(255,255,255,0.1)" />
      <path d="M121.5 114 Q130 109 138.5 114" strokeWidth="2.2" />
      {/* Subtle Silk Spectacle Cord */}
      <path d="M94 118 Q86 150 96 178" stroke="#881337" strokeWidth="1.4" opacity="0.7" />
      <line x1="101" y1="109" x2="109" y2="106" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="145" y1="109" x2="153" y2="106" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round" />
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
      skinNeckColor="#E6B284"
      eyeColor="#475569"
      browColor="#CBD5E1"
      noseStrokeColor="#B47B48"
      lipColor="#9F1239"
      hasBlush={false}
    />
  );
}
