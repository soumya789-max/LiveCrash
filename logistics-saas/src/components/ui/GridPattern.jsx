import React from 'react';

/**
 * Renders a subtle, minimal grid dot pattern commonly used in premium developer SaaS platforms.
 */
export default function GridPattern() {
  return (
    <div 
      className="absolute inset-0 -z-10 w-full h-full opacity-[0.04] pointer-events-none select-none"
      style={{
        backgroundImage: 'radial-gradient(rgba(18, 18, 18, 0.15) 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }}
    />
  );
}
