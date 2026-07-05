import { useState, useEffect } from 'react';

/**
 * Custom React Hook to animate numeric counters upwards.
 * 
 * @param {number|string} target - The final target value to count to
 * @param {number} duration - Total duration of the animation in milliseconds
 * @param {boolean} trigger - Set to true to start the counter
 */
export function useCountUp(target, duration = 2500, trigger = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return undefined;
    
    const parsedTarget = parseInt(target, 10);
    if (isNaN(parsedTarget)) {
      return undefined;
    }

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      setCount(Math.floor(progress * parsedTarget));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [target, duration, trigger]);

  return count;
}
