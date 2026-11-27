/**
 * Tactile Ingredient Button Card (Cross-Device Touch Friendly min-h-[44px] / lg:min-h-[42px])
 * Zero 300ms tap delay (`touch-manipulation`), crisp border-control rim, color swatch dot & checkmark.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { INGREDIENT_COLORS } from '../../data/theme';

export default function IngredientButton({
  id,
  nameFa,
  selected = false,
  disabled = false,
  onClick,
  className = ''
}) {
  const swatchColor = INGREDIENT_COLORS[id] || '#F59E0B';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { y: -1 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      className={`min-h-[44px] lg:min-h-[42px] w-full px-1.5 sm:px-2 py-1 rounded-xl flex items-center justify-center gap-1 text-[11px] sm:text-xs font-bold text-center leading-tight transition-all cursor-pointer select-none touch-manipulation ${
        selected
          ? 'border-2 border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)] shadow-sm'
          : 'border-[1.5px] border-[var(--border-control)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]'
      } ${disabled ? 'opacity-45 cursor-not-allowed pointer-events-none' : ''} ${className}`}
    >
      <span
        className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/25 shadow-sm"
        style={{ backgroundColor: swatchColor }}
      />
      <span className="leading-snug">{nameFa}</span>
      {selected && <Check className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />}
    </motion.button>
  );
}
