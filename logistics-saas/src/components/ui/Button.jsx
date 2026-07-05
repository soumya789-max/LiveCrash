import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

/**
 * Reusable Button component styled with spring hover elevation lifts (2px) and tap clicks.
 */
export default function Button({ children, className, variant = 'primary', type = 'button', ...props }) {
  const baseStyles = "inline-flex items-center justify-center rounded-full text-xs font-bold tracking-widest uppercase transition-colors duration-250 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-orange/30 focus:ring-offset-2 outline-none";
  
  const variants = {
    primary: "bg-brand-navy text-white hover:bg-brand-navy-light px-7 py-3.5 shadow-md shadow-brand-navy/10",
    orange: "bg-brand-orange text-white hover:bg-orange-400 px-7 py-3.5 shadow-md shadow-brand-orange/20",
    secondary: "border border-brand-navy/10 bg-white/60 text-brand-navy hover:bg-white hover:border-brand-navy/20 px-7 py-3.5",
    minimal: "text-brand-navy hover:text-brand-orange bg-transparent px-3 py-2"
  };

  return (
    <motion.button
      type={type}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
