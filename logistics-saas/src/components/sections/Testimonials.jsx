import React from 'react';
import { TESTIMONIALS } from '../../utils/constants';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import Card from '../ui/Card';

export default function Testimonials() {
  // Split testimonials into 3 columns for masonry distribution
  const col1 = [TESTIMONIALS[0], TESTIMONIALS[3], TESTIMONIALS[0], TESTIMONIALS[3]];
  const col2 = [TESTIMONIALS[1], TESTIMONIALS[4], TESTIMONIALS[1], TESTIMONIALS[4]];
  const col3 = [TESTIMONIALS[2], TESTIMONIALS[5], TESTIMONIALS[2], TESTIMONIALS[5]];

  return (
    <section className="py-28 sm:py-36 bg-bg-primary relative overflow-hidden select-none">
      {/* Inline styles for vertical infinite scrolling columns */}
      <style>{`
        @keyframes scroll-col-y {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .testimonial-col-anim {
          display: flex;
          flex-direction: column;
          gap: 24px;
          animation: scroll-col-y 35s linear infinite;
        }
        .testimonial-col-anim:hover {
          animation-play-state: paused;
        }
      `}</style>

      <Container>
        {/* Header */}
        <SectionHeading 
          badge="Operational Proof"
          title="Validation from global coordinators."
          description="Read how supply chain architects, customs brokers, and VP operators achieve high-speed dispatch goals."
        />

        {/* Masonry layout container */}
        <div className="h-[600px] overflow-hidden relative max-w-5xl mx-auto rounded-3xl border border-[rgba(18,18,18,0.06)] bg-bg-secondary/40 p-6 flex gap-6">
          {/* Top and Bottom Fading Gradients to blur edges */}
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-bg-primary to-transparent z-25 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bg-primary to-transparent z-25 pointer-events-none" />

          {/* Column 1 */}
          <div className="flex-1 h-full overflow-hidden">
            <div className="testimonial-col-anim">
              {col1.map((t, idx) => (
                <TestimonialCard key={idx} testimonial={t} />
              ))}
            </div>
          </div>

          {/* Column 2 (Hidden on mobile) */}
          <div className="hidden sm:block flex-1 h-full overflow-hidden">
            <div className="testimonial-col-anim" style={{ animationDelay: '-8s' }}>
              {col2.map((t, idx) => (
                <TestimonialCard key={idx} testimonial={t} />
              ))}
            </div>
          </div>

          {/* Column 3 (Hidden on mobile/tablet) */}
          <div className="hidden lg:block flex-1 h-full overflow-hidden">
            <div className="testimonial-col-anim" style={{ animationDelay: '-16s' }}>
              {col3.map((t, idx) => (
                <TestimonialCard key={idx} testimonial={t} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function TestimonialCard({ testimonial }) {
  return (
    <Card 
      hoverElevate={false}
      className="bg-white border border-[rgba(18,18,18,0.06)] p-5.5 flex flex-col justify-between shadow-sm cursor-default hover:border-brand-orange/20 hover:shadow-md transition-all duration-300"
    >
      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-medium italic">
        {testimonial.text}
      </p>
      
      <div className="mt-5 flex items-center gap-3 border-t border-[rgba(18,18,18,0.05)] pt-4">
        <div className={`h-9 w-9 rounded-xl ${testimonial.avatarBg} flex items-center justify-center font-bold text-xs shrink-0 shadow-sm`}>
          {testimonial.avatar}
        </div>
        <div className="overflow-hidden">
          <h4 className="text-xs font-bold text-brand-navy truncate">{testimonial.name}</h4>
          <p className="text-[9px] text-text-muted font-bold tracking-wider uppercase truncate mt-0.5">
            {testimonial.role} · <span className="text-brand-orange">{testimonial.company}</span>
          </p>
        </div>
      </div>
    </Card>
  );
}
