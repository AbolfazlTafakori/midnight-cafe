/**
 * Ghost Secondary Button for Midnight Cafe
 */

import React from 'react';
import { motion } from 'framer-motion';

export default function GhostButton({
  children,
  onClick,
  disabled = false,
  icon: Icon,
  className = '',
  size = 'md',
  ...props
}) {
  const sizeClasses = {
    sm: 'py-1.5 px-3 text-xs',
    md: 'py-2 px-4 text-sm',
    lg: 'py-3 px-6 text-base'
  }[size] || 'py-2 px-4 text-sm';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={`ui-btn ui-btn-ghost ${sizeClasses} ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4 shrink-0" />}
      {children}
    </motion.button>
  );
}
