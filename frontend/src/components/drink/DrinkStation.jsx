/**
 * DrinkStation — Responsive Mobile Horizontal Brew Bar + Tablet/Desktop Studio Workbench
 * - Mobile (< 768px): Compact Horizontal Brew Bar (Live Cup under nozzle + Primary Serve/Reset/Codex) + Touch Trays
 * - Tablet (md: 768px-1023px): 2-Column Balanced Grid (md:col-span-5 Brew Pad + md:col-span-7 Trays)
 * - Desktop (lg: 1024px+): Studio 2-Column Grid (lg:col-span-4 Brew Pad + lg:col-span-8 Trays)
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Trash2, BookOpen, Sparkles, Flame, Snowflake } from 'lucide-react';
import Cup from './Cup';
import IngredientShelf from './IngredientShelf';
import PrimaryButton from '../ui/PrimaryButton';
import GhostButton from '../ui/GhostButton';

function matchPreviewRecipe(recipes, base, addIns, topping) {
  if (!base || !recipes) return null;
  const sortedAddIns = [...(addIns || [])].sort();
  for (const recipe of Object.values(recipes)) {
    if (recipe.base !== base) continue;
    if ((recipe.topping || null) !== (topping || null)) continue;
    const targetAddIns = [...(recipe.addIns || [])].sort();
    if (
      targetAddIns.length === sortedAddIns.length &&
      targetAddIns.every((val, idx) => val === sortedAddIns[idx])
    ) {
      return recipe;
    }
  }
  return null;
}

export default function DrinkStation({
  selectedBase,
  selectedAddIns = [],
  selectedTopping = null,
  hasGoldenCup = false,
  isServing = false,
  disabled = false,
  pourStream = null,
  ingredients = {},
  recipes = {},
  dailySpecial = null,
  onSelectBase,
  onToggleAddIn,
  onToggleTopping,
  onReset,
  onServe,
  onOpenCodex
}) {
  const matchedRecipe = matchPreviewRecipe(recipes, selectedBase, selectedAddIns, selectedTopping);
  const hasAnythingInCup = Boolean(selectedBase || selectedAddIns.length > 0 || selectedTopping);
  const isColdDrink = selectedAddIns.includes('ice') || matchedRecipe?.temperature === 'cold';

  const badgeText = !selectedBase
    ? 'فنجان خالی'
    : matchedRecipe
      ? matchedRecipe.nameFa
      : 'ترکیب آزاد';

  return (
    <div className="flex flex-col md:grid md:grid-cols-12 gap-3 lg:gap-4 mt-2.5 sm:mt-3">
      {/* ====================================================================
          MOBILE COMPACT HORIZONTAL BREW BAR (< 768px)
         ==================================================================== */}
      <div className="md:hidden ui-card p-3 flex items-center gap-3">
        {/* Right Side: Live Animated Cup under Compact Brew Nozzle */}
        <div className="w-[110px] h-[120px] ui-panel-inner rounded-xl relative overflow-hidden flex flex-col items-center justify-between pt-0 pb-1.5 px-1.5 shrink-0">
          {/* Compact Top Nozzle */}
          <div className="relative z-20 flex flex-col items-center pointer-events-none">
            <div className="w-16 h-4 rounded-b-lg bg-gradient-to-b from-slate-600 to-slate-800 border-x border-b border-slate-500/60 flex items-center justify-end px-2">
              <span className={`w-1.5 h-1.5 rounded-full ${pourStream ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            </div>
            <div className="flex items-start justify-center gap-2 -mt-0.5">
              <div className="w-1 h-1.5 rounded-b-sm bg-slate-400" />
              <div className="w-1 h-1.5 rounded-b-sm bg-slate-400" />
            </div>
          </div>

          <AnimatePresence>
            {pourStream && (
              <motion.div
                key={pourStream.id}
                initial={{ scaleY: 0, opacity: 0.95 }}
                animate={{ scaleY: 1, opacity: [0.95, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{ backgroundColor: pourStream.color, originY: 0 }}
                className="absolute top-[19px] left-1/2 -translate-x-1/2 w-1.5 h-12 rounded-full pointer-events-none z-10"
              />
            )}
          </AnimatePresence>

          <div className="w-[92px] h-[92px] flex items-end justify-center relative z-10">
            <Cup
              base={selectedBase}
              addIns={selectedAddIns}
              topping={selectedTopping}
              hasGoldenCup={hasGoldenCup}
              isServing={isServing}
              pourSplash={pourStream}
            />
          </div>
        </div>

        {/* Left Side: Status Badge + Primary Serve + Reset & Codex */}
        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-1.5">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border truncate ${
                matchedRecipe
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-[var(--success)]'
                  : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-secondary)]'
              }`}
            >
              {matchedRecipe && <Sparkles size={11} />}
              <span className="truncate">{badgeText}</span>
            </span>

            {selectedBase && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[var(--text-muted)] shrink-0">
                {isColdDrink ? <Snowflake size={11} className="text-[var(--info)]" /> : <Flame size={11} className="text-[var(--accent)]" />}
                <span>{isColdDrink ? 'سرد' : 'داغ'}</span>
              </span>
            )}
          </div>

          <PrimaryButton
            onClick={onServe}
            disabled={disabled || !selectedBase || isServing}
            className="w-full !min-h-[44px] !h-11 !py-0 text-sm font-black"
          >
            <Coffee size={16} />
            <span>{isServing ? 'در حال سرو...' : 'سرو نوشیدنی'}</span>
          </PrimaryButton>

          {/* Daily Special Micro Banner (Mobile) */}
          {dailySpecial && (
            <div className="px-2 py-1 rounded-lg bg-[var(--accent-soft)] border border-amber-500/35 text-[10px] font-extrabold text-[var(--accent-strong)] flex items-center justify-between gap-1 truncate">
              <span className="truncate">پیشنهاد ویژه امشب: {dailySpecial.nameFa}</span>
              <span className="shrink-0">+۳۰٪ سکه</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <GhostButton
              onClick={onReset}
              disabled={disabled || !hasAnythingInCup || isServing}
              className="!min-h-[44px] !h-11 !py-0 !px-2 text-xs font-bold border-[1.5px] border-[var(--border-soft)]"
            >
              <Trash2 size={14} />
              <span>خالی کردن</span>
            </GhostButton>

            <button
              type="button"
              onClick={onOpenCodex}
              className="ui-btn ui-btn-secondary min-h-[44px] h-11 px-2 rounded-xl text-xs font-bold cursor-pointer"
            >
              <BookOpen size={14} />
              <span>دفترچه</span>
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
          TABLET / DESKTOP RIGHT COLUMN (Brew Pad: md:col-span-5 lg:col-span-4)
         ==================================================================== */}
      <div className="hidden md:flex md:col-span-5 lg:col-span-4 ui-card p-3.5 lg:p-4 flex-col justify-between">
        {/* Compact Header */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b ui-divider">
          <span className="text-sm font-black text-[var(--text-primary)]">
            سکوی آماده‌سازی
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border truncate max-w-[175px] ${
              matchedRecipe
                ? 'bg-emerald-500/15 border-emerald-500/40 text-[var(--success)]'
                : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-muted)]'
            }`}
          >
            {matchedRecipe && <Sparkles size={11} className="shrink-0" />}
            <span className="truncate">
              {matchedRecipe ? `${badgeText} • ${isColdDrink ? 'سرد' : 'داغ'}` : badgeText}
            </span>
          </span>
        </div>

        {/* Daily Special Signature Drink Highlight */}
        {dailySpecial && (
          <div className="mt-2 px-2.5 py-1.5 rounded-xl bg-[var(--accent-soft)] border border-amber-500/35 flex items-center justify-between gap-2 text-[11px] font-extrabold text-[var(--accent-strong)]">
            <span className="inline-flex items-center gap-1 truncate">
              <Sparkles size={12} className="shrink-0" />
              <span className="truncate">پیشنهاد ویژه امشب: {dailySpecial.nameFa}</span>
            </span>
            <span className="shrink-0">+۳۰٪ سکه</span>
          </div>
        )}

        {/* Cohesive Espresso Brew Bay */}
        <div className="my-3 ui-panel-inner rounded-xl relative overflow-hidden flex flex-col items-center justify-between pt-0 pb-2.5 px-4 h-[196px]">
          {/* Flush-Mounted Top Metallic Brew Group Head & Dual Spouts */}
          <div className="relative z-20 flex flex-col items-center pointer-events-none">
            <div className="w-28 h-8 rounded-b-xl bg-gradient-to-b from-slate-600 via-slate-700 to-slate-800 border-x border-b border-slate-500/60 shadow-md flex items-center justify-between px-3">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
              <span className="w-8 h-1 rounded-full bg-slate-400/50" />
              <span
                className={`w-2 h-2 rounded-full transition-all ${
                  pourStream
                    ? 'bg-emerald-400 shadow-[0_0_8px_#34D399]'
                    : 'bg-amber-400 shadow-[0_0_6px_#F59E0B]'
                }`}
              />
            </div>
            <div className="flex items-start justify-center gap-3 -mt-0.5">
              <div className="w-1.5 h-2 rounded-b-sm bg-gradient-to-b from-slate-300 to-slate-500" />
              <div className="w-1.5 h-2 rounded-b-sm bg-gradient-to-b from-slate-300 to-slate-500" />
            </div>
          </div>

          {/* Seamless Pour Stream From Mounted Spouts Onto Liquid Surface */}
          <AnimatePresence>
            {pourStream && (
              <motion.div
                key={pourStream.id}
                initial={{ scaleY: 0, opacity: 0.95 }}
                animate={{ scaleY: 1, opacity: [0.95, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
                style={{ backgroundColor: pourStream.color, originY: 0 }}
                className="absolute top-[38px] left-1/2 -translate-x-1/2 w-2 h-20 rounded-full pointer-events-none z-10 shadow-sm"
              />
            )}
          </AnimatePresence>

          {/* Live 126x126 Cup Grounded Directly Onto Stainless Drip Grate */}
          <div className="relative z-10 w-full flex flex-col items-center justify-end">
            <div className="w-[126px] h-[126px] flex items-end justify-center">
              <Cup
                base={selectedBase}
                addIns={selectedAddIns}
                topping={selectedTopping}
                hasGoldenCup={hasGoldenCup}
                isServing={isServing}
                pourSplash={pourStream}
              />
            </div>
            <div className="w-[86%] h-2.5 -mt-1 rounded-full bg-gradient-to-r from-slate-600 via-slate-400 to-slate-600 border border-slate-700/80 shadow-inner flex items-center justify-around px-3">
              {Array.from({ length: 8 }).map((_, idx) => (
                <span key={idx} className="w-2.5 h-1 rounded-full bg-slate-900/70" />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 12-Col Action Row (Gives Reset roomy horizontal space on 768px Tablet) */}
        <div className="grid grid-cols-12 gap-2 pt-2.5 border-t ui-divider">
          <PrimaryButton
            onClick={onServe}
            disabled={disabled || !selectedBase || isServing}
            title="سرو نوشیدنی (Enter)"
            className="col-span-7 lg:col-span-8 !min-h-[44px] !h-11 !py-0 !px-2 text-xs lg:text-sm font-black whitespace-nowrap"
          >
            <Coffee size={16} className="shrink-0" />
            <span>{isServing ? 'در حال سرو...' : 'سرو نوشیدنی'}</span>
            {!isServing && (
              <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 rounded bg-black/20 text-[9px] font-mono leading-none">
                ↵
              </kbd>
            )}
          </PrimaryButton>

          <GhostButton
            onClick={onReset}
            disabled={disabled || !hasAnythingInCup || isServing}
            title="خالی کردن فنجان (Backspace)"
            className="col-span-5 lg:col-span-4 !min-h-[44px] !h-11 !py-0 !px-2 text-[11px] lg:text-xs font-bold border-[1.5px] border-[var(--border-soft)] whitespace-nowrap"
          >
            <Trash2 size={14} className="shrink-0" />
            <span>خالی کردن</span>
            <kbd className="hidden lg:inline-flex items-center px-1 py-0.5 rounded bg-[var(--surface)] border border-[var(--border-soft)] text-[9px] font-mono leading-none">
              ⌫
            </kbd>
          </GhostButton>
        </div>
      </div>

      {/* ====================================================================
          INGREDIENT TRAYS COLUMN (Mobile Full-Width / Tablet col-7 / Desktop col-8)
         ==================================================================== */}
      <div className="md:col-span-7 lg:col-span-8 ui-card p-3 sm:p-4 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b ui-divider">
          <span className="text-sm font-black text-[var(--text-primary)]">
            قفسه مواد اولیه
          </span>
          <button
            type="button"
            onClick={onOpenCodex}
            title="دفترچه دستورات (C)"
            className="hidden md:inline-flex ui-btn ui-btn-secondary h-8 px-3 rounded-xl text-xs font-bold cursor-pointer"
          >
            <BookOpen size={14} />
            <span>دفترچه دستورات</span>
            <kbd className="hidden lg:inline-flex items-center px-1 py-0.5 rounded bg-[var(--surface)] border border-[var(--border-soft)] text-[9px] font-mono text-[var(--text-muted)] leading-none">
              C
            </kbd>
          </button>
        </div>

        <IngredientShelf
          ingredients={ingredients}
          selectedBase={selectedBase}
          selectedAddIns={selectedAddIns}
          selectedTopping={selectedTopping}
          onSelectBase={onSelectBase}
          onToggleAddIn={onToggleAddIn}
          onToggleTopping={onToggleTopping}
          disabled={disabled || isServing}
        />
      </div>
    </div>
  );
}
