/**
 * Full-Width Physical Wooden Countertop Slab (z-25, h-[38px])
 * Grounded edge-to-edge cafe counter with top oak bevel, subtle wood grain, and equipment shadows.
 */

import React from 'react';

export default function CounterLayer({ className = '' }) {
  return (
    <div
      className={`absolute bottom-0 inset-x-0 h-[38px] z-[25] pointer-events-none select-none overflow-hidden ${className}`}
    >
      {/* Top Edge Oak Highlight Bevel */}
      <div
        className="w-full h-[10px] border-t-2 border-amber-200/30"
        style={{
          background: 'linear-gradient(180deg, #6B3F24 0%, #4E2B17 100%)',
          boxShadow: 'inset 0 2px 4px rgba(255, 214, 153, 0.14)'
        }}
      />

      {/* Counter Front Apron & Wood Grain Texture */}
      <div
        className="w-full h-[28px] relative border-t border-[#261308]"
        style={{
          background: 'linear-gradient(180deg, #3D2111 0%, #26140A 65%, #1A0D06 100%)'
        }}
      >
        <svg className="w-full h-full opacity-25" preserveAspectRatio="none" viewBox="0 0 800 28" aria-hidden="true">
          <line x1="40" y1="8" x2="260" y2="8" stroke="#D97706" strokeWidth="1.2" />
          <line x1="330" y1="17" x2="610" y2="17" stroke="#D97706" strokeWidth="1" />
          <line x1="650" y1="10" x2="775" y2="10" stroke="#D97706" strokeWidth="1.2" />
        </svg>

        {/* Grounded Contact Shadow Anchors under Zones A, B, and D */}
        <div className="hidden sm:block absolute top-0 right-[3%] w-[14%] h-1.5 bg-black/45 blur-[2px] rounded-full" />
        <div className="absolute top-0 right-[25%] w-[14%] h-1.5 bg-black/40 blur-[2px] rounded-full" />
        <div className="hidden sm:block absolute top-0 left-[3%] w-[14%] h-1.5 bg-black/45 blur-[2px] rounded-full" />
      </div>
    </div>
  );
}
