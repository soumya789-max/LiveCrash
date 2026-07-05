import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Standard utility function to merge Tailwind classes cleanly without conflicts.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
