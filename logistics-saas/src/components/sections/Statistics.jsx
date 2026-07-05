import React from 'react';
import { useInView } from 'react-intersection-observer';
import { useCountUp } from '../../hooks/useCountUp';
import Container from '../layout/Container';
import Card from '../ui/Card';

/**
 * Statistics section displaying animated metrics.
 * Triggers counting once when scrolled into view.
 */
export default function Statistics() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15
  });

  // Calculate stats values (scale float values up to count, then divide)
  const rawAccuracy = useCountUp(986, 2000, inView);
  const rawWork = useCountUp(70, 2000, inView);
  const rawSpeed = useCountUp(48, 2000, inView);
  const rawShipments = useCountUp(12, 2000, inView);

  const accuracy = (rawAccuracy / 10).toFixed(1);
  const speed = (rawSpeed / 10).toFixed(1);

  return (
    <section ref={ref} className="py-24 bg-bg-secondary border-y border-[rgba(18,18,18,0.06)]">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {/* Stat 1 */}
          <Card hoverElevate={false} className="text-center sm:text-left">
            <div className="text-4xl sm:text-5xl font-extrabold text-brand-navy font-sans tracking-tight">
              {accuracy}%
            </div>
            <div className="mt-2 text-sm font-bold text-text-primary">
              Prediction Accuracy
            </div>
            <div className="mt-1 text-xs text-text-muted leading-relaxed font-medium">
              Precision of HTS classification and cargo delay forecasts.
            </div>
          </Card>

          {/* Stat 2 */}
          <Card hoverElevate={false} className="text-center sm:text-left">
            <div className="text-4xl sm:text-5xl font-extrabold text-brand-navy font-sans tracking-tight">
              {rawWork}%
            </div>
            <div className="mt-2 text-sm font-bold text-text-primary">
              Manual Work Reduced
            </div>
            <div className="mt-1 text-xs text-text-muted leading-relaxed font-medium">
              Operational tasks executed autonomously by AI agents.
            </div>
          </Card>

          {/* Stat 3 */}
          <Card hoverElevate={false} className="text-center sm:text-left">
            <div className="text-4xl sm:text-5xl font-extrabold text-brand-navy font-sans tracking-tight">
              {speed}x
            </div>
            <div className="mt-2 text-sm font-bold text-text-primary">
              Faster Operations
            </div>
            <div className="mt-1 text-xs text-text-muted leading-relaxed font-medium">
              Rate request replies and customs filing processing cycles.
            </div>
          </Card>

          {/* Stat 4 */}
          <Card hoverElevate={false} className="text-center sm:text-left">
            <div className="text-4xl sm:text-5xl font-extrabold text-brand-navy font-sans tracking-tight">
              {rawShipments}M+
            </div>
            <div className="mt-2 text-sm font-bold text-text-primary">
              Shipments Processed
            </div>
            <div className="mt-1 text-xs text-text-muted leading-relaxed font-medium">
              Cargo containers monitored across ocean and road networks.
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
