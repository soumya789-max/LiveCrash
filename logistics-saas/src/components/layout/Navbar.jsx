import React, { useState, useEffect } from 'react';
import { Zap, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../utils/constants';
import Button from '../ui/Button';

/**
 * Sticky frosted Navbar component with scroll detection overlays and clean, accessible sitemaps.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-bg-primary/80 backdrop-blur-md border-b border-[rgba(18,18,18,0.06)] py-4.5 shadow-lg shadow-brand-navy/3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-orange text-white shadow-md shadow-brand-orange/20 group-hover:scale-102 transition-transform">
            <Zap size={18} className="fill-current" />
          </span>
          <span className="text-xl font-bold tracking-tight text-brand-navy">
            Freight<span className="text-brand-orange">AI</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-xs font-bold uppercase tracking-wider text-text-secondary hover:text-brand-orange transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center">
          <a href="#contact">
            <Button variant="primary" className="px-5 py-2.5">
              Book Demo
            </Button>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button 
          onClick={() => setMobileOpen(!mobileOpen)} 
          className="md:hidden text-brand-navy p-1 transition"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-bg-card border-b border-[rgba(18,18,18,0.06)] p-6 flex flex-col gap-4 shadow-2xl shadow-brand-navy/5 md:hidden">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              onClick={() => setMobileOpen(false)}
              className="text-sm font-bold uppercase tracking-wider text-text-primary py-2.5 border-b border-[rgba(18,18,18,0.06)]"
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setMobileOpen(false)}
            className="w-full text-center"
          >
            <Button variant="primary" className="w-full py-4 mt-3">
              Book Demo
            </Button>
          </a>
        </div>
      )}
    </header>
  );
}
