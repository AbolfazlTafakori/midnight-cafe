/**
 * Stat Counter Pill for Midnight Cafe HUD & Lobby
 */

import React from 'react';
import { toPersianDigits } from '../../utils/format';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';

export default function StatPill({
  icon: Icon,
  label = '',
  value = 0,
  suffix = '',
  animate = true,
  variant = 'default', // 'default' | 'gold' | 'success' | 'danger'
  className = ''
}) {
  const numericVal = typeof value === 'number'
    ? value
    : parseFloat(String(value).replace(/[^0-9.-]/g, '')) || 0;

  const animatedVal = useAnimatedNumber(numericVal);
  const displayVal = animate ? animatedVal : numericVal;

  const variantClasses = {
    default: 'text-[var(--text-primary)]',
    gold: 'text-amber-700 dark:text-amber-400 bg-amber-500/10 border-amber-500/35',
    success: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/35',
    danger: 'text-rose-700 dark:text-rose-400 bg-rose-500/10 border-rose-500/35'
  }[variant] || '';

  return (
    <div className={`ui-stat h-9 px-3 text-xs md:text-sm ${variantClasses} ${className}`}>
      {Icon && <Icon className="w-4 h-4 shrink-0" />}
      {label && <span className="text-[var(--text-muted)] text-xs font-semibold">{label}:</span>}
      <span className="font-extrabold tracking-wide tabular-nums">
        {toPersianDigits(displayVal)}{suffix}
      </span>
    </div>
  );
}
