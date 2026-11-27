/**
 * Stylized Empty State for Midnight Cafe
 */

import React from 'react';
import { Coffee } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Coffee,
  title = 'اطلاعاتی یافت نشد',
  description = 'موردی برای نمایش در این بخش وجود ندارد.',
  className = ''
}) {
  return (
    <div className={`ui-empty ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-soft)] flex items-center justify-center text-[var(--accent)] mb-3 shadow-inner">
        <Icon className="w-7 h-7" />
      </div>
      <h4 className="font-extrabold text-sm text-[var(--text-primary)] mb-1">{title}</h4>
      <p className="text-xs text-[var(--text-muted)] max-w-xs">{description}</p>
    </div>
  );
}
