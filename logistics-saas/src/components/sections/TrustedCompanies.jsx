import React from 'react';
import { TRUSTED_COMPANIES } from '../../utils/constants';
import Container from '../layout/Container';

/**
 * TrustedCompanies section displaying monochrome enterprise client logos with subtle hover animations.
 */
export default function TrustedCompanies() {
  return (
    <section className="bg-bg-primary border-t border-[rgba(18,18,18,0.06)] py-12 select-none overflow-hidden">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em] font-mono shrink-0">
            Trusted by operators at global networks
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-brand-navy/30 hover:text-brand-navy/60 transition-colors duration-300">
            {TRUSTED_COMPANIES.map((company, index) => (
              <span key={index} className="text-base sm:text-lg font-black tracking-widest uppercase cursor-default hover:text-brand-orange/60 transition-colors duration-200">
                {company.name}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
