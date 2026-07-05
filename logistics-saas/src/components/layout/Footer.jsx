import React from 'react';
import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Visual background ambient glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-brand-orange/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 relative z-10 grid gap-12 md:grid-cols-12">
        {/* Brand/Branding Column */}
        <div className="md:col-span-4 flex flex-col items-start gap-4">
          <div className="flex items-center gap-2 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-orange text-white shadow-md shadow-brand-orange/20">
              <Zap size={18} className="fill-current" />
            </span>
            <span className="text-xl font-bold tracking-tight text-white font-sans">
              Freight<span className="text-brand-orange">AI</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xs leading-relaxed font-medium">
            Autonomous decision engines and AI workforces designed specifically for global shipping networks.
          </p>
          <div className="flex items-center gap-4.5 mt-2 text-slate-400">
            {/* Custom Twitter (X) Inline SVG */}
            <a href="#" className="hover:text-brand-orange transition" aria-label="Twitter/X">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* Custom LinkedIn Inline SVG */}
            <a href="#" className="hover:text-brand-orange transition" aria-label="LinkedIn">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fillRule="evenodd" clipRule="evenodd" />
              </svg>
            </a>
            {/* Custom GitHub Inline SVG */}
            <a href="#" className="hover:text-brand-orange transition" aria-label="GitHub">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Product Column */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 font-mono">Product</h4>
          <ul className="grid gap-2 text-xs sm:text-sm text-slate-400">
            <li><a href="#" className="hover:text-brand-orange transition">AI Email Agent</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">VoIP Voice Dispatch</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">Invoice OCR</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">Tariff RAG Classifier</a></li>
          </ul>
        </div>

        {/* Resources Column */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 font-mono">Resources</h4>
          <ul className="grid gap-2 text-xs sm:text-sm text-slate-400">
            <li><a href="#" className="hover:text-brand-orange transition">API Docs</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">Customs Database</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">Sea Schedule API</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">Integrations Guide</a></li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 font-mono">Company</h4>
          <ul className="grid gap-2 text-xs sm:text-sm text-slate-400">
            <li><a href="#" className="hover:text-brand-orange transition">About Us</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">Careers</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">Press Room</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">System Security</a></li>
          </ul>
        </div>

        {/* Legal Column */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 font-mono">Legal</h4>
          <ul className="grid gap-2 text-xs sm:text-sm text-slate-400">
            <li><a href="#" className="hover:text-brand-orange transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">GDPR Details</a></li>
            <li><a href="#" className="hover:text-brand-orange transition">SLA Guarantee</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright footer banner */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 mt-16 pt-8 border-t border-white/5 text-center text-xs text-slate-500">
        <p>© 2026 FreightAI Corporation. All rights reserved. SOC2 Type II Certified logistics intelligence.</p>
      </div>
    </footer>
  );
}
