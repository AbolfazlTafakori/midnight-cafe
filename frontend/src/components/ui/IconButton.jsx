/**
 * Icon Button with Tactile Feedback for Midnight Cafe
 */

import React from 'react';
import { motion } from 'framer-motion';

export default function IconButton({
  icon: Icon,
  children,
  onClick,
  active = false,
  disabled = false,
  title = '',
  className = '',
  size = 'md',
  ...props
}) {
  const sizeClasses = {
    sm: 'w-8 h-8 !p-0',
    md: 'w-9 h-9 !p-0',
    lg: 'w-10 h-10 !p-0'
  }[size] || 'w-9 h-9 !p-0';

  const iconSize = size === 'sm' ? 18 : size === 'lg' ? 22 : 19;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      className={`ui-btn ui-icon-btn ${active ? 'ui-btn-selected' : 'ui-btn-secondary'} ${sizeClasses} rounded-xl shrink-0 ${className}`}
      {...props}
    >
      {Icon && (
        React.isValidElement(Icon) ? (
          Icon
        ) : (
          <Icon
            size={iconSize}
            strokeWidth={2}
            className={`shrink-0 ${active ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'} transition-colors`}
          />
        )
      )}
      {children}
    </motion.button>
  );
}
