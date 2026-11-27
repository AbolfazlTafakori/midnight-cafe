/**
 * Shop — Luxury Artisan Cafe Decor & Equipment Boutique
 * Features shared animated 2D vector prop showcases, theme-aware vignettes,
 * collection progress, category filters, purchase sparkle pulses, and one-click kiosk equip toggles.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Check,
  Coffee,
  Coins,
  Crown,
  Flame,
  Layers,
  Leaf,
  Lock,
  Music,
  ShoppingBag,
  Snowflake,
  Sparkles
} from 'lucide-react';
import Modal from '../ui/Modal';
import PrimaryButton from '../ui/PrimaryButton';
import { PROP_COMPONENTS } from '../scene/props';
import { useGame } from '../../context/GameContext';
import { useTheme } from '../../context/ThemeContext';
import { useSound } from '../../context/SoundContext';
import { toPersianDigits, formatCoins } from '../../utils/format';

const COUNTER_UPGRADE_IDS = new Set([
  'espresso_pro',
  'cozy_jazz',
  'golden_cup',
  'matcha_whisk',
  'crystal_ice_maker',
  'persian_samovar'
]);

const DECOR_UPGRADE_IDS = new Set([
  'neon_sign',
  'hanging_plants',
  'vip_chandelier',
  'fairy_window_lights'
]);

const PLACEMENT_LABELS = {
  neon_sign: 'پنجره کافه',
  espresso_pro: 'سمت راست پیشخوان',
  cozy_jazz: 'سمت چپ پیشخوان',
  hanging_plants: 'بالای پنجره کافه',
  golden_cup: 'سکوی فنجان',
  matcha_whisk: 'قفسه راست کیوسک',
  crystal_ice_maker: 'قفسه چپ کیوسک',
  vip_chandelier: 'سقف کیوسک',
  persian_samovar: 'قفسه چپ کیوسک',
  fairy_window_lights: 'قوس پنجره کافه'
};

const UPGRADE_ICONS = {
  neon_sign: Sparkles,
  espresso_pro: Coffee,
  cozy_jazz: Music,
  hanging_plants: Leaf,
  golden_cup: Award,
  matcha_whisk: Flame,
  crystal_ice_maker: Snowflake,
  vip_chandelier: Crown,
  persian_samovar: Flame,
  fairy_window_lights: Sparkles
};

const SHOWCASE_STYLES = {
  neon_sign: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(236, 72, 153, 0.24), rgba(15, 10, 26, 0.92) 72%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(236, 72, 153, 0.22), rgba(30, 18, 42, 0.88) 76%)',
    mount: 'hanging',
    propClass: 'w-[178px] max-w-[82%] h-auto'
  },
  espresso_pro: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(217, 119, 6, 0.22), rgba(18, 24, 38, 0.95) 75%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(245, 158, 11, 0.22), rgba(246, 238, 226, 0.95) 78%)',
    mount: 'counter',
    propClass: 'h-[104px] w-auto'
  },
  cozy_jazz: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(139, 92, 246, 0.22), rgba(20, 18, 32, 0.95) 75%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(167, 139, 250, 0.2), rgba(245, 238, 248, 0.95) 78%)',
    mount: 'counter',
    propClass: 'h-[104px] w-auto'
  },
  hanging_plants: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(16, 185, 129, 0.22), rgba(13, 24, 22, 0.95) 75%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(16, 185, 129, 0.18), rgba(236, 247, 241, 0.95) 78%)',
    mount: 'hanging',
    propClass: 'h-[106px] w-auto'
  },
  golden_cup: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(245, 158, 11, 0.22), rgba(18, 24, 38, 0.95) 75%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(251, 191, 36, 0.24), rgba(250, 243, 232, 0.95) 78%)',
    mount: 'counter',
    propClass: 'h-[102px] w-auto'
  },
  matcha_whisk: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(34, 197, 94, 0.20), rgba(14, 24, 20, 0.95) 75%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(34, 197, 94, 0.16), rgba(238, 246, 239, 0.95) 78%)',
    mount: 'counter',
    propClass: 'w-[148px] max-w-[78%] h-auto'
  },
  crystal_ice_maker: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(56, 189, 248, 0.22), rgba(14, 23, 38, 0.95) 75%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(56, 189, 248, 0.22), rgba(235, 244, 252, 0.95) 78%)',
    mount: 'counter',
    propClass: 'h-[104px] w-auto'
  },
  vip_chandelier: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(234, 179, 8, 0.24), rgba(22, 18, 14, 0.95) 75%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(245, 158, 11, 0.24), rgba(250, 242, 228, 0.95) 78%)',
    mount: 'hanging',
    propClass: 'w-[152px] max-w-[82%] h-auto'
  },
  persian_samovar: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(245, 158, 11, 0.24), rgba(24, 16, 12, 0.95) 75%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 50%, rgba(245, 158, 11, 0.22), rgba(250, 241, 226, 0.95) 78%)',
    mount: 'counter',
    propClass: 'h-[108px] w-auto'
  },
  fairy_window_lights: {
    darkBg: 'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(251, 191, 36, 0.24), rgba(14, 18, 30, 0.95) 75%)',
    lightBg: 'radial-gradient(ellipse 85% 75% at 50% 45%, rgba(251, 191, 36, 0.22), rgba(248, 241, 229, 0.95) 78%)',
    mount: 'hanging',
    propClass: 'w-[190px] max-w-[88%] h-auto'
  }
};

export default function Shop({ isOpen, onClose }) {
  const { upgrades, playerProfile, buyUpgrade, toggleUpgrade } = useGame();
  const { isDark } = useTheme();
  const { playClick, playCashRegister, playError, playHover } = useSound();

  const [purchasingId, setPurchasingId] = useState(null);
  const [justPurchasedId, setJustPurchasedId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const purchaseFlashTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (purchaseFlashTimerRef.current) clearTimeout(purchaseFlashTimerRef.current);
    };
  }, []);

  const userCoins = playerProfile?.coins || 0;
  const unlockedUpgrades = playerProfile?.unlockedUpgrades || [];
  const equippedUpgrades = playerProfile?.equippedUpgrades ?? unlockedUpgrades;
  const upgradeList = Object.values(upgrades || {});

  const ownedCount = upgradeList.filter((u) => unlockedUpgrades.includes(u.id)).length;
  const totalCount = upgradeList.length || 10;
  const collectionPct = totalCount > 0 ? Math.round((ownedCount / totalCount) * 100) : 0;

  const filteredList = useMemo(() => {
    if (activeFilter === 'counter') {
      return upgradeList.filter((u) => COUNTER_UPGRADE_IDS.has(u.id));
    }
    if (activeFilter === 'decor') {
      return upgradeList.filter((u) => DECOR_UPGRADE_IDS.has(u.id));
    }
    if (activeFilter === 'equipped') {
      return upgradeList.filter(
        (u) => unlockedUpgrades.includes(u.id) && equippedUpgrades.includes(u.id)
      );
    }
    return upgradeList;
  }, [upgradeList, activeFilter, unlockedUpgrades, equippedUpgrades]);

  const filterTabs = [
    { id: 'all', label: `همه (${toPersianDigits(totalCount)})` },
    { id: 'counter', label: 'تجهیزات پیشخوان' },
    { id: 'decor', label: 'دکور و نورپردازی' },
    { id: 'equipped', label: 'نصب‌شده' }
  ];

  const handleBuy = async (id) => {
    const cost = upgrades[id]?.cost || 0;
    if (userCoins < cost) {
      playError();
      return;
    }
    setPurchasingId(id);
    try {
      await buyUpgrade(id);
      playCashRegister();
      setJustPurchasedId(id);
      if (purchaseFlashTimerRef.current) clearTimeout(purchaseFlashTimerRef.current);
      purchaseFlashTimerRef.current = setTimeout(() => {
        setJustPurchasedId(null);
      }, 950);
    } finally {
      setPurchasingId(null);
    }
  };

  const handleToggle = async (id) => {
    setPurchasingId(id);
    try {
      await toggleUpgrade(id);
      playClick();
    } finally {
      setPurchasingId(null);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="بوتیک تجهیزات و دکوراسیون کافه"
      subtitle="اقلام دست‌ساز کیوسک با باف‌های دائمی و نمایش زنده در صحنه کافه"
      maxWidth="max-w-5xl"
    >
      {/* 1. Boutique Top Summary Strip */}
      <div className="mb-3.5 p-3 sm:p-3.5 rounded-2xl ui-panel-inner flex flex-wrap items-center justify-between gap-3">
        {/* Coin Balance Pill */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-amber-500/35 flex items-center justify-center shrink-0">
            <Coins size={18} className="text-[var(--accent-strong)]" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-[var(--text-muted)]">موجودی صندوق کافه</div>
            <div className="text-sm sm:text-base font-black text-[var(--accent-strong)] tabular-nums">
              {formatCoins(userCoins)} سکه
            </div>
          </div>
        </div>

        {/* Collection Progress Pill + Mini Bar */}
        <div className="flex items-center gap-3 min-w-[180px] flex-1 sm:flex-initial justify-end">
          <div className="w-full sm:w-44 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-extrabold">
              <span className="text-[var(--text-secondary)]">کلکسیون کیوسک</span>
              <span className="text-[var(--text-primary)] tabular-nums">
                {toPersianDigits(ownedCount)} از {toPersianDigits(totalCount)} ارتقا
              </span>
            </div>
            <div className="ui-progress !h-2">
              <div
                className="ui-progress-fill"
                style={{ width: `${collectionPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Scrollable Filter Strip (Single Row on Mobile, Wrap-Free) */}
      <div className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar mb-4 pb-1">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playClick();
                setActiveFilter(tab.id);
              }}
              className={`ui-btn shrink-0 min-h-[40px] h-10 px-3.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                isActive
                  ? 'ui-btn-selected'
                  : 'bg-[var(--surface-elevated)] border-[var(--border-control)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 3. Boutique Showcase Grid */}
      {filteredList.length === 0 ? (
        <div className="ui-panel-inner p-8 rounded-2xl text-center space-y-2">
          <Layers size={28} className="mx-auto text-[var(--text-muted)]" />
          <p className="text-sm font-extrabold text-[var(--text-primary)]">
            هنوز تجهیزاتی در این دسته‌بندی نصب نشده است
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            از تب «همه» ارتقاهای دلخواه را خریداری یا در کیوسک نصب کنید.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredList.map((item) => {
            const isOwned = unlockedUpgrades.includes(item.id);
            const isEquipped = isOwned && equippedUpgrades.includes(item.id);
            const canAfford = userCoins >= item.cost;
            const missingCoins = Math.max(0, item.cost - userCoins);
            const isProcessing = purchasingId === item.id;
            const isJustPurchased = justPurchasedId === item.id;

            const PropComponent = PROP_COMPONENTS[item.id];
            const showcase = SHOWCASE_STYLES[item.id] || SHOWCASE_STYLES.espresso_pro;
            const BuffIcon = UPGRADE_ICONS[item.id] || Sparkles;
            const placementLabel = PLACEMENT_LABELS[item.id] || 'دکور کیوسک';

            return (
              <motion.article
                key={item.id}
                animate={
                  isJustPurchased
                    ? { scale: [1, 1.025, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 0.4 }}
                className={`group ui-card rounded-2xl overflow-hidden flex flex-col justify-between transition-all ${
                  isJustPurchased
                    ? 'ring-2 ring-amber-400 border-amber-400 shadow-lg'
                    : isEquipped
                      ? 'border-emerald-500/45 shadow-sm'
                      : 'border-[var(--border-card)] hover:border-[var(--border-strong)]'
                }`}
              >
                {/* A. Visual Stage Showcase Header */}
                <div
                  className="relative h-[138px] flex items-center justify-center overflow-hidden border-b ui-divider px-4"
                  style={{
                    background: isDark ? showcase.darkBg : showcase.lightBg
                  }}
                >
                  {/* Subtle Grounding Shelf / Ceiling Mount */}
                  {showcase.mount === 'counter' ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute bottom-3 inset-x-10 h-2.5 rounded-full bg-black/25 blur-[4px] pointer-events-none"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute bottom-0 inset-x-0 h-3 border-t border-amber-500/20"
                        style={{
                          background: isDark
                            ? 'linear-gradient(180deg, #3A1F12 0%, #241208 100%)'
                            : 'linear-gradient(180deg, #C9A98C 0%, #B49071 100%)'
                        }}
                      />
                    </>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-2.5 border-b border-black/20"
                      style={{
                        background: 'linear-gradient(180deg, #2D180D 0%, #442515 100%)'
                      }}
                    />
                  )}

                  {/* Live Animated 2D Vector Prop Preview */}
                  {PropComponent && (
                    <div
                      className={`relative z-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                        showcase.mount === 'counter' ? 'mb-1.5' : 'mt-1.5'
                      }`}
                    >
                      <PropComponent
                        isLight={!isDark}
                        className={`${showcase.propClass} drop-shadow-md`}
                      />
                    </div>
                  )}

                  {/* Top-Right Status Pill */}
                  <div className="absolute top-2.5 right-2.5 z-20">
                    {isEquipped ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/85 dark:bg-emerald-950/90 border border-emerald-400/50 text-emerald-300 text-[10px] font-extrabold shadow-sm backdrop-blur-sm">
                        <Check size={11} strokeWidth={2.5} className="shrink-0" />
                        <span>نصب در کیوسک</span>
                      </span>
                    ) : isOwned ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/80 border border-sky-400/40 text-sky-200 text-[10px] font-extrabold shadow-sm backdrop-blur-sm">
                        <span>در انبار</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-950/85 border border-amber-400/55 text-amber-300 text-[11px] font-extrabold tabular-nums shadow-sm backdrop-blur-sm">
                        <Coins size={11} className="shrink-0" />
                        <span>{formatCoins(item.cost)} سکه</span>
                      </span>
                    )}
                  </div>

                  {/* Top-Left Placement Tag */}
                  <div className="absolute top-2.5 left-2.5 z-20">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border backdrop-blur-sm ${
                        isDark || item.id === 'neon_sign'
                          ? 'bg-black/45 border-white/15 text-slate-200'
                          : 'bg-white/85 border-[var(--border-control)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {placementLabel}
                    </span>
                  </div>

                  {/* Brief Golden Purchase Sparkle Pulse Overlay */}
                  {isJustPurchased && (
                    <motion.div
                      initial={{ opacity: 0.9 }}
                      animate={{ opacity: 0 }}
                      transition={{ duration: 0.85 }}
                      className="absolute inset-0 z-30 pointer-events-none bg-gradient-to-t from-amber-400/25 via-amber-200/35 to-transparent"
                    />
                  )}
                </div>

                {/* B. Crisp Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3 text-right">
                  <div className="space-y-1.5">
                    <h4 className="font-extrabold text-sm sm:text-[15px] text-[var(--text-primary)] leading-snug">
                      {item.nameFa}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                      {item.descriptionFa}
                    </p>
                  </div>

                  {/* Highlighted Gameplay Buff Pill */}
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent)]/35 text-[var(--accent-strong)] text-[11px] font-extrabold">
                      <BuffIcon size={13} className="shrink-0" />
                      <span>{item.effectDescriptionFa || item.buffFa}</span>
                    </span>
                  </div>
                </div>

                {/* C. Tactile Action Footer */}
                <div className="px-4 pb-4 pt-0">
                  {isOwned ? (
                    isEquipped ? (
                      <button
                        type="button"
                        onClick={() => handleToggle(item.id)}
                        onMouseEnter={() => playHover()}
                        disabled={isProcessing}
                        className="ui-btn w-full min-h-[44px] h-11 rounded-xl text-xs font-extrabold border-[1.5px] border-[var(--border-control)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] text-[var(--text-primary)]"
                      >
                        <span>{isProcessing ? 'در حال اعمال...' : 'برداشتن از کیوسک'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleToggle(item.id)}
                        onMouseEnter={() => playHover()}
                        disabled={isProcessing}
                        className="ui-btn w-full min-h-[44px] h-11 rounded-xl text-xs font-extrabold border-[1.5px] border-emerald-500/45 bg-[var(--success-soft)] hover:bg-emerald-500/20 text-[var(--success)]"
                      >
                        <Sparkles size={15} className="shrink-0" />
                        <span>{isProcessing ? 'در حال نصب...' : 'نصب در کیوسک'}</span>
                      </button>
                    )
                  ) : canAfford ? (
                    <PrimaryButton
                      onClick={() => handleBuy(item.id)}
                      onMouseEnter={() => playHover()}
                      disabled={isProcessing}
                      className="w-full !min-h-[44px] !h-11 rounded-xl text-xs font-extrabold shadow-md"
                    >
                      <ShoppingBag size={15} className="shrink-0" />
                      <span>
                        {isProcessing
                          ? 'در حال خرید و نصب...'
                          : `خرید و نصب (${formatCoins(item.cost)} سکه)`}
                      </span>
                    </PrimaryButton>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="ui-btn ui-btn-disabled w-full min-h-[44px] h-11 rounded-xl text-xs font-bold border border-[var(--border-soft)] bg-[var(--surface-elevated)] text-[var(--text-muted)]"
                    >
                      <Lock size={14} className="shrink-0" />
                      <span>{formatCoins(missingCoins)} سکه دیگر نیاز است</span>
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
