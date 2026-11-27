/**
 * Kiosk Countertop & Floating Back-Bar Wall Shelf Equipment Layer (V5 Architectural Scale)
 * Strict non-overlapping lanes:
 * - Upper-Right Wall Shelf (`wall_right`, top-[24%]..46%, right 1%..18%): Matcha Whisk (`w-[115px] lg:w-[130px]`) or Spice Jars
 * - Lower-Right Countertop (`Zone A`, bottom-[34px], right 1%..18.5%): Espresso Pro (`w-[125px] lg:w-[165px]`) or Starter Brewer
 * - Upper-Left Wall Shelf (`wall_left`, top-[24%]..46%, left 1%..18%): Crystal Ice Maker (`w-[110px] lg:w-[125px]`) & Persian Samovar
 * - Lower-Left Countertop (`Zone D`, bottom-[34px], left 1%..18.5%): Cozy Jazz Gramophone (`w-[120px] lg:w-[155px]`) or Coasters/Jars
 */

import React from 'react';
import {
  EspressoProProp,
  MatchaWhiskProp,
  CozyJazzProp,
  CrystalIceMakerProp,
  PersianSamovarProp
} from './props';

function WoodenWallShelfPlank() {
  return (
    <div className="w-full flex flex-col items-center pointer-events-none">
      <div
        className="w-full h-2.5 rounded-sm border border-[#1B0D05] shadow-md"
        style={{ background: 'linear-gradient(180deg, #5B311B 0%, #3B1E0F 100%)' }}
      />
      <div className="w-[76%] flex items-start justify-between">
        <div className="w-2 h-3 bg-[#78350F] border-x border-b border-[#1E0E06] rounded-b-sm" />
        <div className="w-2 h-3 bg-[#78350F] border-x border-b border-[#1E0E06] rounded-b-sm" />
      </div>
    </div>
  );
}

export function RightEquipmentLane({ upgrades = [] }) {
  const hasEspresso = upgrades.includes('espresso_pro');
  const hasMatchaWhisk = upgrades.includes('matcha_whisk');

  return (
    <>
      {/* Upper-Right Floating Wooden Wall Shelf (`wall_right`) */}
      <div className="hidden md:flex absolute md:right-[1%] md:w-[15%] lg:right-[1.2%] lg:w-[17.5%] top-[19%] lg:top-[21%] z-20 flex-col items-center pointer-events-none select-none">
        <div className="w-full max-w-[155px] flex flex-col items-center">
          <div className="w-full flex items-end justify-center min-h-[62px] lg:min-h-[78px] px-1">
            {hasMatchaWhisk ? (
              <div className="w-[100px] lg:w-[130px] flex flex-col items-center -mb-1">
                <MatchaWhiskProp compact className="w-full h-auto drop-shadow-md relative z-10" />
                <span aria-hidden="true" className="w-[82%] h-1.5 -mt-1 rounded-full bg-black/35 blur-[3px]" />
              </div>
            ) : (
              <svg viewBox="0 0 110 54" className="w-[86px] lg:w-[106px] h-auto -mb-0.5 drop-shadow-sm opacity-85" aria-hidden="true">
                {/* Warm Artisan Ceramic Spice Jars on Starter Shelf */}
                <rect x="14" y="18" width="22" height="32" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="1.4" />
                <rect x="16" y="13" width="18" height="6" rx="2" fill="#D97706" />
                <rect x="44" y="12" width="24" height="38" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="1.4" />
                <rect x="46" y="7" width="20" height="6" rx="2" fill="#94A3B8" />
                <rect x="76" y="22" width="20" height="28" rx="4" fill="#78350F" stroke="#451A03" strokeWidth="1.4" />
                <rect x="78" y="17" width="16" height="6" rx="2" fill="#D97706" />
              </svg>
            )}
          </div>
          <WoodenWallShelfPlank />
        </div>
      </div>

      {/* Lower-Right Main Countertop Equipment (`Zone A`) */}
      <div className="hidden md:flex absolute md:right-[1%] md:w-[15%] lg:right-[1.2%] lg:w-[17.5%] bottom-[34px] z-20 items-end justify-center pointer-events-none select-none">
        {!hasEspresso ? (
          <div className="w-[105px] lg:w-[132px] flex flex-col items-center">
            <svg viewBox="0 0 110 105" className="w-full h-auto drop-shadow-md relative z-10" aria-hidden="true">
              <rect x="6" y="12" width="54" height="86" rx="6" fill="#1C1917" stroke="#44403C" strokeWidth="2" />
              <rect x="11" y="17" width="44" height="15" rx="2.5" fill="#292524" />
              <circle cx="46" cy="24" r="2.8" fill="#EF4444" />
              <path d="M16 60 L50 60 L54 90 Q33 94 12 90 Z" fill="rgba(226,232,240,0.22)" stroke="#94A3B8" strokeWidth="1.5" />
              <path d="M14 75 L52 75 L54 90 Q33 94 12 90 Z" fill="#451A03" opacity="0.92" />
              <path d="M68 96 L100 96 L94 64 L74 64 Z" fill="#27272A" stroke="#52525B" strokeWidth="1.5" />
              <path d="M97 86 Q110 74 106 60" fill="none" stroke="#52525B" strokeWidth="3" strokeLinecap="round" />
              <rect x="76" y="59" width="16" height="5" rx="2" fill="#18181B" />
            </svg>
            <span aria-hidden="true" className="w-[84%] h-2 -mt-1.5 rounded-full bg-black/35 blur-[4px]" />
          </div>
        ) : (
          <div className="w-[124px] md:w-[136px] lg:w-[165px] max-h-[145px] flex flex-col items-center">
            <EspressoProProp compact className="w-full h-auto max-h-[140px] drop-shadow-lg relative z-10" />
            <span aria-hidden="true" className="w-[86%] h-2.5 -mt-1.5 rounded-full bg-black/40 blur-[4px]" />
          </div>
        )}
      </div>
    </>
  );
}

export function LeftEquipmentLane({ upgrades = [] }) {
  const hasJazz = upgrades.includes('cozy_jazz');
  const hasIceMaker = upgrades.includes('crystal_ice_maker');
  const hasSamovar = upgrades.includes('persian_samovar');

  return (
    <>
      {/* Upper-Left Floating Wooden Wall Shelf (`wall_left`: Crystal Ice Maker & Persian Samovar) */}
      <div className="hidden md:flex absolute md:left-[1%] md:w-[15%] lg:left-[1.2%] lg:w-[17.5%] top-[19%] lg:top-[21%] z-20 flex-col items-center pointer-events-none select-none">
        <div className="w-full max-w-[160px] flex flex-col items-center">
          <div className="w-full flex items-end justify-center gap-1.5 min-h-[62px] lg:min-h-[82px] px-1">
            {hasSamovar && (
              <div className={`${hasIceMaker ? 'w-[48%] max-w-[78px]' : 'w-[86px] lg:w-[106px]'} flex flex-col items-center -mb-1`}>
                <PersianSamovarProp compact className="w-full h-auto drop-shadow-md relative z-10" />
                <span aria-hidden="true" className="w-[78%] h-1.5 -mt-1 rounded-full bg-black/35 blur-[3px]" />
              </div>
            )}

            {hasIceMaker && (
              <div className={`${hasSamovar ? 'w-[48%] max-w-[76px]' : 'w-[96px] lg:w-[125px]'} flex flex-col items-center -mb-1`}>
                <CrystalIceMakerProp compact className="w-full h-auto drop-shadow-md relative z-10" />
                <span aria-hidden="true" className="w-[78%] h-1.5 -mt-1 rounded-full bg-black/35 blur-[3px]" />
              </div>
            )}

            {!hasSamovar && !hasIceMaker && (
              <svg viewBox="0 0 110 54" className="w-[86px] lg:w-[106px] h-auto -mb-0.5 drop-shadow-sm opacity-85" aria-hidden="true">
                {/* Starter Bean Tin & Inverted Cups on Left Shelf */}
                <rect x="16" y="14" width="28" height="36" rx="4" fill="#292524" stroke="#57534E" strokeWidth="1.4" />
                <rect x="18" y="22" width="24" height="12" rx="2" fill="#D97706" opacity="0.85" />
                <path d="M56 50 L60 28 L78 28 L82 50 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
                <path d="M84 50 L87 34 L101 34 L104 50 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />
              </svg>
            )}
          </div>
          <WoodenWallShelfPlank />
        </div>
      </div>

      {/* Lower-Left Main Countertop Equipment (`Zone D`: Cozy Jazz Gramophone) */}
      <div className="hidden md:flex absolute md:left-[1%] md:w-[15%] lg:left-[1.2%] lg:w-[17.5%] bottom-[34px] z-20 items-end justify-center pointer-events-none select-none">
        {!hasJazz ? (
          <div className="w-[104px] lg:w-[130px] flex flex-col items-center">
            <svg viewBox="0 0 110 92" className="w-full h-auto drop-shadow-md relative z-10" aria-hidden="true">
              <rect x="12" y="76" width="32" height="6" rx="2" fill="#B45309" />
              <rect x="13" y="70" width="32" height="6" rx="2" fill="#D97706" />
              <rect x="12" y="64" width="32" height="6" rx="2" fill="#B45309" />
              <rect x="54" y="42" width="36" height="40" rx="5" fill="rgba(226,232,240,0.22)" stroke="#94A3B8" strokeWidth="1.6" />
              <rect x="57" y="56" width="30" height="23" rx="3" fill="#451A03" opacity="0.9" />
              <rect x="52" y="36" width="40" height="7" rx="2" fill="#92400E" />
            </svg>
            <span aria-hidden="true" className="w-[82%] h-2 -mt-1.5 rounded-full bg-black/35 blur-[4px]" />
          </div>
        ) : (
          <div className="w-[118px] md:w-[132px] lg:w-[155px] max-h-[145px] flex flex-col items-center">
            <CozyJazzProp compact className="w-full h-auto max-h-[140px] drop-shadow-lg relative z-10" />
            <span aria-hidden="true" className="w-[86%] h-2.5 -mt-1.5 rounded-full bg-black/40 blur-[4px]" />
          </div>
        )}
      </div>
    </>
  );
}

const DecorLayer = React.memo(function DecorLayer({ upgrades = [] }) {
  return (
    <>
      <RightEquipmentLane upgrades={upgrades} />
      <LeftEquipmentLane upgrades={upgrades} />
    </>
  );
});

export default DecorLayer;
