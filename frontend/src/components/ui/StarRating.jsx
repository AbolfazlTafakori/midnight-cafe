/**
 * 1-to-3 Star Rating Component for Midnight Cafe Shift Progression
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function StarRating({ stars = 0, maxStars = 3, size = 'md', className = '' }) {
  const sizeMap = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-9 h-9'
  }[size] || 'w-6 h-6';

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {Array.from({ length: maxStars }).map((_, idx) => {
        const isFilled = idx < stars;
        return (
          <motion.div
            key={idx}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: isFilled ? 1.1 : 1, opacity: 1 }}
            transition={{ delay: idx * 0.12, type: 'spring', stiffness: 350, damping: 20 }}
          >
            <Star
              className={`${sizeMap} transition-colors duration-300 ${
                isFilled
                  ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]'
                  : 'text-[var(--border-strong)] fill-transparent'
              }`}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
