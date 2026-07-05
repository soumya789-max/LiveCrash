import React from 'react';
import { cn } from '../../utils/helpers';

/**
 * Reusable Badge label styled with modular colors and tracking layouts.
 */
export default function Badge({ children, className, variant = 'orange' }) {
  const baseStyles = "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] font-mono border shrink-0";
  
  const variants = {
    orange: "border-brand-orange/20 bg-brand-orange/5 text-brand-orange",
    navy: "border-brand-navy/10 bg-brand-navy/5 text-brand-navy",
    white: "border-white/10 bg-white/5 text-white"
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)}>
      {children}
    </span>
  );
}
