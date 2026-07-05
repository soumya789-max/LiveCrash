import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * Reusable frosted glass panel component utilizing backdrop filters.
 */
export default function GlassCard({ children, className, hoverElevate = true, ...props }) {
  return (
    <motion.div
      whileHover={hoverElevate ? { y: -4, borderColor: 'rgba(232, 108, 66, 0.2)' } : {}}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "rounded-3xl border border-white/20 bg-white/45 backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-brand-navy/2 transition-colors duration-300",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
