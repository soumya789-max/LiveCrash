import React from 'react';
import { PRICING_TIERS, COMPARISON_FEATURES } from '../../utils/constants';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { Check } from 'lucide-react';
import { cn } from '../../utils/helpers';

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 sm:py-36 bg-bg-secondary relative overflow-hidden">
      <Container>
        {/* Header */}
        <SectionHeading 
          badge="Pricing Plans"
          title="Transparent pricing for teams of all sizes."
          description="Select a tier to scale your operations. No hidden fees or onboarding surcharges."
        />

        {/* Pricing Cards Grid */}
        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto items-stretch mb-20">
          {PRICING_TIERS.map((tier) => {
            // Check if this is the highlighted tier (Enterprise)
            const isHighlighted = tier.name === 'Enterprise';

            return (
              <Card
                key={tier.name}
                hoverElevate={true}
                className={cn(
                  "flex flex-col justify-between p-6 sm:p-8 rounded-3xl border transition-all duration-300 relative",
                  isHighlighted 
                    ? "bg-brand-navy text-white border-brand-orange/40 shadow-xl shadow-brand-navy/15 scale-102 z-10" 
                    : "bg-white text-text-primary border-[rgba(18,18,18,0.06)]"
                )}
              >
                {isHighlighted && (
                  <Badge variant="orange" className="absolute top-5 right-5">
                    RECOMMENDED
                  </Badge>
                )}

                <div>
                  <h3 className="text-xl font-bold font-sans tracking-tight leading-none">
                    {tier.name}
                  </h3>
                  <p className={cn("text-xs mt-2 font-medium", isHighlighted ? "text-slate-300" : "text-text-muted")}>
                    {tier.desc}
                  </p>
                  
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold font-sans tracking-tight">{tier.price}</span>
                    {tier.price !== 'Custom' && (
                      <span className={cn("text-xs font-bold", isHighlighted ? "text-slate-400" : "text-text-muted")}>/ month</span>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="mt-8 grid gap-3 text-xs sm:text-sm">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 font-medium">
                        <Check size={14} className={isHighlighted ? "text-brand-orange" : "text-brand-navy"} />
                        <span className={isHighlighted ? "text-slate-200" : "text-text-secondary"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a href="#contact" className="w-full">
                    <Button 
                      variant={isHighlighted ? 'orange' : 'primary'} 
                      className="w-full py-3.5 text-center text-xs font-bold uppercase tracking-wider"
                    >
                      {tier.cta}
                    </Button>
                  </a>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <div className="max-w-4xl mx-auto mt-24">
          <h3 className="text-lg font-bold text-brand-navy font-sans mb-6 text-center">
            Compare Feature Capabilities
          </h3>
          
          <div className="rounded-2xl border border-[rgba(18,18,18,0.06)] bg-white overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[rgba(18,18,18,0.06)] bg-bg-secondary/40 text-text-muted font-bold font-mono tracking-wider uppercase">
                  <th className="p-4.5">Capabilities</th>
                  <th className="p-4.5">Starter</th>
                  <th className="p-4.5">Growth</th>
                  <th className="p-4.5">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_FEATURES.map((item, idx) => (
                  <tr key={idx} className="border-b border-[rgba(18,18,18,0.04)] last:border-0 hover:bg-slate-50/50 transition">
                    <td className="p-4.5 font-semibold text-brand-navy">{item.name}</td>
                    <td className="p-4.5 text-text-secondary font-medium">{item.starter}</td>
                    <td className="p-4.5 text-text-secondary font-medium">{item.growth}</td>
                    <td className="p-4.5 text-brand-orange font-bold">{item.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}
