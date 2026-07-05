import React from 'react';
import { Cpu, ShieldCheck, RefreshCcw } from 'lucide-react';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import Card from '../ui/Card';

const benefitsList = [
  {
    icon: Cpu,
    title: 'High-Precision OCR Parsing',
    desc: 'Extract rate metrics, HTS customs classifications, and client booking parameters with a certified 99.8% precision accuracy, reducing manual keying errors to zero.',
    color: 'text-orange-500 bg-orange-50'
  },
  {
    icon: ShieldCheck,
    title: 'SOC2 & HIPAA Compliance',
    desc: 'Your logistics emails and tariff records are guarded under enterprise-grade encryption. Strict data privacy guarantees no leakages between carrier contracts.',
    color: 'text-cyan-600 bg-cyan-50'
  },
  {
    icon: RefreshCcw,
    title: 'Bridges Legacy ERP Systems',
    desc: 'Integrate directly with systems like CargoWise, SAP, Oracle, and local CRM databases. Sync shipments automatically without rebuilding your existing pipeline.',
    color: 'text-indigo-600 bg-indigo-50'
  }
];

export default function Benefits() {
  return (
    <section className="py-28 sm:py-36 bg-bg-secondary relative overflow-hidden">
      <Container>
        {/* Header */}
        <SectionHeading 
          badge="Key Advantages"
          title="Designed for scaling freight operations."
          description="Consolidate carrier channels, classify documents, and update records across legacy databases securely."
        />

        {/* 3 Columns */}
        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          {benefitsList.map((b, index) => {
            const Icon = b.icon;
            return (
              <Card
                key={index}
                className="flex flex-col items-start hover:border-brand-orange/20 transition-all duration-300"
              >
                {/* Icon wrapper */}
                <div className={`h-12 w-12 rounded-2xl ${b.color} flex items-center justify-center shadow-sm`}>
                  <Icon size={22} />
                </div>
                
                <h3 className="mt-6 text-lg sm:text-xl font-bold text-brand-navy font-sans tracking-tight leading-none">
                  {b.title}
                </h3>
                
                <p className="mt-3.5 text-sm sm:text-base text-text-secondary leading-relaxed font-medium">
                  {b.desc}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
