/**
 * RecipeCodex — Complete V5.0 28-Recipe Barista Handbook with Daily Signature Highlight
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Modal from '../ui/Modal';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import { Flame, Snowflake, Coins, Sparkles, Lock } from 'lucide-react';
import { toPersianDigits, formatCoins } from '../../utils/format';
import { getIngredientName } from '../../data/ingredientsData';

export default function RecipeCodex({ isOpen, onClose }) {
  const { recipes, ingredients, activeShift, playerProfile } = useGame();
  const { playClick, playHover } = useSound();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const recipeList = Object.values(recipes || {});
  const unlockedNight = playerProfile?.unlockedNight || 1;
  const dailySpecialId = activeShift?.dailySpecialId || activeShift?.dailySpecial?.id || null;

  const categories = [
    { id: 'all', label: `همه (${toPersianDigits(recipeList.length)})` },
    { id: 'coffee', label: 'اسپرسو و قهوه' },
    { id: 'iranian', label: 'زعفران و اصیل ایرانی' },
    { id: 'tea_herbal', label: 'چای، ماچا و دمنوش' },
    { id: 'cocoa', label: 'شکلاتی' },
    { id: 'cold', label: 'خنک و آیس' }
  ];

  const filteredRecipes = recipeList.filter((r) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'coffee') return r.base === 'espresso';
    if (selectedCategory === 'iranian') {
      return (
        r.base === 'saffron_brew' ||
        r.topping === 'pistachio_crush' ||
        (r.addIns && (r.addIns.includes('cardamom') || r.addIns.includes('rosewater')))
      );
    }
    if (selectedCategory === 'tea_herbal') {
      return r.base === 'tea' || r.base === 'matcha' || r.base === 'hibiscus' || r.base === 'saffron_brew';
    }
    if (selectedCategory === 'cocoa') return r.base === 'cocoa';
    if (selectedCategory === 'cold') return r.temperature === 'cold' || (r.addIns && r.addIns.includes('ice'));
    return true;
  });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="دفترچه جامع دستورات نوشیدنی کافه"
      subtitle={`راهنمای کامل باریستا برای ساخت هر ${toPersianDigits(recipeList.length)} نوشیدنی رسمی کافه نیمه‌شب`}
      maxWidth="max-w-5xl"
    >
      {/* Category Filter Pills — Horizontal Scroll on Mobile */}
      <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar mb-4 pb-3 border-b border-[var(--border-divider)]">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              playClick();
              setSelectedCategory(cat.id);
            }}
            onMouseEnter={() => playHover()}
            className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border whitespace-nowrap ${
              selectedCategory === cat.id
                ? 'bg-[var(--accent)] text-slate-950 border-[var(--accent)] shadow-sm'
                : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 px-0.5">
        {filteredRecipes.map((r) => {
          const isCold = r.temperature === 'cold' || (r.addIns && r.addIns.includes('ice'));
          const isDailySpecial = dailySpecialId && r.id === dailySpecialId;
          const isNightUnlocked = !r.unlockNight || r.unlockNight <= unlockedNight;

          return (
            <motion.div
              key={r.id}
              whileHover={{ y: -2 }}
              className={`p-4 rounded-2xl border-2 flex flex-col justify-between transition-all shadow-md ${
                isDailySpecial
                  ? 'bg-gradient-to-b from-amber-500/15 via-[var(--surface-elevated)] to-[var(--surface-elevated)] border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.22)]'
                  : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] hover:border-[var(--accent)]'
              }`}
            >
              <div>
                {isDailySpecial && (
                  <div className="mb-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black">
                    <Sparkles size={11} />
                    <span>پیشنهاد ویژه امشب (+۳۰٪ سکه)</span>
                  </div>
                )}

                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <h4 className="font-black text-sm md:text-base text-[var(--text-primary)]">
                      {r.nameFa}
                    </h4>
                    {isCold ? (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-400 border border-sky-500/30 flex items-center gap-1 font-bold">
                        <Snowflake className="w-2.5 h-2.5" /> خنک
                      </span>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30 flex items-center gap-1 font-bold">
                        <Flame className="w-2.5 h-2.5" /> داغ
                      </span>
                    )}
                  </div>

                  <span className="text-xs font-black px-2 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/40 shrink-0 flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5" />
                    <span>{formatCoins(r.basePrice)} سکه</span>
                  </span>
                </div>

                <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-3 font-medium">
                  {r.descriptionFa}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-divider)] space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-muted)]">
                  <span>ترکیب لایه‌های فنجان:</span>
                  {r.unlockNight > 1 && (
                    <span className={`inline-flex items-center gap-1 ${isNightUnlocked ? 'text-[var(--success)]' : 'text-[var(--text-muted)]'}`}>
                      {!isNightUnlocked && <Lock size={10} />}
                      <span>شب {toPersianDigits(r.unlockNight)}+</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="px-2 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--accent)] text-[var(--accent)] font-extrabold shadow-sm">
                    پایه: {getIngredientName(r.base, ingredients)}
                  </span>

                  {r.addIns && r.addIns.length > 0 ? (
                    r.addIns.map((aid) => (
                      <span
                        key={aid}
                        className="px-2 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] text-[var(--text-secondary)] font-bold shadow-sm"
                      >
                        + {getIngredientName(aid, ingredients)}
                      </span>
                    ))
                  ) : (
                    <span className="px-2 py-0.5 text-[11px] text-[var(--text-muted)] italic">
                      (بدون افزودنی)
                    </span>
                  )}

                  {r.topping && (
                    <span className="px-2 py-0.5 rounded-lg bg-[var(--surface)] border border-rose-500/40 text-rose-700 dark:text-rose-300 font-extrabold shadow-sm">
                      رویه: {getIngredientName(r.topping, ingredients)}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Modal>
  );
}
