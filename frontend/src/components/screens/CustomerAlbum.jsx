/**
 * CustomerAlbum V5.5 — 50-Character Discovery Portfolio & Secret Memories (کافه نیمه‌شب)
 * - Displays all 50 characters grouped cleanly with Chapter 1-5 tabs & Persian search.
 * - Met characters & starter cast render in full color with 6-emotion rig preview, favorite recipes, and 5 secrets.
 * - Unmet future guests render as atmospheric mystery silhouettes showing unlock chapter & night.
 */

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Modal from '../ui/Modal';
import CharacterRig from '../characters/CharacterRig';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';
import {
  Heart,
  Lock,
  Coffee,
  ThumbsDown,
  Smile,
  BookOpen,
  Search,
  Sparkles,
  Users,
  HelpCircle,
  Compass,
  Award
} from 'lucide-react';
import { toPersianDigits } from '../../utils/format';

const TEMPERAMENT_PILLS = [
  { id: 'all', label: 'همه خلق‌وخوها', pillStyle: '' },
  { id: 'impatient', label: '⚡ عجول', color: 'amber' },
  { id: 'irritable', label: '🔥 تندخو', color: 'rose' },
  { id: 'carefree', label: '☁️ بی‌خیال', color: 'sky' },
  { id: 'perfectionist', label: '🎯 وسواسی', color: 'violet' },
  { id: 'warm_forgiving', label: '♥ مهربان', color: 'emerald' },
  { id: 'moody_sensitive', label: '🎭 حساس', color: 'indigo' },
  { id: 'adventurous', label: '✨ تنوع‌طلب', color: 'cyan' }
];

const TEMPERAMENT_BADGE_MAP = {
  amber: 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/45',
  rose: 'bg-rose-500/20 text-rose-600 dark:text-rose-300 border-rose-500/45',
  sky: 'bg-sky-500/18 text-sky-600 dark:text-sky-300 border-sky-500/45',
  violet: 'bg-purple-500/20 text-purple-600 dark:text-purple-300 border-purple-500/45',
  emerald: 'bg-emerald-500/18 text-emerald-600 dark:text-emerald-300 border-emerald-500/45',
  indigo: 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border-indigo-500/45',
  cyan: 'bg-cyan-500/18 text-cyan-600 dark:text-cyan-300 border-cyan-500/45'
};

export default function CustomerAlbum({ isOpen, onClose }) {
  const { characters, recipes, playerProfile } = useGame();
  const { playClick, playHover } = useSound();
  const [selectedCharId, setSelectedCharId] = useState('arash');
  const [previewExpression, setPreviewExpression] = useState('neutral');
  const [chapterFilter, setChapterFilter] = useState('all');
  const [temperamentFilter, setTemperamentFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const charList = useMemo(() => Object.values(characters || {}), [characters]);

  const metSet = useMemo(() => {
    const arr = Array.isArray(playerProfile?.metCharacters) ? playerProfile.metCharacters : [];
    const set = new Set(arr);
    // Keep any character with bond progression > 0 discovered too
    const bonds = playerProfile?.customerBonds || {};
    for (const [cid, b] of Object.entries(bonds)) {
      if ((b?.points || 0) > 0 || (b?.level || 1) > 1) {
        set.add(cid);
      }
    }
    return set;
  }, [playerProfile]);

  const isCharDiscovered = (ch) => {
    if (!ch) return false;
    return metSet.has(ch.id) || (ch.unlockNight || 1) === 1;
  };

  const discoveredCount = useMemo(
    () => charList.filter((ch) => isCharDiscovered(ch)).length,
    [charList, metSet]
  );

  const filteredCharList = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return charList.filter((ch) => {
      if (chapterFilter !== 'all' && Number(ch.chapter || 1) !== Number(chapterFilter)) {
        return false;
      }
      if (temperamentFilter !== 'all') {
        if (!isCharDiscovered(ch)) return false;
        if (ch.personalityProfile?.temperament !== temperamentFilter) {
          return false;
        }
      }
      if (!q) return true;
      if (!isCharDiscovered(ch)) return false;
      return (
        (ch.nameFa && ch.nameFa.toLowerCase().includes(q)) ||
        (ch.roleFa && ch.roleFa.toLowerCase().includes(q)) ||
        (ch.occupationFa && ch.occupationFa.toLowerCase().includes(q)) ||
        (ch.personalityTag && ch.personalityTag.toLowerCase().includes(q)) ||
        (ch.personalityProfile?.temperamentLabel && ch.personalityProfile.temperamentLabel.toLowerCase().includes(q)) ||
        (ch.id && ch.id.toLowerCase().includes(q))
      );
    });
  }, [charList, chapterFilter, temperamentFilter, searchQuery, metSet]);

  const selectedChar =
    filteredCharList.find((ch) => ch.id === selectedCharId) ||
    filteredCharList[0] ||
    characters?.[selectedCharId] ||
    charList[0];
  const isSelectedDiscovered = isCharDiscovered(selectedChar);
  const charBond = playerProfile?.customerBonds?.[selectedChar?.id || selectedCharId] || { points: 0, level: 1 };
  const bondLevel = charBond.level || 1;
  const discoveryPct = charList.length > 0 ? Math.round((discoveredCount / charList.length) * 100) : 0;

  const expressions = [
    { id: 'neutral', label: 'معمولی' },
    { id: 'talking', label: 'گفت‌وگو' },
    { id: 'sipping', label: 'نوشیدن' },
    { id: 'delighted', label: 'ذوق‌زده' },
    { id: 'impatient', label: 'بی‌قرار' },
    { id: 'angry', label: 'عصبانی' }
  ];

  const favRecipeId = selectedChar?.favoriteRecipeId || selectedChar?.favoriteDrink;
  const comfortRecipeId = selectedChar?.comfortRecipeId || selectedChar?.comfortDrink;
  const dislikedRecipeId = selectedChar?.dislikedRecipeId || selectedChar?.dislikedDrink;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="آلبوم ۵۰ مهمان کافه و خاطرات شبانه"
      subtitle="با گفتگوهای هوشمند و سرو بی‌نقص نوشیدنی، مهمان‌های تازه هر فصل را بشناسید و رازهایشان را کشف کنید."
      maxWidth="max-w-6xl"
    >
      {/* Top Discovery Counter & 5-Chapter Filter Strip */}
      <div className="mb-4 space-y-3">
        <div className="p-3 rounded-2xl ui-panel-inner flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
          <div className="flex items-center gap-2 font-black text-[var(--text-primary)]">
            <Users size={16} className="text-amber-400 shrink-0" />
            <span>
              شناخته شده: {toPersianDigits(discoveredCount)} از {toPersianDigits(charList.length || 50)} مهمان کافه
            </span>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-56">
            <div className="flex-1 h-2 rounded-full bg-black/25 overflow-hidden border border-[var(--border-soft)]">
              <div
                className="h-full rounded-full bg-gradient-to-l from-amber-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${discoveryPct}%` }}
              />
            </div>
            <span className="text-[11px] font-extrabold text-[var(--accent-strong)] tabular-nums shrink-0">
              {toPersianDigits(discoveryPct)}٪
            </span>
          </div>
        </div>

        {/* 5 Chapter Tabs + Total Tab */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: `همه (${toPersianDigits(charList.length)})` },
            { id: 1, label: 'فصل ۱' },
            { id: 2, label: 'فصل ۲' },
            { id: 3, label: 'فصل ۳' },
            { id: 4, label: 'فصل ۴' },
            { id: 5, label: 'فصل ۵' }
          ].map((tab) => {
            const active = chapterFilter === tab.id;
            return (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => {
                  playClick();
                  setChapterFilter(tab.id);
                }}
                className={`ui-btn px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition ${
                  active
                    ? 'ui-btn-selected'
                    : 'bg-[var(--surface-elevated)] border-[var(--border-control)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 7-Temperament Filter Strip */}
        <div className="flex flex-wrap items-center gap-1.5">
          {TEMPERAMENT_PILLS.map((tp) => {
            const active = temperamentFilter === tp.id;
            return (
              <button
                key={tp.id}
                type="button"
                onClick={() => {
                  playClick();
                  setTemperamentFilter(tp.id);
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                    : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {tp.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 sm:gap-5">
        {/* ==============================================================
            1. Left: Character Search & Discovery Roster List
            ============================================================== */}
        <div className="w-full lg:w-5/12 flex flex-col gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute right-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی نام یا شغل..."
              className="w-full min-h-[42px] pr-9 pl-3 py-1.5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-soft)] text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto no-scrollbar lg:overflow-y-auto lg:max-h-[54vh] pb-1.5 lg:pb-0">
            {filteredCharList.length === 0 ? (
              <div className="w-full py-6 text-center text-xs text-[var(--text-muted)] bg-[var(--surface-elevated)] rounded-2xl border border-[var(--border-soft)]">
                مهمانی با این عبارت پیدا نشد.
              </div>
            ) : (
              filteredCharList.map((ch) => {
                const isSelected = ch.id === selectedChar?.id;
                const discovered = isCharDiscovered(ch);
                const b = playerProfile?.customerBonds?.[ch.id] || { level: 1 };

                return (
                  <motion.button
                    key={ch.id}
                    type="button"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => {
                      playClick();
                      setSelectedCharId(ch.id);
                      setPreviewExpression('neutral');
                    }}
                    onMouseEnter={() => playHover()}
                    className={`flex items-center gap-3 p-2.5 rounded-2xl border-2 text-right transition-all shrink-0 lg:shrink cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500 shadow-md'
                        : discovered
                          ? 'bg-[var(--surface-elevated)] border-[var(--border-soft)] hover:border-[var(--border-strong)]'
                          : 'bg-slate-900/55 dark:bg-slate-950/80 border-slate-700/60 hover:border-slate-500 opacity-85'
                    }`}
                  >
                    {/* Thumbnail: Full-Color Rig OR Silhouette Mystery */}
                    <div className="relative w-12 h-14 rounded-xl overflow-hidden bg-[var(--surface)] border border-[var(--border-soft)] flex items-end justify-center pt-1 shrink-0 shadow-inner">
                      {discovered ? (
                        <CharacterRig characterId={ch.id} mood="neutral" />
                      ) : (
                        <>
                          <div className="w-full h-full brightness-0 contrast-200 opacity-35 blur-[0.8px]">
                            <CharacterRig characterId={ch.id} mood="neutral" />
                          </div>
                          <HelpCircle className="w-5 h-5 text-amber-400/80 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        </>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-black text-sm text-[var(--text-primary)] truncate">
                          {discovered ? ch.nameFa : 'مهمان ناشناس'}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          {discovered && ch.personalityProfile?.temperamentShortLabel && (
                            <span
                              className={`text-[9px] px-1.5 py-0.5 rounded-full font-extrabold border ${
                                TEMPERAMENT_BADGE_MAP[ch.personalityProfile.temperamentColor] || TEMPERAMENT_BADGE_MAP.amber
                              }`}
                            >
                              {ch.personalityProfile.temperamentShortLabel}
                            </span>
                          )}
                          {discovered ? (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 font-black flex items-center gap-0.5 border border-rose-500/30 shrink-0">
                              <Heart className="w-2.5 h-2.5 fill-rose-500" />
                              {toPersianDigits(b.level)}
                            </span>
                          ) : (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-800 text-amber-300/90 font-bold border border-amber-500/25 shrink-0">
                              شب {toPersianDigits(ch.unlockNight || 1)}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-[11px] text-[var(--text-muted)] block truncate mt-0.5 font-semibold">
                        {discovered
                          ? ch.roleFa
                          : `فصل ${toPersianDigits(ch.chapter || 1)} — در شب ${toPersianDigits(ch.unlockNight || 1)} وارد کافه می‌شود`}
                      </span>
                    </div>
                  </motion.button>
                );
              })
            )}
          </div>
        </div>

        {/* ==============================================================
            2. Right: Detailed Character Dossier OR Silhouette Mystery Teaser
            ============================================================== */}
        <div className="w-full lg:w-7/12 flex flex-col gap-4">
          {selectedChar && !isSelectedDiscovered && (
            <div className="p-6 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-strong)] flex flex-col items-center justify-center text-center space-y-4 min-h-[380px]">
              <div className="relative w-36 h-44 rounded-2xl bg-slate-950/90 border border-amber-500/35 flex items-end justify-center overflow-hidden shadow-xl">
                <div className="w-full h-full brightness-0 contrast-200 opacity-30 blur-[1px]">
                  <CharacterRig characterId={selectedChar.id} expression="neutral" />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/30">
                  <Lock className="w-7 h-7 text-amber-400" />
                </div>
              </div>
              <div className="space-y-1.5 max-w-md">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500/15 border border-amber-500/40 text-amber-400">
                  <Sparkles size={12} />
                  <span>فصل {toPersianDigits(selectedChar.chapter || 1)} • شب {toPersianDigits(selectedChar.unlockNight || 1)}</span>
                </span>
                <h3 className="font-black text-lg text-[var(--text-primary)]">
                  مهمان ناشناس • هنوز دیدار نکرده‌اید
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  فصل {toPersianDigits(selectedChar.chapter || 1)} — در شب {toPersianDigits(selectedChar.unlockNight || 1)} وارد کافه می‌شود. با خدمت و گفتگو در آن شب، پرونده‌ی کامل، شخصیت و اسرار این مهمان در آلبوم باز خواهد شد.
                </p>
              </div>
            </div>
          )}

          {selectedChar && isSelectedDiscovered && (
            <div className="p-5 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-strong)] space-y-4 shadow-lg max-h-[64vh] overflow-y-auto">
              {/* Header: Name, Role, Personality Tag & 5-Heart Bond Meter */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[var(--border-divider)]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-black text-xl text-[var(--text-primary)]">
                      {selectedChar.nameFa}
                    </h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border-soft)] text-amber-400 font-bold">
                      {selectedChar.roleFa}
                    </span>
                    {selectedChar.personalityProfile?.temperamentLabel && (
                      <span
                        className={`text-[11px] px-2.5 py-0.5 rounded-full border font-extrabold ${
                          TEMPERAMENT_BADGE_MAP[selectedChar.personalityProfile.temperamentColor] || TEMPERAMENT_BADGE_MAP.amber
                        }`}
                      >
                        {selectedChar.personalityProfile.temperamentShortLabel} • {selectedChar.personalityProfile.temperamentLabel}
                      </span>
                    )}
                    {selectedChar.personalityTag && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-purple-500/15 border border-purple-500/35 text-purple-400 font-bold">
                        {selectedChar.personalityTag}
                      </span>
                    )}
                    {selectedChar.age && (
                      <span className="text-xs px-2 py-0.5 rounded bg-[var(--surface)] text-[var(--text-muted)] font-semibold">
                        {toPersianDigits(selectedChar.age)} ساله
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--accent)] font-bold mt-1">
                    {selectedChar.occupationFa} • فصل {toPersianDigits(selectedChar.chapter || 1)} (شب {toPersianDigits(selectedChar.unlockNight || 1)})
                  </p>
                </div>

                {/* 5 Hearts Bond Meter */}
                <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                  <span className="text-[11px] font-bold text-[var(--text-muted)]">
                    سطح صمیمیت: {toPersianDigits(bondLevel)} از ۵
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <Heart
                        key={lvl}
                        className={`w-4 h-4 ${
                          lvl <= bondLevel
                            ? 'text-rose-500 fill-rose-500 drop-shadow-[0_0_6px_rgba(244,63,94,0.5)]'
                            : 'text-[var(--border-strong)]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Character Rig Showcase & Expression Switcher */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[var(--surface)] p-3.5 rounded-2xl border border-[var(--border-soft)]">
                <div className="sm:col-span-5 h-52 sm:h-56 rounded-xl overflow-hidden bg-[var(--surface-elevated)]/40 border border-[var(--border-soft)]/50 flex items-end justify-center pt-2">
                  <CharacterRig characterId={selectedChar.id} expression={previewExpression} />
                </div>

                <div className="sm:col-span-7 space-y-2">
                  <span className="text-[11px] font-bold text-[var(--text-muted)] block">
                    پیش‌نمایش حالت‌های احساسی:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {expressions.map((exp) => (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => {
                          playClick();
                          setPreviewExpression(exp.id);
                        }}
                        className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                          previewExpression === exp.id
                            ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                            : 'bg-[var(--surface-elevated)] border-[var(--border-soft)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {exp.label}
                      </button>
                    ))}
                  </div>

                  <div className="pt-2">
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed italic">
                      «{selectedChar.backstory || selectedChar.bio}»
                    </p>
                  </div>
                </div>
              </div>

              {/* Ethical Framework Quote Box & 3-Trait Stats Matrix */}
              {selectedChar.personalityProfile && (
                <div className="p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-soft)] space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-black text-[var(--accent-strong)]">
                      <Compass className="w-3.5 h-3.5 shrink-0" />
                      <span>چهارچوب اخلاقی و رفتاری:</span>
                    </div>
                    <p className="text-xs text-[var(--text-primary)] leading-relaxed font-semibold bg-[var(--surface-elevated)] px-3 py-2 rounded-xl border border-[var(--border-divider)]">
                      «{selectedChar.personalityProfile.ethicalCode}»
                    </p>
                  </div>

                  {/* 3 Crisp 5-Pip Bars: صبوری | سختگیری طعم | تنوع‌طلبی */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    {[
                      {
                        label: 'صبوری',
                        value: selectedChar.personalityProfile.statsDisplay?.patience || 3,
                        activeClass: 'bg-emerald-400 border-emerald-300'
                      },
                      {
                        label: 'سختگیری طعم',
                        value: selectedChar.personalityProfile.statsDisplay?.strictness || 3,
                        activeClass: 'bg-rose-400 border-rose-300'
                      },
                      {
                        label: 'تنوع‌طلبی',
                        value: selectedChar.personalityProfile.statsDisplay?.curiosity || 3,
                        activeClass: 'bg-cyan-400 border-cyan-300'
                      }
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="p-2 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-divider)] flex items-center justify-between gap-2"
                      >
                        <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                          {stat.label}
                        </span>
                        <div className="flex items-center gap-1" aria-label={`${stat.label} ${stat.value} از ۵`}>
                          {[1, 2, 3, 4, 5].map((pip) => (
                            <span
                              key={pip}
                              className={`w-2.5 h-2.5 rounded-full border ${
                                pip <= stat.value
                                  ? stat.activeClass
                                  : 'bg-black/20 border-[var(--border-soft)]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tastes: Favorite, Comfort & Disliked Drinks */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-soft)]">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                    <Coffee className="w-3.5 h-3.5" />
                    <span>محبوب‌ترین:</span>
                  </div>
                  <span className="font-extrabold text-[var(--text-primary)]">
                    {recipes?.[favRecipeId]?.nameFa || favRecipeId}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-soft)]">
                  <div className="flex items-center gap-1.5 text-sky-400 font-bold mb-1">
                    <Smile className="w-3.5 h-3.5" />
                    <span>آرامش‌بخش:</span>
                  </div>
                  <span className="font-extrabold text-[var(--text-primary)]">
                    {recipes?.[comfortRecipeId]?.nameFa || comfortRecipeId}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-soft)]">
                  <div className="flex items-center gap-1.5 text-rose-400 font-bold mb-1">
                    <ThumbsDown className="w-3.5 h-3.5" />
                    <span>نامحبوب:</span>
                  </div>
                  <span className="font-extrabold text-[var(--text-primary)]">
                    {recipes?.[dislikedRecipeId]?.nameFa || dislikedRecipeId}
                  </span>
                </div>
              </div>

              {/* Previously Loved Drinks from Taste Memory */}
              {(() => {
                const orderMem = playerProfile?.characterOrderMemory?.[selectedChar.id] || {};
                const lovedIds = Array.isArray(orderMem.lovedRecipeIds) ? orderMem.lovedRecipeIds : [];
                const totalPerfects = orderMem.totalPerfects || 0;
                return (
                  <div className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--border-soft)] space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-[var(--text-primary)] flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>نوشیدنی‌هایی که قبلاً دوست داشته:</span>
                      </span>
                      {totalPerfects > 0 && (
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/35">
                          {toPersianDigits(totalPerfects)} سرو بی‌نقص
                        </span>
                      )}
                    </div>
                    {lovedIds.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {lovedIds.map((rid) => (
                          <span
                            key={rid}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-rose-500/12 border border-rose-500/35 text-rose-500 dark:text-rose-300"
                          >
                            <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                            <span>{recipes?.[rid]?.nameFa || rid}</span>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[11px] text-[var(--text-muted)]">
                        با سرو بی‌نقص سفارش‌های شبانه، طعم‌های محبوبی که به این مهمان معرفی کرده‌اید اینجا ثبت و در شب‌های بعد به یادش می‌ماند.
                      </p>
                    )}
                  </div>
                );
              })()}

              {/* Confidential Memories & Secrets (1 to 5) */}
              <div className="space-y-2 pt-2 border-t border-[var(--border-divider)]">
                <h4 className="font-black text-xs text-[var(--text-primary)] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                  <span>اسرار و خاطرات بازشونده:</span>
                </h4>

                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((lvl) => {
                    const isSecretUnlocked = bondLevel >= lvl;
                    const secretText = selectedChar.bondSecrets?.[lvl];

                    return (
                      <div
                        key={lvl}
                        className={`p-2.5 rounded-xl text-xs border transition-all ${
                          isSecretUnlocked
                            ? 'bg-amber-500/5 border-amber-500/30 text-[var(--text-secondary)]'
                            : 'bg-[var(--surface)] border-[var(--border-soft)] text-[var(--text-muted)] opacity-60'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 text-[10px] font-black ${
                              isSecretUnlocked
                                ? 'bg-amber-500/20 text-amber-400'
                                : 'bg-[var(--surface-elevated)] text-[var(--text-muted)]'
                            }`}
                          >
                            {isSecretUnlocked ? toPersianDigits(lvl) : <Lock className="w-3 h-3" />}
                          </span>
                          <p className="leading-relaxed font-medium">
                            {isSecretUnlocked
                              ? secretText
                              : `برای افشای این راز، با گفتگو و سرو بی‌نقص سطح صمیمیت را به ${toPersianDigits(lvl)} برسانید.`}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
