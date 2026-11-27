/**
 * Confetti Celebration for Shift Completion & Level-Up in Midnight Cafe
 */

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function ConfettiBurst({ trigger = false }) {
  useEffect(() => {
    if (trigger) {
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#FBBF24', '#38BDF8', '#EC4899', '#10B981']
        });
      } catch (e) {
        console.warn('Confetti burst notice:', e);
      }
    }
  }, [trigger]);

  return null;
}
