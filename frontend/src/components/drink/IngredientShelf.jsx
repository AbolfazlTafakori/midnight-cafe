/**
 * Responsive 3-Tray Ingredient Shelf (Mobile 2-col -> Tablet 3/4-col -> Desktop 5/4x2/5)
 * Dynamically pulls 100% of labels from backend `/api/profile` ingredients.
 */

import React from 'react';
import IngredientButton from './IngredientButton';
import { getShelfBases, getShelfAddIns, getShelfToppings } from '../../data/ingredientsData';
import { toPersianDigits } from '../../utils/format';

export default function IngredientShelf({
  ingredients = {},
  selectedBase,
  selectedAddIns = [],
  selectedTopping,
  onSelectBase,
  onToggleAddIn,
  onToggleTopping,
  disabled = false
}) {
  const bases = getShelfBases(ingredients);
  const addIns = getShelfAddIns(ingredients);
  const toppings = getShelfToppings(ingredients);

  return (
    <div className="w-full flex flex-col gap-2.5 sm:gap-3">
      {/* Row 1: 6 Liquid Bases */}
      <section className="rounded-xl border border-[var(--border-soft)] bg-[var(--surface-elevated)]/75 p-2 sm:p-2.5">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-xs font-extrabold text-[var(--text-primary)]">
            ۱. پایه نوشیدنی
          </span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border-soft)] text-[var(--text-muted)]">
            انتخاب ۱ پایه
          </span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-2">
          {bases.map((item) => (
            <IngredientButton
              key={item.id}
              id={item.id}
              nameFa={item.nameFa}
              selected={selectedBase === item.id}
              disabled={disabled}
              onClick={() => onSelectBase(item.id)}
            />
          ))}
        </div>
      </section>

      {/* Row 2: 10 Add-ins */}
      <section className="rounded-xl border border-[var(--border-soft)] bg-[var(--surface-elevated)]/75 p-2 sm:p-2.5">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-xs font-extrabold text-[var(--text-primary)]">
            ۲. افزودنی‌ها
          </span>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
              selectedAddIns.length === 2
                ? 'bg-[var(--accent-soft)] border-[var(--border-active)]/40 text-[var(--accent-strong)]'
                : 'bg-[var(--surface)] border-[var(--border-soft)] text-[var(--text-muted)]'
            }`}
          >
            {toPersianDigits(selectedAddIns.length)} از ۲
          </span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
          {addIns.map((item) => {
            const isSelected = selectedAddIns.includes(item.id);
            const atLimit = !isSelected && selectedAddIns.length >= 2;
            return (
              <IngredientButton
                key={item.id}
                id={item.id}
                nameFa={item.nameFa}
                selected={isSelected}
                disabled={disabled || atLimit}
                onClick={() => onToggleAddIn(item.id)}
              />
            );
          })}
        </div>
      </section>

      {/* Row 3: 6 Final Toppings */}
      <section className="rounded-xl border border-[var(--border-soft)] bg-[var(--surface-elevated)]/75 p-2 sm:p-2.5">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-xs font-extrabold text-[var(--text-primary)]">
            ۳. رویه و تزئین
          </span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border-soft)] text-[var(--text-muted)]">
            اختیاری
          </span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-2">
          {toppings.map((item) => (
            <IngredientButton
              key={item.id}
              id={item.id}
              nameFa={item.nameFa}
              selected={selectedTopping === item.id}
              disabled={disabled}
              onClick={() => onToggleTopping(item.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
