/**
 * Smooth Animated Number Hook for Midnight Cafe Coins & XP
 */

import { useState, useEffect, useRef } from 'react';
import { easeOutCubic } from '../utils/easing';

export function useAnimatedNumber(targetValue = 0, duration = 650) {
  const [displayValue, setDisplayValue] = useState(targetValue);
  const startValueRef = useRef(targetValue);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const startVal = displayValue;
    const endVal = targetValue;
    if (startVal === endVal) return;

    startValueRef.current = startVal;
    startTimeRef.current = performance.now();

    let animId;
    const update = (now) => {
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);
      const current = Math.round(startVal + (endVal - startVal) * eased);
      setDisplayValue(current);

      if (progress < 1) {
        animId = requestAnimationFrame(update);
      }
    };

    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [targetValue, duration]);

  return displayValue;
}
