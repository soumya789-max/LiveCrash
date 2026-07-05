import React from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Tags, ShieldAlert, Navigation, Database, Bell } from 'lucide-react';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';

const steps = [
  { id: 1, name: 'Email', desc: 'Inquiry Ingestion', icon: Mail, color: 'text-orange-400 border-orange-500/30' },
  { id: 2, name: 'OCR', desc: 'Tariff Parsing', icon: FileText, color: 'text-cyan-400 border-cyan-500/30' },
  { id: 3, name: 'AI Classify', desc: 'Code Extraction', icon: Tags, color: 'text-purple-400 border-purple-500/30' },
  { id: 4, name: 'Risk Alert', desc: 'ETA Delay Check', icon: ShieldAlert, color: 'text-amber-400 border-amber-500/30' },
  { id: 5, name: 'Route Opt', desc: 'Tariff Selection', icon: Navigation, color: 'text-indigo-400 border-indigo-500/30' },
  { id: 6, name: 'ERP Sync', desc: 'Database Write', icon: Database, color: 'text-teal-400 border-teal-500/30' },
  { id: 7, name: 'Client Alert', desc: 'Auto Dispatch', icon: Bell, color: 'text-rose-400 border-rose-500/30' }
];

export default function Workflow() {
  return (
    <section id="solutions" className="py-28 sm:py-36 bg-brand-navy text-white relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-orange/5 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-navy-light/40 blur-3xl pointer-events-none -z-10" />

      <Container>
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-24">
          <SectionHeading 
            badge="OPERATIONAL INTEGRATION"
            title="The automated shipping pipeline."
            description="From initial pricing mailbags to downstream ERP logs, watch how our AI nodes process decisions without manual keystrokes."
            className="text-white [&_h2]:text-white [&_p]:text-slate-400"
          />
        </div>

        {/* Horizontal Workflow for Desktop */}
        <div className="hidden xl:block relative max-w-6xl mx-auto py-10 select-none">
          {/* Animated Glowing Connection Line */}
          <svg className="absolute top-[80px] left-0 w-full h-[6px] pointer-events-none" fill="none">
            <motion.line 
              x1="0" y1="3" x2="100%" y2="3" 
              stroke="#E86C42" strokeWidth="2" strokeOpacity="0.45"
              strokeDasharray="8,8"
              initial={{ strokeDashoffset: 100 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            />
          </svg>

          <div className="grid grid-cols-7 gap-4 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center text-center group cursor-default"
                >
                  {/* Glowing Node Circle */}
                  <div className={`h-16 w-16 rounded-2xl border ${step.color} bg-slate-950/60 backdrop-blur-xl shadow-xl flex items-center justify-center group-hover:border-brand-orange/60 transition duration-300`}>
                    <Icon size={22} className="transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <h3 className="mt-6 text-sm font-bold text-white tracking-tight leading-none">
                    {step.name}
                  </h3>
                  
                  <p className="mt-2 text-[10px] text-slate-400 font-bold tracking-wider uppercase leading-relaxed max-w-[110px] px-1 font-mono">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Vertical Workflow for Mobile & Tablets */}
        <div className="xl:hidden relative max-w-sm mx-auto pl-8 border-l border-white/10 flex flex-col gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="relative flex items-center gap-4 p-4.5 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl"
              >
                {/* Connection Indicator Bullet */}
                <span className="absolute -left-[38px] top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border-2 border-brand-navy bg-brand-orange ring-4 ring-brand-orange/15 shrink-0" />
                
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950/50 border border-white/5 shrink-0">
                  <Icon size={18} className={step.color.split(' ')[0]} />
                </span>
                
                <div>
                  <h3 className="text-sm font-bold text-white leading-none">{step.name}</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono mt-1.5">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
