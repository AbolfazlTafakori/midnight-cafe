/**
 * Screen & Component Shake Container (Overflow-Clipped so Shake Never Flashes Scrollbar)
 */

import React from 'react';
import { motion } from 'framer-motion';

export default function ErrorShake({ trigger = false, children, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        animate={
          trigger
            ? {
                x: [0, -10, 10, -7, 7, -3, 3, 0],
                transition: { duration: 0.42 }
              }
            : { x: 0 }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
