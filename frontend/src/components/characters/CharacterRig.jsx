/**
 * CharacterRig Dispatcher — Midnight Cafe V5.5 (50 Art-Directed Characters)
 * Strictly routes:
 *  - 15 returning regulars -> Dedicated handcrafted JSX rig components (`rigs/*Rig.jsx`)
 *  - 35 new residents -> Explicit static visual specs rendered by `CuratedCharacterRig.jsx`
 * ZERO procedural guessing or random generation.
 */

import React from 'react';
import ArashRig from './rigs/ArashRig';
import FarhadRig from './rigs/FarhadRig';
import GoliRig from './rigs/GoliRig';
import ZippoRig from './rigs/ZippoRig';
import TaraRig from './rigs/TaraRig';
import NimaRig from './rigs/NimaRig';
import SaraRig from './rigs/SaraRig';
import KamranRig from './rigs/KamranRig';
import ParisaRig from './rigs/ParisaRig';
import BehzadRig from './rigs/BehzadRig';
import RoyaRig from './rigs/RoyaRig';
import SinaRig from './rigs/SinaRig';
import MahsaRig from './rigs/MahsaRig';
import DariushRig from './rigs/DariushRig';
import LeilaRig from './rigs/LeilaRig';
import CuratedCharacterRig from './CuratedCharacterRig';
import { CURATED_VISUAL_SPECS } from './characterVisualSpecs';

export const RIG_MAP = {
  arash: ArashRig,
  farhad: FarhadRig,
  goli: GoliRig,
  zippo: ZippoRig,
  zipo: ZippoRig,
  tara: TaraRig,
  nima: NimaRig,
  sara: SaraRig,
  kamran: KamranRig,
  parisa: ParisaRig,
  behzad: BehzadRig,
  roya: RoyaRig,
  sina: SinaRig,
  mahsa: MahsaRig,
  dariush: DariushRig,
  leila: LeilaRig
};

export { CURATED_VISUAL_SPECS };

const CharacterRig = React.memo(function CharacterRig({
  characterId,
  expression,
  mood,
  isTalking = false,
  className = ''
}) {
  const normId = (characterId || '').toLowerCase().trim();
  const activeExpression = expression || mood || 'neutral';

  const BespokeRigComponent = RIG_MAP[normId];
  if (BespokeRigComponent) {
    return (
      <BespokeRigComponent
        expression={activeExpression}
        isTalking={isTalking}
        className={className}
      />
    );
  }

  const curatedSpec = CURATED_VISUAL_SPECS[normId];
  if (curatedSpec) {
    return (
      <CuratedCharacterRig
        spec={curatedSpec}
        expression={activeExpression}
        isTalking={isTalking}
        className={className}
      />
    );
  }

  if (typeof console !== 'undefined') {
    console.warn(`[CharacterRig] Unregistered characterId "${characterId}" — zero random fallback.`);
  }
  return null;
});

export default CharacterRig;
