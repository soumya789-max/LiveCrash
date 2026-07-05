import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';

// Layout & UI components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import NoiseLayer from './components/ui/NoiseLayer';

// Section components
import Hero from './components/sections/Hero';
import TrustedCompanies from './components/sections/TrustedCompanies';
import Features from './components/sections/Features';
import Workflow from './components/sections/Workflow';
import DashboardShowcase from './components/sections/DashboardShowcase';
import Benefits from './components/sections/Benefits';
import Statistics from './components/sections/Statistics';
import Testimonials from './components/sections/Testimonials';
import Pricing from './components/sections/Pricing';
import FAQ from './components/sections/FAQ';
import CTA from './components/sections/CTA';
import Contact from './components/sections/Contact';

// Custom Hooks
import { useMouse } from './hooks/useMouse';

function App() {
  const mouse = useMouse();

  // Initialize Lenis smooth scroll tracking
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-bg-primary text-text-primary min-h-screen selection:bg-brand-orange/20 selection:text-brand-navy relative overflow-hidden">
      {/* Tactile Noise overlay layer */}
      <NoiseLayer />

      {/* 
        Subtle Spring Radial Cursor Light:
        Follows client cursor position on desktop to create interactive highlighting.
        Optimized with translate GPU transforms for smooth 60fps renders.
      */}
      <motion.div 
        className="fixed top-0 left-0 h-[500px] w-[500px] rounded-full pointer-events-none z-[99] mix-blend-screen bg-[radial-gradient(circle,_rgba(232,108,66,0.06)_0%,_rgba(232,108,66,0)_70%)] -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          x: mouse.x,
          y: mouse.y,
        }}
      />

      {/* Pages sitemaps and sections layout */}
      <Navbar />
      <main>
        <Hero />
        <TrustedCompanies />
        <Features />
        <Workflow />
        <DashboardShowcase />
        <Benefits />
        <Statistics />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
