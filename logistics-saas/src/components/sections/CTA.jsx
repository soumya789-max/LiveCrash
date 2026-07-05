import React, { useState } from 'react';
import Container from '../layout/Container';
import Button from '../ui/Button';

/**
 * Clean, high-impact CTA section with email newsletter input.
 */
export default function CTA() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-28 sm:py-36 bg-bg-primary relative overflow-hidden">
      <Container>
        <div className="relative rounded-3xl bg-brand-navy p-8 sm:p-14 md:p-16 overflow-hidden max-w-5xl mx-auto shadow-2xl">
          {/* Subtle background ambient glows */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-orange/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-brand-navy-light/30 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-[44px] font-extrabold tracking-tight text-white leading-[1.1]">
              Ready to deploy your AI workforce?
            </h2>
            <p className="mt-4.5 text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed font-medium">
              Join leading freight forwarders and NVOCCs automating their quoting, OCR, and customs filing pipelines.
            </p>

            {subscribed ? (
              <div className="mt-8 rounded-xl bg-white/5 border border-white/10 px-6 py-3.5 text-xs sm:text-sm font-bold text-brand-orange">
                ✓ Check your inbox to configure your first autonomous agents!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-md">
                <input 
                  required
                  type="email"
                  placeholder="operator@shippingnetwork.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-orange/30 focus:border-brand-orange transition"
                />
                <Button 
                  type="submit" 
                  variant="orange"
                  className="py-3.5 px-6 text-xs font-bold uppercase tracking-wider shrink-0"
                >
                  Get Started
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
