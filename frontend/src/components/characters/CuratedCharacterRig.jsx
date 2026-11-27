/**
 * CuratedCharacterRig — Studio-Grade Vector Portrait Renderer for all 35 New V5.5 Residents
 * Strictly driven by explicit art-directed entries in characterVisualSpecs.js (ZERO random generation).
 * Uses CharacterBase.jsx (viewBox="0 0 260 280", anatomical anchors, blinking & lip-sync, 6 moods).
 */

import React from 'react';
import CharacterBase from './CharacterBase';

function getFacePath(faceShape = 'classic') {
  switch (faceShape) {
    case 'broad':
      return 'M84 114 C84 72, 176 72, 176 114 C176 154, 152 169, 130 169 C108 169, 84 154, 84 114 Z';
    case 'heart':
      return 'M88 112 C88 74, 172 74, 172 112 C170 145, 145 168, 130 169 C115 168, 90 145, 88 112 Z';
    case 'sharp':
      return 'M87 112 C87 74, 173 74, 173 112 L166 146 Q148 169 130 170 Q112 169 94 146 Z';
    case 'oval':
      return 'M89 114 C89 74, 171 74, 171 114 C171 151, 150 168, 130 168 C110 168, 89 151, 89 114 Z';
    case 'classic':
    default:
      return 'M88 114 C88 74, 172 74, 172 114 C172 152, 148 168, 130 168 C112 168, 88 152, 88 114 Z';
  }
}

function renderHairBack(style, color, highlight) {
  switch (style) {
    case 'messy_bun':
      return (
        <g>
          <circle cx="130" cy="56" r="22" fill={color} />
          <path d="M114 54 Q130 42 146 54" fill="none" stroke={highlight} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          <path d="M84 118 C78 72, 182 72, 176 118 L170 156 L90 156 Z" fill={color} />
        </g>
      );
    case 'elder_bun':
      return (
        <g>
          <circle cx="130" cy="59" r="19" fill={color} stroke={highlight} strokeWidth="1.5" />
          <path d="M84 118 C80 76, 180 76, 176 118 L170 152 L90 152 Z" fill={color} />
        </g>
      );
    case 'ponytail_high':
      return (
        <g>
          <path d="M132 60 C168 48, 188 86, 176 148 C166 134, 160 100, 138 74 Z" fill={color} />
          <path d="M84 116 C80 72, 180 72, 176 116 Z" fill={color} />
        </g>
      );
    case 'long_wavy':
      return (
        <g>
          <path d="M80 110 C70 62, 190 62, 180 110 C192 158, 184 214, 172 222 L88 222 C76 214, 68 158, 80 110 Z" fill={color} />
          <path d="M84 166 Q76 188 86 210 M176 166 Q184 188 174 210" fill="none" stroke={highlight} strokeWidth="2.2" opacity="0.55" strokeLinecap="round" />
        </g>
      );
    case 'wavy_shoulder':
      return (
        <g>
          <path d="M80 114 C72 64, 188 64, 180 114 C188 152, 182 186, 168 192 L92 192 C78 186, 72 152, 80 114 Z" fill={color} />
        </g>
      );
    case 'sleek_bob':
      return (
        <g>
          <path d="M82 114 C76 68, 184 68, 178 114 C182 146, 174 166, 162 170 L98 170 C86 166, 78 146, 82 114 Z" fill={color} />
        </g>
      );
    case 'braid_side':
      return (
        <g>
          <path d="M82 114 C78 70, 182 70, 178 114 L168 164 L92 164 Z" fill={color} />
          <path d="M88 146 C76 164, 80 198, 92 226 C102 204, 100 174, 96 150 Z" fill={color} stroke={highlight} strokeWidth="1.4" />
          <circle cx="88" cy="176" r="5" fill={color} />
          <circle cx="89" cy="194" r="5" fill={color} />
          <circle cx="91" cy="212" r="4.5" fill={color} />
        </g>
      );
    case 'hijab_shawl_drape':
      return (
        <g>
          <path d="M74 114 C72 60, 188 60, 186 114 C194 160, 186 218, 164 234 L96 234 C74 218, 66 160, 74 114 Z" fill={color} />
          <path d="M84 82 Q130 66 176 82" fill="none" stroke={highlight} strokeWidth="2.5" opacity="0.65" />
        </g>
      );
    case 'hood_shadow':
      return (
        <g>
          <path d="M70 120 C68 56, 192 56, 190 120 C196 164, 184 205, 166 210 L94 210 C76 205, 64 164, 70 120 Z" fill={color} />
        </g>
      );
    default:
      return (
        <path d="M84 118 C78 74, 182 74, 176 118 C180 138, 172 154, 166 158 L94 158 C88 154, 80 138, 84 118 Z" fill={color} />
      );
  }
}

function renderHairFront(style, color, highlight) {
  switch (style) {
    case 'receding_silver':
      return (
        <g fill={color}>
          <path d="M85 110 C84 80, 98 72, 106 82 C98 88, 94 102, 92 114 Z" />
          <path d="M175 110 C176 80, 162 72, 154 82 C162 88, 166 102, 168 114 Z" />
          <path d="M104 72 Q130 65 156 72" fill="none" stroke={highlight} strokeWidth="2" opacity="0.55" />
        </g>
      );
    case 'spiky_modern':
      return (
        <g fill={color}>
          <path d="M82 104 L88 76 L104 86 L118 64 L132 82 L148 64 L162 84 L174 74 L178 104 C164 86, 96 86, 82 104 Z" />
          <path d="M114 70 L124 80 L134 68" fill="none" stroke={highlight} strokeWidth="2" opacity="0.6" strokeLinecap="round" />
        </g>
      );
    case 'curly_crop':
      return (
        <g fill={color}>
          <circle cx="96" cy="86" r="13" />
          <circle cx="114" cy="76" r="14" />
          <circle cx="133" cy="74" r="15" />
          <circle cx="152" cy="78" r="14" />
          <circle cx="166" cy="88" r="12" />
          <path d="M105 74 Q132 66 156 74" fill="none" stroke={highlight} strokeWidth="2" opacity="0.45" />
        </g>
      );
    case 'vintage_slick':
      return (
        <g fill={color}>
          <path d="M84 104 C82 62, 178 60, 176 104 C162 84, 134 78, 102 88 C92 92, 87 98, 84 104 Z" />
          <path d="M98 76 Q130 68 164 78" fill="none" stroke={highlight} strokeWidth="2.5" opacity="0.7" strokeLinecap="round" />
        </g>
      );
    case 'hijab_shawl_drape':
      return (
        <g>
          <path d="M84 114 C82 70, 178 70, 176 114 C166 84, 94 84, 84 114 Z" fill={color} />
          <path d="M86 112 C94 80, 166 80, 174 112" fill="none" stroke={highlight} strokeWidth="2.2" opacity="0.7" />
        </g>
      );
    case 'hood_shadow':
      return (
        <g>
          <path d="M82 110 C82 62, 178 62, 178 110 C160 88, 100 88, 82 110 Z" fill="#0F172A" opacity="0.85" />
        </g>
      );
    case 'sleek_bob':
    case 'long_wavy':
    case 'wavy_shoulder':
    case 'braid_side':
      return (
        <g fill={color}>
          <path d="M83 106 C82 62, 178 62, 177 106 C164 84, 146 80, 130 92 C114 80, 96 84, 83 106 Z" />
          <path d="M100 74 Q130 66 160 74" fill="none" stroke={highlight} strokeWidth="2" opacity="0.55" strokeLinecap="round" />
        </g>
      );
    case 'messy_bun':
    case 'ponytail_high':
    case 'elder_bun':
    case 'parted_classic':
    default:
      return (
        <g fill={color}>
          <path d="M84 104 C82 62, 178 62, 176 104 C162 82, 138 78, 126 90 C112 78, 94 86, 84 104 Z" />
          <path d="M98 74 Q130 64 162 74" fill="none" stroke={highlight} strokeWidth="2" opacity="0.55" strokeLinecap="round" />
        </g>
      );
  }
}

function renderFacialHair(type, hairColor) {
  switch (type) {
    case 'stubble':
      return (
        <path
          d="M94 134 C96 162, 164 162, 166 134 C162 158, 98 158, 94 134 Z"
          fill={hairColor}
          opacity="0.22"
        />
      );
    case 'mustache_classic':
      return (
        <path
          d="M114 138 Q123 133 130 137 Q137 133 146 138 Q138 142 130 139 Q122 142 114 138 Z"
          fill={hairColor}
        />
      );
    case 'neat_beard':
    case 'silver_beard': {
      const col = type === 'silver_beard' ? '#CBD5E1' : hairColor;
      return (
        <g>
          <path
            d="M90 124 C90 162, 114 172, 130 172 C146 172, 170 162, 170 124 L164 132 C158 150, 146 158, 130 158 C114 158, 102 150, 96 132 Z"
            fill={col}
          />
          <path d="M115 137 Q130 132 145 137 Q138 141 130 138 Q122 141 115 137 Z" fill={col} />
        </g>
      );
    }
    case 'none':
    default:
      return null;
  }
}

function renderEyewear(type) {
  switch (type) {
    case 'round_gold':
      return (
        <g stroke="#D97706" strokeWidth="2.1" fill="rgba(255,255,255,0.08)">
          <circle cx="108" cy="114" r="13.5" />
          <circle cx="152" cy="114" r="13.5" />
          <line x1="121.5" y1="114" x2="138.5" y2="114" />
        </g>
      );
    case 'vintage_brass':
      return (
        <g stroke="#B45309" strokeWidth="2.4" fill="rgba(254,243,199,0.12)">
          <circle cx="108" cy="115" r="13" />
          <circle cx="152" cy="115" r="13" />
          <path d="M121 114 Q130 110 139 114" fill="none" />
        </g>
      );
    case 'rectangular_black':
      return (
        <g stroke="#0F172A" strokeWidth="2.4" fill="rgba(255,255,255,0.08)">
          <rect x="93" y="105" width="30" height="18" rx="4" />
          <rect x="137" y="105" width="30" height="18" rx="4" />
          <line x1="123" y1="113" x2="137" y2="113" />
        </g>
      );
    case 'tortoise_cat':
      return (
        <g stroke="#7C2D12" strokeWidth="2.4" fill="rgba(255,255,255,0.1)">
          <path d="M91 106 L122 108 L120 123 Q106 125 94 119 Z" />
          <path d="M169 106 L138 108 L140 123 Q154 125 166 119 Z" />
          <line x1="122" y1="111" x2="138" y2="111" />
        </g>
      );
    case 'tinted_director':
      return (
        <g stroke="#334155" strokeWidth="2.4">
          <rect x="93" y="104" width="30" height="19" rx="5" fill="rgba(79,70,229,0.34)" />
          <rect x="137" y="104" width="30" height="19" rx="5" fill="rgba(79,70,229,0.34)" />
          <line x1="123" y1="112" x2="137" y2="112" />
        </g>
      );
    case 'monocle':
      return (
        <g>
          <circle cx="152" cy="114" r="13.5" stroke="#FBBF24" strokeWidth="2.2" fill="rgba(255,255,255,0.10)" />
          <path d="M165 117 Q173 145 164 176" stroke="#FBBF24" strokeWidth="1.2" strokeDasharray="2 2" fill="none" />
        </g>
      );
    case 'none':
    default:
      return null;
  }
}

function renderHeadwear(type, primaryColor, accentColor) {
  switch (type) {
    case 'beret':
      return (
        <g>
          <path d="M78 88 C74 58, 160 44, 184 74 C172 86, 102 88, 78 88 Z" fill={primaryColor} stroke="#0F172A" strokeWidth="1.5" />
          <line x1="128" y1="53" x2="131" y2="46" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
    case 'flat_cap':
      return (
        <g>
          <path d="M80 88 C82 60, 174 58, 178 84 L188 90 C162 94, 100 92, 80 88 Z" fill={primaryColor} stroke="#1E293B" strokeWidth="1.5" />
          <path d="M84 86 L186 90" stroke={accentColor} strokeWidth="2" opacity="0.6" />
        </g>
      );
    case 'beanie':
      return (
        <g>
          <path d="M82 90 C84 52, 176 52, 178 90 Z" fill={accentColor} />
          <rect x="80" y="82" width="100" height="12" rx="5" fill={primaryColor} />
        </g>
      );
    case 'headband':
      return (
        <path d="M85 96 Q130 82 175 96 L176 105 Q130 92 84 105 Z" fill={accentColor} />
      );
    case 'ribbon':
      return (
        <g transform="translate(154, 72)">
          <circle cx="0" cy="0" r="4" fill={accentColor} />
          <path d="M-2 0 L-12 -6 L-10 6 Z" fill={accentColor} />
          <path d="M2 0 L12 -6 L10 6 Z" fill={accentColor} />
        </g>
      );
    case 'hairpin_floral':
      return (
        <g transform="translate(160, 82)">
          <circle cx="0" cy="-4" r="3.5" fill="#F472B6" />
          <circle cx="4" cy="0" r="3.5" fill="#F472B6" />
          <circle cx="0" cy="4" r="3.5" fill="#F472B6" />
          <circle cx="-4" cy="0" r="3.5" fill="#F472B6" />
          <circle cx="0" cy="0" r="2.5" fill="#FBBF24" />
        </g>
      );
    case 'hood_up':
      return (
        <path
          d="M66 130 C64 46, 196 46, 194 130 C188 100, 172 68, 130 68 C88 68, 72 100, 66 130 Z"
          fill={primaryColor}
          stroke={accentColor}
          strokeWidth="2"
        />
      );
    case 'none':
    default:
      return null;
  }
}

function renderOutfit(style, primary, secondary, accent) {
  const baseTorso = 'M38 280 L42 216 C42 182, 82 166, 130 166 C178 166, 218 182, 218 216 L222 280 Z';
  switch (style) {
    case 'baker_apron':
      return (
        <g>
          <path d={baseTorso} fill={secondary} />
          <rect x="74" y="186" width="112" height="94" rx="12" fill={primary} stroke="#CBD5E1" strokeWidth="2" />
          <line x1="88" y1="168" x2="88" y2="190" stroke={primary} strokeWidth="7" strokeLinecap="round" />
          <line x1="172" y1="168" x2="172" y2="190" stroke={primary} strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="152" cy="236" rx="14" ry="8" fill="#E2E8F0" opacity="0.65" />
        </g>
      );
    case 'denim_apron':
      return (
        <g>
          <path d={baseTorso} fill="#334155" />
          <rect x="76" y="186" width="108" height="94" rx="10" fill={primary} stroke="#60A5FA" strokeWidth="1.5" />
          <line x1="90" y1="168" x2="90" y2="188" stroke="#92400E" strokeWidth="6" />
          <line x1="170" y1="168" x2="170" y2="188" stroke="#92400E" strokeWidth="6" />
          <rect x="98" y="226" width="64" height="28" rx="4" fill="#1E40AF" stroke="#93C5FD" strokeWidth="1" />
        </g>
      );
    case 'scrubs_medical':
      return (
        <g>
          <path d={baseTorso} fill={primary} />
          <path d="M108 166 L130 202 L152 166 Z" fill={secondary} />
          <rect x="150" y="218" width="26" height="16" rx="3" fill={secondary} />
        </g>
      );
    case 'tailored_blazer':
      return (
        <g>
          <path d={baseTorso} fill={primary} />
          <path d="M110 166 L130 228 L150 166 Z" fill={secondary} />
          <path d="M102 168 L116 216 L128 210" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          <path d="M158 168 L144 216 L132 210" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
        </g>
      );
    case 'vintage_vest':
      return (
        <g>
          <path d={baseTorso} fill={secondary} />
          <path d="M68 178 L108 172 L128 280 L60 280 Z" fill={primary} />
          <path d="M192 178 L152 172 L132 280 L200 280 Z" fill={primary} />
          <circle cx="130" cy="214" r="3" fill={accent} />
          <circle cx="130" cy="238" r="3" fill={accent} />
        </g>
      );
    case 'traditional_shawl':
      return (
        <g>
          <path d={baseTorso} fill={primary} />
          <path d="M64 176 Q130 228 196 176 L208 242 Q130 272 52 242 Z" fill={secondary} opacity="0.88" />
          <path d="M74 198 Q130 242 186 198" fill="none" stroke={primary} strokeWidth="2.5" strokeDasharray="4 4" />
        </g>
      );
    case 'aviation_jacket':
      return (
        <g>
          <path d={baseTorso} fill={primary} />
          <path d="M112 166 L130 220 L148 166 Z" fill={secondary} />
          <rect x="64" y="182" width="24" height="8" rx="2" fill="#FBBF24" />
          <rect x="172" y="182" width="24" height="8" rx="2" fill="#FBBF24" />
        </g>
      );
    case 'firefighter_tee':
      return (
        <g>
          <path d={baseTorso} fill={primary} />
          <rect x="52" y="218" width="156" height="10" fill="#EAB308" />
          <rect x="52" y="232" width="156" height="6" fill={secondary} />
        </g>
      );
    case 'midnight_cloak':
      return (
        <g>
          <path d={baseTorso} fill={primary} />
          <path d="M78 166 L112 208 L130 184 L148 208 L182 166 L192 246 L68 246 Z" fill="#312E81" stroke={secondary} strokeWidth="1.6" />
        </g>
      );
    case 'windbreaker':
    case 'athletic_zip':
    case 'mechanic_jacket':
      return (
        <g>
          <path d={baseTorso} fill={primary} />
          <path d="M44 218 L216 218 L216 232 L44 232 Z" fill={secondary} opacity="0.85" />
          <line x1="130" y1="168" x2="130" y2="280" stroke={secondary} strokeWidth="3" />
        </g>
      );
    case 'chef_dress':
    case 'architect_sweater':
    default:
      return (
        <g>
          <path d={baseTorso} fill={primary} />
          <path d="M98 166 Q130 198 162 166" fill="none" stroke={secondary} strokeWidth="6" strokeLinecap="round" />
        </g>
      );
  }
}

function renderSignatureProp(prop, accent) {
  switch (prop) {
    case 'blueprint_tube':
      return (
        <g transform="rotate(-22, 68, 224)">
          <rect x="56" y="176" width="16" height="94" rx="5" fill="#92400E" stroke="#FDE68A" strokeWidth="1.5" />
          <ellipse cx="64" cy="176" rx="8" ry="3.5" fill="#FEF3C7" />
        </g>
      );
    case 'guitar_strap':
      return (
        <path d="M72 178 L166 280 L144 280 L58 188 Z" fill="#92400E" stroke="#FBBF24" strokeWidth="1.5" />
      );
    case 'lapel_mic':
      return (
        <g>
          <rect x="148" y="206" width="8" height="12" rx="2" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="152" cy="204" r="3" fill={accent} />
        </g>
      );
    case 'pearl_brooch':
      return (
        <g>
          <circle cx="130" cy="204" r="6" fill="#F8FAFC" stroke="#FBBF24" strokeWidth="2" />
          <circle cx="128" cy="202" r="2" fill="#FFFFFF" />
        </g>
      );
    case 'gold_wings_pin':
      return (
        <g fill="#FBBF24" stroke="#92400E" strokeWidth="1">
          <path d="M148 214 L168 208 L166 218 Z" />
          <path d="M148 214 L128 208 L130 218 Z" />
          <circle cx="148" cy="214" r="3.5" />
        </g>
      );
    case 'headphones_neck':
      return (
        <g>
          <path d="M98 176 Q130 212 162 176" fill="none" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <rect x="92" y="182" width="12" height="18" rx="4" fill="#0F172A" stroke={accent} strokeWidth="1.8" />
          <rect x="156" y="182" width="12" height="18" rx="4" fill="#0F172A" stroke={accent} strokeWidth="1.8" />
        </g>
      );
    case 'silver_tie':
      return (
        <path d="M126 176 L134 176 L138 238 L130 250 L122 238 Z" fill="#94A3B8" stroke="#475569" strokeWidth="1.2" />
      );
    case 'bow_tie':
      return (
        <g transform="translate(130, 178)">
          <path d="M-16 -7 L0 0 L-16 7 Z" fill={accent} />
          <path d="M16 -7 L0 0 L16 7 Z" fill={accent} />
          <circle cx="0" cy="0" r="3.5" fill="#FDE68A" />
        </g>
      );
    case 'measuring_tape':
      return (
        <g>
          <path d="M104 170 Q112 222 106 254" fill="none" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
          <path d="M156 170 Q148 222 154 254" fill="none" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case 'camera_strap':
      return (
        <g>
          <path d="M94 172 L130 236 L166 172" fill="none" stroke="#78350F" strokeWidth="5" />
          <rect x="114" y="232" width="32" height="22" rx="4" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="130" cy="243" r="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
        </g>
      );
    case 'press_card':
      return (
        <g>
          <rect x="82" y="218" width="24" height="15" rx="3" fill="#F8FAFC" stroke={accent} strokeWidth="1.5" />
          <line x1="86" y1="224" x2="102" y2="224" stroke="#64748B" strokeWidth="2" />
        </g>
      );
    case 'bluetooth_earpiece':
      return (
        <rect x="172" y="114" width="6" height="13" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
      );
    case 'velvet_choker':
      return (
        <rect x="114" y="164" width="32" height="5" rx="2" fill="#0F172A" stroke="#F472B6" strokeWidth="1" />
      );
    case 'director_scarf':
      return (
        <path d="M92 172 Q130 202 168 172 L154 248 L128 232 Z" fill="#312E81" stroke="#6366F1" strokeWidth="1.5" />
      );
    case 'flower_sprig':
      return (
        <g transform="translate(88, 224)">
          <line x1="0" y1="0" x2="4" y2="18" stroke="#16A34A" strokeWidth="2" />
          <circle cx="0" cy="-2" r="5" fill="#F43F5E" />
          <circle cx="0" cy="-2" r="2" fill="#FDE047" />
        </g>
      );
    case 'chess_pin':
      return (
        <circle cx="154" cy="214" r="6" fill="#1C1917" stroke="#FBBF24" strokeWidth="1.8" />
      );
    case 'none':
    default:
      return null;
  }
}

export default function CuratedCharacterRig({ spec, expression = 'neutral', isTalking = false, className = '' }) {
  if (!spec) return null;

  const uid = `curated_${spec.id}`;
  const isFeminine = spec.genderStyle === 'feminine';

  const defs = (
    <>
      <linearGradient id={`${uid}_skin`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={spec.skinTone || '#F8D4B4'} />
        <stop offset="100%" stopColor={spec.skinShadow || '#E3B087'} />
      </linearGradient>
    </>
  );

  const backLayers = (
    <g id={`${uid}-back`}>
      {renderHairBack(spec.hairStyle, spec.hairColor, spec.hairHighlight)}
    </g>
  );

  const body = (
    <g id={`${uid}-body`}>
      {renderOutfit(spec.outfitStyle, spec.primaryColor, spec.secondaryColor, spec.accentColor)}
    </g>
  );

  const head = (
    <g id={`${uid}-head`}>
      <path d={getFacePath(spec.faceShape)} fill={`url(#${uid}_skin)`} />
      <ellipse cx="85" cy="120" rx="5.8" ry="8.8" fill={`url(#${uid}_skin)`} />
      <ellipse cx="175" cy="120" rx="5.8" ry="8.8" fill={`url(#${uid}_skin)`} />
    </g>
  );

  const features = (
    <g id={`${uid}-features`}>
      {spec.freckles && (
        <g fill="#B45309" opacity="0.45">
          <circle cx="101" cy="129" r="1.2" />
          <circle cx="105" cy="131" r="1.1" />
          <circle cx="98" cy="132" r="1.1" />
          <circle cx="159" cy="129" r="1.2" />
          <circle cx="155" cy="131" r="1.1" />
          <circle cx="162" cy="132" r="1.1" />
        </g>
      )}
      {spec.ageLines === 'subtle' && (
        <g stroke="rgba(120, 53, 15, 0.25)" strokeWidth="1.2" fill="none" strokeLinecap="round">
          <path d="M110 137 Q105 144 108 150" />
          <path d="M150 137 Q155 144 152 150" />
        </g>
      )}
      {spec.ageLines === 'elder' && (
        <g stroke="rgba(120, 53, 15, 0.34)" strokeWidth="1.4" fill="none" strokeLinecap="round">
          <path d="M112 91 Q130 89 148 91" />
          <path d="M108 135 Q102 145 107 153" />
          <path d="M152 135 Q158 145 153 153" />
        </g>
      )}
      {renderFacialHair(spec.facialHair, spec.hairColor)}
    </g>
  );

  const hair = (
    <g id={`${uid}-hair`}>
      {renderHairFront(spec.hairStyle, spec.hairColor, spec.hairHighlight)}
      {renderHeadwear(spec.headwear, spec.primaryColor, spec.accentColor)}
    </g>
  );

  const frontLayers = (
    <g id={`${uid}-front`}>
      {renderEyewear(spec.eyewear)}
      {renderSignatureProp(spec.signatureProp, spec.accentColor)}
    </g>
  );

  return (
    <CharacterBase
      characterId={spec.id}
      expression={expression}
      isTalking={isTalking}
      className={className}
      defs={defs}
      backLayers={backLayers}
      body={body}
      head={head}
      features={features}
      hair={hair}
      frontLayers={frontLayers}
      skinNeckColor={spec.skinShadow || '#E3B087'}
      eyeColor={spec.eyeColor || '#1E293B'}
      browColor={spec.hairColor || '#1E293B'}
      lipColor={isFeminine ? '#9F1239' : '#7C2D12'}
      blushColor={spec.cheekBlush || 'rgba(244, 63, 94, 0.22)'}
      hasBlush={true}
      hasEyelashes={isFeminine}
    />
  );
}
