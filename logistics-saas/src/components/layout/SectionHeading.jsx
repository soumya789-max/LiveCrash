import React from 'react';
import Badge from '../ui/Badge';
import { cn } from '../../utils/helpers';

/**
 * Reusable SectionHeading component with Stripe-grade typography proportions.
 * Supports center or left text configurations.
 */
export default function SectionHeading({ badge, title, description, align = 'center', className }) {
  return (
    <div className={cn(
      "max-w-3xl flex flex-col mb-16 sm:mb-20",
      align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left',
      className
    )}>
      {badge && <Badge variant="orange" className="mb-5">{badge}</Badge>}
      <h2 className="text-3xl sm:text-[44px] font-extrabold tracking-tight text-brand-navy leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[17px] text-text-secondary leading-relaxed font-medium">
          {description}
        </p>
      )}
    </div>
  );
}
