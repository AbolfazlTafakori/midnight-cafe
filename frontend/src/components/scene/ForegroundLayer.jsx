/**
 * Foreground Layer (2.5D Depth Framing & Vignette for Midnight Cafe)
 */

import React from 'react';

export default function ForegroundLayer({ className = '' }) {
  return (
    <div className={`absolute inset-0 pointer-events-none select-none z-30 overflow-hidden ${className}`}>
      {/* 1. Subtle Radial Edge Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.45)_100%)]" />

      {/* 2. Dark Silhouetted Bottom Counter Lip */}
      <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-black/60 to-transparent" />

      {/* 3. Top Corner Foliage Silhouette */}
      <svg className="absolute -top-2 -left-2 w-28 h-28 opacity-40" viewBox="0 0 100 100">
        <path d="M0 0 Q40 10 50 35 Q30 50 10 35 Z" fill="#020617" />
        <path d="M0 15 Q30 25 35 60 Q15 65 0 50 Z" fill="#020617" />
        <path d="M15 0 Q50 20 70 25 Q60 45 40 30 Z" fill="#020617" />
      </svg>
    </div>
  );
}
