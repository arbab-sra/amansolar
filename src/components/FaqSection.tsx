'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How much subsidy do I get on 2KW, 3KW & 5KW Solar Systems?',
      answer:
        'Under the Central Government PM Surya Ghar Muft Bijli Yojana, eligible residential homeowners receive up to ₹90,000 subsidy on 2KW systems (Net price: ₹50,000) and up to ₹1,08,000 subsidy on 3KW (Net price: ₹72,000) and 5KW systems (Net price: ₹1,72,000). The subsidy is credited directly to your bank account post-installation.',
    },
    {
      question: 'How does the "Get 3KW Solar Free - EMI Deal" work?',
      answer:
        'With our zero down payment EMI financing plan, your monthly electricity bill savings completely cover your 2-year solar loan EMI! After 2 years, your solar plant is 100% paid off, giving you 28+ years of 100% free electricity.',
    },
    {
      question: 'How is Aman Integrated Solar Roof different from traditional bolted panels?',
      answer:
        'Traditional solar panels are bolted on top of metal or asbestos roofs, creating drill holes that lead to leaks and flying off in heavy winds. Aman Integrated Solar Roof replaces the roof completely with toughened glass solar tiles — flush, zero puncture holes, 100% waterproof, 250 km/h wind rated, and generates 30% more power.',
    },
    {
      question: 'Is Aman Solar Roof certified for 250 km/h cyclone winds?',
      answer:
        'Yes! Aman Solar Roof is structurally engineered and certified to withstand cyclonic wind uplift forces up to 250 km/h. It is approved for India’s highest coastal wind zones in Gujarat, Odisha, West Bengal, Maharashtra, and Andhra Pradesh.',
    },
    {
      question: 'What is the warranty and lifespan of Aman Solar Energy systems?',
      answer:
        'All Aman Solar Energy installations come with a single 25-Year Performance Warranty covering both roof structural integrity and solar cell power generation output.',
    },
    {
      question: 'Can commercial factories claim accelerated tax depreciation?',
      answer:
        'Yes! Commercial factories and corporate offices can claim 40% Accelerated Depreciation benefit under Income Tax Act Section 32 in the very first year of installation, significantly reducing corporate tax liability.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            Frequently Asked Questions
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            <span className="gradient-white-text">Got Questions?</span>{' '}
            <span className="gradient-solar-text">We Have Answers</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-400">
            Everything you need to know about solar subsidies, payback timelines, and Aman Solar BIPV technology.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-panel-accent rounded-2xl border border-white/10 overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-white hover:text-amber-400 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-amber-400 text-sm font-mono shrink-0">0{idx + 1}.</span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-0 text-sm text-slate-300 leading-relaxed border-t border-white/5 animate-in fade-in duration-200">
                    <p className="pt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
