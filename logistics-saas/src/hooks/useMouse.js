import { useEffect } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

/**
 * Custom hook that tracks cursor position using GPU-accelerated Framer Motion spring values.
 * Provides Stripe/Linear-grade smooth follow mechanics for spotlights.
 */
export function useMouse() {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Smooth spring configuration settings
  const springConfig = { damping: 40, stiffness: 300, mass: 0.5 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return { x: mouseXSpring, y: mouseYSpring };
}
