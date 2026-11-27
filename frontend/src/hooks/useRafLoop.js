/**
 * RequestAnimationFrame Loop Hook for Fluid Weather & Particle Simulation
 */

import { useEffect, useRef } from 'react';

export function useRafLoop(callback, isActive = true) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    if (!isActive) return;

    let animId;
    let lastTime = performance.now();

    const loop = (currentTime) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (callbackRef.current) {
        callbackRef.current(delta, currentTime);
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isActive]);
}
