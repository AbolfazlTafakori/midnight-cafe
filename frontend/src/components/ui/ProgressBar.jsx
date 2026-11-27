/**
 * Progress Bar Component for Midnight Cafe (Patience, XP, Shift Completion)
 */

import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressBar({
  value = 0,
  max = 100,
  color = null,
  height = 'h-2.5',
  className = ''
}) {
  const percentage = Math.max(0, Math.min(100, (value / (max || 1)) * 100));

  return (
    <div className={`ui-progress ${height} ${className}`}>
      <motion.div
        className="ui-progress-fill"
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        style={color ? { background: color } : {}}
      />
    </div>
  );
}
