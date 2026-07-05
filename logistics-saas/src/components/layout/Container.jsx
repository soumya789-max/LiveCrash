import React from 'react';
import { cn } from '../../utils/helpers';

/**
 * Common layout wrapper to bound content inside the responsive 12-column 1440px grid structure.
 */
export default function Container({ children, className }) {
  return (
    <div className={cn("max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16 w-full", className)}>
      {children}
    </div>
  );
}
