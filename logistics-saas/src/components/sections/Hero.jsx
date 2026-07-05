import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Mail, FileText, ShieldAlert, CheckCircle, Navigation, MessageSquare, Terminal } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import Container from '../layout/Container';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-16 flex flex-col justify-center overflow-hidden bg-bg-primary">
      {/* Background visual accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-brand-orange/4 blur-3xl pointer-events-none -z-10" />

      <Container className="relative z-10 flex flex-col items-center">
        <motion.div 
          className="text-center max-w-4xl mx-auto flex flex-col items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Tag badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <Badge variant="orange">AI-POWERED LOGISTICS</Badge>
          </motion.div>

          {/* Heading (72px desktop Satoshi-inspired) */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-[72px] font-extrabold tracking-tight text-brand-navy leading-[1.04] font-sans"
          >
            Your AI Workforce. <br />
            Built for Modern Freight Teams.
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            variants={itemVariants}
            className="mt-6 text-sm sm:text-base md:text-[18px] text-text-secondary max-w-2xl leading-relaxed font-medium"
          >
            Automate email rate request parsing, invoice document classification, customs filing, and carrier verification. FreightAI deploys custom autonomous agents to manage your logistics pipeline at 10x speeds.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            variants={itemVariants}
            className="mt-8 flex flex-wrap justify-center gap-4 w-full sm:w-auto"
          >
            <a href="#contact" className="w-full sm:w-auto">
              <Button variant="orange" className="w-full sm:w-auto px-8 py-4 flex items-center justify-center gap-2">
                Book Demo <ArrowRight size={14} />
              </Button>
            </a>
            <a href="#watch" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto px-8 py-4 flex items-center justify-center gap-2">
                <Play size={12} className="fill-current" /> Watch Video
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* High-Fidelity Product Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 w-full max-w-5xl rounded-3xl border border-[rgba(18,18,18,0.06)] bg-white p-4.5 shadow-2xl shadow-brand-navy/3 overflow-hidden select-none"
        >
          {/* Browser header tabs */}
          <div className="flex items-center gap-1.5 px-3 pb-4.5 border-b border-[rgba(18,18,18,0.06)]">
            <span className="h-3 w-3 rounded-full bg-rose-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <div className="ml-4 rounded-lg bg-slate-900/5 px-4 py-1 text-[11px] font-semibold text-text-muted">
              app.freightai.io/overview
            </div>
          </div>

          {/* Dashboard Workspace */}
          <div className="p-4 grid gap-4 md:grid-cols-12 bg-bg-primary/20">
            {/* Top Stat Row */}
            <div className="md:col-span-12 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[rgba(18,18,18,0.05)] bg-bg-card p-4 shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider font-mono">Active Shipments</div>
                  <div className="text-xl font-bold text-brand-navy mt-1">1,482 TEUs</div>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-brand-orange animate-pulse" />
              </div>
              <div className="rounded-2xl border border-[rgba(18,18,18,0.05)] bg-bg-card p-4 shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider font-mono">OCR Match Rate</div>
                  <div className="text-xl font-bold text-brand-navy mt-1">99.86% Match</div>
                </div>
                <CheckCircle size={16} className="text-emerald-500" />
              </div>
              <div className="rounded-2xl border border-[rgba(18,18,18,0.05)] bg-bg-card p-4 shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider font-mono">Operations Speed</div>
                  <div className="text-xl font-bold text-brand-navy mt-1">4.8x Speedup</div>
                </div>
                <Terminal size={16} className="text-cyan-500" />
              </div>
            </div>

            {/* Left Main Panels (Shipments and OCR) */}
            <div className="md:col-span-8 grid gap-4">
              {/* Shipments List */}
              <div className="rounded-2xl border border-[rgba(18,18,18,0.05)] bg-bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="text-sm font-bold text-brand-navy flex items-center gap-2">
                    <Navigation size={14} className="text-brand-orange" />
                    Incoming Shipments
                  </h3>
                  <span className="text-[10px] text-text-muted font-mono font-bold uppercase">LIVE FEED</span>
                </div>
                <div className="grid gap-2 text-xs">
                  {[
                    { id: 'CO-9942', cargo: 'Semiconductor Wafers', route: 'Taipei (CNSGP) &rarr; LAX Harbor', status: 'In Transit', color: 'text-cyan-600 bg-cyan-50' },
                    { id: 'CO-8104', cargo: 'Solar Cells', origin: 'Incheon', dest: 'Port of Seattle', status: 'Customs Hold', color: 'text-rose-500 bg-rose-50' }
                  ].map((s, idx) => (
                    <div key={idx} className="flex items-center justify-between border-b border-[rgba(18,18,18,0.04)] pb-2 last:border-0 last:pb-0">
                      <div>
                        <span className="font-mono font-bold text-brand-navy">{s.id}</span>
                        <span className="mx-2 text-text-muted">·</span>
                        <span className="text-text-secondary font-semibold">{s.cargo}</span>
                      </div>
                      <span className={`rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${s.color}`}>
                        {s.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* OCR document parser log */}
              <div className="rounded-2xl border border-[rgba(18,18,18,0.05)] bg-bg-card p-5 shadow-sm">
                <h3 className="text-sm font-bold text-brand-navy flex items-center gap-2 mb-3">
                  <FileText size={14} className="text-brand-orange" />
                  AI Document Parsing Agent (OCR)
                </h3>
                <div className="font-mono text-[10px] text-text-secondary border border-[rgba(18,18,18,0.05)] bg-slate-900/5 p-3.5 rounded-xl break-all leading-relaxed whitespace-pre-wrap">
                  {"[Agent] Parsing: Flexport_BillOfLading_2026.pdf...\n[OCR] Extracted: Carrier=Maersk Line | TEU=250 | Weight=120,400kg\n[ RAG] Mapping customs classification code: HTS-8541.40.20\n[Agent] Confidence score: 99.86% [Auto-Approved]"}
                </div>
              </div>
            </div>

            {/* Right Chat Agent Panel */}
            <div className="md:col-span-4 rounded-2xl border border-[rgba(18,18,18,0.05)] bg-bg-card p-5 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-brand-navy flex items-center gap-2 mb-3.5">
                  <MessageSquare size={14} className="text-brand-orange" />
                  AI Dispatch Assistant
                </h3>
                <div className="grid gap-3">
                  <div className="rounded-2xl border border-[rgba(18,18,18,0.05)] bg-bg-primary/40 p-3 text-[11px] font-semibold text-text-secondary max-w-[90%]">
                    "Extract container bill of lading from Flexport invoice CO-9942 and check route."
                  </div>
                  <div className="rounded-2xl border border-brand-orange/10 bg-brand-orange/5 p-3 text-[11px] font-medium text-brand-navy max-w-[95%] self-end">
                    "Extracted: Ningbo to USSEA. Status: Verified and logged in CargoWise ERP system."
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4.5 border-t border-[rgba(18,18,18,0.05)] flex items-center gap-2 text-[10px] text-text-muted">
                <ShieldAlert size={14} className="text-amber-500 shrink-0" />
                <span>Customs filing verified: USSEA Harbor.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
