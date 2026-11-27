/**
 * Loading Shimmer Skeleton for Midnight Cafe
 */

import React from 'react';

export default function Skeleton({ className = '', height = 'h-5', width = 'w-full' }) {
  return <div className={`ui-skeleton ${height} ${width} ${className}`} />;
}
