import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Compass, PhoneCall, Database, LineChart, Globe, MapPin, Play, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/helpers';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import Badge from '../ui/Badge';

const features = [
  {
    title: 'AI Email Automation',
    desc: 'Onboard autonomous agents to read, parse, and respond to incoming rate inquiries in real time. Standardizes unstructured emails into structured pricing bids.',
    icon: Mail,
    tag: 'Inbox Intelligence',
    widget: 'email'
  },
  {
    title: 'Autonomous Shipment Tracking',
    desc: 'Verify container coordinates directly via satellite feeds and port schedule APIs. Auto-detect customs holds and notify ground dispatchers instantly.',
    icon: Compass,
    tag: 'Telemetry Core',
    widget: 'tracking'
  },
  {
    title: 'VoIP Voice AI Agents',
    desc: 'Tired of waiting on hold? Our AI voice workers automatically dial port terminals and ocean carriers to check slot statuses, recording verified details.',
    icon: PhoneCall,
    tag: 'VoIP Dispatches',
    widget: 'voice'
  },
  {
    title: 'Freight Knowledge Base',
    desc: 'Integrate ocean carrier contract tariffs, local customs guidelines, and harbor fees into a unified vector search engine for instant compliance queries.',
    icon: Database,
    tag: 'RAG Tariff Search',
    widget: 'kb'
  },
  {
    title: 'Predictive Transit Analytics',
    desc: 'Forecast delays, port strikes, and weather disruptions. Predict ETA values with 98.6% precision to coordinate downstream warehouse drayage.',
    icon: LineChart,
    tag: 'Risk Forecasting',
    widget: 'analytics'
  },
  {
    title: 'Multimodal Route Optimizer',
    desc: 'Compare spot prices across ocean, rail, and road freight. Instantly draft optimal multimodal routes that save transit hours and reduce carbon footprint.',
    icon: Globe,
    tag: 'Route Optimization',
    widget: 'routing'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-28 sm:py-36 bg-bg-secondary relative overflow-hidden">
      <Container>
        {/* Header */}
        <SectionHeading 
          badge="Product Capabilities"
          title="Autonomous operations for every freight handler."
          description="Ditch manual copy-pasting. Deploy purpose-built AI workers to oversee rate requests, documents, phone logs, and customs filings."
        />

        {/* Alternating Feature List */}
        <div className="flex flex-col gap-28 sm:gap-36 max-w-6xl mx-auto">
          {features.map((f, index) => {
            const Icon = f.icon;
            const isOdd = index % 2 === 1;

            return (
              <div 
                key={index} 
                className="grid gap-12 lg:grid-cols-12 items-center"
              >
                {/* Copy side */}
                <div className={cn("lg:col-span-5 flex flex-col items-start", isOdd ? "lg:order-last" : "")}>
                  <Badge variant="navy" className="mb-4">{f.tag}</Badge>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
                      <Icon size={18} />
                    </span>
                    <h3 className="text-2xl font-bold tracking-tight text-brand-navy font-sans">
                      {f.title}
                    </h3>
                  </div>
                  <p className="mt-4.5 text-sm sm:text-base text-text-secondary leading-relaxed font-medium">
                    {f.desc}
                  </p>
                </div>

                {/* Widget Side */}
                <div className="lg:col-span-7">
                  <motion.div 
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-3xl border border-[rgba(18,18,18,0.06)] bg-white p-5 shadow-lg shadow-brand-navy/2 overflow-hidden select-none"
                  >
                    <WidgetRenderer type={f.widget} />
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/**
 * Renders high-fidelity interactive mini-dashboard mockups for each product feature.
 */
function WidgetRenderer({ type }) {
  switch (type) {
    case 'email':
      return (
        <div className="text-xs font-sans">
          <div className="flex items-center justify-between border-b border-[rgba(18,18,18,0.05)] pb-3 mb-3">
            <span className="font-bold text-brand-navy">Agent Email Inbox</span>
            <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded px-1.5 py-0.5">AUTO RESOLVED</span>
          </div>
          <div className="rounded-2xl border border-[rgba(18,18,18,0.05)] bg-slate-50 p-4 leading-relaxed text-text-secondary">
            <div className="font-bold text-brand-navy mb-1">Subject: Booking Request - 20x 40GP container</div>
            <div>"Hi Vanguard Team, please quote freight rates from Ningbo to Seattle USSEA for July 14 sailing..."</div>
            <div className="mt-4 pt-3 border-t border-[rgba(18,18,18,0.05)] text-brand-navy font-semibold flex items-center gap-1.5">
              <span className="text-brand-orange">&rarr; AI Quote drafted:</span> $3,450/TEU via Maersk Line
            </div>
          </div>
        </div>
      );
    case 'tracking':
      return (
        <div className="text-xs">
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-brand-navy">Container MAEU-849102</span>
            <span className="text-[10px] text-text-muted font-bold tracking-wide uppercase">Live Satellite</span>
          </div>
          <div className="grid gap-3 relative pl-6 border-l border-brand-orange/20 ml-2">
            {[
              { time: '09:30 AM', event: 'Vessel departure Ningbo Harbor (CNSGP)', active: false },
              { time: '14:20 PM', event: 'Mid-Ocean Telemetry: 32.4°N, 142.1°W', active: true },
              { time: 'Scheduled', event: 'Port of Seattle Arrival (USSEA)', active: false }
            ].map((e, idx) => (
              <div key={idx} className="relative">
                <span className={cn(
                  "absolute -left-[30px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white",
                  e.active ? "bg-brand-orange ring-4 ring-brand-orange/15 scale-110" : "bg-slate-300"
                )} />
                <div className={cn("font-medium", e.active ? "text-brand-navy font-bold" : "text-text-muted")}>
                  {e.time} - {e.event}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 'voice':
      return (
        <div className="text-xs font-sans">
          <div className="flex items-center justify-between border-b border-[rgba(18,18,18,0.05)] pb-3 mb-3">
            <span className="font-bold text-brand-navy">VoIP Call Logging</span>
            <span className="text-[9px] font-bold text-brand-orange bg-brand-orange/5 border border-brand-orange/10 rounded px-1.5 py-0.5 animate-pulse">LIVE CONNECT</span>
          </div>
          <div className="rounded-xl border border-[rgba(18,18,18,0.05)] bg-slate-900/5 p-3 font-mono text-[10px] text-text-secondary">
            {"[Agent dialing +1800MAERSK...]\n[Carrier Interactive IVR detected: Option 3]\n[Agent Voice Query] 'Confirm ETA schedule for MAEU-849102'\n[Port Reply] 'Vessel scheduled dock USSEA July 14, 08:30 AM'"}
          </div>
          {/* Mock visual audio bars */}
          <div className="flex items-center gap-1.5 mt-4 justify-center">
            {[0.8, 0.4, 0.9, 0.5, 0.7, 0.3, 0.8, 0.4, 0.9, 0.5].map((val, idx) => (
              <span 
                key={idx} 
                className="w-1 rounded-full bg-brand-orange" 
                style={{ height: `${val * 24}px` }} 
              />
            ))}
          </div>
        </div>
      );
    case 'kb':
      return (
        <div className="text-xs">
          <div className="font-bold text-brand-navy mb-3">RAG Tariffs Vector Index</div>
          <div className="rounded-xl border border-[rgba(18,18,18,0.05)] bg-slate-900/5 p-3.5">
            <div className="flex items-center gap-1.5 font-bold text-brand-navy border-b border-[rgba(18,18,18,0.05)] pb-2 mb-2">
              <span className="text-brand-orange">Q:</span> What is harbor maintenance fee for Savannah port?
            </div>
            <div className="text-text-secondary leading-relaxed font-semibold">
              <span className="text-emerald-500 font-bold">A:</span> Savannah Port (USSAV) charges 0.125% of cargo value for Harbor Maintenance Fees (HMF) alongside a flat $120 cargo dockage fee.
            </div>
          </div>
        </div>
      );
    case 'analytics':
      return (
        <div className="text-xs">
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-brand-navy">Delay Predictions</span>
            <div className="flex items-center gap-1 text-[10px] text-amber-500 font-bold">
              <AlertTriangle size={12} /> Congestion Warning
            </div>
          </div>
          <div className="grid gap-3">
            {[
              { route: 'CNSGP &rarr; USSEA', risk: 'Low Risk', delay: '+0h', color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
              { route: 'CNSGP &rarr; USLGB', risk: 'High Congestion', delay: '+48h', color: 'text-rose-500 bg-rose-50 border-rose-100' }
            ].map((r, idx) => (
              <div key={idx} className="rounded-xl border border-[rgba(18,18,18,0.05)] bg-slate-50 p-3.5 flex items-center justify-between">
                <div>
                  <div className="font-bold text-brand-navy" dangerouslySetInnerHTML={{ __html: r.route }} />
                  <div className="text-[10px] text-text-muted mt-0.5">{r.risk}</div>
                </div>
                <span className={cn("rounded border px-2 py-0.5 font-bold font-mono", r.color)}>
                  {r.delay}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'routing':
      return (
        <div className="text-xs">
          <div className="font-bold text-brand-navy mb-3">Multimodal Route Selector</div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-brand-orange/20 bg-brand-orange/5 p-3 flex flex-col justify-between h-28">
              <div className="font-bold text-brand-navy">Route A (Optimized)</div>
              <p className="text-[10px] text-brand-orange font-bold mt-1">Saves 3 days & $420/TEU</p>
              <div className="text-[10px] text-text-muted mt-2 border-t border-[rgba(18,18,18,0.05)] pt-1">Ningbo &rarr; Rail &rarr; Chicago</div>
            </div>
            <div className="rounded-xl border border-[rgba(18,18,18,0.05)] bg-slate-50 p-3 flex flex-col justify-between h-28">
              <div className="font-bold text-brand-navy">Route B (Standard)</div>
              <p className="text-[10px] text-text-muted mt-1">Direct sea freight option</p>
              <div className="text-[10px] text-text-muted mt-2 border-t border-[rgba(18,18,18,0.05)] pt-1">Ningbo &rarr; Port of New York</div>
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}
