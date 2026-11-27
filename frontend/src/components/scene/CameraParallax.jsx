/**
 * Camera Parallax Wrapper for 2.5D Depth in Midnight Cafe
 */

import React from 'react';
import { useParallaxPointer } from '../../hooks/useParallaxPointer';

export default function CameraParallax({ factor = 0.1, children, className = '', style = {} }) {
  const offset = useParallaxPointer(22);

  const tx = (offset.x * factor).toFixed(2);
  const ty = (offset.y * factor).toFixed(2);

  return (
    <div
      className={`transition-transform duration-75 ease-out will-change-transform ${className}`}
      style={{
        transform: `translate3d(${tx}px, ${ty}px, 0)`,
        ...style
      }}
    >
      {children}
    </div>
  );
}
