import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * Reusable Card component with clean, minimal layout styling and subtle elevations.
 */
export default function Card({ children, className, hoverElevate = true, ...props }) {
  return (
    <motion.div
      whileHover={hoverElevate ? { y: -4, boxShadow: '0 20px 40px -12px rgba(29, 40, 70, 0.05)' } : {}}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "rounded-3xl border border-[rgba(18,18,18,0.06)] bg-white p-6 sm:p-8 shadow-sm transition-shadow duration-300",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
