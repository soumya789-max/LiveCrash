import React from 'react';

/**
 * Renders a global, tactile noise/grain layer overlay to establish premium print-like aesthetics.
 * Uses a hardware-accelerated mix-blend-overlay mode at minimal opacity.
 */
export default function NoiseLayer() {
  return (
    <div 
      className="fixed inset-0 w-full h-full opacity-[0.035] pointer-events-none z-[999] mix-blend-overlay bg-repeat"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }}
    />
  );
}
