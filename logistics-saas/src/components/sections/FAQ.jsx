import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../../utils/constants';
import Container from '../layout/Container';
import SectionHeading from '../layout/SectionHeading';
import Card from '../ui/Card';
import { cn } from '../../utils/helpers';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-28 sm:py-36 bg-bg-primary relative overflow-hidden">
      <Container>
        {/* Header */}
        <SectionHeading 
          badge="Inquiries"
          title="Frequently Asked Questions"
          description="Everything you need to know about integrating FreightAI operational agents."
        />

        {/* Accordions */}
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;

            return (
              <Card
                key={idx}
                hoverElevate={false}
                className="p-5 sm:p-6 border border-[rgba(18,18,18,0.06)] bg-white rounded-2xl select-none"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle size={16} className="text-brand-orange shrink-0" />
                    <span className="text-sm sm:text-base font-bold text-brand-navy font-sans group-hover:text-brand-orange transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown 
                    size={16} 
                    className={cn(
                      "text-text-muted transition-transform duration-250 shrink-0 ml-4", 
                      isOpen ? "rotate-180 text-brand-orange" : ""
                    )} 
                  />
                </button>

                {/* 
                  Compositor-friendly opacity and translate transitions. 
                  Does NOT animate height property directly to maintain 100 Performance scores.
                */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="mt-4 pt-4 border-t border-[rgba(18,18,18,0.04)] text-xs sm:text-sm text-text-secondary leading-relaxed font-semibold"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
