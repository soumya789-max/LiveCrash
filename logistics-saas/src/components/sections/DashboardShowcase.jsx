import React from 'react';
import { motion } from 'framer-motion';
import { Globe, FileSearch, ShieldAlert, Navigation, Database, CheckCircle, HelpCircle, Anchor, ArrowUpRight } from 'lucide-react';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import Badge from '../ui/Badge';
import { cn } from '../../utils/helpers';

const shipments = [
  { id: 'FT-9421', cargo: 'Electric Motors', origin: 'Osaka (JP)', dest: 'Port of Seattle (USSEA)', status: 'In Transit', carrier: 'ONE Line', time: '14:20 PM' },
  { id: 'FT-8812', cargo: 'Semiconductor Chips', origin: 'Taipei (TW)', dest: 'Port of Oakland (USA)', status: 'Customs Hold', carrier: 'Evergreen', time: '11:15 AM' },
  { id: 'FT-7301', cargo: 'Apparel Reels', origin: 'Shanghai (CN)', dest: 'Savannah (USSAV)', status: 'Completed', carrier: 'CMA CGM', time: 'Yesterday' }
];

export default function DashboardShowcase() {
  return (
    <section className="py-28 sm:py-36 bg-bg-primary relative overflow-hidden">
      {/* Concentrated background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-brand-orange/3 blur-3xl pointer-events-none -z-10" />

      <Container>
        <SectionHeading 
          badge="Product Centerpiece"
          title="The control desk for global freight."
          description="Consolidate carrier channels, documents, and compliance tasks. Watch autonomous agents execute freight decisions inside a dark-mode observability cockpit."
        />

        {/* Dashboard Frame (Dark UI within Light Page) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-white/10 bg-[#090D1A] text-slate-100 p-4 sm:p-5 shadow-2xl max-w-5xl mx-auto overflow-hidden select-none font-sans"
        >
          {/* Simulated Browser Chrome header */}
          <div className="flex items-center gap-1.5 px-4 pb-4 border-b border-white/5 bg-[#090D1A]">
            <span className="h-3 w-3 rounded-full bg-rose-400/70" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <div className="ml-4 flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-4 py-1 text-[11px] text-slate-400">
              <Globe size={11} />
              <span className="font-medium font-mono">admin.freightai.io/dashboard</span>
            </div>
          </div>

          {/* Main workspace layout */}
          <div className="grid gap-6 md:grid-cols-12 p-4 bg-[#0B1122]">
            
            {/* Left Column (Shipments table and SVG charts) */}
            <div className="md:col-span-8 grid gap-6">
              
              {/* Shipment table */}
              <div className="rounded-2xl border border-white/5 bg-[#0D162C] p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Anchor size={14} className="text-brand-orange animate-pulse" />
                    Shipment Operations Queue
                  </h3>
                  <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider">Active</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead>
                      <tr className="border-b border-white/5 text-slate-500 font-bold uppercase tracking-wider font-mono">
                        <th className="pb-3 pr-2">ID</th>
                        <th className="pb-3 pr-2">Origin & Dest</th>
                        <th className="pb-3 pr-2">Carrier</th>
                        <th className="pb-3 pr-2 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipments.map((s, idx) => (
                        <tr key={idx} className="border-b border-white/5 last:border-0 hover:bg-white/3 transition duration-150">
                          <td className="py-3.5 font-mono font-bold text-white">{s.id}</td>
                          <td className="py-3.5 font-semibold">
                            {s.origin} &rarr; {s.dest}
                          </td>
                          <td className="py-3.5 font-medium text-slate-400">{s.carrier}</td>
                          <td className="py-3.5 text-right">
                            <span className={cn(
                              "rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider border",
                              s.status === 'Completed' ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20' : s.status === 'Customs Hold' ? 'bg-rose-950/40 text-rose-400 border-rose-500/20' : 'bg-cyan-950/40 text-cyan-400 border-cyan-500/20'
                            )}>
                              {s.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Load allocation Chart (SVG visual graph) */}
              <div className="rounded-2xl border border-white/5 bg-[#0D162C] p-5 shadow-sm">
                <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
                  <FileSearch size={14} className="text-brand-orange" />
                  Cargo Load Allocations
                </h3>
                {/* SVG Line Graph */}
                <div className="h-28 w-full flex items-end">
                  <svg className="w-full h-full" viewBox="0 0 500 100" fill="none">
                    <motion.path 
                      d="M0,80 Q75,30 150,70 T300,20 T500,50" 
                      stroke="#E86C42" strokeWidth="2.5"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                    <path d="M0,80 Q75,30 150,70 T300,20 T500,50 L500,100 L0,100 Z" fill="url(#chartGrad)" opacity="0.06" />
                    <defs>
                      <linearGradient id="chartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#E86C42" />
                        <stop offset="100%" stopColor="#E86C42" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mt-2 uppercase tracking-widest font-bold">
                  <span>Ningbo Route</span>
                  <span>Savannah Route</span>
                  <span>Taipei Route</span>
                </div>
              </div>
            </div>

            {/* Right Column (Risk analysis and AI logs) */}
            <div className="md:col-span-4 grid gap-6">
              
              {/* Risk alerts & alternate routing */}
              <div className="rounded-2xl border border-white/5 bg-[#0D162C] p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3.5">
                    <ShieldAlert size={14} className="text-brand-orange animate-pulse" />
                    Operational Risks
                  </h3>
                  <div className="grid gap-3.5">
                    <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 flex gap-2 items-start">
                      <ShieldAlert size={16} className="text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-white">Seattle Port Strike Risk (75%)</div>
                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">Alternate routing recommendation prepared: Vancouver Port (CAVAN).</p>
                      </div>
                    </div>
                    <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-3 flex gap-2 items-start">
                      <CheckCircle size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-white">Customs cleared (USSEA)</div>
                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">Direct release granted for container MAEU-8421.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="mt-5 w-full rounded-xl bg-brand-orange hover:bg-orange-400 text-white py-2.5 text-xs font-bold transition duration-200">
                  Execute Route Adjustments
                </button>
              </div>

              {/* Database and ERP log status */}
              <div className="rounded-2xl border border-white/5 bg-[#0D162C] p-5 shadow-sm">
                <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
                  <Database size={14} className="text-brand-orange" />
                  ERP Database Logs
                </h3>
                <div className="grid gap-2 text-[10px] font-mono text-slate-400">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span>SAP integration</span>
                    <span className="text-emerald-400 font-bold">● CONNECTED</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span>CargoWise Sync</span>
                    <span className="text-emerald-400 font-bold">● ONLINE</span>
                  </div>
                  <div className="flex items-center justify-between last:border-0">
                    <span>Active VoIP Workers</span>
                    <span className="text-cyan-400 font-bold">● 4 DISPATCHERS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
