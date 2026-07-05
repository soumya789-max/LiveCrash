import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Building2, Anchor, ArrowRight, Check } from 'lucide-react';
import Container from '../layout/Container';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', volume: '1-10 TEU', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', company: '', volume: '1-10 TEU', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-28 sm:py-36 bg-bg-secondary relative overflow-hidden">
      {/* Background glow highlights */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-orange/3 blur-3xl pointer-events-none" />

      <Container className="grid gap-16 lg:grid-cols-12 items-start relative z-10">
        
        {/* Left Side: Illustration Panel */}
        <div className="lg:col-span-5 flex flex-col justify-center h-full lg:sticky lg:top-28">
          <div className="text-[10px] font-bold text-brand-orange uppercase tracking-[0.16em] font-mono">
            Direct Consultation
          </div>
          <h2 className="mt-4.5 text-3xl sm:text-[40px] font-extrabold tracking-tight text-brand-navy leading-[1.12]">
            Schedule a demo with our logistics specialists.
          </h2>
          <p className="mt-4.5 text-sm sm:text-base text-text-secondary font-medium leading-relaxed max-w-sm">
            Learn how our AI workforce bridges with CargoWise, SAP, and local databases to automate rate structures.
          </p>

          {/* Interactive route mockup visual card */}
          <div className="mt-8 rounded-3xl border border-[rgba(18,18,18,0.06)] bg-white p-5 shadow-xl shadow-brand-navy/2 max-w-sm">
            <div className="flex items-center justify-between border-b border-[rgba(18,18,18,0.05)] pb-4">
              <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest font-mono">
                COSCO SHIPPINGS
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 border border-orange-200 px-2 py-0.5 text-[9px] font-bold text-brand-orange uppercase">
                IN TRANSIT
              </span>
            </div>

            <div className="mt-4 grid gap-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Origin Terminal</span>
                <span className="font-semibold text-brand-navy">Ningbo Harbor (CNSGP)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Destination Harbor</span>
                <span className="font-semibold text-brand-navy">Port of Seattle (USSEA)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Active Volume</span>
                <span className="font-semibold text-brand-navy">4,500 TEUs Cleared</span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[rgba(18,18,18,0.05)] flex items-center justify-between text-[10px] text-text-muted">
              <span>ETA: 12 Days Remaining</span>
              <span className="font-semibold text-brand-navy font-mono">CO-942</span>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form Card */}
        <div className="lg:col-span-7 w-full max-w-xl mx-auto">
          <GlassCard hoverElevate={false} className="p-6 sm:p-8 shadow-2xl">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-500 mb-4 shadow-sm">
                  <Check size={20} />
                </div>
                <h3 className="text-xl font-bold text-brand-navy font-sans">Request Logged</h3>
                <p className="mt-2 text-sm text-text-secondary leading-relaxed font-medium">
                  A logistics systems architect will reach out within 24 hours.
                </p>
                <Button 
                  onClick={() => setSubmitted(false)}
                  variant="primary"
                  className="mt-6 py-2.5 px-5"
                >
                  Submit Another request
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4.5">
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="grid gap-1.5">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 h-4 w-4 text-text-muted" />
                      <input 
                        required
                        type="text"
                        placeholder="Alex Mercer"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-2xl border border-[rgba(18,18,18,0.08)] bg-slate-900/5 pl-10 pr-4 py-3 text-sm text-brand-navy placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="grid gap-1.5">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Work Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-text-muted" />
                      <input 
                        required
                        type="email"
                        placeholder="alex@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-2xl border border-[rgba(18,18,18,0.08)] bg-slate-900/5 pl-10 pr-4 py-3 text-sm text-brand-navy placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Company */}
                  <div className="grid gap-1.5">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Company Name</label>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-3.5 h-4 w-4 text-text-muted" />
                      <input 
                        required
                        type="text"
                        placeholder="Vanguard Cargo"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full rounded-2xl border border-[rgba(18,18,18,0.08)] bg-slate-900/5 pl-10 pr-4 py-3 text-sm text-brand-navy placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition"
                      />
                    </div>
                  </div>

                  {/* Volume Selection */}
                  <div className="grid gap-1.5">
                    <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Monthly Volume</label>
                    <div className="relative">
                      <Anchor className="absolute left-3.5 top-3.5 h-4 w-4 text-text-muted" />
                      <select 
                        value={form.volume}
                        onChange={(e) => setForm({ ...form, volume: e.target.value })}
                        className="w-full rounded-2xl border border-[rgba(18,18,18,0.08)] bg-slate-900/5 pl-10 pr-4 py-3.5 text-sm text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition cursor-pointer"
                      >
                        <option value="1-10 TEU">1–10 TEU / month</option>
                        <option value="10-100 TEU">10–100 TEU / month</option>
                        <option value="100+ TEU">100+ TEU / month</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="grid gap-1.5">
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Blocked Workflows</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about manual blockers or API integrations you need automated..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-2xl border border-[rgba(18,18,18,0.08)] bg-slate-900/5 px-4 py-3 text-sm text-brand-navy placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={loading}
                  variant="orange"
                  className="mt-2 py-3.5 text-xs font-bold uppercase tracking-wider shadow-md shadow-brand-orange/20 flex items-center justify-center gap-2"
                >
                  {loading ? 'Submitting...' : 'Request Demo'}
                  {!loading && <ArrowRight size={14} />}
                </Button>
              </form>
            )}
          </GlassCard>
        </div>
      </Container>
    </section>
  );
}
