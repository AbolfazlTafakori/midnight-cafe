/**
 * SideDock Navigation Menu for Midnight Cafe
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Map, ShoppingBag, Users, BookOpen } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { useSound } from '../../context/SoundContext';

export default function SideDock({ className = '' }) {
  const { setActiveModal } = useGame();
  const { playClick } = useSound();

  const dockItems = [
    { id: 'nightMap', label: 'نقشه شب‌ها', icon: Map, color: 'text-amber-400' },
    { id: 'shop', label: 'فروشگاه دکور', icon: ShoppingBag, color: 'text-pink-400' },
    { id: 'album', label: 'آلبوم مشتری‌ها', icon: Users, color: 'text-sky-400' },
    { id: 'codex', label: 'دفترچه دستورات', icon: BookOpen, color: 'text-emerald-400' }
  ];

  return (
    <div className={`flex flex-wrap items-center justify-center gap-2.5 p-2 rounded-2xl bg-[var(--surface)] border border-[var(--border-soft)] shadow-xl ${className}`}>
      {dockItems.map((item) => {
        const Icon = item.icon;
        return (
          <motion.button
            key={item.id}
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              playClick();
              setActiveModal(item.id);
            }}
            className="ui-btn flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <Icon className={`w-4 h-4 ${item.color} shrink-0`} />
            <span>{item.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
