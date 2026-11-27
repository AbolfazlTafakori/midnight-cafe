/**
 * Handcrafted Vector Props for all 4 Welcome Gifts — Midnight Cafe V6.0
 * Zero emojis, zero external bitmaps; studio-crafted warm layered SVGs.
 */

import React from 'react';

export function HandwrittenCardIcon({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gift_card_kraft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5DEB3" />
          <stop offset="100%" stopColor="#D2A679" />
        </linearGradient>
        <linearGradient id="gift_wax" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E11D48" />
          <stop offset="100%" stopColor="#9F1239" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="32" cy="56" rx="22" ry="4" fill="rgba(0,0,0,0.22)" />
      {/* Card Paper */}
      <rect x="8" y="12" width="48" height="38" rx="6" fill="url(#gift_card_kraft)" stroke="#854D0E" strokeWidth="2" />
      <rect x="12" y="16" width="40" height="30" rx="3.5" fill="none" stroke="rgba(133, 77, 14, 0.35)" strokeWidth="1" strokeDasharray="3 2" />
      {/* Envelope Flap Hint */}
      <path d="M10 15 L32 30 L54 15" stroke="#92400E" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.55" />
      {/* Handwritten Ink Lines */}
      <path d="M16 32 Q22 30 28 32 T40 31" stroke="#57534E" strokeWidth="1.7" strokeLinecap="round" fill="none" />
      <path d="M18 39 Q26 37 34 39 T46 38" stroke="#57534E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {/* Wax Seal Stamp */}
      <circle cx="44" cy="24" r="7" fill="url(#gift_wax)" stroke="#881337" strokeWidth="1.4" />
      <path d="M44 21.5 C42.8 20.5, 41 21.5, 41 23 C41 25, 44 27, 44 27 C44 27, 47 25, 47 23 C47 21.5, 45.2 20.5, 44 21.5 Z" fill="#FFE4E6" />
    </svg>
  );
}

export function CinnamonCookieIcon({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="gift_cookie_dough" cx="42%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="65%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="20" ry="4" fill="rgba(0,0,0,0.22)" />
      {/* Steam wisps */}
      <path d="M24 14 Q21 9 25 5" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
      <path d="M38 12 Q41 7 37 4" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
      {/* Artisanal Cookie Body */}
      <circle cx="32" cy="36" r="19" fill="url(#gift_cookie_dough)" stroke="#78350F" strokeWidth="2" />
      {/* Sugar Glaze Swirl */}
      <path d="M20 32 Q28 24 36 33 T44 38" fill="none" stroke="#FEF3C7" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
      <path d="M22 42 Q32 36 41 44" fill="none" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" opacity="0.82" />
      {/* Cinnamon & Chocolate Chips */}
      <circle cx="24" cy="28" r="2.2" fill="#451A03" />
      <circle cx="39" cy="27" r="2.5" fill="#451A03" />
      <circle cx="32" cy="38" r="2.3" fill="#451A03" />
      <circle cx="23" cy="41" r="2" fill="#7C2D12" />
      <circle cx="40" cy="43" r="2.2" fill="#451A03" />
    </svg>
  );
}

export function SaffronNabatIcon({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gift_nabat_amber" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="20" ry="4" fill="rgba(0,0,0,0.22)" />
      {/* Wooden Stick */}
      <rect x="29.5" y="14" width="5" height="39" rx="2.5" fill="#D6B289" stroke="#78350F" strokeWidth="1.4" transform="rotate(-18 32 34)" />
      {/* Translucent Saffron Rock Candy Crystals */}
      <g transform="rotate(-18 32 32)">
        <polygon points="24,14 32,8 40,15 39,27 25,27" fill="url(#gift_nabat_amber)" stroke="#92400E" strokeWidth="1.5" />
        <polygon points="22,22 33,19 42,24 38,34 25,33" fill="url(#gift_nabat_amber)" stroke="#92400E" strokeWidth="1.4" opacity="0.94" />
        <polygon points="26,28 36,27 41,37 31,41 24,35" fill="#FBBF24" stroke="#B45309" strokeWidth="1.3" opacity="0.92" />
        {/* Crystal Specular Facets */}
        <line x1="29" y1="12" x2="34" y2="21" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <line x1="27" y1="24" x2="31" y2="32" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
      </g>
      {/* Green Cardamom Pod Detail */}
      <g transform="translate(45, 45) rotate(-25)">
        <ellipse cx="0" cy="0" rx="7" ry="4" fill="#65A30D" stroke="#365314" strokeWidth="1.4" />
        <line x1="-5" y1="0" x2="5" y2="0" stroke="#ECFCCB" strokeWidth="1" opacity="0.65" />
      </g>
    </svg>
  );
}

export function LoyaltyCardIcon({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gift_loyalty_bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="22" ry="4" fill="rgba(0,0,0,0.22)" />
      {/* Card Body */}
      <rect x="7" y="14" width="50" height="36" rx="7" fill="url(#gift_loyalty_bg)" stroke="#F59E0B" strokeWidth="2" />
      <rect x="11" y="18" width="42" height="28" rx="4" fill="none" stroke="rgba(251, 191, 36, 0.35)" strokeWidth="1" strokeDasharray="3 2" />
      {/* Title Line */}
      <line x1="16" y1="24" x2="36" y2="24" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
      {/* Stamp Circles Row */}
      <circle cx="20" cy="36" r="5" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.4" />
      {/* Mini coffee bean on first glowing free stamp */}
      <ellipse cx="20" cy="36" rx="2.3" ry="3.2" fill="#451A03" transform="rotate(20 20 36)" />
      <circle cx="32" cy="36" r="4.5" fill="rgba(255,255,255,0.08)" stroke="#64748B" strokeWidth="1.4" />
      <circle cx="44" cy="36" r="4.5" fill="rgba(255,255,255,0.08)" stroke="#64748B" strokeWidth="1.4" />
      {/* Gold corner star */}
      <circle cx="46" cy="24" r="2.5" fill="#38BDF8" />
    </svg>
  );
}

export const WELCOME_GIFT_ICONS = {
  handwritten_card: HandwrittenCardIcon,
  cinnamon_cookie: CinnamonCookieIcon,
  saffron_nabat: SaffronNabatIcon,
  loyalty_card: LoyaltyCardIcon
};

export default function WelcomeGiftIcon({ giftId, size = 34, className = '' }) {
  const IconComp = WELCOME_GIFT_ICONS[giftId] || HandwrittenCardIcon;
  return <IconComp size={size} className={className} />;
}
