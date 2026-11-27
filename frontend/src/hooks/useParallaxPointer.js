/**
 * 2.5D Parallax Pointer & Camera Tilt Hook for Midnight Cafe
 * Maps mouse and touch movement to smooth normalized (-1 to 1) offset values
 */

import { useState, useEffect, useRef } from 'react';

export function useParallaxPointer(maxTilt = 18, damping = 0.08) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const handlePointerMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? innerWidth / 2;
      const clientY = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? innerHeight / 2;

      // Normalized coordinates (-1 to 1) from viewport center
      const normX = ((clientX - innerWidth / 2) / (innerWidth / 2));
      const normY = ((clientY - innerHeight / 2) / (innerHeight / 2));

      targetRef.current = {
        x: Math.max(-1, Math.min(1, normX)) * maxTilt,
        y: Math.max(-1, Math.min(1, normY)) * maxTilt
      };
    };

    const handlePointerLeave = () => {
      targetRef.current = { x: 0, y: 0 };
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('mouseleave', handlePointerLeave);

    const loop = () => {
      // Linear interpolation with damping
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * damping;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * damping;

      setOffset({
        x: currentRef.current.x,
        y: currentRef.current.y
      });

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [maxTilt, damping]);

  return offset;
}
