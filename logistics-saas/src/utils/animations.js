/**
 * Unified animation variants and spring parameters for Framer Motion.
 */

export const springTransition = {
  type: 'spring',
  stiffness: 90,
  damping: 15,
  mass: 0.8
};

export const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] // Custom Stripe-like cubic-bezier ease out
    }
  }
};

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
};
